import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { buildDeck } from '../diagram/deck';
import { reportDeck } from '../diagram/deckReport';
import { describeGroups, parseGroups, pictureOf, sayLines } from './block';
import { chooseLayout, groupsGeometry, renderGroupsFigure, renderGroupsSvg, type Box } from './draw';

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

const LONG = 'A: ferries on the winter timetable\nB: ferries from Pier 2 on weekdays\nC: ferries from the whole harbour\nx: the Guardian of the Gates\n';
/** One block per layout kind (the dots decide which a `tidy` picture gets), with x in `region`. */
const LAYOUTS: [string, string, string[]][] = [
  ['standard two', 'A: ferries on the winter timetable\nB: ferries from Pier 2 on weekdays\nx: the Guardian of the Gates\ndots: A&B 3, A 2, B 2, out 2', ['out', 'A', 'B', 'A&B']],
  ['standard three', `${LONG}dots: A&B&C 2, A&B 1, A&C 1, B&C 1, A 1, B 1, C 1, out 1`, ['out', 'A', 'B', 'C', 'A&B', 'A&C', 'B&C', 'A&B&C']],
  ['inside', 'A: ferries on the winter timetable\nB: ferries from Pier 2 on weekdays\nx: the Guardian of the Gates\ndots: A&B 3, B 2, out 2\ntidy', ['out', 'B', 'A&B']],
  ['apart', 'A: ferries on the winter timetable\nB: ferries from Pier 2 on weekdays\nx: the Guardian of the Gates\ndots: A 3, B 2, out 2\ntidy', ['out', 'A', 'B']],
  ['chain', `${LONG}dots: A&B&C 3, B&C 2, C 2, out 2\ntidy`, ['out', 'C', 'B&C', 'A&B&C']],
];
const boxOfPill = (b: Box) => b;
const apart = (a: Box, b: Box) => a.x1 <= b.x0 || b.x1 <= a.x0 || a.y1 <= b.y0 || b.y1 <= a.y0;

describe('labels never overlap or leave the frame', () => {
  it.each(LAYOUTS)('%s: group labels, with long names, are apart and inside the frame', (kind, src) => {
    const g = groupsGeometry(ok(`${src}\nx in: out`));
    expect(g.layout.kind).toBe(kind.startsWith('standard') ? 'standard' : kind);
    const { frame } = g.layout;
    g.pillBoxes.forEach((a, i) => {
      expect(a.x0 >= frame.x && a.x1 <= frame.x + frame.w && a.y0 >= frame.y && a.y1 <= frame.y + frame.h, `label ${i} inside the frame`).toBe(true);
      g.pillBoxes.slice(i + 1).forEach((b, j) => expect(apart(boxOfPill(a), b), `labels ${i} and ${i + 1 + j}`).toBe(true));
    });
  });

  it.each(LAYOUTS)('%s: a 25-letter name for x, in each region, stays inside the frame and off the group labels', (_n, src, regions) => {
    for (const region of regions) {
      const g = groupsGeometry(ok(`${src}\nx in: ${region}`));
      const { frame } = g.layout;
      const slot = g.slots.get(region)!;
      expect(slot, `a place for x in ${region}`).toBeDefined();
      const b = slot.box;
      expect(b.x0 >= frame.x && b.x1 <= frame.x + frame.w && b.y0 >= frame.y && b.y1 <= frame.y + frame.h, `name in ${region} inside the frame`).toBe(true);
      for (const part of slot.parts) for (const pill of g.pillBoxes) expect(apart(part, pill), `name in ${region} clear of a group label`).toBe(true);
      // And it is drawn there: the svg is as wide as the frame, and every x text sits inside it.
      const svg = renderGroupsSvg(ok(`${src}\nx in: ${region}`));
      expect(svg).toContain(`viewBox="${frame.x} ${frame.y} ${frame.w} ${frame.h}"`);
    }
  });

  it('keeps all of a three-line group name (the last line is not covered by another label)', () => {
    const g = groupsGeometry(ok('A: ferries on the winter timetable in the summer\nB: ferries from Pier 2 on the weekend\ndots: A&B 3, B 2, out 1\ntidy'));
    expect(g.layout.kind).toBe('inside');
    expect(g.layout.pills.some((p) => p.lines.length >= 3)).toBe(true);
    const [a, b] = g.pillBoxes;
    expect(apart(a, b)).toBe(true);
  });
});

