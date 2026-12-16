# Brief: groups and dots

A shared component for arguments about groups ("All A are B", "Most A are B", "x is an A").
First used in unit 4; reused in unit 5 (necessary and sufficient conditions) and, with larger
dot counts, as the icon array for units 6, 9 and 11.

Status: draft brief. Not built.

## What students do with it

1. **Read a picture.** Circles for groups, dots for things. Is this statement true of the picture?
2. **Break it.** Given premises and a conclusion, place dots so every premise is true and the
   conclusion is false. That picture is a counterexample: the argument is invalid. Or press
   "It can't be broken" when no picture can do it: the argument is valid.
3. **Judge likelihood.** With 20 dots, "most A are B" is a count (17 of 20). Students read how
   likely the conclusion is; nothing is built for these.

## The model

- Up to three groups (A, B, C) and at most one named individual (x).
- A **picture** is: for each of the regions the circles make (4 with two groups, 8 with three,
  counting "outside all"), how many dots are in it; plus the region x is in, if there is an x.
- Statements and when they are true of a picture:

| Statement | True when |
|---|---|
| All A are B | no dot is in A outside B |
| No A are B | no dot is in both |
| Some A are B | at least one dot is in both |
| Some A are not B | at least one dot is in A outside B |
| Most A are B | more than half of A's dots are in B |
| x is an A / x is not an A | x's region is inside / outside A |

- **Every named group has at least one member.** A picture with an empty named group is not
  accepted ("Put at least one dot in each group"). x counts as a member of the regions it is in.
- **Valid** means: no acceptable picture makes all premises true and the conclusion false.
  For checking, only whether each region is empty matters (plus x's region), so there are at
  most 255 × 8 cases to try for the "all / no / some" statements. "Most" needs counts; check it
  with 0–3 dots per region, which is enough for the forms in the catalog (prove this in tests by
  comparing against known verdicts).
- Pure functions, no UI: `truth(statement, picture)`, `breaks(argument, picture)`,
  `isValid(argument)`, `findCounterexample(argument)`. Unit tests cover every form in the catalog.

## The picture

- Circles in fixed standard positions (two side by side and overlapping; three in a triangle).
  No layout engine.
- Dots are drawn in their region, spread evenly; x is a labeled dot of a different shape.
- A region with no dots is simply empty. No shading, no hatching.
- **Tidy view (slides only):** for a short list of cases the same picture can be drawn with a
  circle inside another, or two apart, when the dots allow it (A inside B; A and B apart; chain
  A in B in C). An option on the figure, off by default in activities.
- Nothing depends on color: groups are labeled on the circle, and each region has a text
  label for screen readers ("in cats and animals, not in pets: 2 dots").
- Works at phone width (320 px): regions are tap targets of at least 44 px.

## In decks

A fenced block, in the style of `argmap` and `flow`:

````
```groups
A: cats
B: animals
x: Dinah
dots: A&B 3, B 4, out 2
x in: A&B
say: All A are B | x is an A | so: x is a B
tidy
```
````

- `say:` prints the statements under the picture with a ✓ or ✗ worked out from the dots, so a
  slide cannot show a picture that disagrees with its caption.
- `@n` reveals on dots and on statements, as in other blocks.
- Add to `decks/README.md`, the fit check and the deck check.

## In activities

A new step, `task: groups`, with three modes.

```yaml
- task: groups
  mode: break            # read | break | judge
  title: Can you break it?
  groups: { A: wizards, B: people who own a hat, C: people in Oz }
  individual: the Scarecrow
  premises: ["All A are B", "x is a B"]
  conclusion: "x is an A"
  explain: ...           # shown after a correct answer
```

- **read:** a fixed picture and a list of statements; the student marks each true or false.
- **break:** the student taps a region to add a dot, taps a dot to remove it, and taps to place
  x. Each premise and the conclusion show a live "true / false in your picture" tag. Check
  passes when the premises are all true and the conclusion false (argument invalid), or when
  the student presses "It can't be broken" (argument valid). The author never writes the key:
  the verdict is computed.
- **judge:** a fixed picture with counts; the student picks guarantee / likely / unlikely.
  The key is authored.
- Feedback on a wrong check names the first thing that is off: "Your picture makes premise 2
  false", "In your picture the conclusion is still true", or, for a wrong "can't be broken",
  a nudge and then (after two wrong checks, as elsewhere) one dot of the counterexample.
- Scoring, tries and SCORM state follow the quiz step. State stored: dot counts, x's region,
  and the generator seed.

## Generated items

- A **form catalog**: each entry is a shape (premises and conclusion over A, B, C, x) with its
  computed verdict and, for inductive shapes, an authored verdict (strong / weak).
- A **term bank**: sets of groups with the real-world facts between them, enough to fill a
  shape so that its premises are plainly true or plainly false. For example cats / animals /
  pets, with "all cats are animals: true", "all animals are cats: false". Fictional sets from
  the unit's world are allowed, with their facts recorded in `course/worlds.yaml`.
- Three generated question kinds: **verdict** (guarantee, likely or neither), **break**
  (as above), and **swap** (pick the filling of the same shape with true premises and a false
  conclusion; distractors are fillings with a false premise or a true conclusion).
- A lesson asks for items by shape and count:
  `generate: { kind: verdict, shapes: [all-member, all-converse, most-member], count: 4 }`.
- Seeded per attempt, so a retry gives fresh items and a resumed attempt gives the same ones.
- Every generated item is checked in tests: the computed verdict matches the catalog, and a
  swap item has exactly one correct option.

## Play-test tool

`scripts/playtest.ts` learns the step: `show` prints the statements and the regions by name;
`answer` takes `{"dots":{"A&B":1,"B":1},"x":"B"}` or `{"cannotBreak":true}`; `selftest` answers
each item from `findCounterexample`.

## Build order

1. Model and checker, with tests.
2. Deck figure (`groups` block), README, checks.
3. Activity step: read and break.
4. Form catalog, term bank, generated items, judge mode.
5. Play-test support.

Each stage is usable on its own; the 4A deck needs stages 1–2, the activity needs 3–5.

## Not in scope

Shading; "some" placed on a line; more than three groups; more than one individual;
free dragging of circles; grading inductive strength by computation.

## To verify outside this environment

Touch behavior on a real phone; the step inside D2L under SCORM; screen-reader labels.
