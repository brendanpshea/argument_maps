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

A practice item about an argument: wrap the `passage` (or `standard`) block and its one `Q:` in
`<div class="q-item">` … `</div>` (blank lines inside, as with `map-pair`). The box and the question
are drawn as one card. Do not add "Item 1": the question numbers itself.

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

## Pictures for arguments about groups

There are two blocks, for two different jobs. **A Venn diagram shows what the premises force, so it is a test of
validity: if the conclusion is in the picture, the argument is valid. A count picture shows how past cases were
distributed, so it is not a test of anything: it can make a conclusion likely, never guaranteed.** Use `venn` for
"All", "No" and "x is an A" arguments that claim a guarantee, and `groups` for "Most" and "probably". The two look
different on purpose (hatching and a mark on a Venn diagram; dots on a count picture), and "Some" and "Most" are
not drawn in a Venn diagram at all (the error says to use a count picture).

(The rules for both are in `src/groups/model.ts`, which the practice activities will share.)

### Venn diagrams (guarantee)

A `venn` block draws a standard Venn diagram *from the premises*: you place nothing. It is the paper procedure
students can do themselves: draw the circles, shade what each premise says is empty, put a mark for the
individual, then look: is the conclusion already in the picture?

````markdown
```venn
A: ferries on the winter timetable | ferry on the winter timetable
B: ferries from Pier 2 | ferry from Pier 2
x: the 7:10
premises: All A are B @1 | x is an A @2
so: x is a B @3
```
````

| Line | Meaning |
|---|---|
| `A: ferries on the winter timetable` | A group (up to three: `A`, `B`, `C`), named in the plural. Add `\| ferry on the winter timetable` for the singular, so "x is a B" can read "The 7:10 is a ferry from Pier 2"; without it, it reads "The 7:10 is one of the ferries from Pier 2". One group gives one circle, two give two overlapping circles, three give a triangle: always the standard positions, inside a frame. |
| `x: the 7:10` | The individual (at most one), drawn as a diamond with its name beside it. Needed if any statement is about x, and an error if none is. |
| `premises: All A are B @1 \| x is an A @2` | The premises, separated by `\|`, written with the letters (the words are filled in under the picture). `@n` reveals that premise, its drawing *and* its line of text, on click n (no `@n` means it is there from the start). Premises are drawn in the order written. A `premises:` line may be repeated. |
| `so: x is a B @3` | The conclusion (optional). It is printed under a rule with its verdict, and `@n` reveals it (and the verdict) on click n. |
| `labels: off` | No small "empty" label in the first shaded region (on by default; it is left out anyway if the region is too small for it). |
| `verdict: off` | Print the conclusion without the verdict tag: for a Try-it slide where students judge it themselves. |
| `numbers: on` | Print the case number of each region (1 = in every group ... last = in none, as in a `world` table) in a free spot of the region. |
| `# …` or `// …` | A comment. |

Statements allowed: `All A are B`, `No A are B`, `x is an A` (or `a`), `x is not an A`. `Some…`, `Most…` and
`probably` are errors in a `venn` block: put those in a `groups` picture.

**How each premise is drawn.** *All A are B*: the part of A outside B is hatched (diagonal lines), meaning
**empty**. *No A are B*: the overlap is hatched. With three circles every region concerned is hatched (*All A
are B* hatches both the part of A outside B and C, and the part of A in C outside B). The hatching is clipped
exactly to its region, and nothing depends on colour: it is a pattern, and the first hatched region carries the
word "empty".

**Where the mark goes.** *x is an A* / *x is not an A* put x somewhere, and the picture works out where: the set
of regions x could be in, given every premise drawn so far (not hatched, and consistent with the statements about
x). If that is exactly one region, the mark sits in it. If it is two or more, the mark sits **on the line** between
them (on the shared arc of two adjacent regions; with three or four regions, where they all meet), so the diamond
visibly straddles it: x is on one side or the other and the picture does not say which. If no point of the picture
touches exactly those regions the deck reports "x could be in too many places to draw; add a premise or use two groups",
and if there are none, "the premises contradict each other".

The mark follows the clicks. With `x is a B @1 | All B are A @2` the mark sits on the line inside B at click 1,
and at click 2 the hatching pushes it into the overlap: it fades out of the first place as it fades into the second
(the same mechanism as `x in: …, then …` in a count picture). The chapter page and the handout show the final state,
with a caption saying where the mark started.