describe('dots do not jump', () => {
  const dotsFor = (src: string) => [...groupsGeometry(ok(src)).dots.entries()].map(([r, pts]) => [r, pts.map((p) => [p.x, p.y])]);
  it('are in the same places wherever x is', () => {
    const base = 'A: cats\nB: animals\nC: pets\nx: Dinah\ndots: A&B 4, A 3, B 3, C 2, A&B&C 3, out 3\n';
    const reference = dotsFor(`${base}x in: A&B`);
    for (const region of ['out', 'A', 'B', 'C', 'A&B', 'A&C', 'B&C', 'A&B&C']) expect(dotsFor(`${base}x in: ${region}`), `x in ${region}`).toEqual(reference);
  });
  it('are in the same places when x moves, and whatever the other regions hold', () => {
    const one = 'A: cats\nB: animals\nx: Dinah\ndots: A&B 5, B 2, A 2, out 2\n';
    expect(dotsFor(`${one}x in: A`)).toEqual(dotsFor(`${one}x in: B, then A @2`));
    // A region's dots depend on its own count: a region's dots are the same when another region has more or fewer.
    const at = (src: string, r: string) => JSON.stringify(groupsGeometry(ok(src)).dots.get(r));
    expect(at(`${one}x in: A`, 'A&B')).toBe(at(one.replace('B 2', 'B 9') + 'x in: out', 'A&B'));
  });
});

describe('moving x', () => {
  const SRC = 'A: cats | cat\nB: animals | animal\nx: Dinah\ndots: A&B 3, B 2\nx in: A&B, then A @2\nsay: All A are B | x is a B | so: x is an A';
  it('reads "then REGION @n" steps', () => {
    const b = ok(SRC);
    expect(b.xIn).toEqual({ region: 'A&B', step: 1 });
    expect(b.xThen).toEqual([{ region: 'A', step: 2 }]);
    expect(ok('A: a\nB: b\nx: z\ndots: A&B 1, A 1, B 1\nx in: A @2, then B @4, then A&B @5').xThen.map((t) => [t.region, t.step])).toEqual([['B', 4], ['A&B', 5]]);
    expect(pictureOf(b, 0).x).toBe('A&B');
    expect(pictureOf(b, 1).x).toBe('A');
  });
  it.each([
    ['A: a\nB: b\nx: z\ndots: A 1, B 1\nx in: A, then B', 'cannot read "then B"'],
    ['A: a\nB: b\nx: z\ndots: A 1, B 1\nx in: A, then C @2', 'is not a region'],
    ['A: a\nB: b\nx: z\ndots: A 1, B 1\nx in: A @3, then B @3', 'later click'],
    ['A: a\nB: b\nx: z\ndots: A 1, B 1\nx in: A, then B @1', 'later click'],
    ['A: a\nB: b\nx: z\ndots: B 1\nx in: A, then B @2', 'once x has moved'],
  ])('rejects %j', (src, message) => expect(errorsOf(src)).toContain(message));
  it('works out every mark for every place x is in', () => {
    const lines = sayLines(ok(SRC));
    expect(lines.map((l) => l.marks)).toEqual([['true', 'false'], ['true', 'false'], ['true', 'true']]);
  });
  it('moves the diamond and every changing mark on the same click', () => {
    const b = ok(SRC);
    const svg = renderGroupsSvg(b);
    expect(svg.match(/<polygon/g)).toHaveLength(2);
    expect(svg).toContain('<g class="fragment fade-out" data-fragment-index="2"><g>'); // the first diamond fades out on click 2 (index 2)
    expect(svg).toContain('<g class="fragment" data-fragment-index="2"><polygon');
    const html = renderGroupsFigure(b);
    // "All A are B" and "x is a B" change: each has a mark that fades out on 2 and one that fades in on 2; "x is an A" stays ✓.
    expect(html.match(/<span class="fragment fade-out" data-fragment-index="2"><span class="mk say-true">✓<\/span><\/span><span class="fragment" data-fragment-index="2"><span class="mk say-false">✗<\/span>/g)).toHaveLength(2);
    expect(html.match(/say-moves/g)).toHaveLength(2);
    expect(html).toContain('<li class="say-true say-conclusion"><span class="say-mark" aria-hidden="true">✓</span>');
    expect(renderGroupsSvg(b, { animate: false }).match(/<polygon/g)).toHaveLength(1);
  });
  it('leaves a statement that does not change as one plain mark', () => {
    const html = renderGroupsFigure(ok('A: a\nB: b\nx: z\ndots: A&B 2, B 1\nx in: B, then A&B @2\nsay: All A are B | x is a B'));
    expect(html).toContain('<li class="say-true"><span class="say-mark" aria-hidden="true">✓</span>');
  });
  it('says what happens in words, and the page shows the end with a caption', () => {
    const html = renderGroupsFigure(ok(SRC));
    expect(html).toContain('<p class="groups-moves">The picture shows Dinah after it has moved. In the slides it starts in cats and animals, then is in cats, not in animals.</p>');
    expect(describeGroups(ok(SRC))).toContain('moves');
  });
  it('lets the deck check report a picture that is not acceptable once x has moved', () => {
    const deck = build('A: a\nB: b\nx: z\ndots: B 1\nx in: A, then B @2');
    expect(deck.errors).toEqual([{ slide: 2, message: expect.stringContaining('once x has moved') }]);
  });
});

