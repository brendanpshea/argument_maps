import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { canCheckCount, canCheckVenn, checkCount, checkVenn, countFraction, countPassed, emptyCountState, emptyVennState, normalizeCount, normalizeVenn, vennFraction, vennPassed } from '../grading/activity';
import { buildCountStep } from '../groups/countStep';
import { checkValidity, parseArgument, regionsFor } from '../groups/model';
import { adjacent, buildVennStep, gradeVennDiagram, gradeVennVerdict, keyAnswer, parsePlace, placeId, regionLabel } from '../groups/vennStep';
import { renderStudentVenn, vennLayout } from '../groups/vennTargets';
import type { CountState, Lesson, VennState } from '../model/types';
import { freshProgress, resetKeepingCredit, validProgress } from '../storage/progress';
import { activityCredit, ESCAPE, lessonScore, scoreFloor, vennWeights } from '../storage/score';
import { decodeProgress, encodeProgress, lessonKey } from '../storage/suspend';
import { compileLesson } from './compile';

const lessonsDir = join(__dirname, '../../lessons');
const sampleSource = readFileSync(join(lessonsDir, 'sample-venn.yaml'), 'utf8');
const sample = (): Lesson => compileLesson(sampleSource, 'sample-venn.yaml');

const lessonWith = (step: string, extra = '') => `id: t\ntitle: T\n${extra}\nsteps:\n${step}`;
const venn = (body: string) => `  - task: venn\n    instructions: i\n${body}`;
const AB = '    groups: { A: wizards | wizard, B: people who own a hat | person who owns a hat }\n';
const ABC = '    groups: { A: wizards | wizard, B: hat-owners | hat-owner, C: cats | cat }\n';

describe('venn compile: the key is computed', () => {
  const l = sample();
  it('computes shading, the mark and the verdict for the sample steps', () => {
    const [valid, invalid, read] = l.steps.map((s) => s.venn!);
    expect(valid.shaded).toEqual(['A']);
    expect(valid.mark).toEqual(['A&B']);
    expect(valid.valid).toBe(true);
    expect(invalid.mark).toEqual(['B', 'A&B']);
    expect(placeId(invalid.mark!, invalid.groups)).toBe('B|A&B');
    expect(invalid.valid).toBe(false);
    expect(read.mode).toBe('read');
    expect(read.mark).toEqual(['A&B&C']);
    expect(read.valid).toBe(true);
    expect(l.steps[3].count).toMatchObject({ count: 17, of: 20, strength: 'strong', placedIn: 'A', target: 'B' });
  });

  it('agrees with the checker on every small argument about two groups', () => {
    const statements = ['All A are B', 'All B are A', 'No A are B', 'x is an A', 'x is a B', 'x is not an A', 'x is not a B'];
    let built = 0;
    for (const p1 of statements)
      for (const p2 of statements)
        for (const c of statements) {
          const r = buildVennStep({ mode: 'draw', groups: { A: 'as | a', B: 'bs | b' }, individual: 'Zed', premises: [p1, p2], conclusion: c });
          // Contradictions and the like are errors; everything built must match the checker.
          expect(r.error ?? '').not.toMatch(/^internal/);
          if (!r.data) continue;
          built++;
          const parsed = parseArgument([p1, p2], c).argument!;
          expect(r.data.valid).toBe(checkValidity(parsed).kind === 'valid');
        }
    expect(built).toBeGreaterThan(100);
  });
});

