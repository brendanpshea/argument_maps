import { evaluate, formatFormula, isCompound, negate, parseFormula, sameFormula, type Formula } from './formula';
import { readLetterLine, splitQuoted, type LetterKey } from './html';
import { apply, applicable, clashOn, counterexample, lineOf, nextLine, paths, ruleOf, startTree, verdict, whyNot, type Path, type RuleName, type Tree } from './tree';
import { ESCAPE, treeWeights } from '../storage/score';
import type { TreeState, TreeStepData } from '../model/types';

/**
 * The `task: tree` activity step (course/briefs/truth-trees.md): the student grows a truth tree by tapping. Pure; no UI.
 *
 * The cycle, for each rule application: (1) choose the line to break down (`guided`: the app chooses, stack before branch, and says
 * why; `own`: the student taps any line that can be broken down); (2) choose what it becomes from options drawn as tiny trees; the app
 * writes the result on every open path. Rules follow one another with no question between them. At any time the student may mark a
 * path CLOSED (tap CLOSED on the path, then the two lines that clash); while a path holds an unmarked clash, a rule is not applied
 * (the student is nudged to close it first, and this is not a wrong answer). When nothing is left to break down on any unclosed path
 * (the tree is fully grown): (3) the student marks any paths still closable and, if a path stays open, says "Nothing else closes";
 * (4) the verdict, and (5) for an invalid argument the counterexample: T or F for each letter.
 *
 * A step's state is its history (`TreeState.moves`); `viewTree` replays it on the engine in `./tree` and says what the screen shows and
 * what is asked next, so saving, restoring, the play-test script and the screen all agree. `actTree` is the one place an action is
 * judged: it returns the next state and what to tell the student (a teaching message for every wrong action, tied to the operator's
 * truth table).
 */

// ---------------------------------------------------------------------------------------------
// Building the step

export interface TreeInput {
  terms?: Record<string, string>;
  premises?: string[];
  conclusion?: string;
  lines?: string[];
  mode?: 'guided' | 'own';
  rules?: 'basic' | 'all';
  done?: number;
  ask?: 'verdict' | 'counterexample' | 'none';
  hints?: Record<string, string>;
}

export const BASIC_RULES: RuleName[] = ['NOT_NOT', 'AND', 'OR', 'IF'];
export const ALL_RULES: RuleName[] = ['NOT_NOT', 'AND', 'NOT_OR', 'NOT_IF', 'OR', 'IF', 'NOT_AND'];

/** Every rule a tree from these starting lines can ever use (the rules of the lines, of their results, and so on). */
export function rulesNeeded(start: Formula[]): Set<RuleName> {
  const seen = new Set<string>();
  const found = new Set<RuleName>();
  const queue = [...start];
  while (queue.length) {
    const g = queue.pop()!;
    const key = formatFormula(g);
    if (seen.has(key)) continue;
    seen.add(key);
    const r = ruleOf(g);
    if (r) {
      found.add(r.rule);
      queue.push(...r.results);
    }
  }
  return found;
}

export const MAX_STEP_LINES = 30;

export function buildTreeStep(input: TreeInput): { data?: TreeStepData; error?: string; warnings: string[] } {
  const warnings: string[] = [];
  const fail = (error: string) => ({ error, warnings });
  const argument = input.premises !== undefined || input.conclusion !== undefined;
  if (argument && input.lines !== undefined) return fail('give either `premises` and `conclusion` (an argument) or `lines` (starting lines), not both');
  if (!argument && !input.lines?.length) return fail('a tree step needs `premises` and `conclusion` (an argument) or `lines` (a list of starting lines)');
  const read = (text: string, where: string): { formula?: Formula; words?: string; error?: string } => {
    const { text: t, words } = splitQuoted(String(text));
    const r = parseFormula(t);
    return r.formula ? { formula: r.formula, words } : { error: `${where} "${t}": ${r.error}` };
  };
  const start: Formula[] = [];
  const words: (string | undefined)[] = [];
  let conclusionWords: string | undefined;
  if (argument) {
    if (!input.premises?.length) return fail('a tree step for an argument needs at least one premise');
    if (input.conclusion === undefined) return fail('a tree step for an argument needs a `conclusion`');
    for (const p of input.premises) {
      const r = read(p, 'premises:');
      if (r.error) return fail(r.error);
      start.push(r.formula!);
      words.push(r.words);
    }
    const c = read(input.conclusion, 'conclusion:');
    if (c.error) return fail(c.error);
    start.push(negate(c.formula!));
    words.push('NOT the conclusion');
    conclusionWords = c.words;
  } else {
    for (const l of input.lines!) {
      const r = read(l, 'lines:');
      if (r.error) return fail(r.error);
      start.push(r.formula!);
      words.push(r.words);
    }
  }
  const tree0 = startTree(start);
  const letters = tree0.letters;
  const key: Record<string, LetterKey> = {};
  for (const [k, raw] of Object.entries(input.terms ?? {})) {
    const r = readLetterLine(`${k}: ${raw}`);
    if (!r) return fail(`terms: "${k}" is not a single capital letter`);
    if (!r.key.text) return fail(`terms: letter ${k} has no words`);
    if (!letters.includes(k)) return fail(`terms: ${k} is not used in the tree (its letters are ${letters.join(', ')})`);
    key[k] = r.key;
  }
  if (Object.keys(key).length && letters.some((l) => !key[l])) return fail(`terms: give every letter a key (${letters.filter((l) => !key[l]).join(', ')} missing), or none at all`);
  const mode = input.mode ?? 'guided';
  const rules = input.rules ?? 'all';
  if (rules === 'basic') {
    const extra = [...rulesNeeded(start)].filter((r) => !BASIC_RULES.includes(r));
    if (extra.length) return fail(`\`rules: basic\` shows only the four rules of lecture 5A (NOT NOT, AND, OR, IF), but this tree needs ${extra.join(', ')}; use \`rules: all\``);
  }
  // The finished tree, in the engine's own order, gives the key and the size.
  const total = (() => {
    let t = tree0;
    let n = 0;
    for (let k = nextLine(t); k !== null; k = nextLine(t)) {
      t = (apply(t, k) as { tree: Tree }).tree;
      n++;
    }
    return { tree: t, steps: n };
  })();
  if (total.tree.lines.length > MAX_STEP_LINES) return fail(`the finished tree has ${total.tree.lines.length} lines; more than ${MAX_STEP_LINES} is too much for a phone`);
  const done = input.done ?? 0;
  if (!Number.isInteger(done) || done < 0) return fail('`done` is a number of rule applications already made (0 or more)');
  if (done > total.steps) return fail(`\`done: ${done}\` but the tree needs only ${total.steps} rule applications`);
  const v = verdict(total.tree)!;
  const ask = input.ask ?? (argument ? 'counterexample' : 'verdict');
  if (!['verdict', 'counterexample', 'none'].includes(ask)) return fail('`ask` is verdict, counterexample or none');
  const hints: Record<string, string> = {};
  for (const [k, val] of Object.entries(input.hints ?? {})) {
    if (!['result', 'close', 'verdict', 'counterexample'].includes(k)) return fail(`hints: "${k}" is not result, close, verdict or counterexample`);
    hints[k] = val.trim();
  }
  if (done >= total.steps && ask === 'none') warnings.push('the tree is finished when the step opens and nothing is asked: the step has nothing to do');
  return { data: { mode, rules, ask, argument, start, words, conclusionWords, key, letters, done, valid: v.valid, hints }, warnings };
}

