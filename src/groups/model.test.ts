import { describe, expect, it } from 'vitest';
import {
  acceptable,
  breaks,
  describeRegion,
  checkValidity,
  findCounterexample,
  isInductive,
  likelihood,
  formatStatement,
  isValid,
  parseArgument,
  parseRegion,
  parseStatement,
  regionsFor,
  statementText,
  truth,
  type Argument,
  type GroupId,
  type Picture,
} from './model';

const arg = (...texts: string[]): Argument => {
  const { argument, error } = parseArgument(texts.slice(0, -1), texts[texts.length - 1]);
  expect(error).toBeUndefined();
  return argument!;
};
const st = (t: string) => parseStatement(t)!;
const pic = (groups: GroupId[], dots: Record<string, number>, x?: string): Picture => ({ groups, dots, x });

describe('parsing statements', () => {
  it.each([
    ['All A are B', { kind: 'all', a: 'A', b: 'B' }],
    ['No B are C', { kind: 'no', a: 'B', b: 'C' }],
    ['Some A are B', { kind: 'some', a: 'A', b: 'B' }],
    ['Some A are not B', { kind: 'someNot', a: 'A', b: 'B' }],
    ['Most C are A', { kind: 'most', a: 'C', b: 'A' }],
    ['x is an A', { kind: 'isA', g: 'A' }],
    ['x is a B', { kind: 'isA', g: 'B' }],
    ['x is not an A', { kind: 'isNotA', g: 'A' }],
    ['x is not a C', { kind: 'isNotA', g: 'C' }],
    ['x is A', { kind: 'isA', g: 'A' }],
    ['  all A  are B.  ', { kind: 'all', a: 'A', b: 'B' }],
  ])('reads %s', (text, expected) => expect(parseStatement(text)).toEqual(expected));

  it.each(['All A are not B', 'Most A are not B', 'All a are b', 'All A are D', 'Every A is B', 'y is an A', 'x is a', ''])('rejects "%s"', (text) =>
    expect(parseStatement(text)).toBeNull(),
  );

  it('writes statements back in standard form', () => {
    for (const t of ['All A are B', 'No A are C', 'Some B are C', 'Some A are not B', 'Most A are B', 'x is an A', 'x is a B', 'x is not an A', 'x is not a C'])
      expect(formatStatement(st(t))).toBe(t);
  });

  it('reads regions', () => {
    expect(parseRegion('a & b', ['A', 'B'])).toBe('A&B');
    expect(parseRegion('B&A', ['A', 'B'])).toBe('A&B');
    expect(parseRegion('OUT', ['A', 'B'])).toBe('out');
    expect(parseRegion('C', ['A', 'B'])).toBeNull();
    expect(parseRegion('A&A', ['A', 'B'])).toBeNull();
    expect(regionsFor(['A', 'B'])).toEqual(['out', 'A', 'B', 'A&B']);
    expect(regionsFor(['A', 'B', 'C'])).toHaveLength(8);
  });

  it('writes statements with the real names', () => {
    const names = { plural: { A: 'cats', B: 'animals' }, singular: { B: 'animal' }, x: 'Dinah' };
    expect(statementText(st('All A are B'), names)).toBe('All cats are animals');
    expect(statementText(st('Some A are not B'), names)).toBe('Some cats are not animals');
    expect(statementText(st('x is a B'), names)).toBe('Dinah is an animal');
    expect(statementText(st('x is not a B'), names)).toBe('Dinah is not an animal');
    expect(statementText(st('x is an A'), names)).toBe('Dinah is one of the cats');
    expect(describeRegion('A&B', ['A', 'B', 'C'], { plural: { A: 'cats', B: 'animals', C: 'pets' } })).toBe('in cats and animals, not in pets');
    expect(describeRegion('out', ['A', 'B'], { plural: {} })).toBe('outside all groups');
  });
});

