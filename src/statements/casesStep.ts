import type { CasesStepData } from '../model/types';
import { casesInvalid, casesRows, parseCases, type CasesRow } from './cases';
import { caseWords, formatStatement, litsOf, lowerFirst, type Case, type Key, type Letter, type Lit, type Statement } from './model';

/**
 * The `task: cases` activity step: a table of cases (see src/statements/cases.ts, the deck block) for an argument whose logical words
 * join statements, as something to work through (`fill`) or to read (`read`). In `fill` mode the student takes the premises in turn and
 * taps the cases each one rules out; then says whether the conclusion is true in every case left (valid or invalid) and, if not, taps a
 * counterexample. In `read` mode the finished table is shown and the same three questions are asked. The cases and every key are
 * computed from the statements, never authored. Pure; no UI.
 */

/** More taps than this left to the student in `fill` mode is tedious. */
export const MAX_STUDENT_CELLS = 16;

export interface CasesInput {
  mode: 'fill' | 'read';
  terms: Record<string, string>;
  premises: string[];
  conclusion: string;
  hints?: Record<string, string>;
}

export function buildCasesStep(input: CasesInput): { data?: CasesStepData; error?: string; warnings: string[] } {
  const warnings: string[] = [];
  const fail = (error: string) => ({ error, warnings });
  const lines: string[] = [];
  for (const [k, raw] of Object.entries(input.terms)) {
    if (!/^[PQRS]$/.test(k)) return fail(`terms: "${k}" is not P, Q, R or S (a cases step uses these letters for whole statements)`);
    lines.push(`${k}: ${String(raw)}`);
  }
  if (!input.premises.length) return fail('a cases step needs at least one premise');
  if (input.premises.some((p) => /\|/.test(p)) || /\|/.test(input.conclusion)) return fail('a premise or the conclusion contains "|"; say it with other words');
  lines.push(`premises: ${input.premises.join(' | ')}`, `so: ${input.conclusion}`);
  const { block, errors } = parseCases(lines.join('\n'));
  if (!block || !block.conclusion) return fail((errors[0] ?? 'cannot read the step').replace(/^line \d+: /, ''));

  const rows = casesRows(block);
  const columns = block.premises.length;
  if (input.mode === 'fill') {
    const taps = rows.length * columns;
    if (taps > MAX_STUDENT_CELLS) warnings.push(`this fill table leaves ${taps} taps to the student (more than ${MAX_STUDENT_CELLS}); use two letters or \`mode: read\``);
  }
  const counterRows = rows.flatMap((r, i) => (r.kind === 'counter' ? [i] : []));
  const hints: Record<string, string> = {};
  for (const [k, v] of Object.entries(input.hints ?? {})) {
    if (k !== 'cells' && k !== 'verdict' && k !== 'row') return fail(`hints: "${k}" is not cells, verdict or row`);
    if (k === 'row' && !counterRows.length) return fail('hints: a valid argument has no counterexample to pick, so no `row` hint');
    hints[k] = v.trim();
  }
  if (casesInvalid(block) !== !!counterRows.length) return fail('internal: the table and the checker disagree');
  return {
    data: {
      mode: input.mode,
      block,
      letters: block.letters,
      premises: block.premises.map((p) => p.statement),
      conclusion: block.conclusion.statement,
      rows,
      columns,
      counterRows,
      valid: !counterRows.length,
      hints,
    },
    warnings,
  };
}

// ---------------------------------------------------------------------------------------------
// The parts of the step

/** Where each part sits in the state's `right` and `misses`: one per premise (fill) or one for premise 1 (read), then the verdict, then the counterexample (invalid arguments). */
export const casesParts = (d: Pick<CasesStepData, 'mode' | 'columns' | 'valid'>) => {
  const premises = d.mode === 'fill' ? d.columns : 1;
  return { premises, verdict: premises, cx: d.valid ? -1 : premises + 1, count: premises + (d.valid ? 1 : 2) };
};

// ---------------------------------------------------------------------------------------------
// Words

type Words = Pick<CasesStepData, 'block' | 'letters' | 'rows'>;

/** "Case 3: you do not pass the theory test, and you can book the road test". */
export const rowLabel = (d: Words, i: number) => `Case ${i + 1}: ${caseWords(d.block.key, d.letters, d.rows[i].case)}`;
/** The case in words without its number. */
export const rowWords = (d: Words, i: number) => caseWords(d.block.key, d.letters, d.rows[i].case);

