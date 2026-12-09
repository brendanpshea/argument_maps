# Writing lessons

Each `.yaml` file in this folder is one lesson. It is bundled into the app at
build time; `npm test` checks every lesson and fails if something is wrong
(for example, an answer that refers to a claim that isn't marked).

## A minimal lesson

```yaml
id: my-lesson            # lowercase-with-dashes; used in the URL (#/lesson/my-lesson)
title: My lesson
description: One or two sentences for the lesson list.
claimMode: marked        # or: highlight

steps:
  - instructions: Map the argument.
    passage: |
      {{c1|We should adopt the policy}}, because {{c2|it saves money}}.
    answer:
      conclusion: c1
      relations:
        - { type: support, from: [c2], to: c1 }
```

## Marking claims

Wrap each claim in the passage as `{{id|text}}`. Ids start with a letter and
must be unique within the lesson. Single line breaks become spaces; a blank
line starts a new paragraph.

You can mark sentences that are *not* part of the argument (background,
repetition, asides). Leave them out of the answer; students who add them get a
note, not a penalty.

## Claim modes

- `marked`: claims are numbered and clickable. Students choose which ones
  belong in the argument.
- `highlight`: the passage looks like plain text. Students select the claims
  themselves. A highlight counts as a claim when most of it falls inside the
  marked text and it covers at least a third of it, so mark claims tightly.

## Answers

- `conclusion`: the main conclusion.
- `relations`: each one is `{ type, from, to }`.
  - `type`: `support`, `objection`, or `rebuttal` (a rebuttal is an objection
    aimed at an objection; the two words are interchangeable).
  - `from`: one premise, or several premises that work **together** (a
    linked argument). Premises that each give an independent reason
    (convergent) go in separate relations.
- `mistakes`: feedback for specific wrong links you expect. Students never
  see the model answer, so write these as hints (a question that points them
  back to the text), not as the correct answer. For example:
  ```yaml
  mistakes:
    - relation: { type: support, from: [c3], to: c1 }
      message: Does (3) bear on the conclusion directly, or on another premise?
  ```
  A mistake's message also replaces the generic hint for a near miss: a link
  with the right premises but the wrong target, or the right target but the
  wrong grouping (e.g. one premise alone where two should be linked).

## Accepting more than one map

Arguments are often open to more than one reasonable reading. Mark each
judgment call where it occurs, rather than writing out whole alternative maps:

```yaml
equivalent:
  - [c1, c5]        # c5 restates c1, so either can stand in for the other

steps:
  - answer:
      conclusion: c1
      relations:
        - { type: support, from: [c2, c3], to: c1, grouping: either }  # linked or convergent
        - { type: objection, from: [c6], to: [c1, c2] }                 # either target is fine
        - { type: support, from: [c7], to: c1, optional: true }         # fine to include or leave out
```

| Annotation | Accepts |
|---|---|
| `grouping: either` | The premises linked, all independent, or any mix. |
| `to: [a, b]` | A link to any one of the listed claims. |
| `optional: true` | The link with or without it. If present, it must be right; it earns no extra points. |
| `equivalent` (lesson level) | Any claim in a set in place of any other, everywhere: as conclusion, premise, or target. A student who adds both gets a "repeats a claim" note. |

The annotations combine freely, so two judgment calls are two annotations,
not four whole maps.

For genuinely different readings of the whole argument, `alternatives` lists
other complete answers. The student is graded against whichever fits their
map best, and the hints come from that answer.

```yaml
    alternatives:
      - conclusion: c1
        relations: [...]
```

`npm test` grades every map your annotations accept (each grouping, each
target, optional links in and out) and fails if any of them scores below
100%.

## Explanations

Set `kind: explanation` to map an explanation instead of an argument:

```yaml
kind: explanation
steps:
  - task: conclusion          # "Find what is being explained"
    ...
  - answer:
      explanandum: e          # same as `conclusion:`; either key works
      relations:
        - { type: explains, from: [x3], to: e }
        - { type: explains, from: [x1, x2], to: x3 }   # claims that only explain together
```

Everything else works as for arguments: chains, linked groups, the claim
bank, leeway annotations, conclusion and reword steps. Students see
"explains" links, and "Explanandum" (what is being explained) wherever an
argument lesson says "Main conclusion". Hints and feedback use explanation
wording. Explanation lessons can't use support/objection links or evaluate
steps, and argument lessons can't use `explains` links.

See `autumn-leaves.yaml` for an example.

## Scaffolded steps: conclusion → structure → reword

Each step has a `task`, so a lesson can teach one skill at a time:

```yaml
rewording: choose          # or free

steps:
  - task: conclusion       # pick the main conclusion
    title: Find the main conclusion
    instructions: Which claim is the author ultimately trying to get you to accept?
    passage: |
      ...the whole passage, with claims marked...
    conclusionHints:       # optional: override the automatic hint for a claim
      x1: Is the author arguing for that, or setting the scene?

  - title: Map the argument   # task: structure (the default); no new passage needed
    instructions: ...
    answer: ...

  - task: reword           # restate the claims on the finished map
    title: State the claims clearly
    instructions: ...
```

- **`conclusion`**: students click (or highlight) one claim. Its answer is
  the conclusion of the next structure step, and `equivalent` restatements
  count too. A wrong pick gets a hint based on what that claim actually
  does: a premise ("what is it a reason for?"), an intermediate conclusion
  ("keep going"), an objection, a rebuttal, or background. The chosen claim
  carries into the next step already starred as the conclusion.
- **`structure`**: the default, building the map as described above. Only
  structure steps have an `answer`.
- **`reword`**: the map is locked (no adding, removing, or relinking); students
  only change wording. It is graded against the previous structure step. With
  `rewording: choose`, each claim that has `wordingChoices` is scored. With
  `rewording: free`, students compare their wording with the model wording
  and confirm they have done so.

When a lesson has a reword step, the structure steps keep the passage wording
(no ✎ button) and don't score wording, so a wording slip never blocks a
correct map. A step's `passage` is optional: a step that adds no new text
just shows the passage so far.

## Evaluating the reasoning

An `evaluate` step comes after a structure step. The map is locked, and for
each support link you list, students answer two questions from the link's
label (or the outline view):

1. **Type:** does the arguer present the premises as guaranteeing the
   conclusion (*deductive*) or as making it likely (*inductive*)?
2. **Quality:** *valid* or *invalid* if deductive; *strong* or *weak* if
   inductive. Validity depends only on the link's premises. Inductive
   strength depends on all the evidence on the map, so an objection that
   stands unanswered can make an inductive link weak; key it that way.

```yaml
  - task: evaluate
    title: Evaluate the reasoning
    instructions: ...
    ask: full                  # or `type` to ask only deductive/inductive
    evaluations:
      - link: { from: [p1, p2], to: c }    # linked premises are evaluated together
        type: deductive
        quality: valid
      - link: { from: [p3], to: c }
        type: inductive
        quality: [strong, weak]            # borderline: accept either
      - link: { from: [p4, p5], to: c }
        type: deductive
        quality: invalid
        hint: Suppose both premises are true. Could the butler still be innocent?
```

- Each `link` must be a support link in the structure step's answer (by its
  exact premises and target). Objections aren't evaluated, and evaluated
  links can't use `grouping: either`, since validity depends on how premises
  are grouped.
