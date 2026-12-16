import {
  article,
  breaksByFacts,
  capital,
  CATEGORY_IDS,
  categoryById,
  disjoint,
  factTruth,
  formArgument,
  formById,
  FORMS,
  individualById,
  INDIVIDUALS,
  lettersOf,
  partialSentence,
  properlyInside,
  rng,
  sentence,
  usesX,
  type Assignment,
} from './catalog';
import { checkValidity, isProbably, parseArgument, statementText, type Argument, type GroupId, type Statement } from './model';
import { stableShuffle } from '../model/shuffle';
import type { CounterexampleStepData, Question, TermChoice, TermLetter } from '../model/types';
import { gradeQuestion } from '../grading/quiz';

/**
 * The `task: counterexample` activity step: an argument in words, its form (letters only), and blanks for each letter. The student
 * picks a term from a short list for each blank; the fact table of the term bank (src/groups/catalog.ts) decides whether each
 * filled-in premise and the conclusion is true or false. Pure; no UI.
 */

export const TERM_LETTERS: TermLetter[] = ['A', 'B', 'C', 'x'];
/** Terms offered per letter when `choices: auto` draws them. */
export const AUTO_CHOICES = 4;
const MAX_CHOICES = 8;

/** Where each part sits in the state's `right` and `misses`: the optional find-the-form part first, then the counterexample, then "what does it show". */
export const partsOf = (d: Pick<CounterexampleStepData, 'valid' | 'findForm'>) => {
  const form = d.findForm ? 0 : -1;
  const cx = form + 1;
  return { form, cx, show: d.valid ? -1 : cx + 1, count: cx + (d.valid ? 1 : 2) };
};

export interface CounterexampleInput {
  form?: string | { premises: string[]; conclusion: string };
  speaker?: string;
  premises?: string[];
  conclusion?: string;
  terms?: Record<string, string>;
  choices?: 'auto' | Record<string, string[]>;
  seed?: number;
  generate?: { forms: string[]; seed: number };
  findForm?: boolean;
  hints?: Record<string, string>;
  /** Seeds the one-time shuffle of the "what does it show" options (the lesson, the step). */
  shuffleSeed: string;
}

const ALLOWED = 'an "All A are B", "No A are B", "x is an A" or "x is not an A" statement';

const hasLetter = (l: TermLetter, letters: TermLetter[]) => letters.includes(l);

/** The bank ids offered for a group letter or for x. */
const bankIds = (letter: TermLetter): string[] => (letter === 'x' ? INDIVIDUALS.map((i) => i.id) : CATEGORY_IDS);

/** The assignment a list of picks stands for (letters with no pick are left out). */
export function assignmentOf(letters: TermLetter[], picks: (string | null)[]): Assignment {
  const a: Assignment = { terms: {} };
  letters.forEach((l, i) => {
    const p = picks[i];
    if (!p) return;
    if (l === 'x') a.x = p;
    else a.terms[l] = p;
  });
  return a;
}

export const choiceAssignment = (c: TermChoice): Assignment => ({ terms: { ...c.terms }, x: c.x });

const termName = (letter: TermLetter, id: string) => (letter === 'x' ? individualById.get(id)?.name ?? id : categoryById.get(id)?.plural ?? id);

/** Every combination of the offered terms in which no two letters share a term, in a fixed order. */
export function* offeredAssignments(d: Pick<CounterexampleStepData, 'letters' | 'choices'>): Generator<Assignment> {
  const rec = function* (i: number, picks: string[]): Generator<string[]> {
    if (i === d.letters.length) {
      yield picks;
      return;
    }
    for (const id of d.choices[d.letters[i]] ?? []) {
      if (d.letters[i] !== 'x' && picks.some((p, k) => d.letters[k] !== 'x' && p === id)) continue;
      yield* rec(i + 1, [...picks, id]);
    }
  };
  for (const picks of rec(0, [])) yield assignmentOf(d.letters, picks);
}

const formArg = (d: Pick<CounterexampleStepData, 'formPremises' | 'formConclusion'>): Argument => ({ premises: d.formPremises, conclusion: d.formConclusion });

// ---------------------------------------------------------------------------------------------
// Building the step

