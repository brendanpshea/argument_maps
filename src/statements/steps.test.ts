import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { canCheckCases, canCheckStatementCx, checkCases, checkStatementCx, emptyCasesState, emptyStatementCxState, normalizeCases, normalizeStatementCx } from '../grading/activity';
import type { CasesStepData, Lesson, StatementCxData } from '../model/types';
import { freshProgress, validProgress } from '../storage/progress';
import { scoreFloor } from '../storage/score';
import { decodeProgress, encodeProgress } from '../storage/suspend';
import { compileLesson } from '../lesson/compile';
import { STATEMENT_FORMS, statementFormArgument, statementFormIsValid } from './catalog';
import { buildCasesStep, casesParts, gradeCasesColumn, gradeCasesRow, gradeCasesVerdict, ruledOutBy, ruleText } from './casesStep';
import { buildStatementCxStep, gradeStatementCx, formOptions, offeredPicks, statementKeyAnswer, wrongFormMessage } from './counterexampleStep';
import { parseStatement } from './model';

const sample = (): Lesson => compileLesson(readFileSync(join(__dirname, '../../lessons/sample-cases.yaml'), 'utf8'), 'sample-cases.yaml');
const err = (src: string) => { try { compileLesson(src, 't.yaml'); return ''; } catch (e) { return (e as Error).message; } };
const lesson = (step: string) => `id: t\ntitle: T\nsteps:\n${step}`;

describe('statement catalog', () => {
  it('has the seven patterns with the right verdicts and plain names', () => {
    expect(STATEMENT_FORMS.map((f) => f.id)).toEqual(['affirm-if', 'deny-then', 'affirm-then', 'deny-if', 'elimination', 'affirm-or', 'chain']);
    for (const f of STATEMENT_FORMS) expect(statementFormIsValid(f), f.id).toBe(f.valid);
    expect(STATEMENT_FORMS.map((f) => f.name)).toContain('Affirming the then-part');
    expect(statementFormArgument(STATEMENT_FORMS[0]).premises).toHaveLength(2);
  });
});

describe('statement counterexample step', () => {
  const d = (): StatementCxData => sample().steps[0].statementCx!;
  it('compiles the sample and finds the offered counterexamples by the authored truths and links', () => {
    const data = d();
    expect(data.valid).toBe(false);
    const working = [...offeredPicks(data)].filter((p) => gradeStatementCx(data, p).right);
    expect(working.length).toBeGreaterThan(0);
    expect(sample().steps[2].statementCx!.valid).toBe(true);
  });
  it('teaches in every wrong message: rule restated, nothing given away on the first try', () => {
    const data = d();
    const fish = data.choices.P!.find((c) => c.text.includes('fish'))!.id;
    const gold = data.choices.Q!.find((c) => c.text.includes('goldfish'))!.id;
    const a = gradeStatementCx(data, [fish, gold]);
    expect(a.right).toBe(false);
    expect(a.message).toMatch(/false only when the if-part is true and the then-part false/);
    expect(a.hint).toBeUndefined();
    const b = gradeStatementCx(data, [fish, gold], true);
    expect(b.hint).toMatch(/Hint: in one counterexample/);
  });
  it('a check of the right statements passes; unfinished picks ask for a choice', () => {
    const data = d();
    let s = emptyStatementCxState(data);
    s.formPick = data.findForm!.correct;
    s.right[0] = true;
    expect(canCheckStatementCx(data, s)).toBe(false);
    s.picks = statementKeyAnswer(data).picks;
    expect(canCheckStatementCx(data, s)).toBe(true);
    s = checkStatementCx(data, s).state;
    expect(s.right[1]).toBe(true);
    expect(normalizeStatementCx(data, { ...s, picks: ['nope', 'x'] }).right[1]).toBe(false);
  });
  it('a valid form: only declaring is an answer, and a wrong declare for an invalid form hints after two', () => {
    const v = sample().steps[2].statementCx!;
    let s = emptyStatementCxState(v);
    expect(checkStatementCx(v, s, true).state.right[0]).toBe(true);
    const i = d();
    s = { ...emptyStatementCxState(i), formPick: i.findForm!.correct, right: [true, false, false] };
    let c = checkStatementCx(i, s, true);
    expect(c.terms?.hint).toBeUndefined();
    c = checkStatementCx(i, c.state, true);
    expect(c.terms?.hint).toMatch(/Hint/);
  });
  it('draws statements from the term bank by seed (auto and generate), reproducibly', () => {
    const base = { shuffleSeed: 's', premises: ['If a then b.', 'Not a.'], conclusion: 'So not b.', form: 'deny-if', terms: { P: 'a | not a', Q: 'b | not b' }, choices: 'auto' as const };
    for (const seed of [1, 2, 3, 5, 8]) {
      const one = buildStatementCxStep({ ...base, seed });
      expect(one.error, String(seed)).toBeUndefined();
      expect(JSON.stringify(buildStatementCxStep({ ...base, seed }).data)).toBe(JSON.stringify(one.data));
      expect([...offeredPicks(one.data!)].some((p) => gradeStatementCx(one.data!, p).right)).toBe(true);
    }
    for (const form of STATEMENT_FORMS) {
      const g = buildStatementCxStep({ shuffleSeed: 's', generate: { forms: [form.id], seed: 4 } });
      expect(g.error, form.id).toBeUndefined();
      expect(g.data!.valid).toBe(form.valid);
    }
  });
  it('reports problems in the YAML', () => {
    const base = '  - task: counterexample\n    instructions: i\n    premises: ["a", "b"]\n    conclusion: c\n    form: affirm-then\n    terms: { P: p | not p, Q: q | not q }\n';
    expect(err(lesson(`${base}    choices: { P: [{ text: a, true: true }, { text: b, true: false }], Q: [{ text: c, true: true }, { text: d, true: true }] }\n`))).toMatch(/counterexample/);
    expect(err(lesson(`${base}    choices: { P: [a, b], Q: [c, d] }\n`))).toMatch(/true: true/);
    expect(err(lesson(`${base}    choices: { P: [{ text: a, true: true }, { text: b, true: false }], Q: [{ text: c, true: true }, { text: d, true: true }] }\n    links: [[p1, zz]]\n`))).toMatch(/not the id/);
  });
});

