import { countLabels } from './deck';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { buildDeck } from './deck';
import { reportDeck } from './deckReport';
import { parsePassage } from './passage';
import { renderStandardForm } from './deck';
import { BibtexError, parseBibtex, shortCitation, type Reference } from './refs';

const build = (src: string, refs: Reference[] = []) => buildDeck('t', src, () => undefined, undefined, refs);

// ---- Outcome tags and the deck report ----

/** A small deck that meets every rule: two outcomes, each taught, modelled twice, practised, checked. */
const GOOD = `# Title
<!-- outcome: none -->

---

## What you will be able to do
<!-- outcomes -->
<!-- outcome: none -->

1. **Find** the conclusion.
2. Write it in *standard form*.

---

## Conclusions
<!-- outcome: 1 teach -->

> A conclusion is what the argument is trying to show.

---

## Example one
<!-- outcome: 1 model -->

\`\`\`argmap
C*: c
P1: p
P1 -> C
\`\`\`

---

## Example two
<!-- outcome: 1, 2 model -->

| a | b |
|---|---|
| 1 | 2 |

---

## Standard form
<!-- outcome: 2 teach -->

![diagram](x.png)

---

## Your turn
<!-- outcome: 1 practice -->
<!-- outcome: 2 model -->

Q: What is the conclusion here?

\`\`\`passage
[c: Take an umbrella], {because} [p: it will rain].
\`\`\`

---

## Your turn again
<!-- outcome: 2 practice -->

IMAGE: a picture | somewhere

---

## Self-test
<!-- outcome: 1, 2 check -->

> Quiz.

---

## Takeaways
<!-- outcome: none -->
`;

const problemsOf = (src: string) => reportDeck(build(src)).problems;
const messages = (src: string, level?: 'error' | 'warning') => problemsOf(src).filter((p) => !level || p.level === level).map((p) => p.message);

describe('outcome tags', () => {
  it('reads the outcomes list and each slide\'s tags, and leaves no trace in the Markdown', () => {
    const deck = build(GOOD);
    expect(deck.outcomes).toEqual(['Find the conclusion.', 'Write it in standard form.']);
    expect(deck.slideInfo.map((s) => s.heading)).toEqual([
      'Title', 'What you will be able to do', 'Conclusions', 'Example one', 'Example two', 'Standard form', 'Your turn', 'Your turn again', 'Self-test', 'Takeaways',
    ]);
    expect(deck.slideInfo[4].tags).toEqual([{ outcomes: [1, 2], role: 'model' }]);
    expect(deck.slideInfo[6].tags).toEqual([{ outcomes: [1], role: 'practice' }, { outcomes: [2], role: 'model' }]);
    expect(deck.slideInfo[6].questions).toBe(1);
    expect(deck.slides).toBe(10);
    expect(deck.markdown).not.toMatch(/<!--\s*outcome/);
  });

  it('keeps reveal\'s own slide and element comments', () => {
    const deck = build('# T\n\n---\n\n## S\n<!-- .slide: class="compact" -->\n<!-- outcome: none -->\n\n- one <!-- .element: class="fragment" --><!-- outcome: 1 teach -->\n');
    expect(deck.markdown).toContain('<!-- .slide: class="compact" -->');
    expect(deck.markdown).toContain('- one <!-- .element: class="fragment" -->');
    expect(deck.markdown).not.toContain('outcome');
    expect(deck.slideInfo[1].tags.map((t) => t.role)).toEqual(['none', 'teach']);
  });

  it('ignores tags inside code fences', () => {
    const deck = build('# T\n\n```text\n<!-- outcome: 1 teach -->\n```\n');
    expect(deck.slideInfo[0].tags).toEqual([]);
    expect(deck.markdown).toContain('<!-- outcome: 1 teach -->');
  });

  it('counts a visual only on the slide itself, not in its reading', () => {
    const deck = build('# T\n\nWords.\n\nReading:\n![x](y.png)\n\n---\n\n## B\n\n> quote\n\n---\n\n## C\n\n| a | b |\n|---|---|\n| 1 | 2 |\n');
    expect(deck.slideInfo.map((s) => s.visual)).toEqual([false, true, true]);
  });
});

