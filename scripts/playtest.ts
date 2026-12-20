/**
 * Play-testing with agents
 *
 * Work through a lesson step in plain text, seeing only what a student
 * sees, and be graded by the app's real grading code (src/grading/*). The point is to find steps
 * that are too hard, too easy or ambiguous by having a weak agent stand in for a student.
 *
 *   NODE_PATH=/opt/node22/lib/node_modules npx tsx scripts/playtest.ts <command> ...
 *
 *   list <lesson-id>                         numbered steps (part, step title, task type); no answers
 *   show <lesson-id> <n> [--draft '<json>']  everything the student sees on step n, plus the answer format
 *   answer <lesson-id> <n> '<json>'          grade with the real grader, print what the student would
 *                                            see, and log the attempt to <scratch>/<session>.jsonl
 *   reset <lesson-id>                        forget this session's answers on that lesson (start over)
 *   report <lesson-id> [--sessions a,b,c]    per step and session: tries until correct, first-try score;
 *                                            first-try pass rate and mean tries; too hard / too easy flags
 *   selftest <lesson-id>                     feeds each step's model answer (from the YAML) through `answer`
 *
 * SESSIONS. What a play-tester has answered (and what is locked as right) is stored per SESSION. Give every
 * tester its own: `--session <name>` on any command, or `PLAYTEST_SESSION=<name>` in its environment. Without
 * either, everyone shares the session "default" and sees each other's answers, attempt counts and locked
 * parts. Every command prints the session it used on its first line. `reset <lesson>` starts a session over.
 * (Files: $PLAYTEST_DIR, default <tmp>/playtest, one <session>.jsonl each.)
 *
 * Once a step is complete, a later answer is NOT graded ("This step is already complete"): answers to a
 * finished step cannot change it. Use `reset` to play it again.

 * THE RULE: the play-tester must not open the lesson YAML (or anything in lessons/, decks/, course/).
 * It has only these commands. `show` prints no answers, hints, `why`, `explain`, `mistakes`,
 * `strongHint` or YAML comments; the feedback appears only through `answer`, as in the app.
 *
 * Claims are named by the numbers a student sees (marked mode: the "(3)" in the passage; tap mode: the
 * number of the tappable sentence; claim bank: B1, B2, ...), never by the YAML ids, which can give
 * the structure away (`kc` for the conclusion). Answer formats:
 *   map step      {"conclusion":"3","claims":["5"],"relations":[{"type":"support","from":["1","2"],"to":"3"}]}
 *                 type: support | objection | explains; several `from` = premises that work together;
 *                 `claims` is only for claims on the map that have no link; the answer is the WHOLE map.
 *   conclusion    {"conclusion":"3"}
 *   venn step     {"shade":[<part ids>],"x":<place id>,"verdict":"valid"|"invalid"}   "shade": the part ids to shade (empty); "x": where the
 *                 individual's mark goes: a part id, or two part ids joined by | for the line between them (leave out when there
 *                 is no individual); "verdict": valid | invalid. In read mode only "verdict" counts.
 *   count step    {"count":<number>,"strength":"strong"|"weak","weaken":<option number>}   the parts asked; "weaken" may also be the option's exact text
 *   counterexample {"form":<option number>,"terms":{"A":"<term>","B":"<term>","x":"<term>"},"show":<option number>}   "form": an option number (only when asked);
 *                 "terms": a term for each letter, named as in the lists; {"declare":true} presses "No terms will work: this form is valid"
 *                 (the only answer a valid form takes besides trying terms); "show": an option number (not on a valid form)
 *   evaluate step {"1":{"type":"deductive","quality":"valid"},"2":{"type":"inductive","quality":"weak"}}   keyed by link number as listed
 *                 by `show`; "type": deductive | inductive; "quality": valid | invalid (deductive) or strong | weak (inductive),
 *                 only when the step asks for it. The map is the one built in the step before.
 *   world step    {"case":3} or {"case":"none"}   the case left open where the conclusion is false (read mode)
 *   counterexample, about statements (if... then, or, not)
 *                 {"form":<option number>,"terms":{"P":"<statement>","Q":"<statement>"},"show":<option number>}   as for groups, but "terms" names
 *                 a statement from each letter's list (by its exact words); {"declare":true} presses "No content will work: this form is valid"
 *   cases step    {"rules_out":{"1":[<case numbers>],"2":[...]},"verdict":"valid"|"invalid","case":<case number>}   "rules_out": for each premise
 *                 (read mode: only "1"), the cases it rules out; "verdict": is the conclusion true in every case left (valid) or not
 *                 (invalid); "case": the counterexample case (asked only once an invalid verdict is right). A call checks the parts
 *                 in order and stops at the first one that is wrong.
 *   table step    {"columns":{"1":["T","F","F","T"]}}   the open column, one "T" or "F" for each row (rows in order TT, TF, FT, FF); columns are numbered from 1
 *                 (only the ones the student fills in). A call checks the columns in order and stops at the first one that is wrong.
 *   tree step     {"do":"result 2"} or {"do":["break 3","result 2","close 7 2 5","nothing","verdict invalid","counterexample P=T Q=F"]}   one action or a list, applied in
 *                 order, stopping at the first that is wrong. break <line> (own mode); result <option number> (what the line becomes); close <the line the path ends at>
 *                 <line> <line> (the two lines that contradict, any time); nothing ("Nothing else closes", only once the tree is fully grown); verdict valid|invalid; counterexample P=T Q=F (or set P T ... then check).
 *   quiz          {"1":2,"2":[1,3],"3":"Straw man"}   keyed by question number; an option number
 *                 (or its exact text), a list of them for "choose all that apply".
 *   Not playable in text: highlight claim mode and reword steps.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, appendFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { join, resolve } from 'node:path';
import { parse as parseYaml } from 'yaml';
import { compileLesson } from '../src/lesson/compile';
import { tapSegments } from '../src/lesson/tapSegments';
import { evaluationKeys, gradeStep } from '../src/grading/grade';
import { mapFromAnswer } from '../src/model/layout';
import { checkQuiz, canCheckQuiz, GENERIC_WRONG, gradeQuestion, normalizeQuiz, quizFraction, quizPassed } from '../src/grading/quiz';
import { coachProgress } from '../src/grading/coach';
import { feedbackText, canCheckCount, canCheckVenn, casesFraction, casesPassed, casesStage, checkCases, checkCount, checkCounterexample, checkStatementCx, checkVenn, checkWorld, counterexampleFraction, counterexampleFractionStatement, counterexamplePassed, countFraction, countPassed, normalizeCases, normalizeCount, normalizeCounterexample, normalizeStatementCx, normalizeVenn, normalizeWorld, vennFraction, vennPassed, worldFraction, worldPassed } from '../src/grading/activity';
import { canCheckTerms, differentNote, filledSentences, formText, keyAnswer as cxKeyAnswer, keyText, partsOf, termLabel } from '../src/groups/counterexampleStep';
import { openCases, rowLabel, verdictLine } from '../src/groups/worldStep';
import { cellAt, checkTable, normalizeTable, tableFraction, tablePassed, tableStage } from '../src/logic/tableStep';
import { actTree, ALL_RULES, BASIC_RULES, modelActions, normalizeTree, emptyTreeState, resultOptions, RULE_NAMES, tinyWords, treeFraction, treeParts, treePassed, treeText, verdictLine as treeVerdictLine, viewTree, whyChosen, type TreeAction, type TreeView } from '../src/logic/treeStep';
import { formatFormula } from '../src/logic/formula';
import { applicable, lineOf, paths } from '../src/logic/tree';
import { casesParts, rowLabel as casesRowLabel, ruledOutBy, verdictLine as casesVerdictLine } from '../src/statements/casesStep';
import { complete as stmtComplete, filledSentences as stmtFilled, formText as stmtFormText, keyText as stmtKeyText, statementKeyAnswer } from '../src/statements/counterexampleStep';
import { formatStatement } from '../src/statements/model';
import { countQuestion, dotsWord, STRENGTH_QUESTION } from '../src/groups/countStep';
import { parseRegion, regionsFor } from '../src/groups/model';
import { keyAnswer, parsePlace, regionLabel, sentence } from '../src/groups/vennStep';
import { describeStudentVenn, vennLayout } from '../src/groups/vennTargets';
import { strongHint } from '../src/grading/escape';
import { ESCAPE, ESCAPE_TASKS } from '../src/storage/score';
import { stableShuffle } from '../src/model/shuffle';
import { vocab } from '../src/model/vocab';
import * as ops from '../src/model/ops';
import { emptyMap, isBank, QUALITIES, partIndexOf, partOf, type ArgumentMap, type ActivityState, type ClaimSource, type Lesson, type QuizState, type RelationType, type Step, type TreeStepData } from '../src/model/types';

const ROOT = resolve(import.meta.dirname, '..');
const SCRATCH = process.env.PLAYTEST_DIR ?? join(tmpdir(), 'playtest');

// ---------------------------------------------------------------- loading

export function loadLesson(id: string): Lesson {
  const dir = join(ROOT, 'lessons');
  const images = existsSync(join(dir, 'images')) ? readdirSync(join(dir, 'images')) : [];
  for (const file of readdirSync(dir).filter((f) => /\.ya?ml$/.test(f)).sort()) {
    const source = readFileSync(join(dir, file), 'utf8');
    if ((parseYaml(source) as { id?: string } | null)?.id === id) return compileLesson(source, file, { images });
  }
  throw new Error(`No lesson with id "${id}" in lessons/`);
}

/** The lesson ids that have an activity in course/course.yaml. */
function unitLessonIds(): string[] {
  const course = parseYaml(readFileSync(join(ROOT, 'course', 'course.yaml'), 'utf8')) as { units: { activity?: string }[] };
  return course.units.flatMap((u) => (u.activity ? [u.activity] : []));
}

// ---------------------------------------------------------------- what a student can pick

interface Item {
  /** What the student calls it: "3" (a numbered claim or tappable sentence) or "B1" (claim bank). */
  label: string;
  text: string;
  source: ClaimSource;
  /** For the self-test only (never printed). */
  claimId?: string;
}

/** Why a step can't be played in text, if it can't. */
function unplayable(lesson: Lesson, i: number): string | undefined {
  const step = lesson.steps[i];
  if (step.task === 'reword') return 'reword steps are not playable in text';
  if (step.task !== 'quiz' && partOf(lesson, i).claimMode === 'highlight') return 'highlight claim mode (selecting words with the mouse) is not playable in text';
  return undefined;
}

/** The claims in the passage (or tappable sentences) and claim bank the student can use on step `i`. */
function visibleItems(lesson: Lesson, i: number): { passage: Item[]; bank: Item[] } {
  const part = partOf(lesson, i);
  const passage: Item[] = [];
  if (part.claimMode === 'marked') {
    for (let seg = part.start; seg <= i; seg++) {
      Object.values(lesson.claims)
        .filter((c) => !isBank(c.source) && c.source.segment === seg)
        .sort((a, b) => (a.source as { start: number }).start - (b.source as { start: number }).start)
        .forEach((c) => passage.push({ label: String(c.number), text: c.passageText, source: c.source, claimId: c.id }));
    }
  } else if (part.claimMode === 'tap') {
    let n = 0;
    for (let seg = part.start; seg <= i; seg++) {
      const text = lesson.steps[seg].passage;
      const claims = Object.values(lesson.claims).flatMap((c) => (isBank(c.source) || c.source.segment !== seg ? [] : [{ id: c.id, start: c.source.start, end: c.source.end }]));
      for (const p of tapSegments(text, claims)) {
        if (p.tappable) passage.push({ label: String(++n), text: text.slice(p.start, p.end).trim(), source: { segment: seg, start: p.start, end: p.end }, claimId: p.claimId });
      }
    }
  }
  const bank: Item[] = [];
  if (lesson.steps[i].task === 'structure') {
    const available = Object.values(lesson.claims).filter((c) => isBank(c.source) && (c.bankStep ?? 0) <= i && partOf(lesson, c.bankStep ?? 0) === part);
    stableShuffle(available, (c) => c.id, lesson.id).forEach((c, k) => bank.push({ label: `B${k + 1}`, text: c.passageText, source: c.source, claimId: c.id }));
  }
  return { passage, bank };
}

/** The passage as shown: each claim (or tappable sentence) is preceded by its number. */
function renderPassage(lesson: Lesson, i: number): string {
  const part = partOf(lesson, i);
  const out: string[] = [];
  for (let seg = part.start; seg <= i; seg++) {
    const text = lesson.steps[seg].passage;
    if (!text) continue;
    const isNew = seg === i && lesson.steps.slice(part.start, seg).some((s) => s.passage);
    let body = text;
    if (part.claimMode === 'marked' || part.claimMode === 'tap') {
      const marks = Object.values(lesson.claims).flatMap((c) => (isBank(c.source) || c.source.segment !== seg ? [] : [{ id: c.id, start: c.source.start, end: c.source.end }]));
      const items = visibleItems(lesson, i).passage;
      const label = (start: number, end: number) => items.find((it) => !isBank(it.source) && it.source.segment === seg && it.source.start === start && it.source.end === end)?.label;
      const pieces =
        part.claimMode === 'marked'
          ? (() => {
              const sorted = [...marks].sort((a, b) => a.start - b.start);
              const parts: { start: number; end: number; tappable: boolean }[] = [];
              let pos = 0;
              for (const m of sorted) {
                if (m.start > pos) parts.push({ start: pos, end: m.start, tappable: false });
                parts.push({ start: m.start, end: m.end, tappable: true });
                pos = m.end;
              }
              if (pos < text.length) parts.push({ start: pos, end: text.length, tappable: false });
              return parts;
            })()
          : tapSegments(text, marks);
      body = pieces
        .map((p) => {
          const raw = text.slice(p.start, p.end);
          if (!p.tappable) return raw;
          // A piece may carry leading or trailing spaces (tap mode trims them): keep them outside the quotes.
          const lead = raw.length - raw.trimStart().length;
          const lab = label(p.start + lead, p.start + lead + raw.trim().length) ?? label(p.start, p.end);
          return `${raw.slice(0, lead)}[${lab}] «${raw.trim()}»${raw.slice(raw.trimEnd().length)}`;
        })
        .join('');
    }
    out.push(isNew ? `--- New in this step ---\n${body}` : body);
  }
  return out.join('\n\n');
}

