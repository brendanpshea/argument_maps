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
  `*italics*` and `` `code` `` work; other Markdown doesn't. In a dialogue, write
  each speaker label as `**Name:**` (colon inside the bold): each one starts a
  new line on the slide. Give speakers a bare name, with no description attached.
- A line starting `Do: ` gives the shared task for the questions under it
  ("For each exchange, say whether the objection aims at a premise or at the
  step."). Use it on Try-it slides with more than one item, so that each `Q:`
  holds only its own argument and the task doesn't blend into the passages.
- A line starting `IMAGE: what it shows | where to get it` holds the place of
  a picture the deck doesn't have yet: it shows as a dashed box the size and
  place of a sticker (top right), so put the line where the sticker's `<img>`
  will go, straight after the slide's outcome tag. Replace it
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
| `A -x B` | A objects to B. An objection to an objection is labeled *rebuts* automatically. |
| `A => B` | A explains B. Using `=>` makes the diagram an explanation (the conclusion becomes the **explanandum**). |
| `… [deductive, valid]` | An evaluation badge on a link: `deductive`/`inductive` and `valid`/`invalid`/`strong`/`weak`. |
| | Evaluated links are styled so nothing depends on color alone. The **type** shows in the line and badge: deductive links are solid with a filled arrowhead and a square-cornered "∴ deductive" badge; inductive links are dashed with an open arrowhead and a rounded "≈ inductive" badge. The **verdict** becomes the link's label ("✓ VALID", "✓ STRONG", "✗ INVALID", "✗ WEAK"), and failed links (invalid or weak) are gray and broken by a circled ✗. Diagrams with evaluated links get a key along the bottom. |
| `… @2` | Appear on the 2nd click (on a claim or a link). Links appear no earlier than their claims. |
| | Claims with objections are marked automatically from the diagram's structure: **? CHALLENGED** (an amber pill and border) while an objection to it stands unanswered, and **✓ ANSWERED** once every objection to it has been rebutted. With `@n`, the mark changes on the click where the objection or rebuttal appears. This records the state of the debate; it doesn't say who is right. |
| `# …` or `// …` | A comment. |

#### Two maps on one slide

Wrap them in `<div class="map-pair">` with each map (and its passage, if it has one) in its own
inner `<div>`, leaving a blank line after each opening tag and before each closing tag.

### How a map slide is laid out

You don't choose a layout. When the text on a slide would squeeze its map, the slide tries two
arrangements and keeps whichever draws the map largest: **stacked** (the map at full width, the
steps beneath it in two columns of small text; a passage stays above the map) or **side by side**
(the map takes two thirds of the width, or sits to the right of its passage). Wide, shallow maps
usually stack; tall ones go side by side. A sticker or picture placeholder is hidden on these
slides, because the map needs the room. So: keep step lines short, and the map gets the space.

## Diagrams from lessons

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
| `group Title: a b c` | Draw a light rounded box titled "Title" around these nodes. A node can be in one group. Members should be neighbors in the layout, or the box will cover whatever sits between them. |
| `# …` or `// …` | A comment, on a line of its own. (A `#` later in a line is just text.) |

**Options** on the fence line: `dir=down` (default), `right`, `up` or `left`
set the direction the chart flows. Unknown options and values are errors.

**Styles** (nothing depends on color alone):

| Style | Look |
|---|---|
| (none) | White box, gray border, rounded corners. |
| `fact` | Heavy dark border, very light fill. |
| `key` | The highlighted one: purple border, tinted fill, bold text. |
| `out` | Ruled out: gray dashed border, gray text, and a circled ✗ on the corner. |
| `question` | A decision: a hexagon with pointed left and right ends, amber border. |
| `plain` | Text only, no box. |

New styles are one entry in `FLOW_STYLES` in `src/diagram/flow.ts`.

Flow charts are numbered together with `argmap` diagrams (in order of
appearance), exported to PNG by `npm run build`, sized to the slide, revealed
click by click, and read out to screen readers from a text description, all
like `argmap` diagrams. The build fails on any error in a `flow` block.

## Groups and dots

Use a `groups` block for arguments about groups ("All A are B", "Most A are B", "x is an A"): a picture of
circles and dots, with the statements written under it and a ✓ or ✗ worked out *from the dots*, so a
slide can't show a picture that disagrees with its caption. (The rules are in `src/groups/model.ts`, which
the practice activities will share.)