describe('venn compile errors', () => {
  const bad = (body: string, pattern: RegExp) => expect(() => compileLesson(lessonWith(venn(body)))).toThrow(pattern);
  it('rejects statements a Venn diagram cannot draw', () => {
    bad(`${AB}    premises: ["Some A are B"]\n    conclusion: "All A are B"`, /"some" and "most" belong in a count step/);
    bad(`${AB}    premises: ["Most A are B"]\n    conclusion: "All A are B"`, /count step/);
    bad(`${AB}    individual: Zed\n    premises: ["All A are B", "x is an A"]\n    conclusion: "x is probably a B"`, /likelihood/);
    bad(`${AB}    premises: ["Every A is B"]\n    conclusion: "All A are B"`, /cannot read/);
  });
  it('rejects groups and individuals that do not fit', () => {
    bad(`${AB}    premises: ["All A are C"]\n    conclusion: "All A are B"`, /group C/);
    bad(`    groups: { A: wizards }\n    premises: ["All A are A"]\n    conclusion: "All A are A"`, /two or three groups/);
    bad(`${AB}    premises: ["All A are B", "x is an A"]\n    conclusion: "x is a B"`, /no `individual`/);
    bad(`${AB}    individual: Zed\n    premises: ["All A are B"]\n    conclusion: "All A are B"`, /no statement is about it/);
    bad(`${AB}    individual: Zed\n    premises: ["All A are B"]\n    conclusion: "x is a B"`, /no premise places it/);
    bad(`${ABC}    premises: ["All A are B"]\n    conclusion: "All A are B"`, /group C is defined but no statement uses it/);
  });
  it('rejects premises that contradict each other or empty a group', () => {
    bad(`${AB}    individual: Zed\n    premises: ["x is an A", "x is not an A"]\n    conclusion: "x is a B"`, /contradict/);
    bad(`${AB}    premises: ["All A are B", "No A are B"]\n    conclusion: "No A are B"`, /nothing in wizards/);
    bad(`${AB}    individual: Zed\n    premises: ["All A are B", "No A are B", "x is an A"]\n    conclusion: "x is a B"`, /nothing in wizards/);
  });
  it('rejects a mark the diagram cannot place on a region or one line', () => {
    // x is an A with three groups and nothing else: four regions.
    bad(`${ABC}    individual: Zed\n    premises: ["x is an A", "No B are C"]\n    conclusion: "x is an A"`, /cannot place it/);
  });
  it('checks hints, and fields that belong to other steps', () => {
    bad(`${AB}    premises: ["All A are B"]\n    conclusion: "All A are B"\n    hints: { p2: nope }`, /not p1 to p1 or verdict/);
    bad(`${AB}    premises: ["All A are B"]\n    conclusion: "All A are B"\n    dots: { A: 1 }`, /only applies to count steps/);
    bad(`    premises: ["All A are B"]\n    conclusion: "All A are B"`, /needs `groups`/);
    bad(`${AB}    premises: ["All A are B"]\n    conclusion: "All A are B"\n    passage: "{{a|A}}"`, /no passage/);
    expect(() => compileLesson(lessonWith(`  - instructions: i\n    passage: "{{a|A}} so {{b|B}}"\n    groups: { A: x }\n    answer: { conclusion: b, relations: [{ type: support, from: [a], to: b }] }`))).toThrow(/only apply to venn, count, counterexample and world steps/);
  });
});

describe('count compile errors', () => {
  const count = (body: string) => lessonWith(`  - task: count\n    instructions: i\n${AB}    individual: Friday\n    dots: { "A&B": 17, A: 3, B: 2, out: 4 }\n    premises: ["Most A are B", "x is an A"]\n    conclusion: "x is probably a B"\n${/ask:/.test(body) ? '' : '    ask: [count]\n'}${body}`);
  const bad = (body: string, pattern: RegExp) => expect(() => compileLesson(count(body))).toThrow(pattern);
  it('compiles the basic step', () => {
    expect(compileLesson(count('')).steps[0].count).toMatchObject({ count: 17, of: 20 });
  });
  it('checks the asked parts and their keys', () => {
    bad('    ask: [count, strength]', /give the key/);
    bad('    strength: strong', /`ask` does not include strength/);
    bad('    ask: [count, weaken]', /give a `weaken:` question/);
    bad('    weaken: { options: [{ text: a, correct: true }, { text: b }] }', /does not include weaken/);
    bad('    ask: [count, weaken]\n    weaken: { options: [{ text: a }, { text: b }] }', /no `correct` option/);
    bad('    ask: [count, count]', /twice/);
    bad('    hints: { weaken: x }', /not asked/);
  });
  it('checks the picture and the argument', () => {
    expect(() => compileLesson(count('').replace('"A&B": 17', '"A&B": 1'))).toThrow(/not true of the dots/);
    expect(() => compileLesson(count('').replace('"x is probably a B"', '"All A are B"'))).toThrow(/"probably" claim/);
    expect(() => compileLesson(count('').replace('"x is an A"', '"x is a B"'))).toThrow(/cannot be worked out/);
    expect(() => compileLesson(count('').replace('B: 2, out: 4', 'B: 2, C: 4'))).toThrow(/not a region/);
    expect(() => compileLesson(count('').replace('    individual: Friday\n', ''))).toThrow(/needs an `individual`/);
    expect(() => compileLesson(count('').replace('Most A are B', 'Some A are B').replace('"A&B": 17, A: 3, B: 2, out: 4', '"A&B": 0, A: 3, B: 2, out: 4'))).toThrow(/not true of the dots/);
  });
});

