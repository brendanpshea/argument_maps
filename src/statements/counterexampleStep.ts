import {
  allFact,
  article,
  capital,
  CATEGORY_IDS,
  categoryById,
  individualById,
  INDIVIDUALS,
  memberFact,
  rng,
} from '../groups/catalog';
import { showQuestion } from '../groups/counterexampleStep';
import { stableShuffle } from '../model/shuffle';
import { gradeQuestion } from '../grading/quiz';
import type { StatementChoice, StatementCxData, StatementLink } from '../model/types';
import { parseStatementArgument, STATEMENT_FORMS, statementFormArgument, statementFormById, type StatementArgument } from './catalog';
import { checkValidity, formatStatement, lettersIn, litsOf, lowerFirst, parseStatement, upperFirst, type Key, type Letter, type Lit, type Statement } from './model';

/**
 * The statement-form side of the `task: counterexample` activity step (see src/groups/counterexampleStep.ts for the group side, which
 * this mirrors): an argument in words, its form (letters P, Q, R, S for whole statements), and a short list of statements for each
 * letter. The student picks one statement per letter so that, in the real world, every premise is plainly true and the conclusion
 * plainly false; for a valid form there is no such choice. What is true is AUTHORED: each offered statement says whether it is true, and
 * `links` lists the pairs for which "if the first then the second" is plainly true. Pure; no UI.
 */

export const AUTO_STATEMENTS = 4;
const MAX_CHOICES = 8;
const BLANK = '___';

export type Status = 'true' | 'false' | 'unsettled';

/** Choice ids picked per letter, in the order of `letters` (null = none yet). */
export type Picks = (string | null)[];

// ---------------------------------------------------------------------------------------------
// Truth, from the authored facts

const tok = (id: string, neg: boolean) => `${neg ? '!' : ''}${id}`;

/** Every link, with its contrapositive ("if not the second then not the first"), as "a>b" keys. */
function linkSet(links: StatementLink[]): Set<string> {
  const set = new Set<string>();
  for (const [x, y] of links) {
    const a = x.replace(/^not\s+/i, '');
    const b = y.replace(/^not\s+/i, '');
    const an = /^not\s+/i.test(x);
    const bn = /^not\s+/i.test(y);
    set.add(`${tok(a, an)}>${tok(b, bn)}`);
    set.add(`${tok(b, !bn)}>${tok(a, !an)}`);
  }
  return set;
}

type Chosen = Partial<Record<Letter, StatementChoice>>;

const litIsTrue = (l: Lit, c: StatementChoice) => c.true !== l.not;

/**
 * Is the statement plainly true, plainly false, or neither, when each letter stands for its chosen statement? A letter, a "not" letter
 * and an "or" are settled by what the chosen statements are. An if-then is plainly false when its if-part is true and its then-part
 * false, plainly true only when it is one of the authored links (or the contrapositive of one), and otherwise "unsettled".
 */
export function statusOf(s: Statement, chosen: Chosen, links: Set<string>): Status {
  const t = (l: Lit): boolean => litIsTrue(l, chosen[l.letter]!);
  switch (s.kind) {
    case 'lit': return t(s.a) ? 'true' : 'false';
    case 'or': return t(s.a) || t(s.b) ? 'true' : 'false';
    case 'if':
    case 'onlyIf': {
      if (t(s.a) && !t(s.b)) return 'false';
      const ca = chosen[s.a.letter]!;
      const cb = chosen[s.b.letter]!;
      return links.has(`${tok(ca.id, s.a.not)}>${tok(cb.id, s.b.not)}`) ? 'true' : 'unsettled';
    }
  }
}

type D = Pick<StatementCxData, 'letters' | 'choices' | 'links' | 'formPremises' | 'formConclusion'>;

const chosenOf = (d: Pick<StatementCxData, 'letters' | 'choices'>, picks: Picks): Chosen => {
  const out: Chosen = {};
  d.letters.forEach((l, i) => {
    const c = (d.choices[l] ?? []).find((x) => x.id === picks[i]);
    if (c) out[l] = c;
  });
  return out;
};

export const complete = (d: Pick<StatementCxData, 'letters'>, picks: Picks) => d.letters.every((_, i) => !!picks[i]);

const linksOf = (d: Pick<StatementCxData, 'links'>) => linkSet(d.links);

/** Does the choice make every premise plainly true and the conclusion plainly false? */
export function isStatementCounterexample(d: D, picks: Picks): boolean {
  if (!complete(d, picks)) return false;
  const chosen = chosenOf(d, picks);
  const links = linksOf(d);
  return d.formPremises.every((p) => statusOf(p, chosen, links) === 'true') && statusOf(d.formConclusion, chosen, links) === 'false';
}

/** Every combination of the offered statements, in a fixed order (one choice per letter). */
export function* offeredPicks(d: Pick<StatementCxData, 'letters' | 'choices'>): Generator<string[]> {
  const rec = function* (i: number, picks: string[]): Generator<string[]> {
    if (i === d.letters.length) {
      yield picks;
      return;
    }
    for (const c of d.choices[d.letters[i]] ?? []) yield* rec(i + 1, [...picks, c.id]);
  };
  yield* rec(0, []);
}