**The verdict.** "Shown" is read from the finished picture, not argued: *All A are B* is shown if every region it
needs empty is hatched; *No A are B* if the overlap is; *x is an A* if the mark lies wholly inside A (not on A's
line); *x is not an A* if it lies wholly outside. The tag says "✓ shown in the picture: valid" or "✗ not shown: invalid"
(a dashed outline, so nothing depends on colour). Under the picture the premises are printed in words, each with a small
"drawn ✓" tag, then a rule and the conclusion. The picture, the tag and the validity checker in
`src/groups/model.ts` agree for every argument made of all, no and x statements (`src/groups/venn.test.ts` checks them
all), with one caveat: the checker assumes every group has at least one member, so if the premises themselves empty a
whole group (*No A are B* and *All B are A* leave nothing in B), the checker calls the argument valid whatever the
conclusion, while a picture only shows what it contains. Avoid such premises on slides.

Screen readers get a description: which regions are hatched, where the mark is ("on the line between … and …"), and the
verdict. Errors (including a group the block does not declare, or a statement that can't be read) appear in a red box
on the slide and in `npm run check:decks`, `npm run build` and `npm test`, with the slide number.

A Venn picture is never drawn larger than about 420px tall, with its statements or without, and like a diagram it
shrinks to fit; it appears in the chapter page too. Venn and count pictures are not numbered with `argmap` and `flow`
diagrams and are not exported as PNG.

### Form grids (making the form visible)

A `form` block shows an argument's **form** being pulled out of its words. Show the argument itself in plain English **above**
the grid, once, on its own with no speaker or scene unless the situation matters (a quoted line or a `passage`): it is there from the start, and the grid does not repeat
it. The grid has one row per statement (the premises, then the conclusion) and three columns; nothing of it shows at the start,
and each click reveals one column:

1. **Logical words marked** (`tidy:`, or generated from `form:`): the argument with its **logical words** (all, every, no, not, is,
   are, so: everything that is not content) highlighted in an outlined bold box, and each piece of **content** a chip carrying its
   letter (A blue, B orange, C green, x purple; the letter is always printed, so nothing depends on colour). This is where each
   piece of content is named the same way every time ("allowed" written "not banned").
2. **The form**: the logical words kept, with the same highlight, and letters in place of the content.
3. **A counterexample** (`new:`, `truth:`): new content in the same slots, with true/false tags and, when the premises are true and
   the conclusion false, the note "a counterexample to the form". The header reads "New content" when the tags do not make a
   counterexample.

Then put the slide's `What this shows:` line on the next click.

````markdown
> **Katherine**, at the bake sale: "Everything with peanuts in it is banned. James's tray has no peanuts in it. So it's allowed."

```form
A: things with peanuts | thing with peanuts
B: things banned from the sale | thing banned from the sale
x: James's tray of oat bars
form: All A are B | x is not an A | so: x is not a B
tidy: Every [A: thing with peanuts] is [B: banned] | [x: James's tray] is not [A: a thing with peanuts] | So [x: it] is not [B: banned]
new: A: cats / cat | B: animals / animal | x: this dog
truth: true | true | false
```
````

| Line | Meaning |
|---|---|
| `A:`, `B:`, `C:`, `x:` | The groups and the individual, named as in `venn` (plural, then `\| singular`). Every letter the form uses must be named, and every named letter must be used. |
| `form: … \| … \| so: …` | The premises and the last `so:` conclusion, in the model grammar (`All A are B`, `No A are B`, `x is an A`, `x is not an A`). Gives "The form" (always in this canonical wording, which the new content and Venn diagrams also use) and, without `tidy:`, the generated "Logical words marked" column. |
| `tidy: …` | Optional but recommended: your wording of the "Logical words marked" column, one sentence per statement with every piece of content marked `[A: those words]`, so it reads naturally ("Every [A: thing with peanuts] is [B: banned]" rather than the generated "things banned from the sale"). Its unmarked words are highlighted as the logical words. An unmarked letter is an error. |
| `new: A: cats / cat \| B: … \| x: …` | Optional last column: the form filled in with new content (plural / singular). All letters must be given. |
| `truth: true \| true \| false` | With `new:`, a true/false tag for each new sentence. |
| `blanks: on` | "The form" column first shows empty boxes in place of the letters, and the letters appear with the next column (use it at most once in a deck). |
| `reveal: start` | The first column (with the row labels) is there from the start instead of on click 1. The default is `reveal: click`. |
| `words:` | Removed: it put the plain argument inside the grid, a second time. It is an error; show the argument above the grid. |

The columns appear on clicks 1, 2, 3. A grid with 3 statements and 3 columns fits a 1280x720 slide with a heading, a two-line
quotation and a one-line takeaway. The chapter page and the handout show the final state. Errors (unknown letters, a count that
does not match, an unreadable statement) appear on the
slide and in `npm run check:decks`, with the slide number.

**Forms about statements.** When the letter lines are `P:`, `Q:`, `R:`, `S:` the same block draws a form whose letters stand for
whole **statements**, joined by if... then, only if, or and not (mixing with `A:`/`B:`/`x:` is a deck error; the parser is
`src/statements/formBlock.ts`). The three columns, the clicks, `blanks:`, `reveal:` and the "a counterexample to the form" note work
as above, and `words:` is still an error. The chip for a statement carries its letter (P blue, Q orange, R green, S purple, the same
colours as A, B, C, x); a statement with "not" on it shows "not P" in its chip.

````markdown
```form
P: it rained | it did not rain
Q: the street is wet | the street is not wet
form: If P then Q | Q | so: P
tidy: If [P: it rained], then [Q: the street is wet] | [Q: The street is wet] | So [P: it rained]
new: P: Bessie is a whale / Bessie is not a whale | Q: Bessie is a mammal / Bessie is not a mammal
truth: true | true | false
```
````

| Line | Meaning |
|---|---|
| `P: it rained \| it did not rain` | A letter, the statement it stands for, then its denial. The denial is required only when the form (or `new:`) puts "not" on that letter, because the chip then shows the denial. Every letter used must be named and every letter named must be used. |
| `form: If P then Q \| Q \| so: P` | Premises, then a last `so:` conclusion. Forms: `P`, `Not P`, `If P then Q`, `P only if Q` (same truth conditions as `If P then Q`), `P or Q` (inclusive); "not" may go on any letter (`If P then not Q`, `Not P or Q`, `If not P then Q`). At most three letters. |
| `tidy: …` | Optional. One sentence per statement, each statement marked `[P: the words that say it]`; the unmarked words (if, then, only if, or, not, so, either) are highlighted. Mark a negated letter with its denial's words (`[P: it did not rain]`); its chip is labelled "not P". |
| `new: P: a / not a \| Q: …` | Optional last column: each letter's new statement, a slash, its denial (needed only for letters with "not"). |
| `truth: true \| true \| false` | With `new:`, a tag for each new sentence. |

### Tables of cases (statements)

A `cases` block is the check for whether any counterexample exists when the logical words join **statements** (if, only if, or,
not): the counterpart of a `world` table, in the same look. It is computed; nothing is placed. Parser and drawing:
`src/statements/cases.ts`.

````markdown
```cases
P: you pass the theory test | you do not pass
Q: you can book the road test | you cannot book
premises: If P then Q "If you pass the theory test, you can book the road test" @1 | Q @2
so: P @3
```
````

| Line | Meaning |
|---|---|
| `P:`, `Q:`, `R:` `<statement> \| <denial>` | The letters and what they stand for. The denial is always required: the rows say what a case is when a statement is false. Every letter used must be named, and every named letter used. Two letters give 4 cases, three give 8; four is a deck error (show an argument map instead). |
| `premises: If P then Q "…" @1 \| Q @2` | The premises, in the same grammar as the `form` block (`P`, `Not P`, `If P then Q`, `P only if Q`, `P or Q`, with "not" on any letter). A quoted ordinary wording goes under the header. `@n` reveals the column on click n; without them everything shows at once. |
| `so: P @3` | The conclusion; its column is filled only for cases still possible: "true" or "false: a counterexample" (that row is outlined). |
| `verdict: off` | No counterexample wording, outline or verdict line (a Try-it slide). |
| `rule: on` | One premise only (no `so:`): shows that column alone, with no "Still possible?" or conclusion column and no verdict, for the slide that teaches what a single statement rules out. |

Rows are numbered, in a fixed order: 1 both true; 2 P true, Q false; 3 P false, Q true; 4 both false (three letters extend the
pattern: eight cases, a little smaller so they fit). Each case is written in words from the letter lines, "1 · you pass the theory
test, and you can book the road test" (the first word is lower-cased only when it is a common sentence-starter such as "You" or
"The"; a name like "Bessie" keeps its capital). A premise's column says "fits" or "ruled out", and the cases it rules out are struck
through (a line plus grey plus the words, never colour alone). "If P then Q" and "P only if Q" rule out only the case where P is
true and Q false; "P or Q" rules out only the case where both are false ("or" is inclusive); "Not P" rules out the cases where P is
true. The letters are listed under the table as chips. The verdict line is computed ("The conclusion is true in every case the
premises leave open: valid" or "…false in a case the premises leave open: invalid"). Errors (an unreadable statement, a letter used but
not named, a missing denial, a fourth letter) appear on the slide and in `npm run check:decks` with the slide number. The table
fits a 1280x720 slide under a heading and about two lines of text; the chapter page and the handout show the final state.

