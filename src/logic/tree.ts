/**
 * The truth-tree engine (course/briefs/truth-trees.md): a pure state machine. Nothing here touches the DOM or mutates its
 * arguments; every operation takes a `Tree` and returns a new one. The deck block (`src/logic/treeBlock.ts`), the activity
 * step and the play-test script all share it.
 *
 * THE TREE. `Tree = { lines, steps, letters }`. A line is a node: `{ n, formula, parent, from, rule, checked, children }`.
 * Lines are numbered 1, 2, 3 ... in the order they are written across the whole tree. `parent` is the line above it on its
 * path (null for a starting line's first); `children` has 0 (a path's end), 1 (stacked) or 2 lines (a branch). Starting lines
 * are a chain: line 1, then line 2 under it, and so on. `from` is the number of the line a new line came from (null for
 * starting lines); `rule` names the rule that made it; `checked` is true once a rule has been applied to the line.
 *
 * THE RULES (exactly seven). `ruleOf(formula)` gives `{ rule, shape, results }` or null for a letter, `NOT letter`, or anything
 * with no rule: NOT_NOT (stack A), AND (stack A, B), OR (branch A | B), IF (branch NOT A | B), NOT_AND (branch NOT A | NOT B),
 * NOT_OR (stack NOT A, NOT B), NOT_IF (stack A, NOT B). Applying a rule to line n writes the result at the bottom of EVERY open
 * path below n (visited left to right; a branch writes its left line, then its right), checks n off, and never extends a closed
 * path. A stack writes its lines one under the other, a branch writes two lines side by side.
 *
 * PATHS. A path runs from the first line to a line with no children. `paths(tree)` lists them left to right, each with `status`:
 * 'closed' (holds a formula and its negation: `clash` names the two lines), 'open' (not closed and every breakable line on it is
 * checked off: finished), or 'active' (not closed, work left). Closing is derived from the lines, never stored.
 *
 * API
 *   startTree(formulas)                      a tree whose starting lines are these formulas (line 1 first)
 *   argumentTree(premises, conclusion)       premises, then NOT (conclusion) (line numbers: premises 1..k, negation k+1)
 *   ruleOf(formula)                          the rule for a formula, or null
 *   applicable(tree)                         numbers of the lines a rule can be applied to now (unchecked, breakable, with an open
 *                                            path below them), top to bottom
 *   whyNot(tree, n)                          null if a rule can be applied to line n, else a plain-words reason
 *   apply(tree, n)                           { tree, step } or { error }: the next tree, and a record of what happened
 *   step record                              { source, rule, shape, added: line numbers, closed: [{ leaf, clash:[a,b] }] }
 *   finish(tree, order?)                     applies rules until nothing is applicable: first the lines of `order` (numbers, in that
 *                                            sequence; ones not applicable then are skipped), then stack rules before branching rules,
 *                                            each lowest number first. Returns the finished tree (steps are in tree.steps).
 *   finishVerbose(tree, order?, limit?)      { tree, problems }: as finish, but it also reports each skipped `order` entry; `limit`
 *                                            stops after that many applications
 *   paths(tree)                              Path[]: { leaf, lines: line numbers from first to last, status, clash? }
 *   verdict(tree)                            null while some path is 'active', else { valid, open: Path[] }: valid when every path is
 *                                            closed, invalid when a finished path is open
 *   counterexample(tree, path)               { letter: true | false | 'either' }, in the tree's letter order: a letter alone on the
 *                                            path is true, NOT letter is false, any other letter is free ('either')
 *   lineOf(tree, n) / children / ancestors   lookups; leaves(tree) are the lines with no children
 *   clashOn(tree, lines)                     a clash among these line numbers, or null
 *   tree.steps                               the history of apply() records, in order (for replaying a tree click by click)
 *
 * Rules also apply to starting lines that clash at once (a tree can be closed before any rule is used).
 */
import { formatFormula, lettersOf, negate, sameFormula, type Formula } from './formula';

export type RuleName = 'NOT_NOT' | 'AND' | 'OR' | 'IF' | 'NOT_AND' | 'NOT_OR' | 'NOT_IF';

export interface Rule {
  rule: RuleName;
  shape: 'stack' | 'branch';
  /** Stack: the lines, top to bottom. Branch: the two alternatives, left then right. */
  results: Formula[];
}

