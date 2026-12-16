import { groupsInStatement, mentionsX, parseRegion, regionsFor, statementText, type GroupId, type Names, type Region, type Statement } from './model';
import { caseWords, readStatement, worldCrossCheck, worldRows, type WorldBlock, type WorldRow } from './world';
import { parseGroupNames } from './vennStep';
import type { WorldStepData } from '../model/types';

/**
 * The `task: world` activity step: the deck's world table (one case for each way a thing could be in or out of the groups; see
 * src/groups/world.ts) as something to work through or to read. For each premise the student crosses out the cases it rules out; then,
 * of the cases left, picks one where the conclusion is false (a counterexample), or says there is none. The cases and every key are
 * computed (`worldRows`), never authored. Pure; no UI.
 */

/** More taps than this left to the student in `fill` mode is tedious: `given` pre-crosses-out whole premises. */
export const MAX_STUDENT_CELLS = 12;

export const worldWeights = (mode: 'fill' | 'read') => (mode === 'fill' ? [2, 1] : [1]);

export interface WorldInput {
  mode: 'fill' | 'read';
  groups: Record<string, string>;
  individual?: string;
  premises: string[];
  conclusion: string;
  examples?: Record<string, string>;
  cases?: Record<string, string>;
  given?: string[];
  hints?: Record<string, string>;
}

/** The column names an author may give in `given`: p1, p2, ... for the premises. */
export const columnName = (col: number) => `p${col + 1}`;

export function buildWorldStep(input: WorldInput): { data?: WorldStepData; error?: string; warnings: string[] } {
  const warnings: string[] = [];
  const fail = (error: string) => ({ error, warnings });
  const g = parseGroupNames(input.groups);
  if (g.error) return fail(g.error);
  const { groups, names } = g;
  if (groups.length < 1 || groups.length > 3) return fail(`a world step has one to three groups (A, B and C), not ${groups.length}`);
  if (input.individual !== undefined) names.x = input.individual.trim();
  if (input.individual !== undefined && !names.x) return fail('`individual` is empty');
  if (!input.premises.length) return fail('a world step needs at least one premise');

  const errors: string[] = [];
  const premises: Statement[] = [];
  for (const [i, text] of input.premises.entries()) {
    const s = readStatement(text, `premise ${i + 1}`, errors);
    if (s) premises.push(s);
  }
  const conclusion = readStatement(input.conclusion, 'conclusion', errors);
  if (errors.length || !conclusion) return fail(errors[0] ?? 'cannot read the conclusion');
  const all = [...premises, conclusion];
  for (const s of all) {
    for (const id of groupsInStatement(s)) if (!groups.includes(id)) return fail(`"${statementText(s, { plural: {} })}" uses group ${id}, which the step does not define`);
    if (mentionsX(s) && !names.x) return fail(`"${statementText(s, { plural: {} })}" is about x, but the step has no \`individual\``);
  }
  for (const id of groups) if (!all.some((s) => groupsInStatement(s).includes(id))) return fail(`group ${id} is defined but no statement uses it`);
  const hasX = !!names.x;
  if (hasX && !all.some(mentionsX)) return fail('`individual` is given, but no statement is about it');

  const examples: Record<Region, string> = {};
  for (const [raw, text] of Object.entries(input.examples ?? {})) {
    const r = parseRegion(raw, groups);
    if (!r || !regionsFor(groups).includes(r)) return fail(`examples: "${raw}" is not a case of this table (use ${regionsFor(groups).join(', ')})`);
    if (r in examples) return fail(`examples: case ${r} is listed twice`);
    if (!String(text).trim()) return fail(`examples: the example for ${raw} is empty`);
    examples[r] = String(text).trim();
  }
  const cases: WorldBlock['cases'] = {};
  for (const [raw, text] of Object.entries(input.cases ?? {})) {
    const m = String(text).match(/^\s*(.+?)\s*\/\s*(.+?)\s*$/);
    if (!(groups as string[]).includes(raw) || !m) return fail(`cases: ${raw}: "${text}" should be "words for being in / words for being out" for a group the step has (for example A: peanuts / no peanuts)`);
    cases[raw as GroupId] = [m[1], m[2]];
  }

  const block: WorldBlock = {
    groups,
    names,
    hasX,
    premises: premises.map((statement) => ({ statement, step: 1 })),
    conclusion: { statement: conclusion, step: 1 },
    examples,
    cases,
    verdict: true,
  };
  const cross = worldCrossCheck(block);
  if (cross) return fail(cross);
  const rows = worldRows(block);
  const columns = premises.length;

  const given: number[] = [];
  if (input.given?.length) {
    if (input.mode === 'read') return fail('`given` crosses out cases for the student in a fill table; a read table is already complete');
    for (const raw of input.given) {
      const t = String(raw).trim().toLowerCase();
      const col = /^p\d+$/.test(t) && Number(t.slice(1)) >= 1 && Number(t.slice(1)) <= premises.length ? Number(t.slice(1)) - 1 : -1;
      if (col < 0) return fail(`given: "${raw}" is not a premise (use ${Array.from({ length: columns }, (_, i) => columnName(i)).join(', ')})`);
      if (given.includes(col)) return fail(`given: "${raw}" is listed twice`);
      given.push(col);
    }
    given.sort((a, b) => a - b);
  }
  if (input.mode === 'fill') {
    const taps = rows.length * (columns - given.length);
    if (taps <= 0) return fail('`given` crosses out every premise, so there is nothing left to do; use `mode: read`');
    if (taps > MAX_STUDENT_CELLS) warnings.push(`this fill table leaves ${taps} cells to the student (more than ${MAX_STUDENT_CELLS}); pre-fill premises with \`given: [p1, ...]\` or use \`mode: read\``);
  }

  const counterRows = rows.flatMap((r, i) => (r.kind === 'counter' ? [i] : []));
  const hints: Record<string, string> = {};
  for (const [k, v] of Object.entries(input.hints ?? {})) {
    if (k !== 'cells' && k !== 'row') return fail(`hints: "${k}" is not cells or row`);
    if (k === 'cells' && input.mode === 'read') return fail('hints: a read table has no crossing out to do (use `row`)');
    hints[k] = v.trim();
  }
  return { data: { mode: input.mode, block, groups, names, premises, conclusion, rows, columns, given, counterRows, valid: !counterRows.length, hints }, warnings };
}