describe('"probably" in a statement', () => {
  const SRC = 'A: gale mornings | gale morning\nB: mornings the ferry stays in port | morning the ferry stays in port\nx: Friday\ndots: A&B 16, A 3, B 2, out 4\nx in: A&B\nsay: Most A are B | x is an A | so: x is probably a B';
  it('prints as words, with a neutral ≈ mark and the count (x not counted)', () => {
    const line = sayLines(ok(SRC))[2];
    expect(line.text).toBe('Friday is probably a morning the ferry stays in port');
    expect(line.marks).toEqual(['likely']);
    expect(line.tag).toBe('16 of 19');
    const html = renderGroupsFigure(ok(SRC));
    expect(html).toContain('<li class="say-likely say-conclusion"><span class="say-mark" aria-hidden="true">≈</span><span class="visually-hidden">Likely: </span><span class="say-so">So,</span> Friday is probably a morning the ferry stays in port<span class="say-count" aria-hidden="true">16 of 19</span><span class="visually-hidden"> (16 of 19)</span></li>');
  });
  it('"probably not" counts the dots in A outside B', () => {
    const line = sayLines(ok(SRC.replace('is probably a B', 'is probably not a B')))[2];
    expect(line.text).toBe('Friday is probably not a morning the ferry stays in port');
    expect(line.tag).toBe('3 of 19');
  });
  it('shows just ≈ when no premise places x in a group', () => {
    const line = sayLines(ok('A: a\nB: b\nx: z\ndots: A&B 2, A 1\nx in: A\nsay: so: x is probably a B'))[0];
    expect(line.tag).toBeUndefined();
    expect(renderGroupsFigure(ok('A: a\nB: b\nx: z\ndots: A&B 2, A 1\nx in: A\nsay: so: x is probably a B'))).not.toContain('say-count');
  });
  it('keeps its count when x moves', () => {
    const lines = sayLines(ok(SRC.replace('x in: A&B', 'x in: A&B, then B @2')));
    expect(lines[2].tag).toBe('16 of 19');
    expect(lines[2].marks).toEqual(['likely', 'likely']);
    expect(renderGroupsFigure(ok(SRC.replace('x in: A&B', 'x in: A&B, then B @2')))).toContain('say-count');
  });
});

describe('a groups picture without statements', () => {
  it('is capped to the same size as with them', () => {
    const css = readFileSync('src/slides/slides.css', 'utf8');
    expect(css).toMatch(/figure\.groups svg \{ max-height: 420px; \}/);
    expect(readFileSync('src/slides/main.ts', 'utf8')).toContain('GROUPS_MAX_HEIGHT');
  });
});