describe('cases step', () => {
  const fill = (): CasesStepData => sample().steps[1].cases!;
  const read = (): CasesStepData => sample().steps[3].cases!;
  it('builds from the statements and orders the parts', () => {
    expect(fill().valid).toBe(false);
    expect(fill().counterRows).toEqual([2]);
    expect(casesParts(fill())).toEqual({ premises: 2, verdict: 2, cx: 3, count: 4 });
    expect(casesParts(read())).toEqual({ premises: 1, verdict: 1, cx: -1, count: 2 });
    expect(sample().steps[5].cases!.rows).toHaveLength(8);
  });
  it('restates what a statement rules out in full', () => {
    expect(ruleText(parseStatement('If P then Q')!)).toBe('\u2018If P then Q\u2019 rules out only the case where P is true and Q is false.');
    expect(ruleText(parseStatement('P or Q')!)).toMatch(/only the case where P is false and Q is false/);
    expect(ruleText(parseStatement('Not P')!)).toMatch(/where P is true/);
    expect(ruleText(parseStatement('P only if Q')!)).toMatch(/same as/);
  });
  it('wrong taps teach: the rule, the kind of slip, no case named until two wrong checks', () => {
    const d = fill();
    const cells = emptyCasesState(d).cells;
    cells[0] = 1; // case 1: wrong
    cells[2] = 1; // case 2: right
    const first = gradeCasesColumn(d, cells, 0);
    expect(first.right).toBe(false);
    expect(first.message).toBe('Look at case 1 (it rained overnight, and the playground is wet). Is \u201cIf it rained overnight, the playground is wet\u201d false in that case? An \u201cif\u201d is false only when its if-part is true and its then-part is false.');
    expect(first.message).not.toMatch(/Hint/);
    expect(gradeCasesColumn(d, cells, 0, true).message).toMatch(/Hint: it is true there/);
    // a missed case: asks whether the premise is true there
    const missed = emptyCasesState(d).cells;
    expect(gradeCasesColumn(d, missed, 0).message).toMatch(/^Look at case 2 \(.*\)\. Is \u201cIf it rained overnight, the playground is wet\u201d true there\? An \u201cif\u201d is false only when/);
    expect(gradeCasesVerdict(d, 'valid').message).toMatch(/invalid when some case is still possible and makes the conclusion false: is there one\?/);
    expect(gradeCasesRow(d, 3).message).toMatch(/ruled out by premise 2/);
  });
  it('cases an earlier premise already struck out are "don\'t care" for later premises', () => {
    const d = fill();
    const struck = ruledOutBy(d, 0);
    expect(struck).toEqual([1]);
    const key = ruledOutBy(d, 1);
    expect(key).toEqual([1, 3]);
    for (const extra of [[], struck]) {
      const cells = emptyCasesState(d).cells;
      for (const r of [...key.filter((k) => !struck.includes(k)), ...extra]) cells[r * d.columns + 1] = 1;
      expect(gradeCasesColumn(d, cells, 1).right, `tapped ${extra}`).toBe(true);
    }
    const bad = emptyCasesState(d).cells;
    bad[3 * d.columns + 1] = 1;
    bad[0 * d.columns + 1] = 1;
    expect(gradeCasesColumn(d, bad, 1).message).toMatch(/^Look at case 1 /);
  });
  it('plays through in order and counts misses per part', () => {
    const d = fill();
    let s = emptyCasesState(d);
    expect(canCheckCases(d, s)).toBe(false);
    s.cells[0] = 1;
    let out = checkCases(d, s);
    expect(out.state.misses[0]).toBe(1);
    s = out.state;
    s.cells[0] = 0;
    s.cells[1 * d.columns] = 1;
    s = checkCases(d, s).state;
    expect(s.right.slice(0, 1)).toEqual([true]);
    s.cells[1 * d.columns + 1] = 1;
    s.cells[3 * d.columns + 1] = 1;
    s = checkCases(d, s).state;
    s.verdict = 'invalid';
    s = checkCases(d, s).state;
    s.pick = 2;
    s = checkCases(d, s).state;
    expect(s.right).toEqual([true, true, true, true]);
    expect(normalizeCases(d, { ...s, right: [false, true, true, true] }).right).toEqual([false, false, false, false]);
  });
  it('rejects bad steps', () => {
    const base = { mode: 'fill' as const, terms: { P: 'a | not a', Q: 'b | not b' }, premises: ['If P then Q', 'Q'], conclusion: 'P' };
    expect(buildCasesStep(base).error).toBeUndefined();
    expect(buildCasesStep({ ...base, terms: { P: 'a' } }).error).toMatch(/denial|Q/);
    expect(buildCasesStep({ ...base, premises: ['If P then T'] }).error).toMatch(/cannot read/);
    expect(buildCasesStep({ ...base, hints: { nope: 'x' } }).error).toMatch(/hints/);
    expect(buildCasesStep({ ...base, terms: { P: 'a | n', Q: 'b | n', R: 'c | n', S: 'd | n' }, premises: ['If P then Q', 'If R then S'], conclusion: 'P' }).error).toMatch(/at most three/);
  });
});