describe('places and names', () => {
  const groups = ['A', 'B', 'C'] as const;
  it('neighbouring regions differ in one group', () => {
    expect(adjacent('A', 'A&B')).toBe(true);
    expect(adjacent('A', 'B')).toBe(false);
    expect(adjacent('out', 'A&B&C')).toBe(false);
    expect(placeId(['A&B', 'B'], [...groups])).toBe('B|A&B');
    expect(parsePlace('a&b | b', [...groups])).toEqual(['B', 'A&B']);
    expect(parsePlace('A|B', [...groups])).toBeNull();
    expect(parsePlace('A&Z', [...groups])).toBeNull();
  });
  it.each([
    [['A', 'B'] as const, { A: 'wizards', B: 'people who own a hat' }],
    [['A', 'B', 'C'] as const, { A: 'ferries on the winter timetable', B: 'ferries from Pier 2', C: 'ferries that stop at the island' }],
  ])('every region and every line has a place in the picture (%j)', (gs, plural) => {
    const vl = vennLayout([...gs], { plural, x: 'the Scarecrow' });
    expect(vl.missing).toEqual([]);
    const all = regionsFor([...gs]);
    const lines = all.flatMap((a, i) => all.slice(i + 1).filter((b) => adjacent(a, b)));
    expect(vl.targets.filter((t) => t.kind === 'region')).toHaveLength(all.length);
    expect(vl.targets.filter((t) => t.kind === 'line')).toHaveLength(lines.length);
    expect(new Set(vl.targets.map((t) => t.label)).size).toBe(vl.targets.length);
    // The picture renders with any mark and shading, without throwing.
    for (const t of vl.targets) expect(renderStudentVenn(vl, { shaded: all, mark: t.id, uid: 'u', names: { plural, x: 'the Scarecrow' } })).toContain('<polygon');
  });
  it('names regions in words', () => {
    const names = { plural: { A: 'wizards', B: 'hat-owners', C: 'cats' } };
    expect(regionLabel('A', ['A', 'B'], names)).toBe("inside the 'wizards' circle only");
    expect(regionLabel('A&B', ['A', 'B'], names)).toBe('inside both circles');
    expect(regionLabel('out', ['A', 'B'], names)).toBe('outside both circles');
    expect(regionLabel('A&B', ['A', 'B', 'C'], names)).toBe("inside the 'wizards' and 'hat-owners' circles, but outside the 'cats' circle");
    expect(regionLabel('A&B&C', ['A', 'B', 'C'], names)).toBe('inside all three circles');
    const vl = vennLayout(['A', 'B'], { plural: { A: 'wizards', B: 'hat-owners' }, x: 'Zed' });
    expect(vl.byId.get('B|A&B')!.label).toBe("on the edge of the 'wizards' circle, inside the 'hat-owners' circle (could be in or out of 'wizards')");
    expect(vl.byId.get('out|A')!.label).toBe("on the edge of the 'wizards' circle, outside the 'hat-owners' circle (could be in or out of 'wizards')");
  });
});

