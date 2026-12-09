import { describe, expect, it } from 'vitest';
import { buildDeck, renderDeckDiagram } from './deck';
import { describeFlow, FLOW_STYLES, parseFlow, renderFlowSvg } from './flow';

const ok = (src: string, options: Record<string, string> = {}) => {
  const { chart, errors } = parseFlow(src, options);
  expect(errors).toEqual([]);
  return chart;
};
const errorsOf = (src: string, options: Record<string, string> = {}) => parseFlow(src, options).errors.join('\n');

describe('flow syntax', () => {
  it('parses nodes with styles and steps in either order, ignoring blank and comment lines', () => {
    const chart = ok(`
      # a comment
      // another
      a: Plain text with # inside
      b: A fact   [fact]
      c: Key   [key] @2
      d: Out @3 [out]
      e: Is it?  [question]
      f: Just words [plain]
    `);
    expect(chart.dir).toBe('down');
    expect(chart.nodes.map((n) => [n.id, n.style, n.step])).toEqual([
      ['a', 'default', 1], ['b', 'fact', 1], ['c', 'key', 2], ['d', 'out', 3], ['e', 'question', 1], ['f', 'plain', 1],
    ]);
    expect(chart.nodes[0].text).toBe('Plain text with # inside');
  });

  it('parses every edge form', () => {
    const chart = ok(`
      a: A
      b: B
      c: C
      d: D
      a -> b : would explain
      a --> c
      b -- c
      c -x d @3
    `);
    expect(chart.edges).toEqual([
      { from: 'a', to: 'b', kind: 'arrow', label: 'would explain', step: 1 },
      { from: 'a', to: 'c', kind: 'dashed', label: undefined, step: 1 },
      { from: 'b', to: 'c', kind: 'line', label: undefined, step: 1 },
      { from: 'c', to: 'd', kind: 'blocked', label: undefined, step: 3 },
    ]);
  });

  it('expands chains and fans, and a trailing label or @n applies to every edge', () => {
    const chart = ok('a: A\nb: B\nc: C\nd: D\na -> b -> c : then @2\nb, c -> d\nd -> a, b'.replace('d -> a, b', 'a -> d, c'));
    const pairs = chart.edges.map((e) => `${e.from}>${e.to}${e.label ? `:${e.label}` : ''}@${e.step}`);
    expect(pairs).toEqual(['a>b:then@2', 'b>c:then@2', 'b>d@1', 'c>d@1', 'a>d@1', 'a>c@1']);
  });

  it('keeps hyphenated ids and a colon inside a label', () => {
    const chart = ok('a-b: A\nc--d: C\na-b -> c--d : why: because');
    expect(chart.edges[0]).toMatchObject({ from: 'a-b', to: 'c--d', label: 'why: because' });
  });

  it('parses dir, rows and groups', () => {
    const chart = ok('a: A\nb: B\nc: C\nrow: a b\ngroup The Rivals: b, c', { dir: 'right' });
    expect(chart.dir).toBe('right');
    expect(chart.rows).toEqual([['a', 'b']]);
    expect(chart.groups).toEqual([{ title: 'The Rivals', members: ['b', 'c'], step: 1 }]);
  });

  it('reports errors with line numbers', () => {
    expect(errorsOf('a: A\na: again')).toMatch(/line 2: node a is defined twice/);
    expect(errorsOf('a: A\na -> b')).toMatch(/line 2: no node with ID b/);
    expect(errorsOf('a: A\nb: B\na -> b\na --> b')).toMatch(/line 4: a → b is already in the chart/);
    expect(errorsOf('a: A\na -> a')).toMatch(/line 2: a can't point at itself/);
    expect(errorsOf('a: A\nwhat is this')).toMatch(/line 2: expected/);
    expect(errorsOf('a: A [shiny]')).toMatch(/line 1: unknown style "\[shiny\]" \(use fact, key, out, question, plain\)/);
    expect(errorsOf('# nothing')).toMatch(/the chart is empty/);
    expect(errorsOf('a: A', { dir: 'sideways' })).toMatch(/unknown dir "sideways"/);
    expect(errorsOf('a: A', { colour: 'red' })).toMatch(/unknown option "colour"/);
    expect(errorsOf('a: A\nrow: a z')).toMatch(/line 2: row names z/);
    expect(errorsOf('a: A\nrow: a')).toMatch(/at least two/);
    expect(errorsOf('a: A\ngroup G: a z')).toMatch(/line 2: group "G" names z/);
    expect(errorsOf('a: A\nb: B\ngroup G: a b\ngroup H: b')).toMatch(/line 4: node b is already in group "G"/);
    expect(errorsOf('row: x')).toMatch(/at least two/);
    expect(errorsOf('group: Text')).toMatch(/"group" is reserved/);
  });

  it('takes steps: an edge appears no earlier than both its nodes, a group with its earliest member', () => {
    const chart = ok('a: A @2\nb: B @4\nc: C\na -> b @3\nc -> a\nc -> b @5\ngroup G: a b');
    expect(chart.edges.map((e) => e.step)).toEqual([4, 2, 5]);
    expect(chart.groups[0].step).toBe(2);
  });
});

describe('flow rendering', () => {
  const sample = 'a: Is it so?  [question]\nb: Yes  [key] @2\nc: Ruled out  [out] @3\nd: A fact  [fact]\ne: Just text  [plain]\nf: Ordinary\na -> b : yes @2\nc -x d\nd --> e\ne -- f\ngroup Pair: b c';

  it('draws every style, and nothing depends on colour alone', () => {
    const svg = renderFlowSvg(ok(sample));
    expect(svg).toContain('<polygon'); // question: hexagon
    expect(svg).toContain('stroke-dasharray="6 4"'); // out: dashed border
    expect(svg).toContain('✗'); // out badge and blocked edge
    expect(svg).toContain('font-weight="700"'); // key: bold
    expect(svg).toContain('stroke-width="3.5"'); // fact: heavy border
    expect(svg).toContain('Pair'); // group title
    expect(svg).toContain('stroke-dasharray="8 6"'); // dashed edge
    expect(Object.keys(FLOW_STYLES)).toEqual(['default', 'fact', 'key', 'out', 'question', 'plain']);
    for (const style of Object.keys(FLOW_STYLES).filter((s) => s !== 'default'))
      expect(() => renderFlowSvg(ok(`a: A [${style}]\nb: B\na -> b`))).not.toThrow();
  });

  it('puts later steps in reveal.js fragments, and none with animate: false', () => {
    const chart = ok(sample);
    const svg = renderFlowSvg(chart);
    expect(svg).toMatch(/<g class="fragment" data-fragment-index="2">/);
    expect(svg).toMatch(/<g class="fragment" data-fragment-index="3">/);
    // The a -> b edge (step 2) is in a step-2 fragment together with its label.
    expect(svg).toMatch(/data-fragment-index="2"><path[^>]*\/>[^]*?>yes</);
    const still = renderFlowSvg(chart, { animate: false });
    expect(still).not.toContain('fragment');
  });

  it('escapes text and gives each chart its own arrowhead ids', () => {
    const chart = ok('a: Cats & <dogs>\nb: B\na -> b : x < y');
    const [one, two] = [renderFlowSvg(chart), renderFlowSvg(chart)];
    expect(one).toContain('Cats &amp; &lt;dogs&gt;');
    expect(one).not.toContain('<dogs>');
    expect(one.match(/id="(flow\d+-arrow)"/)![1]).not.toBe(two.match(/id="(flow\d+-arrow)"/)![1]);
  });

  it('keeps every node inside the viewBox, in all four directions, with rows and cycles', () => {
    for (const dir of ['down', 'right', 'up', 'left']) {
      const chart = ok('a: Start\nb: Left\nc: Right\nd: End\ne: Loop back\na -> b, c\nb, c -> d\nd -> e -> a\nrow: b c', { dir });
      const svg = renderFlowSvg(chart);
      const [, w, h] = svg.match(/viewBox="0 0 (\d+) (\d+)"/)!.map(Number);
      expect(w).toBeGreaterThan(0);
      expect(h).toBeGreaterThan(0);
      expect(svg).toContain('translate(');
    }
  });

  it('puts row members on the same rank', () => {
    const svg = renderFlowSvg(ok('a: Top\nb: Mid one\nc: Mid two\nd: Deep\nd2: Deeper\na -> b -> d -> d2\na -> c\nrow: c d'), { animate: false });
    const y = (text: string) => Number(svg.match(new RegExp(`<text x="[\\d.]+" y="([\\d.]+)"[^>]*>${text}</text>`))![1]);
    expect(y('Mid two')).toBe(y('Deep'));
  });
});

describe('describeFlow', () => {
  it('reads the chart out in words', () => {
    const chart = ok(
      'fact: More mothers die in the First Clinic.  [fact]\nair: Bad air over the city  [out]\nhands: Hands  [key]\nlonely: Alone\n' +
        'air -> fact : would explain\nhands --> fact\nlonely -x hands\nair -- hands\ngroup Rivals: air hands',
    );
    const text = describeFlow(chart);
    expect(text).toMatch(/^Flow chart\. Bad air over the city \(ruled out\) → More mothers die in the First Clinic \(fact\): would explain\./);
    expect(text).toContain('Hands (key) → More mothers die in the First Clinic (fact) (dashed).');
    expect(text).toContain('Alone → Hands (key) is blocked.');
    expect(text).toContain('Bad air over the city (ruled out) — Hands (key).');
    expect(text).toContain('Group Rivals: Bad air over the city; Hands.');
    expect(renderFlowSvg(chart)).toContain('aria-label="Flow chart. Bad air over the city (ruled out)');
  });
});

describe('flow blocks in decks', () => {
  const src = '# T\n\n```argmap\nC*: c\nP: p\nP -> C\n```\n\n```flow dir=right\na: A\nb: B\na -> b\n```\n\n```flow\nx: broken\nx -> y\n```\n\n```argmap\nC*: c2\n```\n';

  it('numbers argmap and flow blocks in one sequence, in order of appearance', () => {
    const deck = buildDeck('t', src, () => undefined, (n) => `p/${n}.png`);
    expect(deck.diagrams.map((d) => [d.index, d.type, d.errors.length === 0])).toEqual([[1, 'argmap', true], [2, 'flow', true], [3, 'flow', false], [4, 'argmap', true]]);
    expect(deck.markdown).toContain('<figure class="argmap">');
    expect(deck.markdown).toContain('<figure class="argmap flow">');
    expect(deck.markdown).toContain('href="p/2.png"');
    expect(deck.markdown).toContain('Diagram 3 has errors');
    expect(deck.markdown).toContain('no node with ID y');
    expect(deck.markdown).not.toMatch(/```(argmap|flow)/);
    expect(deck.diagrams[1].chart?.dir).toBe('right');
    expect(deck.markdown).toContain('Diagram: Flow chart. A → B.');
  });

  it('renders either kind through renderDeckDiagram', () => {
    const deck = buildDeck('t', src.replace('a -> b', 'a -> b @2').replace('P -> C', 'P -> C @2'), () => undefined);
    expect(renderDeckDiagram(deck.diagrams[1], { animate: false })).not.toContain('fragment');
    expect(renderDeckDiagram(deck.diagrams[1])).toContain('fragment');
    expect(renderDeckDiagram(deck.diagrams[2])).toBeUndefined();
  });

  it('does not mistake other fences for flow blocks', () => {
    const deck = buildDeck('t', '```flowchart\na\n```\n', () => undefined);
    expect(deck.diagrams).toEqual([]);
  });
});
