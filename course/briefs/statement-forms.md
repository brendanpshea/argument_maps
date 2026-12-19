# Brief: statement forms and the table of cases (unit 5)

Unit 4 built tools for arguments about **groups** (`src/groups/`: `venn`, `groups`, `world`,
`form` deck blocks; `venn`, `count`, `counterexample`, `world` activity steps). Unit 5 needs the
same for arguments whose logical words join whole **statements**: if… then, only if, or, not.
Read `course/outlines/u05.md` first, then `decks/README.md` (the `form` and `world` sections) and
`lessons/README.md` (counterexample and world steps). Match the existing look, code style and
test style. Put the new logic in a new folder `src/statements/` and reuse rendering helpers from
`src/groups/` where they fit; do not change how existing group blocks or steps behave.

The audience is math-phobic. **No symbols anywhere** in what students see: no arrows, wedges,
tildes, "T"/"F" columns. Words only: "if", "then", "or", "not", "so", "true", "false".

## The model (`src/statements/model.ts`)

- Letters `P`, `Q`, `R`, `S` stand for whole statements.
- Statement forms, parsed from text (case-insensitive on the logical words):
  `P` · `Not P` · `If P then Q` · `P only if Q` (same truth conditions as `If P then Q`, kept as its
  own surface form) · `P or Q` · and the same with `Not` on a letter (`If P then not Q`,
  `Not P or Q`, `If not P then Q`). A conclusion may be any of these, including
  `If P then R` and `R or S`.
- "Or" is inclusive (true when both are true).
- A **case** assigns true/false to each letter used. Case order for two letters is fixed and is
  the order students always see: 1 both true; 2 P true, Q false; 3 P false, Q true; 4 both false
  (for three letters, the same pattern extended, eight cases).
- `rulesOut(statement)`: the cases in which the statement is false.
- `checkValidity(premises, conclusion)`: valid, or invalid with every counterexample case.

## Phase 1: deck blocks

### `form` block, statement forms

The existing `form` block (see `src/groups/formBlock.ts`, `decks/README.md`) draws a three-column
grid, one click per column: "Logical words marked" | "The form" | "A counterexample" (or "New
content"). Extend it so the same block accepts statement forms. It is a statement form when its
letter lines are `P:`, `Q:`, `R:`, `S:` (mixing with `A:`/`B:`/`x:` is a deck error).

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

- `P: statement | its denial`. The denial is required only if the form or `new:` content
  puts "not" on that letter; otherwise optional.
- Column 1 ("Logical words marked"): the `tidy:` sentences with logical words (if, then, only if,
  or, not, so, either) drawn as the existing outlined bold boxes and each statement as a
  lettered chip in the letter's color. If `tidy:` is omitted, build it from the letter lines.
- Column 2 ("The form"): the form with letter chips: `If (P) then (Q)`.
- Column 3: the form filled with `new:` content, each row marked ✓ true / ✗ false from `truth:`,
  with the existing "True premises, false conclusion: a counterexample to the form" tag when
  that is what `truth:` shows. Header "A counterexample" when it is one, else "New content".
- `blanks: on` and `reveal: start` work as they do now. `words:` stays an error.
- Statement chips need colors distinct from each other; reuse the A/B/C/x chip colors for
  P/Q/R/S. Nothing may depend on color alone (the letter is always printed).

### `cases` block: the table of cases

The unit's main check for whether any counterexample exists. Model it on the `world` block
(`src/groups/world.ts` and its CSS): same visual language, struck-through rows, "ruled out",
"Still possible?", computed verdict.

````markdown
```cases
P: you pass the theory test | you do not pass
Q: you can book the road test | you cannot book
premises: If P then Q "If you pass the theory test, you can book the road test" @1 | Q @2
so: P @3
```
````

- One row per case, numbered, described in words from the letter lines: "1 · you pass the
  theory test, and you can book the road test". (Lower-case the denial/statement text as given;
  join with ", and ".)
- One column per premise, headed by its form in words with the optional quoted ordinary wording
  under it. On the premise's click, each case the premise rules out is struck through and the
  cell says "ruled out"; the others say "fits".
- A "Still possible?" column, then the conclusion column, filled only for cases still possible:
  "true" or "false: a counterexample".
- Verdict line, computed: "The conclusion is true in every case the premises leave open: valid"
  or "The conclusion is false in a case the premises leave open: invalid". `verdict: off` hides it.
- `@n` click numbers as in `world`; without them everything shows at once. `reveal:` not needed.
- Two letters (four cases) is the normal use; three letters (eight) allowed; four is a deck error
  with a message suggesting a map instead.
- `rule: on` (optional): show only the first premise column, for the slide that teaches what a
  single statement rules out (no "Still possible?" or conclusion columns, no verdict).