// ---------------------------------------------------------------- answers -> maps

type Json = Record<string, unknown>;

const cleanLabel = (v: unknown): string => String(v).trim().replace(/^[[(]|[\])]$/g, '').toUpperCase();

function relationType(t: unknown): RelationType | undefined {
  const s = String(t).toLowerCase();
  if (s === 'support' || s === 'supports') return 'support';
  if (['objection', 'objects', 'objects to', 'rebuttal', 'rebuts', 'object'].includes(s)) return 'objection';
  if (['explains', 'explanation', 'explain'].includes(s)) return 'explanation';
  return undefined;
}

/** Builds the student's map from an answer, or returns what is wrong with it. */
function buildMap(lesson: Lesson, i: number, raw: unknown): { map: ArgumentMap } | { error: string } {
  const step = lesson.steps[i];
  const { passage, bank } = visibleItems(lesson, i);
  const items = new Map([...passage, ...bank].map((it) => [it.label, it]));
  const known = [...items.keys()].join(', ');
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { error: 'The answer must be a JSON object, e.g. {"conclusion":"3","relations":[...]}' };
  const a = raw as Json;
  let map = emptyMap();
  const ids = new Map<string, string>();
  const add = (v: unknown): string | { error: string } => {
    const label = cleanLabel(v);
    const it = items.get(label);
    if (!it) return { error: `There is no claim "${String(v)}" on this step. The claims you can use: ${known || '(none)'}` };
    if (!ids.has(label)) {
      map = ops.addNode(map, it.text, it.source);
      ids.set(label, map.nodes[map.nodes.length - 1].id);
    }
    return ids.get(label)!;
  };
  if (step.task === 'conclusion') {
    if (a.conclusion === undefined) return { error: 'Give the claim you pick as {"conclusion":"<number>"}.' };
    const id = add(a.conclusion);
    if (typeof id !== 'string') return id;
    return { map: { ...map, conclusion: id } };
  }
  let conclusion: string | undefined;
  if (a.conclusion !== undefined && a.conclusion !== null && a.conclusion !== '') {
    const id = add(a.conclusion);
    if (typeof id !== 'string') return id;
    conclusion = id;
  }
  for (const c of Array.isArray(a.claims) ? a.claims : []) {
    const id = add(c);
    if (typeof id !== 'string') return id;
  }
  const relations = a.relations ?? [];
  if (!Array.isArray(relations)) return { error: '"relations" must be a list of {"type","from","to"} objects.' };
  for (const [k, r] of relations.entries()) {
    const rel = r as Json;
    const type = relationType(rel?.type);
    if (!type) return { error: `Relation ${k + 1}: "type" must be support, objection or explains.` };
    const from = Array.isArray(rel.from) ? rel.from : rel.from === undefined ? [] : [rel.from];
    if (!from.length || rel.to === undefined || Array.isArray(rel.to)) return { error: `Relation ${k + 1}: give "from" (a list of claim numbers) and "to" (one claim number).` };
    const fromIds: string[] = [];
    for (const f of from) {
      const id = add(f);
      if (typeof id !== 'string') return id;
      fromIds.push(id);
    }
    const to = add(rel.to);
    if (typeof to !== 'string') return to;
    map = ops.addRelation(map, type, fromIds, to);
  }
  return { map: { ...map, conclusion } };
}

// ---------------------------------------------------------------- attempt log

export interface Attempt {
  lesson: string;
  step: number;
  attempt: number;
  session: string;
  answer: unknown;
  score: number;
  correct: boolean;
  earned?: number;
  possible?: number;
  state?: QuizState;
  activity?: ActivityState;
  ts: string;
}

const logPath = (session: string) => join(SCRATCH, `${session}.jsonl`);

function readAttempts(session: string): Attempt[] {
  const p = logPath(session);
  if (!existsSync(p)) return [];
  return readFileSync(p, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l) as Attempt);
}

// ---------------------------------------------------------------- show

const taskName = (lesson: Lesson, i: number) => {
  const step = lesson.steps[i];
  const part = partOf(lesson, i);
  const guided = step.coach.length ? ', guided' : '';
  switch (step.task) {
    case 'quiz':
      return 'quiz';
    case 'venn':
      return step.venn?.mode === 'read' ? 'read a Venn diagram' : 'draw a Venn diagram';
    case 'count':
      return 'read a count picture';
    case 'cases':
      return step.cases?.mode === 'read' ? 'read a table of cases' : 'fill in a table of cases';
    case 'counterexample':
      return (step.statementCx ?? step.counterexample)?.valid ? 'find a counterexample, or say there is none' : 'find a counterexample';
    case 'world':
      return 'read a table of cases';
    case 'conclusion':
      return `pick the ${vocab(part.kind).conclusion}${guided}`;
    case 'structure':
      return `build a map (${part.claimMode} mode${guided})`;
    default:
      return step.task;
  }
};

const answerLabelDoc = 'Name claims by the numbers shown: [3] in the passage, B1 in the claim bank.';

function cmdList(id: string): string {
  const lesson = loadLesson(id);
  const lines = [`${lesson.title} (${lesson.id}): ${lesson.steps.length} steps`, ...(lesson.warnings ?? []).map((w) => `  warning: ${w}`)];
  lesson.steps.forEach((s, i) => {
    const part = partOf(lesson, i);
    const bits = [lesson.parts.length > 1 ? `[${part.title ?? `Part ${partIndexOf(lesson, i) + 1}`}]` : '', s.title ?? '(untitled)', `(${taskName(lesson, i)})`];
    const why = unplayable(lesson, i);
    lines.push(`${String(i + 1).padStart(3)}. ${bits.filter(Boolean).join(' ')}${why ? `  ** not playable: ${why}` : ''}`);
  });
  return lines.join('\n');
}

const paragraphs = (t: string) => t.split(/\n\n/).join('\n\n');

function quizBlocks(step: Step): number[][] {
  const blocks: number[][] = [];
  step.questions.forEach((q, i) => {
    const last = blocks[blocks.length - 1];
    if (q.group !== undefined && last && step.questions[last[0]].group === q.group) last.push(i);
    else blocks.push([i]);
  });
  return blocks;
}

function renderQuiz(step: Step): { text: string; example: Record<string, unknown> } {
  const out: string[] = [];
  const example: Record<string, unknown> = {};
  const alt = (img: { alt: string } | undefined) => (img?.alt ? `[Picture: ${img.alt}]` : '');
  for (const block of quizBlocks(step)) {
    const first = step.questions[block[0]];
    if (first.definition !== undefined) {
      out.push(`${first.prompt}`, 'Choose the term for each meaning. Each term is used at most once, and some may not be used at all.', 'Terms:');
      first.options.forEach((o, k) => out.push(`  ${k + 1}) ${o.text}`));
      block.forEach((i) => {
        out.push(`Q${i + 1}. Meaning: ${step.questions[i].definition}`);
        example[String(i + 1)] = '<option number>';
      });
    } else if (first.group !== undefined) {
      out.push(`${first.prompt}`, 'Choose one category for each item. Categories:');
      first.options.forEach((o, k) => out.push(`  ${k + 1}) ${o.text}`));
      block.forEach((i) => {
        const q = step.questions[i];
        out.push(`Q${i + 1}. ${q.passage ?? ''}${q.image ? ` ${alt(q.image)}` : ''}`);
        example[String(i + 1)] = '<option number>';
      });
    } else {
      const q = first;
      const i = block[0];
      out.push(`Q${i + 1}. ${q.prompt}${q.select === 'all' ? ' (Choose all that apply.)' : ''}`);
      if (q.passage) out.push(...q.passage.split(/\n\n/).map((p) => `    ${p}`));
      if (q.image) out.push(`    ${alt(q.image)}`);
      q.options.forEach((o, k) => out.push(`  ${k + 1}) ${o.text}`));
      example[String(i + 1)] = q.select === 'all' ? '[<option numbers>]' : '<option number>';
    }
    out.push('');
  }
  return { text: out.join('\n').trimEnd(), example };
}

const place = (id: string) => id;

function groupLines(names: { plural: Record<string, string | undefined>; x?: string }, groups: string[]) {
  return `Groups: ${groups.map((g) => `${g} = ${names.plural[g]}`).join('; ')}.${names.x ? ` The individual: ${names.x}.` : ''}`;
}

function renderVenn(step: Step): string[] {
  const d = step.venn!;
  const out: string[] = ['', 'THE ARGUMENT'];
  d.premises.forEach((p, k) => out.push(`  Premise ${k + 1}: ${sentence(p, d.names)}`));
  out.push(`  Conclusion: ${sentence(d.conclusion, d.names)}`, '', groupLines(d.names, d.groups));
  const vl = vennLayout(d.groups, d.names);
  out.push('');
  if (d.mode === 'read') {
    out.push('THE DIAGRAM (already drawn from the premises; you cannot change it)');
    const k = keyAnswer(d);
    out.push(describeStudentVenn(vl, d.names, k.shaded, k.mark));
    out.push('', 'ANSWER FORMAT', 'Is the conclusion already in the picture? The app\'s two buttons are "Yes: valid" and "No: invalid". Answer with the verdict only:', '  {"verdict":"valid"} (Yes: valid)   or   {"verdict":"invalid"} (No: invalid)');
    return out;
  }
  out.push('THE PICTURE', 'Draw one circle per group. Shading a part means it is EMPTY. The individual has one mark (a diamond), which goes inside one part, or on the edge between two parts when the premises do not say which side of it the individual is on. Then look: is the conclusion already in your picture?');
  out.push('', 'PARTS OF THE PICTURE you can shade (use these names in "shade")');
  for (const r of regionsFor(d.groups)) out.push(`  ${r.padEnd(6)} ${regionLabel(r, d.groups, d.names)}`);
  if (d.names.x) {
    out.push('', `PLACES for the mark of ${d.names.x} (use one in "x": a part, or two parts joined by | for the line between them)`);
    for (const t of vl.targets) out.push(`  ${place(t.id).padEnd(12)} ${t.label}`);
  }
  out.push('', 'ANSWER FORMAT', 'The whole picture as it stands, and your verdict on "Is the conclusion already in your picture?" ("valid" is the button "Yes: valid", "invalid" is "No: invalid"):');
  out.push(`  (the shape only, not an answer: {"shade":[<part ids>]${d.names.x ? ',"x":<place id>' : ''},"verdict":"valid"|"invalid"})`);
  out.push('Once your picture is right it is locked, and you need only give the verdict again.');
  return out;
}

function renderCount(step: Step): string[] {
  const d = step.count!;
  const out: string[] = ['', 'THE ARGUMENT'];
  d.premises.forEach((p, k) => out.push(`  Premise ${k + 1}: ${sentence(p, d.names)}`));
  out.push(`  Conclusion: ${sentence(d.conclusion, d.names)}`, '', groupLines(d.names, d.groups));
  out.push('', 'THE COUNT PICTURE (one dot per case; the circles overlap)');
  for (const r of regionsFor(d.groups)) out.push(`  ${regionLabel(r, d.groups, d.names).replace(/^./, (c) => c.toUpperCase())} (${r}): ${dotsWord(d.dots[r] ?? 0)}`);
  out.push(`  ${d.names.x} is the new case: not one of the dots, and not drawn in the picture.`);
  out.push('', 'QUESTIONS');
  const shape: string[] = [];
  d.ask.forEach((a, k) => {
    if (a === 'count') {
      out.push(`  count: ${countQuestion(d)}`);
      shape.push('"count":<number>');
    } else if (a === 'strength') {
      out.push(`  strength: ${STRENGTH_QUESTION} (strong / weak)`);
      shape.push('"strength":"strong"|"weak"');
    } else {
      out.push(`  weaken: ${d.weaken!.prompt}`);
      d.weaken!.options.forEach((o, j) => out.push(`     ${j + 1}) ${o.text}`));
      shape.push('"weaken":<option number>');
    }
    void k;
  });
  out.push('', 'ANSWER FORMAT', 'Answer every part asked. A part you have already got right is locked.', `  (the shape only, not an answer: {${shape.join(',')}})`);
  return out;
}

const worldTableText = (step: Step): string[] => {
  const d = step.world!;
  const out: string[] = ['', 'THE TABLE OF CASES (each premise rules out the cases that break it; the cases left are the ones it leaves open)'];
  d.rows.forEach((r, i) => {
    const premises = d.premises.map((_, k) => `premise ${k + 1}: ${r.premises[k] ? 'fits' : 'ruled out'}`).join('; ');
    const left = r.kind !== 'out';
    out.push(`  ${rowLabel(d, i)}${r.example ? ` (for example ${r.example})` : ''} | ${premises} | still possible: ${left ? 'yes' : 'no'}${left ? ` | conclusion: ${r.conclusion ? 'true' : 'false'}` : ''}`);
  });
  return out;
};

function renderWorld(step: Step): string[] {
  const d = step.world!;
  const out: string[] = ['', 'THE ARGUMENT'];
  d.premises.forEach((p, k) => out.push(`  Premise ${k + 1}: ${sentence(p, d.names)}`));
  out.push(`  Conclusion: ${sentence(d.conclusion, d.names)}`, '', groupLines(d.names, d.groups));
  out.push(...worldTableText(step));
  out.push('', 'QUESTION: Is the conclusion false in any case the premises leave open?');
  for (const i of openCases(d)) out.push(`  ${i + 1}) Yes: ${rowLabel(d, i)}`);
  out.push(`  none) No: the conclusion is true in all of them`, '', 'ANSWER FORMAT', `  {"case": <case number>}   or   {"case": "none"}   (the shape only, not an answer)`);
  return out;
}