describe('venn grading: what is off first', () => {
  const [valid, invalid, read] = sample().steps.map((s) => s.venn!);
  const noMark = { mark: null };
  it('says the part to shade, by premise, using the group names', () => {
    const f = gradeVennDiagram(valid, { shaded: [], mark: 'A&B' });
    expect(f.right).toBe(false);
    expect(f.message).toBe('Premise 1 says all wizards are people who own a hat. So the part of the wizards circle outside the people who own a hat circle is empty. Shade it.');
    expect(f.focus).toBeUndefined();
  });
  it('shows one correct piece after two wrong checks', () => {
    expect(gradeVennDiagram(valid, { shaded: [], ...noMark }, true).focus).toEqual({ kind: 'shade', region: 'A' });
    expect(gradeVennDiagram(valid, { shaded: ['A'], mark: 'A' }, true).focus).toEqual({ kind: 'mark', id: 'A&B' });
    expect(gradeVennDiagram(valid, { shaded: ['A', 'B'], mark: 'A&B' }, true).focus).toEqual({ kind: 'clear', region: 'B' });
  });
  it('names a part shaded that the premises say nothing about', () => {
    expect(gradeVennDiagram(valid, { shaded: ['A', 'B'], mark: 'A&B' }).message).toMatch(/^You shaded a part the premises say nothing about: inside the 'people who own a hat' circle only\. .*tap it again to clear it/);
  });
  it('asks for the mark, and explains it by premise', () => {
    expect(gradeVennDiagram(valid, { shaded: ['A'], ...noMark }).message).toMatch(/^Now place the mark for the Scarecrow\. Premise 2 says the Scarecrow is a wizard/);
    // Inside the shaded (empty) part.
    expect(gradeVennDiagram(valid, { shaded: ['A'], mark: 'A' }).message).toMatch(/shaded parts are empty/);
    // On a line next to the shaded part.
    expect(gradeVennDiagram(valid, { shaded: ['A'], mark: 'A|A&B' }).message).toMatch(/on the edge of a part you shaded/);
    // The wrong side.
    expect(gradeVennDiagram(valid, { shaded: ['A'], mark: 'B' }).message).toBe(
      'Premise 2 says the Scarecrow is a wizard. So the mark has to be completely inside the wizards circle, not on its line or on the other side.',
    );
  });
  it('says the mark goes on the line when the premises do not say which side', () => {
    const f = gradeVennDiagram(invalid, { shaded: ['A'], mark: 'B' });
    expect(f.message).toBe("Premise 2 says the Scarecrow is a person who owns a hat, but not whether the Scarecrow is a wizard. The premises don't put the Scarecrow on one side of the wizards line, so the mark goes on the line.");
    expect(gradeVennDiagram(invalid, { shaded: ['A'], mark: 'B|A&B' })).toEqual({ right: true });
    // The wrong line.
    expect(gradeVennDiagram(invalid, { shaded: ['A'], mark: 'out|B' }).right).toBe(false);
  });
  it('accepts the key, and the mark written either way round', () => {
    for (const d of [valid, invalid, read]) expect(gradeVennDiagram(d, keyAnswer(d)).right).toBe(true);
    expect(gradeVennDiagram(invalid, { shaded: ['A'], mark: 'A&B|B' }).right).toBe(true);
  });
  it('uses the author\'s messages where there are some', () => {
    const d = buildVennStep({ mode: 'draw', groups: { A: 'wizards | wizard', B: 'hat-owners | hat-owner' }, individual: 'Zed', premises: ['All A are B', 'x is a B'], conclusion: 'x is an A', hints: { p1: 'P1 custom', p2: 'P2 custom', verdict: 'V custom' } }).data!;
    expect(gradeVennDiagram(d, { shaded: [], mark: null }).message).toBe('P1 custom');
    expect(gradeVennDiagram(d, { shaded: ['A'], mark: 'B' }).message).toBe('P2 custom');
    expect(gradeVennVerdict(d, 'valid').message).toBe('V custom');
  });
  it('grades the verdict, and looks at the picture', () => {
    expect(gradeVennVerdict(invalid, 'invalid').right).toBe(true);
    expect(gradeVennVerdict(invalid, 'valid').message).toBe('Your picture is right. Now look again: is the Scarecrow shown inside the wizards circle, or only on its line?');
    expect(gradeVennVerdict(read, 'invalid').message).toBe('Look again at the picture: is the 7:10 shown inside the ferries that stop at the island circle, or only on its line?');
    expect(gradeVennVerdict(invalid, 'valid', true).message).toMatch(/Hint: The conclusion counts as shown only if the mark is completely inside/);
    expect(gradeVennVerdict(invalid, null).right).toBe(false);
  });
  it('asks whether the part is shaded when the conclusion is an "all" or "no"', () => {
    const d = buildVennStep({ mode: 'draw', groups: { A: 'wizards | wizard', B: 'hat-owners | hat-owner', C: 'cats | cat' }, premises: ['All A are B', 'All B are C'], conclusion: 'All A are C' }).data!;
    expect(d.valid).toBe(true);
    expect(gradeVennVerdict(d, 'invalid').message).toBe('Your picture is right. Now look again: are all the parts of the wizards circle outside the cats circle shaded in your picture?');
    // Two parts to shade for one premise in a three-circle picture.
    expect(gradeVennDiagram(d, { shaded: [], mark: null }).message).toMatch(/^Premise 1 says all wizards are hat-owners\. So the parts of the wizards circle outside the hat-owners circle are empty\. Shade them \(inside the 'wizards' circle only; inside the 'wizards' and 'cats' circles, but outside the 'hat-owners' circle\)\.$/);
  });
});