// ---------------------------------------------------------------------------------------------
// Words

type Words = (letter: Letter, positive: boolean) => string | null;

const litWords = (l: Lit, words: Words): string => words(l.letter, !l.not) ?? BLANK;

/** A statement as an English sentence: "If Bessie the cow is a whale, then Bessie the cow is a mammal", "Bessie is a cow, or ___". */
export function sentenceOf(s: Statement, words: Words): string {
  switch (s.kind) {
    case 'lit': return upperFirst(litWords(s.a, words));
    case 'if': return `If ${lowerFirst(litWords(s.a, words))}, then ${lowerFirst(litWords(s.b, words))}`;
    case 'onlyIf': return `${upperFirst(litWords(s.a, words))} only if ${lowerFirst(litWords(s.b, words))}`;
    case 'or': return `${upperFirst(litWords(s.a, words))}, or ${lowerFirst(litWords(s.b, words))}`;
  }
}

/** The words of a choice for a letter being true (its text) or false (its denial). */
const choiceWords = (c: StatementChoice | undefined, positive: boolean): string | null => (!c ? null : positive ? c.text : c.not ?? `it is not the case that ${lowerFirst(c.text)}`);

/** The statements with the student's picks filled in ("___" for a blank). */
export function filledSentences(d: D, picks: Picks): { premises: string[]; conclusion: string } {
  const chosen = chosenOf(d, picks);
  const words: Words = (l, positive) => choiceWords(chosen[l], positive);
  return { premises: d.formPremises.map((s) => sentenceOf(s, words)), conclusion: sentenceOf(d.formConclusion, words) };
}

/** The statement as the original argument says it (from `terms:`). */
export function originalSentence(s: Statement, key: Partial<Record<Letter, Key>>): string {
  return sentenceOf(s, (l, positive) => (positive ? key[l]?.text ?? null : key[l]?.denial ?? `it is not the case that ${lowerFirst(key[l]?.text ?? l)}`));
}

/** The form with letters only, as lines: "If P then Q". */
export function formText(d: Pick<StatementCxData, 'formPremises' | 'formConclusion'>): { premises: string[]; conclusion: string } {
  return { premises: d.formPremises.map(formatStatement), conclusion: formatStatement(d.formConclusion) };
}

export const choiceById = (d: Pick<StatementCxData, 'choices'>, letter: Letter, id: string): StatementChoice | undefined => (d.choices[letter] ?? []).find((c) => c.id === id);

/** One statement of the form as pieces for the screen: logical words and chips (a chip has a `letter`). */
export type Piece = { text: string; letter?: Letter };
export function statementPieces(s: Statement, key: Partial<Record<Letter, Key>> | null): Piece[] {
  const chip = (l: Lit): Piece[] => [...(l.not ? [{ text: 'not ' }] : []), { letter: l.letter, text: key?.[l.letter]?.text ?? l.letter }];
  const cap = (ps: Piece[]): Piece[] => (ps[0] && !ps[0].letter ? [{ ...ps[0], text: upperFirst(ps[0].text) }, ...ps.slice(1)] : ps);
  switch (s.kind) {
    case 'lit': return cap(chip(s.a));
    case 'if': return [{ text: 'If ' }, ...chip(s.a), { text: ' then ' }, ...chip(s.b)];
    case 'onlyIf': return [...cap(chip(s.a)), { text: ' only if ' }, ...chip(s.b)];
    case 'or': return [...cap(chip(s.a)), { text: ' or ' }, ...chip(s.b)];
  }
}

/** What a letter stands for in the original argument. */
export const keyText = (d: Pick<StatementCxData, 'key'>, l: Letter): string => d.key[l]?.text ?? l;

/** "P and Q" (the letters, for a message). */
const letterList = (letters: Letter[]) => (letters.length < 2 ? letters.join('') : `${letters.slice(0, -1).join(', ')} and ${letters[letters.length - 1]}`);

// ---------------------------------------------------------------------------------------------
// Reading the step

/** Does this form input belong to the statement side (a catalog id of ours, or statements that use P, Q, R, S)? */
export function isStatementFormInput(form: unknown): boolean {
  if (typeof form === 'string') return !!statementFormById(form);
  if (form && typeof form === 'object') {
    const f = form as { premises?: unknown; conclusion?: unknown };
    const texts = [...(Array.isArray(f.premises) ? f.premises : []), f.conclusion].filter((t): t is string => typeof t === 'string');
    return texts.length > 0 && texts.some((t) => /\b[PQRS]\b/.test(t));
  }
  return false;
}

export interface StatementChoiceInput {
  id?: string;
  text: string;
  not?: string;
  true: boolean;
}

export interface StatementCxInput {
  form?: string | { premises: string[]; conclusion: string };
  speaker?: string;
  premises?: string[];
  conclusion?: string;
  terms?: Record<string, string>;
  choices?: 'auto' | Record<string, (string | StatementChoiceInput)[]>;
  links?: [string, string][];
  seed?: number;
  generate?: { forms: string[]; seed: number };
  findForm?: boolean;
  hints?: Record<string, string>;
  shuffleSeed: string;
}