/** Searches the bank for a counterexample (random tries, then everything), skipping terms in `avoid`. Null if none. */
function findWorking(arg: Argument, letters: TermLetter[], next: () => number, avoidTerms: Set<string>, avoidX?: string): Assignment | null {
  const groups = letters.filter((l): l is GroupId => l !== 'x');
  const withX = letters.includes('x');
  const cats = CATEGORY_IDS.filter((id) => !avoidTerms.has(id));
  const inds = INDIVIDUALS.filter((i) => i.id !== avoidX);
  if (!cats.length || (withX && !inds.length)) return null;
  for (let tries = 0; tries < 4000; tries++) {
    const ids: string[] = [];
    while (ids.length < groups.length) {
      const id = cats[Math.floor(next() * cats.length)];
      if (!ids.includes(id)) ids.push(id);
    }
    const terms: Assignment['terms'] = {};
    groups.forEach((g, i) => (terms[g] = ids[i]));
    const candidate: Assignment = { terms, x: withX ? inds[Math.floor(next() * inds.length)].id : undefined };
    if (breaksByFacts(arg, candidate)) return candidate;
  }
  const rec = function* (i: number, chosen: string[]): Generator<string[]> {
    if (i === groups.length) {
      yield chosen;
      return;
    }
    for (const id of cats) if (!chosen.includes(id)) yield* rec(i + 1, [...chosen, id]);
  };
  for (const ids of rec(0, [])) {
    const terms: Assignment['terms'] = {};
    groups.forEach((g, i) => (terms[g] = ids[i]));
    for (const ind of withX ? inds : [undefined]) if (breaksByFacts(arg, { terms, x: ind?.id })) return { terms, x: ind?.id };
  }
  return null;
}

/** Draws the terms offered for each letter: one working assignment (for an invalid form), then others, shuffled. */
function autoChoices(arg: Argument, letters: TermLetter[], valid: boolean, seed: number, avoidTerms: Set<string>, avoidX?: string): { choices: Partial<Record<TermLetter, string[]>>; hint?: TermChoice } | { error: string } {
  const next = rng(seed * 7919 + 13);
  const working = valid ? null : findWorking(arg, letters, next, avoidTerms, avoidX);
  if (!valid && !working) return { error: 'no terms in the term bank make a counterexample (with the original\'s terms left out)' };
  const choices: Partial<Record<TermLetter, string[]>> = {};
  for (const l of letters) {
    const pool = bankIds(l).filter((id) => (l === 'x' ? id !== avoidX : !avoidTerms.has(id)));
    const must = working ? (l === 'x' ? working.x! : working.terms[l]!) : undefined;
    const picked: string[] = must ? [must] : [];
    while (picked.length < Math.min(AUTO_CHOICES, pool.length)) {
      const id = pool[Math.floor(next() * pool.length)];
      if (!picked.includes(id)) picked.push(id);
    }
    // Shuffle with the seeded stream so the working term is not always first.
    const keyed = picked.map((id) => ({ id, k: next() }));
    choices[l] = keyed.sort((a, b) => a.k - b.k).map((e) => e.id);
  }
  return { choices, hint: working ? { terms: { ...working.terms }, x: working.x } : undefined };
}

/** The original argument of a generated step: terms drawn from the bank that do NOT make a counterexample, premises true or not. */
function drawOriginal(arg: Argument, letters: TermLetter[], next: () => number): Assignment | null {
  const groups = letters.filter((l): l is GroupId => l !== 'x');
  const withX = letters.includes('x');
  const statements = [...arg.premises, arg.conclusion];
  for (let tries = 0; tries < 4000; tries++) {
    const ids: string[] = [];
    while (ids.length < groups.length) {
      const id = CATEGORY_IDS[Math.floor(next() * CATEGORY_IDS.length)];
      if (!ids.includes(id)) ids.push(id);
    }
    const terms: Assignment['terms'] = {};
    groups.forEach((g, i) => (terms[g] = ids[i]));
    const candidate: Assignment = { terms, x: withX ? INDIVIDUALS[Math.floor(next() * INDIVIDUALS.length)].id : undefined };
    // Facts must settle every sentence, and the original must not itself be a counterexample (that would blur what the lesson shows).
    if (statements.every((s) => factTruth(s, candidate) !== undefined) && !breaksByFacts(arg, candidate)) return candidate;
  }
  return null;
}

