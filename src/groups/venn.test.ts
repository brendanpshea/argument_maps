import { describe, expect, it } from 'vitest';
import { buildDeck } from '../diagram/deck';
import { reportDeck } from '../diagram/deckReport';
import { type Box } from './draw';
import { checkValidity, formatStatement, regionsFor, type Argument, type GroupId, type Statement } from './model';
import { describeVenn, parseVenn, renderVennFigure, renderVennSvg, shadedBy, shownInPicture, vennArgument, vennGeometry, vennStates, type VennBlock } from './venn';

const HEAD = 'A: ferries on the winter timetable | ferry on the winter timetable\nB: ferries from Pier 2 | ferry from Pier 2\nx: the 7:10\n';
const HEAD0 = 'A: ferries on the winter timetable | ferry on the winter timetable\nB: ferries from Pier 2 | ferry from Pier 2\n';
const ok = (src: string) => {
  const { block, errors } = parseVenn(src);
  expect(errors).toEqual([]);
  return block!;
};
const errorsOf = (src: string) => parseVenn(src).errors.join('\n');
const build = (body: string) => buildDeck('t', `# T\n\n---\n\n## Slide\n\n\`\`\`venn\n${body}\n\`\`\`\n`, () => undefined);
const apart = (a: Box, b: Box) => a.x1 <= b.x0 || b.x1 <= a.x0 || a.y1 <= b.y0 || b.y1 <= a.y0;

describe('venn block syntax', () => {
  it('parses groups, x, premises with clicks, the conclusion and the options', () => {
    const b = ok(`${HEAD}premises: All A are B @1 | x is an A @2\nso: x is a B @3\nlabels: off\nverdict: off`);
    expect(b.groups).toEqual(['A', 'B']);
    expect(b.names).toEqual({ plural: { A: 'ferries on the winter timetable', B: 'ferries from Pier 2' }, singular: { A: 'ferry on the winter timetable', B: 'ferry from Pier 2' }, x: 'the 7:10' });
    expect(b.premises.map((p) => [p.statement.kind, p.step])).toEqual([['all', 1], ['isA', 2]]);
    expect(b.conclusion).toEqual({ statement: { kind: 'isA', g: 'B' }, step: 3 });
    expect([b.labels, b.verdict]).toEqual([false, false]);
  });
  it('works with one, two or three groups, and without x or a conclusion', () => {
    expect(ok('A: a\nB: b\nC: c\npremises: All A are B').groups).toEqual(['A', 'B', 'C']);
    expect(ok('A: a\npremises: x is an A\nx: z').groups).toEqual(['A']);
    expect(ok('A: a\nB: b\npremises: No A are B').conclusion).toBeUndefined();
  });
  it.each([
    ['A: a\nB: b\npremises: Some A are B', 'belong in a groups (count) picture'],
    ['A: a\nB: b\npremises: All A are B\nso: Most A are B', 'belong in a groups (count) picture'],
    ['A: a\nB: b\nx: z\npremises: All A are B | x is an A\nso: x is probably a B', 'likelihood'],
    ['A: a\nB: b\npremises: Some A are not B', 'belong in a groups (count) picture'],
    ['A: a\nB: b\npremises: Every A is B', 'cannot read the statement "Every A is B"'],
    ['A: a\nB: b\npremises: All A are C', 'uses group C'],
    ['A: a\nB: b\npremises: x is an A', 'is about x'],
    ['A: a\nB: b\nx: z\npremises: All A are B', 'no statement is about x'],
    ['A: a\nB: b', 'add a "premises:" line'],
    ['premises: All A are B', 'at least one group'],
    ['A: a\nB: b\npremises: All A are B\nso: All B are A\nso: All A are B', 'only one "so:"'],
    ['A: a\nB: b\npremises: All A are B\nlabels: maybe', '"on" or "off"'],
    ['A: a\nB: b\npremises: All A are B\ndots: A 1', 'belongs in a groups (count) picture'],
    ['A: a\nB: b\npremises: All A are B\ntidy', 'belongs in a groups (count) picture'],
    ['A: a\nB: b\npremises: All A are B\nwhat is this', 'expected "A: name"'],
  ])('rejects %j', (src, message) => expect(errorsOf(src)).toContain(message));

  it('reports contradictory premises', () => {
    expect(errorsOf(`${HEAD}premises: x is an A | x is not an A`)).toContain('the premises contradict each other');
    expect(errorsOf(`${HEAD}premises: All A are B | No A are B | x is an A`)).toContain('the premises contradict each other');
  });
});