/** What a case says about each letter: "P is true and Q is false". */
export const caseFacts = (letters: Letter[], c: Case): string => {
  const parts = letters.map((l) => `${l} is ${c[l] ? 'true' : 'false'}`);
  return parts.length < 3 ? parts.join(' and ') : `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`;
};

/** "P is true" or "P is false", for the value a letter has when the part (a letter, maybe with "not") is true or false. */
const letterIs = (l: Lit, partIs: boolean) => `${l.letter} is ${partIs !== l.not ? 'true' : 'false'}`;

/** What a statement rules out, restated in full ("'If P then Q' rules out only the case where P is true and Q is false."). */
export function ruleText(s: Statement): string {
  const f = `\u2018${formatStatement(s)}\u2019`;
  switch (s.kind) {
    case 'lit': return `${f} rules out the cases where ${letterIs(s.a, false)}.`;
    case 'if': return `${f} rules out only the case where ${letterIs(s.a, true)} and ${letterIs(s.b, false)}.`;
    case 'onlyIf': return `${f} means the same as \u2018If ${litsOf(s).map((l) => `${l.not ? 'not ' : ''}${l.letter}`).join(' then ')}\u2019, so it rules out only the case where ${letterIs(s.a, true)} and ${letterIs(s.b, false)}.`;
    case 'or': return `${f} rules out only the case where ${letterIs(s.a, false)} and ${letterIs(s.b, false)}.`;
  }
}

/** The letters of a statement with what each stands for: "P is \u201cyou pass the test\u201d and Q is \u201cyou can book\u201d". */
export function meaning(s: Statement, key: Partial<Record<Letter, Key>>): string {
  const ls = [...new Set(litsOf(s).map((l) => l.letter))];
  const parts = ls.map((l) => `${l} is \u201c${lowerFirst(key[l]?.text ?? l)}\u201d`);
  return parts.length < 2 ? parts.join('') : parts.join(' and ');
}

// ---------------------------------------------------------------------------------------------
// The key

const ordinalPremise = (col: number, n: number) => (n === 1 ? 'The premise' : `Premise ${col + 1}`);

/** 1 if premise `col` rules the case out (it is false in it), else 0. */
export const cellKey = (d: Pick<CasesStepData, 'rows'>, row: number, col: number): 0 | 1 => (d.rows[row].premises[col] ? 0 : 1);

export const blankCells = (d: Pick<CasesStepData, 'rows' | 'columns'>): number[] => new Array(d.rows.length * d.columns).fill(0);

/** The key as cells, row by row, premise by premise. */
export const keyCells = (d: Pick<CasesStepData, 'rows' | 'columns'>): number[] => d.rows.flatMap((_, r) => Array.from({ length: d.columns }, (_, c) => cellKey(d, r, c)));

/** The cases a premise (or none) leaves open, by the key. */
export const openCases = (d: Pick<CasesStepData, 'rows'>): number[] => d.rows.flatMap((r, i) => (r.kind === 'out' ? [] : [i]));

/** The cases premise `col` rules out. */
export const ruledOutBy = (d: Pick<CasesStepData, 'rows'>, col: number): number[] => d.rows.flatMap((r, i) => (r.premises[col] ? [] : [i]));

// ---------------------------------------------------------------------------------------------
// Grading

export interface CasesFeedback {
  right: boolean;
  message?: string;
  /** After two wrong checks: the case to look at. */
  focus?: number;
}

/**
 * Is the crossing out of premise `col` right? If not, the message restates in full what that kind of statement rules out and says
 * what kind of slip it is (a case tapped that the premise leaves open, or a case it rules out not tapped), without naming a case.
 * `direct` (after two wrong checks) names the first case that is off, with the facts of that case.
 */
