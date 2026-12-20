# Writing a lecture: the guide

This is the one document a lecture writer works from. `course/PLAN.md` says what the course
covers and why; `decks/README.md` is the syntax reference for the blocks. Where this guide and
an older line in either of those disagree, this guide wins.

## 1. The reader, and the one test

The reader is a first-year or late-high-school student, often anxious about math, with no
background, **reading the slides alone** as a textbook chapter. There is no lecturer to fill a gap.

**The test every deck must pass:** a student who reads only the slide faces, in order, can say
what each slide taught, and at the end can do each outcome. Before a deck is handed in, it is read
by a "weak student" reader and a "strong student" reader who see only the slide faces (section 7).
Their confusions are fixed before the instructor sees the deck.

## 2. The teaching sequence for every new idea

A new idea is a term, an operator, a tool (a table, a tree, a diagram), a rule, a procedure or a
named argument form. Each one gets these steps, in this order. Small ideas take one slide; big ones
take a slide per step. Do not skip a step, and do not reorder them.

1. **Motivate.** One or two sentences: what problem does this solve, or what can you not yet do
   without it? Tie it to something the student has just seen.
2. **Define.** A careful definition in plain words, in bold at first use, on the slide face. If
   the idea has parts (the parts of a tree, the columns of a table), name and define each part
   beside a small example the parts can be pointed at.
3. **Show at least three examples in English,** and for a category at least two non-examples.
   No more than one of the three comes from the unit's practice world; the rest are everyday
   sentences (weather, buses, rent, food, phones, pets). Each example is tied to the definition in
   words ("this is an OR because…").
4. **Give the procedure as numbered steps** if the idea is something the student does (grow a
   tree, translate a sentence, test an argument), with the reason for any step that looks
   arbitrary. A text slide of steps comes **before** the first worked example.
5. **Work one example start to finish,** then a second that adds one complication. Each step of
   the work is narrated on the slide face (section 3).
6. **Say what was shown.** A last line beginning **What this shows:** in one plain sentence.
7. **Practice,** only now: a Try-it with the same form as the worked examples, never harder and
   never the first place a new complication appears. Then one question on "Check yourself".

Rules that follow from the sequence:

- **Explain, then show.** Nothing new appears first as a diagram, table, tree or map. The words
  come first: on the same slide above it, or on the slide before.
- **Define before you use.** A term never appears on a slide face (including the outcomes slide
  and questions) before the slide that defines it. Outcomes are written in plain words.
- **A named argument form gets two slides.** First: its name, the form in standard form in
  letters, three English examples in standard form beside it, and one sentence on why it works (or
  why it tempts and fails). Second: the test (tree, Venn diagram, counterexample) as a check.
  The name comes before the test, not after it.
- **A thinker's argument is built up, not dumped.** Setting; any idea the argument depends on,
  with an everyday analogy on the slide; each step and why it follows; the whole argument in
  standard form with numbered premises; only then letters, maps or trees; then what it shows and
  does not show; then replies, each tied to a numbered premise. Say what is the thinker's own
  and what is a modern reconstruction.
- **One new idea per slide.** If a slide defines two things, split it.
- **Promise only what the lecture delivers.** An opener or outcomes slide never raises an
  example or a skill the lecture does not come back to.
- **Nothing is left unfinished.** A worked example never ends "the rest comes next lecture".

## 3. What goes where: slide face, Reading, Note

- **The slide face carries the teaching:** the definition, the reason, the examples, the steps,
  the takeaway. If a student needs it to follow the slide, it is on the face.
- **The Reading deepens:** a second explanation in fuller sentences, answers to the slide's
  questions with reasons, a harder quotation with its hard words explained, history, where the
  skill is used. A Reading never holds the only statement of a definition, a rule, a reason or a
  step. Every Reading agrees with its slide (same letters, same examples).
- **The Note is for the instructor:** timing, what to ask aloud, sources checked, what may be
  skipped.
- **Never narrate the clicks.** Things may appear click by click, but student-facing text (face
  and Reading) never says "click 1" or "on the last click". Use order words (first, next, then)
  or name the thing. Click references belong only in Notes.
- **Not busy, but complete.** A slide is one visual (table, cards, tree, passage, picture) plus the
  words needed to read it. When the face gets crowded, split the slide; do not move the teaching
  into the Reading. The target is 40 slides and the ceiling is 45.
- **Cross-references are self-contained.** "As in lecture 4B" is not enough: say the thing again
  in a clause.