describe('truth of each statement kind', () => {
  // A: 3 in A only, 2 in A&B.  B: 4 in B only.  C: 0.  out: 1.
  const p = pic(['A', 'B'], { A: 3, 'A&B': 2, B: 4, out: 1 }, 'A&B');
  it('all', () => {
    expect(truth(st('All A are B'), p)).toBe(false);
    expect(truth(st('All A are B'), pic(['A', 'B'], { 'A&B': 2, B: 1 }))).toBe(true);
    expect(truth(st('All B are A'), p)).toBe(false);
  });
  it('no', () => {
    expect(truth(st('No A are B'), p)).toBe(false);
    expect(truth(st('No A are B'), pic(['A', 'B'], { A: 2, B: 2 }))).toBe(true);
  });
  it('some', () => {
    expect(truth(st('Some A are B'), p)).toBe(true);
    expect(truth(st('Some A are B'), pic(['A', 'B'], { A: 2, B: 2 }))).toBe(false);
  });
  it('some are not', () => {
    expect(truth(st('Some A are not B'), p)).toBe(true);
    expect(truth(st('Some A are not B'), pic(['A', 'B'], { 'A&B': 2 }))).toBe(false);
  });
  it('most: more than half', () => {
    expect(truth(st('Most A are B'), p)).toBe(false); // 2 of 5
    expect(truth(st('Most A are B'), pic(['A', 'B'], { 'A&B': 3, A: 2 }))).toBe(true); // 3 of 5
    expect(truth(st('Most A are B'), pic(['A', 'B'], { 'A&B': 2, A: 2 }))).toBe(false); // exactly half
    expect(truth(st('Most A are B'), pic(['A', 'B'], { 'A&B': 17, A: 3, B: 9 }))).toBe(true); // 17 of 20
  });
  it('x is / is not', () => {
    expect(truth(st('x is an A'), p)).toBe(true);
    expect(truth(st('x is a B'), p)).toBe(true);
    expect(truth(st('x is not an A'), p)).toBe(false);
    expect(truth(st('x is not an A'), { ...p, x: 'B' })).toBe(true);
    expect(truth(st('x is an A'), { ...p, x: 'out' })).toBe(false);
    expect(truth(st('x is an A'), pic(['A', 'B'], { A: 1 }))).toBe(false);
  });
  it('works with three groups', () => {
    const q = pic(['A', 'B', 'C'], { 'A&B&C': 1, 'A&C': 2, B: 1 });
    expect(truth(st('All A are C'), q)).toBe(true);
    expect(truth(st('All A are B'), q)).toBe(false);
    expect(truth(st('Some B are not C'), q)).toBe(true);
    expect(truth(st('Most A are B'), q)).toBe(false); // 1 of 3
  });
});

describe('acceptable pictures', () => {
  it('needs a member in every group', () => {
    expect(acceptable(pic(['A', 'B'], { A: 1, B: 1 }))).toBe(true);
    expect(acceptable(pic(['A', 'B'], { A: 1 }))).toBe(false);
    expect(acceptable(pic(['A', 'B'], { 'A&B': 1 }))).toBe(true);
    expect(acceptable(pic(['A', 'B'], { out: 5 }))).toBe(false);
  });
  it('counts x as a member of its regions', () => {
    expect(acceptable(pic(['A', 'B'], { A: 1 }, 'B'))).toBe(true);
    expect(acceptable(pic(['A', 'B'], { A: 1 }, 'out'))).toBe(false);
  });
  it('a picture that makes the premises true and the conclusion false is a counterexample only if acceptable', () => {
    const a = arg('All A are B', 'Some A are B'); // conclusion false when A is empty
    expect(breaks(a, pic(['A', 'B'], { B: 1 }))).toBe(false);
    expect(isValid(a)).toBe(true);
  });
});