describe('wrong form feedback', () => {
  const key = { P: { text: 'it rained overnight', denial: 'it did not rain overnight' }, Q: { text: 'the playground is wet', denial: 'the playground is not wet' } };
  const mk = (right: [string[], string], ...wrong: [string[], string][]) => ({ key, findForm: { correct: 0, options: [right, ...wrong].map(([premises, conclusion]) => ({ premises, conclusion })) } });
  it('names the not in the wrong place, with the lesson\u2019s own words', () => {
    const f = mk([['If P then Q', 'Not P'], 'Not Q'], [['If P then Q', 'Not Q'], 'Not Q']);
    expect(wrongFormMessage(f, 1)).toBe('This argument\u2019s second premise says the if-part is false (\u2018it did not rain overnight\u2019). The form you picked says the then-part is false.');
  });
  it('spots premise and conclusion swapped, and the wrong connective', () => {
    expect(wrongFormMessage(mk([['If P then Q', 'Q'], 'P'], [['If P then Q', 'P'], 'Q']), 1)).toBe('Check which statement is the second premise and which is the conclusion.');
    expect(wrongFormMessage(mk([['P or Q', 'Not P'], 'Q'], [['If P then Q', 'Not P'], 'Q']), 1)).toMatch(/first premise is an \u201cor\u201d statement; the form you picked has an \u201cif ... then\u201d statement/);
  });
  it('is null when the right form is picked or nothing specific differs', () => {
    expect(wrongFormMessage(mk([['If P then Q', 'Q'], 'P'], [['If Q then P', 'Q'], 'P']), 0)).toBeNull();
    expect(wrongFormMessage(mk([['If P then Q', 'Q'], 'P'], [['If Q then P', 'Q'], 'P']), 1)).toMatch(/if-part and which is the then-part/);
  });
  it('the sample step gives a specific message through the grader', () => {
    const data = sample().steps[0].statementCx!;
    const msgs = data.findForm!.options.map((_, k) => (k === data.findForm!.correct ? null : checkStatementCx(data, { ...emptyStatementCxState(data), formPick: k }).form?.message));
    expect(msgs.filter(Boolean).length).toBe(3);
    for (const m of msgs) if (m) expect(m).not.toMatch(/^Look at the pattern/);
  });
  it('generated near-miss forms never contradict themselves or repeat up to swapping an "or"', () => {
    const canon = (t: string) => t.replace(/^(\w+) or (\w+)$/, (_m, x: string, y: string) => [x, y].sort().join(' or '));
    for (const f of STATEMENT_FORMS) {
      for (const seed of ['a', 'b', 'c', 'd', 'e', 'f']) {
        const o = formOptions(statementFormArgument(f), seed);
        expect(o, f.id).not.toBeNull();
        const seen = new Set<string>();
        for (const opt of o!.options) {
          const lines = [...opt.premises, opt.conclusion];
          const key = lines.map(canon).join('|');
          expect(seen.has(key), `${f.id} duplicate ${key}`).toBe(false);
          seen.add(key);
          const c = parseStatement(opt.conclusion)!;
          if (c.kind === 'lit') for (const p of opt.premises.map((x) => parseStatement(x)!)) if (p.kind === 'lit') expect(p.a.letter === c.a.letter && p.a.not !== c.a.not, `${f.id}: ${lines.join('. ')}`).toBe(false);
        }
      }
    }
  });
});

