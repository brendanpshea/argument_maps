import { describe, expect, it } from 'vitest';
import { outcomeLabel, shortOutcome } from './outcomeLabel';

const tag = (outcomes: number[], role: 'teach' | 'none' = 'teach') => ({ outcomes, role });
const list = ['Say what makes an argument valid: no counterexample.', 'Break an invalid step with a counterexample', 'Tell strong from weak'];

describe('outcome locator label', () => {
  it('names the outcome and its place in the list', () => {
    expect(outcomeLabel([tag([2])], list)).toBe('Outcome 2 of 3 · Break an invalid step with a counterexample');
    expect(outcomeLabel([tag([1])], list)).toBe('Outcome 1 of 3 · Say what makes an argument valid');
  });
  it('gives only numbers for several outcomes, and nothing for none', () => {
    expect(outcomeLabel([tag([1]), tag([2, 3])], list)).toBe('Outcomes 1, 2, 3');
    expect(outcomeLabel([tag([], 'none')], list)).toBeNull();
    expect(outcomeLabel([], list)).toBeNull();
  });
  it('copes with a missing list', () => {
    expect(outcomeLabel([tag([2])], [])).toBe('Outcome 2');
  });
  it('cuts long text at about 60 characters with an ellipsis', () => {
    const long = 'Explain in your own words why a single counterexample is enough to show that an argument form is invalid';
    const s = shortOutcome(long);
    expect(s.endsWith('…')).toBe(true);
    expect(s.length).toBeLessThanOrEqual(61);
  });
});