const SHOW_PROMPT = 'What does your counterexample show?';

/** The "what does it show" question. The options are fixed; their order is shuffled once from the step's seed. */
export function showQuestion(shuffleSeed: string, hint?: string): Question {
  const options = [
    { text: 'The form of the argument is invalid: true premises can lead to a false conclusion.', correct: true, why: undefined as string | undefined },
    {
      text: 'The conclusion of the original argument is false.',
      correct: false,
      why: 'Your terms were made up to test the form, so they say nothing about whether the original conclusion is true. The original conclusion might be true or false: a counterexample is about the form.',
    },
    {
      text: 'The premises of the original argument are false.',
      correct: false,
      why: 'Whether the original premises are true depends on the original topic, and your made-up terms do not touch it. What your counterexample tests is the form.',
    },
  ];
  return { prompt: SHOW_PROMPT, options: stableShuffle(options, (o) => o.text, shuffleSeed), select: 'one', poll: false, hint };
}

/** Reads `terms:` ("A: companies that made it big | company that made it big", "x: Zed"). */
function readKey(terms: Record<string, string>, letters: TermLetter[]): { key?: CounterexampleStepData['key']; error?: string } {
  const key: CounterexampleStepData['key'] = {};
  for (const [k, raw] of Object.entries(terms)) {
    if (!(TERM_LETTERS as string[]).includes(k)) return { error: `terms: "${k}" is not A, B, C or x` };
    if (!hasLetter(k as TermLetter, letters)) return { error: `terms: "${k}" is given, but the form does not use ${k}` };
    const value = String(raw).trim();
    if (!value) return { error: `terms: ${k} is empty` };
    if (k === 'x') key.x = { name: value };
    else {
      const [plural, singular] = value.split('|').map((t) => t.trim());
      key[k as GroupId] = { plural, singular: singular || undefined };
    }
  }
  for (const l of letters) if (!key[l]) return { error: `terms: say what ${l} stands for in the original argument (for example ${l === 'x' ? 'x: Zed' : `${l}: companies that made it big | company that made it big`})` };
  return { key };
}

/** Reads `form:` (a catalog id, or `{ premises, conclusion }` in the model's statements). */
function readForm(form: CounterexampleInput['form']): { arg?: Argument; formId?: string; error?: string } {
  if (form === undefined) return { error: 'needs `form`: a catalog form id (for example affirm-the-consequent) or { premises: [...], conclusion: ... }' };
  if (typeof form === 'string') {
    const f = formById(form);
    if (!f) return { error: `form "${form}" is not in the catalog (ids: ${FORMS.map((x) => x.id).join(', ')})` };
    return { arg: formArgument(f), formId: f.id };
  }
  const parsed = parseArgument(form.premises, form.conclusion);
  if (!parsed.argument) return { error: `form: ${parsed.error} (a form takes ${ALLOWED})` };
  const arg = parsed.argument;
  for (const [i, s] of [...arg.premises, arg.conclusion].entries()) {
    const where = i < arg.premises.length ? `premise ${i + 1}` : 'conclusion';
    if (s.kind === 'some' || s.kind === 'someNot' || s.kind === 'most') return { error: `form ${where}: "some" and "most" statements are not in the term bank's fact table; use ${ALLOWED}` };
    if (isProbably(s)) return { error: `form ${where}: a "probably" claim is inductive; a counterexample step is about validity` };
  }
  return { arg };
}

