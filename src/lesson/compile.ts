import { parse as parseYaml } from 'yaml';
import { z } from 'zod';
import { lessonFileSchema, type coachStepSchema, type imageSchema, quizClassifySchema, quizMatchSchema, quizQuestionSchema, type AnswerFile, type RelationTypeFile } from './schema';
import { stableShuffle } from '../model/shuffle';
import { parsePassage } from './passage';
import { buildCountStep } from '../groups/countStep';
import { buildCounterexampleStep } from '../groups/counterexampleStep';
import { buildWorldStep } from '../groups/worldStep';
import { buildStatementCxStep, isStatementFormInput } from '../statements/counterexampleStep';
import { buildCasesStep } from '../statements/casesStep';
import { buildTableStep } from '../logic/tableStep';
import { buildTreeStep } from '../logic/treeStep';
import { buildVennStep } from '../groups/vennStep';
import { vennLayout } from '../groups/vennTargets';
import { isBank, QUALITIES, type Answer, type Claim, type CoachCondition, type CoachStep, type CountAsk, type CountStepData, type CasesStepData, type TableStepData, type TreeStepData, type CounterexampleStepData, type Lesson, type LessonImage, type Part, type Question, type RelationType, type Step, type StatementCxData, type VennStepData, type WorldStepData } from '../model/types';

type ImageFile = z.infer<typeof imageSchema>;
type CoachFile = z.infer<typeof coachStepSchema>;

/** A coach script as the player uses it: every `until` a list of conditions. */
const toCoach = (raw: CoachFile[] | undefined): CoachStep[] =>
  (raw ?? []).map((c) => ({
    say: c.say.trim(),
    how: c.how,
    until: (Array.isArray(c.until) ? c.until : [c.until]).map((u): CoachCondition => {
      if (u === 'checked') return { kind: 'checked' };
      if ('claim' in u) return { kind: 'claim', claim: u.claim };
      if ('conclusion' in u) return { kind: 'conclusion', claim: u.conclusion };
      if ('explanandum' in u) return { kind: 'conclusion', claim: u.explanandum };
      return { kind: 'relation', type: relationType(u.relation.type), from: [...u.relation.from], to: u.relation.to };
    }),
  }));

const relationType = (t: RelationTypeFile): RelationType =>
  t === 'support' ? 'support' : t === 'explanation' || t === 'explains' ? 'explanation' : 'objection';

/** Single line breaks become spaces; a blank line starts a new paragraph (as in lesson passages). */
const tidyText = (t: string) =>
  t
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s*\n\s*/g, ' ').trim())
    .filter(Boolean)
    .join('\n\n');

const issueList = (e: z.ZodError) => e.issues.map((i) => `${i.path.join('.') || '(entry)'}: ${i.message}`).join('; ');

/** Limits on a `match` block, so it fits a phone screen (and the saved picks stay small). */
export const MATCH_MAX_PAIRS = 8;
export const MATCH_MAX_TERMS = 12;
/** A term is a word or a short phrase: it has to fit a drop-down on a phone. */
export const MATCH_MAX_TERM_LENGTH = 28;

export const IMAGE_EXTENSIONS = ['png', 'jpg', 'jpeg', 'webp', 'svg', 'gif'];

export interface CompileOptions {
  /** The file names in `lessons/images/`. When given, a picture that is not among them is an error. */
  images?: Iterable<string>;
}