function renderCounterexample(step: Step): string[] {
  const d = step.counterexample!;
  const out: string[] = ['', d.speaker ? `${d.speaker.toUpperCase()} SAYS` : 'THE ARGUMENT IN WORDS'];
  d.premises.forEach((p, k) => out.push(`  Premise ${k + 1}: ${p}`));
  out.push(`  Conclusion: ${d.conclusion}`);
  const ft = formText(d);
  if (d.findForm) {
    out.push('', 'THE ARGUMENT WITH ITS LOGICAL WORDS KEPT (all, no, not, is, so), EACH PIECE OF CONTENT MARKED WITH ITS LETTER');
    for (const l of d.letters) out.push(`  ${l} = ${keyText(d, l)}`);
    out.push('', 'QUESTION 1: Which form does it have? Keep the logical words (all, no, not, is, so); put a letter in place of each piece of content. (A letter stands for the same piece of content every time.)');
    d.findForm.options.forEach((o, i) => out.push(`  ${i + 1}) ${o.premises.join('. ')}. So ${o.conclusion}.`));
  } else {
    out.push('', 'ITS FORM (letters only)');
    ft.premises.forEach((p, k) => out.push(`  Premise ${k + 1}: ${p}`));
    out.push(`  So: ${ft.conclusion}`);
    for (const l of d.letters) out.push(`  ${l} stands for ${keyText(d, l)} in the original`);
  }
  out.push('', `${d.findForm ? 'QUESTION 2: ' : ''}CHOOSE A TERM FOR EACH LETTER${differentNote(d) ? ` (${differentNote(d)})` : ''}, to make a new argument with the same form: every premise plainly true and the conclusion plainly false.`);
  for (const l of d.letters) out.push(`  ${l}: ${(d.choices[l] ?? []).map((id) => termLabel(l, id)).join(' | ')}`);
  out.push('  Or, if you are sure no terms can work: {"declare": true}  (the button "No terms will work: this form is valid"; it is a final answer, wrong if some terms do work)');
  if (d.valid) out.push('  You can also try terms as often as you like: {"terms":{...}} is checked and costs nothing for a valid form (it only shows what happens); only {"declare":true} is a final answer.');
  if (!d.valid) out.push('', `${d.findForm ? 'QUESTION 3' : 'QUESTION 2'} (once your counterexample is right): ${d.show!.prompt}`, ...d.show!.options.map((o, i) => `  ${i + 1}) ${o.text}`));
  const shape = [...(d.findForm ? ['"form":<option number>'] : []), `"terms":{${d.letters.map((l) => `"${l}":"<term from the list>"`).join(',')}}`, ...(d.valid ? [] : ['"show":<option number>'])];
  out.push('', 'ANSWER FORMAT', 'Answer the parts open now (a part you have got right is locked); terms are named as in the lists.', `  (the shape only, not an answer: {${shape.join(',')}}${d.valid ? '; or {"declare":true}' : ''})`);
  return out;
}

/** "✗ Not quite. <message>", or "✗ <message>" when the message only asks for an answer. */
const wrongLine = (message?: string) => {
  const f = feedbackText(message);
  return `✗ ${f.lead ? 'Not quite. ' : ''}${f.text}`;
};

function answerCounterexample(lesson: Lesson, i: number, raw: unknown, prior: ActivityState | undefined): Outcome {
  const d = lesson.steps[i].counterexample!;
  const fail = (text: string): Outcome => ({ text, correct: false, score: 0, invalid: true });
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return fail('The answer must be a JSON object, e.g. {"terms":{"A":"<term>","B":"<term>"},"show":<option number>}');
  const a = raw as Json;
  const P = partsOf(d);
  let state = normalizeCounterexample(d, prior);
  const locked: string[] = [];
  if (P.form >= 0 && state.right[P.form] && a.form !== undefined) locked.push('the form');
  if (state.right[P.cx] && (a.terms !== undefined || a.declare !== undefined)) locked.push(d.valid ? 'the answer' : 'the terms');
  if (P.show >= 0 && state.right[P.show] && a.show !== undefined) locked.push('what it shows');
  if (a.form !== undefined) {
    if (!d.findForm) return fail('This step does not ask for the form.');
    const k = Number(a.form) - 1;
    if (!Number.isInteger(k) || k < 0 || k >= d.findForm.options.length) return fail(`"form" is an option number, 1 to ${d.findForm.options.length}.`);
    if (!state.right[P.form]) state.formPick = k;
  }
  if (a.terms !== undefined) {
    if (!a.terms || typeof a.terms !== 'object' || Array.isArray(a.terms)) return fail('"terms" is an object like {"A":"<term>","B":"<term>"}, naming terms as in the lists.');
    for (const [l, v] of Object.entries(a.terms as Json)) {
      const li = d.letters.indexOf(l as never);
      if (li < 0) return fail(`"${l}" is not a letter of this form (${d.letters.join(', ')}).`);
      const id = (d.choices[l as 'A'] ?? []).find((c) => c === String(v) || termLabel(l as 'A', c).toLowerCase() === String(v).trim().toLowerCase());
      if (!id) return fail(`"${String(v)}" is not one of the terms offered for ${l}: ${(d.choices[l as 'A'] ?? []).map((c) => termLabel(l as 'A', c)).join(' | ')}.`);
      if (!state.right[P.cx]) state.picks[li] = id;
    }
  }
  if (a.show !== undefined) {
    if (d.valid) return fail('This step has no "what does it show" question: the form is valid, so you answer with terms you try, or {"declare": true}.');
    const k = optionIndex(d.show!.options, a.show);
    if (k === undefined) return fail(`"show" is an option number, 1 to ${d.show!.options.length}.`);
    state.show = k;
  }
  const declare = a.declare === true;
  const lines: string[] = [];
  let step = 0;
  for (; step < 3; step++) {
    if (counterexamplePassed(state)) break;
    const open = P.form >= 0 && !state.right[P.form] ? 'form' : !state.right[P.cx] ? 'terms' : 'show';
    if (open === 'form' && state.formPick === null) return step ? done() : fail('Choose the form: {"form": <option number>}.');
    if (open === 'terms' && !declare && !canCheckTerms(d, state.picks)) return step ? done() : fail(`Choose a term for every letter (${d.letters.join(', ')})${differentNote(d) ? `, ${differentNote(d)}` : ''}; or {"declare": true}.`);
    if (open === 'show' && state.show === null) return step ? done() : fail('Answer "what does your counterexample show?": {"show": <option number>}.');
    const before = state.right.filter(Boolean).length;
    const out = checkCounterexample(d, state, open === 'terms' && declare);
    state = out.state;
    if (out.form && !out.form.right) lines.push(`Form: ${wrongLine(out.form.message)}`);
    if (out.terms && !out.terms.right) {
      lines.push(`Terms: ${wrongLine(out.terms.message)}`);
      if (out.terms.hint) lines.push(`${out.terms.hint} (The app also marks that term in its list.)`);
    }
    if (out.show && !out.show.right) lines.push(`What it shows: ${wrongLine(out.show.message)}`);
    // One Check is one call: it ends when a part is wrong, and so does a Check on the terms (it goes on to "what it shows" itself).
    // Only a form that has just been right lets the next Check (on the terms, if you gave them) follow.
    if (counterexamplePassed(state) || open !== 'form' || state.right.filter(Boolean).length === before) break;
    if (a.terms === undefined && !declare) break;
  }
  return done();
  function done(): Outcome {
    const passed = counterexamplePassed(state);
    const parts = ['form', 'terms', 'show'].filter((n) => (n === 'form' ? P.form >= 0 : n === 'show' ? P.show >= 0 : true));
    const status = parts.map((n, k) => `${n === 'form' ? 'Form' : n === 'terms' ? (d.valid ? 'Terms or "valid"' : 'Counterexample') : 'What it shows'}: ${state.right[k] ? '✓ right (locked)' : '✗ not right yet'}`);
    const seen = new Set<string>();
    if (locked.length) lines.push(`Not changed (already right and locked): ${locked.join(', ')}. What you sent for ${locked.length === 1 ? 'it was' : 'them was'} ignored.`);
    const unique = [...status, ...lines].filter((l) => (seen.has(l) ? false : (seen.add(l), true)));
    if (state.right[P.cx] && !d.valid) unique.push(`Your argument: ${filledSentences(d, state.picks).premises.join('. ')}. So ${filledSentences(d, state.picks).conclusion.replace(/^(All|No) /, (m) => m.toLowerCase())}.`);
    if (passed && lesson.steps[i].explain) unique.push(lesson.steps[i].explain!);
    const head = `Result: ${state.right.filter(Boolean).length} of ${state.right.length} parts right${passed ? '. Step complete.' : '. Fix what is marked ✗ and check again.'}`;
    return { text: [head, ...unique].join('\n'), correct: passed, score: counterexampleFraction(d, state), activity: state };
  }
}


// ---------------------------------------------------------------- statement-form counterexample steps

function renderStatementCx(step: Step): string[] {
  const d = step.statementCx!;
  const out: string[] = ['', d.speaker ? `${d.speaker.toUpperCase()} SAYS` : 'THE ARGUMENT IN WORDS'];
  d.premises.forEach((p, k) => out.push(`  Premise ${k + 1}: ${p}`));
  out.push(`  Conclusion: ${d.conclusion}`);
  const ft = stmtFormText(d);
  if (d.findForm) {
    out.push('', 'EACH WHOLE STATEMENT OF THE ARGUMENT, MARKED WITH ITS LETTER');
    for (const l of d.letters) out.push(`  ${l} = ${stmtKeyText(d, l)}`);
    out.push('', 'QUESTION 1: Which form does it have? Keep the logical words (if, then, or, not, so); put a letter in place of each whole statement. (A letter stands for the same statement every time.)');
    d.findForm.options.forEach((o, i) => out.push(`  ${i + 1}) ${o.premises.join('. ')}. So ${o.conclusion.replace(/^If /, 'if ').replace(/^Not /, 'not ')}.`));
  } else {
    out.push('', 'ITS FORM (letters only)');
    ft.premises.forEach((p, k) => out.push(`  Premise ${k + 1}: ${p}`));
    out.push(`  So: ${ft.conclusion}`);
    for (const l of d.letters) out.push(`  ${l} stands for "${stmtKeyText(d, l)}" in the original`);
  }
  out.push('', `${d.findForm ? 'QUESTION 2: ' : ''}CHOOSE A STATEMENT FOR EACH LETTER, to make a new argument with the same form: every premise plainly true and the conclusion plainly false, in the real world.`);
  out.push('  (An if-then statement is plainly true when its if-part really does lead to its then-part; it is false only when the if-part is true and the then-part false.)');
  for (const l of d.letters) out.push(`  ${l}: ${(d.choices[l] ?? []).map((c) => c.text).join(' | ')}`);
  out.push('  Or, if you are sure no statements can work: {"declare": true}  (the button "No content will work: this form is valid"; it is a final answer, wrong if some statements do work)');
  if (d.valid) out.push('  You can also try terms as often as you like: {"terms":{...}} is checked and costs nothing for a valid form (it only shows what happens); only {"declare":true} is a final answer.');
  if (!d.valid) out.push('', `${d.findForm ? 'QUESTION 3' : 'QUESTION 2'} (once your counterexample is right): ${d.show!.prompt}`, ...d.show!.options.map((o, i) => `  ${i + 1}) ${o.text}`));
  const shape = [...(d.findForm ? ['"form":<option number>'] : []), `"terms":{${d.letters.map((l) => `"${l}":"<statement from the list>"`).join(',')}}`, ...(d.valid ? [] : ['"show":<option number>'])];
  out.push('', 'ANSWER FORMAT', 'Answer the parts open now (a part you have got right is locked); statements are named by their exact words in the lists.', `  (the shape only, not an answer: {${shape.join(',')}}${d.valid ? '; or {"declare":true}' : ''})`);
  return out;
}

