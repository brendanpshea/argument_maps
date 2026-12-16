import { describe, expect, it } from 'vitest';
import { buildDeck } from '../diagram/deck';
import { reportDeck } from '../diagram/deckReport';
import { describeGroups, parseGroups, pictureOf, sayLines } from './block';
import { chooseLayout, renderGroupsFigure, renderGroupsSvg } from './draw';

const GOOD = `
A: cats | cat
B: animals | animal
x: Dinah
dots: A&B 3, B 4, out 2
x in: A&B
say: All A are B | x is an A | so: x is a B
`;
const ok = (src: string) => {
  const { block, errors } = parseGroups(src);
  expect(errors).toEqual([]);
  return block!;
};
const errorsOf = (src: string) => parseGroups(src).errors.join('\n');
const build = (body: string) => buildDeck('t', `# T\n\n---\n\n## Slide\n\n\`\`\`groups\n${body}\n\`\`\`\n`, () => undefined);

describe('groups block syntax', () => {
  it('parses groups, x, dots, say and tidy', () => {
    const b = ok(`${GOOD}\ntidy\n# a comment`);
    expect(b.groups).toEqual(['A', 'B']);
    expect(b.names).toEqual({ plural: { A: 'cats', B: 'animals' }, singular: { A: 'cat', B: 'animal' }, x: 'Dinah' });
    expect(b.dots).toEqual([
      { region: 'A&B', count: 3, step: 1 },
      { region: 'B', count: 4, step: 1 },
      { region: 'out', count: 2, step: 1 },
    ]);
    expect(b.xIn).toEqual({ region: 'A&B', step: 1 });
    expect(b.say.map((s) => [s.statement.kind, s.conclusion])).toEqual([['all', false], ['isA', false], ['isA', true]]);
    expect(b.tidy).toBe(true);
    expect(pictureOf(b)).toEqual({ groups: ['A', 'B'], dots: { 'A&B': 3, B: 4, out: 2 }, x: 'A&B' });
  });

  it('reads @n on dot entries, x in, and say items', () => {
    const b = ok('A: a\nB: b\nx: Z\ndots: A 1, B&A 2 @2, out 1 @3\nx in: A @4\nsay: All A are B @2 | so: Some A are B @5');
    expect(b.dots.map((d) => [d.region, d.step])).toEqual([['A', 1], ['A&B', 2], ['out', 3]]);
    expect(b.xIn?.step).toBe(4);
    expect(b.say.map((s) => s.step)).toEqual([2, 5]);
  });

  it('works with one, two or three groups, in any order of lines', () => {
    expect(ok('C: c\nA: a\ndots: A 1, C 1').groups).toEqual(['A', 'C']);
    expect(ok('A: a\ndots: A 2').groups).toEqual(['A']);
    expect(ok('A: a\nB: b\nC: c\ndots: A&B&C 1').groups).toEqual(['A', 'B', 'C']);
  });

  it.each([
    ['A: a\nB: b\ndots: A 1', 'Put at least one dot in each group'],
    ['A: a\nB: b\ndots: A 1, B 1\nsay: Every A is B', 'cannot read the statement "Every A is B"'],
    ['A: a\nB: b\nx: Z\ndots: A 1, B 1', 'say where x is'],
    ['A: a\nB: b\ndots: A 1, B 1\nx in: A', 'needs an "x: name" line'],
    ['A: a\nB: b\ndots: A 1, B 1\nsay: x is an A', 'the picture has no x'],
    ['A: a\nB: b\ndots: A 1, B 1\nsay: All A are C', 'uses group C'],
    ['A: a\nB: b\ndots: A 1, B 1, Q 2', 'not a region'],
    ['A: a\nB: b\ndots: A&C 1', 'not a region'],
    ['A: a\nB: b\ndots: A 1, A 2, B 1', 'listed twice'],
    ['A: a\nB: b\ndots: A one', 'cannot read dots'],
    ['A: a\nB: b\nx: Z\ndots: A 1, B 1\nx in: C', 'not a region'],
    ['A: a\nB: b\nA: again\ndots: A 1, B 1', 'defined twice'],
    ['A: a\nB: b\ndots: A 1, B 1\nsay: All A are B | so: x is an A | so: x is a B', 'only one statement'],
    ['dots: A 1', 'at least one group'],
    ['A: a\nB: b', 'add a "dots:" line'],
    ['A: a\nwhat is this', 'expected'],
  ])('rejects %j', (src, message) => expect(errorsOf(src)).toContain(message));

  it('writes the statements with real names and works out each ✓ or ✗ from the picture', () => {
    const lines = sayLines(ok(GOOD));
    expect(lines.map((l) => [l.text, l.true, l.conclusion])).toEqual([
      ['All cats are animals', true, false],
      ['Dinah is a cat', true, false],
      ['Dinah is an animal', true, true],
    ]);
    const bad = sayLines(ok('A: cats | cat\nB: animals | animal\nx: Dinah\ndots: A 1, B 2\nx in: B\nsay: All A are B | x is an A | so: x is not a B'));
    expect(bad.map((l) => l.true)).toEqual([false, false, false]);
    expect(sayLines(ok('A: cats\nB: animals\ndots: A&B 3, A 1\nsay: Most A are B | so: all A are B')).map((l) => [l.text, l.true])).toEqual([
      ['Most cats are animals', true],
      ['all cats are animals', false],
    ]);
  });

  it('describes every region and its count, and x', () => {
    const d = describeGroups(ok(GOOD));
    expect(d).toContain('Groups: cats, animals.');
    expect(d).toContain('In cats and animals: 3 dots.');
    expect(d).toContain('In animals, not in cats: 4 dots.');
    expect(d).toContain('In cats, not in animals: no dots.');
    expect(d).toContain('Outside all groups: 2 dots.');
    expect(d).toContain('Dinah (drawn as a diamond) is in cats and animals.');
    expect(describeGroups(ok('A: a\nB: b\nC: c\ndots: A&B&C 1'))).toContain('In a, b and c: 1 dot.');
  });
});