describe('what the premises draw', () => {
  const states = (src: string) => vennStates(ok(src));
  it('"All A are B" shades A outside B and "No A are B" the overlap; with three circles every region concerned', () => {
    const gs: GroupId[] = ['A', 'B'];
    expect(shadedBy({ kind: 'all', a: 'A', b: 'B' }, gs)).toEqual(['A']);
    expect(shadedBy({ kind: 'no', a: 'A', b: 'B' }, gs)).toEqual(['A&B']);
    const three: GroupId[] = ['A', 'B', 'C'];
    expect(shadedBy({ kind: 'all', a: 'A', b: 'B' }, three)).toEqual(['A', 'A&C']);
    expect(shadedBy({ kind: 'no', a: 'B', b: 'C' }, three)).toEqual(['B&C', 'A&B&C']);
    expect(shadedBy({ kind: 'isA', g: 'A' }, gs)).toEqual([]);
  });
  it('works out where x can be after each click', () => {
    expect(states(`${HEAD}premises: x is a B @1 | All B are A @2`).map((s) => [s.step, s.shaded, s.possible])).toEqual([
      [1, [], ['B', 'A&B']],
      [2, ['B'], ['A&B']],
    ]);
    expect(states(`${HEAD}premises: All A are B @2 | x is an A @3`).map((s) => [s.step, s.possible])).toEqual([[1, null], [2, null], [3, ['A&B']]]);
  });
});

describe('drawing', () => {
  const svgOf = (src: string, opts = {}) => renderVennSvg(ok(src), opts);
  const A_B = `${HEAD}premises: All A are B @1 | x is an A @2\nso: x is a B @3`;

  it('hatches exactly the shaded region: clipped inside the circles it is in and outside the others', () => {
    const svg = svgOf(`${HEAD0}premises: All A are B`);
    expect(svg).toContain('<pattern id="v1-hatch"');
    // A outside B: inside A's clip, outside B's.
    expect(svg).toMatch(/<g data-region="A"><g clip-path="url\(#v1-out-B\)"><g clip-path="url\(#v1-in-A\)"><rect [^>]*fill="url\(#v1-hatch\)"\/>/);
    expect(svg.match(/data-region=/g)).toHaveLength(1);
    expect(svgOf(`${HEAD0}premises: No A are B`)).toMatch(/data-region="A&amp;B"><g clip-path="url\(#v1-in-B\)"><g clip-path="url\(#v1-in-A\)">/);
    const three = svgOf('A: a\nB: b\nC: c\npremises: All A are B');
    expect(three.match(/data-region=/g)).toHaveLength(2);
    expect(three).toContain('data-region="A&amp;C"');
    expect(svg).toContain('stroke="#6f767f"');
  });
  it('draws the circles at the standard positions, and uses the ids it is given', () => {
    const svg = svgOf(A_B, { uid: 'v7' });
    expect(svg).toContain('id="v7-hatch"');
    expect(svg).not.toContain('v1-');
    expect(svg).toContain('<circle cx="-65" cy="0" r="120"');
    expect(svg).toContain('<circle cx="65" cy="0" r="120"');
    expect(svg).not.toContain('NaN');
    expect(svgOf('A: a\nB: b\nC: c\npremises: All A are B')).toContain('cx="0" cy="87" r="140"');
  });
  it('labels the first shaded region "empty", unless told not to', () => {
    expect(svgOf(`${HEAD0}premises: All A are B | No A are B`).match(/>empty</g)).toHaveLength(1);
    expect(svgOf(`${HEAD0}premises: All A are B @2`)).toContain('class="fragment" data-fragment-index="2"><text');
    expect(svgOf(`${HEAD0}premises: All A are B\nlabels: off`)).not.toContain('>empty<');
    expect(svgOf(`${HEAD}premises: x is an A`)).not.toContain('>empty<');
  });
  it('makes later premises reveal.js fragments, the mark too, and draws everything in the end state without animation', () => {
    const svg = svgOf(A_B);
    expect(svg).toContain('class="fragment" data-fragment-index="2"><polygon');
    expect(svg.match(/<polygon/g)).toHaveLength(1);
    expect(svgOf(`${HEAD}premises: x is a B @1 | All B are A @2`).match(/<polygon/g)).toHaveLength(2);
    expect(svgOf(`${HEAD}premises: x is a B @1 | All B are A @2`, { animate: false }).match(/<polygon/g)).toHaveLength(1);
  });
  it('is the same every time', () => expect(svgOf(A_B)).toBe(svgOf(A_B)));
});