- Leave out `quality` to grade only the type for that link.
- A wrong answer gets an automatic hint (about guarantee vs. likelihood for
  the type; "imagine the premises true, could the conclusion be false?" for
  validity; "how likely, and what else could explain it?" for strength) unless
  you give a `hint`.
- Each link scores a point for the type and a point for the quality. A wrong
  type earns neither.
- Links you don't list aren't asked about.
- Once a student evaluates a link, it shows their judgement without relying
  on colour: deductive links stay solid (filled arrowhead, square "∴" badge);
  inductive links turn dashed (open arrowhead, rounded "≈" badge). The label
  becomes the verdict ("✓ VALID", "✗ WEAK"…), and links judged invalid or
  weak turn grey with a circled ✗ on the line. Unevaluated links stay as
  they were ("SUPPORTS"), so the style never gives the answer away.

See `butler.yaml` for an example with one link of each kind.

## Quiz steps

A `quiz` step asks ordinary questions instead of building a map: "argument,
explanation, or neither?" warm-ups, comprehension checks between mapping steps,
or a whole activity with no map at all. A lesson made only of quiz steps is
valid.

```yaml
steps:
  - task: quiz
    title: Argument or not?
    instructions: Decide what each passage is doing.
    # `passage:` is allowed, as on any step (it adds to the lesson passage); usually omitted.
    questions:
      - prompt: Which sentence is the conclusion?
        passage: |            # optional text shown above the options (blank line = new paragraph)
          Schools should ban phones. Students who have them out learn less.
        options:
          - text: Schools should ban phones.
            correct: true
          - text: Students who have them out learn less.
            why: Is that what the speaker wants you to accept, or a reason for it?
        hint: Look for the sentence the speaker wants you to believe.
        explain: The other sentence is the reason offered for it.
        select: one           # `one` (default) or `all`
        shuffle: true         # default true; false keeps the authored order

      - prompt: Should phones be banned in class?   # a poll: no option is `correct`
        poll: true
        options:
          - { text: Yes, why: Keep your reason in mind; you'll map this argument below. }
          - { text: No }

      - classify:             # several questions that share the same options
          prompt: Argument, explanation, or neither?
          categories: [Argument, Explanation, Neither]
          items:
            - text: The road is wet because it rained overnight.
              answer: Explanation
              hint: Is the speaker trying to convince you the road is wet?
              explain: Nobody doubts the road is wet; the speaker says why.
```