````markdown
```groups
A: cats | cat
B: animals | animal
C: pets
x: Dinah
dots: A&B&C 2, A&B 3, B 4 @2, out 2
x in: A&B&C @3
say: All A are B | x is an A | so: x is a B @4
tidy
```
````

| Line | Meaning |
|---|---|
| `A: cats` | A group (up to three: `A`, `B`, `C`), named in the plural. Add `| cat` for the singular, so "x is a B" can read "Dinah is an animal"; without it, it reads "Dinah is one of the animals". |
| `x: Dinah` | The individual (at most one), drawn as a diamond with its name beside it. |
| `dots: A&B 3, B 4, out 2` | How many dots are in each region. A region is the groups it is inside joined by `&` (`A`, `A&B`, `A&B&C`), or `out` for outside every circle. A region not listed has no dots. Two groups make 4 regions, three make 8. |
| `x in: A&B` | The region x is in. Required when `x:` is written. |
| `x in: A&B, then A @2` | x moves: the diamond is in `A&B` until click 2, then in `A`. Add as many `then REGION @n` steps as you like; each click number must be later than the one before (the first place can have its own `@n` too: `x in: A&B @3, then A @5`). Every ✓ and ✗ that changes with the move changes on the same click (the old mark fades out as the new one fades in), and a "probably" count never changes, because x is not counted. Each place x passes through has to make an acceptable picture (every group still has a member), or the deck check reports an error. In the chapter page, and in the handout, the picture shows x where it ends up, with a one-line caption saying where it started. |
| `say: All A are B \| x is an A \| so: x is a B` | Statements to print under the picture, separated by `\|`, written with the real names ("All cats are animals"). Each is checked against the picture: ✓ if true of it, ✗ if not. The item after `so:` is the conclusion ("So, Dinah is an animal"). The forms: `All A are B`, `No A are B`, `Some A are B`, `Some A are not B`, `Most A are B`, `x is an A` (or `a`), `x is not an A`, and the inductive `x is probably a B` / `x is probably not a B` (see below). |
| `tidy` | Draw a simpler picture when the dots allow it: A wholly inside B (nothing in A outside B), or two groups apart (nothing in both), or three groups in a chain, A in B in C. Otherwise the standard positions are used (two circles overlapping side by side; three in a triangle). The dots and x are drawn either way. |
| `… @2` | On a `dots:` entry, `x in:` or a `say:` item: appears on the 2nd click, as in `argmap` (an entry's dots appear together). |
| `# …` or `// …` | A comment. |

**"Probably".** `so: x is probably a B` prints as "So, Friday is probably a morning the ferry stays in port". A "probably" statement is not true or false of a picture, so it gets a neutral **≈** instead of ✓ or ✗ (screen readers hear "Likely: …"). If a premise in the same `say:` puts x in a group ("x is an A"), a small tag after it gives the count behind the word: **17 of 20**, the dots in A that are also in B out of the dots in A, *not counting x* (for "probably not a B", the dots in A outside B). With no such premise there is just the ≈. In the model (`src/groups/model.ts`) an argument with a "probably" statement is *inductive* and has no validity: `parseArgument` returns `inductive: true`, `checkValidity` returns `{ kind: 'inductive' }`, and `isValid` / `findCounterexample` throw instead of treating "probably" as plain; `likelihood` gives the count.

**Layout rules.** Group labels never overlap each other (a label moves to another place on its circle when it would), and x's name goes on whichever side of the diamond has room, wrapped if long, and never crosses the frame; in a region too small for it, the name stands in the open space outside the circles with a dotted line to the diamond. Every region keeps a fixed place for the diamond, used or not, so dots never move when x does (compare two slides that differ only in x and the dots stay put). A picture is never drawn larger than about 420px tall, with statements under it or without.

Every named group must have at least one member (x counts), so a picture with an empty group is an error.
So is a statement that can't be read, one that names a group the picture doesn't have or is about x when
there is no `x:`, a region that isn't one of the picture's regions, and `x:` without `x in:`. The error is
shown on the slide in a red box, and `npm run check:decks`, `npm run build` and `npm test` report it with the
slide number.

"Most A are B" is true when more than half of the things in A (dots, and x if it is in A) are in B. Nothing
is shaded, and nothing depends on colour: each circle carries its name on a label, x is a diamond where the
dots are circles, and a false statement is marked with a circled ✗ rather than a different colour. Screen readers
get a description of every region with its count ("in cats, not in animals: no dots").

A picture goes beside text or alone: like a diagram it shrinks to fit, and the slide moves its text
beside it if the text would squeeze it. It also appears in the chapter page. Groups pictures are not
numbered with `argmap` and `flow` diagrams and are not exported as PNG.

## PNG images

`npm run build` renders every `argmap` or `flow` diagram to `diagrams/<deck>/<n>.png` (and
`.svg`) on the site, numbered in the order they appear in the deck. Images
show the finished diagram (everything from every click). On a
slide, hover over a diagram for a **PNG** download link, to paste into
other slides, handouts, or an LMS. The build fails if any diagram has an
error, and `npm test` checks every deck too.

## Teaching to the outcomes

Every lecture must teach to its stated learning outcomes, and the build shows
whether it does. Tag each slide with an HTML comment (readers never see it, and
reveal's own `<!-- .slide: … -->` comments keep working):

| Comment | Meaning |
|---|---|
| `<!-- outcomes -->` | On the slide that lists the outcomes. The outcomes are the items of the **first ordered list** on that slide (Markdown emphasis is dropped in the report). Outcome 1 is the first item. |
| `<!-- outcome: 2 teach -->` | Outcome 2 is **taught** here: the idea or definition is stated. |
| `<!-- outcome: 2 model -->` | A **worked example**, done for the student. |
| `<!-- outcome: 2 practice -->` | The student **does one**. |
| `<!-- outcome: 2 check -->` | The end-of-lecture **self-test**. |
| `<!-- outcome: 1, 3 model -->` | Outcome numbers are separated by commas; one role per comment. |
| `<!-- outcome: none -->` | A **framing** slide: title, the outcomes list, takeaways, glossary, references. |

A slide may carry several tag comments, anywhere in its body. Tags inside code
fences are ignored.

````markdown
## What you will be able to do
<!-- outcomes -->
<!-- outcome: none -->

1. **Find** the conclusion of a short argument.
2. **Write** it in standard form.

---

## The conclusion
<!-- outcome: 1 teach -->

> The conclusion is the claim the argument is trying to get you to accept.
````

`npm run check:decks` prints, for each deck, a table with the number of slides
that teach, model, practice and check each outcome, then the problems below with
the slide number and heading, and exits 1 if any deck has an error.
`npm run build` runs it at the end as a report only (`--report-only` always exits
0), so the build does not fail on it yet. `npm test` does not require it of the
existing decks. A deck without an `<!-- outcomes -->` slide gets the single
warning "no outcome tags".

**Errors** (decks that have an outcomes slide):

- an outcome with no `teach` slide, fewer than 2 `model` slides, no `practice` slide, or no `check` slide;
- an outcome whose first `practice` slide comes before its second `model` slide;
- a tag naming an outcome number the list does not have, a tag that cannot be read, or a slide with no tag at all;
- a `Q:` question that assumes other people are present (*partner*, *neighbor*, *person next to you*, *in pairs*, *with a pair*, *your group*, *in groups*, *as a class*, *with a classmate*, *turn to*). Online students answer alone, so write the question so that it works for one person.

**Warnings:**

- more than 2 slides in a row without a visual (an argmap, flow chart, passage, image, `IMAGE:` placeholder, table or block quote on the slide itself, not in its `Reading:`); `outcome: none` slides are skipped, neither counted nor breaking the run;
- more than 40 slides (the generated References slides are not counted).

## Checking that slides fit

`npm run check:slides` opens every lecture deck in a headless browser, shows each
slide with all its clicks, and reports slides whose content is taller than the
slide (OVERFLOW), whose map only fits by shrinking below a readable size (SMALL
MAP), or whose diagram failed to build. Name decks to check only those
(`npm run check:slides -- 02a`); add `--verbose` to see the size each map is drawn at.

## Standard form

Write every argument in standard form as a `standard` block, so they all look
the same: numbered premises, a rule, then the numbered conclusion beginning "So,".
One premise per line; the last line is the conclusion.

````markdown
```standard
We watch cable about once a month.
Cable costs more than all our streaming services put together.
So, we should stop paying for cable.
```
````

A chain is one list: any earlier line beginning "So," is an intermediate
conclusion and gets its own rule. Start a line with `(unstated)` for a premise the
speaker did not say, and end a conclusion with `(from 1, 2)` to show what it rests on.

````markdown
```standard
Opium has a taste.
Curry hides the taste.
So, the curry was chosen to hide the opium. (from 1, 2)
(unstated) Only someone in the house could choose the supper.
So, the poisoner was someone in the house. (from 3, 4)
```
````

To set two side by side, wrap them in `<div class="standard-pair">` … `</div>`
with a blank line after the opening tag and before the closing one.

## Marked-up passages

A `passage` block shows a passage with its conclusion, premises and indicator
words marked, so students learn to find them. The passage is always shown as
plain text first; the marks switch on at the first click, or one click at a time.

````markdown
```passage
[c@2: You should take an umbrella], {because}@2 [p1@3: it's going to rain] and [p2@4: you have a long walk]. [x: My cousin never carries one.]

A second paragraph, with **bold** and *italics* if you need them.
```
````

| Write | Marks |
|---|---|
| `[c: …]` | the conclusion: bold, solid amber underline, tag CONCLUSION |
| `[p: …]`, `[p1: …]`, `[p2: …]` | a premise: green, dashed underline, tag PREMISE or P1, P2 … |
| `[o: …]`, `[o1: …]`, `[o2: …]` | an objection: red, wavy underline, tag OBJECTION or OBJECTION 1, 2 … |
| `[r: …]`, `[r1: …]` | a reply to an objection: violet, dotted underline, tag REPLY or REPLY 1 … |
| `{…}` | an indicator word: a small rounded outline box |
| `[x: …]` | not part of the argument: faded, tag ASIDE |
| anything else | plain text. A `[` that is not followed by a mark name and a colon is plain text too. |
| `[ic: …]` | an intermediate conclusion: a claim that is argued for and then used as a premise. On a map, a claim with an arrow in and an arrow out is tagged INTERMEDIATE CONCLUSION automatically. |
| `[c@2: …]`, `{because}@2` | the mark switches on at click 2 (the same numbers as `@2` in diagrams, so a passage and a map can be revealed together). The **text is always visible**; only the color, underline and tag change. Without `@n` the mark switches on at the first click, so students always read the passage plain before they see its structure. |

The colors are the diagram palette (amber conclusion, green support), so the
passage and the map beside it agree. Nothing depends on color alone: the tag,
the underline style and the weight differ, and the tags are real text that
screen readers read. In the handout and in `&print-pdf` every mark is on.

Put `marks=off` on the fence line (```` ```passage marks=off ````) to show the
same text with the same typography and no marks, for a "try it yourself" slide.
Blank lines make paragraph breaks.

A passage that cannot be read is an error, shown on the slide in the same red box
as a broken diagram and failing `npm run diagrams` and the tests: an unclosed `[`
or `{`, an unknown mark such as `[q: …]`, a mark inside another mark (marks do not
nest), or an unknown option. A passage counts as a visual for the deck report,
and is not exported as a PNG (it is HTML, and diagram numbers are unchanged).

## Citations

Sources live in `course/refs.bib`, an ordinary BibTeX file (entries
`@type{key, field = {value} | "value" | number, …}`, nested braces, `%`
comments, any case for field names). The fields used are `author`, `editor`,
`title`, `shorttitle`, `year`, `translator`, `journal` or `booktitle`, `volume`,
`number`, `pages`, `publisher`, `url` and `note`. Authors are separated by ` and `;
`Last, First` and `First Last` both work, and a single name such as `{{Plato}}`
stays as it is.

```bibtex
@book{plato-apology,
  author = {{Plato}},
  title  = {Apology},
  note   = {Translations from Plato are the course author's own unless noted},
}
```

In a deck, write `[@key]` or `[@key, locator]` anywhere outside code, including
inside `Reading:` and `Note:` text and `<p class="credit">` lines. The locator is
free text (`29a`, `ch. 19`, `29a, our translation`).

| You write | The slide shows |
|---|---|
| `[@plato-apology, 29a]` | Plato, *Apology* 29a (a work with no year: author, title, locator; `shorttitle` is used when present) |
| `[@austen1813, ch. 19]` | Austen 1813, ch. 19 (author and year) |
| two authors / three or more | Smith and Brown 2010 / Smith et al. 2010 |

If the author's surname is the last word before the citation ("Richard Feynman `[@feynman-1986]`"),
only the year is printed, so the name isn't repeated.

Each citation is a `<cite class="ref" data-key="key">`. A deck with at least one
citation gets a **References** slide as its last slide, made by the build: full
entries sorted by author, then year, in a simple author-date style (italic titles
for books, quoted titles for articles, translator, a link for the URL). It counts
as a framing slide for the outcomes report and not toward the 40-slide limit. It
has 14 entries at most, in smaller type (`compact`) from 9 entries or when the
entries are long, and carries on to a "References (continued)" slide when needed.
It prints as an ordinary page in the handout.

An unknown key is an error: it is shown in a red box on the slide and
`npm run diagrams` (part of `npm run build`) and `npm test` fail, naming the deck,
the slide and the key. Entries that no deck cites are fine. Check a file with
`npx tsx scripts/check-decks.ts`, which also reads `refs.bib` and stops on a syntax
error in it.

## The title slide

The slide with the deck's `# Heading` is dressed automatically: the course name above
the title, "Lecture 2A" split off a heading written `# 2A · Title`, the line under the
heading as a subtitle, the author and license below, and up to three of the deck's own
sticker pictures on the right. The course name, author and license come from
`course/course.yaml` (`title`, `author`, `license`, `licenseUrl`); the site's masthead
and footer show the same.

## The chapter page

Every deck is also a chapter: `chapter.html?deck=<id>`, linked as "Chapter" on the course
site. It is one plain HTML page (no reveal.js) that reads top to bottom:

- everything each slide shows, with every click already made, in a panel;
- the slide's `Reading:` as the main text under it (teacher `Note:`s are left out);
- slides grouped into sections by their outcome tags: an Introduction, one section per
  outcome (titled with the outcome), "Putting it together", Review, References;
- a contents list, a skip link, real heading levels, tables with column headers, and a
  "This diagram in words" description under every map and flow chart;
- on a `Try it` or `Check yourself` slide the reading holds the answers, so it stays shut
  behind "Show the answers and discussion" until the reader opens it (on paper it is open);
- on a phone a wide map scrolls sideways in its own box.

The PDF linked beside it is this page printed (`npm run handouts`, run when the site is
deployed). The older one-slide-per-page handout still exists at `slides.html?deck=<id>&handout`
but is no longer linked.

Because the reading becomes the chapter's text, write it to stand on its own: say "the
passage above" or name the example, and do not rely on the reader having sat in the lecture.