## 4. One look for each thing

Use the same format for the same kind of thing in every lecture. Do not hand-format.

| The thing | Format |
|---|---|
| An argument as someone says it, about to be analyzed | a `passage` block of its own, never run into a paragraph. In a unit about logical words, bold them (**if**, **then**, **or**, **not**, **and**, **all**, **some**). |
| An argument set out as premises and conclusion | a `standard` block (numbered premises, ruled conclusion). Two side by side: `<div class="standard-pair">`. |
| An argument form | a `standard` block in letters, with its examples as `standard` blocks beside or below it, line matching line. Never a sentence ("from P and Q conclude R") and never table rows read left to right. |
| A letter key | a short list, one letter per row (`key: show` in a `tree` block; a two-column list elsewhere). Never a run-on sentence. The key gives the plain statement, with no NOT in it. T and F are never key letters. |
| A tree, map, Venn diagram or table built in steps | the block's own step-by-step reveal with its step captions, so the words appear with the step they describe. Captions say what happened and why ("Line 1 branches: NOT P on the left, Q on the right"). |
| A definition | a sentence on the face with the term in bold inside it at first use ("A **contradiction** is a statement and its NOT"); listed again on "Review: key terms". |
| Several example sentences (not arguments) | a short bulleted list of quoted sentences. |
| A procedure | a numbered list on a text slide. |
| A real quotation | the quotation block with its credit line, and "In plain words:" under it when it does not read cold. |
| The takeaway of a worked slide | last line, **What this shows:** |
| A question for the student | `Q:`; a shared task `Do:`. Questions number themselves (Q1, Q2…), so never add "Item 1" or a title for the item. Everything needed to answer is printed on the slide; answers with reasons in the Reading. |
| A question about an argument or passage | `<div class="q-item">` around the `passage` (or `standard`) block and its one `Q:`, so the box and the question form one card. The setup goes in the question's own sentences, not in a separate line above the box. |

**No run-in labels.** Do not start a sentence or bullet with a tag and a colon ("**Why:** …",
"**Step 3:** …", "**CLOSED:** a path holding…", "*Item 1, a puzzle.*"). The tag is usually
unnecessary: write the sentence, and put the key term inside it, in bold at its first use ("A path is
**CLOSED** when it holds a statement and its NOT"). Steps are a numbered list. This holds on the face
and in the Reading. Three things are not labels: the fixed takeaway line "**What this shows:**", the
fixed "In plain words:" under a quotation, and a speaker's name before quoted speech in a dialogue
(for one speaker, write "Goro says, …" in the box). `npm run check:decks` warns about the rest.

Unit-specific notation (for example unit 5's capitals for NOT, AND, OR, IF…THEN, and no other
symbols) is fixed in that unit's outline and used without exception.

## 5. Examples, names and voices

The full rules are in `PLAN.md` ("What a lecture deck contains"). The ones writers most often
break:

- No name or scene unless it does work; refer to an argument by its subject; never name a form
  after a person.
- Every practice argument is unique; register each example in `course/topics.yaml`.
- Passages read cold: no specialist words, no pointing outside the passage.
- A mix of voices and portraits; only the long dead are drawn; real quotations are real and
  checked, and only pool items at page or summary level go on slides.
- American English.
- Support before truth: ask whether the premises would support the conclusion before asking
  whether they are true.

## 6. Order of a deck

Opening argument ending in the lecture's question (no "Why this matters" slide, no "Part N"
labels); outcomes in plain words; one block per outcome following section 2; one longer case that
uses every outcome; What to take away; Review: key terms (every term the lecture defined, and only
those); Check yourself (one question per outcome).

## 7. Before you hand in

1. Read the deck top to bottom looking only at slide faces. For each slide ask: what is the one
   idea, where was each word on it defined, and could a student follow it with the Reading hidden?
2. Walk section 2's seven steps for every new idea and tick each one.
3. Check every item of section 4 is in its format.
4. Run `npm run check:decks`, `npm run check:repeats` and the slide-fit check
   (`scripts/check-slides.ts`), and look at the rendered slides that hold trees, cards or tables.
5. **The reader test.** Give only the slide faces to two readers, one playing a weak, anxious
   student and one a careful student who also checks accuracy. Each lists where they were lost
   and whether they could do each outcome at the end. Fix what they find and run the weak reader
   once more. A deck goes to the instructor only after this.
6. List in the Note any fact written from memory, so it can be checked.
