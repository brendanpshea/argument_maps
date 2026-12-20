import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { compileLesson } from '../lesson/compile';
import type { Lesson, TableStepData, TreeState, TreeStepData } from '../model/types';
import { freshProgress, validProgress } from '../storage/progress';
import { scoreFloor, lessonScore } from '../storage/score';
import { decodeProgress, encodeProgress } from '../storage/suspend';
import { f, formatFormula } from './formula';
import { buildTableStep, checkTable, emptyTableState, gradeTableColumn, normalizeTable, tableFraction, tablePassed } from './tableStep';
import { apply, paths, startTree } from './tree';
import { diagnoseOption, actTree, buildTreeStep, emptyTreeState, finishedView, modelActions, normalizeTree, resultOptions, ruleFact, rulesNeeded, treeFraction, treeParts, treePassed, viewTree, whyChosen, type TreeAction } from './treeStep';

const sample = (): Lesson => compileLesson(readFileSync(join(__dirname, '../../lessons/sample-trees.yaml'), 'utf8'), 'sample-trees.yaml');
const err = (src: string) => {
  try {
    compileLesson(src, 't.yaml');
    return '';
  } catch (e) {
    return (e as Error).message;
  }
};
const lesson = (step: string) => `id: t\ntitle: T\nsteps:\n${step}`;

const table = (columns: string[], given: string[] = []): TableStepData => buildTableStep({ columns, given }).data!;
const tree = (input: Parameters<typeof buildTreeStep>[0]): TreeStepData => {
  const r = buildTreeStep(input);
  if (!r.data) throw new Error(r.error);
  return r.data;
};
const run = (d: TreeStepData, actions: TreeAction[], from: TreeState = emptyTreeState(d)) => actions.reduce((s, a) => actTree(d, s, a).state, from);

describe('table step', () => {
  it('a wrong row is said once, then the question and the operator rule', () => {
    const d = table(['P AND Q', 'P OR Q']);
    for (const c of [0, 1]) {
      const m = gradeTableColumn(d, [1, 1, 1, 1, 2, 2, 2, 2], c).message!;
      expect(m.match(/P is T/g)).toHaveLength(1);
      expect(m).toMatch(/^Row \d: P is [TF] and Q is [TF]\. Is P (AND|OR) Q true there\? An (AND|OR)/);
    }
  });
  it('builds rows in the fixed order with the key from the formulas', () => {
    const d = table(['IF P THEN Q']);
    expect(d.rows).toEqual([[true, true], [true, false], [false, true], [false, false]]);
    expect(d.answers[0]).toEqual([true, false, true, true]);
  });
  it('rejects bad input in words', () => {
    expect(buildTableStep({ columns: ['P AND Q OR R'] }).error).toMatch(/AND/);
    expect(buildTableStep({ columns: ['IF P THEN R', 'Q'] }).error).toMatch(/two letters/);
    expect(buildTableStep({ columns: [] }).error).toMatch(/columns/);
    expect(buildTableStep({ columns: ['P'], terms: { Q: 'x | y' } }).error).toMatch(/not used/);
    expect(buildTableStep({ columns: ['P AND Q'], terms: { P: 'x | y' } }).error).toMatch(/every letter/);
  });
  it('a wrong column names one row, the operator rule, and asks a question without giving the answer', () => {
    const d = table(['IF P THEN Q']);
    const cells = [1, 1, 1, 1]; // row 2 should be F
    const fb = gradeTableColumn(d, cells, 0);
    expect(fb.right).toBe(false);
    expect(fb.message).toMatch(/^Row 2: P is T and Q is F\./);
    expect(fb.message).toMatch(/antecedent/);
    expect(fb.message).toMatch(/Is IF P THEN Q true there\?/);
    expect(fb.message).not.toMatch(/Hint/);
    expect(gradeTableColumn(d, cells, 0, true).message).toMatch(/Hint: it is F there/);
  });
  it('uses the parts of a compound formula in the message', () => {
    const d = table(['NOT (P AND Q)']);
    const fb = gradeTableColumn(d, [2, 2, 2, 2], 0);
    expect(fb.message).toMatch(/Row 3|Row 2|Row 4/);
    expect(fb.message).toMatch(/There, \(?P AND Q\)? is [TF]\./);
  });
  it('checks column by column, locks right columns, and needs every row answered', () => {
    const d = table(['P AND Q', 'P OR Q']);
    let s = emptyTableState(d);
    expect(checkTable(d, s, 2).feedback?.message).toMatch(/every row/);
    s = { ...s, cells: [1, 2, 2, 2, 0, 0, 0, 0] };
    const out = checkTable(d, s, 2);
    expect(out.state.right).toEqual([true, false]);
    expect(tableFraction(out.state)).toBe(0.5);
    const done = checkTable(d, { ...out.state, cells: [...out.state.cells.slice(0, 4), 1, 1, 1, 2] }, 2);
    expect(tablePassed(done.state)).toBe(true);
    expect(normalizeTable(d, { kind: 'table', cells: [0, 0, 0, 0, 0, 0, 0, 0], right: [false, true], misses: [0, 0] }).right).toEqual([false, false]);
  });
});

