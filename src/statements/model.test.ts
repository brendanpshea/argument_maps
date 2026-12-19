import { describe, expect, it } from 'vitest';
import { allCases, caseWords, checkValidity, formatStatement, parseStatement, rulesOut, truth, type Statement } from './model';

const s = (t: string): Statement => {
  const r = parseStatement(t);
  expect(r, t).not.toBeNull();
  return r!;
};
const verdict = (premises: string[], conclusion: string) => checkValidity(premises.map(s), s(conclusion));

describe('statement forms', () => {
  it('reads every surface form, any case for the logical words, and rejects the rest', () => {
    for (const t of ['P', 'Not P', 'If P then Q', 'P only if Q', 'P or Q', 'If P then not Q', 'Not P or Q', 'If not P then Q', 'If P then R', 'R or S']) expect(formatStatement(s(t.toLowerCase().replace(/\b([pqrs])\b/g, (c) => c.toUpperCase())))).toBe(formatStatement(s(t)));
    expect(formatStatement(s('if not P then Q.'))).toBe('If not P then Q');
    expect(formatStatement(s('NOT p or Q'.replace('p', 'P')))).toBe('Not P or Q');
    for (const t of ['P and Q', 'If P', 'p', 'If P then T', 'Not not P', 'P or Q or R', '']) expect(parseStatement(t), t).toBeNull();
  });
  it('orders cases: both true, P only, Q only, neither; eight for three letters', () => {
    expect(allCases(['P', 'Q'])).toEqual([{ P: true, Q: true }, { P: true, Q: false }, { P: false, Q: true }, { P: false, Q: false }]);
    expect(allCases(['P', 'Q', 'R'])).toHaveLength(8);
    expect(allCases(['P', 'Q', 'R'])[1]).toEqual({ P: true, Q: true, R: false });
  });
  it('"If P then Q" and "P only if Q" are false only when P is true and Q false; "or" is inclusive', () => {
    expect(rulesOut(s('If P then Q'))).toEqual([{ P: true, Q: false }]);
    expect(rulesOut(s('P only if Q'))).toEqual([{ P: true, Q: false }]);
    expect(rulesOut(s('P or Q'))).toEqual([{ P: false, Q: false }]);
    expect(truth(s('P or Q'), { P: true, Q: true })).toBe(true);
    expect(rulesOut(s('Not P'))).toEqual([{ P: true }]);
    expect(rulesOut(s('If P then not Q'))).toEqual([{ P: true, Q: true }]);
  });
  it('gives the right verdict for the seven patterns', () => {
    expect(verdict(['If P then Q', 'P'], 'Q')).toEqual({ valid: true });
    expect(verdict(['If P then Q', 'Not Q'], 'Not P')).toEqual({ valid: true });
    expect(verdict(['If P then Q', 'Q'], 'P')).toEqual({ valid: false, counterexamples: [{ P: false, Q: true }] });
    expect(verdict(['If P then Q', 'Not P'], 'Not Q')).toEqual({ valid: false, counterexamples: [{ P: false, Q: true }] });
    expect(verdict(['P or Q', 'Not P'], 'Q')).toEqual({ valid: true });
    expect(verdict(['P or Q', 'P'], 'Not Q')).toEqual({ valid: false, counterexamples: [{ P: true, Q: true }] });
    expect(verdict(['If P then Q', 'If Q then R'], 'If P then R')).toEqual({ valid: true });
    expect(verdict(['P only if Q', 'Q'], 'P').valid).toBe(false);
  });
  it('describes a case in words, keeping names', () => {
    const key = { P: { text: 'You pass the theory test', denial: 'You do not pass' }, Q: { text: 'Bessie can book', denial: 'Bessie cannot book' } };
    expect(caseWords(key, ['P', 'Q'], { P: true, Q: false })).toBe('you pass the theory test, and Bessie cannot book');
  });
});
