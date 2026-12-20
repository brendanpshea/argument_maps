# Brief: truth tables and truth trees (unit 5, second version)

Read `course/outlines/u05.md` first (sections Notation, The truth tables, The tree rules, The
argument forms, Tool work), then `decks/README.md` and `lessons/README.md`, and the existing
unit 5 code in `src/statements/` (model, `cases` block and step, `form` block). Match the existing
look, code style, test style and accessibility habits. Put the new logic in a new folder
`src/logic/`. Do not change how any existing block or step behaves: the old `cases` block and
step, the statement `form` grid and the sample lessons must keep working.

The audience is math-phobic. What students see uses **capitalized operators** (NOT, AND, OR,
IF…THEN), letters, parentheses, and **T / F** in tables. No arrows, wedges, tildes or other
logic symbols. A check mark on a used tree line and the words CLOSED / OPEN are fine.

## The model (`src/logic/formula.ts`)

- Letters: single capitals `P Q R S` and any other capital letter (the Euthyphro uses H, L, D, A).
- Formulas, parsed from text, case-insensitive on operators, printed back in the canonical form:
  `P` · `NOT P` · `P AND Q` · `P OR Q` · `IF P THEN Q` · with parentheses and nesting, for
  example `NOT (P AND Q)`, `IF P THEN NOT Q`, `IF (P AND Q) THEN R`, `NOT (IF P THEN Q)`,
  `NOT NOT P`.
- Binding: NOT binds tightest (`NOT P AND Q` is `(NOT P) AND Q`). AND, OR are not mixed without
  parentheses (a parse error that names the problem, so authors must write them).
  `IF … THEN …` takes everything up to THEN as antecedent and the rest as consequent; a nested IF
  needs parentheses.
- The printer adds parentheses only where needed and always writes `NOT (…)` for a negated
  compound.
- Evaluation under an assignment; `truthTable(formula | formulas, letters)` with the fixed row
  order used everywhere in the course: TT, TF, FT, FF (one letter: T, F).
- OR is inclusive.

## The tree engine (`src/logic/tree.ts`)

Rules (exactly these seven, plus closing):

| Line | Becomes |
|---|---|
| `NOT NOT A` | `A` (stack) |
| `A AND B` | stack `A`, `B` |
| `A OR B` | branch `A` · `B` |
| `IF A THEN B` | branch `NOT A` · `B` |
| `NOT (A AND B)` | branch `NOT A` · `NOT B` |
| `NOT (A OR B)` | stack `NOT A`, `NOT B` |
| `NOT (IF A THEN B)` | stack `A`, `NOT B` |

- A tree starts from a list of lines. For an argument: the premises, then `NOT (conclusion)`
  (printed canonically: the negation of `NOT P` is `NOT NOT P`, so the NOT NOT rule gets used).
- Applying a rule to a line adds the result at the bottom of **every open path** below that line
  and checks the line off. Lines are numbered in the order they are written, across the whole
  tree, and each new line records which line it came from.
- A path is CLOSED when it holds a formula and its negation (any formula, not only a letter). A
  closed path is not extended. A path is OPEN when it is not closed and every compound line on it
  has been checked off.
- Verdict for an argument: valid when every path is closed; invalid when a finished path is open.
  The counterexample of an open path: each letter that appears alone on the path is T, each that
  appears as `NOT letter` is F, any other letter is free (reported as "either").
- `finish(tree, order?)`: completes a tree automatically, stacking rules before branching rules,
  otherwise top to bottom; an explicit order (a list of line numbers) overrides it.
- A pure state machine, so the deck block, the activity step and the play-test script share it.

Tests: each rule; closing; the eight forms in the outline (verdicts as in its table, and the
counterexamples of the three invalid ones); the Euthyphro argument (closes); order independence
of the verdict; parser round trips and error messages.

## Phase 1: deck blocks

### `truthtable`

````markdown
```truthtable
P: you pass | you do not pass
Q: I buy you dinner | I do not buy you dinner
columns: P AND Q @1 | P OR Q @2 | IF P THEN Q @3
mark: IF P THEN Q: 2
rows: click
```
````

- Letter lines are optional (a key under the table when given; the second half is unused by this
  block but allowed so decks can share lines with `tree`).
- `columns:` one or more formulas; `@n` is the click on which a column's T/F values appear
  (no `@`: visible at once). One letter gives two rows; two letters give four. More than two
  letters is a deck error ("tables in this course have two letters").
- `mark: FORMULA: rows` highlights those rows' cells in that column (the "one false row").
- `rows: click` reveals the table one row a click instead (cannot be combined with `@` on columns).
- Letter columns show T/F plainly; T and F differ by more than color (weight or shape) and each
  cell has a text alternative ("true", "false").
- Header cells show the formula with operators in small bold capitals and letters as the same
  colored chips used by the statement `form` grid.

### `tree`

````markdown
```tree
P: there is a leak under our road
Q: all our water bills go up
premises: IF P THEN Q "If there were a leak, all our bills would go up" | Q "Our bills have gone up"
so: P "So there is a leak"
order: 1
blanks: 5, 6
```
````

- Either `premises:` + `so:` (an argument: the block adds the line `NOT (conclusion)` itself,
  labeled "NOT the conclusion"), or `lines:` (a bare list of starting lines, for puzzles and for
  rule slides such as a tree that only shows `P AND Q` becoming `P`, `Q`).