// ---------------------------------------------------------------------------------------------
// The parts

export const treeParts = (d: Pick<TreeStepData, 'ask' | 'valid'>) => {
  const verdictPart = d.ask === 'none' ? -1 : 2;
  const cx = d.ask === 'counterexample' && !d.valid ? 3 : -1;
  return { rules: 0, closing: 1, verdict: verdictPart, cx, count: treeWeights(d.ask, d.valid).length };
};

export const emptyTreeState = (d: TreeStepData): TreeState => {
  const n = treeParts(d).count;
  return { kind: 'tree', moves: [], pick: 0, verdict: null, cx: d.letters.map(() => 0), right: new Array(n).fill(false), misses: new Array(n).fill(0) };
};

// ---------------------------------------------------------------------------------------------
// The view: the history replayed

export type TreePhase = 'line' | 'result' | 'close' | 'verdict' | 'cx' | 'done';

export interface TreeView {
  tree: Tree;
  /** The leaves of the paths marked CLOSED. */
  marks: Set<number>;
  /** The moves that were valid, in order. */
  moves: number[];
  /** Paths (leaves) that hold a statement and its NOT but are not yet marked CLOSED. */
  closable: number[];
  /** Nothing is left to break down on any unclosed path: the tree is fully grown. */
  grown: boolean;
  phase: TreePhase;
  /** The line being broken down: the app's choice (guided) or the student's (own); null while the student has not chosen. */
  target: number | null;
  /** The lines written by the last rule application. */
  added: number[];
  /** The tree is fully grown, no path is left to mark, and (if a path is open) the student has said "Nothing else closes". */
  finished: boolean;
}

export const baseTree = (d: TreeStepData): Tree => {
  let t = startTree(d.start);
  for (let i = 0; i < d.done; i++) {
    const n = nextLine(t);
    if (n === null) break;
    t = (apply(t, n) as { tree: Tree }).tree;
  }
  return t;
};

const closedLeaves = (tree: Tree) => paths(tree).filter((p) => p.status === 'closed').map((p) => p.leaf);

export function viewTree(d: TreeStepData, state: Pick<TreeState, 'moves' | 'pick' | 'verdict' | 'right'>): TreeView {
  let tree = baseTree(d);
  const marks = new Set<number>(d.done > 0 ? closedLeaves(tree) : []);
  const moves: number[] = [];
  let added: number[] = [];
  const unmarked = () => closedLeaves(tree).filter((l) => !marks.has(l));
  const hasOpen = () => paths(tree).some((p) => p.status === 'open');
  // A tree that opens already grown (`done`) has had its closing done for the student: nothing is asked about it.
  let said = d.done > 0 && applicable(tree).length === 0;
  for (const m of state.moves) {
    if (!Number.isInteger(m)) continue;
    if (m > 0) {
      if (unmarked().length) continue;
      const r = apply(tree, m);
      if ('error' in r) continue;
      tree = r.tree;
      added = r.step.added;
      moves.push(m);
    } else if (m < 0) {
      const leaf = -m;
      if (!closedLeaves(tree).includes(leaf) || marks.has(leaf)) continue;
      marks.add(leaf);
      moves.push(m);
    } else {
      // "Nothing else closes": only when the tree is fully grown, no path is left to mark and a path stays open.
      if (applicable(tree).length || unmarked().length || !hasOpen() || said) continue;
      said = true;
      moves.push(0);
    }
  }
  const closable = unmarked();
  const grown = applicable(tree).length === 0;
  const finished = grown && !closable.length && (!hasOpen() || said);
  const guided = d.mode === 'guided';
  const target = grown ? null : guided ? nextLine(tree) : state.pick > 0 && applicable(tree).includes(state.pick) ? state.pick : null;
  const P = treeParts(d);
  let phase: TreePhase;
  if (!finished) phase = grown ? 'close' : target ? 'result' : 'line';
  else if (P.verdict < 0) phase = 'done';
  else if (!state.verdict) phase = 'verdict';
  else if (P.cx >= 0 && !state.right[P.cx]) phase = 'cx';
  else phase = 'done';
  return { tree, marks, moves, closable, grown, phase, target: phase === 'result' ? target : null, added, finished };
}