function answerStatementCx(lesson: Lesson, i: number, raw: unknown, prior: ActivityState | undefined): Outcome {
  const d = lesson.steps[i].statementCx!;
  const fail = (text: string): Outcome => ({ text, correct: false, score: 0, invalid: true });
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return fail('The answer must be a JSON object, e.g. {"terms":{"P":"<statement>","Q":"<statement>"},"show":<option number>}');
  const a = raw as Json;
  const P = partsOf(d);
  let state = normalizeStatementCx(d, prior);
  const locked: string[] = [];
  if (P.form >= 0 && state.right[P.form] && a.form !== undefined) locked.push('the form');
  if (state.right[P.cx] && (a.terms !== undefined || a.declare !== undefined)) locked.push(d.valid ? 'the answer' : 'the statements');
  if (P.show >= 0 && state.right[P.show] && a.show !== undefined) locked.push('what it shows');
  if (a.form !== undefined) {
    if (!d.findForm) return fail('This step does not ask for the form.');
    const k = Number(a.form) - 1;
    if (!Number.isInteger(k) || k < 0 || k >= d.findForm.options.length) return fail(`"form" is an option number, 1 to ${d.findForm.options.length}.`);
    if (!state.right[P.form]) state.formPick = k;
  }
  if (a.terms !== undefined) {
    if (!a.terms || typeof a.terms !== 'object' || Array.isArray(a.terms)) return fail('"terms" is an object like {"P":"<statement>","Q":"<statement>"}, naming statements as in the lists.');
    for (const [l, v] of Object.entries(a.terms as Json)) {
      const li = d.letters.indexOf(l as never);
      if (li < 0) return fail(`"${l}" is not a letter of this form (${d.letters.join(', ')}).`);
      const c = (d.choices[l as 'P'] ?? []).find((x) => x.text.toLowerCase() === String(v).trim().toLowerCase());
      if (!c) return fail(`"${String(v)}" is not one of the statements offered for ${l}: ${(d.choices[l as 'P'] ?? []).map((x) => x.text).join(' | ')}.`);
      if (!state.right[P.cx]) state.picks[li] = c.id;
    }
  }
  if (a.show !== undefined) {
    if (d.valid) return fail('This step has no "what does it show" question: the form is valid, so you answer with statements you try, or {"declare": true}.');
    const k = optionIndex(d.show!.options, a.show);
    if (k === undefined) return fail(`"show" is an option number, 1 to ${d.show!.options.length}.`);
    state.show = k;
  }
  const declare = a.declare === true;
  const lines: string[] = [];
  for (let step = 0; step < 3; step++) {
    if (counterexamplePassed(state)) break;
    const open = P.form >= 0 && !state.right[P.form] ? 'form' : !state.right[P.cx] ? 'terms' : 'show';
    if (open === 'form' && state.formPick === null) return step ? done() : fail('Choose the form: {"form": <option number>}.');
    if (open === 'terms' && !declare && !stmtComplete(d, state.picks)) return step ? done() : fail(`Choose a statement for every letter (${d.letters.join(', ')}); or {"declare": true}.`);
    if (open === 'show' && state.show === null) return step ? done() : fail('Answer "what does your counterexample show?": {"show": <option number>}.');
    const before = state.right.filter(Boolean).length;
    const out = checkStatementCx(d, state, open === 'terms' && declare);
    state = out.state;
    if (out.form && !out.form.right) lines.push(`Form: ${wrongLine(out.form.message)}`);
    if (out.terms && !out.terms.right) {
      lines.push(`Statements: ${wrongLine(out.terms.message)}`);
      if (out.terms.hint) lines.push(`${out.terms.hint} (The app also marks that statement in its list.)`);
    }
    if (out.show && !out.show.right) lines.push(`What it shows: ${wrongLine(out.show.message)}`);
    if (counterexamplePassed(state) || open !== 'form' || state.right.filter(Boolean).length === before) break;
    if (a.terms === undefined && !declare) break;
  }
  return done();
  function done(): Outcome {
    const passed = counterexamplePassed(state);
    const parts = ['form', 'terms', 'show'].filter((n) => (n === 'form' ? P.form >= 0 : n === 'show' ? P.show >= 0 : true));
    const status = parts.map((n, k) => `${n === 'form' ? 'Form' : n === 'terms' ? (d.valid ? 'Statements or "valid"' : 'Counterexample') : 'What it shows'}: ${state.right[k] ? '✓ right (locked)' : '✗ not right yet'}`);
    const seen = new Set<string>();
    if (locked.length) lines.push(`Not changed (already right and locked): ${locked.join(', ')}. What you sent for ${locked.length === 1 ? 'it was' : 'them was'} ignored.`);
    const unique = [...status, ...lines].filter((l) => (seen.has(l) ? false : (seen.add(l), true)));
    if (state.right[P.cx] && !d.valid) unique.push(`Your argument: ${stmtFilled(d, state.picks).premises.join('. ')}. So ${stmtFilled(d, state.picks).conclusion.replace(/^If /, 'if ').replace(/^Not /, 'not ')}.`);
    if (passed && lesson.steps[i].explain) unique.push(lesson.steps[i].explain!);
    const head = `Result: ${state.right.filter(Boolean).length} of ${state.right.length} parts right${passed ? '. Step complete.' : '. Fix what is marked ✗ and check again.'}`;
    return { text: [head, ...unique].join('\n'), correct: passed, score: counterexampleFractionStatement(d, state), activity: state };
  }
}

// ---------------------------------------------------------------- cases steps

/** The table as the student sees it: each case in words and what each premise does to it (columns done so far; all of them in read mode). */
function casesTableText(step: Step, state?: ReturnType<typeof normalizeCases>): string[] {
  const d = step.cases!;
  const fill = d.mode === 'fill';
  const done = !!state && casesPassed(state);
  const out: string[] = [];
  d.rows.forEach((r, i) => {
    const parts: string[] = [];
    d.premises.forEach((_, c) => {
      if (!fill || state?.right[c]) parts.push(`${d.columns === 1 ? 'premise' : `premise ${c + 1}`}: ${r.premises[c] ? 'fits' : 'ruled out'}`);
    });
    if (!fill || (state && state.right.slice(0, casesParts(d).premises).every(Boolean))) parts.push(`still possible: ${r.kind === 'out' ? 'no' : 'yes'}`);
    if (r.kind !== 'out' && (!fill || done)) parts.push(`conclusion: ${r.conclusion ? 'true' : done ? 'false: a counterexample' : 'false'}`);
    out.push(`  ${casesRowLabel(d, i)}${parts.length ? ` | ${parts.join(' | ')}` : ''}`);
  });
  return out;
}

function renderCases(step: Step): string[] {
  const d = step.cases!;
  const P = casesParts(d);
  const out: string[] = ['', 'THE ARGUMENT, WITH A LETTER FOR EACH STATEMENT'];
  d.premises.forEach((p, k) => out.push(`  Premise ${k + 1}: ${formatStatement(p)}${d.block.premises[k].text ? `   "${d.block.premises[k].text}"` : ''}`));
  out.push(`  So: ${formatStatement(d.conclusion)}${d.block.conclusion?.text ? `   "${d.block.conclusion.text}"` : ''}`);
  for (const l of d.letters) out.push(`  ${l} stands for: ${d.block.key[l]!.text}`);
  out.push('', 'A case is one way things could be: it says which of the statements are true and which are false. A premise rules out a case when the premise would be false in that case. A counterexample is a case the premises leave open where the conclusion is false.');
  out.push('', d.mode === 'read' ? 'THE FINISHED TABLE OF CASES (each premise has ruled out the cases it breaks; the conclusion is shown for the cases left)' : 'THE CASES (nothing is ruled out yet; each row is a button in the app)');
  out.push(...casesTableText(step));
  if (d.mode === 'fill') {
    out.push('', 'WHAT YOU DO, IN ORDER (one part at a time; a part you have got right is locked)');
    d.premises.forEach((p, k) => out.push(`  Part ${k + 1}: tap every case where ${d.columns === 1 ? 'the premise' : `premise ${k + 1}`} (${formatStatement(p)}) is false${k > 0 ? ' (cases an earlier premise already struck out can be left alone: either way is accepted)' : ''}`));
    out.push(`  Part ${P.verdict + 1}: look only at the cases still possible: is the conclusion true in every one of them (valid), or false in some (invalid)?`, '  Then, only if the argument is invalid: tap a counterexample case (this question appears after a right verdict).');
  } else {
    out.push('', `QUESTION 1: Which cases does ${d.columns === 1 ? 'the premise' : 'premise 1'} (${formatStatement(d.premises[0])}) rule out? Choose all that apply.`, `QUESTION 2: Look only at the cases still possible. Is the conclusion true in every one of them (valid) or false in some (invalid)?`, 'QUESTION 3 (appears once an invalid verdict is right): which case is a counterexample?');
  }
  out.push('', 'ANSWER FORMAT', 'Answer the parts open now; one call checks the parts in order and stops at the first one that is wrong. Premises are named by number, cases by their numbers.', `  (the shape only, not an answer: {"rules_out":{${d.mode === 'fill' ? d.premises.map((_, k) => `"${k + 1}":[<case numbers>]`).join(',') : '"1":[<case numbers>]'}},"verdict":"valid"|"invalid","case":<case number>})`);
  return out;
}

function answerCases(lesson: Lesson, i: number, raw: unknown, prior: ActivityState | undefined): Outcome {
  const d = lesson.steps[i].cases!;
  const fail = (text: string): Outcome => ({ text, correct: false, score: 0, invalid: true });
  const shape = 'e.g. {"rules_out":{"1":[2,3]}} or {"verdict":"invalid"} or {"case":3}';
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return fail(`The answer must be a JSON object, ${shape}`);
  const a = raw as Json;
  const P = casesParts(d);
  let state = normalizeCases(d, prior);
  const lines: string[] = [];
  const locked: string[] = [];
  const supplied = { rules: new Set<number>(), verdict: false, pick: false };
  let ignoredCase = false;
  if (a.rules_out !== undefined) {
    const ro = a.rules_out;
    if (!ro || typeof ro !== 'object' || Array.isArray(ro)) return fail('"rules_out" is an object keyed by premise number, e.g. {"1":[2,3]}.');
    for (const [key, cases] of Object.entries(ro as Json)) {
      const k = Number(key) - 1;
      const part = d.mode === 'fill' ? k : 0;
      if (!Number.isInteger(k) || (d.mode === 'fill' ? k < 0 || k >= d.columns : k !== 0)) return fail(`"rules_out" has premises ${d.mode === 'fill' ? `1 to ${d.columns}` : 'only 1 (read mode)'}, not "${key}".`);
      if (!Array.isArray(cases) || !cases.every((c) => Number.isInteger(c) && c >= 1 && c <= d.rows.length)) return fail(`"rules_out" for premise ${key} is a list of case numbers, 1 to ${d.rows.length}.`);
      if (state.right[part]) {
        locked.push(`premise ${key}`);
        continue;
      }
      d.rows.forEach((_, r) => (state.cells[r * d.columns + k] = (cases as number[]).includes(r + 1) ? 1 : 0));
      supplied.rules.add(part);
    }
  }
  if (a.verdict !== undefined) {
    const v = String(a.verdict).trim().toLowerCase();
    if (v !== 'valid' && v !== 'invalid') return fail('"verdict" is "valid" or "invalid".');
    if (state.right[P.verdict]) locked.push('the verdict');
    else {
      state.verdict = v;
      supplied.verdict = true;
    }
  }
  if (a.case !== undefined) {
    const c = Number(a.case) - 1;
    if (!Number.isInteger(c) || c < 0 || c >= d.rows.length) return fail(`"case" is a case number, 1 to ${d.rows.length}.`);
    if (P.cx < 0) {
      // A valid argument has no counterexample question. With a verdict in the same answer, grade the verdict and ignore "case".
      if (a.verdict === undefined) return fail('This argument has no counterexample question (the question appears only when the argument is invalid). Answer {"verdict":"valid"|"invalid"} instead.');
      ignoredCase = true;
    } else if (state.right[P.cx]) locked.push('the counterexample');
    else if (!ignoredCase) {
      state.pick = c;
      supplied.pick = true;
    }
  }
  if (!supplied.rules.size && !supplied.verdict && !supplied.pick) return fail(`Give your answer for the part now open, ${shape}.`);
  for (let n = 0; n < 8; n++) {
    const stage = casesStage(state);
    if (stage === null) break;
    const ready = stage < P.premises ? supplied.rules.has(d.mode === 'fill' ? stage : 0) : stage === P.verdict ? supplied.verdict : supplied.pick;
    if (!ready) {
      if (n === 0) return fail(`The part now open is ${stage < P.premises ? `the cases that ${d.columns === 1 ? 'the premise' : d.mode === 'fill' ? `premise ${stage + 1}` : 'premise 1'} rules out ({"rules_out":{"${d.mode === 'fill' ? stage + 1 : 1}":[...]}})` : stage === P.verdict ? 'the verdict ({"verdict":"valid"|"invalid"})' : 'the counterexample case ({"case":<number>})'}; answer that first.`);
      break;
    }
    const out = checkCases(d, state);
    state = out.state;
    if (out.feedback && !out.feedback.right) {
      lines.push(`${stage < P.premises ? (d.columns === 1 || d.mode === 'read' ? 'Premise' : `Premise ${stage + 1}`) : stage === P.verdict ? 'Verdict' : 'Counterexample'}: ${wrongLine(out.feedback.message)}`);
      break;
    }
  }
  const passed = casesPassed(state);
  const names = [...Array.from({ length: P.premises }, (_, k) => (d.mode === 'read' ? 'Cases that premise 1 rules out' : `Premise ${k + 1}`)), 'Valid or invalid', ...(P.cx >= 0 ? ['Counterexample case'] : [])];
  const status = names.map((n, k) => `${n}: ${state.right[k] ? '✓ right (locked)' : '✗ not right yet'}`);
  if (locked.length) lines.push(`Not changed (already right and locked): ${locked.join(', ')}. What you sent for ${locked.length === 1 ? 'it was' : 'them was'} ignored.`);
  if (ignoredCase) lines.push('Note: "case" was ignored, because this argument is valid and has no counterexample question.');
  const extra: string[] = [];
  if (state.right.slice(0, P.premises).some(Boolean) && d.mode === 'fill') extra.push('', 'THE TABLE NOW', ...casesTableText(lesson.steps[i], state));
  if (passed) extra.push('', casesVerdictLine(d), ...(lesson.steps[i].explain ? [lesson.steps[i].explain!] : []));
  const head = `Result: ${state.right.filter(Boolean).length} of ${state.right.length} parts right${passed ? '. Step complete.' : '. Fix what is marked ✗ and check again.'}`;
  return { text: [head, ...status, ...lines, ...extra].join('\n'), correct: passed, score: casesFraction(d, state), activity: state };
}

// ---------------------------------------------------------------- table steps

function tableText(step: Step, state?: ReturnType<typeof normalizeTable>): string[] {
  const d = step.table!;
  const head = [...d.letters, ...d.given.map(formatFormula), ...d.columns.map((c) => formatFormula(c))].join(' | ');
  const out = [`  ${head}`];
  d.rows.forEach((row, r) => {
    const cells = [
      ...row.map((v) => (v ? 'T' : 'F')),
      ...d.givenValues.map((col) => (col[r] ? 'T' : 'F')),
      ...d.columns.map((_, c) => {
        const v = state?.cells[cellAt(d, c, r)] ?? 0;
        return v === 1 ? 'T' : v === 2 ? 'F' : '?';
      }),
    ];
    out.push(`  Row ${r + 1}: ${cells.join(' | ')}`);
  });
  return out;
}

function renderTable(step: Step): string[] {
  const d = step.table!;
  const out: string[] = ['', 'THE TABLE (each row is one way things could be; T = true, F = false; the "?" cells are the ones you fill in, one column at a time)'];
  for (const l of d.letters) if (d.key[l]) out.push(`  ${l} stands for: ${d.key[l].text}${d.key[l].denial ? `  (F: ${d.key[l].denial})` : ''}`);
  out.push(...tableText(step));
  out.push('', 'ANSWER FORMAT', `Fill in the open column, rows 1 to ${d.rows.length}, as T or F. A call checks the columns in order and stops at the first one that is wrong. Columns are numbered from 1 (only the ones you fill in).`, `  (the shape only, not an answer: {"columns":{${d.columns.map((_, k) => `"${k + 1}":[${d.rows.map(() => '"T"|"F"').join(',')}]`).join(',')}}})`);
  return out;
}