const ID = /^[A-Za-z][\w-]*$/;

/** "text | denial" lines of `terms:` (P, Q, R, S). */
function readKey(terms: Record<string, string>, letters: Letter[]): { key?: StatementCxData['key']; error?: string } {
  const key: StatementCxData['key'] = {};
  for (const [k, raw] of Object.entries(terms)) {
    if (!/^[PQRS]$/.test(k)) return { error: `terms: "${k}" is not P, Q, R or S (a form about statements uses these letters)` };
    if (!letters.includes(k as Letter)) return { error: `terms: "${k}" is given, but the form does not use ${k}` };
    const [text, denial] = String(raw).split('|').map((t) => t.trim());
    if (!text) return { error: `terms: ${k} is empty` };
    key[k as Letter] = { text, ...(denial ? { denial } : {}) };
  }
  for (const l of letters) if (!key[l]) return { error: `terms: say what ${l} stands for in the original argument (for example ${l}: it rained | it did not rain)` };
  return { key };
}

const negatedLetters = (arg: StatementArgument): Set<Letter> => new Set([...arg.premises, arg.conclusion].flatMap((s) => litsOf(s).filter((l) => l.not).map((l) => l.letter)));

function readForm(form: StatementCxInput['form']): { arg?: StatementArgument; formId?: string; error?: string } {
  if (form === undefined) return { error: 'needs `form`: a catalog form id (for example affirm-if) or { premises: [...], conclusion: ... }' };
  if (typeof form === 'string') {
    const f = statementFormById(form);
    if (!f) return { error: `form "${form}" is not in the catalog (ids: ${STATEMENT_FORMS.map((x) => x.id).join(', ')})` };
    return { arg: statementFormArgument(f), formId: f.id };
  }
  const parsed = parseStatementArgument(form.premises, form.conclusion);
  return parsed.argument ? { arg: parsed.argument } : { error: `form: ${parsed.error}` };
}

function readChoices(raw: Record<string, (string | StatementChoiceInput)[]>, letters: Letter[], arg: StatementArgument): { choices?: StatementCxData['choices']; error?: string } {
  const negated = negatedLetters(arg);
  const choices: StatementCxData['choices'] = {};
  const seen = new Set<string>();
  for (const k of Object.keys(raw)) if (!letters.includes(k as Letter)) return { error: `choices: "${k}" is not a letter of this form (${letters.join(', ')})` };
  for (const l of letters) {
    const list = raw[l];
    if (!list) return { error: `choices: offer statements for ${l}` };
    if (list.length < 2 || list.length > MAX_CHOICES) return { error: `choices: ${l} offers ${list.length} statements; offer 2 to ${MAX_CHOICES}` };
    const out: StatementChoice[] = [];
    for (const [i, item] of list.entries()) {
      if (typeof item === 'string' || !item || typeof item !== 'object') return { error: `choices: each statement for ${l} is { text: ..., not: ..., true: true|false } (is it true in the real world?), not a bare word` };
      const text = String(item.text ?? '').trim();
      if (!text) return { error: `choices: a statement for ${l} has no text` };
      if (typeof item.true !== 'boolean') return { error: `choices: "${text}" (for ${l}) needs \`true: true\` or \`true: false\` (is it true in the real world?)` };
      const not = item.not === undefined ? undefined : String(item.not).trim();
      if (negated.has(l) && !not) return { error: `choices: "${text}" (for ${l}) needs \`not:\` its denial, because the form puts "not" on ${l}` };
      const id = String(item.id ?? `${l.toLowerCase()}${i + 1}`);
      if (!ID.test(id)) return { error: `choices: id "${id}" (for ${l}) is not a plain name (letters, digits, - and _)` };
      if (seen.has(id)) return { error: `choices: id "${id}" is used twice` };
      seen.add(id);
      out.push({ id, text, ...(not ? { not } : {}), true: item.true });
    }
    if (new Set(out.map((c) => c.text)).size !== out.length) return { error: `choices: ${l} lists the same statement twice` };
    choices[l] = out;
  }
  return { choices };
}

function readLinks(raw: [string, string][] | undefined, choices: StatementCxData['choices'], letters: Letter[]): { links?: StatementLink[]; error?: string } {
  const owner = new Map<string, Letter>();
  for (const l of letters) for (const c of choices[l] ?? []) owner.set(c.id, l);
  const links: StatementLink[] = [];
  for (const pair of raw ?? []) {
    if (!Array.isArray(pair) || pair.length !== 2) return { error: 'links: each link is a pair, [p1, q1], of statement ids' };
    const ids = pair.map((t) => String(t).trim().replace(/^not\s+/i, ''));
    for (const id of ids) if (!owner.has(id)) return { error: `links: "${id}" is not the id of an offered statement (ids are p1, p2 ... q1 ... by place in each list, unless you gave an \`id\`)` };
    if (owner.get(ids[0]) === owner.get(ids[1])) return { error: `links: [${pair.join(', ')}] joins two statements for the same letter; a link says "if the first then the second" across two letters` };
    links.push([String(pair[0]).trim(), String(pair[1]).trim()]);
  }
  return { links };
}