/** "x" ends a path: its status for the screen: closed and marked, closed but not yet marked, open, or still being worked on. */
export function pathState(view: TreeView, p: Path): 'marked' | 'closable' | 'open' | 'active' {
  if (p.status === 'closed') return view.marks.has(p.leaf) ? 'marked' : 'closable';
  return p.status === 'open' ? 'open' : 'active';
}

// ---------------------------------------------------------------------------------------------
// State

/** Is this counterexample right: every starting line true? (A letter the open path leaves free may be either.) */
export const cxFailing = (d: TreeStepData, cx: number[]): number => {
  const a = Object.fromEntries(d.letters.map((l, i) => [l, cx[i] === 1]));
  return d.start.findIndex((g) => !evaluate(g, a));
};
const cxComplete = (d: TreeStepData, cx: number[]) => cx.length === d.letters.length && cx.every((c) => c === 1 || c === 2);

/** Saved state fitted to the step: the history is replayed (moves that no longer fit are dropped) and the parts follow from it. */
export function normalizeTree(d: TreeStepData, state?: unknown): TreeState {
  const out = emptyTreeState(d);
  const s = state as Partial<TreeState> | null | undefined;
  if (!s || s.kind !== 'tree') return out;
  const P = treeParts(d);
  const saved = { moves: Array.isArray(s.moves) ? s.moves.filter(Number.isInteger) : [], pick: Number.isInteger(s.pick) ? (s.pick as number) : 0, verdict: null, right: [] as boolean[] };
  const view = viewTree(d, saved);
  out.moves = view.moves;
  if (d.mode === 'own' && view.phase === 'result' && saved.pick > 0 && applicable(view.tree).includes(saved.pick)) out.pick = saved.pick;
  if (view.finished) out.right[0] = out.right[1] = true;
  const m = (i: number) => (Number.isInteger(s.misses?.[i]) && (s.misses![i] as number) >= 0 ? (s.misses![i] as number) : 0);
  out.misses = out.misses.map((_, i) => m(i));
  if (view.finished && P.verdict >= 0 && (s.verdict === 'valid' || s.verdict === 'invalid') && (s.verdict === 'valid') === d.valid) {
    out.verdict = s.verdict;
    out.right[P.verdict] = true;
  }
  if (Array.isArray(s.cx) && s.cx.length === d.letters.length) out.cx = s.cx.map((c) => (c === 1 || c === 2 ? c : 0));
  if (P.cx >= 0 && out.right[P.verdict] && s.right?.[P.cx] && cxComplete(d, out.cx) && cxFailing(d, out.cx) < 0) out.right[P.cx] = true;
  return out;
}

export const isTreeEmpty = (s: TreeState | null | undefined) => !s || (!s.moves.length && !s.pick && s.verdict === null && s.cx.every((c) => c === 0) && s.right.every((r) => !r) && s.misses.every((m) => m === 0));
export const treePassed = (s: TreeState) => s.right.length > 0 && s.right.every(Boolean);
export const treeFraction = (d: TreeStepData, s: TreeState): number => {
  const w = treeWeights(d.ask, d.valid);
  return w.reduce((n, x, i) => n + (s.right[i] ? x : 0), 0) / w.reduce((a, b) => a + b, 0);
};

// ---------------------------------------------------------------------------------------------
// Words

const fmt = formatFormula;
/** A piece of a line as part of a sentence. */
const piece = (g: Formula) => (isCompound(g) ? `(${fmt(g)})` : fmt(g));
const T = (v: boolean | 'either') => (v === 'either' ? 'either T or F' : v ? 'T' : 'F');

/** The two pieces a rule works on: for NOT (A AND B) these are A and B. */
function pieces(f: Formula): [Formula, Formula | null] {
  const g = f.kind === 'not' ? f.a : f;
  if (g.kind === 'not') return [g.a, null];
  if (g.kind === 'letter') return [g, null];
  return [g.a, g.b];
}