export function buildCounterexampleStep(input: CounterexampleInput): { data?: CounterexampleStepData; error?: string } {
  const generating = input.generate !== undefined;
  if (generating) {
    const extra = (['form', 'speaker', 'premises', 'conclusion', 'terms', 'choices', 'seed'] as const).filter((k) => input[k] !== undefined);
    if (extra.length) return { error: `\`generate\` draws the whole step from the term bank by seed; remove ${extra.join(', ')}` };
    if (!input.generate!.forms.length) return { error: '`generate.forms` lists no forms' };
    for (const id of input.generate!.forms) if (!formById(id)) return { error: `generate: form "${id}" is not in the catalog (ids: ${FORMS.map((x) => x.id).join(', ')})` };
  }

  let arg: Argument;
  let formId: string | undefined;
  let next: (() => number) | undefined;
  if (generating) {
    const { forms, seed } = input.generate!;
    next = rng(seed);
    formId = forms[Math.floor(next() * forms.length)];
    arg = formArgument(formById(formId)!);
  } else {
    const read = readForm(input.form);
    if (!read.arg) return { error: read.error };
    arg = read.arg;
    formId = read.formId;
  }

  const letters: TermLetter[] = [...lettersOf(arg), ...(usesX(arg) ? (['x'] as TermLetter[]) : [])];
  const verdict = checkValidity(arg);
  if (verdict.kind === 'inductive') return { error: 'this form is inductive; a counterexample step is about validity' };
  const valid = verdict.kind === 'valid';
  if (formId && formById(formId)!.valid !== valid) return { error: `internal: the catalog says form ${formId} is ${valid ? 'invalid' : 'valid'}, the checker says the opposite` };

  // The original argument, in words.
  let premises: string[];
  let conclusion: string;
  let key: CounterexampleStepData['key'];
  let avoidTerms = new Set<string>();
  let avoidX: string | undefined;
  if (generating) {
    const original = drawOriginal(arg, letters, next!);
    if (!original) return { error: 'could not draw an original argument from the term bank' };
    premises = arg.premises.map((s) => `${sentence(s, original)}.`);
    conclusion = `So ${sentence(arg.conclusion, original).replace(/^(All|No) /, (m) => m.toLowerCase())}.`;
    key = {};
    for (const l of letters) {
      if (l === 'x') key.x = { name: individualById.get(original.x!)!.name };
      else {
        const c = categoryById.get(original.terms[l]!)!;
        key[l] = { plural: c.plural, singular: c.singular };
      }
    }
    avoidTerms = new Set(Object.values(original.terms) as string[]);
    avoidX = original.x;
  } else {
    if (!input.premises?.length || input.conclusion === undefined) return { error: 'needs `premises` and a `conclusion` (the argument in plain sentences)' };
    premises = input.premises.map((p) => p.trim());
    conclusion = input.conclusion.trim();
    if (premises.some((p) => !p) || !conclusion) return { error: 'an authored premise or the conclusion is empty' };
    if (premises.length !== arg.premises.length) return { error: `the form has ${arg.premises.length} premise${arg.premises.length === 1 ? '' : 's'}, but the argument in words has ${premises.length}` };
    if (!input.terms) return { error: `needs \`terms\`: what each letter (${letters.join(', ')}) stands for in the original argument` };
    const read = readKey(input.terms, letters);
    if (!read.key) return { error: read.error };
    key = read.key;
  }

  // The offered terms.
  let choices: Partial<Record<TermLetter, string[]>> = {};
  let autoSeed: number | undefined;
  let hint: TermChoice | undefined;
  const auto = generating || input.choices === 'auto';
  if (auto) {
    const seed = generating ? input.generate!.seed : input.seed;
    if (seed === undefined || !Number.isInteger(seed)) return { error: '`choices: auto` needs a whole-number `seed`' };
    const drawn = autoChoices(arg, letters, valid, seed, avoidTerms, avoidX);
    if ('error' in drawn) return { error: drawn.error };
    choices = drawn.choices;
    hint = drawn.hint;
    autoSeed = seed;
  } else {
    if (!input.choices || typeof input.choices !== 'object') return { error: 'needs `choices`: { A: [term ids], B: [...], x: [...] } (ids from the term bank), or `choices: auto` with a `seed`' };
    if (input.seed !== undefined) return { error: '`seed` only applies to `choices: auto`' };
    for (const k of Object.keys(input.choices)) if (!hasLetter(k as TermLetter, letters)) return { error: `choices: "${k}" is not a letter of this form (${letters.join(', ')})` };
    for (const l of letters) {
      const list = input.choices[l];
      if (!list) return { error: `choices: offer terms for ${l}` };
      if (list.length < 2 || list.length > MAX_CHOICES) return { error: `choices: ${l} offers ${list.length} terms; offer 2 to ${MAX_CHOICES}` };
      if (new Set(list).size !== list.length) return { error: `choices: ${l} lists the same term twice` };
      const known = new Set(bankIds(l));
      for (const id of list) if (!known.has(id)) return { error: `choices: "${id}" (for ${l}) is not ${l === 'x' ? 'an individual' : 'a category'} in the term bank (src/groups/catalog.ts)` };
      choices[l] = [...list];
    }
  }

  const data: CounterexampleStepData = {
    speaker: input.speaker?.trim() || undefined,
    premises,
    conclusion,
    formPremises: arg.premises,
    formConclusion: arg.conclusion,
    formId,
    letters,
    key,
    valid,
    choices,
    generated: generating ? { forms: [...input.generate!.forms], seed: input.generate!.seed } : undefined,
    autoSeed,
    hints: {},
  };

  // The key: some offered assignment is a counterexample (invalid form), or none is (valid form).
  const working: Assignment[] = [];
  for (const a of offeredAssignments(data)) if (breaksByFacts(arg, a)) working.push(a);
  if (valid && working.length) return { error: 'internal: the form is valid but an offered assignment breaks it' };
  if (!valid) {
    if (!working.length) return { error: 'no combination of the offered terms is a counterexample (every premise true and the conclusion false, by the fact table); offer terms that include one' };
    if (!hint || !breaksByFacts(arg, choiceAssignment(hint))) {
      const w = working[0];
      hint = { terms: { ...w.terms }, x: w.x };
    }
    data.hint = hint;
    data.show = showQuestion(input.shuffleSeed);
  }

  if (input.findForm) {
    const options = formOptions(arg, input.shuffleSeed);
    if (!options) return { error: '`find_form`: could not make near-miss forms for this form' };
    data.findForm = options;
  }
  for (const [k, v] of Object.entries(input.hints ?? {})) {
    if (k !== 'counterexample' && k !== 'show' && k !== 'form') return { error: `hints: "${k}" is not counterexample, show or form` };
    if (k === 'form' && !input.findForm) return { error: 'hints: `form` needs `find_form: true`' };
    if (k === 'show' && valid) return { error: 'hints: a valid form has no "what does it show" question' };
    data.hints[k] = v.trim();
  }
  return { data };
}