/** The rule that breaks a formula down, or null if it is a letter or NOT a letter. */
export function ruleOf(f: Formula): Rule | null {
  switch (f.kind) {
    case 'letter':
      return null;
    case 'and':
      return { rule: 'AND', shape: 'stack', results: [f.a, f.b] };
    case 'or':
      return { rule: 'OR', shape: 'branch', results: [f.a, f.b] };
    case 'if':
      return { rule: 'IF', shape: 'branch', results: [negate(f.a), f.b] };
    case 'not': {
      const g = f.a;
      switch (g.kind) {
        case 'letter':
          return null;
        case 'not':
          return { rule: 'NOT_NOT', shape: 'stack', results: [g.a] };
        case 'and':
          return { rule: 'NOT_AND', shape: 'branch', results: [negate(g.a), negate(g.b)] };
        case 'or':
          return { rule: 'NOT_OR', shape: 'stack', results: [negate(g.a), negate(g.b)] };
        case 'if':
          return { rule: 'NOT_IF', shape: 'stack', results: [g.a, negate(g.b)] };
      }
    }
  }
}

export interface Line {
  n: number;
  formula: Formula;
  parent: number | null;
  /** The line this one was made from; null for a starting line. */
  from: number | null;
  rule: RuleName | null;
  /** A rule has been applied to this line. */
  checked: boolean;
  children: number[];
}

export interface StepRecord {
  source: number;
  rule: RuleName;
  shape: 'stack' | 'branch';
  /** The lines written, in the order they were numbered. */
  added: number[];
  /** Paths that closed because of this step (or, for step 0 style records, none). */
  closed: { leaf: number; clash: [number, number] }[];
}

export interface Tree {
  /** lines[n - 1] is line n. */
  lines: Line[];
  steps: StepRecord[];
  /** Every letter in the starting lines, alphabetical. */
  letters: string[];
  /** How many lines were starting lines (they form the chain 1, 2, ..., start). */
  start: number;
}

export interface Path {
  leaf: number;
  lines: number[];
  status: 'closed' | 'open' | 'active';
  clash?: [number, number];
}

// ---------------------------------------------------------------------------------------------
// Building

export function startTree(formulas: Formula[]): Tree {
  const lines: Line[] = formulas.map((formula, i) => ({
    n: i + 1,
    formula,
    parent: i ? i : null,
    from: null,
    rule: null,
    checked: false,
    children: i + 1 < formulas.length ? [i + 2] : [],
  }));
  return { lines, steps: [], letters: lettersOf(formulas), start: formulas.length };
}

/** An argument's tree: the premises, then NOT (conclusion). */
export const argumentTree = (premises: Formula[], conclusion: Formula): Tree => startTree([...premises, negate(conclusion)]);

export const lineOf = (tree: Tree, n: number): Line => {
  const l = tree.lines[n - 1];
  if (!l) throw new Error(`no line ${n}`);
  return l;
};
export const ancestors = (tree: Tree, n: number): number[] => {
  const out: number[] = [];
  for (let p = lineOf(tree, n).parent; p !== null; p = lineOf(tree, p).parent) out.push(p);
  return out.reverse();
};

/** The path's line numbers, first to last. */
const pathTo = (tree: Tree, leaf: number): number[] => [...ancestors(tree, leaf), leaf];

/** Line numbers of the leaves below (or at) line n, left to right. */
function leavesBelow(tree: Tree, n: number): number[] {
  const l = lineOf(tree, n);
  return l.children.length ? l.children.flatMap((c) => leavesBelow(tree, c)) : [n];
}

/** The leaves of the whole tree, left to right. */
const allLeaves = (tree: Tree): number[] => leavesBelow(tree, 1);
export const leaves = allLeaves;

// ---------------------------------------------------------------------------------------------
// Closing

/**
 * A clash among the given lines: a formula and its negation (any formula). The pair is [earlier, later] by position in the list.
 * When a path holds several clashes, the one between the simplest statements is reported (P against NOT P, rather than
 * NOT P against NOT NOT P), since that is the one a student should point at.
 */
export function clashOn(tree: Tree, nums: number[]): [number, number] | null {
  let best: [number, number] | null = null;
  let bestSize = Infinity;
  for (let j = 1; j < nums.length; j++) {
    for (let i = 0; i < j; i++) {
      const a = lineOf(tree, nums[i]).formula;
      const b = lineOf(tree, nums[j]).formula;
      const plain = b.kind === 'not' && sameFormula(b.a, a) ? a : a.kind === 'not' && sameFormula(a.a, b) ? b : null;
      if (!plain) continue;
      const size = JSON.stringify(plain).length;
      if (size < bestSize) {
        best = [nums[i], nums[j]];
        bestSize = size;
      }
    }
  }
  return best;
}

function pathStatus(tree: Tree, leaf: number): Path {
  const lines = pathTo(tree, leaf);
  const clash = clashOn(tree, lines);
  if (clash) return { leaf, lines, status: 'closed', clash };
  const work = lines.some((n) => {
    const l = lineOf(tree, n);
    return !l.checked && ruleOf(l.formula) !== null;
  });
  return { leaf, lines, status: work ? 'active' : 'open' };
}

export const paths = (tree: Tree): Path[] => allLeaves(tree).map((leaf) => pathStatus(tree, leaf));

