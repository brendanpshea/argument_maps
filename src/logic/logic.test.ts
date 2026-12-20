import { describe, expect, it } from 'vitest';
import { evaluate, f, formatFormula, parseFormula, truthTable } from './formula';
import { FORMS } from './forms';
import { apply, applicable, argumentTree, counterexample, finish, finishVerbose, lineText, paths, ruleOf, startTree, verdict, whyNot, type Tree } from './tree';

const text = (s: string) => formatFormula(f(s));
const grow = (premises: string[], conclusion: string, order?: number[]) => finish(argumentTree(premises.map(f), f(conclusion)), order);
const shape = (t: Tree) => t.lines.map((l) => `${l.n}${l.checked ? '*' : ''} ${formatFormula(l.formula)}${l.from ? ` <${l.from}` : ''}`);

describe('formulas: reading and printing', () => {
  it('round-trips the canonical forms', () => {
    for (const s of ['P', 'NOT P', 'P AND Q', 'P OR Q', 'IF P THEN Q', 'NOT (P AND Q)', 'IF P THEN NOT Q', 'IF (P AND Q) THEN R', 'NOT (IF P THEN Q)', 'NOT NOT P', 'P AND Q AND R', '(P OR Q) AND R']) {
      expect(text(s)).toBe(s);
    }
  });
  it('accepts any case for operators, extra spaces and a final full stop; prints canonically', () => {
    expect(text('if  p_ '.replace('p_', 'P') + 'then not q'.replace('q', 'Q'))).toBe('IF P THEN NOT Q');
    expect(text('P and Q.')).toBe('P AND Q');
    expect(text('IF P AND Q THEN R')).toBe('IF (P AND Q) THEN R');
    expect(text('((P))')).toBe('P');
  });
  it('lets NOT bind tightest', () => {
    expect(f('NOT P AND Q')).toEqual({ kind: 'and', a: { kind: 'not', a: { kind: 'letter', name: 'P' } }, b: { kind: 'letter', name: 'Q' } });
    expect(text('NOT P AND Q')).toBe('NOT P AND Q');
    expect(text('(NOT P) AND Q')).toBe('NOT P AND Q');
    expect(text('NOT (P AND Q)')).not.toBe(text('NOT P AND Q'));
  });
  it('takes everything up to THEN as the antecedent and the rest as the consequent', () => {
    expect(f('IF P OR Q THEN R AND S')).toEqual(f('IF (P OR Q) THEN (R AND S)'));
  });
  it('writes the negation of NOT P as NOT NOT P and parenthesizes a negated compound', () => {
    expect(formatFormula({ kind: 'not', a: f('NOT P') })).toBe('NOT NOT P');
    expect(formatFormula({ kind: 'not', a: f('P OR Q') })).toBe('NOT (P OR Q)');
  });
  it('explains parse errors', () => {
    const err = (s: string) => parseFormula(s).error ?? '';
    expect(err('P AND Q OR R')).toMatch(/AND and OR together need parentheses/);
    expect(err('IF P THEN IF Q THEN R')).toMatch(/IF inside an IF needs parentheses/);
    expect(err('IF P')).toMatch(/needs a THEN/);
    expect(err('P AND')).toMatch(/ends too soon/);
    expect(err('(P AND Q')).toMatch(/\) is missing/);
    expect(err('P Q')).toMatch(/two letters in a row/);
    expect(err('p AND Q')).toMatch(/must be a capital/);
    expect(err('P → Q')).toMatch(/no symbols/);
    expect(err('NOT IF P THEN Q')).toMatch(/needs parentheses/);
    expect(err('')).toMatch(/empty/);
    expect(err('PQ')).toMatch(/not a letter/);
    expect(err('P) ')).toMatch(/no matching/);
    expect(parseFormula('NOT (IF P THEN Q)').error).toBeUndefined();
  });
});

describe('formulas: meaning', () => {
  it('gives the four tables in the fixed row order TT, TF, FT, FF', () => {
    const t = truthTable([f('NOT P'), f('P AND Q'), f('P OR Q'), f('IF P THEN Q')], ['P', 'Q']);
    expect(t.rows.map((r) => r.values.map((v) => (v ? 'T' : 'F')).join(''))).toEqual(['TT', 'TF', 'FT', 'FF']);
    const col = (k: number) => t.rows.map((r) => (r.results[k] ? 'T' : 'F')).join('');
    expect(col(0)).toBe('FFTT');
    expect(col(1)).toBe('TFFF');
    expect(col(2)).toBe('TTTF');
    expect(col(3)).toBe('TFTT');
  });
  it('has one letter give two rows, and OR inclusive', () => {
    expect(truthTable(f('NOT P')).rows.map((r) => r.results[0])).toEqual([false, true]);
    expect(evaluate(f('P OR Q'), { P: true, Q: true })).toBe(true);
  });
});