// ---------------------------------------------------------------------------------------------
// Words

/** The form with letters only: "All A are B". */
export function formText(d: Pick<CounterexampleStepData, 'formPremises' | 'formConclusion'>): { premises: string[]; conclusion: string } {
  return formLines(formArg(d));
}

/** What a letter stands for in the original argument ("companies that made it big", "Zed"). */
export function keyText(d: CounterexampleStepData, l: TermLetter): string {
  const k = d.key[l]!;
  return l === 'x' ? k.name! : k.plural!;
}

/** The sentences with the student's picks filled in ("___" for a blank). */
export function filledSentences(d: CounterexampleStepData, picks: (string | null)[]): { premises: string[]; conclusion: string } {
  const a = assignmentOf(d.letters, picks);
  return { premises: d.formPremises.map((s) => partialSentence(s, a)), conclusion: partialSentence(d.formConclusion, a) };
}

/** The pick for each letter, as in `picks` order. */
export const picksOf = (d: Pick<CounterexampleStepData, 'letters'>, c: TermChoice): (string | null)[] => d.letters.map((l) => (l === 'x' ? c.x ?? null : c.terms[l] ?? null));

/** "A = whales, B = mammals, x = Bessie the cow". */
export const describeChoice = (d: Pick<CounterexampleStepData, 'letters'>, c: TermChoice): string => d.letters.map((l) => `${l} = ${termName(l, (l === 'x' ? c.x : c.terms[l]) ?? '?')}`).join(', ');

/** A term as the student sees it in a list: a category's plural name, or an individual's name. */
export const termLabel = (l: TermLetter, id: string): string => termName(l, id);

// ---------------------------------------------------------------------------------------------
// Finding the form

