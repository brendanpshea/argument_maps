import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { compileLesson } from '../lesson/compile';
import { lessonImageFiles } from '../lesson/lessonImages';
import type { Lesson } from '../model/types';
import { buildDeck } from './deck';
import { parseBibtex } from './refs';
import { parseArgmap } from './parse';
import { renderDiagramSvg } from './svg';
import { claimStatuses } from '../model/dialectic';
import { diagramFromLesson } from './fromLesson';

const root = join(__dirname, '../..');
const lessons = new Map<string, Lesson>(
  readdirSync(join(root, 'lessons'))
    .filter((f) => /\.ya?ml$/.test(f))
    .map((f) => {
      const l = compileLesson(readFileSync(join(root, 'lessons', f), 'utf8'), f, { images: lessonImageFiles });
      return [l.id, l];
    }),
);

describe('argmap syntax', () => {
  it('parses claims, linked premises, objections, evaluations, and steps', () => {
    const { diagram, errors } = parseArgmap(`
      # a comment
      C*: The butler is the thief
      P1: Only the butler had a key
      P2: Whoever stole had to use the key
      O: The butler has an alibi   @2
      P1 + P2 -> C  [deductive, valid]
      O -x C
    `);
    expect(errors).toEqual([]);
    expect(diagram.conclusion).toBe('C');
    expect(diagram.links[0]).toMatchObject({ type: 'support', from: ['P1', 'P2'], to: 'C', evaluation: { type: 'deductive', quality: 'valid' }, step: 1 });
    // A link appears no earlier than its claims.
    expect(diagram.links[1]).toMatchObject({ type: 'objection', step: 2 });
  });

  it('finds the conclusion without a star, and treats => as an explanation', () => {
    const { diagram } = parseArgmap('X: The streets are wet\nE: It rained\nE => X');
    expect(diagram).toMatchObject({ kind: 'explanation', conclusion: 'X' });
  });

  it('reports mistakes clearly', () => {
    const { errors } = parseArgmap('A: a\nA: again\nA -> B\nB => A\nnonsense here\nA -> A [deductive, soggy]');
    expect(errors.join('\n')).toMatch(/defined twice/);
    expect(errors.join('\n')).toMatch(/no claim with ID B/);
    expect(errors.join('\n')).toMatch(/expected "ID: text"/);
    expect(errors.join('\n')).toMatch(/unknown evaluation "soggy"/);
    expect(errors.join('\n')).toMatch(/can't bear on itself/);
    expect(errors.join('\n')).toMatch(/not both/);
  });

  it('renders SVG with fragments for later steps and escaped text', () => {
    const { diagram } = parseArgmap('C*: Cats & dogs <are> pets\nP: Reason\nP -> C @2');
    const svg = renderDiagramSvg(diagram);
    expect(svg).toMatch(/^<svg /);
    expect(svg).toContain('Cats &amp; dogs &lt;are&gt; pets');
    expect(svg).toContain('class="fragment" data-fragment-index="2"');
    expect(svg).toContain('SUPPORTS');
    expect(svg).toContain('MAIN CONCLUSION');
    // No evaluations, no key and no dashes.
    expect(svg).not.toContain('argmap-legend');
    expect(svg).not.toContain('stroke-dasharray');
  });

  it('gives each diagram its own arrowhead ids, so arrows survive many diagrams on one page', () => {
    const { diagram } = parseArgmap('C*: C\nP: P\nP -> C');
    const ids = (svg: string) => [...svg.matchAll(/<marker id="([^"]+)"/g)].map((m) => m[1]);
    const [a, b] = [renderDiagramSvg(diagram), renderDiagramSvg(diagram)];
    expect(ids(a).filter((id) => ids(b).includes(id))).toEqual([]);
    // Every arrow points at a marker in its own diagram.
    for (const svg of [a, b]) {
      for (const [, ref] of svg.matchAll(/marker-end="url\(#([^)]+)\)"/g)) expect(ids(svg)).toContain(ref);
    }
  });
});

describe('challenged and answered claims', () => {
  const obj = (from: string, to: string) => ({ type: 'objection', from: [from], to });

  it("works out each claim's status from the objections alone", () => {
    const support = { type: 'support', from: ['S', 'R'], to: 'C' };
    expect([...claimStatuses([support])]).toEqual([]);
    // An unanswered objection challenges its target.
    expect(claimStatuses([support, obj('O', 'R')]).get('R')).toBe('challenged');
    // A rebuttal answers the objection: the target is answered, the objection challenged.
    const answered = claimStatuses([support, obj('O', 'R'), obj('Q', 'O')]);
    expect(answered.get('R')).toBe('answered');
    expect(answered.get('O')).toBe('challenged');
    // A rebuttal that is itself rebutted no longer answers anything.
    const back = claimStatuses([support, obj('O', 'R'), obj('Q', 'O'), obj('X', 'Q')]);
    expect([back.get('R'), back.get('O'), back.get('Q')]).toEqual(['challenged', 'answered', 'challenged']);
    // One unanswered objection is enough, even if another is answered.
    expect(claimStatuses([obj('O', 'R'), obj('Q', 'O'), obj('P', 'R')]).get('R')).toBe('challenged');
    // A linked objection falls if any of its claims is challenged.
    expect(claimStatuses([{ type: 'objection', from: ['A', 'B'], to: 'R' }, obj('Q', 'B')]).get('R')).toBe('answered');
    // Cycles don't hang.
    expect(claimStatuses([obj('A', 'B'), obj('B', 'A')]).size).toBe(2);
  });

  it('parses unstated premises and draws them dashed', () => {
    const { diagram, errors } = parseArgmap('C*: C\nR (unstated): R\nS: S\nS + R -> C');
    expect(errors).toEqual([]);
    expect(diagram.claims.find((c) => c.id === 'R')?.tag).toBe('unstated');
    expect(renderDiagramSvg(diagram)).toContain('stroke-dasharray="6 4"');
    expect(parseArgmap('R (hidden): R').errors.join()).toMatch(/unknown note/);
  });

  it('shows status changes on the click they happen, and only the final state when static', () => {
    const { diagram } = parseArgmap('C*: C\nR: R\nO: O @2\nQ: Q @3\nR -> C\nO -x R\nQ -x O');
    const svg = renderDiagramSvg(diagram);
    // R is challenged from click 2 until click 3, then answered.
    expect(svg).toMatch(/<g class="fragment fade-out" data-fragment-index="3"><g class="fragment" data-fragment-index="2"><g class="argmap-status challenged">/);
    expect(svg).toMatch(/<g class="fragment" data-fragment-index="3"><g class="argmap-status answered">/);
    expect(svg).toContain('? CHALLENGED');
    expect(svg).toContain('✓ ANSWERED');
    const still = renderDiagramSvg(diagram, { animate: false });
    expect(still).not.toContain('fade-out');
    expect(still.match(/argmap-status/g)).toHaveLength(2); // R answered, O challenged
  });

  it("marks the survey lesson's unstated premise and its challenge", () => {
    const { diagram } = diagramFromLesson(lessons.get('survey')!, 2);
    expect(diagram!.claims.find((c) => c.id === 'r')?.tag).toBe('unstated');
    expect(renderDiagramSvg(diagram!, { animate: false })).toContain('? CHALLENGED');
  });
});

describe('diagram edge cases', () => {
  it('rejects empty diagrams, duplicate links and repeated premises', () => {
    expect(parseArgmap('').errors.join()).toMatch(/empty/);
    expect(parseArgmap('C: c\nP: p\nP -> C\nP -> C').errors.join()).toMatch(/already in the diagram/);
    expect(parseArgmap('C: c\nP: p\nP + P -> C').errors.join()).toMatch(/listed twice/);
  });

  it('accepts @n and [evaluation] in either order', () => {
    for (const line of ['P -> C @2 [deductive, valid]', 'P -> C [deductive, valid] @2']) {
      const { diagram, errors } = parseArgmap(`C*: c\nP: p\n${line}`);
      expect(errors).toEqual([]);
      expect(diagram.links[0]).toMatchObject({ step: 2, evaluation: { type: 'deductive', quality: 'valid' } });
    }
    // Brackets in a claim's text are just text.
    expect(parseArgmap('C*: Smith [sic] said so').diagram.claims[0].text).toBe('Smith [sic] said so');
  });

  it('copes with claim ids that clash with internal names', () => {
    for (const id of ['link0', 'l:0', 'constructor', 'toString']) {
      const safe = id.replace(':', '-');
      const { diagram, errors } = parseArgmap(`${safe}*: first\nP: p\nQ: q\nP -> ${safe}\nQ -x P`);
      expect(errors).toEqual([]);
      const svg = renderDiagramSvg(diagram);
      expect(svg).not.toMatch(/NaN|undefined|Infinity/);
      expect(svg).toContain('MAIN CONCLUSION');
    }
  });

  it('escapes text, drops characters XML forbids, and breaks very long words', () => {
    const { diagram } = parseArgmap('C*: He said "hi" & x < y\u0001\nP: https://example.com/a/very/long/path/that/never/ends\nP -> C');
    const svg = renderDiagramSvg(diagram);
    expect(svg).toContain('He said &quot;hi&quot; &amp; x &lt; y');
    expect(svg).not.toContain('\u0001');
    const lines = [...svg.matchAll(/<text [^>]*font-size="15"[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);
    expect(lines.filter((l) => l.includes("example")).every((l) => l.length <= 41)).toBe(true);
    expect(lines.filter((l) => !l.includes("&")).join("")).toContain("https://example.com/a/ver");
  });

  it('settles mutual objections the same way whatever their order', () => {
    const ab = claimStatuses([{ type: 'objection', from: ['A'], to: 'B' }, { type: 'objection', from: ['B'], to: 'A' }]);
    const ba = claimStatuses([{ type: 'objection', from: ['B'], to: 'A' }, { type: 'objection', from: ['A'], to: 'B' }]);
    expect(ab.get('A')).toBe(ab.get('B'));
    expect(ba.get('A')).toBe(ab.get('A'));
  });

  it('takes the deck title from the slides, not from a comment in a diagram', () => {
    const deck = buildDeck('t', '```argmap\n# a comment\nC: c\n```\n\n# Real Title\n', () => undefined);
    expect(deck.title).toBe('Real Title');
  });
});

describe('deck conventions', () => {
  it('numbers Q: questions and lists the pictures a deck still needs', () => {
    const deck = buildDeck('t', '# T\n\nQ: First?\n\n```text\nQ: not a question\n```\n\nIMAGE: A map <of> Athens | Wikimedia Commons\n\nQ: Is *this* <b> second?\n', () => undefined);
    expect(deck.questions).toEqual(['First?', 'Is *this* <b> second?']);
    expect(deck.markdown).toContain('<p class="question"><strong>Q2.</strong> Is *this* <b> second?'.replace('*this*', '<em>this</em>').replace('<b>', '&lt;b>') + '</p>');
    expect(deck.markdown).toContain('Q: not a question');
    expect(deck.images).toEqual([{ description: 'A map <of> Athens', source: 'Wikimedia Commons' }]);
    expect(deck.markdown).toContain('A map &lt;of> Athens');
  });
});

describe('deck readings', () => {
  const src = [
    '# T', '', 'Q: One?', '', 'Reading: First *line*.', '', 'More **prose**:', '', '- a', '', 'Note: teacher only', '',
    '---', '', '## Two', '', 'Reading:', 'Runs to the end of the slide.', '', '---', '', '## Three', '', 'Note: nothing here', '',
    '```text', 'Reading: not a marker', 'Note: nor this', '```', '', '---', '', '## Four', '',
  ].join('\n');

  it('counts slides and slides with a reading, ignoring code fences', () => {
    const deck = buildDeck('t', src, () => undefined);
    expect(deck.slides).toBe(4);
    expect(deck.readings).toBe(2);
    expect(deck.markdown).toContain('Reading: not a marker');
    expect(deck.questions).toEqual(['One?']);
  });

  it('wraps each reading in a div that ends before Note: or the next slide', () => {
    const md = buildDeck('t', src, () => undefined).markdown;
    expect(md.match(/<div class="reading">/g)).toHaveLength(2);
    expect(md.match(/<\/div>/g)).toHaveLength(2);
    expect(md).toMatch(/<div class="reading">\n\nFirst \*line\*\.[\s\S]*- a\n+<\/div>\nNote: teacher only/);
    expect(md).toMatch(/Runs to the end of the slide\.\n+<\/div>\n---/);
  });
});

describe('decks', () => {
  const decks = readdirSync(join(root, 'decks')).filter((f) => f.endsWith('.md') && f !== 'README.md');

  const references = parseBibtex(readFileSync(join(root, 'course', 'refs.bib'), 'utf8'));

  it.each(decks)('%s: every diagram, passage and citation renders', (file) => {
    const deck = buildDeck(file, readFileSync(join(root, 'decks', file), 'utf8'), (id) => lessons.get(id), undefined, references);
    for (const d of deck.diagrams) expect(d.errors, `diagram ${d.index}`).toEqual([]);
    expect(deck.errors.map((e) => `${file}, slide ${e.slide}: ${e.message}`)).toEqual([]);
    expect(deck.markdown).not.toMatch(/```argmap/);
  });

  it('renders lesson references, including evaluation badges and explanations', () => {
    const deck = buildDeck('t', '```argmap lesson=butler\n```\n\n```argmap lesson=autumn-leaves step=2\n```\n\n```argmap lesson=nope\n```', (id) => lessons.get(id));
    // Judged links show the verdict as the label and the type in the badge; failed ones are broken by a ✗.
    expect(deck.diagrams[0].svg).toContain('✗ INVALID');
    expect(deck.diagrams[0].svg).toContain('✓ VALID');
    expect(deck.diagrams[0].svg).toContain('∴ deductive');
    expect(deck.diagrams[0].svg).toContain('#646a72'); // failed links are grey
    expect(deck.diagrams[0].svg).toContain('stroke-dasharray'); // inductive links are dashed
    expect(deck.diagrams[0].svg).toContain('argmap-legend');
    expect(deck.diagrams[0].svg).toContain('The butler is the thief'); // capitalised for display
    expect(deck.diagrams[1].svg).toContain('EXPLAINS');
    expect(deck.diagrams[1].svg).toContain('EXPLANANDUM');
    expect(deck.diagrams[2].errors[0]).toMatch(/no lesson with id "nope"/);
    expect(deck.markdown).toContain('argmap-error');
  });
});