describe('the mark for x', () => {
  const geo = (src: string) => vennGeometry(ok(src));
  const regionOf = (g: ReturnType<typeof vennGeometry>, x: number, y: number) => {
    const inside = g.layout.circles.filter((c) => Math.hypot(x - c.x, y - c.y) < c.r).map((c) => c.g);
    return inside.length ? [...inside].sort().join('&') : 'out';
  };
  /** The regions a diamond at the mark touches (its corners and edges), apart from the shaded ones. */
  const touched = (g: ReturnType<typeof vennGeometry>, m: ReturnType<typeof vennGeometry>['marks'][number], shaded: string[]) => {
    const found = new Set<string>();
    const { x, y } = m.slot.at;
    for (let k = 0; k < 24; k++) found.add(regionOf(g, x + 10 * Math.cos((k * Math.PI) / 12), y + 10 * Math.sin((k * Math.PI) / 12)));
    found.add(regionOf(g, x, y));
    return [...found].filter((r) => !shaded.includes(r)).sort();
  };

  it('sits wholly in the one region the premises leave for it', () => {
    const g = geo(`${HEAD}premises: All A are B | x is an A`);
    expect(g.marks).toHaveLength(1);
    expect(g.marks[0].possible).toEqual(['A&B']);
    expect(touched(g, g.marks[0], ['A'])).toEqual(['A&B']);
  });
  it('sits ON THE LINE where two regions are possible, straddling it', () => {
    const g = geo(`${HEAD}premises: All A are B | x is a B`);
    expect(g.marks[0].possible).toEqual(['B', 'A&B']);
    expect(touched(g, g.marks[0], ['A'])).toEqual(['A&B', 'B']);
    // On the outline of A: the diamond's middle is within a pixel or two of A's circle.
    const a = g.layout.circles[0];
    expect(Math.abs(Math.hypot(g.marks[0].slot.at.x - a.x, g.marks[0].slot.at.y - a.y) - a.r)).toBeLessThan(2.5);
  });
  it('sits where the regions meet when there are three or more', () => {
    const g = geo(`${HEAD}premises: x is not an A`);
    expect(g.marks[0].possible.sort()).toEqual(['B', 'out']);
    const three = geo('A: a\nB: b\nC: c\nx: z\npremises: x is a B');
    expect(three.marks[0].possible).toHaveLength(4);
    expect(touched(three, three.marks[0], [])).toEqual(['A&B', 'A&B&C', 'B', 'B&C']);
    const four = geo('A: a\nB: b\nx: z\npremises: x is an A | x is a B | All A are B');
    expect(four.marks[0].possible).toEqual(['A&B']);
  });
  it('can sit where two non-adjacent regions meet, when the regions between are shaded', () => {
    const g = geo('A: a\nB: b\nC: c\nx: z\npremises: No A are B | x is not a C');
    expect(g.marks[0].possible.sort()).toEqual(['A', 'B', 'out']);
    expect(touched(g, g.marks[0], ['A&B', 'A&B&C']).sort()).toEqual(['A', 'B', 'out']);
  });
  it('moves when a later premise changes where x can be, and stays when it does not', () => {
    const g = geo(`${HEAD}premises: x is a B @1 | All B are A @2`);
    expect(g.marks.map((m) => [m.from, m.until, m.possible])).toEqual([[1, 2, ['B', 'A&B']], [2, undefined, ['A&B']]]);
    expect(g.marks[0].slot.at).not.toEqual(g.marks[1].slot.at);
        const same = geo('A: a\nB: b\nC: c\nx: z\npremises: x is an A @1 | All B are A @2');
    expect(same.marks).toHaveLength(1);
  });
  it('does not show a mark before a premise about x is drawn', () => {
    const g = geo(`${HEAD}premises: All A are B @1 | x is an A @3`);
    expect(g.marks.map((m) => [m.from, m.until])).toEqual([[3, undefined]]);
    expect(renderVennSvg(ok(`${HEAD}premises: All A are B @1 | x is an A @3`))).toContain('data-fragment-index="3"><polygon');
  });
  it('is drawn in the same way each time x is in the same place', () => {
    const one = geo(`${HEAD}premises: x is a B @1 | All B are A @2`).marks[1].slot.at;
    expect(one).toEqual(geo(`${HEAD}premises: All B are A @1 | x is a B @2`).marks[0].slot.at);
  });
});