/** The letters as their own names, so that a form reads "All A are B", "x is an A". */
const LETTER_NAMES = { plural: { A: 'A', B: 'B', C: 'C' }, singular: { A: 'A', B: 'B', C: 'C' } };
const formLines = (arg: Argument) => ({ premises: arg.premises.map((s) => statementText(s, LETTER_NAMES)), conclusion: statementText(arg.conclusion, LETTER_NAMES) });
const serial = (arg: Argument) => JSON.stringify(formLines(arg));
const lettersIn = (arg: Argument): GroupId[] => lettersOf(arg);

const swapLetters = (s: Statement, from: GroupId, to: GroupId): Statement => {
  const sw = (g: GroupId) => (g === from ? to : g === to ? from : g);
  return 'g' in s ? { ...s, g: sw(s.g) } : { ...s, a: sw(s.a), b: sw(s.b) };
};

/** Does some renaming of letters turn `a` into `b`? (Then they are the same form.) */
function sameShape(a: Argument, b: Argument): boolean {
  const la = lettersIn(a);
  const lb = lettersIn(b);
  if (la.length !== lb.length) return false;
  const perms = (xs: GroupId[]): GroupId[][] => (xs.length < 2 ? [xs] : xs.flatMap((x, i) => perms([...xs.slice(0, i), ...xs.slice(i + 1)]).map((r) => [x, ...r])));
  const target = serial(b);
  return perms(lb).some((p) => {
    const map = (s: Statement): Statement => ('g' in s ? { ...s, g: p[la.indexOf(s.g)] } : { ...s, a: p[la.indexOf(s.a)], b: p[la.indexOf(s.b)] });
    return serial({ premises: a.premises.map(map), conclusion: map(a.conclusion) }) === target;
  });
}

/** The right form and up to three near misses: the same sentences with terms switched, a changed conclusion, or another catalog form. */
function formOptions(arg: Argument, seed: string): CounterexampleStepData['findForm'] | null {
  const letters = lettersIn(arg);
  const candidates: Argument[] = [];
  for (let i = 0; i < letters.length; i++)
    for (let j = i + 1; j < letters.length; j++) {
      candidates.push({ premises: arg.premises.map((s) => swapLetters(s, letters[i], letters[j])), conclusion: arg.conclusion });
      candidates.push({ premises: arg.premises, conclusion: swapLetters(arg.conclusion, letters[i], letters[j]) });
    }
  const c = arg.conclusion;
  const flipped: Statement | null = c.kind === 'isA' ? { ...c, kind: 'isNotA' } : c.kind === 'isNotA' ? { ...c, kind: 'isA' } : c.kind === 'all' ? { kind: 'all', a: c.b, b: c.a } : null;
  if (flipped) candidates.push({ premises: arg.premises, conclusion: flipped });
  // The other quantifier (all <-> no) in the conclusion, then in the first premise.
  const quant = (st: Statement): Statement | null => (st.kind === 'all' ? { kind: 'no', a: st.a, b: st.b } : st.kind === 'no' ? { kind: 'all', a: st.a, b: st.b } : null);
  const qc = quant(c);
  if (qc) candidates.push({ premises: arg.premises, conclusion: qc });
  const q0 = arg.premises.length ? quant(arg.premises[0]) : null;
  if (q0) candidates.push({ premises: [q0, ...arg.premises.slice(1)], conclusion: arg.conclusion });
  for (const f of stableShuffle(FORMS, (x) => x.id, seed)) candidates.push(formArgument(f));
  const kept: Argument[] = [];
  for (const cand of candidates) {
    if (kept.length >= 3) break;
    if (cand.premises.length !== arg.premises.length || sameShape(cand, arg) || kept.some((k) => sameShape(k, cand))) continue;
    kept.push(cand);
  }
  if (kept.length < 2) return null;
  const all = stableShuffle([arg, ...kept].map((a, i) => ({ a, i })), (e) => serial(e.a), `${seed}:form`);
  return { options: all.map((e) => formLines(e.a)), correct: all.findIndex((e) => e.i === 0) };
}