function answerTable(lesson: Lesson, i: number, raw: unknown, prior: ActivityState | undefined): Outcome {
  const d = lesson.steps[i].table!;
  const fail = (text: string): Outcome => ({ text, correct: false, score: 0, invalid: true });
  const shape = 'e.g. {"columns":{"1":["T","F","F","T"]}}';
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return fail(`The answer must be a JSON object, ${shape}`);
  const cols = (raw as Json).columns;
  if (!cols || typeof cols !== 'object' || Array.isArray(cols)) return fail(`"columns" is an object keyed by column number, ${shape}`);
  let state = normalizeTable(d, prior);
  const supplied = new Set<number>();
  const locked: string[] = [];
  for (const [key, values] of Object.entries(cols as Json)) {
    const c = Number(key) - 1;
    if (!Number.isInteger(c) || c < 0 || c >= d.columns.length) return fail(`"columns" has columns 1 to ${d.columns.length}, not "${key}".`);
    if (!Array.isArray(values) || values.length !== d.rows.length) return fail(`Column ${key} needs a list of ${d.rows.length} values, one for each row, each "T" or "F".`);
    const cells = values.map((v) => (v === true || String(v).trim().toUpperCase() === 'T' ? 1 : v === false || String(v).trim().toUpperCase() === 'F' ? 2 : 0));
    if (cells.includes(0)) return fail(`Column ${key}: every value is "T" or "F".`);
    if (state.right[c]) {
      locked.push(`column ${key}`);
      continue;
    }
    cells.forEach((v, r) => (state.cells[cellAt(d, c, r)] = v));
    supplied.add(c);
  }
  if (!supplied.size) return fail(`Give the column now open (${shape}).`);
  const lines: string[] = [];
  for (let n = 0; n < 6; n++) {
    const stage = tableStage(state);
    if (stage === null) break;
    if (!supplied.has(stage)) {
      if (n === 0) return fail(`The column now open is column ${stage + 1} (${formatFormula(d.columns[stage])}); answer that one first.`);
      break;
    }
    const out = checkTable(d, state, ESCAPE.hintAfter);
    state = out.state;
    if (out.feedback && !out.feedback.right) {
      lines.push(`Column ${stage + 1} (${formatFormula(d.columns[stage])}): ${wrongLine(out.feedback.message)}`);
      break;
    }
  }
  const passed = tablePassed(state);
  const status = d.columns.map((c, k) => `Column ${k + 1} (${formatFormula(c)}): ${state.right[k] ? '✓ right (locked)' : '✗ not right yet'}`);
  if (locked.length) lines.push(`Not changed (already right and locked): ${locked.join(', ')}.`);
  const head = `Result: ${state.right.filter(Boolean).length} of ${state.right.length} columns right${passed ? '. Step complete.' : '. Fix what is marked ✗ and check again.'}`;
  return { text: [head, ...status, ...lines, '', 'THE TABLE NOW', ...tableText(lesson.steps[i], state), ...(passed && lesson.steps[i].explain ? ['', lesson.steps[i].explain!] : [])].join('\n'), correct: passed, score: tableFraction(state), activity: state };
}

// ---------------------------------------------------------------- tree steps

/** What the student is asked now, with the choices as the app draws them. */
function treeNext(d: TreeStepData, view: TreeView, state: ReturnType<typeof normalizeTree>): string[] {
  const out: string[] = [];
  switch (view.phase) {
    case 'line':
      out.push(`NOW: choose a line to break down (own mode). Lines you can tap to break down: ${applicable(view.tree).join(', ') || 'none'}. Answer {"do":"break <line number>"}. You may also mark a path CLOSED at any time: {"do":"close <end> <line> <line>"}. Paths not yet marked CLOSED end at line(s): ${paths(view.tree).filter((p) => !view.marks.has(p.leaf)).map((p) => p.leaf).join(', ')}.`);
      break;
    case 'result': {
      const { options } = resultOptions(view.tree, view.target!);
      out.push(`NOW: line ${view.target}, ${formatFormula(lineOf(view.tree, view.target!).formula)}. ${d.mode === 'guided' ? `${whyChosen(view.tree, view.target!)} ` : ''}What does it become? Answer {"do":"result <option number>"}. You may also mark a path CLOSED at any time: {"do":"close <end> <line> <line>"}.`);
      options.forEach((o, k) => out.push(`   Option ${k + 1} (${o.shape}): ${tinyWords(o.shape, o.lines)}`));
      break;
    }
    case 'close': {
      const open = paths(view.tree).filter((p) => !view.marks.has(p.leaf));
      out.push(`NOW: the tree is fully grown: nothing is left to break down. Can any more paths be closed? To close one: {"do":"close <the line number the path ends at> <line> <line>"} (the two lines that contradict). Paths that are not marked CLOSED end at line${open.length === 1 ? '' : 's'}: ${open.map((p) => p.leaf).join(', ')}. If none closes: {"do":"nothing"} ("Nothing else closes").`);
      break;
    }
    case 'verdict':
      out.push(`NOW: the tree is finished (nothing left to break down). ${d.argument ? 'Is the argument valid (every path CLOSED) or invalid (some path OPEN)?' : 'Can the starting lines all be true (a path is OPEN) or not (every path CLOSED)?'} Answer {"do":"verdict valid"} (every path CLOSED) or {"do":"verdict invalid"} (some path OPEN).`);
      break;
    case 'cx': {
      out.push(`NOW: ${d.argument ? 'the counterexample' : 'a way they can all be true'}: choose T or F for each letter so that ${d.argument ? 'the premises are true and the conclusion false' : 'every starting line is true'}. Answer {"do":"counterexample ${d.letters.map((l) => `${l}=T|F`).join(' ')}"}.`);
      for (const l of d.letters) if (d.key[l]) out.push(`   ${l}: T means "${d.key[l].text}"; F means "${d.key[l].denial ?? `it is not the case that ${d.key[l].text}`}"`);
      if (state.cx.some(Boolean)) out.push(`   (chosen so far: ${d.letters.map((l, k) => `${l}=${state.cx[k] === 1 ? 'T' : state.cx[k] === 2 ? 'F' : '?'}`).join(' ')})`);
      break;
    }
    case 'done':
      out.push(`DONE. ${treeVerdictLine(d, view.tree)}`);
  }
  return out;
}

function renderTree(step: Step): string[] {
  const d = step.tree!;
  const state = emptyTreeState(d);
  const view = viewTree(d, state);
  const out: string[] = ['', d.argument ? 'THE ARGUMENT, AS A TRUTH TREE: the premises, then NOT the conclusion (suppose the premises true and the conclusion false)' : 'THE STARTING LINES (a truth tree for a list of statements)'];
  for (const l of d.letters) if (d.key[l]) out.push(`  ${l} stands for: ${d.key[l].text}${d.key[l].denial ? `  (F: ${d.key[l].denial})` : ''}`);
  out.push(...treeText(view.tree, view.marks, new Map(d.words.flatMap((w, k) => (w ? [[k + 1, `   [${w}]`] as [number, string]] : [])))));
  out.push('', `RULES (the rule card${d.rules === 'basic' ? ': four rules' : ': seven rules'}; a rule is the operator's truth table read two ways)`);
  for (const r of d.rules === 'basic' ? BASIC_RULES : ALL_RULES) out.push(`  ${RULE_NAMES[r]}`);
  out.push('  Stack (one way): the lines go one under the other. Branch (more than one way): the path splits. A path is CLOSED when it holds a statement and the same statement with NOT in front.');
  out.push('', d.mode === 'guided' ? 'MODE: guided. The app chooses the line to break down (stack before you branch) and says why; you choose what it becomes.' : 'MODE: own. You choose the line to break down, and what it becomes. Any correct order is accepted.');
  out.push('', ...treeNext(d, view, state));
  out.push('', 'ANSWER FORMAT', 'One action at a time, or several in order: {"do":"result 2"} or {"do":["break 3","result 2","close 7 2 5"]}. The actions apply in order and stop at the first one that is wrong. Actions:');
  out.push('  break <line>          (own mode) choose a line to break down', '  result <option>       choose what the line becomes (the option numbers are shown after each step)', '  close <end> <a> <b>   close the path ending at line <end>, naming the two lines <a> and <b> that contradict', '  nothing               press "Nothing else closes" (only once the tree is fully grown and no path is left to close)', '  verdict valid|invalid', '  counterexample P=T Q=F    (or "set P T" for each letter, then "check")');
  return out;
}

/** One action in the play-test's words. */
function parseTreeAction(text: string, d: TreeStepData): TreeAction | string {
  const w = text.trim().replace(/[,.]$/, '').split(/\s+/);
  const verb = (w[0] ?? '').toLowerCase();
  const num = (s?: string) => (s !== undefined && /^\d+$/.test(s) ? Number(s) : null);
  switch (verb) {
    case 'break':
    case 'line': {
      const n = num(w[1]);
      return n ? { t: 'break', n } : `"${text}": say which line, e.g. "break 3"`;
    }
    case 'unpick':
      return { t: 'unpick' };
    case 'result': {
      const n = num(w[1]);
      return n ? { t: 'result', option: n - 1 } : `"${text}": say which option, e.g. "result 2"`;
    }
    case 'close': {
      const [leaf, a, b] = [num(w[1]), num(w[2]), num(w[3])];
      return leaf ? { t: 'close', leaf, ...(a && b ? { a, b } : {}) } : `"${text}": say which path (the line it ends at) and the two lines that contradict, e.g. "close 7 2 5"`;
    }
    case 'nothing':
      return { t: 'nothing' };
    case 'verdict': {
      const v = (w[1] ?? '').toLowerCase();
      return v === 'valid' || v === 'invalid' ? { t: 'verdict', valid: v === 'valid' } : `"${text}": "verdict valid" or "verdict invalid"`;
    }
    case 'set': {
      const l = (w[1] ?? '').toUpperCase();
      const v = (w[2] ?? '').toUpperCase();
      return d.letters.includes(l) && (v === 'T' || v === 'F') ? { t: 'cx', letter: l, value: v } : `"${text}": e.g. "set P T"`;
    }
    case 'check':
      return { t: 'cxcheck' };
    default:
      return `"${text}": I do not know that action (break, result, close, nothing, verdict, counterexample, set, check)`;
  }
}

function answerTree(lesson: Lesson, i: number, raw: unknown, prior: ActivityState | undefined): Outcome {
  const d = lesson.steps[i].tree!;
  const fail = (text: string): Outcome => ({ text, correct: false, score: 0, invalid: true });
  const shape = 'e.g. {"do":"result 2"} or {"do":["break 3","result 2","nothing"]}';
  const list = Array.isArray(raw) ? raw : raw && typeof raw === 'object' ? (raw as Json).do : undefined;
  if (list === undefined) return fail(`The answer is an object with "do": an action or a list of actions, ${shape}`);
  const texts = (Array.isArray(list) ? list : [list]).map(String);
  if (!texts.length) return fail(`"do" lists no actions, ${shape}`);
  const actions: TreeAction[] = [];
  for (const t of texts) {
    // "counterexample P=T Q=F" is a shorthand for setting each letter and checking.
    const m = t.trim().match(/^(?:counterexample|cx)\s+(.*)$/i);
    if (m) {
      const pairs = m[1].split(/[\s,]+/).filter(Boolean).map((p) => p.split('='));
      if (!pairs.length || pairs.some(([l, v]) => !d.letters.includes((l ?? '').toUpperCase()) || !['T', 'F'].includes((v ?? '').toUpperCase()))) return fail(`"${t}": give T or F for each letter, e.g. "counterexample ${d.letters.map((l) => `${l}=T`).join(' ')}" (letters: ${d.letters.join(', ')})`);
      for (const [l, v] of pairs) actions.push({ t: 'cx', letter: l.toUpperCase(), value: v.toUpperCase() as 'T' | 'F' });
      actions.push({ t: 'cxcheck' });
      continue;
    }
    const a = parseTreeAction(t, d);
    if (typeof a === 'string') return fail(a);
    actions.push(a);
  }
  let state = normalizeTree(d, prior);
  const lines: string[] = [];
  let stopped = false;
  let lastWrong = false;
  for (const a of actions) {
    if (treePassed(state)) {
      lines.push('(the step is finished: the remaining actions were not used)');
      break;
    }
    if (a.t === 'nothing') {
      // "Nothing else closes" is asked only at the end: earlier, or after it was said, it is a harmless no-op, not a wrong attempt.
      const v = viewTree(d, state);
      if (!v.grown) {
        lines.push('(Not needed yet: a line can still be broken down. Go on with the tree.)');
        continue;
      }
      if (v.finished) {
        lines.push('(Nothing else closes, as you say: that question is answered already.)');
        continue;
      }
    }
    const out = actTree(d, state, a);
    const changed = JSON.stringify(out.state) !== JSON.stringify(state);
    state = out.state;
    if (out.feedback.message) lines.push(`${out.feedback.kind === 'wrong' ? wrongLine(out.feedback.message) : out.feedback.kind === 'right' ? `✓ ${out.feedback.message}` : `(${out.feedback.message})`}`);
    if (out.feedback.kind === 'wrong' || (out.feedback.kind === 'info' && !changed && out.feedback.message)) {
      stopped = true;
      lastWrong = out.feedback.kind === 'wrong';
      break;
    }
  }
  const passed = treePassed(state);
  const view = viewTree(d, state);
  const names = ['The tree (every rule applied)', 'Closing the paths', ...(treeParts(d).verdict >= 0 ? ['The verdict'] : []), ...(treeParts(d).cx >= 0 ? ['The counterexample'] : [])];
  const status = names.map((n, k) => `${n}: ${state.right[k] ? '✓ right' : '… not done yet'}`);
  const head = `Result: ${state.right.filter(Boolean).length} of ${state.right.length} parts done${passed ? '. Step complete.' : stopped ? (lastWrong ? '. The last action was not right: fix it and go on.' : '. The last action was not used (nothing was counted against you): go on from here.') : '.'}`;
  return {
    text: [head, ...status, '', ...lines, '', 'THE TREE NOW', ...treeText(view.tree, view.marks), '', ...treeNext(d, view, state), ...(passed && lesson.steps[i].explain ? ['', lesson.steps[i].explain!] : [])].join('\n'),
    correct: passed,
    score: treeFraction(d, state),
    activity: state,
  };
}