// ---------------------------------------------------------------------------------------------
// Offered statements from the term bank (`choices: auto`, `generate`)

/** "Bessie the cow is a mammal" and its denial, true or false by the bank's facts (undefined: not settled, so never offered). */
function bankChoice(letter: Letter, individualId: string, categoryId: string): StatementChoice | null {
  const ind = individualById.get(individualId)!;
  const cat = categoryById.get(categoryId)!;
  const fact = memberFact(ind, categoryId);
  if (fact === undefined) return null;
  const one = `${article(cat.singular)} ${cat.singular}`;
  const name = capital(ind.name);
  return { id: `${letter.toLowerCase()}-${categoryId}`, text: `${name} is ${one}`, not: `${name} is not ${one}`, true: fact };
}

/** Links between the bank statements of different letters: "If x is a cow then x is a mammal" when every cow is a mammal. */
const catOfId = (id: string) => id.slice(2);
function bankLinks(choices: StatementCxData['choices'], letters: Letter[]): StatementLink[] {
  const links: StatementLink[] = [];
  for (const la of letters)
    for (const lb of letters) {
      if (la === lb) continue;
      for (const a of choices[la] ?? [])
        for (const b of choices[lb] ?? []) if (catOfId(a.id) !== catOfId(b.id) && allFact(catOfId(a.id), catOfId(b.id)) === true) links.push([a.id, b.id]);
    }
  return links;
}

function autoChoices(
  arg: StatementArgument,
  letters: Letter[],
  valid: boolean,
  seed: number,
  avoidCats: Set<string>,
  avoidX?: string,
): { choices: StatementCxData['choices']; links: StatementLink[]; hint?: Partial<Record<Letter, string>> } | { error: string } {
  const next = rng(seed * 7919 + 13);
  const inds = stableShuffle(INDIVIDUALS.filter((i) => i.id !== avoidX), (i) => i.id, `${seed}`);
  for (const ind of inds) {
    const cats = CATEGORY_IDS.filter((c) => !avoidCats.has(c) && memberFact(ind, c) !== undefined);
    if (cats.length < AUTO_STATEMENTS) continue;
    // Look for a working assignment of distinct categories (invalid forms), by a seeded search over the settled categories.
    let working: string[] | null = null;
    if (!valid) {
      const stage = stableShuffle(cats, (c) => c, `${seed}:${ind.id}`);
      const pool: Record<string, StatementChoice> = {};
      for (const l of letters) for (const c of stage) {
        const ch = bankChoice(l, ind.id, c)!;
        pool[ch.id] = ch;
      }
      const links = linkSet(bankLinks(Object.fromEntries(letters.map((l) => [l, stage.map((c) => pool[`${l.toLowerCase()}-${c}`])])) as StatementCxData['choices'], letters));
      const rec = (i: number, picks: string[]): string[] | null => {
        if (i === letters.length) {
          const chosen: Chosen = {};
          letters.forEach((l, k) => (chosen[l] = pool[`${l.toLowerCase()}-${picks[k]}`]));
          return arg.premises.every((p) => statusOf(p, chosen, links) === 'true') && statusOf(arg.conclusion, chosen, links) === 'false' ? picks : null;
        }
        for (const c of stage) {
          if (picks.includes(c)) continue;
          const found = rec(i + 1, [...picks, c]);
          if (found) return found;
        }
        return null;
      };
      working = rec(0, []);
      if (!working) continue;
    }
    const choices: StatementCxData['choices'] = {};
    for (const [k, l] of letters.entries()) {
      const picked: string[] = working ? [working[k]] : [];
      const rest = stableShuffle(cats.filter((c) => !picked.includes(c)), (c) => c, `${seed}:${l}:${ind.id}:${Math.floor(next() * 1000)}`);
      while (picked.length < AUTO_STATEMENTS) picked.push(rest.shift()!);
      choices[l] = stableShuffle(picked, (c) => c, `${seed}:${l}:order`).map((c) => bankChoice(l, ind.id, c)!);
    }
    const links = bankLinks(choices, letters);
    const hint = working ? Object.fromEntries(letters.map((l, k) => [l, `${l.toLowerCase()}-${working![k]}`])) : undefined;
    return { choices, links, hint };
  }
  return { error: valid ? 'no individual in the term bank has enough settled categories to offer statements' : 'no statements from the term bank make a counterexample (with the original\'s subjects left out)' };
}

