import { assignments, evaluate, formatFormula, isCompound, lettersOf, parseFormula, truthTable, type Assignment, type Formula } from './formula';
import { readLetterLine, type LetterKey } from './html';
import type { TableState, TableStepData } from '../model/types';

/**
 * The `task: table` activity step (course/briefs/truth-trees.md): fill in the T and F of one or more truth table columns, row by row,
 * by tapping. The columns the lesson gives (`given`) are shown filled in; the student fills `columns` in turn. A wrong column gets a
 * message about ONE row: the row in words (P is T and Q is F), what the parts of the formula are in that row, and the sentence from
 * the operator's table that decides it. Pure; no UI.
 */

export interface TableInput {
  terms?: Record<string, string>;
  columns: string[];
  given?: string[];
  hints?: Record<string, string>;
}

const parseAll = (texts: string[], where: string): { formulas: Formula[]; error?: string } => {
  const formulas: Formula[] = [];
  for (const t of texts) {
    const r = parseFormula(String(t));
    if (!r.formula) return { formulas, error: `${where} "${t}": ${r.error}` };
    formulas.push(r.formula);
  }
  return { formulas };
};

export function buildTableStep(input: TableInput): { data?: TableStepData; error?: string; warnings: string[] } {
  const warnings: string[] = [];
  const fail = (error: string) => ({ error, warnings });
  if (!input.columns.length) return fail('a table step needs `columns`: the formulas the student fills in, for example [IF P THEN Q]');
  const cols = parseAll(input.columns, 'columns:');
  if (cols.error) return fail(cols.error);
  const giv = parseAll(input.given ?? [], 'given:');
  if (giv.error) return fail(giv.error);
  const letters = lettersOf([...giv.formulas, ...cols.formulas]);
  if (letters.length > 2) return fail(`a table has at most two letters (this one uses ${letters.join(', ')}): tables in this course have two letters and four rows`);
  if (!letters.length) return fail('the columns use no letters');
  const key: Record<string, LetterKey> = {};
  for (const [k, raw] of Object.entries(input.terms ?? {})) {
    const r = readLetterLine(`${k}: ${raw}`);
    if (!r) return fail(`terms: "${k}" is not a single capital letter`);
    if (!r.key.text) return fail(`terms: letter ${k} has no words`);
    if (!letters.includes(k)) return fail(`terms: ${k} is not used in the columns (the letters are ${letters.join(', ')})`);
    key[k] = r.key;
  }
  if (Object.keys(key).length && letters.some((l) => !key[l])) return fail(`terms: give every letter a key (${letters.filter((l) => !key[l]).join(', ')} missing), or none at all`);
  const hints: Record<string, string> = {};
  for (const [k, v] of Object.entries(input.hints ?? {})) {
    if (k !== 'cells') return fail(`hints: "${k}" is not cells`);
    hints[k] = v.trim();
  }
  const rows = assignments(letters).map((a) => letters.map((l) => a[l]));
  const values = (fs: Formula[]) => fs.map((g) => truthTable(g, letters).rows.map((r) => r.results[0]));
  return {
    data: { letters, key, given: giv.formulas, columns: cols.formulas, rows, givenValues: values(giv.formulas), answers: values(cols.formulas), hints },
    warnings,
  };
}

// ---------------------------------------------------------------------------------------------
// State

/** Cell values: 0 not answered, 1 T, 2 F. Column-major. */
export const cellAt = (d: Pick<TableStepData, 'rows'>, c: number, r: number) => c * d.rows.length + r;
export const keyCells = (d: Pick<TableStepData, 'rows' | 'answers'>): number[] => d.answers.flatMap((col) => col.map((v) => (v ? 1 : 2)));

export const emptyTableState = (d: TableStepData): TableState => ({ kind: 'table', cells: new Array(d.rows.length * d.columns.length).fill(0), right: d.columns.map(() => false), misses: d.columns.map(() => 0) });

/** Saved state fitted to the step: no column is right before the ones ahead of it, and a right column shows the key. */
export function normalizeTable(d: TableStepData, state?: unknown): TableState {
  const out = emptyTableState(d);
  const s = state as Partial<TableState> | null | undefined;
  if (!s || s.kind !== 'table') return out;
  const key = keyCells(d);
  if (Array.isArray(s.cells) && s.cells.length === key.length) out.cells = s.cells.map((c) => (c === 1 || c === 2 ? c : 0));
  let ahead = true;
  out.right.forEach((_, c) => {
    out.right[c] = ahead && !!s.right?.[c];
    if (!out.right[c]) ahead = false;
    const m = s.misses?.[c];
    out.misses[c] = Number.isInteger(m) && (m as number) >= 0 ? (m as number) : 0;
    if (out.right[c]) d.rows.forEach((_, r) => (out.cells[cellAt(d, c, r)] = key[cellAt(d, c, r)]));
  });
  return out;
}