/** Why a rule does what it does, read off the operator's table: the sentence for a right answer, and the base of the one for a wrong answer. */
export function ruleReason(f: Formula): string {
  const r = ruleOf(f);
  if (!r) return '';
  const [a, b] = pieces(f);
  const A = piece(a);
  const B = b ? piece(b) : '';
  const L = fmt(f);
  const core = f.kind === 'not' ? fmt(f.a) : L;
  switch (r.rule) {
    case 'NOT_NOT':
      return `Two NOTs cancel: ${L} is true exactly when ${A} is true.`;
    case 'AND':
      return `${L} is true in only one row of its table: when both parts are T. So ${A} and ${B} must both hold on the same path: one goes under the other.`;
    case 'OR':
      return `${L} is false in only one row (both parts F), so it is true when ${A} is T, or when ${B} is T. More than one way, so the path splits: ${A} on one path, ${B} on the other.`;
    case 'IF':
      return `${L} is false only when ${A} is T and ${B} is F. So it is true when ${A} is F (NOT ${A}) or when ${B} is T. Two ways, so the path splits.`;
    case 'NOT_AND':
      return `${core} is true only when both parts are T, so ${L} is true in the other three rows: when ${A} is F, or when ${B} is F. Two ways, so the path splits.`;
    case 'NOT_OR':
      return `${core} is false in only one row (both parts F), so ${L} is true only there: NOT ${A} and NOT ${B} must both hold, one under the other.`;
    case 'NOT_IF':
      return `${core} is false in only one row (${A} T and ${B} F), so ${L} is true only there: ${A} and NOT ${B} must both hold, one under the other.`;
  }
}

/** The truth-table fact behind a rule, without what follows from it (for a wrong answer: the student works out the rest). */
export function ruleFact(f: Formula): string {
  const r = ruleOf(f);
  if (!r) return '';
  const [a, b] = pieces(f);
  const core = f.kind === 'not' ? fmt(f.a) : fmt(f);
  switch (r.rule) {
    case 'NOT_NOT':
      return 'NOT flips T and F, and flipping twice gets you back where you started.';
    case 'AND':
      return `${core} is true in only one row of its table: when both parts are T.`;
    case 'OR':
      return `${core} is false in only one row (both parts F) and true in the other three.`;
    case 'IF':
      return `${core} is false only when ${piece(a)} is T and ${piece(b!)} is F.`;
    case 'NOT_AND':
      return `NOT is true exactly where what it covers is false, and ${core} is true in only one row: when both parts are T.`;
    case 'NOT_OR':
      return `NOT is true exactly where what it covers is false, and ${core} is false in only one row: when both parts are F.`;
    case 'NOT_IF':
      return `NOT is true exactly where what it covers is false, and ${core} is false in only one row: when ${piece(a)} is T and ${piece(b!)} is F.`;
  }
}

/** The short name of a rule, for the rule card and messages. */
export const RULE_NAMES: Record<RuleName, string> = {
  NOT_NOT: 'NOT NOT',
  AND: 'AND',
  OR: 'OR',
  IF: 'IF…THEN',
  NOT_AND: 'NOT (… AND …)',
  NOT_OR: 'NOT (… OR …)',
  NOT_IF: 'NOT (IF…THEN)',
};

// ---------------------------------------------------------------------------------------------
// The options for "what does this line become?"

export interface ResultOption {
  shape: 'stack' | 'branch';
  /** Stack: the lines, top to bottom. Branch: the two alternatives, left then right. */
  lines: Formula[];
  /** What to say when the student picks it and it is wrong (empty for the right one). */
  why: string;
}

const stackLead = 'That puts the pieces one under the other, which says they are true together.';
const branchLead = 'That splits the path, which says one way or the other.';
const notLead = 'The shape is right, but a NOT is missing, extra or in the wrong place.';
const onePiece = 'That keeps only one of the two pieces.';

const hashOf = (s: string) => [...s].reduce((h, ch) => (Math.imul(h, 31) + ch.charCodeAt(0)) >>> 0, 7);

/**
 * What is wrong with a chosen option, said exactly: compared with the right result piece by piece. Parts may themselves hold NOTs, so
 * "a NOT is missing" is said about a named piece, never about "both NOTs".
 */
export function diagnoseOption(f: Formula, right: ResultOption, shape: 'stack' | 'branch', lines: Formula[]): string {
  // The pieces of the un-negated rule: NOT (A AND B) picked as if it were A AND B.
  const inner = f.kind === 'not' && f.a.kind !== 'not' && f.a.kind !== 'letter' ? ruleOf(f.a) : null;
  const core = f.kind === 'not' ? f.a : f;
  if (inner && inner.shape === shape && inner.results.length === lines.length && inner.results.every((g, i) => sameFormula(g, lines[i]))) {
    return `Those pieces, ${lines.map(fmt).join(' and ')}, belong to the rule for ${piece(core)} itself, not for NOT ${piece(core)}.`;
  }
  const notes: string[] = [];
  if (shape !== right.shape) notes.push(shape === 'stack' ? stackLead : branchLead);
  if (lines.length !== right.lines.length) notes.push(onePiece);
  else
    lines.forEach((c, i) => {
      const r = right.lines[i];
      if (sameFormula(c, r)) return;
      if (r.kind === 'not' && sameFormula(r.a, c)) notes.push(`The piece ${fmt(c)} needs a NOT in front.`);
      else if (c.kind === 'not' && sameFormula(c.a, r)) notes.push(`The piece ${fmt(c)} has an extra NOT.`);
      else notes.push(`The piece ${fmt(c)} is not what the rule gives for that place.`);
    });
  return notes.join(' ') || 'That is not the result of this rule.';
}