/** The original argument of a generated step: an individual and categories from the bank, the form's sentences in words. It must not be a counterexample itself. */
function drawOriginal(arg: StatementArgument, letters: Letter[], next: () => number): { key: StatementCxData['key']; premises: string[]; conclusion: string; cats: Set<string>; x: string } | null {
  for (let tries = 0; tries < 2000; tries++) {
    const ind = INDIVIDUALS[Math.floor(next() * INDIVIDUALS.length)];
    const cats: string[] = [];
    while (cats.length < letters.length) {
      const c = CATEGORY_IDS[Math.floor(next() * CATEGORY_IDS.length)];
      if (!cats.includes(c) && memberFact(ind, c) !== undefined) cats.push(c);
    }
    const choices: StatementCxData['choices'] = {};
    letters.forEach((l, i) => (choices[l] = [bankChoice(l, ind.id, cats[i])!]));
    const links = linkSet(bankLinks(choices, letters));
    const chosen: Chosen = Object.fromEntries(letters.map((l) => [l, choices[l]![0]]));
    const settled = [...arg.premises, arg.conclusion].every((s) => statusOf(s, chosen, links) !== 'unsettled');
    const breaks = arg.premises.every((p) => statusOf(p, chosen, links) === 'true') && statusOf(arg.conclusion, chosen, links) === 'false';
    if (!settled || breaks) continue;
    const words: Words = (l, positive) => choiceWords(chosen[l], positive);
    const key: StatementCxData['key'] = {};
    for (const l of letters) key[l] = { text: choices[l]![0].text, denial: choices[l]![0].not };
    return { key, premises: arg.premises.map((s) => `${sentenceOf(s, words)}.`), conclusion: `So ${lowerFirst(sentenceOf(arg.conclusion, words))}.`, cats: new Set(cats), x: ind.id };
  }
  return null;
}

// ---------------------------------------------------------------------------------------------
// Finding the form

const LETTER_RE = /\b([PQRS])\b/g;
/** The shape of an argument: its text with the letters renamed in order of first appearance, so that renamed forms compare equal. */
const shape = (arg: StatementArgument): string => {
  const names = new Map<string, string>();
  // "P or Q" and "Q or P" are the same statement: write the two sides in a fixed order before comparing.
  const canon = (s: Statement): string => (s.kind === 'or' ? [formatStatement({ kind: 'lit', a: s.a }), formatStatement({ kind: 'lit', a: s.b })].sort().join(' or ') : formatStatement(s));
  return [...arg.premises, arg.conclusion].map(canon).join('|').replace(LETTER_RE, (m) => {
    if (!names.has(m)) names.set(m, String.fromCharCode(97 + names.size));
    return names.get(m)!;
  });
};

const swapIn = (s: Statement, from: Letter, to: Letter): Statement => {
  const sw = (l: Lit): Lit => ({ ...l, letter: l.letter === from ? to : l.letter === to ? from : l.letter });
  return s.kind === 'lit' ? { kind: 'lit', a: sw(s.a) } : { ...s, a: sw(s.a), b: sw(s.b) };
};

const lines = (arg: StatementArgument) => ({ premises: arg.premises.map(formatStatement), conclusion: formatStatement(arg.conclusion) });

/** The right form and up to three near misses: letters switched in a part, a "not" added or dropped in the conclusion, or another catalog form. */
export function formOptions(arg: StatementArgument, seed: string): StatementCxData['findForm'] | null {
  const letters = lettersIn([...arg.premises, arg.conclusion]);
  const candidates: StatementArgument[] = [];
  for (let i = 0; i < letters.length; i++)
    for (let j = i + 1; j < letters.length; j++) {
      candidates.push({ premises: arg.premises.map((s) => swapIn(s, letters[i], letters[j])), conclusion: arg.conclusion });
      candidates.push({ premises: arg.premises, conclusion: swapIn(arg.conclusion, letters[i], letters[j]) });
    }
  const c = arg.conclusion;
  if (c.kind === 'lit') candidates.push({ premises: arg.premises, conclusion: { kind: 'lit', a: { ...c.a, not: !c.a.not } } });
  const p0 = arg.premises[0];
  if (p0 && p0.kind !== 'lit') candidates.push({ premises: [{ kind: p0.kind === 'or' ? 'if' : 'or', a: p0.a, b: p0.b }, ...arg.premises.slice(1)], conclusion: arg.conclusion });
  for (const f of stableShuffle(STATEMENT_FORMS, (x) => x.id, seed)) candidates.push(statementFormArgument(f));
  const kept: StatementArgument[] = [];
  const mine = shape(arg);
  for (const cand of candidates) {
    if (kept.length >= 3) break;
    const sh = shape(cand);
    const begs = cand.premises.some((p) => formatStatement(p) === formatStatement(cand.conclusion));
    // A conclusion that is the direct denial of one of its own premises ("Q or P. Q. So not Q") is self-contradictory, not a near miss.
    const denies = cand.conclusion.kind === 'lit' && cand.premises.some((p) => p.kind === 'lit' && p.a.letter === (cand.conclusion as { a: Lit }).a.letter && p.a.not !== (cand.conclusion as { a: Lit }).a.not);
    if (cand.premises.length !== arg.premises.length || begs || denies || sh === mine || kept.some((k) => shape(k) === sh)) continue;
    kept.push(cand);
  }
  if (kept.length < 2) return null;
  const all = stableShuffle([arg, ...kept].map((a, i) => ({ a, i })), (e) => shape(e.a), `${seed}:form`);
  return { options: all.map((e) => lines(e.a)), correct: all.findIndex((e) => e.i === 0) };
}

// ---------------------------------------------------------------------------------------------
// Building the step

