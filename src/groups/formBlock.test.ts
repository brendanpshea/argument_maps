import { describe, expect, it } from 'vitest';
import { buildDeck } from '../diagram/deck';
import { parseForm, renderFormFigure } from './formBlock';
import { parseVenn, vennGeometry, renderVennSvg } from './venn';

const FORM = `A: things with peanuts | thing with peanuts
B: things banned from the sale | thing banned from the sale
x: James's tray of oat bars
form: All A are B | x is not an A | so: x is not a B
words: Everything with [A: peanuts in it] is [B: banned from the bake sale] | [x: James's tray of oat bars] has [A: no peanuts in it] | So [x: it] is [B: allowed]
new: A: cats / cat | B: animals / animal | x: this dog
truth: true | true | false
blanks: on`;

const ok = (src: string) => {
  const { block, errors } = parseForm(src);
  expect(errors).toEqual([]);
  return block!;
};

describe('form grid', () => {
  it('has a row for each statement and a column for each version, with every term a chip carrying its letter', () => {
    const html = renderFormFigure(ok(FORM));
    for (const head of ['In its own words', 'Logical words kept', 'The form', 'New terms']) expect(html).toContain(head);
    expect(html.match(/<tr/g)).toHaveLength(1 + 3);
    // The chips carry their letters in every column: A appears in every statement that is about A.
    expect(html).toContain('<b class="chip-letter">A</b><span class="chip-text">peanuts in it</span>');
    expect(html).toContain('<b class="chip-letter">B</b><span class="chip-text">things banned from the sale</span>');
    expect(html).toContain('<b class="chip-letter">x</b><span class="chip-text">this dog</span>');
    expect(html).toContain('<span class="chip-text">cats</span>');
    expect(html).toContain('this dog</span></span><strong class="form-logic"> is not a </strong><span class="chip chip-A"><b class="chip-letter">A</b><span class="chip-text">cat</span>');
  });
  it('reveals the columns left to right by click, and the blanks before the letters', () => {
    const html = renderFormFigure(ok(FORM));
    expect(html).toContain('class="form-head fragment" data-fragment-index="1"');
    expect(html).toContain('data-fragment-index="3"');
    expect(html).toContain('chip-blank');
    // "The form" is column 3 (index 2): its blank boxes show with it, and the letters come on the next click.
    expect(html).toMatch(/form-slot-on fragment" data-fragment-index="3"/);
  });
  it('with "reveal: click" starts empty: the first column and the row labels come on click 1, and every later click moves one along', () => {
    const plain = renderFormFigure(ok(FORM));
    const html = renderFormFigure(ok(`${FORM}\nreveal: click`));
    // By default the first column and the row labels are there from the start.
    expect(plain).toContain('<th scope="col" class="form-head">In its own words</th>');
    expect(plain).toContain('<th scope="row" class="form-row">Premise 1</th>');
    expect(html).toContain('<th scope="col" class="form-head fragment" data-fragment-index="1">In its own words</th>');
    expect(html).toContain('<th scope="row" class="form-row fragment" data-fragment-index="1">Premise 1</th>');
    expect(html).toContain('<th scope="col" class="form-head fragment" data-fragment-index="4">New terms</th>');
    // The blank boxes come with "The form" on click 3, their letters on click 4; the counterexample note with the last column.
    expect(html).toMatch(/form-slot-on fragment" data-fragment-index="4"/);
    expect(html).toContain('class="form-counter fragment" data-fragment-index="4"');
    expect(html).not.toMatch(/class="form-cell[^"]*"(?! data-fragment-index)/);
    expect(parseForm(`${FORM}\nreveal: later`).errors.join('\n')).toMatch(/"reveal:" is "click"/);
  });
  it('tags the new sentences, and says when the tags make a counterexample', () => {
    const html = renderFormFigure(ok(FORM));
    expect(html).toContain('form-truth form-false');
    expect(html).toContain('True premises, false conclusion: a counterexample to the form');
    expect(renderFormFigure(ok(FORM.replace('true | true | false', 'true | true | true')))).not.toContain('counterexample to the form');
  });
  it('works with only the generated columns', () => {
    const html = renderFormFigure(ok('A: a | a\nB: b | b\nform: All A are B | so: All A are B'));
    expect(html).not.toContain('In its own words');
    expect(html).not.toContain('New terms');
    expect(html).toContain('Logical words kept');
  });
  it('sets the logical words in bold after the speaker\'s own words, and takes the author\'s wording of the middle column from "tidy:"', () => {
    const html = renderFormFigure(ok(FORM));
    // The speaker's own words stay plain; the generated middle column, the form and the new terms put their logical words in bold.
    expect(html).toContain('<td class="form-cell form-col-words">Everything with <span class="chip chip-A">');
    expect(html).toMatch(/form-col-allno[^>]*><strong class="form-logic">All <\/strong>/);
    expect(html).toMatch(/form-col-new[^>]*><strong class="form-logic">All <\/strong>/);
    const tidy = renderFormFigure(ok(`${FORM}\ntidy: All [A: things with peanuts] are [B: banned] | [x: James's tray] is not [A: a thing with peanuts] | So [x: it] is not [B: banned]`));
    expect(tidy).toMatch(/form-col-allno[^>]*><strong class="form-logic">All <\/strong><span class="chip chip-A"><b class="chip-letter">A<\/b><span class="chip-text">things with peanuts<\/span>/);
    expect(tidy).not.toContain('<span class="chip-text">things banned from the sale</span>');
    // "The form" stays canonical, whatever the tidy wording.
    expect(tidy).toMatch(/form-col-form[^>]*>.*?<strong class="form-logic">All <\/strong>/);
    const bad = parseForm(`${FORM}\ntidy: All [A: things with peanuts] are banned | x | y`).errors.join('\n');
    expect(bad).toMatch(/sentence 1 does not mark B/);
    expect(parseForm(`${FORM}\ntidy: one | two`).errors.join('\n')).toMatch(/"tidy:" has 2 sentences/);
  });
  it('reports errors', () => {
    const bad = (src: string, re: RegExp) => expect(parseForm(src).errors.join('\n')).toMatch(re);
    bad(FORM.replace('x: James\'s tray of oat bars\n', ''), /no "x: name" line/);
    bad(FORM.replace('form: All A are B | x is not an A | so: x is not a B', 'form: All A are D | so: All A are B'), /cannot read/);
    bad(FORM.replace(' | so: x is not a B', ''), /last "so:/);
    bad(FORM.replace(' | So [x: it] is [B: allowed]', ''), /"words:" has 2 sentences but the form has 3/);
    bad(FORM.replace('true | true | false', 'true | false'), /"truth:" has 2 values/);
    bad(FORM.replace('[B: allowed]', 'allowed'), /does not mark B/);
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