describe('labels never overlap or leave the frame', () => {
  const LONG = 'A: ferries on the winter timetable that sail in the early morning\nB: ferries from Pier 2 on weekdays during school terms\nC: ferries from the whole harbour\nx: the Guardian of the Gates\n';
  const premises = [
    'x is an A', 'x is not an A', 'x is a B', 'x is not a B', 'x is a C', 'x is not a C',
    'All A are B | x is an A', 'No A are B | x is an A', 'All A are B | x is a B', 'All A are C | No B are C | x is a B',
    'x is not an A | x is not a B | x is not a C', 'x is an A | x is a B | x is a C',
  ];
  it.each(premises)('three long group names, x in %s: labels apart and in the frame, name off the labels, "empty" in its region', (p) => {
    const b = ok(`${LONG}premises: ${p} | All A are C`.replace(/ \| All A are C$/, p.includes('All A are C') ? '' : ' | All A are C'));
    const g = vennGeometry(b);
    const { frame } = g.layout;
    const pills = g.layout.pills.map((q) => ({ x0: q.x - q.w / 2, x1: q.x + q.w / 2, y0: q.y - q.h / 2, y1: q.y + q.h / 2 }));
    pills.forEach((a, i) => {
      expect(a.x0 >= frame.x && a.x1 <= frame.x + frame.w && a.y0 >= frame.y && a.y1 <= frame.y + frame.h, `label ${i} in the frame`).toBe(true);
      pills.slice(i + 1).forEach((c) => expect(apart(a, c)).toBe(true));
    });
    for (const m of g.marks) {
      const bx = m.slot.box;
      expect(bx.x0 >= frame.x && bx.x1 <= frame.x + frame.w && bx.y0 >= frame.y && bx.y1 <= frame.y + frame.h, 'name in the frame').toBe(true);
      for (const part of m.slot.parts) for (const q of pills) expect(apart(part, q), 'name clear of a group label').toBe(true);
    }
    if (g.empty) {
      for (const q of pills) expect(apart(g.empty.box, q)).toBe(true);
      for (const m of g.marks) for (const part of m.slot.parts) expect(apart(g.empty.box, part)).toBe(true);
      const e = g.empty.box;
      const inside = (x: number, y: number) => g.layout.circles.filter((c) => Math.hypot(x - c.x, y - c.y) < c.r).map((c) => c.g).sort().join('&') || 'out';
      const shaded = new Set(vennStates(b).slice(-1)[0].shaded);
      for (const [x, y] of [[e.x0, e.y0], [e.x1, e.y0], [e.x0, e.y1], [e.x1, e.y1], [(e.x0 + e.x1) / 2, (e.y0 + e.y1) / 2]]) expect(shaded.has(inside(x, y))).toBe(true);
    }
  });
  it('a long name for x in the open region stays inside the frame', () => {
    const g = vennGeometry(ok(`${LONG}premises: x is not an A | x is not a B | x is not a C`));
    const { frame } = g.layout;
    const b = g.marks[0].slot.box;
    expect(b.x0 >= frame.x && b.x1 <= frame.x + frame.w && b.y0 >= frame.y && b.y1 <= frame.y + frame.h).toBe(true);
  });
});