| Field | Meaning |
|---|---|
| `options` | At least 2. Each has `text`, and optionally `correct: true` and `why`. |
| `why` | Shown when that option is picked and checked. |
| `hint` | Shown on a wrong answer when the picked option has no `why`. Without a `why` or a `hint`, students see "Not quite. Look again." |
| `explain` | Shown once the question is answered correctly. |
| `select: one` | Radio buttons; exactly one option is `correct`. |
| `select: all` | "Choose all that apply" checkboxes; at least one `correct`. Right only if exactly the correct set is picked. |
| `poll: true` | No option is `correct`. Any pick counts as an answer, and the picked option's `why` is shown. |
| `shuffle` | Options are shuffled, the same way for every student and every visit. `shuffle: false` keeps your order. |

A `classify` block is shorthand for one single-choice question per item. Each
item's text is shown as the passage of its question, the `categories` are the
options (never shuffled), and `answer` must be one of them. The questions from
one block are shown together under the block's prompt. `hint` and `explain` on
an item work as on any question.

How students use it:

- The map editor, outline, and claim bank are not shown. The passage appears
  only if the lesson's passage so far is not empty. A student's map carries
  through a quiz step unchanged to the next mapping step.
- **Check answers** is available once every question that is not yet right has
  an answer. Right questions are marked and lock; wrong ones show the picked
  option's `why`, else the `hint`, else the generic line. For `select: all`,
  each wrongly picked option's `why` is shown, and if a correct option is
  missing students are only told that something is missing. The feedback never
  names the correct option, so write `why` and `hint` as questions that point
  back at the text, as for `mistakes`.
- The step is passed, and the next step unlocks, when every question is right.
- A conclusion, reword, or evaluate step finds its neighbouring structure step
  by skipping over quiz steps.

Scoring: a quiz step earns credit only once passed. Then it earns the mean, over
its non-poll questions, of 0.8 to the power of that question's wrong checks
(1 if it has only polls). Each wrong Check on a question counts as one wrong
check for that question, until the question is first right. Like every step,
a quiz step is worth the same as any other in the lesson score.

`npm test` checks every lesson. For the options, give the wrong ones a `why`
only where the mistake is tempting; a short, plain `hint` on the question is
usually enough. In author mode, **Show model answer** marks the correct options.

See `u01-arguments-and-explanations.yaml` for an example.

## Parts: several passages in one lesson

A lesson can hold several separate passages, each with its own map, for example
a warm-up quiz, an argument, an explanation, and a transfer passage. The lesson
is still one activity: one list of steps, one score, one SCORM package. Instead
of top-level `steps`, give `parts`:

```yaml
id: my-activity
title: My activity
equivalent: [...]          # these stay at the top level, keyed by claim id
wordingChoices: {...}
modelWording: {...}

parts:
  - title: Warm-up         # optional; shown to students
    steps:
      - task: quiz
        ...
  - title: A four-day school week
    kind: argument         # per part; defaults as for a lesson
    claimMode: marked
    rewording: none
    bank: [...]            # per part; `step` counts from 1 within the part
    steps:
      - task: conclusion
        ...
      - answer: ...
```

- A lesson has either top-level `steps` (a one-part lesson, exactly as described
  above) or `parts`. With `parts`, the top-level `kind`, `claimMode`,
  `rewording`, `bank` and `steps` are errors: they belong on each part.
- `kind`, `claimMode`, `rewording` and `bank` apply to the part they are in.
  `wordingChoices` and `modelWording` stay at the top level, but a claim's
  wording choices only work if its part uses `rewording: choose`. Claim ids are
  unique across the whole lesson, and an answer, hint or mistake can only use
  claims from its own part. Claim numbers start again at (1) in each part.
- Within a part everything works as in a one-part lesson: the passage grows from
  the part's first step, the map starts empty at the part's first step and
  carries forward from step to step, and conclusion, reword and evaluate steps
  find their structure step within the part (skipping quiz steps). The check that
  every map accepted at one step is still accepted at the next runs inside each
  part. Nothing carries across a part boundary. Explanation rules apply per
  part: an explanation part has no evaluate steps and uses only `explains`
  links, and an argument part never does.
- Students see only the current part's passage. The step bar groups steps under
  their part's title, and the side panel says "Part 2 of 4" with the part's
  title. Going back to an earlier part shows that part's passage and map as the
  student left them.
- Step numbers (in the player, in error messages, and in `argmap lesson=<id>
  step=N` diagrams in decks) count steps across the whole lesson. Without
  `step`, a deck diagram shows the last map step of the lesson.
- Scoring is unchanged: every step is worth the same, whichever part it is in.

See `u01-arguments-and-explanations.yaml` for a lesson with four parts.

## Pictures

A lesson can show pictures: a cartoon beside a passage, a portrait beside a
quotation, a chart a question asks about. Put the file in `lessons/images/`
and refer to it by name:

```yaml
parts:
  - title: Why onions make you cry
    image: { src: onion.png, alt: A cut onion with a teardrop beside it }   # shown for the whole part
    steps:
      - task: conclusion
        image: { src: other.png, alt: "..." }     # a step's own picture replaces the part's for that step
      - task: quiz
        questions:
          - prompt: What does the chart show?
            image: { src: chart.png, alt: "...", size: large }   # shown above the options
            options: [...]
          - classify:
              prompt: ...
              categories: [...]
              items:
                - { text: ..., answer: ..., image: { src: x.png, alt: "..." } }
```

- `image` is allowed on a part, on a step (also in a one-part lesson with
  top-level `steps`), on a quiz question and on a `classify` item. In a one-part
  lesson you can also put it at the top level; it then means the same as a part
  picture. A step inherits its part's picture unless it has its own.
- `src` is a file name inside `lessons/images/`: no folders, no URLs, and a
  `png`, `jpg`, `jpeg`, `webp`, `svg` or `gif` file. `npm test` fails if the file
  is not there.
- `alt` is required. Describe what the picture shows for someone who cannot see
  it. Write `alt: ""` for a purely decorative picture, which screen readers then
  skip.
- `size: small` (the default) is a cut-out beside the text, at most about 160
  pixels across. `size: large` is a figure students must read: the full width of
  its column, at most about 360 pixels high.
- A part or step picture sits with the instructions (a small one beside them, a
  large one under them, above the passage; on a phone a small one sits below
  them). A question picture sits between the question and its options. Transparent
  PNGs about 400 pixels wide work well for cut-outs.
- Only the pictures a lesson names are bundled with it. The site contains every
  picture the lessons use, and a SCORM package contains just its own lesson's
  pictures, so pictures work inside an LMS.