/** Parses and validates a lesson YAML file. Throws with a readable message on any problem. */
export function compileLesson(yamlSource: string, fileName = 'lesson', options: CompileOptions = {}): Lesson {
  const parsed = lessonFileSchema.safeParse(parseYaml(yamlSource));
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => `  ${i.path.join('.')}: ${i.message}`).join('\n');
    throw new Error(`${fileName}: invalid lesson\n${issues}`);
  }
  const file = parsed.data;
  const claims: Record<string, Claim> = {};
  const steps: Step[] = [];
  const warnings: string[] = [];
  const fail = (msg: string): never => {
    throw new Error(`${fileName}: ${msg}`);
  };

  // A lesson is one or more parts. A file with top-level `steps` is one part, with its settings at the top level.
  if (file.parts && file.steps) fail('give either `steps` or `parts`, not both');
  if (!file.parts && !file.steps) fail('a lesson needs `steps` (or `parts`, for several passages)');
  if (file.parts) {
    for (const field of ['kind', 'claimMode', 'rewording', 'bank', 'image'] as const) {
      if (file[field] !== undefined) fail(`\`${field}\` belongs on each part when a lesson has \`parts\`; remove it from the top level`);
    }
  }
  const imageFiles = options.images && new Set(options.images);
  /** Checks a picture's file name (and that the file exists, when the list of files is known). */
  const image = (img: ImageFile | undefined, where: string): LessonImage | undefined => {
    if (!img) return undefined;
    if (!/^[^/\\]+$/.test(img.src) || /^[a-z]+:/i.test(img.src)) fail(`${where}: image src "${img.src}" must be a file name in lessons/images/, not a path or URL`);
    const ext = img.src.split('.').pop()!.toLowerCase();
    if (!img.src.includes('.') || !IMAGE_EXTENSIONS.includes(ext)) fail(`${where}: image "${img.src}" must be a ${IMAGE_EXTENSIONS.join(', ')} file`);
    if (imageFiles && !imageFiles.has(img.src)) fail(`${where}: no image "${img.src}" in lessons/images/`);
    return { src: img.src, alt: img.alt, size: img.size };
  };
  const partFiles = file.parts ?? [{ title: undefined, kind: file.kind, claimMode: file.claimMode, rewording: file.rewording, bank: file.bank, image: file.image, steps: file.steps! }];
  const parts: Part[] = [];
  const flat: { stepFile: (typeof partFiles)[number]['steps'][number]; part: number }[] = [];
  const bankAt: { id: string; text: string; at: number }[] = [];
  partFiles.forEach((pf, part) => {
    const start = flat.length;
    pf.steps.forEach((stepFile) => flat.push({ stepFile, part }));
    parts.push({ title: pf.title, kind: pf.kind ?? 'argument', claimMode: pf.claimMode ?? 'marked', rewording: pf.rewording ?? 'free', start, end: flat.length, image: image(pf.image, file.parts ? `part ${part + 1}` : 'lesson') });
    for (const b of pf.bank ?? []) {
      if ((b.step ?? 1) > pf.steps.length) {
        fail(`bank claim "${b.id}" is offered at step ${b.step}, but there are only ${pf.steps.length} steps${file.parts ? ` in part ${part + 1}` : ''}`);
      }
      bankAt.push({ id: b.id, text: b.text, at: start + (b.step ?? 1) - 1 });
    }
  });
  const partOfStep = (i: number) => flat[i].part;
  /** Which part each claim belongs to: answers, hints and mistakes may only use their own part's claims. */
  const claimPart: Record<string, number> = {};

  let passageClaims = 0;
  flat.forEach(({ stepFile, part }, segment) => {
    if (segment === parts[part].start) passageClaims = 0; // claim numbers restart in each part
    const passage = parsePassage(stepFile.passage);
    for (const c of passage.claims) {
      if (claims[c.id]) fail(`claim "${c.id}" is marked more than once`);
      if (!c.text.trim()) fail(`claim "${c.id}" is empty`);
      claimPart[c.id] = part;
      const choices = file.wordingChoices?.[c.id];
      claims[c.id] = {
        id: c.id,
        number: ++passageClaims,
        passageText: c.text,
        modelText: choices?.best ?? file.modelWording?.[c.id] ?? c.text,
        source: { segment, start: c.start, end: c.end },
        wordingChoices: choices && [{ text: choices.best }, ...choices.others],
      };
    }
    for (const b of bankAt.filter((b) => b.at === segment)) {
      if (claims[b.id]) fail(`claim "${b.id}" is defined more than once`);
      claimPart[b.id] = part;
      claims[b.id] = {
        id: b.id,
        number: 0,
        passageText: b.text.trim(),
        modelText: b.text.trim(),
        source: { bank: b.id },
        bankStep: segment,
      };
    }

    const toAnswer = (a: AnswerFile, label: string): Answer => {
      const check = (id: string) => {
        if (!claims[id] || claimPart[id] !== part) fail(`step ${segment + 1} ${label} refers to "${id}", which is not marked in this or an earlier step${file.parts ? ' of this part' : ''}`);
      };
      check(a.conclusion);
      const relations = a.relations.map((r) => ({
        type: relationType(r.type),
        from: [...r.from],
        to: Array.isArray(r.to) ? [...r.to] : [r.to],
        grouping: r.grouping,
        optional: r.optional,
      }));
      for (const r of relations) {
        r.from.forEach(check);
        r.to.forEach(check);
        if (r.from.some((f) => r.to.includes(f))) fail(`step ${segment + 1} ${label}: a claim can't bear on itself`);
      }
      return { conclusion: a.conclusion, relations };
    };

    const quiz = stepFile.task === 'quiz';
    const structure = stepFile.task === 'structure';
    if (structure && !stepFile.answer) fail(`step ${segment + 1} needs an answer`);
    if (quiz) {
      const unsupported = (['answer', 'alternatives', 'mistakes', 'evaluations', 'conclusionHints', 'ask'] as const).filter((k) => stepFile[k] !== undefined);
      if (unsupported.length) fail(`step ${segment + 1} is a quiz step, which has no map to grade; remove ${unsupported.join('/')}`);
      if (!stepFile.questions?.length) fail(`step ${segment + 1} is a quiz step but lists no questions`);
    } else if (stepFile.questions !== undefined) fail(`step ${segment + 1}: questions only apply to quiz steps`);
    if (!structure && !quiz && (stepFile.answer || stepFile.alternatives || stepFile.mistakes)) {
      fail(`step ${segment + 1} is a ${stepFile.task} step, which takes its answer from a structure step; remove answer/alternatives/mistakes`);
    }
    if (stepFile.conclusionHints && stepFile.task !== 'conclusion') fail(`step ${segment + 1}: conclusionHints only apply to conclusion steps`);
    const vennStep = stepFile.task === 'venn';
    const countStep = stepFile.task === 'count';
    const cxStep = stepFile.task === 'counterexample';
    const worldStep = stepFile.task === 'world';
    const casesStep = stepFile.task === 'cases';
    const tableStep = stepFile.task === 'table';
    const treeStep = stepFile.task === 'tree';
    const activity = vennStep || countStep || cxStep || worldStep || casesStep || tableStep || treeStep;
    /** Fields that belong to one kind of activity step: the step kinds they may be used in. */
    const FIELD_USE: Record<string, string[]> = {
      mode: ['venn', 'world', 'cases', 'tree'],
      groups: ['venn', 'count', 'world'],
      individual: ['venn', 'count', 'world'],
      premises: ['venn', 'count', 'counterexample', 'world', 'cases', 'tree'],
      conclusion: ['venn', 'count', 'counterexample', 'world', 'cases', 'tree'],
      dots: ['count'],
      strength: ['count'],
      weaken: ['count'],
      hints: ['venn', 'count', 'counterexample', 'world', 'cases', 'table', 'tree'],
      explain: ['venn', 'count', 'counterexample', 'world', 'cases', 'table', 'tree', 'structure', 'conclusion', 'evaluate'],
      form: ['counterexample'],
      find_form: ['counterexample'],
      speaker: ['counterexample'],
      terms: ['counterexample', 'cases', 'table', 'tree'],
      columns: ['table'],
      lines: ['tree'],
      rules: ['tree'],
      done: ['tree'],
      choices: ['counterexample'],
      links: ['counterexample'],
      seed: ['counterexample'],
      generate: ['counterexample'],
      given: ['world', 'table'],
      examples: ['world'],
      cases: ['world'],
      show_form: ['venn'],
    };
    const label = `step ${segment + 1} (${stepFile.task})`;
    if (activity) {
      const unsupported = (['answer', 'alternatives', 'mistakes', 'evaluations', 'conclusionHints', 'questions', 'coach', 'strongHint'] as const).filter((k) => stepFile[k] !== undefined);
      if (unsupported.length) fail(`${label} has no map and no quiz questions; remove ${unsupported.join('/')}`);
      if (stepFile.passage.trim()) fail(`${label} has no passage; put the argument in \`premises\` and \`conclusion\``);
    }
    for (const [k, kinds] of Object.entries(FIELD_USE)) {
      if ((stepFile as Record<string, unknown>)[k] !== undefined && !kinds.includes(stepFile.task)) {
        if (activity) fail(`${label}: \`${k}\` only applies to ${kinds.join(' and ')} steps`);
        else if (k === 'explain') fail(`step ${segment + 1}: \`explain\` applies to structure, conclusion, evaluate, venn, count, counterexample, world and cases steps (quiz questions have their own \`explain\`)`);
        else fail(`step ${segment + 1}: mode, groups, individual, premises, conclusion, dots, strength, weaken, hints, form, find_form, speaker, terms, choices, seed, generate, links, given, examples, cases and show_form only apply to venn, count, counterexample and world steps (cases steps take mode, terms, premises, conclusion, hints and explain)`);
      }
    }
    if ((stepFile.mode === 'guided' || stepFile.mode === 'own') && !treeStep) fail(`${label}: \`mode: ${stepFile.mode}\` only applies to tree steps`);
    if (activity && !(cxStep && stepFile.generate)) {
      if (!cxStep && !casesStep && !tableStep && !treeStep && !stepFile.groups) fail(`${label} needs \`groups\` (for example { A: wizards | wizard, B: people who own a hat | person who owns a hat })`);
      if (!tableStep && !treeStep && (!stepFile.premises?.length || stepFile.conclusion === undefined)) fail(`${label} needs \`premises\` and a \`conclusion\``);
    }
    const evaluate = stepFile.task === 'evaluate';
    if (!evaluate && !countStep && !treeStep && (stepFile.evaluations || stepFile.ask)) fail(`step ${segment + 1}: evaluations and ask only apply to evaluate steps`);
    if (evaluate && Array.isArray(stepFile.ask)) fail(`step ${segment + 1}: an evaluate step's \`ask\` is \`type\` or \`full\``);
    if (countStep && !Array.isArray(stepFile.ask)) fail(`step ${segment + 1} (count) needs \`ask\`: a list of count, strength and/or weaken`);
    let vennData: VennStepData | undefined;
    let countData: CountStepData | undefined;
    let cxData: CounterexampleStepData | undefined;
    let worldData: WorldStepData | undefined;
    let statementCxData: StatementCxData | undefined;
    let casesData: CasesStepData | undefined;
    let tableData: TableStepData | undefined;
    let treeData: TreeStepData | undefined;
    if (vennStep) {
      const built = buildVennStep({ mode: (stepFile.mode as 'draw' | 'read' | undefined) ?? 'draw', groups: stepFile.groups!, individual: stepFile.individual, premises: stepFile.premises!, conclusion: stepFile.conclusion!, hints: stepFile.hints });
      if (!built.data) return fail(`step ${segment + 1} (venn): ${built.error}`);
      if (stepFile.mode === 'fill') fail(`${label}: \`mode\` is draw or read`);
      vennData = built.data;
      if (stepFile.show_form) vennData.showForm = true;
      const placed = vennLayout(vennData.groups, vennData.names);
      if (placed.missing.length) fail(`step ${segment + 1} (venn): the picture has no room to draw a mark at ${placed.missing.join(', ')}; rename the individual or the groups to something shorter`);
    }
    if (cxStep) {
      const statementForm = stepFile.generate ? !!stepFile.generate.forms.length && stepFile.generate.forms.every((id) => isStatementFormInput(id)) : isStatementFormInput(stepFile.form);
      if (statementForm) {
        const built = buildStatementCxStep({
          form: stepFile.form,
          findForm: stepFile.find_form,
          speaker: stepFile.speaker,
          premises: stepFile.premises,
          conclusion: stepFile.conclusion,
          terms: stepFile.terms,
          choices: stepFile.choices,
          links: stepFile.links,
          seed: stepFile.seed,
          generate: stepFile.generate,
          hints: stepFile.hints,
          shuffleSeed: `${file.id}:${segment}:show`,
        });
        if (!built.data) return fail(`${label}: ${built.error}`);
        statementCxData = built.data;
      } else {
        if (stepFile.links !== undefined) fail(`${label}: \`links\` only applies to a form about statements (if... then, or, not)`);
        const choices = stepFile.choices;
        if (choices && choices !== 'auto' && Object.values(choices).some((list) => list.some((c) => typeof c !== 'string'))) fail(`${label}: choices for a form about groups are term-bank ids (a bare name); statements with \`true:\` are for forms about statements (if... then, or, not)`);
        const built = buildCounterexampleStep({
          form: stepFile.form,
          findForm: stepFile.find_form,
          speaker: stepFile.speaker,
          premises: stepFile.premises,
          conclusion: stepFile.conclusion,
          terms: stepFile.terms,
          choices: choices as 'auto' | Record<string, string[]> | undefined,
          seed: stepFile.seed,
          generate: stepFile.generate,
          hints: stepFile.hints,
          shuffleSeed: `${file.id}:${segment}:show`,
        });
        if (!built.data) return fail(`${label}: ${built.error}`);
        cxData = built.data;
      }
    }
    if (worldStep) {
      const mode = stepFile.mode ?? 'read';
      if (mode === 'draw') fail(`${label}: \`mode\` is read (the crossing-out \`fill\` mode is not available yet)`);
      if (mode === 'fill') fail(`${label}: \`mode: fill\` is not available yet; use \`mode: read\` (the finished table is shown and the student picks the counterexample case)`);
      const built = buildWorldStep({ mode: 'read', groups: stepFile.groups!, individual: stepFile.individual, premises: stepFile.premises!, conclusion: stepFile.conclusion!, examples: stepFile.examples, cases: stepFile.cases, given: stepFile.given, hints: stepFile.hints });
      if (!built.data) return fail(`${label}: ${built.error}`);
      worldData = built.data;
      warnings.push(...built.warnings.map((w) => `${label}: ${w}`));
    }
    if (casesStep) {
      const mode = stepFile.mode ?? 'fill';
      if (mode === 'draw') fail(`${label}: \`mode\` is fill or read`);
      if (!stepFile.terms) fail(`${label} needs \`terms\`: what each letter stands for, for example { P: you pass the theory test | you do not pass, Q: ... }`);
      const built = buildCasesStep({ mode: mode === 'read' ? 'read' : 'fill', terms: stepFile.terms ?? {}, premises: stepFile.premises!, conclusion: stepFile.conclusion!, hints: stepFile.hints });
      if (!built.data) return fail(`${label}: ${built.error}`);
      casesData = built.data;
      warnings.push(...built.warnings.map((w) => `${label}: ${w}`));
    }
    if (tableStep) {
      if (stepFile.mode !== undefined) fail(`${label}: a table step has no \`mode\``);
      const built = buildTableStep({ terms: stepFile.terms, columns: stepFile.columns ?? [], given: stepFile.given, hints: stepFile.hints });
      if (!built.data) return fail(`${label}: ${built.error}`);
      tableData = built.data;
      warnings.push(...built.warnings.map((w) => `${label}: ${w}`));
    }
    if (treeStep) {
      if (stepFile.mode !== undefined && stepFile.mode !== 'guided' && stepFile.mode !== 'own') fail(`${label}: \`mode\` is guided or own`);
      if (stepFile.ask !== undefined && typeof stepFile.ask !== 'string') fail(`${label}: \`ask\` is verdict, counterexample or none`);
      if (typeof stepFile.ask === 'string' && !['verdict', 'counterexample', 'none'].includes(stepFile.ask)) fail(`${label}: \`ask\` is verdict, counterexample or none`);
      const built = buildTreeStep({ terms: stepFile.terms, premises: stepFile.premises, conclusion: stepFile.conclusion, lines: stepFile.lines, mode: stepFile.mode as 'guided' | 'own' | undefined, rules: stepFile.rules, done: stepFile.done, ask: stepFile.ask as 'verdict' | 'counterexample' | 'none' | undefined, hints: stepFile.hints });
      if (!built.data) return fail(`${label}: ${built.error}`);
      treeData = built.data;
      warnings.push(...built.warnings.map((w) => `${label}: ${w}`));
    }
    if (countStep) {
      let weaken: Question | undefined;
      if (stepFile.weaken !== undefined) {
        if (!stepFile.weaken || typeof stepFile.weaken !== 'object' || Array.isArray(stepFile.weaken)) fail(`step ${segment + 1} (count): \`weaken\` is a question: { prompt, options: [...] }`);
        const entry = { prompt: 'Which new fact would weaken this argument most?', select: 'one', ...(stepFile.weaken as object) };
        if ((entry as { select?: string }).select !== 'one') fail(`step ${segment + 1} (count): \`weaken\` is a single-choice question`);
        if ((entry as { poll?: boolean }).poll) fail(`step ${segment + 1} (count): \`weaken\` has a correct option, so it is not a poll`);
        weaken = compileQuestions([entry], `step ${segment + 1} (count) weaken`, `${file.id}:${segment}:weaken`, fail, image)[0];
      }
      const built = buildCountStep({ groups: stepFile.groups!, individual: stepFile.individual, dots: stepFile.dots ?? {}, premises: stepFile.premises!, conclusion: stepFile.conclusion!, ask: stepFile.ask as CountAsk[], strength: stepFile.strength, weaken, hints: stepFile.hints });
      if (!built.data) return fail(`step ${segment + 1} (count): ${built.error}`);
      countData = built.data;
    }
    if (evaluate && !stepFile.evaluations?.length) fail(`step ${segment + 1} is an evaluate step but lists no evaluations`);
    const evaluations = (stepFile.evaluations ?? []).map((e, k) => {
      const quality = e.quality === undefined ? [] : Array.isArray(e.quality) ? e.quality : [e.quality];
      const allowed = QUALITIES[e.type];
      for (const q of quality) {
        if (!allowed.includes(q)) fail(`step ${segment + 1} evaluation ${k + 1}: a ${e.type} link is ${allowed.join(' or ')}, not ${q}`);
      }
      return { from: e.link.from, to: e.link.to, type: e.type, quality, hint: e.hint };
    });
    for (const m of stepFile.mistakes ?? []) {
      for (const id of [...m.relation.from, m.relation.to]) {
        if (!claims[id] || claimPart[id] !== part) fail(`step ${segment + 1} mistakes refer to "${id}", which is not a claim in this or an earlier step${file.parts ? ' of this part' : ''}`);
      }
    }
    for (const id of Object.keys(stepFile.conclusionHints ?? {})) {
      if (!claims[id] || claimPart[id] !== part) fail(`step ${segment + 1} conclusionHints has "${id}", which is not a claim in this or an earlier step${file.parts ? ' of this part' : ''}`);
    }
    if (quiz && stepFile.strongHint !== undefined) fail(`step ${segment + 1}: strongHint applies to mapping steps; a quiz step has no map`);
    const coach = toCoach(stepFile.coach);
    if (coach.length && stepFile.task !== 'conclusion' && stepFile.task !== 'structure') fail(`step ${segment + 1}: \`coach\` only applies to conclusion and structure steps`);
    coach.forEach((c, k) => {
      const label = `step ${segment + 1} coach ${k + 1}`;
      for (const u of c.until) {
        const ids = u.kind === 'checked' ? [] : u.kind === 'relation' ? [...u.from, u.to] : [u.claim];
        for (const id of ids) {
          if (!claims[id] || claimPart[id] !== part) fail(`${label} refers to "${id}", which is not a claim in this or an earlier step${file.parts ? ' of this part' : ''}`);
        }
        if (u.kind === 'checked' && k !== coach.length - 1) fail(`${label}: \`until: checked\` can only be the last instruction`);
      }
    });
    const questions = quiz ? compileQuestions(stepFile.questions!, `step ${segment + 1}`, `${file.id}:${segment}`, fail, image) : [];
    steps.push({
      title: stepFile.title,
      task: stepFile.task,
      instructions: stepFile.instructions.trim(),
      passage: passage.text,
      answers: structure
        ? [toAnswer(stepFile.answer!, 'answer'), ...(stepFile.alternatives ?? []).map((a, i) => toAnswer(a, `alternative ${i + 1}`))]
        : [],
      conclusionHints: stepFile.conclusionHints ?? {},
      ask: stepFile.ask === 'type' ? 'type' : 'full',
      evaluations,
      mistakes: (stepFile.mistakes ?? []).map((m) => ({
        message: m.message,
        relation: { type: relationType(m.relation.type), from: m.relation.from, to: m.relation.to },
      })),
      questions,
      venn: vennData,
      count: countData,
      counterexample: cxData,
      world: worldData,
      statementCx: statementCxData,
      cases: casesData,
      table: tableData,
      tree: treeData,
      explain: stepFile.explain?.trim(),
      coach,
      strongHint: stepFile.strongHint?.trim(),
      image: image(stepFile.image, `step ${segment + 1}`) ?? parts[part].image,
    });
  });

  // Conclusion steps grade against the next structure step; reword and evaluate steps against the previous one.
  steps.forEach((step, i) => {
    if (step.task === 'structure' || step.task === 'quiz' || step.task === 'venn' || step.task === 'count' || step.task === 'counterexample' || step.task === 'world' || step.task === 'cases' || step.task === 'table' || step.task === 'tree') return;
    // (Within the step's own part: each part has its own map.)
    const { start, end } = parts[partOfStep(i)];
    const source =
      step.task === 'conclusion'
        ? steps.slice(i + 1, end).find((s) => s.task === 'structure')
        : steps.slice(start, i).reverse().find((s) => s.task === 'structure');
    if (!source) {
      fail(`step ${i + 1} is a ${step.task} step but has no structure step ${step.task === 'conclusion' ? 'after' : 'before'} it${file.parts ? ' in its part' : ''}`);
    }
    step.answers = source!.answers;
  });
  steps.forEach((step, i) => {
    if (step.task !== 'conclusion') return;
    for (const a of step.answers) {
      const c = claims[a.conclusion];
      const introduced = isBank(c.source) ? c.bankStep! : c.source.segment;
      if (introduced > i) fail(`step ${i + 1} asks for the main conclusion, but "${a.conclusion}" only appears in step ${introduced + 1}`);
    }
  });
  // Explanation lessons use only "explains" links; argument lessons never do.
  steps.forEach((step, i) => {
    const explanation = parts[partOfStep(i)].kind === 'explanation';
    for (const r of [...step.answers.flatMap((a) => a.relations), ...step.mistakes.map((m) => m.relation)]) {
      if (explanation && r.type !== 'explanation') fail(`step ${i + 1}: explanation lessons use \`type: explains\` links, not ${r.type}`);
      if (!explanation && r.type === 'explanation') fail(`step ${i + 1}: \`explains\` links need \`kind: explanation\` on the lesson${file.parts ? ' part' : ''}`);
    }
    if (explanation && step.task === 'evaluate') fail(`step ${i + 1}: evaluate steps (deductive/inductive) apply to arguments, not explanations`);
  });
  // Each evaluated link must be a fixed-grouping support link in the answer being evaluated.
  steps.forEach((step, i) => {
    for (const e of step.evaluations) {
      const label = `step ${i + 1}: evaluated link ${e.from.join(' + ')} → ${e.to}`;
      [...e.from, e.to].forEach((id) => claims[id] || fail(`${label} refers to "${id}", which is not a claim in this lesson`));
      for (const a of step.answers) {
        const rel = a.relations.find((r) => r.to.includes(e.to) && r.from.length === e.from.length && r.from.every((f) => e.from.includes(f)));
        if (!rel) fail(`${label} is not a link in the answer being evaluated`);
        if (rel!.type !== 'support') fail(`${label} is an objection; only support links are evaluated`);
        if (rel!.grouping === 'either') fail(`${label} has \`grouping: either\`; evaluated links need a fixed grouping`);
        if (rel!.to.length > 1) fail(`${label} has more than one acceptable target; evaluated links need a single target`);
      }
    }
  });
  steps.forEach((step, i) => {
    if (step.task === 'reword' && parts[partOfStep(i)].rewording === 'none') {
      fail(`${file.parts ? `step ${i + 1}: ` : ''}a reword step needs \`rewording: free\` or \`rewording: choose\`${file.parts ? ' on its part' : ''}`);
    }
  });

  for (const [field, ids] of [
    ['modelWording', Object.keys(file.modelWording ?? {})],
    ['wordingChoices', Object.keys(file.wordingChoices ?? {})],
  ] as const) {
    for (const id of ids) {
      if (!claims[id] || claims[id].bankStep !== undefined) fail(`${field} has "${id}", which is not marked in the passage`);
    }
  }
  const equivalent: Record<string, string> = {};
  for (const group of file.equivalent ?? []) {
    for (const id of group) {
      if (!claims[id]) fail(`equivalent lists "${id}", which is not a claim in this lesson`);
      if (equivalent[id]) fail(`claim "${id}" appears in more than one equivalent set`);
      equivalent[id] = group[0];
    }
  }
  // With equivalent claims merged: no link from a claim to itself, and no premises that
  // both support and object to the same claim (a student can't draw both).
  const canon = (id: string) => equivalent[id] ?? id;
  steps.forEach((step, i) => {
    if (step.task !== 'structure') return;
    for (const a of step.answers) {
      for (const r of a.relations) {
        if (r.from.some((f) => r.to.some((t) => canon(t) === canon(f)))) fail(`step ${i + 1}: a link goes from a claim to an equivalent one`);
      }
      for (const r of a.relations) {
        const clash = a.relations.find(
          (o) => o !== r && o.type !== r.type && o.to.some((t) => r.to.includes(t)) && o.from.length === r.from.length && o.from.every((f) => r.from.includes(f)),
        );
        if (clash) fail(`step ${i + 1}: ${r.from.join(' + ')} both ${r.type === 'support' ? 'supports' : 'objects to'} and ${clash.type === 'support' ? 'supports' : 'objects to'} the same claim`);
      }
    }
  });
  // A coach script must be possible: whatever accepted map the student builds, each instruction is met by it.
  steps.forEach((step, i) => {
    step.coach.forEach((c, k) => {
      const label = `step ${i + 1} coach ${k + 1}`;
      for (const u of c.until) {
        if (u.kind === 'checked') continue;
        for (const [n, a] of step.answers.entries()) {
          const which = step.answers.length > 1 ? (n === 0 ? ' (in the answer)' : ` (in alternative ${n})`) : '';
          const conclusion = canon(a.conclusion);
          if (step.task === 'conclusion') {
            if (u.kind === 'relation') fail(`${label}: a conclusion step has no links to draw; use \`claim\`, \`conclusion\` or \`checked\``);
            else if (canon(u.claim) !== conclusion) fail(`${label}: "${u.claim}" is not the ${parts[partOfStep(i)].kind === 'explanation' ? 'explanandum' : 'main conclusion'}${which}, so a student who answers correctly never meets this instruction`);
            continue;
          }
          if (u.kind === 'conclusion' && canon(u.claim) !== conclusion) fail(`${label}: "${u.claim}" is not the conclusion of the step's answer${which}`);
          if (u.kind === 'claim') {
            const required = [a.conclusion, ...a.relations.filter((r) => !r.optional).flatMap((r) => [...r.from, ...(r.to.length === 1 ? r.to : [])])].map(canon);
            if (!required.includes(canon(u.claim))) fail(`${label}: "${u.claim}" is not a claim every correct map has${which}`);
          }
          if (u.kind === 'relation') {
            const from = [...new Set(u.from.map(canon))];
            const ok = a.relations.some((r) => {
              const rFrom = [...new Set(r.from.map(canon))];
              const rTo = [...new Set(r.to.map(canon))];
              return (
                r.type === u.type && !r.optional && rTo.length === 1 && rTo[0] === canon(u.to) &&
                rFrom.length === from.length && rFrom.every((f) => from.includes(f)) && (r.grouping === 'exact' || rFrom.length === 1)
              );
            });
            if (!ok) fail(`${label}: the link ${u.from.join(' + ')} → ${u.to} (${u.type}) is not one every correct map has${which}. It must be a required link of the answer with exactly these premises, one target and a fixed grouping`);
          }
        }
      }
    });
  });
  if (file.wordingChoices && !parts.some((p) => p.rewording === 'choose')) {
    fail('wordingChoices are only used with `rewording: choose`');
  }
  for (const id of Object.keys(file.wordingChoices ?? {})) {
    if (claims[id] && parts[claimPart[id]].rewording !== 'choose') fail(`wordingChoices has "${id}", but its part does not use \`rewording: choose\``);
  }
  // A wording choice must differ from the passage wording ("As written" earns nothing) and from the other choices.
  for (const [id, choices] of Object.entries(file.wordingChoices ?? {})) {
    const texts = [choices.best, ...choices.others.map((o) => o.text)].map((t) => t.trim());
    if (claims[id] && texts.includes(claims[id].passageText.trim())) fail(`wordingChoices for "${id}" include the passage wording itself`);
    if (new Set(texts).size !== texts.length) fail(`wordingChoices for "${id}" list the same wording twice`);
  }

  return {
    id: file.id,
    title: file.title,
    description: file.description?.trim(),
    grading: file.grading ?? 'generous',
    parts,
    claims,
    equivalent,
    steps,
    warnings,
  };
}