/** One statement of the form as pieces for the screen: words, and chips for the terms that carry a letter. */
export type Piece = { text: string; letter?: TermLetter };
export function chipPieces(s: Statement, key: CounterexampleStepData['key']): Piece[] {
  const g = (l: GroupId, singular: boolean): Piece => ({ letter: l, text: (singular ? key[l]!.singular ?? key[l]!.plural : key[l]!.plural)! });
  switch (s.kind) {
    case 'all': return [{ text: 'All ' }, g(s.a, false), { text: ' are ' }, g(s.b, false)];
    case 'no': return [{ text: 'No ' }, g(s.a, false), { text: ' are ' }, g(s.b, false)];
    case 'isA':
    case 'isNotA': {
      const one = key[s.g]!.singular;
      return [{ letter: 'x', text: key.x!.name! }, { text: s.kind === 'isNotA' ? ' is not ' : ' is ' }, { text: one ? `${article(one)} ` : 'one of the ' }, g(s.g, true)];
    }
    default: return [{ text: statementText(s, { plural: {} }) }];
  }
}

// ---------------------------------------------------------------------------------------------
// The student's answer

export const complete = (d: Pick<CounterexampleStepData, 'letters'>, picks: (string | null)[]) => d.letters.every((_, i) => !!picks[i]);
export const distinctTerms = (d: Pick<CounterexampleStepData, 'letters'>, picks: (string | null)[]) => {
  const groups = d.letters.flatMap((l, i) => (l === 'x' || !picks[i] ? [] : [picks[i]!]));
  return new Set(groups).size === groups.length;
};
/** "A and B", "A, B and C": the group letters of the form (not x), which need different terms. Empty when there is only one. */
export function groupLetterList(d: Pick<CounterexampleStepData, 'letters'>): string {
  const gs = d.letters.filter((l) => l !== 'x');
  return gs.length < 2 ? '' : `${gs.slice(0, -1).join(', ')} and ${gs[gs.length - 1]}`;
}

/** "a different one for each of A and B" (with `noun` "term": "a different term for each of ..."), or '' when the form has one group letter. */
export const differentNote = (d: Pick<CounterexampleStepData, 'letters'>, noun = 'one'): string => (groupLetterList(d) ? `a different ${noun} for each of ${groupLetterList(d)}` : '');

/** Check needs a term for every letter, and a different term for each group letter (A, B and C, as the form has them). */
export const canCheckTerms = (d: Pick<CounterexampleStepData, 'letters'>, picks: (string | null)[]) => complete(d, picks) && distinctTerms(d, picks);

/** Does the fact table make every premise true and the conclusion false under these picks? */
export function isCounterexample(d: CounterexampleStepData, picks: (string | null)[]): boolean {
  return canCheckTerms(d, picks) && breaksByFacts(formArg(d), assignmentOf(d.letters, picks));
}

const ordinal = (i: number, n: number) => (n === 1 ? 'premise' : `${['first', 'second', 'third', 'fourth', 'fifth'][i] ?? `number ${i + 1}`} premise`);

/** Why a statement is false under the assignment, in words ("a goldfish is not a mammal"). */
export function whyFalse(s: Statement, a: Assignment): string {
  const term = (g: GroupId) => categoryById.get(a.terms[g]!)!;
  switch (s.kind) {
    case 'all': {
      const [x, y] = [term(s.a), term(s.b)];
      return disjoint(x.id, y.id) ? `no ${x.plural} are ${y.plural}` : `some ${x.plural} are not ${y.plural}`;
    }
    case 'no': {
      const [x, y] = [term(s.a), term(s.b)];
      return x.id === y.id || properlyInside(x.id, y.id) ? `all ${x.plural} are ${y.plural}` : `some ${x.plural} are ${y.plural}`;
    }
    case 'isA':
    case 'isNotA': {
      const one = term(s.g).singular;
      const name = capital(individualById.get(a.x!)!.name);
      return `${name} ${s.kind === 'isA' ? 'is not' : 'is'} ${article(one)} ${one}`;
    }
    default:
      throw new RangeError(`the catalog has no wording for "${s.kind}" statements`);
  }
}

export interface CounterexampleFeedback {
  right: boolean;
  message?: string;
  /** After two wrong checks: one piece of a counterexample (which letter, which term). */
  hint?: string;
  focus?: { letter: TermLetter; id: string };
}

/**
 * Is the student's choice of terms a counterexample? If not, the message names the first problem, in order: a premise that is not
 * (plainly) true, then a conclusion that is not (plainly) false. `direct` (after two wrong checks) adds a piece of a working answer.
 */