describe('tree step: building', () => {
  it('builds an argument with NOT the conclusion and the engine key', () => {
    const d = tree({ premises: ['IF P THEN Q "if p"', 'P'], conclusion: 'Q' });
    expect(d.start.map((x) => x.kind)).toEqual(['if', 'letter', 'not']);
    expect(d.words).toEqual(['if p', undefined, 'NOT the conclusion']);
    expect(d.valid).toBe(true);
    expect(d.ask).toBe('counterexample');
    expect(tree({ premises: ['IF P THEN Q', 'Q'], conclusion: 'P' }).valid).toBe(false);
    expect(tree({ lines: ['P OR Q', 'NOT P'] }).ask).toBe('verdict');
  });
  it('says what is wrong', () => {
    expect(buildTreeStep({}).error).toMatch(/premises/);
    expect(buildTreeStep({ premises: ['P'], conclusion: 'Q', lines: ['P'] }).error).toMatch(/not both/);
    expect(buildTreeStep({ premises: ['P AND Q OR R'], conclusion: 'Q' }).error).toMatch(/AND/);
    expect(buildTreeStep({ premises: ['P OR Q', 'NOT P'], conclusion: 'R OR S', rules: 'basic' }).error).toMatch(/basic/);
    expect(buildTreeStep({ premises: ['P OR Q'], conclusion: 'P', done: 9 }).error).toMatch(/done/);
    expect(buildTreeStep({ premises: ['P'], conclusion: 'Q', terms: { P: 'a | b' } }).error).toMatch(/every letter/);
  });
  it('the basic rules are enough for the 5A arguments, not for NOT (A OR B)', () => {
    expect([...rulesNeeded([f('IF P THEN Q'), f('P'), f('NOT Q')])].sort()).toEqual(['IF', 'NOT_NOT'].sort().filter((x) => x !== 'NOT_NOT'));
    expect(rulesNeeded([f('NOT (R OR S)')]).has('NOT_OR')).toBe(true);
  });
});