/**
 * Checks a quiz step's `questions` and compiles them. A `classify` block becomes one single-choice
 * question per item (the categories are its options, never shuffled). Other questions' options are
 * shuffled here, once, from a seed built from the lesson, step and question, so every student and every
 * reload sees the same order and saved picks stay valid.
 */
function compileQuestions(
  raw: unknown[],
  where: string,
  seed: string,
  fail: (msg: string) => never,
  image: (img: ImageFile | undefined, where: string) => LessonImage | undefined,
): Question[] {
  const out: Question[] = [];
  raw.forEach((entry, k) => {
    const label = `${where} question ${k + 1}`;
    if (entry && typeof entry === 'object' && 'classify' in entry) {
      const parsed = quizClassifySchema.safeParse(entry);
      if (!parsed.success) return fail(`${label} (classify): ${issueList(parsed.error)}`);
      const c = parsed.data.classify;
      if (c.categories.length < 2) fail(`${label} (classify) needs at least 2 categories`);
      if (new Set(c.categories).size !== c.categories.length) fail(`${label} (classify) lists the same category twice`);
      if (!c.items.length) fail(`${label} (classify) lists no items`);
      c.items.forEach((item, j) => {
        if (!c.categories.includes(item.answer)) {
          fail(`${label} (classify) item ${j + 1}: answer "${item.answer}" is not one of the categories (${c.categories.join(', ')})`);
        }
        out.push({
          prompt: c.prompt,
          passage: tidyText(item.text),
          options: c.categories.map((cat) => ({ text: cat, correct: cat === item.answer })),
          select: 'one',
          poll: false,
          hint: item.hint,
          explain: item.explain,
          group: k,
          image: image(item.image, `${label} (classify) item ${j + 1}`),
        });
      });
      return;
    }
    if (entry && typeof entry === 'object' && 'match' in entry) {
      const parsed = quizMatchSchema.safeParse(entry);
      if (!parsed.success) return fail(`${label} (match): ${issueList(parsed.error)}`);
      const m = parsed.data.match;
      const meanings = m.pairs.map((p) => p.meaning.trim());
      const terms = [...m.pairs.map((p) => p.term.trim()), ...(m.extra ?? []).map((e) => e.trim())];
      if (m.pairs.length < 2) fail(`${label} (match) needs at least 2 pairs`);
      if (m.pairs.length > MATCH_MAX_PAIRS) fail(`${label} (match) has ${m.pairs.length} pairs; split it into blocks of at most ${MATCH_MAX_PAIRS}`);
      if (terms.length > MATCH_MAX_TERMS) fail(`${label} (match) has ${terms.length} terms; use at most ${MATCH_MAX_TERMS}, extras included`);
      if (terms.some((t) => !t) || meanings.some((t) => !t)) fail(`${label} (match) has an empty term or meaning`);
      if (terms.some((t) => t.length > MATCH_MAX_TERM_LENGTH)) fail(`${label} (match): a term is a word or short phrase (at most ${MATCH_MAX_TERM_LENGTH} characters); "${terms.find((t) => t.length > MATCH_MAX_TERM_LENGTH)}" is too long`);
      const lower = terms.map((t) => t.toLowerCase());
      if (new Set(lower).size !== lower.length) fail(`${label} (match) lists the same term twice (extras included)`);
      if (new Set(meanings).size !== meanings.length) fail(`${label} (match) lists the same meaning twice`);
      // One list of terms for the whole block, in alphabetical order, so every definition offers the same list.
      const order = [...terms].sort((x, y) => x.localeCompare(y, 'en', { sensitivity: 'base' }));
      // The definitions are shuffled, so their order gives nothing away (the terms are in alphabetical order).
      const rows = stableShuffle(m.pairs.map((_, j) => j), (j) => `${j}:${meanings[j]}`, `${seed}:${k}`);
      rows.forEach((j) => {
        const p = m.pairs[j];
        out.push({
          prompt: m.prompt,
          definition: meanings[j],
          options: order.map((t) => ({ text: t, correct: t === terms[j] })),
          select: 'one',
          poll: false,
          hint: p.hint ?? m.hint,
          explain: p.explain,
          groupExplain: m.explain,
          group: k,
        });
      });
      return;
    }
    const parsed = quizQuestionSchema.safeParse(entry);
    if (!parsed.success) return fail(`${label}: ${issueList(parsed.error)}`);
    const q = parsed.data;
    if (q.options.length < 2) fail(`${label} needs at least 2 options`);
    const correct = q.options.filter((o) => o.correct).length;
    if (q.poll && correct) fail(`${label} is a poll, so none of its options may be \`correct\``);
    if (!q.poll && !correct) fail(`${label} has no \`correct\` option (mark one, or set \`poll: true\`)`);
    if (!q.poll && q.select === 'one' && correct !== 1) fail(`${label} is \`select: one\` but has ${correct} correct options; use exactly one, or \`select: all\``);
    const options = q.options.map((o) => ({ text: o.text, correct: o.correct, why: o.why }));
    out.push({
      prompt: q.prompt,
      passage: q.passage === undefined ? undefined : tidyText(q.passage) || undefined,
      options: q.shuffle ? stableShuffle(options, (o) => `${options.indexOf(o)}:${o.text}`, `${seed}:${k}`) : options,
      select: q.select,
      poll: q.poll,
      hint: q.hint,
      explain: q.explain,
      image: image(q.image, label),
    });
  });
  return out;
}
