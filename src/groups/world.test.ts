import { describe, expect, it } from 'vitest';
import { buildDeck } from '../diagram/deck';
import { parseWorld, renderWorldFigure, worldInvalid, worldRows } from './world';

const block = (src: string) => {
  const { block, errors } = parseWorld(src);
  expect(errors).toEqual([]);
  return block!;
};
const CONVERSE = `A: whales | whale
B: mammals | mammal
x: Bessie the cow
premises: All A are B @1 | x is a B @2
so: x is an A @3
examples: A B: a blue whale | B: a cow | : a pebble`;

describe('world table', () => {
  it('has a row for every in/out combination, in-all first and in-none last', () => {
    const rows = worldRows(block(CONVERSE));
    expect(rows.map((r) => r.region)).toEqual(['A&B', 'A', 'B', 'out']);
    const three = worldRows(block('A: a\nB: b\nC: c\npremises: All A are B\nso: All B are C'));
    expect(three.map((r) => r.region)).toEqual(['A&B&C', 'A&B', 'A&C', 'A', 'B&C', 'B', 'C', 'out']);
  });
  it('evaluates each statement per row, as the Venn diagram shades regions', () => {
    const rows = worldRows(block(CONVERSE));
    expect(rows.map((r) => r.premises[0])).toEqual([true, false, true, true]); // All A are B: false only in A-not-B
    expect(rows.map((r) => r.premises[1])).toEqual([true, false, true, false]); // x is a B
    expect(rows.map((r) => r.conclusion)).toEqual([true, true, false, false]); // x is an A
    expect(rows.map((r) => r.kind)).toEqual(['fine', 'out', 'counter', 'out']);
    expect(rows[2].example).toBe('a cow');
    expect(worldInvalid(block(CONVERSE))).toBe(true);
  });
  it('"No A are B" is false only in the A-and-B rows; a valid argument has no counterexample row', () => {
    const b = block('A: a\nB: b\nx: Rex\npremises: No A are B | x is an A\nso: x is not a B');
    expect(worldRows(b).map((r) => r.premises[0])).toEqual([false, true, true, true]);
    expect(worldInvalid(b)).toBe(false);
    expect(renderWorldFigure(b)).toContain('No row has every premise true and the conclusion false: valid');
  });
  it('agrees with the validity checker on an all/all chain', () => {
    expect(worldInvalid(block('A: a\nB: b\nC: c\npremises: All A are B | All B are C\nso: All A are C'))).toBe(false);
    expect(worldInvalid(block('A: a\nB: b\nC: c\npremises: All A are B | All C are B\nso: All A are C'))).toBe(true);
  });
  it('reveals columns by click, and the flags and verdict with the conclusion', () => {
    const html = renderWorldFigure(block(CONVERSE));
    expect(html).toContain('data-fragment-index="2"');
    expect(html).toContain('data-fragment-index="3"');
    expect(html).toContain('counterexample');
    expect(html).toContain('A row with every premise true and the conclusion false: invalid');
  });
  it('verdict: off hides the flags and the verdict', () => {
    const html = renderWorldFigure(block(`${CONVERSE}\nverdict: off`));
    expect(html).not.toContain('counterexample');
    expect(html).not.toContain('invalid');
  });
  it('reports errors', () => {
    expect(parseWorld('A: a\npremises: All A are D').errors.join()).toMatch(/cannot read/);
    expect(parseWorld('A: a\nB: b\npremises: x is an A\nso: All A are B').errors.join()).toMatch(/no "x: name"/);
    expect(parseWorld('A: a\nB: b\nx: Rex\npremises: All A are B').errors.join()).toMatch(/no statement is about x/);
    expect(parseWorld('A: a\nB: b\npremises: Some A are B').errors.join()).toMatch(/Some/);
    expect(parseWorld('A: a\nB: b\npremises: All A are C').errors.join()).toMatch(/group C/);
    expect(parseWorld('A: a\nB: b\npremises: All A are B\nthings: a: A').errors.join()).toMatch(/not part of a world block/);
    expect(parseWorld('A: a\nB: b\npremises: All A are B\nexamples: C: z').errors.join()).toMatch(/names a group/);
  });
  it('rejects an argument the table cannot show faithfully (checker disagrees)', () => {
    const { errors } = parseWorld('A: a\nB: b\nx: Rex\npremises: x is a B\nso: All A are B');
    expect(errors.join()).toMatch(/validity checker/);
  });
  it('is rendered in a deck, and a bad block is a deck error on its slide', () => {
    const deck = buildDeck('t', `# T\n\n---\n\n## S\n\n\`\`\`world\n${CONVERSE}\n\`\`\`\n\n---\n\n## Bad\n\n\`\`\`world\nA: a\npremises: All A are Z\n\`\`\`\n`, () => undefined);
    expect(deck.markdown).toContain('class="argmap world"');
    expect(deck.errors).toHaveLength(1);
    expect(deck.errors[0].slide).toBe(3);
    expect(deck.errors[0].message).toMatch(/world table 2/);
  });
});
