import { describe, expect, it } from 'vitest';
import {
  allFact,
  anyAssignmentBreaks,
  breaksByFacts,
  CATEGORIES,
  FORMS,
  formArgument,
  formById,
  formIsValid,
  generateCounterexample,
  INDIVIDUALS,
  memberFact,
  noFact,
} from './catalog';
import { parseStatement } from './model';

const invalid = FORMS.filter((f) => !f.valid);
const valid = FORMS.filter((f) => f.valid);

describe('form catalog', () => {
  it('has the valid and invalid forms, and every one reads in the model grammar', () => {
    expect(valid.length).toBeGreaterThanOrEqual(5);
    expect(invalid.length).toBeGreaterThanOrEqual(8);
    for (const f of FORMS) for (const text of [...f.premises, f.conclusion]) expect(parseStatement(text), `${f.id}: ${text}`).not.toBeNull();
    expect(new Set(FORMS.map((f) => f.id)).size).toBe(FORMS.length);
  });
  it("labels each form valid or invalid as the model's checkValidity does", () => {
    for (const f of FORMS) expect(formIsValid(f), f.id).toBe(f.valid);
  });
});

describe('fact table', () => {
  const ids = CATEGORIES.map((k) => k.id);
  it('never settles a pair both ways', () => {
    for (const a of ids) {
      for (const b of ids) {
        if (allFact(a, b) === true) expect(noFact(a, b), `${a} ${b}`).not.toBe(true);
        if (noFact(a, b) === true) expect(allFact(a, b), `${a} ${b}`).not.toBe(true);
        if (noFact(a, b) === true) expect(noFact(b, a)).toBe(true);
      }
    }
  });
  it('leaves out the tempting non-facts', () => {
    expect(allFact('birds', 'flyers')).not.toBe(true);
    expect(allFact('flyers', 'birds')).toBe(false);
    expect(allFact('dogs', 'mammals')).toBe(true);
    expect(allFact('mammals', 'dogs')).toBe(false);
    expect(noFact('dogs', 'cats')).toBe(true);
    expect(allFact('rectangles', 'rhombuses')).toBe(false);
    expect(allFact('squares', 'rhombuses')).toBe(true);
  });
  it('gives each individual a consistent set of memberships', () => {
    for (const i of INDIVIDUALS) for (const k of ids) {
      const f = memberFact(i, k);
      if (f === false) expect(i.in.some((m) => m === k), `${i.id} ${k}`).toBe(false);
    }
    expect(memberFact(INDIVIDUALS.find((i) => i.id === 'bessie')!, 'animals')).toBe(true);
    expect(memberFact(INDIVIDUALS.find((i) => i.id === 'bessie')!, 'birds')).toBe(false);
  });
});

describe('generateCounterexample', () => {
  it('gives a counterexample for every invalid form, for several seeds, true by the facts', () => {
    for (const f of invalid) {
      for (const seed of [0, 1, 2, 3, 7, 42, 1000]) {
        const ce = generateCounterexample(f.id, seed);
        expect(ce, `${f.id} seed ${seed}`).not.toBeNull();
        const arg = formArgument(f);
        const assignment = { terms: Object.fromEntries(Object.entries(ce!.terms).map(([g, t]) => [g, t!.id])), x: ce!.x?.id };
        expect(breaksByFacts(arg, assignment), `${f.id} seed ${seed}`).toBe(true);
        expect(ce!.premises).toHaveLength(f.premises.length);
        expect(ce!.premises.join('')).not.toMatch(/\b[ABC]\b|\bx\b/);
        expect(new Set(Object.values(ce!.terms).map((t) => t!.id)).size).toBe(Object.keys(ce!.terms).length);
      }
    }
  });
  it('is deterministic by seed, and varies with it', () => {
    expect(generateCounterexample('converse', 5)).toEqual(generateCounterexample('converse', 5));
    const texts = new Set([...Array(12).keys()].map((s) => generateCounterexample('affirm-the-consequent', s)!.premises.join('/')));
    expect(texts.size).toBeGreaterThan(3);
  });
  it('writes sentences with the right articles and capitals', () => {
    for (const seed of [...Array(30).keys()]) {
      const ce = generateCounterexample('affirm-the-consequent', seed)!;
      for (const line of [...ce.premises, ce.conclusion]) {
        expect(line).toMatch(/^[A-Z]/);
        expect(line).not.toMatch(/\ban [^aeiouAEIOU]|\ba [aeiou](?!ni|se|nit)/);
      }
    }
    const ce = generateCounterexample('converse', 0)!;
    expect(ce.premises[0]).toMatch(/^All .+ are .+$/);
    expect(ce.conclusion).toMatch(/^All .+ are .+$/);
  });
  it('returns null for valid forms, and no assignment in the whole bank breaks one', () => {
    for (const f of valid) {
      expect(generateCounterexample(f.id, 1), f.id).toBeNull();
      expect(anyAssignmentBreaks(f), f.id).toBe(false);
    }
    expect(generateCounterexample('no-such-form', 1)).toBeNull();
    expect(formById('converse')?.valid).toBe(false);
  });
});