export function gradeCasesColumn(d: CasesStepData, cells: number[], col: number, direct = false): CasesFeedback {
  const off: { row: number; over: boolean }[] = [];
  d.rows.forEach((_, row) => {
    const tapped = !!cells[row * d.columns + col];
    if (tapped !== !!cellKey(d, row, col)) off.push({ row, over: tapped });
  });
  if (!off.length) return { right: true };
  const s = d.premises[col];
  const lead = `${ordinalPremise(col, d.columns)} says \u201c${formatStatement(s)}\u201d (${meaning(s, d.block.key)}). ${ruleText(s)}`;
  const over = off.some((o) => o.over);
  const under = off.some((o) => !o.over);
  const slip =
    over && under
      ? 'Some case you tapped is not ruled out by this premise, and a case it does rule out is not tapped.'
      : over
        ? 'You tapped a case that this premise does not rule out.'
        : 'A case that this premise rules out is not tapped yet.';
  const look = d.mode === 'read' ? 'Read the table\u2019s column for this premise again.' : 'Go through the cases one at a time and ask of each: is this the case just described?';
  let message = d.hints.cells ?? `${lead} ${slip} ${look}`;
  const first = off[0];
  if (direct && !d.hints.cells) {
    const r = d.rows[first.row];
    message += ` Hint: look at Case ${first.row + 1}, where ${caseFacts(d.letters, r.case)}: ${first.over ? 'the premise is true there, so it does not rule that case out' : 'the premise is false there, so it rules that case out'}.`;
  }
  return { right: false, message, focus: direct ? first.row : undefined };
}

/** The question "is the conclusion true in every case the premises leave open?" */
export function gradeCasesVerdict(d: CasesStepData, verdict: 'valid' | 'invalid' | null, direct = false): CasesFeedback {
  if (verdict === null) return { right: false, message: 'Choose valid or invalid.' };
  if ((verdict === 'valid') === d.valid) return { right: true };
  if (d.hints.verdict) return { right: false, message: d.hints.verdict };
  const open = openCases(d);
  const rule = 'An argument is valid when the conclusion is true in every case the premises leave open, and invalid when it is false in at least one of them.';
  if (d.valid) {
    return {
      right: false,
      message: `${rule} Look only at the cases that are still possible, one at a time, and read the conclusion in each: is it ever false?${direct ? ` Hint: ${open.length === 1 ? 'one case is' : `${open.length} cases are`} still possible (${open.map((i) => `Case ${i + 1}`).join(', ')}), and the conclusion is true in ${open.length === 1 ? 'it' : 'each of them'}.` : ''}`,
    };
  }
  return {
    right: false,
    message: `${rule} Look only at the cases that are still possible, one at a time, and read the conclusion in each: is it true in every one?${direct ? ` Hint: look at Case ${d.counterRows[0] + 1}.` : ''}`,
  };
}

/** Is `pick` a counterexample (a case left open where the conclusion is false)? */
export const isCounterRow = (d: Pick<CasesStepData, 'counterRows'>, pick: number | null): boolean => pick !== null && d.counterRows.includes(pick);

/** The question "which case is a counterexample?" A wrong pick says what is true of the picked case; the answer is named only after two wrong checks. */
export function gradeCasesRow(d: CasesStepData, pick: number | null, direct = false): CasesFeedback {
  if (pick === null) return { right: false, message: 'Choose a case.' };
  if (isCounterRow(d, pick)) return { right: true };
  if (d.hints.row) return { right: false, message: d.hints.row };
  const rule = 'A counterexample is a case the premises leave open where the conclusion is false.';
  const r: CasesRow = d.rows[pick];
  const n = pick + 1;
  if (r.kind === 'out') {
    const bad = r.premises.findIndex((p) => !p);
    return { right: false, message: `Case ${n} was ruled out by ${d.columns === 1 ? 'the premise' : `premise ${bad + 1}`}, so it cannot be a counterexample. ${rule} Look among the cases that are still possible.${direct ? ` Hint: look at Case ${d.counterRows[0] + 1}.` : ''}` };
  }
  return { right: false, message: `In Case ${n} the conclusion is true. ${rule} Find the still-possible case where the conclusion is false.${direct ? ` Hint: look at Case ${d.counterRows[0] + 1}.` : ''}` };
}

/** The sentence that closes the step: what the table shows. */
export const verdictLine = (d: Pick<CasesStepData, 'valid' | 'counterRows'>) =>
  d.valid ? 'The conclusion is true in every case the premises leave open: valid.' : `Case ${d.counterRows[0] + 1} is left open by the premises and the conclusion is false there: invalid.`;

/** What a student must do before Check works, for the part now open (shown under the Check button). */
export function casesHint(d: CasesStepData, s: { right: boolean[] }): string {
  const P = casesParts(d);
  const stage = s.right.findIndex((r) => !r);
  if (stage < 0) return '';
  if (stage < P.premises) return d.mode === 'fill' ? 'Tap the cases this premise rules out, then check.' : 'Choose the cases that premise 1 rules out, then check.';
  if (stage === P.verdict) return 'Answer valid or invalid to check.';
  return 'Tap the counterexample case to check.';
}