// ---------------------------------------------------------------------------------------------
// Words

const upper = (t: string) => t.replace(/^./, (c) => c.toUpperCase());
const an = (word: string) => (/^[aeiou]/i.test(word) ? 'an' : 'a');

/** "a wizard" or, with no singular name, "one of the wizards". */
const oneOf = (names: Names, g: GroupId) => {
  const one = names.singular?.[g];
  return one ? `${an(one)} ${one}` : `one of the ${names.plural[g] ?? g}`;
};

type D = Pick<WorldStepData, 'premises' | 'conclusion' | 'names' | 'block' | 'rows' | 'groups'>;

/** The statement of column `col` (the premises), or the conclusion at `premises.length`. */
export const columnStatement = (d: Pick<WorldStepData, 'premises' | 'conclusion'>, col: number): Statement => (col === d.premises.length ? d.conclusion : d.premises[col]);

/** The statement's words: "All wizards are people who own a hat". */
export const columnText = (d: Pick<WorldStepData, 'premises' | 'conclusion' | 'names'>, col: number): string => upper(statementText(columnStatement(d, col), d.names));

/** The key for a cell: 1 if the premise rules the case out (it breaks the premise), else 0. */
export const cellKey = (d: Pick<WorldStepData, 'rows'>, row: number, col: number): 0 | 1 => (d.rows[row].premises[col] ? 0 : 1);

/** The thing a case is about: x's name, or "the thing". */
const thing = (d: Pick<WorldStepData, 'block' | 'names'>) => (d.block.hasX ? d.names.x! : 'the thing');

/** What a case says about its thing ("the thing is a wizard and not a person who owns a hat"). */
export function rowDescription(d: Pick<WorldStepData, 'groups' | 'names' | 'block'>, row: Pick<WorldRow, 'inside'>): string {
  const inside = d.groups.filter((g) => row.inside.includes(g));
  const outside = d.groups.filter((g) => !row.inside.includes(g));
  const parts = [...inside.map((g) => oneOf(d.names, g)), ...outside.map((g) => `not ${oneOf(d.names, g)}`)];
  const list = parts.length < 3 ? parts.join(' and ') : `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`;
  return `${thing(d)} is ${list}`;
}

/** A case's name for a student: "Case 3: peanuts, banned" (the author's words, else made from the group names). */
export const rowLabel = (d: Pick<WorldStepData, 'groups' | 'block' | 'rows'>, i: number) => `Case ${i + 1}: ${caseWords(d.block, d.rows[i])}`;

/** Why a premise rules a case out (or leaves it open), from the statement's kind. */
export function cellReason(d: D, row: number, col: number): string {
  const s = columnStatement(d, col);
  const r = d.rows[row];
  const t = thing(d);
  const inG = (g: GroupId) => r.inside.includes(g);
  const k = `premise ${col + 1}`;
  const ruled = cellKey(d, row, col) === 1;
  const says = `${upper(k)} says "${columnText(d, col)}"`;
  const close = ruled ? `${says}, and this case breaks it: it rules the case out.` : `${says}, and this case does not break it: it leaves the case open.`;
  switch (s.kind) {
    case 'all':
      if (inG(s.a) && !inG(s.b)) return `${upper(t)} is ${oneOf(d.names, s.a)} and not ${oneOf(d.names, s.b)}. ${close}`;
      if (inG(s.a)) return `${upper(t)} is ${oneOf(d.names, s.a)} and ${oneOf(d.names, s.b)}. ${close}`;
      return `${upper(t)} is not ${oneOf(d.names, s.a)}, so it cannot break a rule about ${d.names.plural[s.a] ?? s.a}. ${close}`;
    case 'no':
      if (inG(s.a) && inG(s.b)) return `${upper(t)} is both ${oneOf(d.names, s.a)} and ${oneOf(d.names, s.b)}. ${close}`;
      return `${upper(t)} is not both ${oneOf(d.names, s.a)} and ${oneOf(d.names, s.b)}. ${close}`;
    case 'isA':
    case 'isNotA':
      return `${upper(t)} ${inG(s.g) ? 'is' : 'is not'} ${oneOf(d.names, s.g)}. ${close}`;
    default:
      return close;
  }
}