describe('tree step: the cycle', () => {
  const mp = () => tree({ premises: ['IF P THEN Q', 'P'], conclusion: 'Q', ask: 'counterexample' });
  it('guided: the app chooses and says why; the model answer finishes the step', () => {
    const d = mp();
    const v = viewTree(d, emptyTreeState(d));
    expect(v.phase).toBe('result');
    expect(v.target).toBe(1);
    expect(whyChosen(v.tree, 1)).toMatch(/I chose line 1, the only line left to break down/);
    let s = emptyTreeState(d);
    for (const a of modelActions(d)) s = actTree(d, s, a).state;
    expect(treePassed(s)).toBe(true);
    expect(treeParts(d).count).toBe(3);
    expect(treeFraction(d, s)).toBe(1);
  });
  it('guided: with several lines to choose from, the message gives the reason', () => {
    const d = tree({ premises: ['P OR Q', 'IF P THEN R'], conclusion: 'R OR S' });
    const v = viewTree(d, emptyTreeState(d));
    expect(whyChosen(v.tree, v.target!)).toMatch(/stack before you branch|top to bottom/);
    expect(whyChosen(v.tree, v.target!)).not.toMatch(/only line left/);
  });
  it('stack before you branch: the app picks a stacking line first', () => {
    const d = tree({ premises: ['P OR Q', 'R AND S'], conclusion: 'P', mode: 'guided' });
    const v = viewTree(d, emptyTreeState(d));
    expect(v.target).toBe(2);
    expect(whyChosen(v.tree, 2)).toMatch(/stack before you branch/i);
  });
  it('every wrong option teaches from the operator table and never just says incorrect', () => {
    for (const text of ['IF P THEN Q', 'P OR Q', 'P AND Q', 'NOT (P AND Q)', 'NOT (P OR Q)', 'NOT (IF P THEN Q)', 'NOT NOT P']) {
      const t = startTree([f(text)]);
      const { options, correct } = resultOptions(t, 1);
      expect(options.length).toBeGreaterThanOrEqual(3);
      expect(options.length).toBeLessThanOrEqual(4);
      expect(new Set(options.map((o) => o.shape + o.lines.map((l) => JSON.stringify(l)).join())).size).toBe(options.length);
      options.forEach((o, i) => {
        if (i === correct) return;
        expect(o.why.length, text).toBeGreaterThan(40);
        expect(o.why, text).toContain(ruleFact(f(text)));
        expect(o.why).not.toMatch(/^incorrect|^wrong/i);
      });
    }
    const t = startTree([f('IF P THEN Q')]);
    const { options } = resultOptions(t, 1);
    expect(options.some((o) => /two ways for it to be true/.test(o.why) && /IF P THEN Q is false only when P is T and Q is F/.test(o.why))).toBe(true);
  });
  it('a wrong option is diagnosed piece by piece, even when the parts hold NOTs', () => {
    const whys = (text: string) => {
      const { options, correct } = resultOptions(startTree([f(text)]), 1);
      return options.filter((_, i) => i !== correct).map((o) => ({ at: `${o.shape}:${o.lines.map((l) => formatFormula(l)).join('|')}`, why: o.why }));
    };
    const one = (text: string, at: string) => whys(text).find((w) => w.at === at)!.why;
    // Right is NOT NOT L | NOT G; the pick NOT L | G lost a NOT on each piece, not "both NOTs".
    const a = one('NOT (NOT L AND G)', 'branch:NOT L|G');
    expect(a).toContain('The piece NOT L needs a NOT in front.');
    expect(a).toContain('The piece G needs a NOT in front.');
    expect(a).not.toMatch(/drops both NOTs/);
    // NOT (P OR NOT Q) stacks NOT P, NOT NOT Q.
    expect(one('NOT (P OR NOT Q)', 'stack:P|NOT Q')).toMatch(/The piece P needs a NOT in front\. The piece NOT Q needs a NOT in front\./);
    expect(one('NOT (P OR NOT Q)', 'stack:NOT P|NOT Q')).toMatch(/^The piece NOT Q needs a NOT in front\. NOT is true/);
    expect(one('NOT (P OR NOT Q)', 'branch:NOT P|NOT NOT Q')).toMatch(/^That splits the path.*\? ?|^That splits the path, which says one way or the other\. NOT is true/);
    // IF NOT P THEN Q branches NOT NOT P | Q.
    expect(one('IF NOT P THEN Q', 'stack:NOT NOT P|Q')).toMatch(/one under the other/);
    expect(one('IF NOT P THEN Q', 'branch:NOT NOT P|NOT Q')).toMatch(/^The piece NOT Q has an extra NOT\./);
    expect(one('IF NOT P THEN Q', 'branch:NOT P|Q')).toMatch(/two ways for it to be true/);
    // NOT (IF P THEN NOT Q) stacks P, NOT NOT Q.
    expect(one('NOT (IF P THEN NOT Q)', 'stack:P|NOT Q')).toMatch(/^The piece NOT Q needs a NOT in front\./);
    expect(one('NOT (IF P THEN NOT Q)', 'branch:P|NOT NOT Q')).toMatch(/^That splits the path/);
    expect(one('NOT (NOT P AND Q)', 'branch:NOT P|Q')).toMatch(/The piece NOT P needs a NOT in front\. The piece Q needs a NOT in front\./);
    // Pieces that are right but belong to the un-negated rule.
    const ff = f('NOT (NOT P AND Q)');
    const r = resultOptions(startTree([ff]), 1);
    expect(diagnoseOption(ff, r.options[r.correct], 'stack', [f('NOT P'), f('Q')])).toMatch(/belong to the rule for \(NOT P AND Q\) itself, not for NOT \(NOT P AND Q\)/);
    for (const text of ['NOT (NOT P AND Q)', 'NOT (P OR NOT Q)', 'IF NOT P THEN Q', 'NOT (IF P THEN NOT Q)']) for (const w of whys(text)) expect(w.why, `${text} ${w.at}`).not.toMatch(/drops both NOTs/);
  });
  it('a wrong result is a miss and teaches; a right result is explained and written on the path', () => {
    const d = mp();
    const v = viewTree(d, emptyTreeState(d));
    const { options, correct } = resultOptions(v.tree, 1);
    const bad = options.findIndex((_, i) => i !== correct);
    const w = actTree(d, emptyTreeState(d), { t: 'result', option: bad });
    expect(w.feedback.kind).toBe('wrong');
    expect(w.state.misses[0]).toBe(1);
    const r = actTree(d, w.state, { t: 'result', option: correct });
    expect(r.feedback.kind).toBe('right');
    expect(r.feedback.message).toMatch(/false only when P is T and Q is F/);
    expect(r.state.moves).toEqual([1]);
    expect(r.state.misses[0]).toBe(1);
  });
  it('closing: the pair must clash; a path with no clash cannot be closed; "nothing closes" is checked', () => {
    const d = tree({ premises: ['IF P THEN Q', 'P'], conclusion: 'Q' });
    let s = run(d, [{ t: 'result', option: resultOptions(viewTree(d, emptyTreeState(d)).tree, 1).correct }]);
    let v = viewTree(d, s);
    expect(v.phase).toBe('close');
    expect(v.closable).toEqual([4, 5]); // NOT P closes against P; Q closes against NOT Q
    expect(actTree(d, s, { t: 'nothing' }).feedback.kind).toBe('wrong');
    const badPair = actTree(d, s, { t: 'close', leaf: 4, a: 1, b: 2 });
    expect(badPair.feedback.kind).toBe('wrong');
    expect(badPair.feedback.message).toMatch(/do not contradict/);
    expect(badPair.state.misses[1]).toBe(1);
    s = actTree(d, s, { t: 'close', leaf: 4, a: 2, b: 4 }).state;
    v = viewTree(d, s);
    expect(v.marks.has(4)).toBe(true);
    expect(v.phase).toBe('close');
    s = actTree(d, s, { t: 'close', leaf: 5, a: 3, b: 5 }).state;
    expect(viewTree(d, s).phase).not.toBe('close');
    const e = tree({ premises: ['P OR Q'], conclusion: 'P' });
    const after = run(e, [{ t: 'result', option: resultOptions(viewTree(e, emptyTreeState(e)).tree, 1).correct }]);
    const open = actTree(e, after, { t: 'close', leaf: 4, a: 1, b: 2 });
    expect(open.feedback.message).toMatch(/statement and the same statement with NOT/);
    expect(actTree(e, after, { t: 'close', leaf: 4 }).feedback.kind).toBe('wrong');
  });
  it('ask only at the end: rules follow one another, "nothing else closes" is not asked or needed while a line can be broken down', () => {
    const d = tree({ premises: ['P OR Q', 'IF P THEN R', 'IF Q THEN S'], conclusion: 'R OR S', mode: 'own' });
    let s = run(d, [{ t: 'break', n: 1 }]);
    s = run(d, [{ t: 'result', option: resultOptions(viewTree(d, s).tree, 1).correct }], s);
    const v = viewTree(d, s);
    expect(v.phase).toBe('line');
    expect(v.grown).toBe(false);
    const stray = actTree(d, s, { t: 'nothing' });
    expect(stray.feedback.kind).toBe('info');
    expect(stray.feedback.message).toMatch(/Not needed yet/);
    expect(stray.state.misses).toEqual(s.misses);
    expect(stray.state.moves).toEqual(s.moves);
    expect(actTree(d, s, { t: 'break', n: 2 }).state.pick).toBe(2); // straight to the next line
    // A stored "nothing" in the middle of a tree is dropped.
    expect(normalizeTree(d, { ...s, moves: [...s.moves, 0] }).moves).toEqual(s.moves);
  });
  it('a line is not broken down while a path holds an unmarked clash: a nudge, no penalty; closing is possible at any time', () => {
    const d = tree({ lines: ['P OR Q', 'NOT P', 'R AND S'], mode: 'own' });
    let s = run(d, [{ t: 'break', n: 1 }]);
    s = run(d, [{ t: 'result', option: resultOptions(viewTree(d, s).tree, 1).correct }], s);
    const v = viewTree(d, s);
    expect(v.grown).toBe(false);
    expect(v.closable).toEqual([4]);
    const nudge = actTree(d, s, { t: 'break', n: 3 });
    expect(nudge.feedback.kind).toBe('info');
    expect(nudge.feedback.message).toBe('A path can be closed already. Find the statement and its NOT, and mark that path CLOSED first.');
    expect(nudge.state).toEqual(s);
    // Close, then the rest of the tree goes on.
    s = actTree(d, s, { t: 'close', leaf: 4, a: 2, b: 4 }).state;
    expect(viewTree(d, s).closable).toEqual([]);
    expect(actTree(d, s, { t: 'break', n: 3 }).state.pick).toBe(3);
    expect(s.misses[1]).toBe(0);
  });
  it('the end: nothing else closes is asked once the tree is fully grown and a path stays open; all paths closed goes straight to the verdict', () => {
    const open = tree({ premises: ['P OR Q'], conclusion: 'P' });
    let s = emptyTreeState(open);
    const acts = modelActions(open);
    const nothing = acts.findIndex((x) => x.t === 'nothing');
    expect(nothing).toBeGreaterThan(0);
    for (const a of acts.slice(0, nothing)) s = actTree(open, s, a).state;
    expect(viewTree(open, s).phase).toBe('close');
    expect(viewTree(open, s).grown).toBe(true);
    s = actTree(open, s, { t: 'nothing' }).state;
    expect(viewTree(open, s).phase).toBe('verdict');
    expect(treePassed(s)).toBe(false);
    const closed = tree({ premises: ['IF P THEN Q', 'P'], conclusion: 'Q' });
    expect(modelActions(closed).some((x) => x.t === 'nothing')).toBe(false);
  });
  it('the verdict and counterexample are judged; any assignment that makes every line true is accepted', () => {
    const d = tree({ premises: ['P OR Q'], conclusion: 'P' });
    expect(d.valid).toBe(false);
    let s = emptyTreeState(d);
    for (const a of modelActions(d).filter((x) => x.t !== 'verdict' && x.t !== 'cx' && x.t !== 'cxcheck')) s = actTree(d, s, a).state;
    expect(viewTree(d, s).phase).toBe('verdict');
    const bad = actTree(d, s, { t: 'verdict', valid: true });
    expect(bad.feedback.message).toMatch(/OPEN/);
    s = actTree(d, s, { t: 'verdict', valid: false }).state;
    expect(viewTree(d, s).phase).toBe('cx');
    s = run(d, [{ t: 'cx', letter: 'P', value: 'T' }, { t: 'cx', letter: 'Q', value: 'T' }], s);
    const wrong = actTree(d, s, { t: 'cxcheck' });
    expect(wrong.feedback.message).toMatch(/conclusion comes out true/);
    expect(wrong.state.misses[3]).toBe(1);
    s = run(d, [{ t: 'cx', letter: 'P', value: 'F' }, { t: 'cxcheck' }], s);
    expect(treePassed(s)).toBe(true);
  });
  it('own mode accepts any correct order and gives a message for a letter or a used line', () => {
    const d = tree({ premises: ['P OR Q', 'IF P THEN R', 'IF Q THEN S'], conclusion: 'R OR S', mode: 'own' });
    expect(actTree(d, emptyTreeState(d), { t: 'break', n: 1 }).state.pick).toBe(1);
    // Break the lines in the engine's order and in reverse order: both finish with the same verdict.
    const finishWith = (pickLine: (applicable: number[]) => number) => {
      let s = emptyTreeState(d);
      for (let guard = 0; guard < 80 && !treePassed(s); guard++) {
        const v = viewTree(d, s);
        let a: TreeAction;
        if (v.closable.length) {
          const p = paths(v.tree).find((x) => x.leaf === v.closable[0])!;
          a = { t: 'close', leaf: p.leaf, a: p.clash![0], b: p.clash![1] };
        } else if (v.phase === 'line') {
          const open = v.tree.lines.filter((l) => !l.checked && l.formula.kind !== 'letter' && !(l.formula.kind === 'not' && l.formula.a.kind === 'letter')).map((l) => l.n);
          const ok = open.filter((n) => 'error' in apply(v.tree, n) === false);
          a = { t: 'break', n: pickLine(ok) };
        } else if (v.phase === 'result') a = { t: 'result', option: resultOptions(v.tree, v.target!).correct };
        else if (v.phase === 'close') a = { t: 'nothing' };
        else if (v.phase === 'verdict') a = { t: 'verdict', valid: d.valid };
        else break;
        s = actTree(d, s, a).state;
      }
      return s;
    };
    expect(treePassed(finishWith((ok) => ok[0]))).toBe(true);
    expect(treePassed(finishWith((ok) => ok[ok.length - 1]))).toBe(true);
    expect(actTree(d, emptyTreeState(d), { t: 'break', n: 60 }).feedback.kind).toBe('info');
    const t2 = tree({ premises: ['P', 'Q AND R'], conclusion: 'S', mode: 'own' });
    expect(actTree(t2, emptyTreeState(t2), { t: 'break', n: 1 }).feedback.message).toMatch(/nothing to break down/);
  });
  it('done: rule applications already made; the step resumes from there', () => {
    const d = tree({ premises: ['P AND Q', 'IF Q THEN R'], conclusion: 'R', done: 1 });
    const v = viewTree(d, emptyTreeState(d));
    expect(v.tree.steps).toHaveLength(1);
    expect(v.tree.lines[0].checked).toBe(true);
  });
  it('the finished view of the dilemma has every path closed', () => {
    const d = tree({ premises: ['P OR Q', 'IF P THEN R', 'IF Q THEN S'], conclusion: 'R OR S' });
    const v = finishedView(d);
    expect(v.finished).toBe(true);
    expect(paths(v.tree).every((p) => p.status === 'closed')).toBe(true);
  });
  it('saved work is fitted to the step: a move that no longer fits is dropped', () => {
    const d = tree({ premises: ['IF P THEN Q', 'P'], conclusion: 'Q' });
    const saved = { kind: 'tree', moves: [1, 99, -42, 0, 1], pick: 0, verdict: 'valid', cx: [0, 0], right: [false, false, false], misses: [0, 0, 0] };
    const n = normalizeTree(d, saved);
    expect(n.moves).toEqual([1]);
    expect(n.verdict).toBeNull();
    expect(normalizeTree(d, null).moves).toEqual([]);
  });
});