describe('layouts', () => {
  const layoutOf = (src: string) => chooseLayout(ok(src));
  it('uses the standard positions unless tidy and the dots allow more', () => {
    expect(layoutOf('A: a\nB: b\ndots: A&B 1, A 1, B 1').kind).toBe('standard');
    expect(layoutOf('A: a\nB: b\ndots: A&B 1, B 1\ntidy').kind).toBe('inside');
    expect(layoutOf('A: a\nB: b\ndots: A&B 1, B 1').kind).toBe('standard');
    expect(layoutOf('A: a\nB: b\ndots: A&B 1, A 1, B 1\ntidy').kind).toBe('standard');
    expect(layoutOf('A: a\nB: b\ndots: A 1, B 1, out 1\ntidy').kind).toBe('apart');
    expect(layoutOf('A: a\nB: b\nC: c\ndots: A&B&C 1, B&C 1, C 1\ntidy').kind).toBe('chain');
    expect(layoutOf('A: a\nB: b\nC: c\ndots: A&B&C 1, A&B 1, B&C 1, C 1, B 1\ntidy').kind).toBe('standard');
  });

  it('nests the right circles: A inside B, either way round, and a chain in the order of the dots', () => {
    const inner = (src: string) => chooseLayout(ok(src)).circles.map((c) => `${c.g}:${c.r}`);
    expect(inner('A: a\nB: b\ndots: A&B 1, B 1\ntidy')).toEqual(['B:150', 'A:82']);
    expect(inner('A: a\nB: b\ndots: A&B 1, A 1\ntidy')).toEqual(['A:150', 'B:82']);
    expect(inner('A: a\nB: b\nC: c\ndots: A&B&C 1, A&C 1, C 1\ntidy').map((s) => s.split(':')[0])).toEqual(['C', 'A', 'B']);
  });

  it('x counts when choosing a tidy layout', () => {
    expect(layoutOf('A: a\nB: b\nx: z\ndots: A&B 1, B 1\nx in: A\ntidy').kind).toBe('standard');
    expect(layoutOf('A: a\nB: b\nx: z\ndots: A&B 1, B 1\nx in: B\ntidy').kind).toBe('inside');
  });
});

