# Brief: Venn diagrams and count pictures

Two pictures for arguments about groups. They look different because they work differently.

| | Venn diagram | Count picture |
|---|---|---|
| For | arguments that aim at a guarantee ("all", "no", one individual) | arguments that aim at likelihood ("most", "probably") |
| Shows | what the premises force | how past cases were distributed |
| Drawn with | shading (empty) and one mark for the individual | dots (one per case) and one mark for the new case |
| Is it a test? | Yes. Students can run it on paper: draw the premises, then look for the conclusion. | No. It gives a count ("17 of 20") to judge strength by. |
| First used | 4A Part 2; 4B; unit 5 | 4A Part 3; units 6, 9, 11 (as the icon array) |

Status: the model and checker, the count picture (`groups` block) and the Venn picture
(`venn` block) are built or being built for decks. The activity steps are not built.

## The Venn procedure (what students learn)

1. Draw one circle for each group, overlapping.
2. For each premise: "All A are B": shade the part of A outside B (shading means *empty*).
   "No A are B": shade the overlap. "x is an A": put the mark inside A, in the part that is
   not shaded. If the premises do not say which side of a line the mark belongs on, put it
   **on the line**.
3. Look. Is the conclusion already in the picture? If yes, the argument is valid. If not,
   it is invalid.

Not used in unit 4: "some" (it needs a second kind of mark). Three circles appear once, for a chain.

## The model (built: `src/groups/model.ts`)

Groups A, B, C and at most one individual x. Statements: all, no, some, some-not, most,
"x is (not) an A", and "x is probably (not) an A". A picture is a dot count per region plus
x's region. `truth`, `breaks`, `checkValidity` (valid / invalid with a counterexample /
inductive), `findCounterexample`, `likelihood`. Every named group has at least one member.
The checker is the answer key for both pictures: an argument's verdict is never authored.

## In decks

- ```` ```venn ```` : groups, an optional individual, `premises:` and an optional `so:`. The
  picture is computed from the premises (authors place nothing), each premise can be revealed
  on a click, and the conclusion carries a computed verdict ("shown in the picture: valid" /
  "not shown: invalid"), which can be hidden for practice slides.
- ```` ```groups ```` : the count picture. Dots per region, the individual's place (which can
  move on a click), statements with computed ✓ / ✗, and "probably" conclusions with a ≈ mark
  and a computed count.

See `decks/README.md` for the syntax.

## In activities (to build)

Two new steps. Scoring, tries, hints after two wrong checks and SCORM state follow the quiz step.

### `task: venn`

```yaml
- task: venn
  title: Draw the premises, then look
  groups: { A: wizards | wizard, B: people who own a hat | person who owns a hat }
  individual: the Scarecrow
  premises: ["All A are B", "x is a B"]
  conclusion: "x is an A"
```

- The student taps a region to shade or unshade it, and taps a region or a line to place
  the mark. Then answers: is the conclusion shown? (valid / invalid).
- Check passes when the diagram matches the computed one and the verdict is right. Feedback
  names the first thing that is off, premise by premise: "Premise 1 says the part of wizards
  outside hat-owners is empty. Shade it.", "The premises don't say which side of this line the
  Scarecrow is on. Put the mark on the line."
- Modes: `draw` (as above), `read` (the finished diagram is given; the student only gives the
  verdict and says which premise each piece of the drawing comes from).
- Tap targets of at least 44 px at phone width; every region and line has a text name for
  screen readers; nothing depends on color.

### `task: count`

A fixed count picture with a "probably" argument. The student reads the count ("How many of
the 20 …?") and picks strong / weak, or picks which new fact would weaken the argument. The
count is computed; the strong / weak key is authored.

## Generated items (to build)

- A **form catalog** (shapes over A, B, C, x with computed verdicts; inductive shapes with
  authored verdicts) and a **term bank** (sets of groups with the real-world facts between
  them; sets from the unit's fictional world, with facts recorded in `course/worlds.yaml`).
- Question kinds: **verdict** (guarantee, likely or neither), **venn** (draw and judge),
  **swap** (pick the filling of the same shape with true premises and a false conclusion).
- Seeded per attempt: a retry gives fresh items, a resumed attempt the same ones. Tests check
  that every generated item's key matches the checker and each swap item has one correct option.

## Play-test tool (to build)

`scripts/playtest.ts` learns both steps: `show` prints the statements and names the regions
and lines; `answer` takes `{"shade":["A"],"x":"A&B|B","verdict":"invalid"}`; `selftest`
answers from the checker.

## Build order from here

1. `venn` block for decks (in progress). 2. `task: venn` (draw and read). 3. `task: count`.
4. Catalog, term bank, generated items. 5. Play-test support.

## Not in scope

"Some" marks; more than three groups; more than one individual; free dragging of circles;
computing inductive strength.

## To verify outside this environment

Touch behavior on a real phone; the steps inside D2L under SCORM; screen-reader labels.


## Addendum: world tables, a counterexample generator, an outcome locator

**World table (`world` block).** (Redesigned later: rows are cases named in words, each premise crosses out the cases it rules out, a "Still possible?" column and a conclusion column only for cases left; `numbers: on` on a Venn block and a `world-venn` side-by-side wrapper; a `form` block shows the form with lettered chips. See `decks/README.md`; the Venn diagram stays the lecture's main tool and the table a one-slide bridge to truth tables.) Original description: A truth table in which each row is a kind of possible world (every combination of in and
out of the groups: 4 rows for two groups, 8 for three) and each premise and the conclusion has a column of true / false for
that row. A row with every premise true and the conclusion false is a counterexample; it is flagged, and the verdict
line says "invalid", else "valid". Each row is one region of the Venn diagram: a premise is false in exactly the rows its
shading covers. This is the second way to see the method of counterexample (after the formal form, before the stories), and the
check is the same: it must agree with `checkValidity`, or the deck reports an error. An optional `examples:` line names a
real thing for some rows ("A B: a blue whale | : a pebble"). All, no and x statements only. Syntax: `decks/README.md`.

**Counterexample generator (`src/groups/catalog.ts`).** A catalog of named forms (five valid, eight invalid, over A, B, C and
x) in the model's statement grammar, each checked against `checkValidity`, and `generateCounterexample(formId, seed)`, which fills an
invalid form with everyday terms from a fact table (animals, shapes, places, foods, vehicles; only exceptionless facts)
so that every premise is true and the conclusion false. It is deterministic by seed and returns null for a valid
form. `npx tsx scripts/gen-counterexample.ts [formId] [seed] [count]` prints them; practice activities can call the
function directly.

**Outcome locator.** Slides and the chapter page show "Outcome 2 of 4 · …" from each slide's outcome tag; see decks/README.md.

**Activity steps `task: counterexample` and `task: world`.** Counterexample: pick the form (`find_form: true`), choose a term for each letter
from the term bank (authored `choices:` or `choices: auto` with a seed, or `generate: {forms, seed}`), the checker decides every sentence
by the fact table; then "what does your counterexample show?". Valid forms have the button "No terms will work: this form is valid".
World (read only): the crossed-out table is shown and the student picks the counterexample case or "none". Syntax: `lessons/README.md`.