- Deck errors (reported through `npm run check:decks` like other blocks): unparsable statement, a
  letter used but not named, a denial missing where "not" is used.
- Must fit a slide beside ~40 words of text at the deck's normal size, and must read well in the
  chapter view and the handout (see how `world` handles both).

### Phase 1 done means

- Unit tests beside the code (`*.test.ts`), covering the model (all seven patterns in the outline
  get the right verdict), parsing, errors, and rendered structure.
- `decks/README.md` documents both, in the style of the neighbouring sections.
- A scratch deck is NOT committed. Verify by rendering: add a temporary deck with the examples
  above, run `NODE_PATH=/opt/node22/lib/node_modules npx tsx scripts/check-slides.ts <id>` and take
  a screenshot at the first and last click; look at them; delete the temporary deck.
- `npx tsc --noEmit -p .`, `npx vitest run`, `npm run check:decks`, `npm run build` all clean.

## Phase 2: activity steps

### Counterexample step with statement forms

Extend `task: counterexample` (`src/groups/counterexampleStep.ts`, `src/ui/CounterexampleStep.tsx`,
`src/groups/catalog.ts`) so a step can use a statement form.

- Catalog (`src/statements/catalog.ts`): the seven patterns with ids and **plain names**:

  | id | form | name | valid |
  |---|---|---|---|
  | `affirm-if` | If P then Q. P. So Q. | Affirming the if-part | yes |
  | `deny-then` | If P then Q. Not Q. So not P. | Denying the then-part | yes |
  | `affirm-then` | If P then Q. Q. So P. | Affirming the then-part | no |
  | `deny-if` | If P then Q. Not P. So not Q. | Denying the if-part | no |
  | `elimination` | P or Q. Not P. So Q. | Elimination | yes |
  | `affirm-or` | P or Q. P. So not Q. | Affirming one option | no |
  | `chain` | If P then Q. If Q then R. So if P then R. | Chain | yes |

  Each carries its standard name as `also:` ("modus ponens", "modus tollens", "affirming the
  consequent", "denying the antecedent", "disjunctive syllogism", "", "hypothetical syllogism"),
  shown only where a lesson asks for it.
- The student's job is the same as for group forms: (optionally, `find_form: true`) pick the
  form the argument has, then pick content for each letter from authored `choices`, so that the
  premises are plainly true and the conclusion plainly false; for a valid form the right answer
  is the existing "No content will work: this form is valid" (wording adjusted from "terms" to
  "content" for statement forms).
- Authored choices give, per letter, statements each marked true or false in the real world
  (`P: [{text: "Bessie the cow is a whale", not: "Bessie the cow is not a whale", true: false}, …]`),
  plus which if-then combinations are plainly true (author lists the true conditionals, or
  marks pairs `links: [[p1, q1], …]`). Grading computes each row's truth from these and accepts
  any choice that makes all premises true and the conclusion false. Feedback names the row that
  is not yet plainly true/false, as the group version does.
- `auto` + `seed` generation: reuse the group term bank's exceptionless facts: P = "x is an A",
  Q = "x is a B" for a fact "all A are B" and an individual x of known membership.

### Cases step (`task: cases`)

- `mode: read`: the finished table is shown; the student answers authored questions (which
  cases does premise 1 rule out? is the argument valid? which case is the counterexample?).
- `mode: fill`: the table starts with nothing crossed out. For each premise in turn the student
  taps the cases that premise rules out and checks; wrong taps get a message that restates the
  rule in full ("'If P then Q' rules out only the case where P is true and Q is false"), never
  just "wrong". Then: is the conclusion true in every case left? → valid/invalid; if invalid, tap
  the counterexample case.
- Rows are large tap targets (phone width 360px must work); keyboard and screen-reader operable
  (each row a button with its full description and state).
- Every step type supports the `explain` completion text ("What this shows: …").

### Shared

- Schema (`src/lesson/schema.ts`), compile (`src/lesson/compile.ts`), `LessonPlayer`, scoring
  (`src/storage/score.ts`: a completed cases step guarantees full credit under generous grading,
  like venn/count/counterexample/world), progress and suspend data (bump `VERSION` in
  `src/storage/suspend.ts` if the shape changes), `scripts/playtest.ts` (show/answer/selftest must
  drive both new behaviours).
- A sample lesson `lessons/sample-cases.yaml` (6–8 steps: both counterexample variants, both
  cases modes), added to `course/course.yaml` `samples.lessons`, passing
  `playtest … selftest sample-cases`.
- `lessons/README.md` documents both.
- All checks as in phase 1, plus `npx vitest run` including the test that every lesson's minimum
  score is ≥ 80%.

## Not wanted

Symbols; T/F letter columns; a general formula parser beyond the forms listed; "and" as a
connective; changes to existing lessons or decks; new dependencies.