### Truth tables (`truthtable`)

A `truthtable` block draws a truth table for one or more formulas. It defines an operator (unit 5); it is never used to test an
argument (that is what trees are for). Parser and drawing: `src/logic/truthTableBlock.ts`; the formulas are read by
`src/logic/formula.ts`.

````markdown
```truthtable
P: you pass | you do not pass
Q: I buy you dinner | I do not buy you dinner
columns: P AND Q @1 | P OR Q @2 | IF P THEN Q @3
mark: IF P THEN Q: 2
```
````

| Line | Meaning |
|---|---|
| `P: words \| denial` | Optional key, shown under the table. The denial is not used here but is allowed, so a deck can share its letter lines with a `tree`. |
| `columns: P AND Q @1 \| …` | One or more formulas. `@n` is the click on which a column's T and F appear (no `@`: visible at once). One letter gives two rows, two letters four, in the fixed order TT, TF, FT, FF. A third letter is a deck error ("tables in this course have two letters"). |
| `mark: IF P THEN Q: 2` | Highlights those rows (numbers from 1, comma separated) in that column: the "one false row". The formula must be one of the columns. |
| `rows: click` | Reveal the table one row a click instead. Cannot be combined with `@` on the columns. |

Formulas are written with capitalized operators, letters (any single capital) and parentheses: `NOT P`, `P AND Q`, `P OR Q`,
`IF P THEN Q`, `NOT (P AND Q)`, `IF (P AND Q) THEN R`, `NOT NOT P`. NOT binds tightest; `AND` and `OR` are never mixed without
parentheses (an error that says so); an IF inside anything else needs parentheses. OR is inclusive. No arrows, wedges or tildes
appear anywhere. T and F differ by more than colour (F is bold in a ring) and each cell carries "true" or "false" for a screen
reader. A header cell shows the formula with the operators as small bold capitals and each letter as the same coloured chip as the
statement `form` grid.