- Quoted ordinary wording after a formula is optional and is shown small beside the starting line.
- Clicks: the starting lines are visible at once (option `start: click` puts the premises on
  click 1 and the NOT-conclusion line on click 2). Then **one rule application a click**, in
  `order:` (line numbers; when omitted or when it runs out, the engine's own order). On the same
  click the used line gets its check mark, the new lines appear with a small "from 3" note, and
  any path that closes gets CLOSED with the two clashing lines emphasized. The last click shows
  the verdict: "Every path is CLOSED: valid" or "A path is OPEN: invalid", and under an open path
  its counterexample in words from the key ("there is no leak; all our water bills go up") and as
  letters ("P is F, Q is T").
- `stop: n` ends the tree after n rule applications with no verdict (for rule slides).
  `verdict: off` hides the verdict line. `blanks: 5, 6` draws those lines as empty boxes until the
  final click (for "your turn" slides). `rule: off` hides the "from n" notes.
- Layout: a real tree, top to bottom, branches side by side, drawn so that a tree of 12 lines and
  4 paths fits a slide beside nothing else, and a 6-line tree fits under a two-line passage. Text
  must stay readable from the back of a room: prefer wrapping the page into less white space
  over shrinking type; shrink type in steps only when the tree is large (as `cases-many` does).
- A text alternative for screen readers: the tree as a nested list with the same words.
- `check:decks` (`src/diagram/deckReport.ts`) knows both blocks: count their clicks, do not count
  their text as slide words, and report deck errors with the slide title.
- Document both blocks in `decks/README.md` with examples, and add them to the samples deck if
  the repo has one for blocks.

## Phase 2: activity steps

### `task: table`

Fill in a truth table column. Fields: `terms` (optional key), `columns` (formulas; the student
fills each in turn, T or F per row by tapping), `given` (columns shown already filled), `hints`.
Feedback names one wrong row and asks the teaching question ("Row 2: P is T and Q is F. Is
IF P THEN Q true there? An IF…THEN is false only when its antecedent is true and its consequent
false."), never just "wrong". Full credit rules as for the other steps.

### `task: tree`

Fields: `terms`, `premises` + `conclusion` (or `lines`), `mode: guided | own`, `done: n` (rule
applications already made when the step opens), `ask: verdict | counterexample | none`, `hints`.

Interaction, built for a phone, nothing typed or drawn:

1. **Choose a line** to break down. In `guided` mode the app chooses (stack rules first) and says
   which; in `own` mode the student taps any unchecked compound line (a tap on a letter or NOT
   letter line says "nothing to break down here").
2. **Choose what it becomes** from three or four options drawn as tiny trees: the right result
   and distractors made by the usual mistakes (stack where it should branch and the reverse; a
   NOT missing or extra; the IF rule with `P` in place of `NOT P`). A wrong choice gets a message
   that points at the operator's table ("IF P THEN Q is false only when P is T and Q is F. So
   what are the two ways for it to be true?") and can be retried.
3. The app writes the result on every open path. Then **close paths**: the student taps a path's
   CLOSED button and the two clashing lines, or presses "Nothing closes yet". Missing a closable
   path or closing one with no clash gets a specific message.
4. When nothing is left to break down: **verdict** (valid / invalid), and for an invalid one the
   **counterexample**: T or F for each letter, read off the open path.

- Any correct order is accepted in `own` mode. The rule card (all seven rules, two columns:
  stacks, branches) is one tap away in the step, and the step shows only the rules of lecture 5A
  when the lesson sets `rules: basic`.
- Progress saves and restores (bump the suspend version as earlier steps did). Scoring: each
  rule application, the closings, the verdict and the counterexample are parts; wrong tries cost
  nothing once the part is right, as elsewhere in the course.
- Keyboard and screen-reader use: every action is a button; the tree is also exposed as a nested
  list; messages are announced.
- Play-test adapter in `scripts/playtest.ts` for both steps (`show` prints the tree as indented
  text and the answer format; `answer` takes one action at a time or a list), and `selftest`
  support (the engine's own finish supplies the model answer).
- A sample lesson `lessons/sample-trees.yaml` (register it with the other samples in
  `course/course.yaml`): a table step for IF…THEN; guided trees for modus ponens and affirming
  the consequent; an own tree for disjunctive syllogism and one for the dilemma; a `lines` tree.
- Document both steps in `lessons/README.md`.

## Catalog

Add `src/logic/forms.ts`: the eight forms in the outline with their standard names (the
look-alike of disjunctive syllogism has `name: null`), each with premises and conclusion as
formulas, for lessons and decks to refer to. Leave `src/statements/catalog.ts` alone.

## Checks before handing back

`npx tsc --noEmit -p .`, `npx vitest run`, `npm run check:decks`, `npm run build`, self-tests of
every sample lesson, and screenshots (desktop slide; 390-pixel-wide phone for steps) of: the
four-operator table; the modus ponens tree mid-way and finished; the affirming-the-consequent
tree with its open path; the dilemma tree; the Euthyphro tree
(`premises: H OR L | IF H THEN NOT D | IF L THEN A | NOT A`, `so: NOT D`); a tree step in each
mode. Do not commit.