describe('venn check: parts lock, tries are counted, the verdict waits for the picture', () => {
  const l = sample();
  const d = l.steps[1].venn!;
  const state = (over: Partial<VennState>): VennState => ({ ...emptyVennState(d), ...over });
  it('judges the diagram first, then the verdict, and counts misses per part', () => {
    const s0 = state({ shaded: [], mark: null, verdict: 'invalid' });
    expect(canCheckVenn(emptyVennState(d))).toBe(false);
    const c1 = checkVenn(d, s0);
    expect(c1.state.misses).toEqual([1, 0]);
    expect(c1.diagram?.message).toMatch(/^Premise 1/);
    expect(c1.verdict).toBeUndefined();
    expect(c1.diagram?.focus).toBeUndefined();
    const c2 = checkVenn(d, c1.state);
    expect(c2.state.misses).toEqual([2, 0]);
    expect(c2.diagram?.focus).toEqual({ kind: 'shade', region: 'A' });
    // A right picture locks, with the verdict still to come.
    const c3 = checkVenn(d, { ...c2.state, shaded: ['A'], mark: 'B|A&B', verdict: 'valid' });
    expect(c3.state.right).toEqual([true, false]);
    expect(c3.state.misses).toEqual([2, 1]);
    expect(c3.verdict?.message).toMatch(/^Your picture is right/);
    expect(vennFraction(d, c3.state)).toBeCloseTo(2 / 3);
    expect(vennPassed(c3.state)).toBe(false);
    const c4 = checkVenn(d, { ...c3.state, verdict: 'invalid' });
    expect(vennPassed(c4.state)).toBe(true);
    expect(vennFraction(d, c4.state)).toBe(1);
    expect(c4.state.misses).toEqual([2, 1]);
  });
  it('lets the student check without a drawing only for the verdict question', () => {
    expect(canCheckVenn({ ...emptyVennState(d), verdict: 'valid' })).toBe(true);
  });
  it('read mode: the diagram is always the key and only the verdict is asked', () => {
    const r = l.steps[2].venn!;
    const s = normalizeVenn(r, undefined);
    expect(s.shaded).toEqual(r.shaded);
    expect(s.mark).toBe('A&B&C');
    expect(s.right).toEqual([false]);
    const wrong = checkVenn(r, { ...s, verdict: 'invalid' });
    expect(wrong.state.misses).toEqual([1]);
    expect(wrong.verdict?.message).toMatch(/^Look again at the picture/);
    expect(vennPassed(checkVenn(r, { ...s, verdict: 'valid' }).state)).toBe(true);
  });
  it('fits saved state to the step', () => {
    const odd = normalizeVenn(d, { kind: 'venn', shaded: ['A', 'Z'], mark: 'A|B', verdict: 'maybe', right: [true, 0], misses: [-1, 3] });
    expect(odd.shaded).toEqual(d.shaded); // the picture was right, so it is the key
    expect(odd.mark).toBe('B|A&B');
    expect(odd.verdict).toBeNull();
    expect(odd.right).toEqual([true, false]);
    expect(odd.misses).toEqual([0, 3]);
    expect(normalizeVenn(d, { kind: 'count' })).toEqual(emptyVennState(d));
  });
});