### Truth trees (`tree`)

A `tree` block draws a truth tree grown one rule a click. The tree is computed by the engine in `src/logic/tree.ts` (seven rules,
closing, verdict, counterexample); the block only chooses what to show when. Parser and drawing: `src/logic/treeBlock.ts`.

````markdown
```tree
P: there is a leak under our road | there is no leak under our road
Q: all our water bills go up | our water bills do not all go up
premises: IF P THEN Q "If there were a leak, all our bills would go up" | Q "Our bills have gone up"
so: P "So there is a leak"
order: 1
blanks: 5, 6
```
````

| Line | Meaning |
|---|---|
| `P: words \| denial` | What each letter stands for, used for the counterexample in words ("there is no leak under our road; all our water bills go up"). The denial is optional (without it the words read "it is not the case that …"). Give every letter or none (with none, only the letters "P is F, Q is T" are shown). |
| `premises: IF P THEN Q "…" \| Q` and `so: P` | An argument. The block writes the line `NOT (conclusion)` itself, labelled "NOT the conclusion" (the negation of `NOT P` is `NOT NOT P`, so the NOT NOT rule gets used). A quoted ordinary wording after a formula is shown small beside its line. |
| `lines: P AND Q \| …` | Instead of `premises:`/`so:`: a bare list of starting lines (puzzles; rule slides). The verdict then reads "Every path is CLOSED: these lines cannot all be true" or "A path is OPEN: these lines can all be true". |
| `order: 1, 3` | Line numbers to break down first, one a click (lines are numbered 1, 2, 3 … in the order they are written, across the whole tree). Anything left is broken down in the engine's own order (stack rules before branching rules, lowest line first). A line that cannot be broken down at that point is a deck error. |
| `start: click` | The premises appear on click 1 and the NOT-conclusion line on click 2 (a `lines:` tree: all lines on click 1). Otherwise the starting lines are visible at once. |
| `stop: n` | End after n rule applications, with no verdict (for rule slides: `lines: P AND Q` with `stop: 1`). |
| `verdict: off` | No verdict line and no OPEN marks. `rule: off` hides the "from n" notes. |
| `blanks: 5, 6` | These lines are drawn as empty boxes until the last click (for "your turn" slides). |
| `key: show` | Draws the letter key as a definition list (see "Key and step captions" below). Needs letter lines. |
| `step: text` / `step 3: text` | A caption tied to one reveal step of the tree (see below). Repeatable. |