/** Every form in course/outlines/u04.md ("The forms"), and the classics. */
const CASES: [string, string[], boolean][] = [
  ['x is an A / all A are B (passport rule)', ['All A are B', 'x is an A', 'x is a B'], true],
  ['affirming the consequent (thieves wear gloves)', ['All A are B', 'x is a B', 'x is an A'], false],
  ['Barbara', ['All A are B', 'All B are C', 'All A are C'], true],
  ['Celarent', ['No B are C', 'All A are B', 'No A are C'], true],
  ['no A are B; x is an A; x is not a B', ['No A are B', 'x is an A', 'x is not a B'], true],
  ['all A are B, no C are A, so no C are B', ['All A are B', 'No C are A', 'No C are B'], false],
  ['most A are B; x is an A; so x is a B', ['Most A are B', 'x is an A', 'x is a B'], false],
  ['most A are B; x is a B; so x is an A', ['Most A are B', 'x is a B', 'x is an A'], false],
  ['all A are B, all C are B, so all A are C', ['All A are B', 'All C are B', 'All A are C'], false],
  ['all A are B, so some A are B (non-empty groups)', ['All A are B', 'Some A are B'], true],
  ['all A are B, so all B are A (converse)', ['All A are B', 'All B are A'], false],
  ['some A are B, so some B are A', ['Some A are B', 'Some B are A'], true],
  ['no A are B, so no B are A', ['No A are B', 'No B are A'], true],
  ['some A are B, so all A are B', ['Some A are B', 'All A are B'], false],
  ['some A are not B, so some A are B', ['Some A are not B', 'Some A are B'], false],
  ['Darii', ['All B are C', 'Some A are B', 'Some A are C'], true],
  ['Ferio', ['No B are C', 'Some A are B', 'Some A are not C'], true],
  ['Darapti (valid when groups are non-empty)', ['All B are C', 'All B are A', 'Some A are C'], true],
  ['undistributed middle: all A are B, all C are B, so some A are C', ['All A are B', 'All C are B', 'Some A are C'], false],
  ['some A are B, some B are C, so some A are C', ['Some A are B', 'Some B are C', 'Some A are C'], false],
  ['all A are B, x is not a B, so x is not an A (contraposition)', ['All A are B', 'x is not a B', 'x is not an A'], true],
  ['all A are B, x is not an A, so x is not a B (denying the antecedent)', ['All A are B', 'x is not an A', 'x is not a B'], false],
  ['no A are B, x is a B, so x is not an A', ['No A are B', 'x is a B', 'x is not an A'], true],
  ['no A are B, all C are B, so no C are A', ['No A are B', 'All C are B', 'No C are A'], true],
  ['all A are B, most B are C, so most A are C', ['All A are B', 'Most B are C', 'Most A are C'], false],
  ['most A are B, all B are C, so most A are C', ['Most A are B', 'All B are C', 'Most A are C'], true],
  ['all A are B, so most A are B', ['All A are B', 'Most A are B'], true],
  ['most A are B, so some A are B', ['Most A are B', 'Some A are B'], true],
  ['most A are B, so all A are B', ['Most A are B', 'All A are B'], false],
  ['most A are B, most B are C, so most A are C', ['Most A are B', 'Most B are C', 'Most A are C'], false],
  ['premises that conflict prove anything', ['All A are B', 'Some A are not B', 'No A are B'], true],
  ['three groups: all A are B, all B are C, x is an A, so x is a C', ['All A are B', 'All B are C', 'x is an A', 'x is a C'], true],
  ['every A seen so far is B, so all A are B (as "some A are B, so all A are B")', ['Some A are B', 'All A are B'], false],
];