export function gradeCounterexample(d: CounterexampleStepData, picks: (string | null)[], direct = false): CounterexampleFeedback {
  if (!complete(d, picks)) return { right: false, message: `Choose a term for every letter (${d.letters.join(', ')}).` };
  if (!distinctTerms(d, picks)) return { right: false, message: groupLetterList(d) ? `Use ${differentNote(d, 'term')}.` : 'Choose a term for every letter.' };
  const a = assignmentOf(d.letters, picks);
  const arg = formArg(d);
  const tail = d.valid ? ' If you think no terms can work, use the button "No terms will work: this form is valid".' : '';
  if (breaksByFacts(arg, a)) return { right: true };
  const wrong = (message: string): CounterexampleFeedback => {
    const fb: CounterexampleFeedback = { right: false, message: d.hints.counterexample ?? message };
    if (direct && d.hint) {
      const h = picksOf(d, d.hint);
      const k = d.letters.findIndex((_, i) => picks[i] !== h[i]);
      if (k >= 0) {
        fb.hint = `Hint: in one counterexample, ${d.letters[k] === 'x' ? 'x stands for' : `${d.letters[k]} stands for`} ${termName(d.letters[k], h[k]!)}.`;
        fb.focus = { letter: d.letters[k], id: h[k]! };
      }
    }
    return fb;
  };
  for (const [i, s] of arg.premises.entries()) {
    const f = factTruth(s, a);
    if (f === true) continue;
    if (f === false) return wrong(`Your ${ordinal(i, arg.premises.length)} is false: ${whyFalse(s, a)}. A counterexample needs every premise true.${tail}`);
    return wrong(`We cannot be sure your ${ordinal(i, arg.premises.length)} is true ("${sentence(s, a)}"): the facts do not settle it. A counterexample needs every premise plainly true, so pick other terms.${tail}`);
  }
  const f = factTruth(arg.conclusion, a);
  if (f === true) return wrong(`Your premises are true, but so is your conclusion. Look for terms that make the conclusion plainly false.${tail}`);
  return wrong(`Your premises are true, but the facts do not settle whether your conclusion is true or false. Look for terms that make the conclusion plainly false.${tail}`);
}

/**
 * The button "No terms will work: this form is valid". Wrong for an invalid form. The message does not say how to find a counterexample;
 * only `direct` (after ESCAPE.hintAfter wrong tries) names ONE term of a working answer.
 */
export function gradeDeclareValid(d: CounterexampleStepData, direct = false): CounterexampleFeedback {
  if (d.valid) return { right: true };
  const base = d.hints.counterexample ?? 'This form is not valid: some choice of terms makes the premises true and the conclusion false. Keep looking.';
  if (!direct || !d.hint || d.hints.counterexample) return { right: false, message: base };
  const k = 0;
  const h = picksOf(d, d.hint);
  return { right: false, message: base, hint: `Hint: in one counterexample, ${d.letters[k] === 'x' ? 'x stands for' : `${d.letters[k]} stands for`} ${termName(d.letters[k], h[k]!)}.`, focus: { letter: d.letters[k], id: h[k]! } };
}

/** The "what does it show" question. */
export function gradeShow(d: CounterexampleStepData, pick: number | null, direct = false): { right: boolean; message?: string } {
  if (pick === null || !d.show) return { right: false, message: 'Choose one of the answers.' };
  const v = gradeQuestion(d.show, [pick]);
  if (v.right) return { right: true };
  const message = d.hints.show ?? v.messages[0];
  return { right: false, message: direct && !d.hints.show ? `${message} A counterexample shows that the form is bad, whatever the topic.` : message };
}

/** The key answers (for the self-test and the model answer): the hint assignment and the right "show" option. */
export function keyAnswer(d: CounterexampleStepData): { picks: (string | null)[]; show: number | null } {
  return { picks: d.hint ? picksOf(d, d.hint) : d.letters.map(() => null), show: d.show ? d.show.options.findIndex((o) => o.correct) : null };
}

/** Is the student's pick a counterexample the original argument could be tested with? (Used by the sweep test: ids exist.) */
export const knownTerm = (l: TermLetter, id: string) => bankIds(l).includes(id);