The starting lines are on screen at once. Then **one rule application a click**: the used line gets its check mark, the new lines
appear on every open path below it with a small "from 3" note, and a path that closes gets CLOSED with the two clashing lines
outlined and shaded. The last click shows the verdict and, under an open path, its counterexample. A path is CLOSED when it holds
a formula and its negation; it is OPEN when it is not closed and every compound line on it has been broken down.

The seven rules: `NOT NOT A` gives `A`; `A AND B` stacks `A`, `B`; `A OR B` branches `A` | `B`; `IF A THEN B` branches `NOT A` | `B`;
`NOT (A AND B)` branches `NOT A` | `NOT B`; `NOT (A OR B)` stacks `NOT A`, `NOT B`; `NOT (IF A THEN B)` stacks `A`, `NOT B`.

#### Key and step captions (`key: show`, `step:`)

Opt-in. Without either line a tree slide is drawn exactly as before. With either, the block becomes two columns: on the left
(about 45%) the key and, under it, the captions; on the right the tree with its verdict. The tree is sized for the narrower column.

````markdown
```tree
P: my suitcase was loaded | my suitcase was not loaded
Q: the plane was heavy | the plane was not heavy
premises: IF P THEN Q "If loaded, then heavy" | NOT Q "Not heavy"
so: NOT P
key: show
step: Suppose the premises are true and the conclusion is false: line 3 says P is true.
step: Line 3 has a double NOT, so we can strip both and write P.
step: Line 1 is an IF: either NOT P is true or Q is true. The path splits in two.
step: Each arm clashes with a line above: the tree is closed, so the argument is valid.
```
````

- `key: show` shows each letter line as a row: the letter in bold, in the colour the tree uses for that letter, then the statement
  (the part before the `|`; the denial is not shown). Letters are in the order written. It is an error with no letter lines.
- `step: text` is a plain-text caption (no markup, no arrows). `step 3: text` ties it to click 3. Unnumbered captions take the next
  click after the previous caption; the first one takes the first reveal state (below). Captions must be in increasing click order,
  one caption to a click; a click with no caption keeps the previous caption as the current one. A caption for a click the tree does not
  have is a build error that says which clicks it has ("step 9 has no click: this tree has clicks 0 to 4 (click 4 is the last)").
- A caption appears on the same click as the tree step it describes. The current caption is at full strength; earlier ones stay
  visible but dimmed (printing shows all at full strength). Space for every caption is reserved, so nothing jumps.

**Which click shows what** (click 0 is the slide as it first appears):

| Click | Shows |
|---|---|
| 0 | The starting lines, unless `start: click` (then nothing of the tree). |
| with `start: click` | Click 1: the premises (a `lines:` tree: all the lines); for an argument, click 2: the NOT-conclusion line. Rule clicks then start after that. |
| next, one per rule | One rule application: the used line is checked, its new lines appear on every open path below it, and any path that closes gets CLOSED with the clashing lines outlined, all on that same click. |
| last | The verdict and counterexample, and the answers to `blanks:`. Only if the verdict is on or there are `blanks:`. |