export const isTableEmpty = (s: TableState | null | undefined) => !s || (s.cells.every((c) => c === 0) && s.right.every((r) => !r) && s.misses.every((m) => m === 0));
export const tablePassed = (s: TableState) => s.right.length > 0 && s.right.every(Boolean);
/** The column now open (the first not yet right), or null when the step is done. */
export const tableStage = (s: TableState): number | null => {
  const k = s.right.findIndex((r) => !r);
  return k < 0 ? null : k;
};
/** Check needs every row of the open column answered. */
export function canCheckTable(d: TableStepData, s: TableState): boolean {
  const c = tableStage(s);
  return c !== null && d.rows.every((_, r) => s.cells[cellAt(d, c, r)] !== 0);
}
/** What a student must do before Check works. */
export const tableHint = (s: TableState): string => (tableStage(s) === null ? '' : 'Tap each cell of the open column to make it T, tap again for F, then press Check.');

// ---------------------------------------------------------------------------------------------
// Words

const TF = (v: boolean) => (v ? 'T' : 'F');

/** "P is T and Q is F". */
export const rowFacts = (letters: string[], row: boolean[]): string => letters.map((l, i) => `${l} is ${TF(row[i])}`).join(' and ');

const assignmentOf = (letters: string[], row: boolean[]): Assignment => Object.fromEntries(letters.map((l, i) => [l, row[i]]));

/** A formula as a part of a sentence: compounds in brackets so that "P AND Q is T" cannot be misread. */
const part = (g: Formula): string => (isCompound(g) ? `(${formatFormula(g)})` : formatFormula(g));

/** The sentence from the operator's table that decides a formula (about the formula's top operator). */
export function operatorRule(g: Formula): string {
  switch (g.kind) {
    case 'letter':
      return `A letter column just copies the letter: ${g.name} is T where its own column says T.`;
    case 'not':
      return `NOT flips the value: NOT ${part(g.a)} is F where ${part(g.a)} is T, and T where ${part(g.a)} is F.`;
    case 'and':
      return 'An AND is true in only one row: when both of its parts are true.';
    case 'or':
      return 'An OR is false in only one row: when both of its parts are false. In every other row it is true.';
    case 'if':
      return 'An IF…THEN is false only when its antecedent is true and its consequent false. In every other row it is true.';
  }
}

const parts = (g: Formula): Formula[] => (g.kind === 'letter' ? [] : g.kind === 'not' ? [g.a] : [g.a, g.b]);

/** What the immediate parts of a formula are in a row: "there, P is T and NOT Q is F". */
function partsIn(g: Formula, a: Assignment): string {
  if (g.kind === 'letter') return '';
  if (g.kind === 'not') return `There, ${part(g.a)} is ${TF(evaluate(g.a, a))}.`;
  if (g.kind === 'if') return `There, the antecedent, ${part(g.a)}, is ${TF(evaluate(g.a, a))} and the consequent, ${part(g.b)}, is ${TF(evaluate(g.b, a))}.`;
  return `There, ${part(g.a)} is ${TF(evaluate(g.a, a))} and ${part(g.b)} is ${TF(evaluate(g.b, a))}.`;
}

export interface TableFeedback {
  right: boolean;
  message?: string;
  /** After two wrong checks: the row to look at. */
  focus?: number;
}

/**
 * Is column `c` right? The message names ONE wrong row (the first), with its letters, what the formula's parts are there, the sentence
 * from the operator's table that decides it, and a question; it does not say the value. `direct` (after two wrong checks) adds it.
 */
export function gradeTableColumn(d: TableStepData, cells: number[], c: number, direct = false): TableFeedback {
  const wrong = d.rows.findIndex((_, r) => cells[cellAt(d, c, r)] !== (d.answers[c][r] ? 1 : 2));
  if (wrong < 0) return { right: true };
  if (d.hints.cells) return { right: false, message: d.hints.cells, focus: wrong };
  const g = d.columns[c];
  const a = assignmentOf(d.letters, d.rows[wrong]);
  const row = `Row ${wrong + 1}: ${rowFacts(d.letters, d.rows[wrong])}.`;
  // The row already says the value of every letter: only parts that are more than a letter need saying.
  const sub = parts(g).every((x) => x.kind === 'letter') ? '' : partsIn(g, a);
  let message = `${row} ${sub ? `${sub} ` : ''}Is ${formatFormula(g)} true there? ${operatorRule(g)}`;
  if (direct) message += ` Hint: it is ${TF(d.answers[c][wrong])} there.`;
  return { right: false, message, focus: direct ? wrong : undefined };
}

export interface TableCheck {
  state: TableState;
  feedback?: TableFeedback;
}

/** Checks the column now open. */
export function checkTable(d: TableStepData, state: TableState, hintAfter: number): TableCheck {
  const next = structuredClone(state);
  const out: TableCheck = { state: next };
  const c = tableStage(next);
  if (c === null) return out;
  if (!canCheckTable(d, state)) return { state: next, feedback: { right: false, message: 'Choose T or F for every row first.' } };
  const fb = gradeTableColumn(d, state.cells, c);
  if (fb.right) {
    next.right[c] = true;
    d.rows.forEach((_, r) => (next.cells[cellAt(d, c, r)] = d.answers[c][r] ? 1 : 2));
  } else {
    next.misses[c] += 1;
    out.feedback = gradeTableColumn(d, state.cells, c, next.misses[c] >= hintAfter);
  }
  return out;
}

export const tableFraction = (s: TableState): number => (s.right.length ? s.right.filter(Boolean).length / s.right.length : 0);