// ---------------------------------------------------------------- evaluate steps

/** The links an evaluate step asks about, in the step's order, on the map built in the step before (that step's model map). */
function evaluateLinks(lesson: Lesson, i: number) {
  const step = lesson.steps[i];
  const map = mapFromAnswer(lesson, step.answers[0]);
  const keys = evaluationKeys(lesson, step, map);
  const links = step.evaluations.flatMap((key) => {
    const rel = map.relations.find((r) => keys.get(r.id) === key);
    return rel ? [{ key, rel }] : [];
  });
  return { map, links };
}

function renderEvaluate(lesson: Lesson, i: number): string[] {
  const step = lesson.steps[i];
  const { links } = evaluateLinks(lesson, i);
  const { passage } = visibleItems(lesson, i);
  const show = (nodeId: string) => {
    const claim = lesson.claims[nodeId.slice(2)];
    const canon = (c: string) => lesson.equivalent[c] ?? c;
    const it = passage.find((x) => x.claimId && canon(x.claimId) === canon(claim.id));
    return `${it ? `[${it.label}] ` : ''}«${claim.passageText}»`;
  };
  const out = ['', 'THE MAP SO FAR (the one you built in the step before). Judge each of these support links, numbered here:'];
  links.forEach(({ rel }, k) => out.push(`  Link ${k + 1}: ${rel.from.map(show).join(' + ')}  ==supports==>  ${show(rel.to)}`));
  out.push('', 'FOR EACH LINK', '  type: do the premises claim to GUARANTEE the conclusion ("deductive"), or only to make it LIKELY ("inductive")?');
  if (step.ask === 'full') out.push('  quality: if "deductive": if the premises were true, would the conclusion have to be true? ("valid" if so, "invalid" if not).', '           if "inductive": given everything on the map, how likely is the conclusion? ("strong" or "weak").');
  out.push('', 'ANSWER FORMAT', 'Answer every link, by its number.', `  (the shape only, not an answer: {${links.map((_, k) => `"${k + 1}":{"type":"deductive"|"inductive"${step.ask === 'full' ? ',"quality":"valid"|"invalid"|"strong"|"weak"' : ''}}`).join(',')}})`);
  return out;
}

function answerEvaluate(lesson: Lesson, i: number, raw: unknown, misses: number): Outcome {
  const step = lesson.steps[i];
  const fail = (text: string): Outcome => ({ text, correct: false, score: 0, invalid: true });
  const { map, links } = evaluateLinks(lesson, i);
  const given: Json = Array.isArray(raw) ? Object.fromEntries(raw.map((v, k) => [String(k + 1), v])) : (raw as Json);
  if (!given || typeof given !== 'object') return fail('The answer must be a JSON object keyed by link number, e.g. {"1":{"type":"inductive","quality":"strong"}}');
  const evals = new Map<string, { type?: 'deductive' | 'inductive'; quality?: 'valid' | 'invalid' | 'strong' | 'weak' }>();
  for (const [key, value] of Object.entries(given)) {
    const k = Number(key) - 1;
    if (!Number.isInteger(k) || k < 0 || k >= links.length) return fail(`There is no link "${key}". This step has links 1 to ${links.length}.`);
    const v = value as Json;
    if (!v || typeof v !== 'object') return fail(`Link ${key}: give {"type": "deductive" | "inductive"${step.ask === 'full' ? ', "quality": ...' : ''}}.`);
    const type = String(v.type ?? '').trim().toLowerCase();
    if (type !== 'deductive' && type !== 'inductive') return fail(`Link ${key}: "type" is "deductive" or "inductive".`);
    let quality: 'valid' | 'invalid' | 'strong' | 'weak' | undefined;
    if (v.quality !== undefined && step.ask === 'full') {
      const q = String(v.quality).trim().toLowerCase();
      if (!QUALITIES[type].includes(q as never)) return fail(`Link ${key}: for a ${type} link, "quality" is "${QUALITIES[type][0]}" or "${QUALITIES[type][1]}".`);
      quality = q as typeof quality;
    }
    evals.set(links[k].rel.id, { type, quality });
  }
  if (!evals.size) return fail('Judge at least one link: {"1":{"type":"inductive","quality":"strong"}}.');
  const judged = { ...map, relations: map.relations.map((r) => (evals.has(r.id) ? { ...r, evaluation: evals.get(r.id) } : r)) };
  return mapOutcome(lesson, i, judged, misses);
}

function answerWorld(lesson: Lesson, i: number, raw: unknown, prior: ActivityState | undefined): Outcome {
  const d = lesson.steps[i].world!;
  const fail = (text: string): Outcome => ({ text, correct: false, score: 0, invalid: true });
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return fail('The answer must be a JSON object, e.g. {"case": 3} or {"case": "none"}');
  const a = raw as Json;
  const state = normalizeWorld(d, prior);
  if (a.case === undefined) return fail('Give your answer: {"case": <case number>} or {"case": "none"}.');
  const v = String(a.case).trim().toLowerCase();
  const pick = v === 'none' ? d.rows.length : Number(v) - 1;
  if (!(v === 'none' || (Number.isInteger(pick) && openCases(d).includes(pick)))) return fail(`"case" is one of the cases left open (${openCases(d).map((k) => k + 1).join(', ')}) or "none".`);
  state.pick = pick;
  const out = checkWorld(d, state);
  const passed = worldPassed(out.state);
  const lines = [out.row && !out.row.right ? wrongLine(out.row.message) : `✓ Correct. ${verdictLine(d)}`];
  if (passed && lesson.steps[i].explain) lines.push(lesson.steps[i].explain!);
  return { text: [`Result: ${out.state.right.filter(Boolean).length} of ${out.state.right.length} parts right${passed ? '. Step complete.' : '.'}`, ...lines].join('\n'), correct: passed, score: worldFraction(d, out.state), activity: out.state };
}

export function cmdShow(id: string, n: number, draft?: string): string {
  const lesson = loadLesson(id);
  const i = n - 1;
  if (!Number.isInteger(i) || i < 0 || i >= lesson.steps.length) throw new Error(`${id} has steps 1 to ${lesson.steps.length}`);
  const step = lesson.steps[i];
  const part = partOf(lesson, i);
  const out: string[] = [];
  out.push(`=== ${lesson.title}: step ${n} of ${lesson.steps.length} ===`);
  if (lesson.parts.length > 1) out.push(`Part ${partIndexOf(lesson, i) + 1} of ${lesson.parts.length}${part.title ? `: ${part.title}` : ''}`);
  if (step.title) out.push(`Step: ${step.title}`);
  out.push(`Task: ${taskName(lesson, i)}`);
  const why = unplayable(lesson, i);
  if (why) return [...out, '', `NOT PLAYABLE IN TEXT: ${why}.`].join('\n');
  if (step.image?.alt) out.push(`[Picture: ${step.image.alt}]`);
  out.push('', 'INSTRUCTIONS', step.instructions);
  if (step.task === 'venn' || step.task === 'count' || step.task === 'counterexample' || step.task === 'world' || step.task === 'cases' || step.task === 'table' || step.task === 'tree') {
    out.push(...(step.task === 'table' ? renderTable(step) : step.task === 'tree' ? renderTree(step) : step.task === 'venn' ? renderVenn(step) : step.task === 'count' ? renderCount(step) : step.task === 'counterexample' ? (step.statementCx ? renderStatementCx(step) : renderCounterexample(step)) : step.task === 'cases' ? renderCases(step) : renderWorld(step)));
    return out.join('\n');
  }
  const passage = step.task === 'quiz' && !lesson.steps.slice(part.start, i + 1).some((s) => s.passage) ? '' : renderPassage(lesson, i);
  if (passage) {
    out.push('', 'PASSAGE');
    out.push(
      part.claimMode === 'tap'
        ? 'Each numbered sentence can be added to the map by tapping it. Not every sentence belongs on the map. Unnumbered text is connecting words.'
        : part.claimMode === 'marked'
          ? 'Each numbered claim can be added to the map. Unnumbered text is not a claim.'
          : '',
    );
    out.push(paragraphs(passage));
  }
  const { bank } = visibleItems(lesson, i);
  if (bank.length) {
    out.push('', 'CLAIM BANK', 'Arguments often rely on claims the author never states. Add any the argument needs. Not all of these are needed.');
    bank.forEach((b) => out.push(`  [${b.label}] ${b.text}`));
  }
  if (step.task === 'evaluate') {
    out.push(...renderEvaluate(lesson, i));
  } else if (step.task === 'structure' || step.task === 'conclusion') {
    if (step.coach.length) {
      // The app shows one instruction at a time, the first one not yet done on the student's map.
      let draftMap = emptyMap();
      if (draft) {
        const built = buildMap(lesson, i, JSON.parse(draft));
        if ('error' in built) throw new Error(built.error);
        draftMap = built.map;
      }
      const current = coachProgress(lesson, step, draftMap, false).current;
      const say = (c: { say: string; how?: string | false }) => `${c.say}${typeof c.how === 'string' ? ` ${c.how}` : ''}`.replace(/\*\*/g, '');
      out.push('', 'GUIDED STEPS (a box that shows one instruction at a time)');
      if (current < step.coach.length) out.push(`${draft ? 'With the draft map you gave, the box' : 'The box'} now says (instruction ${current + 1} of ${step.coach.length}): ${say(step.coach[current])}`);
      else out.push('With the draft map you gave, every instruction is done: check your map.');
      if (!draft) out.push('The next instruction appears when this one is done on your map. To see it, run show again with --draft \'<your map so far, in the answer format>\'.');
    }
    out.push('', 'ANSWER FORMAT', answerLabelDoc);
    if (step.task === 'conclusion') {
      out.push(`Pick the claim you think is the ${vocab(part.kind).conclusion}. Answer with one claim:`, '  {"conclusion":"<number>"}', '  (the shape only, not an answer)');
    } else {
      const V = vocab(part.kind);
      out.push(
        `Your answer is the WHOLE map as it stands after this step: mark the ${V.conclusion} ("conclusion"), list every link, and put any claim you want on the map that has no link under "claims".`,
        'A link has a "type" (support, objection, or explains for explanations), "from" (one claim, or several claims that only work together as one reason) and "to" (one claim).',
        '  {"conclusion":"<number>","claims":["<number>"],"relations":[{"type":"support","from":["<number>","<number>"],"to":"<number>"}]}',
        '  (the shape only, not an answer: several links may share a "to", and a link may have several "from")',
      );
    }
  } else {
    const { text, example } = renderQuiz(step);
    out.push('', 'QUESTIONS', text);
    out.push('', 'ANSWER FORMAT', 'Answer every question, by its number: an option number (or the option\'s exact text), or a list of numbers where it says "Choose all that apply".');
    out.push('Questions you have already got right are locked: you need not answer them again.', `  (the shape only, not an answer: {${Object.entries(example).map(([k, v]) => `"${k}":${v}`).join(',').slice(0, 200)}})`);
  }
  return out.join('\n');
}

// ---------------------------------------------------------------- answer

const ICON = { correct: '✓', partial: '½', wrong: '✗', missing: '○', note: 'ℹ' } as const;

interface Outcome {
  text: string;
  correct: boolean;
  score: number;
  earned?: number;
  possible?: number;
  state?: QuizState;
  activity?: ActivityState;
  /** True when the answer could not be checked (nothing is logged, as the app would not check either). */
  invalid?: boolean;
}

/** Resolves one pick (a number, or the option's text) to an option index. */
function optionIndex(options: { text: string }[], v: unknown): number | undefined {
  if (typeof v === 'number' || (typeof v === 'string' && /^\d+$/.test(v.trim()))) {
    const k = Number(v) - 1;
    return k >= 0 && k < options.length ? k : undefined;
  }
  const k = options.findIndex((o) => o.text.trim().toLowerCase() === String(v).trim().toLowerCase());
  return k >= 0 ? k : undefined;
}

function answerQuiz(lesson: Lesson, i: number, raw: unknown, prior: QuizState | undefined): Outcome {
  const step = lesson.steps[i];
  const qs = step.questions;
  const fail = (text: string): Outcome => ({ text, correct: false, score: 0, invalid: true });
  let state = normalizeQuiz(qs, prior);
  const locked: string[] = [];
  const given: Json = Array.isArray(raw) ? Object.fromEntries(raw.map((v, k) => [String(k + 1), v])) : (raw as Json);
  if (!given || typeof given !== 'object') return fail('The answer must be a JSON object keyed by question number, e.g. {"1":2,"2":[1,3]}');
  for (const [key, value] of Object.entries(given)) {
    const k = Number(key) - 1;
    if (!Number.isInteger(k) || k < 0 || k >= qs.length) return fail(`There is no question "${key}". This step has questions 1 to ${qs.length}.`);
    if (state.right[k]) {
      locked.push(`Q${k + 1}`);
      continue; // locked
    }
    const q = qs[k];
    const vs = Array.isArray(value) ? value : [value];
    const picks: number[] = [];
    for (const v of vs) {
      const o = optionIndex(q.options, v);
      if (o === undefined) return fail(`Question ${key}: no option "${String(v)}". Options are 1 to ${q.options.length}.`);
      picks.push(o);
    }
    if (q.select === 'one' && picks.length > 1) return fail(`Question ${key}: choose just one option.`);
    state.picks[k] = [...new Set(picks)].sort((a, b) => a - b);
  }
  // A term goes with one meaning at a time (match blocks).
  for (const k of qs.keys()) {
    const q = qs[k];
    if (q.definition === undefined || !state.picks[k].length) continue;
    const clash = qs.findIndex((o, j) => j !== k && o.group === q.group && o.definition !== undefined && state.picks[j][0] === state.picks[k][0]);
    if (clash >= 0) return fail(`Questions ${k + 1} and ${clash + 1} both use the term "${q.options[state.picks[k][0]].text}". Each term is used at most once.`);
  }
  if (!canCheckQuiz(qs, state)) {
    const left = qs.flatMap((_, k) => (state.right[k] || state.picks[k].length ? [] : [k + 1]));
    return fail(`Answer every question to check. Not answered yet: ${left.join(', ')}`);
  }
  const { state: next, verdicts } = checkQuiz(qs, state);
  const lines: string[] = [];
  const blocks = quizBlocks(step);
  qs.forEach((q, k) => {
    const v = verdicts[k];
    if (state.right[k]) return;
    if (!v) return;
    if (v.right) {
      const messages = q.poll ? gradeQuestion(q, state.picks[k]).messages : [];
      lines.push(`Q${k + 1} ✓ ${q.poll ? 'Answer recorded.' : 'Correct.'}${messages.length ? ' ' + messages.join(' ') : ''}${q.explain ? ` ${q.explain}` : ''}`);
    } else {
      const generic = v.messages[0] === GENERIC_WRONG;
      lines.push(`Q${k + 1} ✗ ${generic ? GENERIC_WRONG : 'Not quite.'}${v.messages.filter((m) => m !== GENERIC_WRONG).map((m) => ` ${m}`).join('')}`);
    }
  });
  for (const block of blocks) {
    const first = qs[block[0]];
    if (first.groupExplain && block.every((k) => next.right[k]) && !block.every((k) => state.right[k])) lines.push(first.groupExplain);
  }
  state = next;
  const right = state.right.filter(Boolean).length;
  const passed = quizPassed(state);
  const head = `Result: ${right} of ${qs.length} questions right${passed ? '. All correct: step complete.' : '. Questions marked ✗ need another look; the ones you got right are locked.'}`;
  if (locked.length) lines.push(`Not changed (already right and locked): ${locked.join(', ')}. Your new answer to ${locked.length === 1 ? 'it was' : 'them were'} ignored.`);
  return { text: [head, ...lines].join('\n'), correct: passed, score: quizFraction(state), state };
}