So the number of rule clicks is the number of rule applications. `order:` changes which line is broken down on each click, not how
many clicks there are (the engine finishes the tree after the `order:` lines). `stop: n` ends the rules after n clicks and, with
the verdict off (as `stop:` implies), there is no last click. `verdict: off` removes the last click unless `blanks:` is given.
`blanks:` adds the last click. For the example above (no `start: click`, two rules, then the verdict): clicks 0 to 3.

The **first unnumbered caption** is click 0 when the starting lines are on screen from the start (no `start: click`), and click 1
when `start: click` is used. To caption the empty slide before `start: click`, write `step 0: text` first.

In the chapter pages there are no clicks, so the pieces stack: the key, then the tree, then the
captions as an ordinary numbered list, all showing. A screen reader gets the captions (in order) and the finished tree, and the
drawn columns are hidden from it.

Layout: a real tree, branches side by side, drawn in HTML so the type stays large. The size is chosen from the tree's estimated
width and height and shrinks in steps only when it must (`lg` for a tree of about six lines under a two-line passage, `md` for a
12-line, 4-path tree on a slide of its own, then `sm`, `xs`, `xxs`). A screen reader gets the finished tree as a nested list (the
drawn tree is hidden from it). The chapter page and handout show the final state. `npm run check:decks` counts neither block's text
as slide words, and reports their errors with the slide number.

### World tables (cases, crossing out, and a truth table)

A `world` block shows the test for validity as a table of **cases**: each row is one way things could be, named in words.
Each premise crosses out the cases it rules out; what is left is "still possible", and a counterexample is a still-possible
case where the conclusion is false. Prefer a `venn` block for the lecture: use this table as a one-slide bridge to truth
tables. It is computed; nothing is placed.

````markdown
```world
A: things with peanuts | thing with peanuts
B: things banned from the sale | thing banned from the sale
x: James's tray of oat bars
cases: A: peanuts / no peanuts | B: banned / not banned
premises: All A are B "Everything with peanuts is banned" @1 | x is not an A @2
so: x is not a B @3
examples: A B: a peanut cookie | B: a sealed bag of nuts | : a carrot
```
````

| Line | Meaning |
|---|---|
| `A: …`, `B: …`, `C: …`, `x: …` | As in `venn`. Two groups give 4 cases, three give 8 (the largest supported: for three groups prefer a Venn diagram). |
| `cases: A: peanuts / no peanuts \| B: …` | Optional. How to say "in A" and "not in A" in a case. By default they are made from the singular names ("a thing with peanuts, not a thing banned"). |
| `premises: All A are B "…" @1 \| …` | The premises. Each is a column "Premise k: <sentence>". An optional quoted text after the statement replaces the sentence in the header (ordinary wording). `@n` reveals the column on click n. |
| `so: x is not a B @3` | The conclusion; a quoted override works here too. Its column has an entry only for the cases still possible: "true", or "false: a counterexample" (that row is outlined). |
| `examples: A B: a peanut cookie \| : a carrot` | Optional. An example, in italics under the case, keyed by the letters the case is in (a colon first for the case in none). |
| `verdict: off` | No counterexample wording, outline or verdict line (a Try-it slide). Cases are still crossed out. |

Cases are numbered 1 to 4 (or 8): 1 = in every group, 2 = in A only, 3 = in B only, 4 = in neither; with three groups in the order of
the Venn regions, the last in none. Each premise's click draws a line through the cases it rules out (a line plus grey plus the
words "ruled out", never colour alone), and they stay crossed out. Cells read "fits" or "ruled out"; a "Still possible?" column
(yes or no) appears with the last premise. The verdict line reads "The conclusion is false in a case the premises leave open:
invalid" or "The conclusion is true in every case the premises leave open: valid". It is cross-checked against `checkValidity`
(a disagreement is a deck error: use a `venn` picture then).

**Side by side with a Venn diagram.** Wrap a `world` block and a `venn` block with `numbers: on` in a `<div class="world-venn">` to get the
table on the left and the picture on the right on a 1280x720 slide, under a heading and one line of text. The case numbers
in the table match the small numbers printed in each Venn region. In the chapter page the two stack if they do not fit.

````markdown
<div class="world-venn">

```world
…
```

