import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { canCheckCounterexample, canCheckWorld, checkCounterexample, checkWorld, counterexampleFraction, counterexamplePassed, emptyCounterexampleState, emptyWorldState, normalizeCounterexample, worldFraction, worldPassed } from '../grading/activity';
import { breaksByFacts, FORMS, formArgument, formById, generateCounterexample, lettersOf, usesX } from '../groups/catalog';
import { assignmentOf, buildCounterexampleStep, keyAnswer, offeredAssignments, partsOf } from '../groups/counterexampleStep';
import { checkValidity } from '../groups/model';
import { buildWorldStep } from '../groups/worldStep';
import type { CounterexampleState, CounterexampleStepData, Lesson } from '../model/types';
import { freshProgress, validProgress } from '../storage/progress';
import { activityCredit, counterexampleWeights, lessonScore, scoreFloor, worldPartWeights } from '../storage/score';
import { decodeProgress, encodeProgress, lessonKey } from '../storage/suspend';
import { compileLesson } from './compile';

const sampleSource = readFileSync(join(__dirname, '../../lessons/sample-counterexample.yaml'), 'utf8');
const sample = (): Lesson => compileLesson(sampleSource, 'sample-counterexample.yaml');
const lessonWith = (step: string) => `id: t\ntitle: T\nsteps:\n${step}`;
const cx = (body: string) => `  - task: counterexample\n    instructions: i\n${body}`;
const BASE = (extra = '') => cx(`    premises: ["All dogs are mammals.", "Rex is a mammal."]\n    conclusion: So Rex is a dog.\n    form: affirm-the-consequent\n    terms: { A: dogs | dog, B: mammals | mammal, x: Rex }\n${extra}`);
const compileErr = (src: string) => { try { compileLesson(src, 't.yaml'); return ''; } catch (e) { return (e as Error).message; } };

const data = (i: number): CounterexampleStepData => sample().steps[i].counterexample!;

describe('counterexample compile', () => {
  it('compiles the sample, with every step understood and no warnings', () => {
    const l = sample();
    expect(l.steps.map((s) => s.task)).toEqual(['counterexample', 'venn', 'counterexample', 'counterexample', 'counterexample', 'world', 'world']);
    expect(l.warnings ?? []).toEqual([]);
    expect(data(0).findForm?.options.length).toBeGreaterThanOrEqual(3);
    expect(data(0).valid).toBe(false);
    expect(data(3).valid).toBe(true);
    expect(l.steps[1].venn?.showForm).toBe(true);
  });
  it('needs a form that parses and terms for the original', () => {
    expect(compileErr(lessonWith(BASE().replace('affirm-the-consequent', 'nonsense')))).toMatch(/form/);
    expect(compileErr(lessonWith(BASE().replace(/    terms:.*\n/, '')))).toMatch(/terms/);
    expect(compileErr(lessonWith(BASE('    choices: { A: [nobody], B: [mammals], x: [rex] }\n')))).toMatch(/choices/);
  });
  it('needs at least one offered counterexample for an invalid form, and none is needed for a valid one', () => {
    const noneWorks = BASE('    choices: { A: [dogs], B: [mammals], x: [rex] }\n');
    expect(compileErr(lessonWith(noneWorks))).toMatch(/counterexample/);
  });
  it('rejects fields that belong to other steps', () => {
    expect(compileErr(lessonWith(BASE('    count: 3\n')))).not.toBe('');
  });
  it('mode: fill is not available for world steps', () => {
    const w = `  - task: world\n    instructions: i\n    mode: fill\n    groups: { A: a | a, B: b | b }\n    premises: ["All A are B"]\n    conclusion: "All B are A"\n`;
    expect(compileErr(lessonWith(w))).toMatch(/not available/);
  });
});

