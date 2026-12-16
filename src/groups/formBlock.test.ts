import { describe, expect, it } from 'vitest';
import { buildDeck } from '../diagram/deck';
import { parseForm, renderFormFigure } from './formBlock';
import { parseVenn, vennGeometry, renderVennSvg } from './venn';

const FORM = `A: things with peanuts | thing with peanuts
B: things banned from the sale | thing banned from the sale
x: James's tray of oat bars
form: All A are B | x is not an A | so: x is not a B
new: A: cats / cat | B: animals / animal | x: this dog
truth: true | true | false
blanks: on`;

const TIDY = "tidy: Every [A: thing with peanuts] is [B: banned] | [x: James's tray] is not [A: a thing with peanuts] | So [x: it] is not [B: banned]";

const ok = (src: string) => {
  const { block, errors } = parseForm(src);
  expect(errors).toEqual([]);
  return block!;
};

describe('form grid', () => {
  it('has three columns (logical words marked, the form, a counterexample) and never the plain argument, which goes above the grid', () => {
    const html = renderFormFigure(ok(FORM));
    expect(html.match(/<th scope="col"/g)).toHaveLength(3);
    for (const head of ['Logical words marked', 'The form', 'A counterexample']) expect(html).toContain(head);
    expect(html).not.toMatch(/In plain English|In its own words/);
    expect(html.match(/<tr/g)).toHaveLength(1 + 3);
    expect(html).toContain('<b class="chip-letter">B</b><span class="chip-text">things banned from the sale</span>');
    expect(html).toContain('<b class="chip-letter">x</b><span class="chip-text">this dog</span>');
    expect(html).toContain('this dog</span></span> <strong class="form-logic">is not a</strong> <span class="chip chip-A"><b class="chip-letter">A</b><span class="chip-text">cat</span>');
    // A "words:" line would repeat the argument inside the grid: it is an error.
    expect(parseForm(`${FORM}\nwords: a | b | c`).errors.join('\n')).toMatch(/"words:" was removed/);
  });
  it('starts empty and reveals the columns left to right, one per click, the blanks before the letters', () => {
    const html = renderFormFigure(ok(FORM));
    expect(html).toContain('<th scope="col" class="form-head fragment" data-fragment-index="1">Logical words marked</th>');
    expect(html).toContain('<th scope="row" class="form-row fragment" data-fragment-index="1">Premise 1</th>');
    expect(html).not.toMatch(/class="form-cell[^"]*"(?! data-fragment-index)/);
    // "The form" comes on click 2 with blank boxes; its letters and the last column on click 3, the note with the last column.
    expect(html).toMatch(/form-slot-on fragment" data-fragment-index="3"/);
    expect(html).toContain('<th scope="col" class="form-head fragment" data-fragment-index="3">A counterexample</th>');
    expect(html).toContain('class="form-counter fragment" data-fragment-index="3"');
  });
  it('with "reveal: start" shows the first column from the start', () => {
    const html = renderFormFigure(ok(`${FORM}\nreveal: start`));
    expect(html).toContain('<th scope="col" class="form-head">Logical words marked</th>');
    expect(html).toContain('<th scope="row" class="form-row">Premise 1</th>');
    expect(parseForm(`${FORM}\nreveal: later`).errors.join('\n')).toMatch(/"reveal:" is "click"/);
  });
  it('tags the new sentences, and says when the tags make a counterexample', () => {
    const html = renderFormFigure(ok(FORM));
    expect(html).toContain('form-truth form-false');
    expect(html).toContain('True premises, false conclusion: a counterexample to the form');
    const plain = renderFormFigure(ok(FORM.replace('true | true | false', 'true | true | true')));
    expect(plain).not.toContain('counterexample');
    expect(plain).toContain('New content');
  });
  it('works with only the generated columns', () => {
    const html = renderFormFigure(ok('A: a | a\nB: b | b\nform: All A are B | so: All A are B'));
    expect(html.match(/<th scope="col"/g)).toHaveLength(2);
    expect(html).toContain('Logical words marked');
  });
  it('highlights the logical words in every column, and takes the marked wording from "tidy:"', () => {
    const html = renderFormFigure(ok(FORM));
    expect(html).toMatch(/form-col-allno[^>]*><strong class="form-logic">All<\/strong> /);
    expect(html).toMatch(/form-col-new[^>]*><strong class="form-logic">All<\/strong> /);
    const tidy = renderFormFigure(ok(`${FORM}\n${TIDY}`));
    expect(tidy).toMatch(/form-col-allno[^>]*><strong class="form-logic">Every<\/strong> <span class="chip chip-A"><b class="chip-letter">A<\/b><span class="chip-text">thing with peanuts<\/span>/);
    expect(tidy).not.toContain('<span class="chip-text">things banned from the sale</span>');
    // "The form" stays canonical, whatever the tidy wording.
    expect(tidy).toMatch(/form-col-form[^>]*><strong class="form-logic">All<\/strong>/);
  });
  it('reports errors', () => {
    const bad = (src: string, re: RegExp) => expect(parseForm(src).errors.join('\n')).toMatch(re);
    bad(FORM.replace('x: James\'s tray of oat bars\n', ''), /no "x: name" line/);
    bad(FORM.replace('form: All A are B | x is not an A | so: x is not a B', 'form: All A are D | so: All A are B'), /cannot read/);
    bad(FORM.replace(' | so: x is not a B', ''), /last "so:/);
    bad(`${FORM}\ntidy: one | two`, /"tidy:" has 2 sentences but the form has 3/);
    bad(`${FORM}\n${TIDY.replace('[B: banned]', 'banned')}`, /sentence 1 does not mark B/);
    bad(FORM.replace('true | true | false', 'true | false'), /"truth:" has 2 values/);
    bad(FORM.replace('new: A: cats / cat | B: animals / animal | x: this dog', 'new: A: cats / cat | x: this dog'), /give a new term for B/);
    bad(FORM.replace('\nblanks: on', '\nblanks: maybe'), /"on" or "off"/);
    bad(`${FORM}\nC: z`, /C is named, but no statement/);
    bad(FORM.replace('so: x is not a B', 'so: Some A are B'), /cannot read/);
  });
  it('is rendered in a deck, and a bad block is a deck error on its slide', () => {
    const deck = buildDeck('t', `# T\n\n---\n\n## S\n\n\`\`\`form\n${FORM}\n\`\`\`\n\n---\n\n## Bad\n\n\`\`\`form\nA: a\nform: All A are Z | so: All A are A\n\`\`\`\n`, () => undefined);
    expect(deck.markdown).toContain('class="argmap form-grid"');
    expect(deck.errors.length).toBeGreaterThan(0);
    expect(deck.errors.every((e) => e.slide === 3)).toBe(true);
    expect(deck.errors[0].slide).toBe(3);
    expect(deck.errors[0].message).toMatch(/form grid 2/);
  });
});

describe('venn case numbers', () => {
  const src = (extra = '') => `A: whales | whale\nB: mammals | mammal\nx: Bessie\npremises: All A are B | x is a B\nso: x is an A\n${extra}`;
  it('prints the numbers of the world table (1 = in all the groups, last = in none) in each region', () => {
    const { block, errors } = parseVenn(src('numbers: on'));
    expect(errors).toEqual([]);
    const g = vennGeometry(block!);
    expect(g.numbers.map((n) => [n.region, n.n])).toEqual([['A&B', 1], ['A', 2], ['B', 3], ['out', 4]]);
    expect(renderVennSvg(block!)).toContain('class="venn-case-number"');
  });
  it('prints nothing unless asked, and numbers eight regions for three groups', () => {
    expect(vennGeometry(parseVenn(src()).block!).numbers).toEqual([]);
    const three = parseVenn('A: a\nB: b\nC: c\npremises: All A are B | All B are C\nso: All A are C\nnumbers: on').block!;
    expect(vennGeometry(three).numbers.map((n) => n.n)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });
  it('a world table and a venn picture of the same argument number their cases alike', async () => {
    const { parseWorld, worldRows } = await import('./world');
    const w = parseWorld(src().replace('premises: All A are B | x is a B', 'premises: All A are B | x is a B')).block!;
    const regions = worldRows(w).map((r) => r.region);
    const g = vennGeometry(parseVenn(src('numbers: on')).block!);
    expect(g.numbers.map((n) => n.region)).toEqual(regions);
  });
});