describe('the figure', () => {
  const SRC = `${HEAD}premises: All A are B @1 | x is an A @2\nso: x is a B @3`;
  it('lists the premises with names and a "drawn" tick, then a rule and the conclusion with its verdict', () => {
    const html = renderVennFigure(ok(SRC));
    expect(html).toContain('<figure class="argmap groups venn">');
    expect(html).toContain('<li class="venn-premise"><span class="venn-text">All ferries on the winter timetable are ferries from Pier 2</span><span class="venn-drawn" aria-hidden="true">drawn ✓</span>');
    expect(html).toContain('<li class="venn-premise fragment" data-fragment-index="2"><span class="venn-text">The 7:10 is a ferry on the winter timetable</span>');
    expect(html).toContain('<li class="venn-conclusion fragment" data-fragment-index="3"><span class="venn-so">So,</span> <span class="venn-text">the 7:10 is a ferry from Pier 2</span><span class="venn-verdict venn-valid"><span aria-hidden="true">✓ </span>shown in the picture: valid</span>');
    expect(html).not.toContain('\n\n');
  });
  it('says "not shown: invalid" when the picture does not contain the conclusion', () => {
    const html = renderVennFigure(ok(`${HEAD}premises: All A are B | x is a B\nso: x is an A`));
    expect(html).toContain('venn-invalid');
    expect(html).toContain('not shown: invalid');
  });
  it('leaves the tag off with verdict: off, and has no conclusion line without so:', () => {
    const html = renderVennFigure(ok(`${SRC}\nverdict: off`));
    expect(html).toContain('<span class="venn-text">the 7:10 is a ferry from Pier 2</span></li>');
    expect(html).not.toContain('venn-verdict');
    expect(renderVennFigure(ok(`${HEAD0}premises: All A are B`))).not.toContain('venn-conclusion');
  });
  it('describes the shaded regions, where the mark is, and the verdict, in words', () => {
    const d = describeVenn(ok(SRC));
    expect(d).toContain('Shaded (hatched) regions are empty: in ferries on the winter timetable, not in ferries from Pier 2.');
    expect(d).toContain('the 7:10 (drawn as a diamond) is in ferries on the winter timetable and ferries from Pier 2.');
    expect(d).toContain('shown in the picture: valid');
    const line = describeVenn(ok(`${HEAD}premises: All A are B | x is a B\nso: x is an A`));
    expect(line).toContain('is on the line between (in ferries on the winter timetable and ferries from Pier 2) and (in ferries from Pier 2, not in ferries on the winter timetable).'.replace('(in ferries on the winter timetable and ferries from Pier 2) and (in ferries from Pier 2, not in ferries on the winter timetable)', '(in ferries from Pier 2, not in ferries on the winter timetable) and (in ferries on the winter timetable and ferries from Pier 2)'));
    expect(line).toContain('not shown in the picture: invalid');
    expect(renderVennSvg(ok(SRC))).toContain('role="img" aria-label="Venn diagram.');
    expect(renderVennFigure(ok(SRC))).toContain('<figcaption class="visually-hidden">Diagram: Venn diagram.');
  });
  it('captions a moving mark for the reading page', () => {
    const html = renderVennFigure(ok(`${HEAD}premises: x is a B @1 | All B are A @2`));
    expect(html).toContain('<p class="groups-moves">The picture shows the 7:10 after it has moved. In the slides it starts on the line between');
    expect(html).toContain(', then is in ferries on the winter timetable and ferries from Pier 2.</p>');
    expect(renderVennFigure(ok(`${HEAD}premises: x is a B`))).not.toContain('groups-moves');
  });
});

describe('in a deck', () => {
  it('becomes a figure that counts with the groups figures, one per block', () => {
    const deck = build(`${HEAD}premises: All A are B | x is an A\nso: x is a B`);
    expect(deck.errors).toEqual([]);
    expect(deck.markdown.split('\n').filter((l) => l.startsWith('<figure class="argmap groups venn"'))).toHaveLength(1);
  });
  it('gives each block in a deck its own svg ids', () => {
    const md = (n: number) => `## S${n}\n\n\`\`\`venn\n${HEAD}premises: All A are B | x is an A\n\`\`\`\n`;
    const deck = buildDeck('t', `# T\n\n---\n\n${md(1)}\n---\n\n${md(2)}`, () => undefined);
    expect(deck.markdown).toContain('id="v1-hatch"');
    expect(deck.markdown).toContain('id="v2-hatch"');
  });
  it('reports errors on the slide and the deck check lists them', () => {
    const deck = build(`${HEAD}premises: Some A are B | x is an A`);
    expect(deck.errors).toEqual([{ slide: 2, message: expect.stringContaining('venn picture 1: line 4') }]);
    expect(deck.markdown).toContain('Venn picture 1 has errors');
    expect(reportDeck(deck).problems).toContainEqual({ level: 'error', slide: 2, message: expect.stringContaining('venn picture 1') });
  });
  it('rejects options on the fence line', () => {
    const deck = buildDeck('t', `# T\n\n---\n\n## S\n\n\`\`\`venn tidy\n${HEAD}premises: All A are B | x is an A\n\`\`\`\n`, () => undefined);
    expect(deck.errors[0].message).toContain('unknown option "tidy"');
  });
});