describe('count grading', () => {
  const d = sample().steps[3].count!;
  it('says which circle to count in, and that the diamond is not counted', () => {
    expect(checkCount(d, { ...emptyCountState(d), picks: [17, 0, 1] }).feedback[0]).toEqual({ right: true, messages: [] });
    const wrong = (n: number, direct = false) => {
      const s: CountState = { ...emptyCountState(d), picks: [n, 0, 1], misses: [direct ? 1 : 0, 0, 0] };
      return checkCount(d, s).feedback[0]!.messages[0];
    };
    expect(wrong(20)).toMatch(/every dot in the gale mornings circle/);
    expect(wrong(26)).toMatch(/every dot in the picture/);
    expect(wrong(19)).toMatch(/all the dots in the mornings the ferry stays in port circle/);
    expect(wrong(3)).toMatch(/other group of dots/);
    expect(wrong(5)).toMatch(/Count inside the gale mornings circle only.*Friday is not one of the dots/);
    expect(wrong(5, true)).toMatch(/Hint: the dots where the two circles overlap/);
  });
  it('gives the automatic strength hints, for strong and for weak', () => {
    const strong = checkCount(d, { ...emptyCountState(d), picks: [17, 1, 1] }).feedback[1]!;
    expect(strong.messages[0]).toBe('17 of 20 is most of them: would it be surprising if Friday were one of the other 3?');
    const w = buildCountStep({ groups: { A: 'players | player', B: 'goalkeepers | goalkeeper' }, individual: 'Charles', dots: { 'A&B': 4, A: 16, B: 1 }, premises: ['Most A are B', 'x is an A'], conclusion: 'x is probably a B', ask: ['strength'], strength: 'weak' });
    // "Most A are B" is false for these dots, so the premise is rejected: use a true one.
    expect(w.error).toMatch(/not true of the dots/);
    const w2 = buildCountStep({ groups: { A: 'players | player', B: 'goalkeepers | goalkeeper' }, individual: 'Charles', dots: { 'A&B': 4, A: 16, B: 1 }, premises: ['Some A are B', 'x is an A'], conclusion: 'x is probably a B', ask: ['strength'], strength: 'weak' }).data!;
    expect(checkCount(w2, { ...emptyCountState(w2), picks: [0] }).feedback[0]!.messages[0]).toBe('Only 4 of the 20 dots in the circle Charles is in are goalkeepers. Would it be surprising if Charles were one of the other 16?');
  });
  it('overrides messages with hints, and grades the weaken question like a quiz question', () => {
    const o = buildCountStep({ groups: { A: 'a | a1', B: 'b | b1' }, individual: 'Q', dots: { 'A&B': 3, A: 1, B: 1 }, premises: ['Most A are B', 'x is an A'], conclusion: 'x is probably a B', ask: ['count', 'strength'], strength: 'strong', hints: { count: 'COUNT', strength: 'STRENGTH' } }).data!;
    const f = checkCount(o, { ...emptyCountState(o), picks: [9, 1] }).feedback;
    expect(f.map((x) => x!.messages)).toEqual([['COUNT'], ['STRENGTH']]);
    const weak = d.weaken!;
    const wrongIndex = weak.options.findIndex((x) => !x.correct && x.why);
    expect(checkCount(d, { ...emptyCountState(d), picks: [17, 0, wrongIndex] }).feedback[2]!.messages).toEqual([weak.options[wrongIndex].why]);
  });
  it('locks right parts, counts misses per part and scores each part', () => {
    const s1 = checkCount(d, { ...emptyCountState(d), picks: [20, 0, d.weaken!.options.findIndex((x) => x.correct)] });
    expect(s1.state.right).toEqual([false, true, true]);
    expect(s1.state.misses).toEqual([1, 0, 0]);
    expect(canCheckCount({ ...emptyCountState(d), picks: [null, 0, 0] })).toBe(false);
    const s2 = checkCount(d, { ...s1.state, picks: [17, 1, 0] });
    expect(countPassed(s2.state)).toBe(true);
    expect(countFraction(s1.state)).toBeCloseTo(2 / 3);
    expect(s2.state.misses).toEqual([1, 0, 0]);
    expect(normalizeCount(d, { kind: 'count', picks: [1.5, 7, 99], right: [true, true, true], misses: [1, 'x', 2] })).toEqual({ kind: 'count', picks: [null, null, null], right: [false, false, false], misses: [1, 0, 2] });
  });
});