/** The right result and its look-alikes for line n, in a fixed order that does not always put the right one first. */
export function resultOptions(tree: Tree, n: number): { options: ResultOption[]; correct: number } {
  const f = lineOf(tree, n).formula;
  const rule = ruleOf(f)!;
  const [a, b] = pieces(f);
  const na = negate(a);
  const nb = b ? negate(b) : null;
  const fact = ruleFact(f);
  const right: ResultOption = { shape: rule.shape, lines: rule.results, why: '' };
  const L = fmt(f);
  const ask = `So what are the ways for ${L} to be true? Is there only one way (stack), or more than one (branch)?`;
  const wrong = (shape: 'stack' | 'branch', lines: Formula[], lead: string): ResultOption => ({
    shape,
    lines,
    why: `${rule.rule === 'NOT_NOT' ? lead : diagnoseOption(f, right, shape, lines)} ${fact} ${ask}`,
  });
  let d: ResultOption[] = [];
  switch (rule.rule) {
    case 'NOT_NOT':
      d = [wrong('stack', [na], 'That takes off only one NOT.'), wrong('branch', [a, na], 'That splits the path into "it" or "NOT it": nothing in NOT NOT says that.'), wrong('stack', [f], 'That is the same line again: nothing was broken down.')];
      break;
    case 'AND':
      d = [wrong('branch', [a, b!], branchLead), wrong('stack', [na, nb!], notLead), wrong('stack', [a], onePiece), wrong('branch', [na, nb!], 'That is a different statement.')];
      break;
    case 'OR':
      d = [wrong('stack', [a, b!], stackLead), wrong('branch', [na, nb!], notLead), wrong('branch', [na, b!], notLead), wrong('stack', [na, nb!], 'That is a different statement.')];
      break;
    case 'IF':
      d = [
        { shape: 'branch', lines: [a, b!], why: `${fact} So what are the two ways for it to be true? Check the left-hand path: it has ${piece(a)} on it. Could ${L} be true with ${piece(a)} T and ${piece(b!)} F?` },
        wrong('stack', [na, b!], stackLead),
        wrong('branch', [na, nb!], notLead),
        wrong('stack', [a, nb!], 'That is the way IF…THEN is false, not the ways it is true.'),
      ];
      break;
    case 'NOT_AND':
      d = [wrong('stack', [na, nb!], stackLead), wrong('branch', [a, b!], 'That drops both NOTs: it is the ways the AND is true, not the ways it is false.'), wrong('branch', [na, b!], notLead), wrong('stack', [a, b!], 'That says the AND itself is true.')];
      break;
    case 'NOT_OR':
      d = [wrong('branch', [na, nb!], branchLead), wrong('stack', [a, b!], 'That drops both NOTs: it is the way the OR is true, not the way it is false.'), wrong('stack', [na, b!], notLead), wrong('branch', [a, b!], 'That says the OR itself is true.')];
      break;
    case 'NOT_IF':
      d = [wrong('branch', [a, nb!], branchLead), wrong('stack', [na, b!], 'That is a different statement: NOT (IF…THEN) is true when the IF…THEN is false, and that is when the antecedent is T and the consequent F.'), wrong('stack', [a, b!], notLead), wrong('branch', [na, b!], 'That is the way IF…THEN is true, not the way it is false.')];
      break;
  }
  // Three or four options: the right one and up to three look-alikes, none the same as another.
  const seen = new Set([`${right.shape}:${right.lines.map(fmt).join('|')}`]);
  const picks = d.filter((o) => {
    const k = `${o.shape}:${o.lines.map(fmt).join('|')}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  }).slice(0, 3);
  const all = [right, ...picks];
  const turn = hashOf(L) % all.length;
  const options = all.map((_, i) => all[(i + all.length - turn) % all.length]);
  return { options, correct: options.indexOf(right) };
}

/** What a tiny tree says, in words, for a screen reader and the play-test script: "one under the other: P, then NOT Q" or "splits into: NOT P, or Q". */
export const tinyWords = (shape: 'stack' | 'branch', lines: Formula[]): string =>
  shape === 'stack' ? `one under the other: ${lines.map(formatFormula).join(', then ')}` : `splits into: ${lines.map(formatFormula).join(', or ')}`;

// ---------------------------------------------------------------------------------------------
// Guided choice

/** Why the app chose line n (guided mode): stack before branch. */
export function whyChosen(tree: Tree, n: number): string {
  const f = lineOf(tree, n).formula;
  const r = ruleOf(f)!;
  const ok = applicable(tree);
  const branchLeft = ok.some((k) => ruleOf(lineOf(tree, k).formula)!.shape === 'branch');
  if (r.shape === 'stack') {
    return branchLeft
      ? `I chose line ${n}: stack before you branch. A stacking rule never splits the tree, so doing it first keeps the tree small.`
      : ok.length > 1
        ? `I chose line ${n}: top to bottom, the highest line left. Its rule only stacks, so it cannot split the tree.`
        : `I chose line ${n}, the only line left to break down. Its rule only stacks, so it cannot split the tree.`;
  }
  return ok.length > 1 ? `I chose line ${n}, the highest line left that splits the path (top to bottom).` : `I chose line ${n}, the only line left to break down.`;
}

// ---------------------------------------------------------------------------------------------
// Actions

export type TreeAction =
  | { t: 'break'; n: number }
  | { t: 'unpick' }
  | { t: 'result'; option: number }
  | { t: 'close'; leaf: number; a?: number; b?: number }
  | { t: 'nothing' }
  | { t: 'verdict'; valid: boolean }
  | { t: 'cx'; letter: string; value: 'T' | 'F' | null }
  | { t: 'cxcheck' };

export interface TreeFeedback {
  /** `right`: the action was right (the message explains why); `wrong`: it was not (the message teaches); `info`: nothing was judged. */
  kind: 'right' | 'wrong' | 'info';
  message: string;
  /** A line number to look at (after more than one wrong try). */
  focus?: number;
}

const info = (message: string): TreeFeedback => ({ kind: 'info', message });

/** The lines a student may tap to break down in `own` mode, and what to say to a tap on any other line. */
function tapLine(tree: Tree, n: number): string | null {
  const reason = whyNot(tree, n);
  if (!reason) return null;
  if (!tree.lines[n - 1]) return reason;
  const f = lineOf(tree, n);
  if (!ruleOf(f.formula)) return `Line ${n}, ${fmt(f.formula)}, has nothing to break down here: a letter, or NOT a letter, is as simple as a line gets.`;
  return `Line ${n}: ${reason}.`;
}

/** Said when a line is to be broken down while a path holds an unmarked clash (not a wrong answer: nothing is counted). */
export const CLOSE_FIRST = 'A path can be closed already. Find the statement and its NOT, and mark that path CLOSED first.';
/** Said when "Nothing else closes" is pressed while a line can still be broken down (not a wrong answer). */
export const NOT_YET = 'Not needed yet. A line can still be broken down.';

const pathLeafText = (n: number) => `the path ending at line ${n}`;

/** Judges one action. */
export function actTree(d: TreeStepData, saved: TreeState, action: TreeAction): { state: TreeState; feedback: TreeFeedback } {
  const state = normalizeTree(d, saved);
  const next = structuredClone(state);
  const view = viewTree(d, state);
  const P = treeParts(d);
  const hinted = (i: number) => next.misses[i] >= ESCAPE.hintAfter;
  const done = (feedback: TreeFeedback) => ({ state: normalizeTree(d, next), feedback });
  const keep = (feedback: TreeFeedback) => ({ state, feedback });
  switch (action.t) {
    case 'break': {
      if (d.mode === 'guided') return keep(info('In this step the app chooses the line to break down; you choose what it becomes.'));
      if (view.phase === 'close') return keep(info('Nothing is left to break down. Mark the paths that close, then answer the question below the tree.'));
      if (view.phase !== 'line' && view.phase !== 'result') return keep(info(view.phase === 'done' ? 'The tree is finished.' : 'The tree is finished: answer the question below it.'));
      if (view.closable.length) return keep(info(CLOSE_FIRST));
      const problem = tapLine(view.tree, action.n);
      if (problem) return keep(info(problem));
      next.pick = action.n;
      return done(info(`Line ${action.n}: ${fmt(lineOf(view.tree, action.n).formula)}. What does it become?`));
    }
    case 'unpick':
      next.pick = 0;
      return done(info('Choose a line to break down.'));
    case 'result': {
      if (view.phase !== 'result' || !view.target) return keep(info(view.phase === 'line' ? 'Choose the line to break down first.' : 'There is no line to break down right now.'));
      if (view.closable.length) return keep(info(CLOSE_FIRST));
      const { options, correct } = resultOptions(view.tree, view.target);
      const opt = options[action.option];
      if (!opt) return keep(info(`There are ${options.length} options: choose one of them.`));
      if (action.option === correct) {
        const applied = apply(view.tree, view.target) as { tree: Tree; step: { added: number[]; closed: unknown[] } };
        next.moves.push(view.target);
        next.pick = 0;
        const f = lineOf(view.tree, view.target).formula;
        const where = applied.step.added.length ? `Written on every open path below line ${view.target}, which now has a check mark.` : '';
        return done({ kind: 'right', message: `Right. ${ruleReason(f)} ${where}`.trim() });
      }
      next.misses[P.rules] += 1;
      const base = d.hints.result ?? opt.why;
      const shape = options[correct].shape;
      const extra = hinted(P.rules) && !d.hints.result ? ` Hint: the right result ${shape === 'stack' ? 'stacks (one under the other)' : 'branches (side by side)'}.` : '';
      return done({ kind: 'wrong', message: `${base}${extra}`, focus: hinted(P.rules) ? view.target : undefined });
    }
    case 'close': {
      if (view.phase !== 'line' && view.phase !== 'result' && view.phase !== 'close') return keep(info('The tree is finished: answer the question below it.'));
      const p = paths(view.tree).find((x) => x.leaf === action.leaf);
      if (!p) return keep(info('Choose a path to close.'));
      if (view.marks.has(p.leaf)) return keep(info(`The path ending at line ${p.leaf} is closed already.`));
      if (p.status !== 'closed') {
        next.misses[P.closing] += 1;
        const open = p.status === 'active' ? ' Something on it can still be broken down.' : '';
        const base = d.hints.close ?? `Nothing on ${pathLeafText(p.leaf)} contradicts anything else. A path closes only when it holds a statement and the same statement with NOT in front, like P and NOT P.${open}`;
        return done({ kind: 'wrong', message: base });
      }
      if (action.a === undefined || action.b === undefined) return keep(info('Tap the two lines on this path that contradict each other.'));
      const onPath = (x: number) => p.lines.includes(x);
      const clash = onPath(action.a) && onPath(action.b) && action.a !== action.b ? clashOn(view.tree, [action.a, action.b]) : null;
      if (!clash) {
        next.misses[P.closing] += 1;
        const a = action.a;
        const b = action.b;
        const pick = a === b ? `Line ${a} cannot contradict itself.` : onPath(a) && onPath(b) ? `Lines ${a} (${fmt(lineOf(view.tree, a).formula)}) and ${b} (${fmt(lineOf(view.tree, b).formula)}) do not contradict each other.` : 'Those lines are not both on this path.';
        const direct = hinted(P.closing) ? ` Hint: look at lines ${p.clash![0]} and ${p.clash![1]}.` : '';
        return done({ kind: 'wrong', message: `${d.hints.close ?? `${pick} Two lines contradict when one is the other with NOT in front (a statement and its NOT).`}${direct}` });
      }
      next.moves.push(-p.leaf);
      return done({ kind: 'right', message: `Right: lines ${clash[0]} (${fmt(lineOf(view.tree, clash[0]).formula)}) and ${clash[1]} (${fmt(lineOf(view.tree, clash[1]).formula)}) contradict each other, so this path is CLOSED: it cannot be the way things are.` });
    }
    case 'nothing': {
      if (view.phase === 'line' || view.phase === 'result') return keep(info(NOT_YET));
      if (view.phase !== 'close') return keep(info('Nothing else needs closing.'));
      if (view.closable.length) {
        next.misses[P.closing] += 1;
        const leaf = view.closable[0];
        const direct = hinted(P.closing) ? ` Hint: look at ${pathLeafText(leaf)}.` : '';
        return done({ kind: 'wrong', message: `${d.hints.close ?? `Something does close. A path closes when it holds a statement and the same statement with NOT in front. Look along each path for a pair like that.`}${direct}` });
      }
      next.moves.push(0);
      return done({ kind: 'right', message: 'Right: no other path holds a statement and its NOT, and nothing is left to break down.' });
    }
    case 'verdict': {
      if (view.phase !== 'verdict') return keep(info(view.finished ? 'The verdict is answered.' : 'Finish the tree first: there is still something to break down or to close.'));
      if (action.valid === d.valid) {
        next.verdict = d.valid ? 'valid' : 'invalid';
        next.right[P.verdict] = true;
        return done({ kind: 'right', message: verdictLine(d, view.tree) });
      }
      next.misses[P.verdict] += 1;
      return done({ kind: 'wrong', message: d.hints.verdict ?? verdictWrong(d, view.tree) });
    }
    case 'cx': {
      if (view.phase !== 'cx') return keep(info('The counterexample comes after the verdict.'));
      const i = d.letters.indexOf(action.letter);
      if (i < 0) return keep(info(`There is no letter ${action.letter} in this tree.`));
      next.cx[i] = action.value === 'T' ? 1 : action.value === 'F' ? 2 : 0;
      return done(info(''));
    }
    case 'cxcheck': {
      if (view.phase !== 'cx') return keep(info('The counterexample comes after the verdict.'));
      if (!cxComplete(d, state.cx)) return keep(info('Choose T or F for every letter first.'));
      const bad = cxFailing(d, state.cx);
      if (bad < 0) {
        next.right[P.cx] = true;
        return done({ kind: 'right', message: cxRight(d) });
      }
      next.misses[P.cx] += 1;
      return done({ kind: 'wrong', message: d.hints.counterexample ?? cxWrong(d, view.tree, state.cx, bad, hinted(P.cx)) });
    }
  }
}

// ---------------------------------------------------------------------------------------------
// Verdict and counterexample words

const open0 = (tree: Tree) => paths(tree).find((p) => p.status === 'open');

/** What the tree says, in a sentence (after a right verdict). */
export function verdictLine(d: Pick<TreeStepData, 'argument' | 'valid'>, tree: Tree): string {
  if (d.valid) {
    return d.argument
      ? 'Every path is CLOSED, so there is no way to make the premises true and the conclusion false: the argument is valid.'
      : 'Every path is CLOSED, so these lines cannot all be true together.';
  }
  const p = open0(tree);
  return d.argument
    ? `The path ending at line ${p?.leaf} is OPEN: nothing on it contradicts anything and nothing is left to break down. It is a way for the premises to be true and the conclusion false, so the argument is invalid.`
    : `The path ending at line ${p?.leaf} is OPEN: it is a way for all these lines to be true together.`;
}

function verdictWrong(d: TreeStepData, tree: Tree): string {
  if (d.valid) {
    return d.argument
      ? 'Look at every path: each one is CLOSED. A CLOSED path holds a statement and its NOT, so it cannot be the way things are. If no path is left open, there is no way to have true premises and a false conclusion. What does that make the argument?'
      : 'Look at every path: each one is CLOSED. A CLOSED path cannot be the way things are. What does that say about the starting lines?';
  }
  const p = open0(tree);
  return d.argument
    ? `Not every path is CLOSED: ${pathLeafText(p?.leaf ?? 0)} is OPEN. Nothing on it contradicts anything, and nothing is left to break down. A path like that is a way for the premises to be true and the conclusion false. What does that make the argument?`
    : `Not every path is CLOSED: ${pathLeafText(p?.leaf ?? 0)} is OPEN. It is a way for all the lines to be true together.`;
}

const assignText = (d: TreeStepData, cx: number[]) => d.letters.map((l, i) => `${l} is ${cx[i] === 1 ? 'T' : 'F'}`).join(', ');

/** The words of a counterexample from the key: "there is no leak; all our water bills go up". */
export function cxWords(d: Pick<TreeStepData, 'letters' | 'key'>, cx: (boolean | 'either')[]): string | null {
  if (!d.letters.every((l) => d.key[l])) return null;
  return d.letters
    .map((l, i) => (cx[i] === 'either' ? `${d.key[l].text} (or not: it makes no difference)` : cx[i] ? d.key[l].text : d.key[l].denial ?? `it is not the case that ${d.key[l].text}`))
    .join('; ');
}

function cxRight(d: TreeStepData): string {
  return d.argument
    ? 'Right: that makes every premise true and the conclusion false. That is a counterexample: it shows the argument can fail.'
    : 'Right: that makes every starting line true at once.';
}

function cxWrong(d: TreeStepData, tree: Tree, cx: number[], bad: number, direct: boolean): string {
  const a = assignText(d, cx);
  const isConclusion = d.argument && bad === d.start.length - 1;
  const line = fmt(d.start[bad]);
  const lead = isConclusion
    ? `With ${a}, the conclusion comes out true (so NOT the conclusion, ${line}, is F).`
    : `With ${a}, ${d.argument ? `premise ${bad + 1}` : `line ${bad + 1}`}, ${line}, comes out F.`;
  const rule = d.argument ? 'A counterexample makes every premise T and the conclusion F.' : 'Every starting line has to be T at once.';
  const p = open0(tree);
  const look = 'Look at the OPEN path: a letter that stands alone on it is T, and a letter with NOT in front is F.';
  let hint = '';
  if (direct && p) {
    const c = counterexample(tree, p);
    hint = ` Hint: on the path ending at line ${p.leaf}, ${d.letters.map((l) => `${l} is ${T(c[l])}`).join(', ')}.`;
  }
  return `${lead} ${rule} ${look}${hint}`;
}

// ---------------------------------------------------------------------------------------------
// The model answer (also used by the play-test self-test)

/** The actions that finish the step in the engine's own order, as a student would give them. */
export function modelActions(d: TreeStepData): TreeAction[] {
  let state = emptyTreeState(d);
  const out: TreeAction[] = [];
  const push = (a: TreeAction) => {
    out.push(a);
    state = actTree(d, state, a).state;
  };
  for (let guard = 0; guard < 400; guard++) {
    const view = viewTree(d, state);
    if (view.phase === 'done') break;
    if (view.closable.length && view.phase !== 'verdict' && view.phase !== 'cx') {
      // Close a path as soon as it can be closed, so that no tree grows under it.
      const p = paths(view.tree).find((x) => x.leaf === view.closable[0])!;
      push({ t: 'close', leaf: p.leaf, a: p.clash![0], b: p.clash![1] });
    } else if (view.phase === 'line') push({ t: 'break', n: nextLine(view.tree)! });
    else if (view.phase === 'result') push({ t: 'result', option: resultOptions(view.tree, view.target!).correct });
    else if (view.phase === 'close') push({ t: 'nothing' });
    else if (view.phase === 'verdict') push({ t: 'verdict', valid: d.valid });
    else if (view.phase === 'cx') {
      const p = open0(view.tree)!;
      const c = counterexample(view.tree, p);
      d.letters.forEach((l) => push({ t: 'cx', letter: l, value: c[l] === false ? 'F' : 'T' }));
      push({ t: 'cxcheck' });
    }
  }
  return out;
}

/** The finished tree with the key's answers filled in (what "Show model answer" shows). */
export function finishedView(d: TreeStepData): TreeView {
  let state = emptyTreeState(d);
  for (const a of modelActions(d)) state = actTree(d, state, a).state;
  return viewTree(d, state);
}

// ---------------------------------------------------------------------------------------------
// The tree as text, for the play-test script and as a screen reader's outline

export function treeText(tree: Tree, marks: Set<number>, notes: Map<number, string> = new Map()): string[] {
  const out: string[] = [];
  const ps = paths(tree);
  const walk = (n: number, depth: number) => {
    const l = lineOf(tree, n);
    const pad = '  '.repeat(depth);
    const bits = [`${n}. ${fmt(l.formula)}`];
    if (l.checked) bits.push('(checked)');
    if (l.from) bits.push(`(from ${l.from})`);
    if (notes.get(n)) bits.push(notes.get(n)!);
    out.push(pad + bits.join(' '));
    if (!l.children.length) {
      const p = ps.find((x) => x.leaf === n)!;
      const end = p.status === 'closed' ? (marks.has(n) ? `CLOSED (lines ${p.clash![0]} and ${p.clash![1]} contradict)` : 'a clash is on this path: not yet marked CLOSED') : p.status === 'open' ? 'OPEN' : 'path still has lines to break down';
      out.push(`${pad}  [path ending at line ${n}: ${end}]`);
    } else if (l.children.length === 1) walk(l.children[0], depth);
    else {
      out.push(`${pad}  splits into:`);
      l.children.forEach((c, i) => {
        out.push(`${pad}  branch ${i === 0 ? 'left' : 'right'}:`);
        walk(c, depth + 2);
      });
    }
  };
  walk(1, 0);
  return out;
}