export function verdict(tree: Tree): { valid: boolean; open: Path[] } | null {
  const ps = paths(tree);
  const open = ps.filter((p) => p.status === 'open');
  if (open.length) return { valid: false, open };
  if (ps.every((p) => p.status === 'closed')) return { valid: true, open: [] };
  return null;
}

/** What a finished open path says: each letter true, false or 'either' (it does not appear on the path). */
export function counterexample(tree: Tree, path: Path): Record<string, boolean | 'either'> {
  const out: Record<string, boolean | 'either'> = {};
  for (const l of tree.letters) out[l] = 'either';
  for (const n of path.lines) {
    const f = lineOf(tree, n).formula;
    if (f.kind === 'letter') out[f.name] = true;
    else if (f.kind === 'not' && f.a.kind === 'letter') out[f.a.name] = false;
  }
  return out;
}

// ---------------------------------------------------------------------------------------------
// Applying a rule

/** Why a rule cannot be applied to line n now, or null if it can. */
export function whyNot(tree: Tree, n: number): string | null {
  const l = tree.lines[n - 1];
  if (!l) return `there is no line ${n}`;
  if (!ruleOf(l.formula)) return l.formula.kind === 'letter' || (l.formula.kind === 'not' && l.formula.a.kind === 'letter') ? 'a letter, or NOT a letter, has nothing to break down' : 'this line has no rule';
  if (l.checked) return `line ${n} has been broken down already`;
  if (!leavesBelow(tree, n).some((leaf) => pathStatus(tree, leaf).status !== 'closed')) return `every path through line ${n} is closed already`;
  return null;
}

export const applicable = (tree: Tree): number[] => tree.lines.filter((l) => whyNot(tree, l.n) === null).map((l) => l.n);

/** Apply the rule for line n. Returns the new tree and a record, or an error in plain words. */
export function apply(tree: Tree, n: number): { tree: Tree; step: StepRecord } | { error: string } {
  const reason = whyNot(tree, n);
  if (reason) return { error: reason };
  const source = lineOf(tree, n);
  const rule = ruleOf(source.formula)!;
  const lines: Line[] = tree.lines.map((l) => ({ ...l, children: [...l.children] }));
  const add = (formula: Formula, parent: number): number => {
    const num = lines.length + 1;
    lines.push({ n: num, formula, parent, from: n, rule: rule.rule, checked: false, children: [] });
    lines[parent - 1].children.push(num);
    return num;
  };
  lines[n - 1].checked = true;
  const added: number[] = [];
  const targets = leavesBelow(tree, n).filter((leaf) => pathStatus(tree, leaf).status !== 'closed');
  for (const leaf of targets) {
    if (rule.shape === 'stack') {
      let at = leaf;
      for (const f of rule.results) {
        at = add(f, at);
        added.push(at);
      }
    } else {
      for (const f of rule.results) added.push(add(f, leaf));
    }
  }
  const next: Tree = { ...tree, lines, steps: tree.steps };
  const closed: StepRecord['closed'] = [];
  for (const leaf of added.filter((a) => !lines[a - 1].children.length)) {
    const p = pathStatus(next, leaf);
    if (p.status === 'closed') closed.push({ leaf, clash: p.clash! });
  }
  const step: StepRecord = { source: n, rule: rule.rule, shape: rule.shape, added, closed };
  return { tree: { ...next, steps: [...tree.steps, step] }, step };
}

// ---------------------------------------------------------------------------------------------
// Finishing

const isStack = (tree: Tree, n: number) => ruleOf(lineOf(tree, n).formula)?.shape === 'stack';

/** The engine's own next choice: stack rules before branching rules, lowest line number first. */
export function nextLine(tree: Tree): number | null {
  const ok = applicable(tree);
  return ok.find((n) => isStack(tree, n)) ?? ok[0] ?? null;
}

export function finishVerbose(tree: Tree, order: number[] = [], limit = Infinity): { tree: Tree; problems: string[] } {
  const problems: string[] = [];
  let t = tree;
  let count = 0;
  for (const n of order) {
    if (count >= limit) break;
    const r = apply(t, n);
    if ('error' in r) problems.push(`line ${n}: ${r.error} (at that point in the order)`);
    else {
      t = r.tree;
      count++;
    }
  }
  while (count < limit) {
    const n = nextLine(t);
    if (n === null) break;
    t = (apply(t, n) as { tree: Tree }).tree;
    count++;
  }
  return { tree: t, problems };
}

export const finish = (tree: Tree, order?: number[]): Tree => finishVerbose(tree, order).tree;

/** A tree line as text, for messages and tests. */
export const lineText = (tree: Tree, n: number): string => `${n}. ${formatFormula(lineOf(tree, n).formula)}`;