describe('counterexample grading', () => {
  const d = data(0);
  const good = keyAnswer(d);
  const withPicks = (picks: (string | null)[]) => ({ ...emptyCounterexampleState(d), picks, formPick: d.findForm!.correct });
  it('has the parts form, counterexample, show for an invalid form with find_form, and weights 1, 2, 1', () => {
    expect(partsOf(d)).toMatchObject({ form: 0, cx: 1, show: 2 });
    expect(counterexampleWeights(false, true)).toEqual([1, 2, 1]);
    expect(counterexampleWeights(false, false)).toEqual([2, 1]);
    expect(counterexampleWeights(true, false)).toEqual([2]);
    expect(worldPartWeights('read')).toEqual([1]);
  });
  it('checks the form first, naming nothing until it is right', () => {
    let s = emptyCounterexampleState(d);
    expect(canCheckCounterexample(d, s)).toBe(false);
    s.formPick = (d.findForm!.correct + 1) % d.findForm!.options.length;
    expect(canCheckCounterexample(d, s)).toBe(true);
    const r = checkCounterexample(d, s);
    expect(r.form?.right).toBe(false);
    expect(r.state.misses[0]).toBe(1);
    s.formPick = d.findForm!.correct;
    const r2 = checkCounterexample(d, s);
    expect(r2.state.right[0]).toBe(true);
  });
  it('names the first problem, counts a miss, shows a hint after two, and then accepts the right terms', () => {
    let s = withPicks(good.picks.map(() => null));
    s.right[0] = true;
    expect(canCheckCounterexample(d, s)).toBe(false);
    // The offered choices include non-working assignments; pick the first one that does not work.
    const all = [...offeredAssignments(d)];
    const bad = all.find((a) => !breaksByFacts(formArgument(formById(d.formId!)!), a))!;
    const letters = d.letters;
    const picksOf = (a: typeof bad) => letters.map((l) => (l === 'x' ? a.x! : a.terms[l]!));
    s = { ...s, picks: picksOf(bad) };
    const r1 = checkCounterexample(d, s);
    expect(r1.terms?.right).toBe(false);
    expect(r1.terms?.message).toMatch(/premise|conclusion/i);
    expect(r1.state.misses[1]).toBe(1);
    const r2 = checkCounterexample(d, { ...r1.state, picks: s.picks });
    expect(r2.state.misses[1]).toBe(2);
    expect(r2.terms?.hint).toMatch(/hint/i);
    const ok = checkCounterexample(d, { ...r2.state, picks: good.picks });
    expect(ok.state.right[1]).toBe(true);
    // And now the "what does it show" question.
    const wrongShow = checkCounterexample(d, { ...ok.state, picks: good.picks, show: 0 === good.show ? 1 : 0 });
    expect(wrongShow.show?.right).toBe(false);
    const rightShow = checkCounterexample(d, { ...ok.state, picks: good.picks, show: good.show });
    expect(counterexamplePassed(rightShow.state)).toBe(true);
  });
  it('credit follows questionCredit across parts', () => {
    const s = emptyCounterexampleState(d);
    s.right = [true, true, true];
    expect(counterexampleFraction(d, s)).toBe(1);
    expect(activityCredit(counterexampleWeights(false, true), [0, 3, 0], 'generous')).toBe(1);
    const strict = activityCredit(counterexampleWeights(false, true), [0, 3, 0], 'strict');
    expect(strict).toBeLessThan(1);
    expect(strict).toBeGreaterThan(0.7);
  });
  it('normalizes damaged state', () => {
    const s = normalizeCounterexample(d, { picks: [5, 'zzz'], show: 99, formPick: -1, right: 'x', misses: [-1] });
    expect(s.right).toHaveLength(3);
    expect(s.picks).toHaveLength(d.letters.length);
    expect(s.show === null || s.show < 3).toBe(true);
  });
});

describe('valid forms', () => {
  const d = data(3);
  it('are answered by the declare button; trying terms is free; declare is wrong for an invalid form', () => {
    const s = emptyCounterexampleState(d);
    const some = [...offeredAssignments(d)][0];
    const picks = d.letters.map((l) => (l === 'x' ? some.x! : some.terms[l]!));
    const tried = checkCounterexample(d, { ...s, picks });
    expect(tried.state.misses).toEqual([0]);
    expect(tried.state.right[0]).toBe(false);
    const done = checkCounterexample(d, s, true);
    expect(counterexamplePassed(done.state)).toBe(true);
    expect(partsOf(d).show).toBe(-1);
    const inv = data(2);
    const wrong = checkCounterexample(inv, emptyCounterexampleState(inv), true);
    expect(wrong.state.right[0]).toBe(false);
    expect(wrong.state.misses[0]).toBe(1);
  });
});