/** Every circle of dots is inside its region, and no two dots overlap. */
describe('drawing', () => {
  const dotsOf = (svg: string) => [...svg.matchAll(/<g data-region="([^"]*)"[^>]*>((?:<circle[^>]*\/>)*)<\/g>/g)].map((m) => ({ region: m[1].replace(/&amp;/g, "&"), pts: [...m[2].matchAll(/cx="([\d.-]+)" cy="([\d.-]+)" r="([\d.]+)"/g)].map((c) => ({ x: +c[1], y: +c[2], r: +c[3] })) }));

  it.each([
    ['two groups', 'A: a\nB: b\ndots: A 20, B 20, A&B 20, out 20'],
    ['three groups', 'A: a\nB: b\nC: c\ndots: A 5, B 5, C 5, A&B 20, A&C 20, B&C 20, A&B&C 20, out 5'],
    ['three groups, with x', 'A: wizards\nB: people who own a hat\nC: Oz\nx: the Scarecrow\ndots: A&B&C 20, A 3\nx in: A&B&C'],
    ['tidy inside', 'A: a\nB: b\ndots: A&B 20, B 20, out 20\ntidy'],
    ['tidy chain', 'A: a\nB: b\nC: c\ndots: A&B&C 20, B&C 20, C 20, out 20\ntidy'],
    ['tidy apart', 'A: a\nB: b\ndots: A 20, B 20, out 20\ntidy'],
  ])('%s: 20 dots in a region, every dot in its region and none touching', (_n, src) => {
    const block = ok(src);
    const layout = chooseLayout(block);
    const svg = renderGroupsSvg(block);
    for (const { region, pts } of dotsOf(svg)) {
      const inside = region === 'out' ? [] : region.split('&');
      for (const p of pts)
        for (const c of layout.circles) {
          const d = Math.hypot(p.x - c.x, p.y - c.y);
          expect(inside.includes(c.g) ? d < c.r - p.r : d > c.r + p.r, `${region} dot at ${p.x},${p.y} vs ${c.g}`).toBe(true);
        }
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) expect(Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y)).toBeGreaterThan(pts[i].r * 2);
    }
    expect(dotsOf(svg).reduce((n, d) => n + d.pts.length, 0)).toBe(Object.values(pictureOf(block).dots).reduce((a, b) => a + b, 0));
  });

  it('draws 0 to 20 dots in a region', () => {
    for (let n = 0; n <= 20; n++) {
      const svg = renderGroupsSvg(ok(`A: a\nB: b\nC: c\ndots: A&B&C ${n}, A 1, B 1, C 1`));
      expect(dotsOf(svg).find((d) => d.region === 'A&B&C')?.pts.length ?? 0).toBe(n);
    }
  });

  it('draws x as a diamond with its name, and the group names on the circles', () => {
    const svg = renderGroupsSvg(ok(GOOD));
    expect(svg).toContain('<polygon');
    expect(svg).toContain('>Dinah</text>');
    expect(svg).toContain('>cats</text>');
    expect(svg).toContain('>animals</text>');
    expect(svg).toContain('role="img" aria-label="Groups and dots.');
    expect(svg).not.toContain('NaN');
  });

  it('makes later dots, x and statements reveal.js fragments', () => {
    const b = ok('A: a\nB: b\nx: Z\ndots: A&B 2, B 1 @2\nx in: A @3\nsay: All A are B | so: Some A are B @4');
    const svg = renderGroupsSvg(b);
    expect(svg).toContain('class="fragment" data-fragment-index="2"');
    expect(svg).toContain('class="fragment" data-fragment-index="3"');
    expect(svg.match(/class="fragment"/g)).toHaveLength(2);
    expect(renderGroupsFigure(b)).toContain('<li class="say-true say-conclusion fragment" data-fragment-index="4">');
    expect(renderGroupsSvg(b, { animate: false })).not.toContain('fragment');
  });

  it('is the same every time', () => {
    expect(renderGroupsSvg(ok(GOOD))).toBe(renderGroupsSvg(ok(GOOD)));
  });
});

describe('in a deck', () => {
  it('becomes a figure with the picture, the checked statements and a description', () => {
    const deck = build(GOOD);
    expect(deck.errors).toEqual([]);
    expect(deck.markdown).toContain('<figure class="argmap groups">');
    expect(deck.markdown).toContain('<span class="say-mark" aria-hidden="true">✓</span><span class="visually-hidden">True: </span>All cats are animals');
    expect(deck.markdown).toContain('<span class="say-so">So,</span> Dinah is an animal');
    expect(deck.markdown).toContain('aria-hidden="true"');
    expect(deck.markdown).toContain('<figcaption class="visually-hidden">Diagram: Groups and dots.');
    expect(deck.diagrams).toEqual([]); // not an argmap or flow chart, so no PNG and the numbering is unchanged
    expect(deck.slideInfo[1].visual).toBe(true);
    expect(deck.markdown.split('\n').filter((l) => l.startsWith('<figure class="argmap groups"'))).toHaveLength(1);
  });

  it('marks false statements with ✗ computed from the dots', () => {
    const deck = build('A: cats\nB: animals\ndots: A&B 2, A 1\nsay: All A are B');
    expect(deck.markdown).toContain('class="say-false"');
    expect(deck.markdown).toContain('✗');
  });

  it('reports an unreadable statement, an empty group or a missing "x in:" as an error on its slide, and the deck check lists it', () => {
    for (const [body, message] of [
      ['A: a\nB: b\ndots: A 1, B 1\nsay: Every A is B', 'cannot read the statement'],
      ['A: a\nB: b\ndots: A 1', 'Put at least one dot in each group'],
      ['A: a\nB: b\nx: Z\ndots: A 1, B 1', 'say where x is'],
    ]) {
      const deck = build(body);
      expect(deck.errors).toEqual([{ slide: 2, message: expect.stringContaining(message) }]);
      expect(deck.markdown).toContain('<div class="argmap-error"><strong>Groups picture 1 has errors:</strong>');
      expect(reportDeck(deck).problems).toContainEqual({ level: 'error', slide: 2, message: expect.stringContaining(message) });
    }
  });

  it('rejects options on the fence line', () => {
    const deck = buildDeck('t', '# T\n\n---\n\n## S\n\n```groups size=big\nA: a\ndots: A 1\n```\n', () => undefined);
    expect(deck.errors[0].message).toContain('unknown option');
  });

  it('counts figures together, one slide at a time', () => {
    const deck = buildDeck('t', `# T\n\n---\n\n## One\n\n\`\`\`groups\nA: a\ndots: A 1\n\`\`\`\n\n---\n\n## Two\n\n\`\`\`groups\nA: a\ndots: A 1, out 0\nsay: Every A\n\`\`\`\n`, () => undefined);
    expect(deck.errors).toEqual([{ slide: 3, message: expect.stringContaining('groups picture 2') }]);
  });
});
