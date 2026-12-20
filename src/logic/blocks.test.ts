import { describe, expect, it } from 'vitest';
import { buildDeck } from '../diagram/deck';
import { reportDeck } from '../diagram/deckReport';
import { growTree, parseTree, renderTreeFigure, treeSize, treeExtent } from './treeBlock';
import { parseTruthTable, renderTruthTableFigure } from './truthTableBlock';
import { paths, verdict } from './tree';

const tree = (src: string) => {
  const r = parseTree(src);
  expect(r.errors).toEqual([]);
  return r.block!;
};
const table = (src: string) => {
  const r = parseTruthTable(src);
  expect(r.errors).toEqual([]);
  return r.block!;
};
const LEAK = `P: there is a leak under our road | there is no leak under our road
Q: all our water bills go up
premises: IF P THEN Q "If there were a leak, all our bills would go up" | Q "Our bills have gone up"
so: P "So there is a leak"`;

describe('truthtable block', () => {
  const SRC = `P: you pass | you do not pass
Q: I buy you dinner
columns: P AND Q @1 | P OR Q @2 | IF P THEN Q @3
mark: IF P THEN Q: 2`;
  it('draws four rows in the fixed order with T and F that differ by more than colour, and clicks for columns', () => {
    const html = renderTruthTableFigure(table(SRC));
    expect((html.match(/<tr class="tt-row/g) ?? []).length).toBe(4);
    expect(html).toContain('data-fragment-index="1"');
    expect(html).toContain('data-fragment-index="3"');
    expect(html).toContain('class="tt-f"');
    expect(html).toContain('<span class="visually-hidden">false</span>');
    expect(html).toContain('<span class="visually-hidden">true</span>');
    expect(html).toContain('tt-mark');
    expect(html).toContain('<span class="op">THEN</span>');
    expect(html).not.toMatch(/[→∨¬∧]/);
    expect(html.includes('\n')).toBe(false);
    // the IF column, row by row: T F T T; the marked row is row 2
    const cells = [...html.matchAll(/<tr class="tt-row[^>]*>(.*?)<\/tr>/g)].map((m) => [...m[1].matchAll(/aria-hidden="true">([TF])</g)].map((x) => x[1]).join(''));
    expect(cells).toEqual(['TTTTT', 'TFFTF', 'FTFTT', 'FFFFT']);
  });
  it('gives one letter two rows and reveals rows by click', () => {
    const html = renderTruthTableFigure(table('columns: NOT P\nrows: click'));
    expect((html.match(/<tr class="tt-row/g) ?? []).length).toBe(2);
    expect(html).toContain('<tr class="tt-row fragment" data-fragment-index="2">');
  });
  it('rejects three letters, rows+@, a column to mark that is not there, and bad formulas', () => {
    expect(parseTruthTable('columns: P AND Q AND R').errors.join()).toMatch(/two letters/);
    expect(parseTruthTable('columns: P @1\nrows: click').errors.join()).toMatch(/cannot be combined/);
    expect(parseTruthTable('columns: P AND Q\nmark: P OR Q: 2').errors.join()).toMatch(/no column/);
    expect(parseTruthTable('columns: P AND Q\nmark: P AND Q: 5').errors.join()).toMatch(/1 to 4/);
    expect(parseTruthTable('columns: P AND Q OR R').errors.join()).toMatch(/parentheses/);
    expect(parseTruthTable('mark: P: 1').errors.join()).toMatch(/columns/);
  });
});

describe('tree block', () => {
  it('grows an argument tree and draws the verdict and the counterexample in words and letters', () => {
    const b = tree(LEAK);
    expect(verdict(growTree(b).tree)!.valid).toBe(false);
    const html = renderTreeFigure(b);
    expect(html).toContain('A path is OPEN: invalid');
    expect(html).toContain('there is no leak under our road; all our water bills go up');
    expect(html).toContain('P is F, Q is T');
    expect(html).toContain('NOT the conclusion');
    expect(html).toContain('If there were a leak, all our bills would go up');
    expect(html).toContain('from 1');
    expect(html).not.toMatch(/[→∨¬∧]/);
    expect(html.includes('\n')).toBe(false);
    expect(html).toContain('<ul class="visually-hidden">');
  });
  it('closes modus ponens and says so', () => {
    const html = renderTreeFigure(tree('premises: IF P THEN Q | P\nso: Q'));
    expect((html.match(/>CLOSED</g) ?? []).length).toBe(2);
    expect(html).toContain('Every path is CLOSED: valid');
  });
  it('puts one rule on each click, the verdict last, and starting lines on clicks with start: click', () => {
    const plain = renderTreeFigure(tree('premises: IF P THEN Q | P\nso: Q'));
    expect(plain).toContain('class="tverdict tv-valid fragment" data-fragment-index="2"');
    expect(plain).toContain('class="tl-check fragment" data-fragment-index="1"');
    const staged = renderTreeFigure(tree('premises: IF P THEN Q | P\nso: Q\nstart: click'));
    expect(staged).toContain('class="tl fragment" data-fragment-index="1"');
    expect(staged).toContain('class="tl fragment" data-fragment-index="2"');
    expect(staged).toContain('class="tverdict tv-valid fragment" data-fragment-index="4"');
  });
  it('follows order:, stops after stop: with no verdict, hides rule notes and draws blanks', () => {
    const b = tree('lines: P AND Q | R OR S\nstop: 1\nrule: off');
    const { tree: t } = growTree(b);
    expect(t.steps).toHaveLength(1);
    const html = renderTreeFigure(b);
    expect(html).not.toContain('tverdict');
    expect(html).not.toContain('from 1');
    const ordered = growTree(tree('premises: P OR Q | R AND S\nso: T\norder: 1'));
    expect(ordered.tree.steps[0].source).toBe(1);
    const blanks = renderTreeFigure(tree('premises: P OR Q | NOT P\nso: Q\nblanks: 4, 5'));
    expect((blanks.match(/tl-blank/g) ?? []).length).toBe(2);
    expect(blanks).toContain('class="tl-ft fragment" data-fragment-index="2"');
  });
  it('words a lines tree neutrally', () => {
    expect(renderTreeFigure(tree('lines: P | NOT P'))).toContain('Every path is CLOSED: these lines cannot all be true');
    expect(renderTreeFigure(tree('lines: P OR Q | NOT P'))).toContain('A path is OPEN: these lines can all be true');
  });
  it('falls back to "it is not the case that" when a letter has no denial', () => {
    expect(renderTreeFigure(tree('P: it rains\nQ: the street is wet\npremises: IF P THEN Q | Q\nso: P'))).toContain('it is not the case that it rains; the street is wet');
  });
  it('reports errors an author can act on', () => {
    expect(parseTree('premises: P | Q').errors.join()).toMatch(/so:/);
    expect(parseTree('premises: P\nso: Q\nlines: P').errors.join()).toMatch(/either/);
    expect(parseTree('lines: P AND Q OR R').errors.join()).toMatch(/parentheses/);
    expect(parseTree('lines: P | Q OR R\norder: 1').errors.join()).toMatch(/nothing to break down/);
    expect(parseTree('lines: P AND Q\nblanks: 9').errors.join()).toMatch(/line 9/);
    expect(parseTree('lines: P\nstart: now').errors.join()).toMatch(/click/);
    expect(parseTree('P: x\nlines: P OR Q').errors.join()).toMatch(/Q, which has no/);
    expect(parseTree('').errors.join()).toMatch(/premises/);
  });
  it('shrinks the type in steps, only when the tree is large', () => {
    const size = (src: string) => treeSize(growTree(tree(src)).tree);
    expect(size('premises: IF P THEN Q | P\nso: Q')).toBe('lg');
    expect(size('premises: H OR L | IF H THEN NOT D | IF L THEN A | NOT A\nso: NOT D')).not.toBe('xxs');
    const big = growTree(tree('premises: P OR Q | R OR S | IF P THEN NOT R\nso: T')).tree;
    expect(paths(big).length).toBe(8);
    expect(treeSize(big)).toMatch(/xs|xxs/);
    expect(treeExtent(big).width).toBeGreaterThan(30);
  });
});

describe('in a deck', () => {
  const deck = (body: string) => buildDeck('t', `# T\n\n<!-- outcome: none -->\n\n---\n\n## One\n\n<!-- outcome: none -->\n\n${body}\n`, () => undefined);
  it('draws both blocks, counts them as visuals and not as words, and reports errors with the slide', () => {
    const ok = deck('```truthtable\ncolumns: P AND Q\n```\n\n```tree\n' + LEAK + '\n```');
    expect(ok.errors).toEqual([]);
    expect(ok.slideInfo[1].visual).toBe(true);
    expect(ok.slideInfo[1].words).toBe(1); // the heading only
    expect(ok.markdown).toContain('class="argmap tree');
    expect(reportDeck(ok).problems.filter((p) => p.level === 'error' && /table|tree/.test(p.message))).toEqual([]);
    const bad = deck('```tree\npremises: P AND Q OR R\nso: Q\n```');
    expect(bad.errors[0].slide).toBe(2);
    expect(bad.errors[0].message).toMatch(/truth tree 1: .*parentheses/);
    expect(reportDeck(bad).problems.some((p) => p.level === 'error' && p.slide === 2)).toBe(true);
    expect(deck('```truthtable\ncolumns: P AND Q AND R\n```').errors[0].message).toMatch(/two letters/);
  });
});