function answerVenn(lesson: Lesson, i: number, raw: unknown, prior: ActivityState | undefined): Outcome {
  const d = lesson.steps[i].venn!;
  const fail = (text: string): Outcome => ({ text, correct: false, score: 0, invalid: true });
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return fail('The answer must be a JSON object, e.g. {"shade":["A"],"x":"A&B|B","verdict":"invalid"}');
  const a = raw as Json;
  const state = normalizeVenn(d, prior);
  const all = regionsFor(d.groups);
  const locked: string[] = [];
  if (d.mode === 'draw' && state.right[0] && (a.shade !== undefined || a.x !== undefined)) locked.push('the picture ("shade" and "x")');
  if (state.right[state.right.length - 1] && a.verdict !== undefined) locked.push('the verdict');
  if (d.mode === 'draw' && !state.right[0]) {
    if (a.shade !== undefined) {
      if (!Array.isArray(a.shade)) return fail('"shade" is a list of part names, e.g. ["A","A&B"] (use [] for nothing shaded).');
      const shaded: string[] = [];
      for (const v of a.shade) {
        const r = parseRegion(String(v), d.groups);
        if (!r || !all.includes(r)) return fail(`There is no part "${String(v)}". The parts: ${all.join(', ')}.`);
        if (!shaded.includes(r)) shaded.push(r);
      }
      state.shaded = shaded;
    }
    if (a.x !== undefined) {
      if (!d.names.x) return fail('This picture has no individual, so leave out "x".');
      const regions = a.x === null || a.x === '' ? null : parsePlace(String(a.x), d.groups);
      if (a.x !== null && a.x !== '' && !regions) return fail(`"${String(a.x)}" is not a place for the mark. Use a part (${all.join(', ')}) or two neighbouring parts joined by |, as listed by show.`);
      state.mark = regions ? (regions.length === 1 ? regions[0] : regions.join('|')) : null;
    }
  }
  if (a.verdict !== undefined) {
    const v = String(a.verdict).trim().toLowerCase();
    if (v !== 'valid' && v !== 'invalid') return fail('"verdict" is "valid" or "invalid".');
    if (!state.right[state.right.length - 1]) state.verdict = v;
  }
  if (!canCheckVenn(state)) return fail('Give your verdict too: {"verdict":"valid"} or {"verdict":"invalid"}.');
  const out = checkVenn(d, state);
  const lines: string[] = [];
  const passed = vennPassed(out.state);
  if (d.mode === 'draw') lines.push(`Picture: ${out.state.right[0] ? '✓ right (locked)' : '✗ not right yet'}`);
  if (out.diagram && !out.diagram.right) {
    lines.push(wrongLine(out.diagram.message));
    if (out.diagram.hint) lines.push(`${out.diagram.hint} (The app shows this on the picture: ${out.diagram.focus ? JSON.stringify(out.diagram.focus) : ''}.)`);
  } else {
    lines.push(`Verdict: ${out.state.right[out.state.right.length - 1] ? '✓ right' : '✗ not right'}`);
    if (out.verdict && !out.verdict.right) lines.push(wrongLine(out.verdict.message));
  }
  if (locked.length) lines.push(`Not changed (already right and locked): ${locked.join(' and ')}. What you sent for ${locked.length === 1 ? 'it was' : 'them was'} ignored.`);
  if (passed && lesson.steps[i].explain) lines.push(lesson.steps[i].explain!);
  const head = `Result: ${out.state.right.filter(Boolean).length} of ${out.state.right.length} parts right${passed ? '. Step complete.' : '. Fix what is marked ✗ and check again.'}`;
  return { text: [head, ...lines].join('\n'), correct: passed, score: vennFraction(d, out.state), activity: out.state };
}

function answerCount(lesson: Lesson, i: number, raw: unknown, prior: ActivityState | undefined): Outcome {
  const d = lesson.steps[i].count!;
  const fail = (text: string): Outcome => ({ text, correct: false, score: 0, invalid: true });
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return fail('The answer must be a JSON object, e.g. {"count":17,"strength":"strong","weaken":2}');
  const a = raw as Json;
  const state = normalizeCount(d, prior);
  const locked: string[] = [];
  for (const k of Object.keys(a)) if (!d.ask.includes(k as never)) return fail(`"${k}" is not asked in this step. Parts: ${d.ask.join(', ')}.`);
  for (const [k, part] of d.ask.entries()) {
    const v = a[part];
    if (v !== undefined && state.right[k]) locked.push(part);
    if (v === undefined || state.right[k]) continue;
    if (part === 'count') {
      const n = typeof v === 'number' ? v : /^\s*-?\d+\s*$/.test(String(v)) ? Number(v) : NaN;
      if (!Number.isInteger(n) || n < 0) return fail('"count" is a whole number of dots.');
      state.picks[k] = n;
    } else if (part === 'strength') {
      const t = String(v).trim().toLowerCase();
      if (t !== 'strong' && t !== 'weak') return fail('"strength" is "strong" or "weak".');
      state.picks[k] = t === 'strong' ? 0 : 1;
    } else {
      const o = optionIndex(d.weaken!.options, v);
      if (o === undefined) return fail(`"weaken": no option "${String(v)}". Options are 1 to ${d.weaken!.options.length}.`);
      state.picks[k] = o;
    }
  }
  if (!canCheckCount(state)) return fail(`Answer every part asked. Not answered yet: ${d.ask.filter((_, k) => !state.right[k] && state.picks[k] === null).join(', ')}`);
  const { state: next, feedback } = checkCount(d, state);
  const lines: string[] = [];
  d.ask.forEach((part, k) => {
    const f = feedback[k];
    if (!f) return;
    lines.push(f.right ? `${part} ✓ Correct.` : `${part} ${wrongLine(f.messages.join(' '))}`);
  });
  if (locked.length) lines.push(`Not changed (already right and locked): ${locked.join(', ')}. What you sent for ${locked.length === 1 ? 'it was' : 'them was'} ignored.`);
  const passed = countPassed(next);
  if (passed && lesson.steps[i].explain) lines.push(lesson.steps[i].explain!);
  const head = `Result: ${next.right.filter(Boolean).length} of ${next.right.length} parts right${passed ? '. All correct: step complete.' : '. Parts marked ✗ need another look; the ones you got right are locked.'}`;
  return { text: [head, ...lines].join('\n'), correct: passed, score: countFraction(next), activity: next };
}

function answerMap(lesson: Lesson, i: number, raw: unknown, misses: number): Outcome {
  const step = lesson.steps[i];
  const built = buildMap(lesson, i, raw);
  if ('error' in built) return { text: built.error, correct: false, score: 0, invalid: true };
  const map = built.map;
  if (step.task === 'conclusion' ? !map.conclusion : !map.nodes.length) return { text: 'Your map is empty. Add claims first.', correct: false, score: 0, invalid: true };
  return mapOutcome(lesson, i, map, misses);
}

/** Grades a map (a built one, or the map of an evaluate step with the judgements put on its links) and says what the student would see. */
function mapOutcome(lesson: Lesson, i: number, map: ArgumentMap, misses: number): Outcome {
  const step = lesson.steps[i];
  const part = partOf(lesson, i);
  const r = gradeStep(lesson, i, map);
  const pct = r.possible ? Math.round((100 * r.earned) / r.possible) : 0;
  const correct = r.earned === r.possible;
  const V = vocab(part.kind);
  const scored = r.items.filter((it) => it.status !== 'note' && it.status !== 'correct');
  const notes = r.items.filter((it) => it.status === 'note');
  const lines = [`Result: ${r.earned} / ${r.possible} points (${pct}%)${correct ? ' CORRECT' : ' NOT fully right yet'}`];
  if (!scored.length) lines.push(step.task === 'conclusion' ? `Yes, that's the ${V.conclusion}.` : step.task === 'evaluate' ? 'All your evaluations are right.' : 'Your map is correct.');
  else scored.forEach((it) => lines.push(`${ICON[it.status]} ${it.message}`));
  if (notes.length) {
    lines.push('Also worth a look (no points):');
    notes.forEach((it) => lines.push(`${ICON.note} ${it.message}`));
  }
  if (scored.length) lines.push(step.task === 'conclusion' ? 'Pick another claim and check again.' : step.task === 'evaluate' ? 'Change your evaluation, then check again.' : 'Revise your map and check again.');
  // The step's completion text (`explain`), as the app shows it under the feedback once the step is right.
  if (correct && step.explain) lines.push(step.explain);
  // The wording comparison appears once a map with free rewording is right.
  if (part.rewording === 'free' && !scored.length) {
    const modelReworded = Object.values(lesson.claims).filter((c) => c.modelText !== c.passageText && map.nodes.some((n) => r.mapping[n.id] === c.id));
    if (modelReworded.length) {
      lines.push('Compare your wording with the model wording (wording is not scored):');
      modelReworded.forEach((c) => lines.push(`  yours: ${map.nodes.find((n) => r.mapping[n.id] === c.id)?.text}  |  model: ${c.modelText}`));
    }
  }
  // Generous grading: a stronger hint after two wrong checks, the map after six.
  if (!correct && lesson.grading === 'generous' && ESCAPE_TASKS.has(step.task) && misses >= ESCAPE.hintAfter) {
    lines.push('', `Stuck? You have checked this step ${misses} times. Stronger hint (the app offers it behind a button): ${strongHint(lesson, i, r)}`);
    if (misses >= ESCAPE.revealAfter) lines.push('The app now also offers "Show me the map and move on", for half credit on this step. (In a play-test: this counts as giving up.)');
    else lines.push(`After ${ESCAPE.revealAfter} checks the app also lets a student have the map shown, for half credit.`);
  }
  if (step.coach.length) {
    const progress = coachProgress(lesson, step, map, correct);
    lines.push('', progress.current < step.coach.length ? `Guided box now says: ${step.coach[progress.current].say.replace(/\*\*/g, '')}` : 'Guided box: every instruction is done.');
  }
  return { text: lines.join('\n'), correct, score: r.possible ? r.earned / r.possible : 0, earned: r.earned, possible: r.possible };
}

/** Grades one answer against the lesson's real grader. `log` false: nothing is recorded (self-test). */
export function gradeAnswer(lesson: Lesson, n: number, json: string, session: string, log: boolean, prior: Attempt[] = []): Outcome {
  const i = n - 1;
  if (!Number.isInteger(i) || i < 0 || i >= lesson.steps.length) throw new Error(`${lesson.id} has steps 1 to ${lesson.steps.length}`);
  const why = unplayable(lesson, i);
  if (why) return { text: `Not playable in text: ${why}.`, correct: false, score: 0, invalid: true };
  let raw: unknown;
  try {
    raw = JSON.parse(json);
  } catch (e) {
    return { text: `The answer is not valid JSON (${(e as Error).message}). See "show" for the format.`, correct: false, score: 0, invalid: true };
  }
  const mine = prior.filter((a) => a.lesson === lesson.id && a.step === n && a.session === session);
  const solved = mine.some((a) => a.correct);
  const step = lesson.steps[i];
  // A finished step is locked, as in the app: a later answer is not graded (it could not change the step, and its feedback would contradict the lock).
  if (solved && (step.task === 'quiz' || step.task === 'venn' || step.task === 'count' || step.task === 'counterexample' || step.task === 'world' || step.task === 'cases' || step.task === 'table' || step.task === 'tree')) {
    return { text: `This step is already complete; your new answer was not graded (a finished step stays finished). To play it again: playtest.ts reset ${lesson.id} --session ${session}`, correct: false, score: 0, invalid: true };
  }
  const priorActivity = [...mine].reverse().find((a) => a.activity)?.activity;
  const out =
    step.task === 'quiz'
      ? answerQuiz(lesson, i, raw, [...mine].reverse().find((a) => a.state)?.state)
      : step.task === 'venn'
        ? answerVenn(lesson, i, raw, priorActivity)
        : step.task === 'count'
          ? answerCount(lesson, i, raw, priorActivity)
          : step.task === 'counterexample'
            ? step.statementCx ? answerStatementCx(lesson, i, raw, priorActivity) : answerCounterexample(lesson, i, raw, priorActivity)
            : step.task === 'table'
              ? answerTable(lesson, i, raw, priorActivity)
              : step.task === 'tree'
                ? answerTree(lesson, i, raw, priorActivity)
            : step.task === 'cases'
              ? answerCases(lesson, i, raw, priorActivity)
            : step.task === 'world'
              ? answerWorld(lesson, i, raw, priorActivity)
              : step.task === 'evaluate'
                ? answerEvaluate(lesson, i, raw, solved ? 0 : mine.filter((a) => !a.correct).length + 1)
                : answerMap(lesson, i, raw, solved ? 0 : mine.filter((a) => !a.correct).length + 1);
  if (log && !out.invalid) {
    mkdirSync(SCRATCH, { recursive: true });
    const line: Attempt = { lesson: lesson.id, step: n, attempt: mine.length + 1, session, answer: raw, score: out.score, correct: out.correct, earned: out.earned, possible: out.possible, state: out.state, activity: out.activity, ts: new Date().toISOString() };
    appendFileSync(logPath(session), JSON.stringify(line) + '\n');
  }
  return out;
}

