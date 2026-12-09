# Writing slide decks

Each `.md` file in this folder is a reveal.js slide deck. Decks are bundled
into the site and listed at `slides.html`; a deck's address is
`slides.html?deck=<file name without .md>`.

## Slides

- `---` on a line by itself starts a new slide.
- `Note:` starts the speaker notes for that slide (press **S** while presenting).
- The first `# Heading` is the deck's title.
- Ordinary Markdown works: headings, lists, tables, **bold**, links, images.
- Link to a practice lesson with `[Try it →](./#/lesson/zoos)`.
- To reveal a paragraph or list item on a click, end it with
  `<!-- .element: class="fragment" -->` (add `data-fragment-index="2"` to
  time it with a diagram's `@2`).

- A line starting `Q: ` is a question for the class. Questions are numbered
  through the deck (Q1, Q2, …) and shown as a call-out, so in-class and online
  students can refer to them by number. Inside a question, `**bold**`,
  `*italics*` and `` `code` `` work; other Markdown doesn't.
- A line starting `IMAGE: what it shows | where to get it` holds the place of
  a picture the deck doesn't have yet: it shows as a dashed box. Replace it
  with an ordinary Markdown image when the picture exists, and put a credit
  under it with `<p class="credit">…</p>`.

- A line `Reading:` starts the **student reading** for a slide: a few
  sentences saying what you would say aloud, for online students who read a
  PDF of the deck instead of attending. Put it after the slide's visible
  content and before any `Note:`; it runs to the `Note:` line or the end of
  the slide (optional text on the `Reading:` line itself counts as its first
  line). Ordinary Markdown works inside. The reading is **not** shown on the
  projected slide; in the speaker notes (**S**) it appears after the teacher
  note under "Students read:". In the handout (below), it appears under the
  slide, and the teacher `Note:` is left out. `Reading:` and `Note:` lines
  inside code fences are ordinary text.
- Pictures stored with the site live in `public/deck-images/`. A small cut-out
  beside the text is `<img class="sticker" src="deck-images/u01/socrates.png" alt="…">`
  on a line by itself under the slide's heading. `decks/images/` holds the
  prompt sheets and the generated sheets they were cut from
  (`python3 scripts/slice-sheet.py` does the cutting).
- A slide with a lot of text can be set in smaller type: put
  `<!-- .slide: class="compact" -->` on a line by itself under its heading.

While presenting: arrow keys move through slides, **F** is full screen,
**Esc** shows an overview. For a PDF (one page per slide), add
`&print-pdf` to the address and print to PDF.

## Handouts for online students

`slides.html?deck=<id>&handout` is a printable page: US Letter, one slide per
page (all fragments and diagram steps showing), with its `Reading:` text
underneath and the deck title and slide number in the footer. A reading too
long for the page carries on to the next page. `npm run handouts` (after
`npm run build`) saves each deck's handout as `dist/handouts/<deck>.pdf` using
headless Chromium via Playwright, which is not an npm dependency of this
project: install it first (`npm install --no-save playwright@1` and
`npx playwright install chromium`), or set `PLAYWRIGHT_CHROMIUM_PATH` to an
existing Chromium. The deploy workflow does this and publishes the PDFs at
`handouts/<deck>.pdf`.

## Diagrams

Write a diagram in an `argmap` code block:

````markdown
```argmap
C*: The butler is the thief
P1: Whoever stole the jewels had to open the safe with its key
P2: Only the butler had a key
O: The butler has an alibi          @2
P1 + P2 -> C  [deductive, valid]
O -x C
```
````

| Line | Meaning |
|---|---|
| `ID: text` | A claim. IDs are short names you choose (letters, digits, `-`, `_`). |
| `ID*: text` | The main conclusion (or explanandum). Without a `*`, it's the claim that is supported but supports nothing. |
| `ID (unstated): text` | An unstated premise: tagged "unstated" and drawn with a dashed border. |
| `A -> B` | A supports B. |
| `A + B -> C` | A and B together (linked) support C. |
| `A -x B` | A objects to B. An objection to an objection is labelled *rebuts* automatically. |
| `A => B` | A explains B. Using `=>` makes the diagram an explanation (the conclusion becomes the **explanandum**). |
| `… [deductive, valid]` | An evaluation badge on a link: `deductive`/`inductive` and `valid`/`invalid`/`strong`/`weak`. |
| | Evaluated links are styled so nothing depends on colour alone. The **type** shows in the line and badge: deductive links are solid with a filled arrowhead and a square-cornered "∴ deductive" badge; inductive links are dashed with an open arrowhead and a rounded "≈ inductive" badge. The **verdict** becomes the link's label ("✓ VALID", "✓ STRONG", "✗ INVALID", "✗ WEAK"), and failed links (invalid or weak) are grey and broken by a circled ✗. Diagrams with evaluated links get a key along the bottom. |
| `… @2` | Appear on the 2nd click (on a claim or a link). Links appear no earlier than their claims. |
| | Claims with objections are marked automatically from the diagram's structure: **? CHALLENGED** (an amber pill and border) while an objection to it stands unanswered, and **✓ ANSWERED** once every objection to it has been rebutted. With `@n`, the mark changes on the click where the objection or rebuttal appears. This records the state of the debate; it doesn't say who is right. |
| `# …` or `// …` | A comment. |

### Diagrams from lessons

Show a lesson's model map instead of writing it out:

````markdown
```argmap lesson=butler
```
````

Add `step=2` to show a particular step (by default, the last mapping or
evaluation step). Evaluation steps include their badges. Because the diagram
comes from the lesson file, the slide and the practice exercise can't drift
apart.

## Flow charts

Use a `flow` block for ordinary flowcharts and relationship diagrams:
decision procedures, rival explanations pointing at one fact, cause chains,
evidence fanning into a hypothesis. Use `argmap` when the diagram is an
argument or an explanation that students will map themselves in the practice
lessons (claims, supports, objections, explains); use `flow` for anything else.

````markdown
```flow dir=right
fact: More mothers die in the First Clinic      [fact]
air: Bad air over the city                      [out]
crowd: Overcrowding                             [out]
hands: Something carried on students' hands     [key] @2
air -> fact : would explain
crowd --> fact : would explain
hands -> fact : explains @2
group Rivals: air crowd hands
```
````

| Line | Meaning |
|---|---|
| `id: text` | A node. IDs are `[A-Za-z][\w-]*`; `row` and `group` are reserved. |
| `id: text [style]` | A node with a style (below). `[style]` and `@n` can end the line in either order. |
| `a -> b` | An arrow. An edge to an ID with no node line is an error, so typos are caught. |
| `a --> b` | A dashed arrow. |
| `a -- b` | A plain line, no arrowhead. |
| `a -x b` | Blocked: an arrow broken by a small circled ✗. |
| `a -> b : label` | Any edge can end with `: label` (small text on a white pill at the middle of the edge). |
| `a -> b -> c` | A chain: the same as `a -> b` and `b -> c`. A label or `@n` at the end applies to every edge. |
| `a, b, c -> d` | A fan: three separate arrows. Also `a -> b, c`. |
| `… @2` | Appears on the 2nd click (nodes and edges), as in `argmap`. An edge appears no earlier than both its nodes; a group box appears with its earliest member. |
| `row: a b c` | Put these nodes on the same rank (side by side when `dir=down`, stacked when `dir=right`). |
| `group Title: a b c` | Draw a light rounded box titled "Title" around these nodes. A node can be in one group. Members should be neighbours in the layout, or the box will cover whatever sits between them. |
| `# …` or `// …` | A comment, on a line of its own. (A `#` later in a line is just text.) |

**Options** on the fence line: `dir=down` (default), `right`, `up` or `left`
set the direction the chart flows. Unknown options and values are errors.

**Styles** (nothing depends on colour alone):

| Style | Look |
|---|---|
| (none) | White box, grey border, rounded corners. |
| `fact` | Heavy dark border, very light fill. |
| `key` | The highlighted one: purple border, tinted fill, bold text. |
| `out` | Ruled out: grey dashed border, grey text, and a circled ✗ on the corner. |
| `question` | A decision: a hexagon with pointed left and right ends, amber border. |
| `plain` | Text only, no box. |

New styles are one entry in `FLOW_STYLES` in `src/diagram/flow.ts`.

Flow charts are numbered together with `argmap` diagrams (in order of
appearance), exported to PNG by `npm run build`, sized to the slide, revealed
click by click, and read out to screen readers from a text description, all
like `argmap` diagrams. The build fails on any error in a `flow` block.

## PNG images

`npm run build` renders every `argmap` or `flow` diagram to `diagrams/<deck>/<n>.png` (and
`.svg`) on the site, numbered in the order they appear in the deck. Images
show the finished diagram (everything from every click). On a
slide, hover over a diagram for a **PNG** download link, to paste into
other slides, handouts, or an LMS. The build fails if any diagram has an
error, and `npm test` checks every deck too.