describe('scoring of venn and count steps', () => {
  const l = sample();
  const progress = (misses: number[][], scores = l.steps.map(() => 1 as number | null)) => ({
    scores,
    misses: l.steps.map(() => 0),
    activity: l.steps.map((s, i) => ({ ...(s.task === 'venn' ? emptyVennState(s.venn!) : emptyCountState(s.count!)), misses: misses[i] }) as VennState | CountState),
  });
  it('weighs the diagram 2 and the verdict 1; read mode 1', () => {
    expect(vennWeights('draw')).toEqual([2, 1]);
    expect(vennWeights('read')).toEqual([1]);
  });
  it('earns full credit with no wrong checks, and loses a part\'s credit by its own tries', () => {
    expect(lessonScore(l, progress([[0, 0], [0, 0], [0], [0, 0, 0]]))).toBe(100);
    // Generous: like a map step, full credit once passed, however many checks.
    expect(lessonScore(l, progress([[1, 1], [1, 1], [1], [1, 1, 1]]))).toBe(100);
    expect(activityCredit([2, 1], [3, 0], 'generous')).toBe(1);
    expect(activityCredit([2, 1], [30, 30], 'generous')).toBe(1);
    expect(activityCredit([2, 1], [2, 0], 'strict')).toBeCloseTo((2 * 0.64 + 1) / 3);
    expect(activityCredit([1], [1], 'strict')).toBeCloseTo(0.8);
  });
  it('earns nothing until the step is passed, and has a floor', () => {
    expect(lessonScore(l, progress([[0, 0], [0, 0], [0], [0, 0, 0]], [1, 1, null, 2 / 3]))).toBe(50);
    expect(scoreFloor(l)).toBe(100);
    expect(scoreFloor({ ...l, grading: 'strict' })).toBeLessThan(5);
  });
  it('a venn step has no escape (no map to reveal)', () => {
    expect(ESCAPE.hintAfter).toBe(2);
  });
});

describe('venn and count state survives reload and SCORM', () => {
  const l = sample();
  const d2 = l.steps[2].venn!;
  const work = () => {
    const a: VennState = { kind: 'venn', shaded: ['A'], mark: 'B|A&B', verdict: 'valid', right: [true, false], misses: [2, 1] };
    const b: VennState = { ...normalizeVenn(d2, undefined), verdict: 'valid', right: [true], misses: [0] };
    const k: CountState = { kind: 'count', picks: [17, 1, null], right: [true, false, false], misses: [0, 2, 0] };
    return { ...freshProgress(), stepIndex: 3, maps: l.steps.map(() => ({ nodes: [], relations: [] })), scores: [1, 2 / 3, 1, 1 / 3], misses: [0, 0, 0, 0], quiz: [null, null, null, null], activity: [null, a, b, k], completed: false };
  };
  it('round-trips through SCORM suspend data', () => {
    const p = work();
    const back = decodeProgress(l, encodeProgress(l, p))!;
    expect(back.activity![1]).toEqual(p.activity[1]);
    expect(back.activity![2]).toEqual(p.activity[2]);
    expect(back.activity![3]).toEqual(p.activity[3]);
    expect(back.activity![0]).toBeNull();
    expect(encodeProgress(l, p).length).toBeLessThan(900);
  });
  it('round-trips through saved progress validation', () => {
    const p = work();
    expect(validProgress(JSON.parse(JSON.stringify(p)))!.activity).toEqual(p.activity);
    expect(validProgress({ ...p, activity: [{ kind: 'venn', shaded: 3 }] })).toBeNull();
    expect(validProgress({ ...p, activity: [null, { kind: 'count', picks: [1], right: [true, false], misses: [0, 0] }] })).toBeNull();
    const old = { ...p } as Partial<typeof p>;
    delete old.activity;
    expect(validProgress(old)!.activity).toBeUndefined();
  });
  it('a reset keeps the wrong tries and clears the work', () => {
    const r = resetKeepingCredit(work());
    expect(r.activity![1]).toEqual({ kind: 'venn', shaded: [], mark: null, verdict: null, right: [false, false], misses: [2, 1] });
    expect(r.activity![3]).toEqual({ kind: 'count', picks: [null, null, null], right: [false, false, false], misses: [0, 2, 0] });
  });
  it('rejects data saved for a different shape of step', () => {
    const p = work();
    const text = encodeProgress(l, p);
    const other = compileLesson(sampleSource.replace('ask: [count, strength, weaken]', 'ask: [count, strength]').replace(/    weaken:[\s\S]*?    explain: >-\n      Of the 20/, '    explain: >-\n      Of the 20'), 'x');
    expect(lessonKey(other)).not.toBe(lessonKey(l));
    expect(decodeProgress(other, text)).toBeNull();
  });
  it('reads suspend data written before these steps existed', () => {
    const old = compileLesson(readFileSync(join(lessonsDir, 'butler.yaml'), 'utf8'), 'butler.yaml');
    const p = { ...freshProgress(), maps: [{ nodes: [], relations: [] }] };
    const v4 = JSON.parse(encodeProgress(old, p)) as unknown[];
    // Version 3 had no activity entry.
    const v3 = [3, ...v4.slice(1, 9), ...v4.slice(10)];
    expect(decodeProgress(old, JSON.stringify(v3))!.scores).toEqual([null]);
  });
});