## Multi-step lessons

Each step adds text to the passage, and its `answer` is the **whole** map
after that step (not just what changed). Claims from earlier steps can be
used in later answers. A student unlocks the next step only by getting the
current one fully right, and their map carries forward.

So every reading you accept in one step must still be accepted in the next.
Copy the annotated relation (e.g. with `grouping: either`) into each later
step's answer, along with any `alternatives`. `npm test` checks this: it takes
every map accepted at step N, adds the new material from step N+1, and fails
if step N+1 would mark it wrong.

## Students never see the answer

There is no "show answer" button. Feedback names only claims the student
already has on their map, and points at where to look again rather than
saying what the right link is. The test suite checks this for every lesson.

The answer keys are still bundled into the page, so a determined student
could dig them out of the browser's developer tools. That's fine for
practice; for high-stakes assessment you would need a server.

## Rewording claims

`rewording` controls how students may restate claims on their map:

| Setting | What students do | Scored? |
|---|---|---|
| `free` (default) | Type their own wording | No: shown next to your `modelWording` after checking |
| `choose` | Pick from wordings you write in `wordingChoices` | Yes, 1 point per claim in the answer |
| `none` | Keep the passage wording | n/a |

Whatever students type or pick, grading of the map itself always uses the
passage text the claim came from, never the wording.

### `free`: model wording

`modelWording` gives your preferred statement of a claim. Students see it
next to their own wording when they check their work, and it is used in the
model-answer map.

```yaml
modelWording:
  c1: The city should adopt the congestion-pricing policy.
```

### `choose`: wording choices

For each claim, give the best wording and two or three that are plausible
but flawed. Good flaws: leaves a pronoun unresolved, too strong, too weak,
too broad, changes the subject, drops the key point. `why` is shown when a
student picks that option. Choices are shuffled; students also see the
passage wording ("As written"), which earns no wording point.

```yaml
rewording: choose
wordingChoices:
  c1:
    best: Colleges should require their athletes to take drug tests.
    others:
      - text: Colleges should drug-test all of their students.
        why: Too broad. The author is talking only about athletes.
```

Claims without `wordingChoices` can't be reworded and aren't scored on
wording. The `best` wording is used in the model-answer map.

## Claim bank: unstated premises

`bank` lists claims that are not in the passage. Include the unstated
premises the argument needs, plus a few decoys it doesn't. Students add them
from a "Claim bank" panel (shown in random order) and use them like any other
claim. Use bank ids in answers exactly like passage claim ids.

```yaml
bank:
  - id: b1
    text: Colleges should prevent athletes from gaining unfair advantages.
  - id: b2            # decoy
    text: Most college athletes use performance-enhancing drugs.
  - id: b3
    text: A claim that is only offered from step 2 onward.
    step: 2
```

If a student leaves out a needed bank claim, feedback says how many unstated
claims are missing without naming them. Decoys on the map get a no-points
note, or your `mistakes` message if you wrote one. On the map, bank claims are
tagged "unstated" and have a dashed border.

### Generalizations and other inductive arguments

Put the assumption a critic would attack into the bank as an unstated premise,
linked with the evidence: for a generalization, that the sample is
representative; for an analogy, that the cases are alike in the ways that
matter; for an appeal to authority, that the source is a reliable expert.
Objections then attack that premise, and the map shows where the real
disagreement is. Because inductive strength depends on all the evidence, an
inductive link whose premise is challenged by an unanswered objection is
**weak**; once the objection is rebutted, it can be strong again. See
`survey.yaml`.

### Challenged and answered claims

Students' maps mark each claim that has objections, worked out from the map's
structure alone: **? challenged** while an objection to it stands unanswered,
and **✓ answered** once every objection to it has been rebutted. These marks
are never graded and never judge whether a premise is true; they follow from
the links the student drew.

## Building an answer key by drawing it

Open a lesson with `?author` at the end of the URL (e.g.
`#/lesson/my-lesson?author`), build the map, and choose **Save, load, and
reset → Copy answer YAML**. Paste the result into the step. Author mode also
shows a **Show model answer** button and lets you jump to any step.