describe('lesson integration', () => {
  it('compiles the sample with no warnings, and passing every step guarantees the floor under generous grading', () => {
    const l = sample();
    expect(l.steps.map((s) => s.task)).toEqual(['counterexample', 'cases', 'counterexample', 'cases', 'counterexample', 'cases']);
    expect(l.warnings ?? []).toEqual([]);
    expect(scoreFloor(l)).toBe(100);
  });
  it('saves and restores progress, in saved data and in suspend data', () => {
    const l = sample();
    const d = l.steps[1].cases!;
    let s = emptyCasesState(d);
    s.cells[0] = 1;
    s = checkCases(d, s).state;
    const cx = l.steps[0].statementCx!;
    const c = { ...emptyStatementCxState(cx), picks: statementKeyAnswer(cx).picks, formPick: cx.findForm!.correct, right: [true, false, false] };
    const p = { ...freshProgress(), stepIndex: 1, activity: [c, s, null, null, null, null], maps: [freshProgress().maps[0], freshProgress().maps[0]], scores: [0.5, 0, null, null, null, null], misses: [0, 0, 0, 0, 0, 0], quiz: [null, null, null, null, null, null] };
    expect(validProgress(JSON.parse(JSON.stringify(p)))?.activity?.[1]).toMatchObject({ kind: 'cases' });
    const back = decodeProgress(l, encodeProgress(l, p));
    expect(back?.activity?.[1]).toEqual(normalizeCases(d, s));
    expect(back?.activity?.[0]).toEqual(normalizeStatementCx(cx, c));
  });
  it('mode, premises and terms rules for cases steps', () => {
    const step = (extra: string) => lesson(`  - task: cases\n    instructions: i\n${extra}`);
    const ok = '    terms: { P: a | not a, Q: b | not b }\n    premises: ["If P then Q", "Q"]\n    conclusion: P\n';
    expect(err(step(ok))).toBe('');
    expect(err(step(ok + '    mode: draw\n'))).toMatch(/fill or read/);
    expect(err(step(ok.replace(/    terms.*\n/, '')))).toMatch(/terms/);
    expect(err(step(ok + '    groups: { A: x }\n'))).not.toBe('');
  });
});