describe('tree rules', () => {
  const only = (s: string) => finish(startTree([f(s)]));
  it('NOT NOT A becomes A (stack)', () => {
    expect(ruleOf(f('NOT NOT P'))!.shape).toBe('stack');
    expect(shape(only('NOT NOT P'))).toEqual(['1* NOT NOT P', '2 P <1']);
  });
  it('A AND B stacks A, B', () => {
    expect(shape(only('P AND Q'))).toEqual(['1* P AND Q', '2 P <1', '3 Q <1']);
  });
  it('A OR B branches', () => {
    const t = only('P OR Q');
    expect(shape(t)).toEqual(['1* P OR Q', '2 P <1', '3 Q <1']);
    expect(t.lines[0].children).toEqual([2, 3]);
  });
  it('IF A THEN B branches NOT A, B', () => {
    expect(shape(only('IF P THEN Q'))).toEqual(['1* IF P THEN Q', '2 NOT P <1', '3 Q <1']);
    expect(only('IF P THEN Q').lines[0].children).toEqual([2, 3]);
  });
  it('NOT (A AND B) branches NOT A, NOT B', () => {
    const t = only('NOT (P AND Q)');
    expect(shape(t)).toEqual(['1* NOT (P AND Q)', '2 NOT P <1', '3 NOT Q <1']);
    expect(t.lines[0].children).toEqual([2, 3]);
  });
  it('NOT (A OR B) stacks NOT A, NOT B', () => {
    expect(shape(only('NOT (P OR Q)'))).toEqual(['1* NOT (P OR Q)', '2 NOT P <1', '3 NOT Q <1']);
    expect(only('NOT (P OR Q)').lines[0].children).toEqual([2]);
  });
  it('NOT (IF A THEN B) stacks A, NOT B', () => {
    const t = only('NOT (IF P THEN Q)');
    expect(shape(t)).toEqual(['1* NOT (IF P THEN Q)', '2 P <1', '3 NOT Q <1']);
    expect(t.lines[0].children).toEqual([2]);
  });
  it('has no rule for a letter or NOT a letter', () => {
    expect(ruleOf(f('P'))).toBeNull();
    expect(ruleOf(f('NOT P'))).toBeNull();
    const t = startTree([f('P')]);
    expect(whyNot(t, 1)).toMatch(/nothing to break down/);
    expect('error' in apply(t, 1)).toBe(true);
  });
  it('refuses a line used already, or no such line', () => {
    const t = (apply(startTree([f('P AND Q')]), 1) as { tree: Tree }).tree;
    expect(whyNot(t, 1)).toMatch(/already/);
    expect(whyNot(t, 9)).toMatch(/no line 9/);
  });
  it('writes the result at the bottom of every open path below the line, numbering lines as written', () => {
    // 1 P OR Q, 2 R AND S: branch first, then the stack lands on both paths.
    let t = startTree([f('P OR Q'), f('R AND S')]);
    t = (apply(t, 1) as { tree: Tree }).tree;
    expect(shape(t)).toEqual(['1* P OR Q', '2 R AND S', '3 P <1', '4 Q <1']);
    const r = apply(t, 2) as { tree: Tree; step: { added: number[] } };
    expect(shape(r.tree)).toEqual(['1* P OR Q', '2* R AND S', '3 P <1', '4 Q <1', '5 R <2', '6 S <2', '7 R <2', '8 S <2']);
    expect(r.step.added).toEqual([5, 6, 7, 8]);
    expect(paths(r.tree).map((p) => p.lines)).toEqual([[1, 2, 3, 5, 6], [1, 2, 4, 7, 8]]);
  });
  it('does not mutate the tree it is given', () => {
    const t = startTree([f('P AND Q')]);
    const before = JSON.stringify(t);
    apply(t, 1);
    expect(JSON.stringify(t)).toBe(before);
  });
});