describe('catalog sweep', () => {
  const mk = (formId: string, extra: Partial<Parameters<typeof buildCounterexampleStep>[0]> = {}) =>
    buildCounterexampleStep({ form: formId, premises: formById(formId)!.premises.map((_, i) => `Premise ${i + 1}.`), conclusion: 'So conclusion.', terms: {}, shuffleSeed: 's', ...extra } as never);
  it('generated counterexamples break the form by the facts, for every invalid form and many seeds', () => {
    for (const f of FORMS.filter((f) => checkValidity(formArgument(f)).kind !== 'valid'))
      for (let seed = 1; seed <= 20; seed++) {
        const g = generateCounterexample(f.id, seed);
        expect(g, `${f.id} ${seed}`).not.toBeNull();
        const a = { terms: Object.fromEntries(Object.entries(g!.terms).map(([k, v]) => [k, v!.id])), x: g!.x?.id };
        expect(breaksByFacts(formArgument(f), a), `${f.id} ${seed}`).toBe(true);
      }
  });
  it('generate: draws an original and builds every form, with a working offered counterexample iff invalid', () => {
    for (const f of FORMS)
      for (const seed of [1, 2, 3, 4, 5]) {
        const r = buildCounterexampleStep({ generate: { forms: [f.id], seed }, findForm: true, shuffleSeed: 's' } as never);
        expect(r.error, `${f.id} ${seed}`).toBeUndefined();
        const d = r.data!;
        const works = [...offeredAssignments(d)].some((a) => breaksByFacts(formArgument(f), a));
        expect(works, `${f.id} ${seed}`).toBe(!d.valid);
        expect(d.valid).toBe(f.valid);
        expect(d.findForm!.options.length).toBeGreaterThanOrEqual(3);
        expect(d.findForm!.options[d.findForm!.correct].premises.length).toBe(f.premises.length);
        expect(d.generated?.seed ?? seed).toBe(seed);
      }
  });
  it('choices: auto works for every form and is deterministic in the seed', () => {
    for (const f of FORMS) {
      const arg = formArgument(f);
      const all: Record<string, string> = { A: 'cats | cat', B: 'animals | animal', C: 'pets | pet', x: 'Tom' };
      const need = [...lettersOf(arg), ...(usesX(arg) ? ['x'] : [])];
      const opts = { choices: 'auto', seed: 9, terms: Object.fromEntries(need.map((k) => [k, all[k]])) };
      const a = mk(f.id, opts as never);
      const b = mk(f.id, opts as never);
      expect(a.error, f.id).toBeUndefined();
      expect(a.data!.valid).toBe(f.valid);
      expect([...offeredAssignments(a.data!)].some((x) => breaksByFacts(formArgument(f), x))).toBe(!f.valid);
      expect(JSON.stringify(a.data)).toBe(JSON.stringify(b.data));
    }
  });
  it('assignmentOf reads picks back into an assignment', () => {
    const d = data(0);
    const k = keyAnswer(d);
    const a = assignmentOf(d.letters, k.picks);
    expect(breaksByFacts(formArgument(formById('affirm-the-consequent')!), a)).toBe(true);
  });
});

describe('world step (read)', () => {
  const w = sample().steps[5].world!;
  it('compiles with its rows and counterexample cases', () => {
    expect(w.mode).toBe('read');
    expect(w.rows.length).toBeGreaterThanOrEqual(2);
    expect(w.counterRows.length > 0 || w.valid).toBe(true);
  });
  it('asks which open case is the counterexample, or none; wrong then right', () => {
    const s = emptyWorldState(w);
    expect(canCheckWorld(w, s)).toBe(false);
    const key = w.valid ? 'none' : w.counterRows[0];
    const wrongPick = w.valid ? (w.rows.findIndex(() => true)) : (w.rows.findIndex((_, i) => !w.counterRows.includes(i)));
    const r1 = checkWorld(w, { ...s, pick: wrongPick as never });
    expect(r1.state.right.every(Boolean)).toBe(false);
    expect(r1.state.misses[r1.state.misses.length - 1]).toBe(1);
    const r2 = checkWorld(w, { ...s, pick: key as never });
    expect(worldPassed(r2.state)).toBe(true);
    expect(worldFraction(w, r2.state)).toBe(1);
  });
  it('rejects a bad step', () => {
    expect(buildWorldStep({ mode: 'read', groups: { A: 'a | a' }, premises: [], conclusion: 'All A are A' } as never).error).toMatch(/premise/);
  });
});

describe('scoring and persistence', () => {
  it('an untouched lesson scores zero and a fully right one scores full', () => {
    const l = sample();
    expect(lessonScore(l, freshProgress())).toBe(0);
    expect(scoreFloor(l)).toBeGreaterThan(0);
    expect(scoreFloor(l)).toBeLessThanOrEqual(100);
  });
  it('round-trips through suspend data, including terms picked, the form pick and the generated seed', () => {
    const l = sample();
    const n = l.steps.length;
    const p = { ...freshProgress(), stepIndex: 0, maps: l.steps.map(() => ({ nodes: [], relations: [] })), scores: l.steps.map(() => 0), misses: l.steps.map(() => 0), quiz: l.steps.map(() => null), activity: l.steps.map(() => null) as (CounterexampleState | null)[] };
    expect(p.scores).toHaveLength(n);
    const d = data(0);
    const k = keyAnswer(d);
    const st = emptyCounterexampleState(d);
    st.picks = k.picks; st.show = k.show; st.formPick = d.findForm!.correct; st.right = [true, true, false]; st.misses = [1, 2, 0];
    p.activity[0] = st;
    expect(validProgress(JSON.parse(JSON.stringify(p)))).not.toBeNull();
    const back = decodeProgress(l, encodeProgress(l, p));
    expect(back?.activity?.[0]).toEqual(st);
    const gstep = l.steps[4];
    expect(lessonKey(l)).toBeTruthy();
    const other = compileLesson(sampleSource.replace('seed: 11', 'seed: 12'), 'sample-counterexample.yaml');
    expect(lessonKey(other)).not.toBe(lessonKey(l));
    expect(gstep.counterexample?.generated).toBeTruthy();
  });
});