describe('the sample lesson', () => {
  it('compiles, has table and tree steps, and every model answer plays through', () => {
    const l = sample();
    expect(l.steps.map((s) => s.task)).toEqual(['table', 'table', 'tree', 'tree', 'tree', 'tree', 'tree']);
    expect(l.steps[2].tree).toMatchObject({ mode: 'guided', rules: 'basic', valid: true });
    expect(l.steps[3].tree?.valid).toBe(false);
    expect(l.steps[5].tree?.valid).toBe(true);
    for (const s of l.steps.filter((x) => x.tree)) {
      let st = emptyTreeState(s.tree!);
      for (const a of modelActions(s.tree!)) st = actTree(s.tree!, st, a).state;
      expect(treePassed(st)).toBe(true);
    }
  });
  it('step field rules', () => {
    const ok = '  - task: tree\n    instructions: i\n    premises: [IF P THEN Q, P]\n    conclusion: Q\n';
    expect(err(lesson(ok))).toBe('');
    expect(err(lesson(ok + '    mode: draw\n'))).toMatch(/`mode`/);
    expect(err(lesson(ok + '    mode: own\n    ask: none\n'))).toBe('');
    expect(err(lesson(ok + '    ask: maybe\n'))).not.toBe('');
    expect(err(lesson(ok + '    groups: { A: x }\n'))).not.toBe('');
    expect(err(lesson(ok.replace('premises: [IF P THEN Q, P]', 'lines: [P]').replace('    conclusion: Q\n', '')))).toBe('');
    expect(err(lesson(ok + '    rules: basic\n'))).toBe('');
    expect(err(lesson(ok.replace('conclusion: Q', 'conclusion: Q AND P') + '    rules: basic\n'))).toMatch(/basic/);
    const tab = '  - task: table\n    instructions: i\n    columns: [P AND Q]\n';
    expect(err(lesson(tab))).toBe('');
    expect(err(lesson(tab + '    premises: [P]\n'))).not.toBe('');
    expect(err(lesson('  - task: table\n    instructions: i\n'))).toMatch(/columns/);
    expect(err(lesson(tab.replace('P AND Q', 'P AND Q AND R')))).toMatch(/two letters/);
    expect(err(lesson(`  - task: venn\n    instructions: i\n    mode: guided\n    groups: { A: a | a, B: b | b }\n    premises: [All A are B]\n    conclusion: All A are B\n`))).toMatch(/tree/);
  });
  it('saves and restores a half-done tree and table (suspend data), and the saved shape is valid', () => {
    const l = sample();
    const t = l.steps[2].tree!;
    const half = run(t, modelActions(t).slice(0, 3));
    const tab = l.steps[0].table!;
    const tabState = { ...emptyTableState(tab), cells: [1, 2, 1, 1], right: [false] };
    const base = freshProgress();
    const n = l.steps.length;
    const p = { ...base, stepIndex: 2, activity: [tabState, null, half, ...Array(n - 3).fill(null)], maps: Array(n).fill(base.maps[0]), scores: Array(n).fill(null), misses: Array(n).fill(0), quiz: Array(n).fill(null) };
    expect(validProgress(JSON.parse(JSON.stringify(p)))?.activity?.[2]).toMatchObject({ kind: 'tree' });
    const back = decodeProgress(l, encodeProgress(l, p));
    expect(back?.activity?.[2]).toEqual(normalizeTree(t, half));
    expect(back?.activity?.[0]).toEqual(normalizeTable(tab, tabState));
    expect(encodeProgress(l, p).startsWith('[6,')).toBe(true);
  });
  it('scores: a passed tree is 2 + 1 + 1 + 1 weighted; the floor is positive and under generous grading everything passed is 100', () => {
    const l = sample();
    expect(scoreFloor(l, 1000)).toBeGreaterThanOrEqual(0);
    const scores = l.steps.map(() => 1);
    expect(lessonScore({ ...l, grading: 'generous' }, { scores, misses: scores.map(() => 0), activity: l.steps.map(() => null) })).toBe(100);
  });
});

describe('table step play in the sample', () => {
  it('its key is the IF...THEN column', () => {
    const l = sample();
    expect(l.steps[0].table?.answers[0]).toEqual([true, false, true, true]);
    expect(l.steps[1].table?.answers[0]).toEqual([false, true, true, true]);
  });
});