describe('closing', () => {
  it('closes a path holding a formula and its negation, any formula', () => {
    const t = startTree([f('P AND Q'), f('NOT (P AND Q)')]);
    expect(paths(t)[0]).toMatchObject({ status: 'closed', clash: [1, 2] });
    expect(verdict(t)).toEqual({ valid: true, open: [] });
  });
  it('closes NOT NOT P against NOT P', () => {
    expect(paths(startTree([f('NOT NOT P'), f('NOT P')]))[0].status).toBe('closed');
  });
  it('does not extend a closed path, and reports which paths closed at a step', () => {
    let t = startTree([f('P OR Q'), f('NOT P'), f('R AND S')]);
    const a = apply(t, 1) as { tree: Tree; step: { closed: unknown[] } };
    expect(a.step.closed).toEqual([{ leaf: 4, clash: [2, 4] }]);
    t = a.tree;
    const b = apply(t, 3) as { tree: Tree; step: { added: number[] } };
    expect(b.step.added).toEqual([6, 7]);
    expect(b.tree.lines[3].children).toEqual([]);
  });
  it('is open only when finished, and active while work is left', () => {
    let t = startTree([f('P AND Q')]);
    expect(paths(t)[0].status).toBe('active');
    expect(verdict(t)).toBeNull();
    t = finish(t);
    expect(paths(t)[0].status).toBe('open');
    expect(verdict(t)!.valid).toBe(false);
  });
});

describe('the eight forms', () => {
  it('give the verdicts of the outline', () => {
    expect(FORMS).toHaveLength(8);
    for (const form of FORMS) {
      const t = finish(argumentTree(form.premises, form.conclusion));
      expect(verdict(t)!.valid, form.id).toBe(form.valid);
    }
    expect(FORMS.filter((x) => x.name === null).map((x) => x.id)).toEqual(['disjunctive-lookalike']);
  });
  it('gives the counterexamples of the three look-alikes', () => {
    const cx = (id: string) => {
      const form = FORMS.find((x) => x.id === id)!;
      const t = finish(argumentTree(form.premises, form.conclusion));
      return verdict(t)!.open.map((p) => counterexample(t, p));
    };
    expect(cx('affirming-the-consequent')).toEqual([{ P: false, Q: true }, { P: false, Q: true }]);
    expect(cx('denying-the-antecedent')).toEqual([{ P: false, Q: true }, { P: false, Q: true }]);
    expect(cx('disjunctive-lookalike')).toEqual([{ P: true, Q: true }, { P: true, Q: true }]);
  });
  it('reports a letter that is not on the path as either', () => {
    const t = grow(['P OR Q'], 'R');
    expect(verdict(t)!.open.map((p) => counterexample(t, p))).toEqual([{ P: true, Q: 'either', R: false }, { P: 'either', Q: true, R: false }]);
  });
  it('uses the NOT NOT rule on a negated conclusion', () => {
    const t = argumentTree([f('IF P THEN Q'), f('Q')], f('NOT P'));
    expect(formatFormula(t.lines[2].formula)).toBe('NOT NOT P');
    expect(ruleOf(t.lines[2].formula)!.rule).toBe('NOT_NOT');
  });
});

describe('the Euthyphro argument', () => {
  const premises = ['H OR L', 'IF H THEN NOT D', 'IF L THEN A', 'NOT A'];
  it('closes', () => {
    const t = grow(premises, 'NOT D');
    expect(verdict(t)!.valid).toBe(true);
    expect(paths(t).every((p) => p.status === 'closed')).toBe(true);
  });
  it('gives the same verdict in any order of rules', () => {
    const base = argumentTree(premises.map(f), f('NOT D'));
    const perms = [[1, 2, 3, 5], [5, 3, 2, 1], [3, 1, 2], [2, 3, 1, 5]];
    for (const order of perms) expect(verdict(finish(base, order))!.valid).toBe(true);
  });
});

describe('finish', () => {
  it('stacks before it branches, otherwise top to bottom', () => {
    const t = argumentTree([f('P OR Q'), f('R AND S')], f('T'));
    expect(applicable(t)).toEqual([1, 2]);
    const done = finish(t);
    expect(done.steps.map((s) => s.source)).toEqual([2, 1]);
  });
  it('lets an explicit order override, skipping lines not applicable then', () => {
    const t = argumentTree([f('P OR Q'), f('R AND S')], f('T'));
    expect(finish(t, [1]).steps.map((s) => s.source)).toEqual([1, 2]);
    const r = finishVerbose(t, [1, 1, 3]);
    expect(r.problems.join(' ')).toMatch(/line 1: line 1 has been broken down already/);
  });
  it('stops after a limit', () => {
    const t = argumentTree([f('P OR Q'), f('R AND S')], f('T'));
    expect(finishVerbose(t, [], 1).tree.steps).toHaveLength(1);
  });
  it('gives the same verdict whatever the order, for every form', () => {
    for (const form of FORMS) {
      const t = argumentTree(form.premises, form.conclusion);
      const rev = finish(t, [...Array(12).keys()].map((i) => 12 - i));
      expect(verdict(rev)!.valid, form.id).toBe(form.valid);
    }
  });
  it('writes lines as text', () => {
    expect(lineText(startTree([f('P')]), 1)).toBe('1. P');
  });
});