// ---------------------------------------------------------------------------------------------
// "Shown in the picture" against the validity checker

const KINDS = (gs: GroupId[]): Statement[] => {
  const out: Statement[] = [];
  for (const a of gs) {
    out.push({ kind: 'isA', g: a }, { kind: 'isNotA', g: a });
    for (const b of gs) if (a !== b) out.push({ kind: 'all', a, b }, { kind: 'no', a, b });
  }
  return out;
};
const blockOf = (premises: Statement[], conclusion: Statement, groups: GroupId[]): VennBlock => ({
  groups,
  names: { plural: {}, singular: {}, x: 'x' },
  hasX: true,
  premises: premises.map((statement) => ({ statement, step: 1 })),
  conclusion: { statement: conclusion, step: 1 },
  labels: true,
  verdict: true,
});

describe('"shown in the picture" and the validity checker', () => {
  const gs: GroupId[] = ['A', 'B', 'C'];
  const all = KINDS(gs);
  const cases: [Statement[], Statement][] = [];
  for (const c of all) {
    cases.push([[], c]);
    for (const p of all) {
      cases.push([[p], c]);
      for (const q of all) if (formatStatement(q) > formatStatement(p)) cases.push([[p, q], c]);
    }
  }
  // Three premises: a deterministic sample.
  let seed = 7;
  const next = (n: number) => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) % n);
  for (let i = 0; i < 400; i++) cases.push([[all[next(all.length)], all[next(all.length)], all[next(all.length)]], all[next(all.length)]]);

  /** A premise set whose diagram has a group's whole circle shaded away, or contradicts itself: the checker (which assumes every group has a member) then calls the argument valid whatever the conclusion. */
  const degenerate = (b: VennBlock) => {
    const final = vennStates(b).slice(-1)[0];
    const empty = b.groups.some((g) => regionsFor(b.groups).filter((r) => r.split('&').includes(g)).every((r) => final.shaded.includes(r)));
    return empty || (final.possible !== null && final.possible.length === 0);
  };

  it('agree for every argument made of all, no and x statements over three groups, except those that empty a group or contradict themselves', () => {
    let compared = 0;
    let skipped = 0;
    const disagreements: string[] = [];
    for (const [premises, conclusion] of cases) {
      // Every group the argument mentions must be drawn; the checker only asks for members of those mentioned.
      const b = blockOf(premises, conclusion, gs);
      if (degenerate(b)) {
        skipped++;
        continue;
      }
      const arg = vennArgument(b) as Argument;
      const verdict = checkValidity(arg);
      if (verdict.kind === 'inductive') throw new Error('unexpected');
      compared++;
      if ((verdict.kind === 'valid') !== shownInPicture(b)) disagreements.push(`${premises.map(formatStatement).join(' | ')}  so  ${formatStatement(conclusion)}: checker ${verdict.kind}, picture ${shownInPicture(b) ? 'shows' : 'does not show'}`);
    }
    expect(disagreements).toEqual([]);
    expect(compared).toBeGreaterThan(3000);
    expect(skipped).toBeGreaterThan(0);
  }, 120000);

  it('the arguments skipped are exactly those where the checker\'s "every group has a member" matters', () => {
    // The textbook case: the premises empty B; the checker (B must have a member) says valid, the picture shows nothing about x.
    const b = blockOf([{ kind: 'no', a: 'A', b: 'B' }, { kind: 'all', a: 'B', b: 'A' }], { kind: 'isA', g: 'B' }, ['A', 'B']);
    expect(degenerate(b)).toBe(true);
    expect(checkValidity(vennArgument(b)!).kind).toBe('valid');
    expect(shownInPicture(b)).toBe(false);
  });
});