/** Forgets what a session answered on one lesson. */
function cmdReset(id: string, session: string): string {
  loadLesson(id);
  const all = readAttempts(session);
  const kept = all.filter((a) => a.lesson !== id);
  if (existsSync(logPath(session))) writeFileSync(logPath(session), kept.map((a) => JSON.stringify(a)).join('\n') + (kept.length ? '\n' : ''));
  return `Reset: removed ${all.length - kept.length} logged answers on ${id} from session ${session}. The lesson starts fresh for this session.`;
}

function cmdAnswer(id: string, n: number, json: string, session: string): string {
  const lesson = loadLesson(id);
  const prior = readAttempts(session);
  const mine = prior.filter((a) => a.lesson === id && a.step === n && a.session === session);
  const out = gradeAnswer(lesson, n, json, session, true, prior);
  if (out.invalid) return `NOT CHECKED (this is not counted as an attempt)\n${out.text}`;
  return `${id} step ${n}, attempt ${mine.length + 1} (session ${session})\n${out.text}`;
}

// ---------------------------------------------------------------- report

function cmdReport(id: string, sessionsArg?: string): string {
  const lesson = loadLesson(id);
  const names = sessionsArg
    ? sessionsArg.split(',').map((s) => s.trim()).filter(Boolean)
    : existsSync(SCRATCH)
      ? readdirSync(SCRATCH).filter((f) => f.endsWith('.jsonl')).map((f) => f.replace(/\.jsonl$/, '')).sort()
      : [];
  const all = names.map((s) => ({ s, attempts: readAttempts(s).filter((a) => a.lesson === id) }));
  const out = [`Play-test report: ${lesson.title} (${id})`, `Sessions: ${names.join(', ') || '(none found in ' + SCRATCH + ')'}`, ''];
  const skipped: string[] = [];
  const cell = (list: Attempt[]) => {
    if (!list.length) return '-';
    const k = list.findIndex((a) => a.correct);
    return `${k >= 0 ? `${k + 1} tries` : `gave up after ${list.length} (never right)`}, 1st ${Math.round(100 * list[0].score)}%`;
  };
  const untried: number[] = [];
  let tooHard = 0;
  let tooEasy = 0;
  lesson.steps.forEach((step, i) => {
    const n = i + 1;
    const why = unplayable(lesson, i);
    if (why) {
      skipped.push(`${n} (${why})`);
      return;
    }
    const per = all.map(({ s, attempts }) => ({ s, list: attempts.filter((a) => a.step === n).sort((a, b) => a.attempt - b.attempt) }));
    const tried = per.filter((p) => p.list.length);
    const firstRight = tried.filter((p) => p.list[0].correct).length;
    const solvedTries = tried.flatMap((p) => {
      const k = p.list.findIndex((a) => a.correct);
      return k >= 0 ? [k + 1] : [];
    });
    const mean = solvedTries.length ? (solvedTries.reduce((a, b) => a + b, 0) / solvedTries.length).toFixed(1) : '-';
    let flag = '';
    if (tried.length >= 2 && firstRight === 0) {
      flag = '  <== nobody right first try (too hard or ambiguous?)';
      tooHard++;
    } else if (tried.length >= 2 && firstRight === tried.length) {
      flag = '  <== everybody right first try (too easy?)';
      tooEasy++;
    }
    if (!tried.length) {
      untried.push(n);
      return;
    }
    out.push(`${String(n).padStart(3)}. ${step.title ?? '(untitled)'} (${taskName(lesson, i)})`);
    out.push(`     ${per.map((p) => `${p.s}: ${cell(p.list)}`).join(' | ') || '(no sessions)'}`);
    out.push(`     first-try pass rate: ${tried.length ? `${firstRight}/${tried.length} (${Math.round((100 * firstRight) / tried.length)}%)` : '-'}; mean tries until correct: ${mean}${solvedTries.length < tried.length ? ` (${tried.length - solvedTries.length} gave up)` : ''}${flag}`);
  });
  out.push('', `Flagged: ${tooHard} step(s) nobody got right first try, ${tooEasy} step(s) everybody did (flags need at least 2 sessions on the step).`);
  if (untried.length) out.push(`Not attempted by any listed session: steps ${untried.join(', ')}`);
  if (skipped.length) out.push(`Skipped, not playable in text: ${skipped.join('; ')}`);
  return out.join('\n');
}

// ---------------------------------------------------------------- selftest

/** The model answer of step `i` (answer `k`: 0 is the main one, later ones are `alternatives`) in the playtest format. */
export function modelAnswer(lesson: Lesson, i: number, k: number): string {
  const step = lesson.steps[i];
  if (step.task === 'venn') {
    const k = keyAnswer(step.venn!);
    return JSON.stringify({ shade: k.shaded, ...(k.mark ? { x: k.mark } : {}), verdict: k.verdict });
  }
  if (step.task === 'counterexample' && step.statementCx) {
    const d = step.statementCx;
    if (d.valid) return JSON.stringify({ ...(d.findForm ? { form: d.findForm.correct + 1 } : {}), declare: true });
    const k = statementKeyAnswer(d);
    return JSON.stringify({ ...(d.findForm ? { form: d.findForm.correct + 1 } : {}), terms: Object.fromEntries(d.letters.map((l, j) => [l, d.choices[l]!.find((c) => c.id === k.picks[j])!.text])), show: k.show! + 1 });
  }
  if (step.task === 'table') {
    const d = step.table!;
    return JSON.stringify({ columns: Object.fromEntries(d.answers.map((col, c) => [String(c + 1), col.map((v) => (v ? 'T' : 'F'))])) });
  }
  if (step.task === 'tree') {
    const d = step.tree!;
    const words = (a: TreeAction): string[] => {
      switch (a.t) {
        case 'break': return [`break ${a.n}`];
        case 'unpick': return [];
        case 'result': return [`result ${a.option + 1}`];
        case 'close': return [`close ${a.leaf} ${a.a} ${a.b}`];
        case 'nothing': return ['nothing'];
        case 'verdict': return [`verdict ${a.valid ? 'valid' : 'invalid'}`];
        case 'cx': return [`set ${a.letter} ${a.value}`];
        case 'cxcheck': return ['check'];
      }
    };
    return JSON.stringify({ do: modelActions(d).flatMap(words) });
  }
  if (step.task === 'cases') {
    const d = step.cases!;
    const P = casesParts(d);
    const rules: Record<string, number[]> = {};
    for (let c = 0; c < (d.mode === 'fill' ? d.columns : 1); c++) rules[String(c + 1)] = ruledOutBy(d, c).map((r) => r + 1);
    return JSON.stringify({ rules_out: rules, verdict: d.valid ? 'valid' : 'invalid', ...(P.cx >= 0 ? { case: d.counterRows[0] + 1 } : {}) });
  }
  if (step.task === 'counterexample') {
    const d = step.counterexample!;
    if (d.valid) return JSON.stringify({ ...(d.findForm ? { form: d.findForm.correct + 1 } : {}), declare: true });
    const k = cxKeyAnswer(d);
    return JSON.stringify({ ...(d.findForm ? { form: d.findForm.correct + 1 } : {}), terms: Object.fromEntries(d.letters.map((l, j) => [l, termLabel(l, k.picks[j]!)])), show: k.show! + 1 });
  }
  if (step.task === 'world') {
    const d = step.world!;
    return JSON.stringify({ case: d.counterRows.length ? d.counterRows[0] + 1 : 'none' });
  }
  if (step.task === 'count') {
    const d = step.count!;
    const out: Record<string, unknown> = {};
    for (const part of d.ask) out[part] = part === 'count' ? d.count : part === 'strength' ? d.strength : d.weaken!.options.findIndex((o) => o.correct) + 1;
    return JSON.stringify(out);
  }
  if (step.task === 'quiz') {
    const out: Record<string, unknown> = {};
    step.questions.forEach((q, j) => {
      const right = q.options.flatMap((o, x) => (o.correct ? [x + 1] : []));
      out[String(j + 1)] = q.poll ? 1 : q.select === 'all' ? right : right[0];
    });
    return JSON.stringify(out);
  }
  if (step.task === 'evaluate') {
    return JSON.stringify(Object.fromEntries(evaluateLinks(lesson, i).links.map(({ key }, k) => [String(k + 1), { type: key.type, ...(step.ask === 'full' && key.quality.length ? { quality: key.quality[0] } : {}) }])));
  }
  const { passage, bank } = visibleItems(lesson, i);
  const label = (claimId: string) => {
    const canon = (c: string) => lesson.equivalent[c] ?? c;
    const it = [...passage, ...bank].find((x) => x.claimId === claimId) ?? [...passage, ...bank].find((x) => x.claimId && canon(x.claimId) === canon(claimId));
    if (!it) throw new Error(`step ${i + 1}: model answer uses a claim the student cannot see: ${claimId}`);
    return it.label;
  };
  const a = step.answers[k];
  if (step.task === 'conclusion') return JSON.stringify({ conclusion: label(a.conclusion) });
  return JSON.stringify({
    conclusion: label(a.conclusion),
    relations: a.relations.map((r) => ({ type: r.type === 'explanation' ? 'explains' : r.type, from: r.from.map(label), to: label(r.to[0]) })),
  });
}

export function cmdSelftest(id: string): { text: string; failures: number } {
  const lesson = loadLesson(id);
  const lines: string[] = [];
  let ok = 0;
  let failures = 0;
  let skipped = 0;
  lesson.steps.forEach((step, i) => {
    if (unplayable(lesson, i)) {
      skipped++;
      lines.push(`  step ${i + 1}: skipped (${unplayable(lesson, i)})`);
      return;
    }
    const variants = step.task === 'quiz' || step.task === 'evaluate' || step.task === 'venn' || step.task === 'count' || step.task === 'counterexample' || step.task === 'world' || step.task === 'cases' || step.task === 'table' || step.task === 'tree' ? 1 : step.answers.length;
    for (let k = 0; k < variants; k++) {
      const json = modelAnswer(lesson, i, k);
      const out = gradeAnswer(lesson, i + 1, json, 'selftest', false);
      const tag = variants > 1 ? ` (answer ${k + 1} of ${variants})` : '';
      if (out.correct) ok++;
      else {
        failures++;
        lines.push(`  step ${i + 1}${tag} FAILED: ${json}\n${out.text.split('\n').map((l) => '      ' + l).join('\n')}`);
      }
    }
  });
  return { text: `${id}: ${ok} model answers fully correct, ${failures} failed, ${skipped} steps skipped (${lesson.steps.length} steps)\n${lines.join('\n')}`.trimEnd(), failures };
}

// ---------------------------------------------------------------- main

function main(argv: string[]): number {
  const flag = (name: string) => {
    const eq = argv.findIndex((x) => x.startsWith(`${name}=`));
    if (eq >= 0) return argv.splice(eq, 1)[0].slice(name.length + 1);
    const k = argv.indexOf(name);
    if (k < 0) return undefined;
    const v = argv[k + 1];
    argv.splice(k, 2);
    return v;
  };
  const sessionFlag = flag('--session');
  const named = sessionFlag ?? process.env.PLAYTEST_SESSION;
  const session = named?.trim() || 'default';
  if (!/^[\w.-]+$/.test(session)) {
    console.error(`Bad session name "${session}": use letters, digits, - _ and . only.`);
    return 2;
  }
  const sessions = flag('--sessions');
  const draft = flag('--draft');
  const [cmd, id, step, json] = argv;
  const usage = 'Usage: playtest.ts list <lesson> | show <lesson> <n> [--draft json] | answer <lesson> <n> <json> | reset <lesson> | report <lesson> [--sessions a,b] | selftest <lesson|all>   (every command takes --session <name>, or set PLAYTEST_SESSION)';
  const banner = (what?: string) =>
    what ??
    (named
      ? `[session: ${session}${sessionFlag ? '' : ' (from PLAYTEST_SESSION)'}]`
      : `[session: default  WARNING: no --session or PLAYTEST_SESSION given, so this is the session every other tester without one also uses (shared answers, locked steps, attempt counts). Use --session <your-own-name>.]`);
  try {
    switch (cmd) {
      case 'list':
        console.log(banner() + '\n' + cmdList(id));
        return 0;
      case 'show':
        console.log(banner() + '\n' + cmdShow(id, Number(step), draft));
        return 0;
      case 'answer':
        if (json === undefined) throw new Error(usage);
        console.log(banner() + '\n' + cmdAnswer(id, Number(step), json, session));
        return 0;
      case 'reset':
        console.log(banner() + '\n' + cmdReset(id, session));
        return 0;
      case 'report':
        console.log(banner(sessions ? `[sessions: ${sessions}]` : `[sessions: every one found in ${SCRATCH}]`) + '\n' + cmdReport(id, sessions));
        return 0;
      case 'selftest': {
        console.log(banner('[session: selftest (the model answers are graded in memory; nothing is stored)]'));
        const ids = id === 'all' ? unitLessonIds() : [id];
        let failures = 0;
        for (const one of ids) {
          const r = cmdSelftest(one);
          console.log(r.text);
          failures += r.failures;
        }
        return failures ? 1 : 0;
      }
      default:
        console.error(usage);
        return 2;
    }
  } catch (e) {
    console.error((e as Error).message);
    return 2;
  }
}

// Run as a script, not when a test imports the functions.
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