describe('validity', () => {
  it.each(CASES)('%s', (_name, texts, valid) => {
    const a = arg(...texts);
    expect(isValid(a)).toBe(valid);
    const c = findCounterexample(a);
    expect(c === null).toBe(valid);
  });

  it('every counterexample really breaks its argument, ', () => {
    for (const [, texts, valid] of CASES) {
      if (valid) continue;
      const a = arg(...texts);
      const c = findCounterexample(a)!;
      expect(breaks(a, c), texts.join('; ')).toBe(true);
      expect(acceptable(c)).toBe(true);
      for (const s of a.premises) expect(truth(s, c)).toBe(true);
      expect(truth(a.conclusion, c)).toBe(false);
    }
  });

  it('finds the counterexample to affirming the consequent: x in B outside A', () => {
    const c = findCounterexample(arg('All A are B', 'x is a B', 'x is an A'))!;
    expect(c.x).toBe('B');
    expect(c.dots).toEqual({ 'A&B': 1 });
  });

  it('a "most" counterexample puts x in A outside B, with more of A in B', () => {
    const c = findCounterexample(arg('Most A are B', 'x is an A', 'x is a B'))!;
    expect(c.x).toBe('A');
    expect(truth(st('Most A are B'), c)).toBe(true);
    expect(c.dots['A&B']).toBeGreaterThanOrEqual(1);
    expect(c.dots['A&B']).toBeGreaterThan(c.dots.A ?? 0);
  });

  it('0–3 dots per region gives the same verdicts as 0–4 for the forms with "most"', () => {
    for (const [, texts] of CASES.filter(([, t]) => t.some((s) => s.startsWith('Most')) && !t.some((s) => s.startsWith('x') ) )) {
      const a = arg(...texts);
      expect(isValid(a, 4) === isValid(a)).toBe(true);
    }
    for (const texts of [['Most A are B', 'x is an A', 'x is a B'], ['Most A are B', 'x is a B', 'x is an A']]) {
      const a = arg(...texts);
      expect(isValid(a, 4)).toBe(false);
    }
  });

  it('0–1 dots per region gives the same verdicts as 0–2 for the non-"most" forms', () => {
    for (const [, texts] of CASES.filter(([, t]) => !t.some((s) => s.startsWith('Most')))) {
      const a = arg(...texts);
      expect(isValid(a, 2) === isValid(a)).toBe(true);
    }
  });

  it('reports an unreadable statement', () => {
    expect(parseArgument(['All A are B', 'Every A is B'], 'x is a B').error).toBe('cannot read "Every A is B"');
    expect(parseArgument(['All A are B'], 'x is Q').error).toBe('cannot read "x is Q"');
  });
});

describe('"probably"', () => {
  it('reads and writes "x is probably a B" and "x is probably not a B"', () => {
    expect(st('x is probably a B')).toEqual({ kind: 'isA', g: 'B', probably: true });
    expect(st('x is probably not an A')).toEqual({ kind: 'isNotA', g: 'A', probably: true });
    expect(formatStatement(st('x is probably not an A'))).toBe('x is probably not an A');
    expect(statementText(st('x is probably a B'), { plural: { B: 'ports' }, singular: { B: 'port' }, x: 'Friday' })).toBe('Friday is probably a port');
    expect(statementText(st('x is probably not a B'), { plural: { B: 'ports' }, x: 'Friday' })).toBe('Friday is probably not one of the ports');
  });
  it('has no truth value', () => {
    expect(() => truth(st('x is probably a B'), pic(['A', 'B'], { 'A&B': 1 }, 'A&B'))).toThrow(/likelihood/);
  });
  it('counts the dots in A that are in B (x not counted), or outside B for "probably not"', () => {
    const p = pic(['A', 'B'], { 'A&B': 17, A: 3, B: 2, out: 4 }, 'A&B');
    expect(likelihood(st('x is probably a B'), [st('x is an A')], p)).toEqual({ count: 17, of: 20 });
    expect(likelihood(st('x is probably not a B'), [st('x is an A')], p)).toEqual({ count: 3, of: 20 });
    expect(likelihood(st('x is probably an A'), [st('x is a B')], p)).toEqual({ count: 17, of: 19 });
    expect(likelihood(st('x is probably a B'), [st('All A are B')], p)).toBeNull();
    expect(likelihood(st('x is probably a B'), [st('x is a B')], p)).toBeNull();
    expect(likelihood(st('x is an A'), [st('x is an A')], p)).toBeNull();
  });
  it('is inductive: flagged by parseArgument, not checked for validity', () => {
    const parsed = parseArgument(['Most A are B', 'x is an A'], 'x is probably a B');
    expect(parsed.error).toBeUndefined();
    expect(parsed.inductive).toBe(true);
    expect(isInductive(parsed.argument!)).toBe(true);
    expect(checkValidity(parsed.argument!)).toEqual({ kind: 'inductive' });
    expect(() => isValid(parsed.argument!)).toThrow(/inductive/);
    expect(() => findCounterexample(parsed.argument!)).toThrow(/inductive/);
    const plain = parseArgument(['All A are B', 'x is an A'], 'x is a B');
    expect(plain.inductive).toBe(false);
    expect(checkValidity(plain.argument!)).toEqual({ kind: 'valid' });
    expect(checkValidity(parseArgument(['All A are B', 'x is a B'], 'x is an A').argument!).kind).toBe('invalid');
  });
});