// ---------------------------------------------------------------------------------------------
// Grading

export interface WorldCellFeedback {
  right: boolean;
  /** The first case off, premise by premise and case by case: which one, in words. */
  message?: string;
  /** After two wrong checks: the cell to mark in the table. */
  focus?: { row: number; col: number };
}

/** Cells row by row, premise by premise: 0 = the premise leaves the case open, 1 = it rules the case out. */
export const blankCells = (d: Pick<WorldStepData, 'rows' | 'columns'>): number[] => new Array(d.rows.length * d.columns).fill(0);

/** The key as cells, row by row. */
export const keyCells = (d: Pick<WorldStepData, 'rows' | 'columns'>): number[] => d.rows.flatMap((_, r) => Array.from({ length: d.columns }, (_, c) => cellKey(d, r, c)));

/**
 * Is the crossing out right? If not, the first case off, taking the premises in order and, within a premise, the cases in order, is
 * named with its words and the reason from the statement's kind. `direct` (after two wrong checks) also marks the cell.
 */
export function gradeWorldCells(d: WorldStepData, cells: number[], direct = false): WorldCellFeedback {
  const off: { row: number; col: number }[] = [];
  for (let col = 0; col < d.columns; col++) {
    if (d.given.includes(col)) continue;
    d.rows.forEach((_, row) => {
      if ((cells[row * d.columns + col] ? 1 : 0) !== cellKey(d, row, col)) off.push({ row, col });
    });
  }
  if (!off.length) return { right: true };
  const { row, col } = off[0];
  const crossed = !!cells[row * d.columns + col];
  const more = off.length > 1 ? ` (${off.length} cases in all need a change.)` : '';
  const lead = `Case ${row + 1} (${caseWords(d.block, d.rows[row])}): `;
  const action = crossed ? ' Tap it again to take the cross-out off.' : ' Tap it to cross it out.';
  const message = d.hints.cells ?? `${lead}${cellReason(d, row, col)}${cellKey(d, row, col) === 1 || crossed ? action : ''}${more}`;
  return { right: false, message, focus: direct ? { row, col } : undefined };
}

export interface WorldRowFeedback {
  right: boolean;
  message?: string;
}

/** The cases a premise (or none) leaves open, by the key. */
export const openCases = (d: Pick<WorldStepData, 'rows'>): number[] => d.rows.flatMap((r, i) => (r.kind === 'out' ? [] : [i]));

/** Is `pick` (a case index, or the number of rows for "No: it is true in all of them") the right answer? */
export function isRowRight(d: Pick<WorldStepData, 'counterRows' | 'rows'>, pick: number | null): boolean {
  if (pick === null) return false;
  return pick === d.rows.length ? !d.counterRows.length : d.counterRows.includes(pick);
}

/** The question on the cases left. A wrong pick says what is true of the picked case; the answer is named only after two wrong checks. */
export function gradeWorldRow(d: WorldStepData, pick: number | null, direct = false): WorldRowFeedback {
  if (pick === null) return { right: false, message: 'Choose a case, or "No: it is true in all of them".' };
  if (isRowRight(d, pick)) return { right: true };
  if (d.hints.row) return { right: false, message: d.hints.row };
  const lead = d.mode === 'fill' ? 'Your crossing out is right. Now look again. ' : 'Look again at the table. ';
  const rule = 'A counterexample is a case the premises leave open where the conclusion is false.';
  const first = d.counterRows[0];
  if (pick === d.rows.length) {
    return { right: false, message: `${lead}${rule} Go through the cases that are left: is the conclusion true in every one of them?${direct ? ` Hint: look at Case ${first + 1}.` : ''}` };
  }
  const n = pick + 1;
  const r = d.rows[pick];
  if (r.kind === 'out') {
    const bad = r.premises.findIndex((p) => !p);
    return { right: false, message: `${lead}Case ${n} was ruled out by premise ${bad + 1}, so it cannot be a counterexample. ${rule}` };
  }
  if (!d.counterRows.length) {
    return { right: false, message: `${lead}In Case ${n} the premises leave it open, but the conclusion is true there too. ${rule} Is there any such case?${direct ? ' Hint: in this argument, the conclusion is true in every case that is left.' : ''}` };
  }
  return { right: false, message: `${lead}In Case ${n} the conclusion is true. ${rule}${direct ? ` Hint: look at Case ${first + 1}.` : ''}` };
}

/** The sentence that closes the step: what the table shows. */
export const verdictLine = (d: Pick<WorldStepData, 'valid' | 'counterRows'>) =>
  d.valid ? 'The conclusion is true in every case the premises leave open: valid.' : `Case ${d.counterRows[0] + 1} is left open by the premises and the conclusion is false there: invalid.`;