export function buildStatementCxStep(input: StatementCxInput): { data?: StatementCxData; error?: string } {
  const generating = input.generate !== undefined;
  if (generating) {
    const extra = (['form', 'speaker', 'premises', 'conclusion', 'terms', 'choices', 'links', 'seed'] as const).filter((k) => input[k] !== undefined);
    if (extra.length) return { error: `\`generate\` draws the whole step from the term bank by seed; remove ${extra.join(', ')}` };
    if (!input.generate!.forms.length) return { error: '`generate.forms` lists no forms' };
    for (const id of input.generate!.forms) if (!statementFormById(id)) return { error: `generate: form "${id}" is not in the catalog (ids: ${STATEMENT_FORMS.map((x) => x.id).join(', ')})` };
  }

  let arg: StatementArgument;
  let formId: string | undefined;
  let next: (() => number) | undefined;
  if (generating) {
    next = rng(input.generate!.seed);
    formId = input.generate!.forms[Math.floor(next() * input.generate!.forms.length)];
    arg = statementFormArgument(statementFormById(formId)!);
  } else {
    const read = readForm(input.form);
    if (!read.arg) return { error: read.error };
    arg = read.arg;
    formId = read.formId;
  }
  const all = [...arg.premises, arg.conclusion];
  const letters = lettersIn(all);
  if (!arg.premises.length) return { error: 'the form has no premises' };
  const valid = checkValidity(arg.premises, arg.conclusion).valid;
  if (formId && statementFormById(formId)!.valid !== valid) return { error: `internal: the catalog says form ${formId} is ${valid ? 'invalid' : 'valid'}, the checker says the opposite` };

  let premises: string[];
  let conclusion: string;
  let key: StatementCxData['key'];
  let avoidCats = new Set<string>();
  let avoidX: string | undefined;
  if (generating) {
    const original = drawOriginal(arg, letters, next!);
    if (!original) return { error: 'could not draw an original argument from the term bank' };
    ({ premises, conclusion, key } = original);
    avoidCats = original.cats;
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

  let choices: StatementCxData['choices'] = {};
  let links: StatementLink[] = [];
  let autoSeed: number | undefined;
  let hint: StatementCxData['hint'];
  const auto = generating || input.choices === 'auto';
  if (auto) {
    const seed = generating ? input.generate!.seed : input.seed;
    if (seed === undefined || !Number.isInteger(seed)) return { error: '`choices: auto` needs a whole-number `seed`' };
    if (input.links !== undefined) return { error: '`links` lists the true if-thens among authored `choices`; `choices: auto` works them out from the term bank' };
    const drawn = autoChoices(arg, letters, valid, seed, avoidCats, avoidX);
    if ('error' in drawn) return { error: drawn.error };
    ({ choices, links, hint } = drawn);
    autoSeed = seed;
  } else {
    if (!input.choices || typeof input.choices !== 'object') return { error: 'needs `choices`: { P: [{ text, not, true }, ...], Q: [...] } (each statement says whether it is true), or `choices: auto` with a `seed`' };
    if (input.seed !== undefined) return { error: '`seed` only applies to `choices: auto`' };
    const readC = readChoices(input.choices, letters, arg);
    if (!readC.choices) return { error: readC.error };
    choices = readC.choices;
    const readL = readLinks(input.links, choices, letters);
    if (!readL.links) return { error: readL.error };
    links = readL.links;
  }

  const data: StatementCxData = {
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
    links,
    generated: generating ? { forms: [...input.generate!.forms], seed: input.generate!.seed } : undefined,
    autoSeed,
    hints: {},
  };

  const working: string[][] = [];
  for (const picks of offeredPicks(data)) if (isStatementCounterexample(data, picks)) working.push(picks);
  if (valid && working.length) return { error: `the form is valid, but the offered statements and links make a counterexample (${data.letters.map((l, i) => `${l} = "${choiceById(data, l, working[0][i])!.text}"`).join(', ')}): check \`true:\` and \`links:\`` };
  if (!valid) {
    if (!working.length) return { error: 'no combination of the offered statements is a counterexample (every premise plainly true, the conclusion plainly false); offer statements, and `links` for any if-then premise, that include one' };
    const pick = hint && isStatementCounterexample(data, letters.map((l) => hint![l]!)) ? letters.map((l) => hint![l]!) : working[0];
    data.hint = Object.fromEntries(letters.map((l, i) => [l, pick[i]]));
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
// The student's answer

/** A hint for the find-the-form part: the first line of the right form that differs from the lines of the other options. */
export function formHint(d: Pick<StatementCxData, 'findForm'>): string {
  const f = d.findForm!;
  const right = f.options[f.correct];
  const lines = [...right.premises, right.conclusion];
  const k = lines.findIndex((line, i) => f.options.some((o, j) => j !== f.correct && [...o.premises, o.conclusion][i] !== line));
  const at = k < 0 ? 0 : k;
  return `Hint: in the right form, ${at < right.premises.length ? `premise ${at + 1}` : 'the conclusion'} is "${lines[at]}".`;
}

const KIND_WORDS: Record<Statement['kind'], string> = { lit: 'a single statement (no \u201cif\u201d or \u201cor\u201d joining two)', if: 'an \u201cif ... then\u201d statement', onlyIf: 'an \u201conly if\u201d statement', or: 'an \u201cor\u201d statement' };
const ORD = ['first', 'second', 'third', 'fourth', 'fifth'];

/**
 * Why a wrong form is wrong, by comparing the picked form with the right one line by line: premise and conclusion swapped, the wrong
 * connective, a "not" in the wrong place, or the parts of an if the wrong way round. Uses the lesson's own statements for the letters
 * where `key` has them. Null when no specific difference is found (the caller falls back to the generic line).
 */
export function wrongFormMessage(d: Pick<StatementCxData, 'findForm' | 'key'>, pick: number): string | null {
  const f = d.findForm;
  if (!f || !f.options[pick] || pick === f.correct) return null;
  const read = (o: { premises: string[]; conclusion: string }) => {
    const ps = o.premises.map(parseStatement);
    const c = parseStatement(o.conclusion);
    return ps.every(Boolean) && c ? { premises: ps as Statement[], conclusion: c } : null;
  };
  const right = read(f.options[f.correct]);
  const mine = read(f.options[pick]);
  if (!right || !mine || right.premises.length !== mine.premises.length) return null;
  const rl = [...right.premises, right.conclusion];
  const ml = [...mine.premises, mine.conclusion];
  const same = (a: Statement, b: Statement) => formatStatement(a) === formatStatement(b);
  const name = (i: number) => (i === right.premises.length ? 'conclusion' : right.premises.length === 1 ? 'premise' : `${ORD[i] ?? `number ${i + 1}`} premise`);
  const said = (l: Lit) => {
    const k = d.key[l.letter];
    if (!k) return null;
    return l.not ? k.denial ?? `it is not the case that ${lowerFirst(k.text)}` : k.text;
  };
  // The role a letter plays: the if-part or then-part of the first "if" among the premises, the first or second option of an "or".
  const roleOf = (letter: Letter): string => {
    for (const s of right.premises) {
      if (s.kind === 'if' || s.kind === 'onlyIf') {
        if (s.a.letter === letter) return s.kind === 'if' ? 'if-part' : 'first part';
        if (s.b.letter === letter) return s.kind === 'if' ? 'then-part' : 'second part';
      } else if (s.kind === 'or') {
        if (s.a.letter === letter) return 'first option';
        if (s.b.letter === letter) return 'second option';
      }
    }
    return `statement ${letter}`;
  };
  const claim = (l: Lit) => `the ${roleOf(l.letter)} is ${l.not ? 'false' : 'true'}`;
  // Premise 2 or a later premise swapped with the conclusion.
  for (let k = 1; k < right.premises.length; k++) {
    if (same(ml[k], right.conclusion) && same(ml[right.premises.length], right.premises[k]) && !same(right.premises[k], right.conclusion)) return 'Check which statement is the second premise and which is the conclusion.'.replace('second', ORD[k]);
  }
  for (let i = 0; i < rl.length; i++) {
    const r = rl[i];
    const m = ml[i];
    if (same(r, m)) continue;
    if (r.kind !== m.kind) return `This argument\u2019s ${name(i)} is ${KIND_WORDS[r.kind]}; the form you picked has ${KIND_WORDS[m.kind]} there. Check the logical words: which of \u201cif\u201d, \u201cor\u201d and \u201cnot\u201d does this statement use?`;
    if (r.kind === 'lit' && m.kind === 'lit') {
      const w = said(r.a);
      return `This argument\u2019s ${name(i)} says ${claim(r.a)}${w ? ` (\u2018${w}\u2019)` : ''}. The form you picked says ${claim(m.a)}.`;
    }
    if (r.kind !== 'lit' && m.kind !== 'lit') {
      const sameLetters = r.a.letter === m.a.letter && r.b.letter === m.b.letter;
      if (sameLetters) return `Check the \u201cnot\u201ds in the ${name(i)}: in this argument ${[r.a, r.b].map((l) => `${l.not ? 'a \u201cnot\u201d is on' : 'there is no \u201cnot\u201d on'} the ${roleOf(l.letter)}`).join(', and ')}.`;
      const swapped = r.a.letter === m.b.letter && r.b.letter === m.a.letter && r.a.not === m.b.not && r.b.not === m.a.not;
      if (swapped) return r.kind === 'or' ? null : `Check which part of the ${name(i)} is the if-part and which is the then-part: the form you picked has them the other way round.`;
      return null;
    }
  }
  return null;
}

/** Ids of one working choice, in `letters` order (for the self-test and the model answer). */
export const hintPicks = (d: Pick<StatementCxData, 'letters' | 'hint'>): Picks => d.letters.map((l) => d.hint?.[l] ?? null);

export const statementKeyAnswer = (d: StatementCxData): { picks: Picks; show: number | null } => ({ picks: hintPicks(d), show: d.show ? d.show.options.findIndex((o) => o.correct) : null });

const ordinal = (i: number, n: number) => (n === 1 ? 'premise' : `${['first', 'second', 'third', 'fourth', 'fifth'][i] ?? `number ${i + 1}`} premise`);

/** The rule for when a statement of this form is false, restated in words (for a message). */
export function falseRule(s: Statement): string {
  const f = `"${formatStatement(s)}"`;
  switch (s.kind) {
    case 'lit': return `${f} is false when ${s.a.not ? `${s.a.letter} is true` : `${s.a.letter} is false`}.`;
    case 'or': return `${f} is false only when both parts are false.`;
    case 'if': return `${f} is false only when its if-part is true and its then-part is false.`;
    case 'onlyIf': return `${f} says the same as "If ${litText(s.a)} then ${litText(s.b)}": it is false only when ${litText(s.a)} is true and ${litText(s.b)} is false.`;
  }
}
const litText = (l: Lit) => (l.not ? `not ${l.letter}` : l.letter);

export interface StatementCxFeedback {
  right: boolean;
  message?: string;
  /** After two wrong checks: one piece of a counterexample (which letter, which statement). */
  hint?: string;
  focus?: { letter: Letter; id: string };
}

const quote = (t: string) => `\u201c${t}\u201d`;

/**
 * Is the student's choice a counterexample? If not, the message names the first problem, in order: a premise that is not plainly true,
 * then a conclusion that is not plainly false, and restates the rule for the statement concerned. `direct` (after two wrong checks)
 * adds a piece of a working answer.
 */
export function gradeStatementCx(d: StatementCxData, picks: Picks, direct = false): StatementCxFeedback {
  if (!complete(d, picks)) return { right: false, message: `Choose a statement for every letter (${d.letters.join(', ')}).` };
  const chosen = chosenOf(d, picks);
  const links = linksOf(d);
  const words: Words = (l, positive) => choiceWords(chosen[l], positive);
  const tail = d.valid ? ' If you think no content can work, use the button "No content will work: this form is valid".' : '';
  if (isStatementCounterexample(d, picks)) return { right: true };
  const wrong = (message: string): StatementCxFeedback => {
    const fb: StatementCxFeedback = { right: false, message: d.hints.counterexample ?? message };
    if (direct && d.hint) {
      const h = hintPicks(d);
      const k = d.letters.findIndex((_, i) => picks[i] !== h[i]);
      if (k >= 0) {
        const c = choiceById(d, d.letters[k], h[k]!)!;
        fb.hint = `Hint: in one counterexample, ${d.letters[k]} stands for ${quote(c.text)}.`;
        fb.focus = { letter: d.letters[k], id: h[k]! };
      }
    }
    return fb;
  };
  const partWords = (l: Lit) => quote(lowerFirst(litWords(l, words)));
  for (const [i, s] of d.formPremises.entries()) {
    const st = statusOf(s, chosen, links);
    if (st === 'true') continue;
    const which = `Your ${ordinal(i, d.formPremises.length)}`;
    const said = quote(sentenceOf(s, words));
    if (st === 'false') {
      const why =
        s.kind === 'lit' ? '' : s.kind === 'or' ? ` ${falseRule(s)} Here neither ${partWords(s.a)} nor ${partWords(s.b)} is true.` : ` ${falseRule(s)} Here ${partWords(s.a)} is true and ${partWords(s.b)} is false.`;
      return wrong(`${which} is false: ${said}.${why} A counterexample needs every premise plainly true.${tail}`);
    }
    return wrong(
      `We cannot be sure ${which.toLowerCase()} is true (${said}): an if-then statement is plainly true only when its if-part really does lead to its then-part (it is false only when the if-part is true and the then-part false), and these two statements are not connected that way. A counterexample needs every premise plainly true, so choose statements that are plainly linked.${tail}`,
    );
  }
  const c = d.formConclusion;
  const cs = quote(sentenceOf(c, words));
  const rule = c.kind === 'lit' ? '' : ` ${falseRule(c)}`;
  const st = statusOf(c, chosen, links);
  if (st === 'true') return wrong(`Your premises are true, but so is your conclusion (${cs}).${rule} Look for statements that make the conclusion plainly false.${tail}`);
  return wrong(`Your premises are true, but your conclusion (${cs}) is not plainly false.${rule} Look for statements that make the conclusion false.${tail}`);
}

/**
 * The button "No content will work: this form is valid". Wrong for an invalid form. The message does not say how to find a
 * counterexample; only `direct` (after two wrong tries) names ONE statement of a working answer.
 */
export function gradeStatementDeclare(d: StatementCxData, direct = false): StatementCxFeedback {
  if (d.valid) return { right: true };
  const base = d.hints.counterexample ?? 'This form is not valid: some choice of statements makes every premise true and the conclusion false. Keep looking.';
  if (!direct || !d.hint || d.hints.counterexample) return { right: false, message: base };
  const l = d.letters[0];
  const c = choiceById(d, l, d.hint[l]!)!;
  return { right: false, message: base, hint: `Hint: in one counterexample, ${l} stands for ${quote(c.text)}.`, focus: { letter: l, id: c.id } };
}

/** The "what does it show" question. */
export function gradeStatementShow(d: StatementCxData, pick: number | null, direct = false): { right: boolean; message?: string } {
  if (pick === null || !d.show) return { right: false, message: 'Choose one of the answers.' };
  const v = gradeQuestion(d.show, [pick]);
  if (v.right) return { right: true };
  const message = d.hints.show ?? v.messages[0];
  return { right: false, message: direct && !d.hints.show ? `${message} A counterexample shows that the form is bad, whatever the topic.` : message };
}

export { letterList };