describe('deck report', () => {
  it('passes a clean deck, with a row per outcome', () => {
    const { rows, problems } = reportDeck(build(GOOD));
    expect(problems).toEqual([]);
    expect(rows).toEqual([
      { outcome: 1, text: 'Find the conclusion.', teach: 1, model: 2, practice: 1, check: 1 },
      { outcome: 2, text: 'Write it in standard form.', teach: 1, model: 2, practice: 1, check: 1 },
    ]);
  });

  it('warns once about a deck with no outcomes slide', () => {
    expect(problemsOf('# T\n\n---\n\n## A\n')).toEqual([{ level: 'warning', message: 'no outcome tags' }]);
  });

  it('errors on an outcome with no teach, too few models, no practice or no check', () => {
    const bad = GOOD.replace('<!-- outcome: 1 teach -->', '<!-- outcome: none -->')
      .replace('<!-- outcome: 1, 2 model -->', '<!-- outcome: 2 model -->')
      .replace('<!-- outcome: 2 practice -->', '<!-- outcome: none -->')
      .replace('<!-- outcome: 1, 2 check -->', '<!-- outcome: 1 check -->');
    const errors = messages(bad, 'error').join('\n');
    expect(errors).toContain('outcome 1 (Find the conclusion.) has no teach slide');
    expect(errors).toContain('outcome 1 (Find the conclusion.) has only 1 model slide');
    expect(errors).toContain('outcome 2 (Write it in standard form.) has no practice slide');
    expect(errors).toContain('outcome 2 (Write it in standard form.) has no check slide');
  });

  it('errors when the first practice comes before the second model', () => {
    const early = GOOD.replace('## Example one\n<!-- outcome: 1 model -->', '## Example one\n<!-- outcome: 1 model -->\n<!-- outcome: 1 practice -->');
    const p = problemsOf(early).find((x) => /comes before the second model/.test(x.message));
    expect(p).toMatchObject({ level: 'error', slide: 4 });
  });

  it('errors on a tag naming a missing outcome, an unreadable tag and an untagged slide', () => {
    const bad = GOOD.replace('<!-- outcome: 2 teach -->', '<!-- outcome: 3 teach -->')
      .replace('<!-- outcome: 2 practice -->', '<!-- outcome: 2 practise -->')
      .replace('<!-- outcome: 1 teach -->\n', '');
    const found = problemsOf(bad);
    expect(found).toContainEqual({ level: 'error', slide: 6, message: 'tag names outcome 3, but the deck has 2 outcomes' });
    expect(found.some((p) => p.slide === 8 && /cannot read the tag/.test(p.message))).toBe(true);
    expect(found).toContainEqual({ level: 'error', slide: 3, message: 'slide has no outcome tag (use <!-- outcome: none --> for a framing slide)' });
  });

  it.each(['partner', 'neighbour', 'neighbor', 'the person next to you', 'in pairs', 'with a pair', 'your group', 'in groups', 'as a class', 'with a classmate', 'turn to'])(
    'errors on a question that says "%s"',
    (phrase) => {
      const bad = GOOD.replace('Q: What is the conclusion here?', `Q: Discuss this ${phrase.toUpperCase()} and decide.`);
      expect(problemsOf(bad)).toContainEqual(expect.objectContaining({ level: 'error', slide: 7, message: expect.stringContaining('Q1 assumes other people') }));
    },
  );

  it('does not mistake "return to" for "turn to"', () => {
    expect(messages(GOOD.replace('Q: What is the conclusion here?', 'Q: Does she return to the safe?'))).toEqual([]);
  });

  it('warns about more than two slides in a row without a visual, skipping framing slides', () => {
    const text = (n: number, tag: string) => `\n---\n\n## Words ${n}\n${tag}\n\nJust text.\n`;
    const src = GOOD + text(1, '<!-- outcome: 1 teach -->') + text(2, '<!-- outcome: none -->') + text(3, '<!-- outcome: 1 teach -->') + text(4, '<!-- outcome: 1 teach -->');
    const warnings = problemsOf(src).filter((p) => p.level === 'warning');
    expect(warnings).toEqual([expect.objectContaining({ slide: 14, message: expect.stringContaining('3 slides in a row without a visual') })]);
    // Two in a row is fine.
    expect(problemsOf(GOOD + text(1, '<!-- outcome: 1 teach -->') + text(2, '<!-- outcome: 1 teach -->'))).toEqual([]);
  });

  it('warns about more than 40 slides', () => {
    let src = GOOD;
    for (let i = 0; i < 31; i++) src += `\n---\n\n## More ${i}\n<!-- outcome: 1 teach -->\n\n> quote\n`;
    expect(build(src).slides).toBe(41);
    expect(problemsOf(src)).toEqual([{ level: 'warning', message: '41 slides; more than 40 is too long for one lecture' }]);
    expect(problemsOf(src.replace(/\n---\n\n## More 0\n[\s\S]*?(?=\n---\n\n## More 1\n)/, ''))).toEqual([]);
  });
});

// ---- Marked-up passages ----

const passageDeck = (body: string, info = '') => `# T\n\n---\n\n## P\n\n\`\`\`passage${info}\n${body}\n\`\`\`\n`;
it('marks objections and replies', () => {
  const { paragraphs, errors } = parsePassage('[p: The tank is empty]. {So} [c: we can\'t grill]. [o: I refilled it]. [r2@3: That was last month].');
  expect(errors).toEqual([]);
  const marks = paragraphs[0].flatMap((p) => ('kind' in p ? [`${p.kind}:${p.label}:${p.step}`] : []));
  expect(marks).toEqual(['premise:premise:1', 'indicator:indicator:1', 'conclusion:conclusion:1', 'objection:objection:1', 'reply:reply 2:3']);
});

const PASSAGE = '[c: You should take an umbrella], {because} [p1: it\'s going to rain] and [p2: you have a long walk]. [x: My cousin never carries one.]';

describe('passages', () => {
  it('parses marks, labels and paragraph breaks', () => {
    const { paragraphs, errors } = parsePassage(`${PASSAGE}\n\nA second [p: paragraph] with *style*.`);
    expect(errors).toEqual([]);
    expect(paragraphs).toHaveLength(2);
    expect(paragraphs[0].map((p) => ('kind' in p ? `${p.kind}:${p.label}` : 'text'))).toEqual([
      'conclusion:conclusion', 'text', 'indicator:indicator', 'text', 'premise:P1', 'text', 'premise:P2', 'text', 'aside:aside',
    ]);
    expect(paragraphs[1].map((p) => ('kind' in p ? p.label : 'text'))).toEqual(['text', 'premise', 'text']);
  });

  it('renders one line of HTML with real tag text, inline Markdown and the marks switching on at the first click', () => {
    const md = build(passageDeck('[c: **Bold** claim], {because} [p1: reason].')).markdown;
    const html = md.split('\n').find((l) => l.includes('class="passage'))!;
    expect(html).toContain('<span class="mark mark-c fragment custom mark-on" data-fragment-index="1"><span class="mark-tag">conclusion<span class="visually-hidden">: </span> </span><strong>Bold</strong> claim</span>');
    expect(html).toContain('<span class="mark-tag">P1<span class="visually-hidden">: </span> </span>reason');
    expect(html).toContain('<span class="mark mark-i fragment custom mark-on" data-fragment-index="1"><span class="mark-tag visually-hidden">indicator: </span>because</span>');
  });

  it('turns @n into fragments that restyle rather than reveal, sharing an index across marks', () => {
    const html = build(passageDeck('[c@2: Claim], {because}@2 [p1@3: one] [p2: two]')).markdown;
    expect(html).toContain('class="mark mark-c fragment custom mark-on" data-fragment-index="2"');
    expect(html).toContain('class="mark mark-i fragment custom mark-on" data-fragment-index="2"');
    expect(html).toContain('class="mark mark-p fragment custom mark-on" data-fragment-index="3"');
    expect(html).toContain('<span class="mark mark-p fragment custom mark-on" data-fragment-index="1"><span class="mark-tag">P2');
  });

  it('shows the same text with no marks for marks=off', () => {
    const deck = build(passageDeck(PASSAGE, ' marks=off'));
    const html = deck.markdown.split('\n').find((l) => l.includes('class="passage'))!;
    expect(html).toContain('passage passage-plain');
    expect(html).not.toContain('mark');
    expect(html).toContain('You should take an umbrella, because it&#39;s going'.replace('&#39;', "'"));
    expect(deck.slideInfo[1].visual).toBe(true);
    expect(deck.errors).toEqual([]);
  });

  it('leaves a bracket that is not a mark as text', () => {
    const { paragraphs, errors } = parsePassage('She said [sic] and [see below] and [c: a [note] b].');
    expect(errors).toEqual([]);
    expect(paragraphs[0]).toEqual([{ text: 'She said [sic] and [see below] and ' }, expect.objectContaining({ kind: 'conclusion', text: 'a [note] b' }), { text: '.' }]);
  });

  it.each([
    ['[c: never closed', 'unclosed bracket'],
    ['A {never closed', 'unclosed brace'],
    ['[q: unknown mark]', 'unknown mark "[q:"'],
    ['[c: inside [p: nested] mark]', 'marks cannot nest'],
    ['[c: inside {because} mark]', 'marks cannot nest'],
    ['{a [p: b]}', 'marks cannot nest'],
  ])('reports %j as an error in the same box as a broken diagram', (body, message) => {
    const deck = build(passageDeck(body));
    expect(deck.errors).toEqual([{ slide: 2, message: expect.stringContaining(message) }]);
    expect(deck.markdown).toContain('<div class="argmap-error"><strong>Passage 1 has errors:</strong>');
  });

  it('reports an unknown option, and does not number passages like diagrams', () => {
    const deck = build(passageDeck('[c: a]', ' marks=maybe'));
    expect(deck.errors[0].message).toContain('marks=maybe is not allowed');
    const both = build('# T\n\n```passage\n[c: a]\n```\n\n```argmap\nC*: c\nP1: p\nP1 -> C\n```\n');
    expect(both.diagrams.map((d) => d.index)).toEqual([1]);
    expect(both.errors).toEqual([]);
  });
});

// ---- Citations ----

const BIB = `% a comment line
@Book{Plato-Apology,
  Author = {{Plato}},
  TITLE  = {Apology},
  note   = {Translations are the course author's own}, % trailing comment
}
@book(austen1813,
  author    = "Austen, Jane",
  title     = {Pride and {Prejudice}},
  year      = 1813,
  publisher = {T. Egerton},
)
@article{two,
  author  = {Ann Smith and Brown, Bo},
  title   = "Nested {braces {inside}} here",
  journal = {Journal of Tests},
  year    = {2010}, volume = {4}, number = {2}, pages = {10--20},
  url     = {https://example.org/a?b=1&c=2},
}
@article{three,
  author = {Ann Smith and Bo Brown and Ludwig van Beethoven},
  title  = {Three},
  year   = {2011},
}
@comment{ignored, @book{nope, title = {x}} }
@string{x = "y"}
`;

describe('BibTeX reader', () => {
  const refs = parseBibtex(BIB);
  const get = (key: string) => refs.find((r) => r.key === key)!;

  it('reads entries with braces, quotes, bare numbers, comments and case-insensitive field names', () => {
    expect(refs.map((r) => r.key)).toEqual(['Plato-Apology', 'austen1813', 'two', 'three']);
    expect(get('Plato-Apology')).toMatchObject({ type: 'book', title: 'Apology', note: "Translations are the course author's own", author: [{ last: 'Plato' }] });
    expect(get('austen1813')).toMatchObject({ title: 'Pride and Prejudice', year: '1813', publisher: 'T. Egerton' });
    expect(get('two')).toMatchObject({ title: 'Nested braces inside here', pages: '10–20', volume: '4', number: '2', url: 'https://example.org/a?b=1&c=2' });
  });

  it('handles "Last, First", "First Last", single names and particles', () => {
    expect(get('austen1813').author).toEqual([{ last: 'Austen', first: 'Jane' }]);
    expect(get('two').author).toEqual([{ last: 'Smith', first: 'Ann' }, { last: 'Brown', first: 'Bo' }]);
    expect(get('three').author[2]).toEqual({ last: 'van Beethoven', first: 'Ludwig' });
    expect(parseBibtex('@book{k, author = {Plato}, title = {T}}')[0].author).toEqual([{ last: 'Plato' }]);
  });

  it('names the line of a syntax error', () => {
    expect(() => parseBibtex('@book{k,\n  title = "never closed,\n}')).toThrow(BibtexError);
    expect(() => parseBibtex('@book{k,\n  title = "never closed,\n}')).toThrow(/line 2/);
    expect(() => parseBibtex('@book{k, title = {a}}\n@book{k, title = {b}}')).toThrow(/used twice/);
  });

  it('reads the course\'s own refs.bib', () => {
    const own = parseBibtex(readFileSync(join(__dirname, '../../course/refs.bib'), 'utf8'));
    const keys = own.map((r) => r.key);
    expect(keys).toContain('plato-apology');
    expect(new Set(keys).size).toBe(keys.length);
    expect(own.find((r) => r.key === 'plato-apology')!.note).toMatch(/Translations from Plato/);
  });
});

describe('citations', () => {
  const refs = parseBibtex(BIB);
  const cite = (key: string, locator?: string) => shortCitation(refs.find((r) => r.key === key)!, locator).replace(/<\/?em>/g, '*');

  it('formats short citations: no year -> author and title, otherwise author-date', () => {
    expect(cite('Plato-Apology', '29a')).toBe('Plato, *Apology* 29a');
    expect(cite('Plato-Apology')).toBe('Plato, *Apology*');
    expect(cite('Plato-Apology', '29a, our translation')).toBe('Plato, *Apology* 29a, our translation');
    expect(cite('austen1813', 'ch. 19')).toBe('Austen 1813, ch. 19');
    expect(cite('austen1813')).toBe('Austen 1813');
    expect(cite('two')).toBe('Smith and Brown 2010');
    expect(cite('three')).toBe('Smith et al. 2011');
  });

  it('uses the short title when there is no year', () => {
    const [r] = parseBibtex('@book{k, author = {Plato}, title = {Apology of Socrates}, shorttitle = {Apology}}');
    expect(shortCitation(r, '17c')).toBe('Plato, <em>Apology</em> 17c');
  });

  it('wraps a citation in <cite>, in body text, readings, notes and credit lines but not in code', () => {
    const src = '# T\n\nSee [@Plato-Apology, 29a] and `[@not-code]`.\n\n```text\n[@in-fence]\n```\n\n<p class="credit">Photo after [@austen1813].</p>\n\nReading:\nAs [@two] says.\n\nNote: also [@three].\n';
    const deck = build(src, refs);
    expect(deck.errors).toEqual([]);
    expect(deck.markdown).toContain('<cite class="ref" data-key="Plato-Apology">Plato, <em>Apology</em> 29a</cite>');
    expect(deck.markdown).toContain('`[@not-code]`');
    expect(deck.markdown).toContain('[@in-fence]');
    expect(deck.markdown).toContain('<p class="credit">Photo after <cite class="ref" data-key="austen1813">Austen 1813</cite>.</p>');
    expect(deck.markdown).toContain('As <cite class="ref" data-key="two">Smith and Brown 2010</cite> says.');
    expect(deck.markdown).toContain('Note: also <cite class="ref" data-key="three">Smith et al. 2011</cite>.');
  });

  it('shows an unknown key on the slide and reports it with the slide number', () => {
    const deck = build('# T\n\n---\n\n## S\n\nAs [@nobody, p. 3] said.\n', refs);
    expect(deck.errors).toEqual([{ slide: 2, message: 'unknown reference "nobody" (not in refs.bib)' }]);
    expect(deck.markdown).toContain('class="argmap-error cite-error">unknown reference “nobody”</span>');
    expect(deck.markdown).not.toContain('## References');
  });

  it('ends a deck that cites with a References slide, sorted, framing, outside the slide count', () => {
    const deck = build('# T\n<!-- outcomes -->\n\n1. One.\n\n---\n\n## S\n\n[@two] [@Plato-Apology] [@austen1813] [@Plato-Apology].\n', refs);
    const slides = deck.markdown.split(/^---$/m);
    expect(slides).toHaveLength(3);
    const last = slides[2];
    expect(last).toContain('## References');
    const entries = [...last.matchAll(/<p>(.*)<\/p>/g)].map((m) => m[1]);
    expect(entries).toEqual([
      'Austen, Jane. 1813. <em>Pride and Prejudice</em>. T. Egerton.',
      'Plato. <em>Apology</em>. Translations are the course author\'s own.',
      'Smith, Ann, and Bo Brown. 2010. “Nested braces inside here.” <em>Journal of Tests</em> 4 (2): 10–20. <a href="https://example.org/a?b=1&amp;c=2">https://example.org/a?b=1&amp;c=2</a>',
    ]);
    expect(last).not.toContain('class="compact"');
    expect(deck.slideInfo.at(-1)).toMatchObject({ heading: 'References', generated: true, visual: false, tags: [{ outcomes: [], role: 'none' }] });
    expect(deck.slides).toBe(3);
  });

  it('sorts by author, then year, then title, and uses compact type and extra slides for long lists', () => {
    const many = Array.from({ length: 16 }, (_, i) => `@book{k${i}, author = {Author${String.fromCharCode(65 + i)}, A}, title = {T${i}}, year = {${2000 + i}}}`).join('\n');
    const bib = parseBibtex(many);
    const deck = build(`# T\n\n${bib.map((r) => `[@${r.key}]`).join(' ')}\n`, bib);
    const slides = deck.markdown.split(/^---$/m);
    expect(slides).toHaveLength(3);
    expect(slides[1]).toContain('## References\n\n<!-- .slide: class="compact" -->');
    expect(slides[1].match(/<p>/g)).toHaveLength(14);
    expect(slides[2]).toContain('## References (continued)');
    expect(slides[2]).not.toContain('compact');
    expect(slides[2].match(/<p>/g)).toHaveLength(2);
    expect(slides[1].indexOf('AuthorA')).toBeLessThan(slides[1].indexOf('AuthorB'));
    const nine = bib.slice(0, 9);
    expect(build(`# T\n\n${nine.map((r) => `[@${r.key}]`).join(' ')}\n`, nine).markdown).toContain('class="compact"');
    const eight = bib.slice(0, 8);
    expect(build(`# T\n\n${eight.map((r) => `[@${r.key}]`).join(' ')}\n`, eight).markdown).not.toContain('class="compact"');
  });

  it('starts another References slide early when the entries are too long to fit one', () => {
    const long = 'A fairly long title of an article about reasoning, with a subtitle that runs long and longer';
    const bib = parseBibtex(Array.from({ length: 10 }, (_, i) => `@article{k${i}, author = {Name${i}, A}, title = {${long}}, journal = {Journal of Reasoning and Argument}, year = {2000}}`).join('\n'));
    const deck = build(`# T\n\n${bib.map((r) => `[@${r.key}]`).join(' ')}\n`, bib);
    const pages = deck.markdown.split(/^---$/m).slice(1);
    expect(pages.length).toBeGreaterThan(1);
    expect(pages.reduce((n, p) => n + (p.match(/<p>/g)?.length ?? 0), 0)).toBe(10);
  });

  it('adds no References slide when nothing is cited', () => {
    const deck = build('# T\n\n---\n\n## S\n\nNo citations, just `[@code]`.\n', refs);
    expect(deck.markdown).not.toContain('References');
    expect(deck.slides).toBe(2);
    expect(deck.errors).toEqual([]);
  });
});

describe('standard form and intermediate conclusions', () => {
  it('draws a chain as one list, with unstated premises and what each conclusion rests on', () => {
    const html = renderStandardForm('One.\nSo, two. (from 1)\n(unstated) Three.\nFour.');
    expect(html).toContain('<li>One.</li>');
    expect(html).toContain('<li class="standard-so">So, two.<span class="standard-from">(from 1)</span></li>');
    expect(html).toContain('<li class="standard-unstated"><span class="standard-tag">unstated</span>Three.</li>');
    expect(html).toContain('<li class="standard-so standard-conclusion">So, Four.</li>');
  });

  it('marks an intermediate conclusion in a passage', () => {
    const { paragraphs, errors } = parsePassage('[p: A], so [ic: B], so [c: C].');
    expect(errors).toEqual([]);
    expect(paragraphs[0].filter((p) => 'kind' in p).map((p) => ('kind' in p ? p.kind : ''))).toEqual(['premise', 'intermediate', 'conclusion']);
  });
});

describe('countLabels', () => {
  it('counts a tag stuck in front of a sentence', () => {
    expect(countLabels('**Why:** a long sentence becomes one letter.')).toBe(1);
    expect(countLabels('- **CLOSED:** a path holding a statement and its NOT.')).toBe(1);
    expect(countLabels('*Item 1, a puzzle.* Suppose Emeka is a knave.')).toBe(1);
    expect(countLabels('**Row 1:** kept. **Row 2:** broken.')).toBe(2);
    expect(countLabels('Q: **Item 1.** Valid?')).toBe(1);
  });
  it('leaves key terms, fixed lines, speakers and tables alone', () => {
    expect(countLabels('A path is **CLOSED** when it holds a statement and its NOT.')).toBe(0);
    expect(countLabels('**What this shows:** the form is valid.')).toBe(0);
    expect(countLabels('**Goro:** "This island has no lighthouse."')).toBe(0);
    expect(countLabels('| **Line** | a numbered statement |')).toBe(0);
  });
});