```venn
…
numbers: on
```

</div>
````

`numbers: on` prints each region's case number in it (the same numbering as the world table) in a free spot of the region.

To fill the same form with everyday terms for a counterexample *story*, `npx tsx scripts/gen-counterexample.ts` lists the
catalog of valid and invalid forms (`src/groups/catalog.ts`) and prints counterexamples to the invalid ones, for example "All
dogs are mammals. Bessie the cow is a mammal. So Bessie the cow is a dog."

### Count pictures (likelihood)

A `groups` block draws circles and **dots**: how past cases were distributed. Use it for "Most A are B" and "x is
probably a B", where the point is how many, not what is forced. It does not test validity: a picture where the
premises hold and the conclusion fails is not an argument that the conclusion is false, and a picture where it
holds proves nothing. The statements under it are marked ✓ or ✗ *from the dots*, so a slide can't show a picture
that disagrees with its caption.

````markdown
```groups
A: gale mornings | gale morning
B: mornings the ferry stays in port | morning the ferry stays in port
x: Friday
dots: A&B 16, A 3, B 2, out 4
x in: A&B @2
say: Most A are B | x is an A @2 | so: x is probably a B @3
```
````

| Line | Meaning |
|---|---|
| `A: cats` | A group (up to three: `A`, `B`, `C`), named in the plural. Add `\| cat` for the singular, so "x is a B" can read "Dinah is an animal"; without it, it reads "Dinah is one of the animals". |
| `x: Dinah` | The individual (at most one), drawn as a diamond with its name beside it. |
| `dots: A&B 3, B 4, out 2` | How many dots are in each region. A region is the groups it is inside joined by `&` (`A`, `A&B`, `A&B&C`), or `out` for outside every circle. A region not listed has no dots. Two groups make 4 regions, three make 8. |
| `x in: A&B` | The region x is in. Required when `x:` is written. |
| `x in: A&B, then A @2` | x moves: the diamond is in `A&B` until click 2, then in `A`. Add as many `then REGION @n` steps as you like; each click number must be later than the one before (the first place can have its own `@n` too: `x in: A&B @3, then A @5`). Every ✓ and ✗ that changes with the move changes on the same click (the old mark fades out as the new one fades in), and a "probably" count never changes, because x is not counted. Each place x passes through has to make an acceptable picture (every group still has a member), or the deck check reports an error. In the chapter page, and in the handout, the picture shows x where it ends up, with a one-line caption saying where it started. |
| `say: All A are B \| x is an A \| so: x is a B` | Statements to print under the picture, separated by `\|`, written with the real names ("All cats are animals"). Each is checked against the picture: ✓ if true of it, ✗ if not. The item after `so:` is the conclusion ("So, Dinah is an animal"). The forms: `All A are B`, `No A are B`, `Some A are B`, `Some A are not B`, `Most A are B`, `x is an A` (or `a`), `x is not an A`, and the inductive `x is probably a B` / `x is probably not a B` (see below). |
| `… @2` | On a `dots:` entry, `x in:` or a `say:` item: appears on the 2nd click, as in `argmap` (an entry's dots appear together). |
| `# …` or `// …` | A comment. |

`tidy` (drawing one circle inside another, or two apart) was removed: it made a count picture look like a
deductive one. A block that says `tidy` is a deck error ("tidy was removed: use a venn block for all/no arguments"),
and circles are always in the standard positions.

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
  outcome (titled with the outcome), "Putting it together", Review, References. Each heading
  appears once and in order, so a slide that serves another outcome stays in the section around it;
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


## The outcome locator

Each slide's `<!-- outcome: 2 teach -->` tag also drives a small, quiet line so students can see what a slide is for. On
slides it sits at the bottom, beside the slide number: "Outcome 2 of 4 · Break an invalid step with a counterexample" (the
outcome's text from the `<!-- outcomes -->` list, cut at the first colon, comma or full stop, or at about 60 characters), or
"Outcomes 1, 2, 3" only for a slide tagged with several. A `none` slide, or an untagged one, shows nothing. It is not
printed with `&print-pdf`; the handout's page footer carries it instead. On the chapter page the same line sits above a
slide's heading, except where the section title already names that outcome. So write each outcome as a short imperative
phrase before the first colon: that phrase is what students see.
