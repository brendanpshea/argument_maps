# Writing lessons

Each `.yaml` file in this folder is one lesson. It is bundled into the app at
build time; `npm test` checks every lesson and fails if something is wrong
(for example, an answer that refers to a claim that isn't marked).

## A minimal lesson

```yaml
id: my-lesson            # lowercase-with-dashes; used in the URL (#/lesson/my-lesson)
title: My lesson
description: One or two sentences for the lesson list.
claimMode: marked        # or: highlight, tap

steps:
  - instructions: Map the argument.
    passage: |
      {{c1|We should adopt the policy}}, because {{c2|it saves money}}.
    answer:
      conclusion: c1
      relations:
        - { type: support, from: [c2], to: c1 }
```

In a step's `instructions` (written with `>-`), a blank line starts a new
paragraph.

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
- `tap`: the passage looks like plain prose, split into tappable sentences
  and clauses. Students tap (or click, or press Enter on) a sentence to put it
  on the map. See below.

### `tap`: tap a sentence

Every marked claim `{{id|text}}` is one tappable piece, and the unmarked text
between claims is split into sentences, each also a tappable piece. All pieces
look alike (a faint dotted underline; a ✓ and a yellow background once on the
map), so nothing shows which ones are claims in the argument. Tapping an
unmarked sentence puts it on the map like any claim; on **Check** it gets the
same no-points note as a background claim ("… isn't part of the argument. Does
it give a reason for anything, or is it background?"), and in a conclusion
step the "is it just setting the scene?" hint. No penalty either way.

- Unmarked text shorter than three words ("because", ", so", "Yes.") stays
  plain text, so connectives between claims aren't targets. To make a short
  sentence tappable, mark it as a claim (it need not be in any answer).
- A claim is exactly what you mark, so mark whole sentences or clauses, and
  leave connectives ("because", "so") outside the markup.
- Claims are not numbered in tap mode, so in hints, mistakes and coach text
  name a claim by its words (**the forecast says rain**), not "(2)".
- On touch screens each sentence's tap area is at least 44px high, and the
  lines are spaced to match.
- Works in conclusion, structure and explanation parts, on the canvas and in
  outline mode.

**Which mode?** Use `tap` on phones and in early units, where the skill is
deciding *which* sentences are reasons. Use `highlight` when deciding where a
claim starts and stops is itself the skill (trimming "I think that…",
splitting a sentence into two claims). Use `marked` when you want to talk
about claims by number.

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

**Completion text.** A `structure`, `conclusion` or `evaluate` step can carry
`explain:`, shown under "Your map is correct." / "Yes, that's the main
conclusion." / "All your evaluations are right." once the step is fully right
(as on venn and count steps; the play-test tool prints it too). Use it for the
takeaway of the argument just mapped or judged ("What this shows: ..."), so it
does not have to open the next step's instructions.

When a lesson has a reword step, the structure steps keep the passage wording
(no ✎ button) and don't score wording, so a wording slip never blocks a
correct map. A step's `passage` is optional: a step that adds no new text
just shows the passage so far.

## Coached steps: a guided first map

A `conclusion` or `structure` step can carry a `coach:` script: small
instructions shown one at a time in a box under the instructions (on a phone,
fixed at the bottom of the screen, so it stays in view while the student works
on the map). Each instruction ticks itself off when the student has done it.

```yaml
- title: Build your first map
  instructions: Follow the steps in the box. Each one ticks itself off when you have done it.
  passage: |
    {{c2|The forecast says rain}}, so {{c1|take an umbrella}}.
  coach:
    - say: "Every map starts with the conclusion: **take an umbrella**. Put it on the map."
      until: { claim: c1 }                       # the claim is on the map
    - say: Mark it as the main conclusion.
      until: { conclusion: c1 }                  # also `explanandum: c1`
    - say: Now add the reason, **the forecast says rain**.
      until: { claim: c2 }
    - say: Connect them. The arrow means "is a reason for".
      until: { relation: { type: support, from: [c2], to: c1 } }   # also objection / rebuttal / explains
    - say: That is a complete map. Check it.
      until: checked                             # the step has been checked and is fully right
  answer:
    conclusion: c1
    relations:
      - { type: support, from: [c2], to: c1 }
```

| Field | Meaning |
|---|---|
| `say` | The instruction. `**bold**` works. Write *what* to do, not which control to use (see below). |
| `until` | `{ claim: id }`, `{ conclusion: id }` (or `explanandum:`), `{ relation: { type, from: [...], to } }`, or `checked`. A list means all of them: `until: [{ claim: c2 }, { claim: c3 }]`. |
| `how` | Optional. Replaces the automatic **How:** line, or `how: false` hides it. |

What students see: "Step 2 of 5", a row of numbered circles that turn into ✓,
the current instruction, and under it a **How:** line naming the real controls.
When an instruction is done, "✓ Step 2 done!" shows for a moment and the next
one appears. The coach always shows the *first* instruction not yet met: one
that is already true when its turn comes is skipped, and if the student undoes
something (removes a claim, unstars it, deletes a link) the coach goes back to
it. The claim or box the instruction is about is outlined with a pulsing dashed
border (in marked and tap mode, and on the map; not in highlight mode, where
finding the claim is the exercise). Screen readers hear each new instruction
(a polite live region). Students can **Hide** the box.

**The How: line.** The same map can be built on the canvas (mouse or touch) or
in outline mode, so the player writes the **How:** line itself, for the view
the student is in. That lets `say` stay neutral. The automatic lines are:

| Condition | Canvas | Outline mode |
|---|---|---|
| claim (passage) | Tap or click it in the passage. *(highlight mode: Select its words in the passage, then press “Add claim”.)* | same |
| claim (claim bank) | Press “Add” beside it in the Claim bank. | same |
| conclusion | Press the ★ on the box of (1). | Choose “Main conclusion” under (1) in the outline. |
| relation | Set “New links” (above the map) to Support. Then drag from a dot on the edge of the box of (2) to the box of (1). *(Linked premises: then drag from the other premise onto the arrow's label, or tap the label and choose “Link with another premise…”.)* | In the outline, under “Add a link”, tick (2), choose “supports”, choose (1) as the target, then press “Add link”. |
| checked | Press “Check my map”, then read what it says. *(Conclusion steps: Press “Check”.)* | same |

If a claim the instruction needs is not on the map yet, the line says to add it
first. In a conclusion step, `claim`/`conclusion` say how to pick the claim in
the passage (highlight mode: press “This is the main conclusion”). Claims are
named "(1)" in marked mode and by their words in tap and highlight mode. If you
write your own `how`, use these control names exactly: **Check my map**,
**Check**, the **★** on a claim's box, **New links: Support / Objection**, a
dot on the edge of a box, the arrow's label, **Link with another premise…**,
**Outline mode**, **Add a link**, **Add link**, **Main conclusion**
(explanation parts: **Explanandum**), **Claim bank**, **Add**, **Add claim**.
Prefer neutral `say` wording ("Mark it as the main conclusion", "Connect
them") and let the How: line give the clicks and taps.

Rules (`npm test` and the lesson compiler check them):

- Only on `conclusion` and `structure` steps. `checked` only as the last
  instruction. A conclusion step's map holds only the chosen claim, so it can
  use `claim`/`conclusion` (of the right answer) and `checked`, not `relation`.
- Every condition must be met by **every** map the step accepts: a `claim`
  must be one every correct map has; a `conclusion` must be the answer's; a
  `relation` must be a required link of the answer with exactly those
  premises, a single target and a fixed grouping (not `grouping: either` with
  several premises, not `optional`, not a `to: [a, b]` choice). This holds for
  `alternatives` too. Otherwise a student with a correct map could be stuck on
  an instruction they can't meet. Unknown claim ids are errors too.
- Coached steps are graded like any other step once checked, and the coach
  never blocks anything: **Check** and the map work as usual.

Authoring advice: one action per instruction; four to seven instructions; say
what the action *means* ("the arrow means 'is a reason for'"); put the
conclusion first; end with `checked`. Later instructions can hand over
("There is a second reason. Find it and give it its own arrow.") with a
shorter `how`. Use a coached step once or twice early in a course, then drop
the coach. See `sample-coached.yaml`.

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
- Once a student evaluates a link, it shows their judgment without relying
  on color: deductive links stay solid (filled arrowhead, square "∴" badge);
  inductive links turn dashed (open arrowhead, rounded "≈" badge). The label
  becomes the verdict ("✓ VALID", "✗ WEAK"…), and links judged invalid or
  weak turn gray with a circled ✗ on the line. Unevaluated links stay as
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

**"Which of the following are true about X?"** is a `select: all` question:
list true and false statements and mark the true ones `correct: true`.
Students see "Choose all that apply." under the prompt and a checkbox for each
statement (44px-high rows on touch screens). Give each tempting false
statement a `why`.

A `classify` block is shorthand for one single-choice question per item. Each
item's text is shown as the passage of its question, the `categories` are the
options (never shuffled), and `answer` must be one of them. The questions from
one block are shown together under the block's prompt. `hint` and `explain` on
an item work as on any question.

### Matching questions

A `match` block is for vocabulary. The student sees each meaning once, with a
drop-down beside it, and picks the term:

```yaml
      - match:
          prompt: Key words from lecture 1A
          pairs:
            - { term: Premise, meaning: A claim offered as a reason for another claim. }
            - { term: Conclusion, meaning: The claim the reasons are offered for. }
            - term: Explanandum
              meaning: The fact that an explanation explains.
              hint: Is it doing the explaining, or being explained?   # optional, per pair
              explain: ...                                             # optional, per pair, shown once right
          extra:                       # optional distractor terms
            - Indicator word
          hint: Go back to the key-terms slide.   # optional; for a wrong pair without its own hint
          explain: ...                 # optional; shown under the block once every pair is right
```

A **term is a word or a short phrase** (at most 28 characters), because it has
to fit a drop-down on a phone: "Linked premises", not "Premises that work
together". If the lecture's name for something is a whole clause, it is not a
good matching item; ask about it with a "which are true" question instead.
`extra` holds terms that fit none of the meanings.

What students see: the prompt, "Choose the term for each meaning. Each term is
used at most once" (plus "and some are not used at all" when there are `extra`
terms), then one row per meaning with a drop-down (a native select, which works
with touch, keyboard and screen readers) listing the block's terms in
alphabetical order. Nothing is printed twice. The meanings appear in a fixed
shuffled order. Choosing a term that another row has moves it to this row.
**Check answers** marks each pair right (✓, locked; its term can't be taken
by another row) or wrong (✗ with the pair's `hint`, else the block's `hint`,
else "Not quite. Look again."). The right term of a wrong pair is never
shown, so don't put it in a hint.

- The rows are shuffled once, the same way for every student and visit; every
  row offers the same alphabetical list of terms (pairs' terms plus `extra`).
- 2 to 8 pairs, at most 12 terms including extras; terms and meanings must
  be distinct.
- Scoring: each pair counts as one question of the step (the usual per-question
  rule for wrong checks on that pair, until it is right). A block of four
  pairs weighs as much as four ordinary questions.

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
- A conclusion, reword, or evaluate step finds its neighboring structure step
  by skipping over quiz steps.

Scoring: a quiz step earns credit only once passed. Then it earns the mean, over
its non-poll questions, of each question's credit (1 if it has only polls). Each
wrong Check on a question counts as one wrong check for that question, until
the question is first right; what a wrong check costs depends on the lesson's
`grading` (see [Grading](#grading)). Like every step, a quiz step is worth the
same as any other in the lesson score.

`npm test` checks every lesson. For the options, give the wrong ones a `why`
only where the mistake is tempting; a short, plain `hint` on the question is
usually enough. In author mode, **Show model answer** marks the correct options.

See `u01-arguments-and-explanations.yaml` for an example.

## Venn and count steps

Two steps for arguments about groups ("All wizards are hat-owners", "Most gale
mornings are mornings the ferry stays in port"). Like a quiz step they have no
map, and a lesson made only of them is valid. **The answers are computed**:
authors never write the shading, the place of the mark, the verdict or the
count (see `src/groups/`, the same checker the slides' `venn` and `groups`
pictures use). Compile errors say what is wrong with the argument.

### `task: venn`: draw the premises, then look

```yaml
- task: venn
  mode: draw                 # draw (the default) or read
  title: Draw the premises, then look
  instructions: Draw the premises, then look: is the conclusion already in your picture?
  groups:
    A: wizards | wizard      # plural | singular, as in a deck's `venn` block
    B: people who own a hat | person who owns a hat
  individual: the Scarecrow  # optional: the one mark on the picture ("x")
  premises: ["All A are B", "x is a B"]
  conclusion: "x is an A"
  explain: The premises do not say whether he is a wizard, so the mark sits on the line ...   # shown once right
  hints:                     # optional: replace the automatic messages
    p1: Think about which part of the wizards circle has no hat-owners in it.
    p2: Does the premise say which side of the wizards line he is on?
    verdict: Is the mark completely inside the wizards circle?
```

- Two or three groups (`A`, `B`, `C`, each used). Statements: `All A are B`,
  `No A are B`, `x is an A`, `x is not an A` (a / an, any case for the words).
  "Some" and "most" belong in a count step. Compile errors: statements that
  cannot be drawn, a group or individual that is declared and not used (or
  used and not declared), premises that contradict each other or leave a whole
  circle empty, and a mark that cannot sit in one region or on one line (for
  example `x is an A` in a three-circle picture with nothing else to narrow it).
- **draw**: the student taps parts of the picture to shade them (hatching, with
  the word "empty"; never colour alone), places the mark for the individual
  inside a part or on a line between two parts (the mark tool shows round
  handles on the lines, 44 px to tap), and answers "Is the conclusion already
  in your picture?" (Yes: valid / No: invalid). The same controls are real
  buttons in a list ("Use a list of buttons instead of tapping the picture"),
  for keyboards and screen readers; every part and line has a name such as
  "wizards only", "both wizards and people who own a hat", "the wizards line
  inside people who own a hat". Works at 320 px.
- **read**: the finished diagram is shown, and only the verdict is asked.
- **Feedback** names the first thing that is off, in premise order, with the
  group names: a part that should be shaded ("Premise 1 says all wizards are
  people who own a hat. So the part of the wizards circle outside the people
  who own a hat circle is empty. Shade it."), a part shaded that the premises
  say nothing about, then the mark ("... but not whether the Scarecrow is a
  wizard. The premises don't put the Scarecrow on one side of the wizards line,
  so the mark goes on the line."), then the verdict ("Your picture is right.
  Now look again: is the Scarecrow shown inside the wizards circle, or only on
  its line?"). After 2 wrong checks (`ESCAPE.hintAfter`) of a part, the
  feedback also shows one correct piece on the picture (a dotted part to
  shade or clear, or a ring where the mark goes) and the verdict hint says
  what makes the conclusion count as shown. `hints: p1, p2, ...` replace the
  message for that premise (the mark's message uses the first premise about the
  individual); `hints: verdict` replaces the verdict message.
- **Parts and credit.** Draw mode has two parts: the diagram (2 points) and the
  verdict (1 point); read mode has the verdict (1 point). A part locks when
  right, and each part counts its own wrong checks; the verdict is judged once
  the diagram is right. The step is passed when every part is right. Under
  `generous` grading a passed step earns full credit, as a passed map step does
  (it is a drawing you can revise, not a one-shot question); under `strict` it
  earns the weighted mean of its parts' credit (0.8 ^ wrong checks each).

### `task: count`: read the count, then judge

```yaml
- task: count
  title: How likely?
  instructions: Read the count, then judge the argument.
  groups: { A: gale mornings | gale morning, B: mornings the ferry stays in port | morning the ferry stays in port }
  individual: Friday         # required: the NEW case (it is not one of the dots, and is not drawn)
  dots: { "A&B": 17, A: 3, B: 2, out: 4 }     # dots per region; `out` is outside every circle
  premises: ["Most A are B", "x is an A"]
  conclusion: "x is probably a B"
  ask: [count, strength, weaken]    # any of these, in this order
  strength: strong           # the key when `strength` is asked (the one authored answer)
  weaken:                    # when `weaken` is asked: a single-choice quiz question
    prompt: Which new fact would weaken this argument most?    # optional
    options:
      - { text: The ferry company has a new captain., why: ... }
      - { text: Friday's gale is forecast to be much milder., correct: true }
  hints: { count: ..., strength: ..., weaken: ... }   # optional; replace the automatic messages
  explain: ...               # shown once every part is right
```

- The picture is the deck's count picture. The premises that are not about the
  individual must be true of the dots (checked), every group needs a dot, at
  most 100 dots. One premise places the individual in a group ("x is an A"), the
  conclusion is a "probably" claim about another.
- **count**: "Of the 20 dots in the gale mornings circle, how many are also in
  the mornings the ferry stays in port circle?" (a number; for "probably not",
  "how many are NOT in"). The key is computed (`likelihood`). A wrong count says
  which circle to count in, that the diamond is not counted, and recognises the
  usual slips (every dot in the circle, every dot in the picture, all of the
  other circle). After 2 wrong checks it says which dots to count.
- **strength**: strong or weak, the author's key. The automatic hint reads "17
  of 20 is most of them: would it be surprising if Friday were one of the other
  3?" (or, for weak, "Only 4 of the 20 dots in the circle Charles is in are
  goalkeepers. ..."). Computing strength is not attempted, so keep the key
  consistent with the dots.
- **weaken**: graded like a single-choice quiz question (options shuffled once
  from a fixed seed; `why` shown when picked wrongly).
- Each asked part is worth 1 point, locks when right and counts its own wrong
  checks.

Scoring of both steps is described under [Grading](#grading). Neither
step has the "stronger hint / show me the map" escape. See `sample-venn.yaml`.
To try one in the play-test tool (see [Play-testing in text](#play-testing-in-text)):
`show` names every part and line, and `answer` takes
`{"shade":[<part ids>],"x":<place id>,"verdict":"valid"|"invalid"}` (venn: `x` is a
part, or two parts joined by `|` for the line between them; leave it out when
there is no individual) or `{"count":<number>,"strength":"strong"|"weak","weaken":<option number>}` (count).

### `task: counterexample`: choose terms for the form

```yaml
- task: counterexample
  title: Pull out the form, then find a counterexample
  instructions: First pick the pattern. Then choose a term for each letter so both premises are plainly true and the conclusion plainly false.
  speaker: Dana                      # optional: "Dana says:"
  premises: ["All companies that made it big started small.", "Zed's company started small."]
  conclusion: So Zed's company made it big.
  form: affirm-the-consequent        # a catalog id (src/groups/catalog.ts) or { premises: [...], conclusion: ... } in the model grammar
  find_form: true                    # optional first part (1 point): pick the form from 3-4 options
  terms:                             # the original argument's terms (plural | singular); required
    A: companies that made it big | company that made it big
    B: companies that started small | company that started small
    x: Zed's company
  choices:                           # term-bank ids offered per letter; or `choices: auto` with `seed: 7`
    A: [whales, dogs, cows, penguins]
    B: [mammals, animals, birds, fish]
    x: [bessie, rex, pete, goldie]
  hints: { form: ..., counterexample: ..., show: ... }   # optional; replace the automatic messages
  explain: ...
```

- The argument in words and its form (the letters, as chips that always print the letter) are shown, with a pick list for
  each letter and the filled-in sentences live. **Check** decides each premise and the conclusion from the fact table: right
  only if every premise is true and the conclusion false. The feedback names the first problem ("Your second premise is false:
  .... A counterexample needs every premise true." / "Your premises are true, but so is your conclusion. ..."). After two wrong
  checks it names one term of a working answer. Terms for A, B and C must differ.
- Second part (1 point, invalid forms only): "What does your counterexample show?" with fixed options (the form is invalid [right],
  the original conclusion is false, the original premises are false). Valid forms have no second part: Check of terms is only
  exploring (it costs nothing) and the button **No terms will work: this form is valid** is the answer (wrong, with a hint, for an
  invalid form).
- Finding the form (`find_form`) is taught as: keep the logical words (all, no, not, is, so) and put a letter in place of each piece of
  content. Instructions and hints should say it that way, not as "rewrite with all and no".
- Scoring: counterexample 2 points, "what does it show" 1, `find_form` 1 (first). Each part locks when right and counts its own
  wrong checks (used by `strict` grading; `generous` gives a passed step full credit, as for a map step).
- **Generated steps**: `generate: { forms: [all-chain, converse, ...], seed: 11 }` replaces `form`, `premises`, `conclusion`,
  `terms` and `choices`: the original argument is drawn from the bank with *different* terms (its premises need not be true), the
  offered terms are generated, and the seed goes into the lesson key and the saved data. `choices: auto` with `seed:` makes the
  offered terms (4 per letter, with at least one working assignment) for an authored argument.
- Compile checks: the form parses; validity is computed by `checkValidity`; an invalid form needs at least one offered
  counterexample; offered terms must be in the bank; the original needs `terms:`.
- Pattern: **counterexample, then diagram.** Put a `task: venn` step with the same groups right after, so the student checks the
  same argument two ways. `task: venn` takes an optional `show_form: true` that prints the form line, with lettered chips for the
  groups, above the diagram. See `sample-counterexample.yaml`.
- Pattern: **same form?** Use an ordinary `task: quiz` question ("Which of these arguments has the same form as ...?") for this.

### `task: counterexample` with statement forms (if, only if, or, not)

When `form` is one of the statement patterns below (or `{ premises, conclusion }` written with the letters P, Q, R, S), the step is about
whole statements instead of groups. The student's job is the same: (optionally) pick the form, then choose one statement for each
letter so that every premise is plainly true and the conclusion plainly false, or press **No content will work: this form is valid**.

| id | form | name (standard name, shown only if a lesson asks) | valid |
|---|---|---|---|
| `affirm-if` | If P then Q. P. So Q. | Affirming the if-part (modus ponens) | yes |
| `deny-then` | If P then Q. Not Q. So not P. | Denying the then-part (modus tollens) | yes |
| `affirm-then` | If P then Q. Q. So P. | Affirming the then-part (affirming the consequent) | no |
| `deny-if` | If P then Q. Not P. So not Q. | Denying the if-part (denying the antecedent) | no |
| `elimination` | P or Q. Not P. So Q. | Elimination (disjunctive syllogism) | yes |
| `affirm-or` | P or Q. P. So not Q. | Affirming one option | no |
| `chain` | If P then Q. If Q then R. So if P then R. | Chain (hypothetical syllogism) | yes |

```yaml
- task: counterexample
  instructions: ...              # say in one sentence what "plainly true" means; steps must not depend on the lecture
  premises: ["If it rained overnight, the playground is wet.", "The playground is wet."]
  conclusion: So it rained overnight.
  form: affirm-then              # a catalog id (src/statements/catalog.ts) or { premises: ["If P then Q", "Q"], conclusion: "P" }
  find_form: true                # optional first part (1 point)
  terms:                         # the original's statements: "statement | its denial"
    P: it rained overnight | it did not rain overnight
    Q: the playground is wet | the playground is not wet
  choices:                       # the statements offered per letter, each saying whether it is TRUE in the real world
    P:
      - { text: "Bessie the cow is a whale", not: "Bessie the cow is not a whale", true: false }
      - { text: "Bessie the cow is a mammal", not: "Bessie the cow is not a mammal", true: true }
    Q:
      - { text: "Bessie the cow is an animal", not: "Bessie the cow is not an animal", true: true }
      - { text: "Bessie the cow is a mammal", not: "Bessie the cow is not a mammal", true: true }
  links: [[p1, q2], [p1, q1]]    # which if-thens are plainly true: [if-part id, then-part id]. Ids are p1, p2... by place (or an `id:`)
  hints: { form: ..., counterexample: ..., show: ... }   # optional
  explain: ...
```

- A letter, a "not" letter and an "or" are decided by `true:` (inclusive "or"). An if-then is plainly **false** when its if-part is
  true and its then-part false, plainly **true** only if it is in `links` (or is the contrapositive of a link), and otherwise "not
  plainly true". `not:` (the denial) is required for a letter the form puts "not" on. A link may be written with "not " in front of
  an id (`[p1, "not q2"]`).
- `choices: auto` with `seed: 5` draws the statements from the term bank ("Bessie the cow is a mammal"), with true/false and links from
  its exceptionless facts; `generate: { forms: [affirm-if, ...], seed: 3 }` draws the whole step.
- Compile checks: an invalid form needs a working offered combination; a valid form must have none; link ids must exist and join two
  different letters.
- Feedback names the first problem and restates the rule for that statement ("'If P then Q' is false only when its if-part is true
  and its then-part is false", "not plainly true: an if-then is plainly true only when its if-part really leads to its then-part").
  After two wrong checks it names one statement of a working answer. Scoring and locking are as for group forms.
  A wrong form pick is explained by comparing it with the right form (`wrongFormMessage`): "not" on the wrong part ("This argument's
  second premise says the if-part is false ('...'). The form you picked says the then-part is false."), premise and conclusion swapped,
  the wrong connective, or the if-part and then-part the wrong way round; the generic "look at the pattern" line is only the fallback.
  The generated wrong options never have a conclusion that directly denies one of their premises, nor repeat one another up to swapping
  the two sides of an "or".

### `task: cases`: the table of cases

```yaml
- task: cases
  mode: fill                       # fill (default) or read
  instructions: ...                # one plain sentence on "rules out" and "counterexample" (the step must stand alone)
  terms:                           # statement | denial (the denial is how a case says the statement is false)
    P: you pass the theory test | you do not pass
    Q: you can book the road test | you cannot book
  premises: ['If P then Q "If you pass the theory test, you can book the road test"', "Q"]   # optional quoted ordinary wording
  conclusion: 'P "So you passed"'
  hints: { cells: ..., verdict: ..., row: ... }     # optional; replace the automatic messages
  explain: ...
```

Statement grammar as in decks: `P`, `Not P`, `If P then Q`, `P only if Q`, `P or Q` (inclusive), "not" allowed on any letter. Two
letters give four cases, three give eight (a warning above 16 taps in fill mode; four letters is an error). The cases are listed in
fixed order: 1 both true; 2 only the first; 3 only the second; 4 neither. Everything is computed from the statements.

- **fill**: each row is a large button (case in words, with its state in words). For each premise in turn the student taps the cases it
  rules out and presses Check; then answers "is the conclusion true in every case still possible?" (valid or invalid); if invalid,
  taps a counterexample case. Parts: one per premise, the verdict, the counterexample (invalid only), 1 point each.
- **read**: the finished table is shown. Parts: "which cases does premise 1 rule out?" (checkboxes), valid or invalid, the counterexample
  case (invalid only).
- **Cases already struck out are "don't care".** For premise 2 and later, a case that an earlier premise already ruled out is accepted
  tapped or not (the on-screen instruction says "cases an earlier premise already struck out can be left alone"). Only the other cases
  are graded.
- A wrong check names ONE case (the first that is off), gives its words, asks the teaching question and gives the one-line rule for the
  premise's kind, without the answer. Wrongly tapped: `Look at case 3 (there is no leak, and our bills go up). Is "If there is a leak,
  our bills go up" false in that case? An "if" is false only when its if-part is true and its then-part is false.` Missed: `Look at case
  2 (...). Is "<premise>" true there? <rule>`. The premise is quoted in its ordinary wording when the step gives it (`"..."` after the
  statement), otherwise as letters. After two wrong checks a hint says what the answer is for that case. Wrong verdicts restate what
  valid and invalid mean and ask "is there one?" (a case still possible where the conclusion is false); a wrong counterexample says why
  that case is not one.
- Under `generous` grading a passed cases step earns full credit, as venn, count, counterexample and world steps do.

Play-test answers: statement counterexample `{"form":<n>,"terms":{"P":"<statement from the list>",...},"show":<n>}` (or
`{"declare":true}`); cases `{"rules_out":{"1":[<case numbers>],"2":[...]},"verdict":"valid"|"invalid","case":<case number>}` (one call
checks the parts in order and stops at the first wrong one; if the argument is valid, a `"case"` sent with a verdict is ignored, with a note,
and the verdict is graded). See `sample-cases.yaml`.

### `task: table`: fill in a truth table column

```yaml
- task: table
  instructions: ...
  terms:                           # optional key; give every letter or none ("statement | denial")
    P: you pass the test | you do not pass the test
    Q: I buy you dinner | I do not buy you dinner
  given: [P AND Q]                 # optional: columns shown already filled in
  columns: [IF P THEN Q]           # the columns the student fills in, one at a time
  hints: { cells: ... }            # optional; replaces the automatic wrong-row message
  explain: ...
```

Formulas use capitalized operators: `P`, `NOT P`, `P AND Q`, `P OR Q`, `IF P THEN Q`, with parentheses (`NOT (P AND Q)`); AND and OR are
not mixed without parentheses. At most two letters (four rows, in the fixed order TT, TF, FT, FF). The student taps a cell to make it
T, taps again for F, then presses Check; a column that is right locks. Parts: one per column, 1 point each.

A wrong column gets a message about ONE row (the first wrong): `Row 2: P is T and Q is F. There, the antecedent, P, is T and the
consequent, Q, is F. Is IF P THEN Q true there? An IF…THEN is false only when its antecedent is true and its consequent false. In
every other row it is true.` After two wrong checks it adds `Hint: it is F there.` The rule sentence is chosen from the formula's top
operator (NOT, AND, OR, IF…THEN, or a plain letter).

Play-test answer: `{"columns":{"1":["T","F","T","T"]}}`, columns numbered from 1 (only the ones the student fills in), one value per row.

### `task: tree`: grow a truth tree

```yaml
- task: tree
  mode: guided                     # guided (default): the app chooses the line; own: the student does
  rules: basic                     # basic: only the four 5A rules on the rule card (NOT NOT, AND, OR, IF…THEN); all (default)
  ask: counterexample              # verdict | counterexample | none; default counterexample for an argument, verdict for lines
  done: 0                          # rule applications already made when the step opens (engine order)
  instructions: ...
  terms:                           # optional key (all letters or none); the denial words appear in the counterexample part
    P: the Duchess is cooking | the Duchess is not cooking
    Q: there is pepper in the air | there is no pepper in the air
  premises:                        # an argument ... (optional quoted wording after a formula)
    - 'IF P THEN Q "If the Duchess is cooking, there is pepper in the air"'
    - 'P "The Duchess is cooking"'
  conclusion: 'Q "So there is pepper in the air"'
  # ... or a bare list of starting lines instead of premises + conclusion:
  # lines: ['P OR Q', 'NOT P']
  hints: { result: ..., close: ..., verdict: ..., counterexample: ... }   # optional; replace the automatic messages
  explain: ...
```

The tree starts from the premises and `NOT (conclusion)` (or from `lines`). `rules: basic` is checked: the tree may need only NOT NOT, AND,
OR and IF…THEN (a conclusion such as `R OR S` needs `NOT (… OR …)`, so use `rules: all`). Trees over 30 lines are an error.

The student's cycle (nothing typed, nothing dragged; every action is a button, the tree is a nested list, messages are announced):
1. **Choose a line.** `guided`: the app chooses (stack rules before branch rules, then the lowest line) and says why ("I chose line 3:
   stack before you branch."). `own`: tap any line (a letter or NOT letter says "nothing to break down here"; a used line says so). Any
   correct order is accepted.
2. **Choose what it becomes** from three or four options drawn as tiny trees (stack: one under the other; branch: side by side), the right
   result and look-alikes (stack for branch and the reverse, a NOT missing or extra, `P` in place of `NOT P` in the IF rule). A wrong
   option gets the operator's table fact and a question, never the answer: `That puts the pieces one under the other, which says they are
   true together. IF P THEN Q is false only when P is T and Q is F. So what are the ways for IF P THEN Q to be true? Is there only one
   way (stack), or more than one (branch)?` A right one is explained and written on every open path.
3. **Close paths, at any time.** Rules follow one another with no question between them. Tap **Close this path** under a path, then the two
   lines that contradict, whenever a path holds a statement and its NOT. If the student tries to break a line down while some path holds an
   unmarked clash, the rule is not applied; the app says `A path can be closed already. Find the statement and its NOT, and mark that path
   CLOSED first.` (it does not say which path, and it is not counted as a wrong answer). A path with no clash, or a pair that does not clash,
   gets a specific message. When nothing is left to break down on any unclosed path (the tree is fully grown), the student marks the paths that
   still close and, if at least one path stays open, presses **Nothing else closes** (pressed while a path still closes: a specific message;
   pressed while a line can still be broken down: `Not needed yet. A line can still be broken down.`, no penalty). If every path is closed, the
   step goes straight to the verdict. A step that opens already grown (`done`) skips the question.
4. **Verdict** (valid or invalid; for lines: they cannot / can all be true), then for an invalid argument the **counterexample**: T or F
   for each letter, with the key's words on the buttons; any assignment that makes every starting line true is accepted.

The rule card (all seven rules, stacks and branches in two columns, each with its reason from the table) is one tap away. Parts: the
tree (2), closing the paths (1), the verdict (1), the counterexample (1, invalid arguments only). Under `generous` grading a passed
step earns full credit. Saving: the history of moves is stored (suspend data version 6; a stored "nothing" before the tree is fully grown, from the earlier flow, is dropped on load).

Play-test answers: `{"do":"result 2"}` or a list `{"do":["break 3","result 2","close 7 2 5","nothing","verdict invalid","counterexample P=T Q=F"]}`.
`break <line>` (own mode), `result <option number>`, `close <line the path ends at> <line> <line>`, `nothing` ("Nothing else closes": only once the tree is fully grown; a stray one earlier gets a gentle reply, no penalty), `verdict valid|invalid`,
`counterexample P=T Q=F` (or `set P T` per letter, then `check`). Actions apply in order and stop at the first that is wrong. `show` prints
the tree as indented text and the options; the self-test plays the engine's own finish. See `sample-trees.yaml`.

### `task: world`: read the cases

```yaml
- task: world
  mode: read                          # the only mode available (mode: fill is a compile error)
  instructions: Each premise crosses out the cases it rules out. Is the conclusion false in any case left?
  groups: { A: things with peanuts | thing with peanuts, B: things banned | thing banned }
  cases: { A: peanuts / no peanuts, B: banned / not banned }    # optional
  individual: James's tray of oat bars
  premises: ["All A are B", "x is not an A"]
  conclusion: "x is not a B"
  examples: { "A&B": a peanut cookie, out: a carrot }          # optional
```

The finished table (as in the `world` deck block) is shown; the student picks the one case that is a counterexample, or "No: the
conclusion is true in all of them". One part, 1 point. The compile check cross-checks the table against `checkValidity`. A step that
could need more than 12 student taps gives a warning on `Lesson.warnings` (shown by `playtest list`).

Play-test answers: counterexample `{"form":<option number>,"terms":{"A":"<term>","B":"<term>","x":"<term>"},"show":<option number>}`
(a valid form is played with terms to try, or `{"declare":true}` for the button "No terms will work", and has no `show`; one call
chains the parts that follow); world `{"case":<case number>}` or `{"case":"none"}`.

## Play-testing in text

`scripts/playtest.ts` lets an agent (or you) work a lesson as a student sees it, in text, graded by the app's real grading code:

```
NODE_PATH=/opt/node22/lib/node_modules npx tsx scripts/playtest.ts <command> ...
  list <lesson-id>                      the steps, and which can be played
  show <lesson-id> <n>                  what the student sees on step n, and the answer format (a placeholder shape, never an answer)
  answer <lesson-id> <n> '<json>'       grade an answer and print the feedback
  reset <lesson-id>                     forget this session's answers on the lesson
  report <lesson-id> [--sessions a,b]   tries and first-try results across sessions
  selftest <lesson-id>|all              feed every step its model answer
```

**Sessions.** What has been answered, and which parts are locked as right, is stored per *session*. Give every tester its own
(`--session <name>` on any command, or `PLAYTEST_SESSION=<name>` in its environment). Without one, everybody shares the session
`default` and sees each other's answers, locked parts and attempt numbers. Every command prints the session it used on its first
line. The files are `<tmp>/playtest/<session>.jsonl` (set `PLAYTEST_DIR` to move them). A step that is complete stays complete:
a later answer to it is not graded (use `reset`).

Playable: quiz, venn, count, counterexample (groups or statements), world, cases, conclusion and map steps, and evaluate steps (the answer is
`{"1":{"type":"deductive"|"inductive","quality":"valid"|"invalid"|"strong"|"weak"},"2":{...}}`, keyed by the link numbers `show` lists;
`quality` only when the step asks for it). Not playable: highlight claim mode and reword steps.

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

See `u01-arguments-and-explanations.yaml` for a lesson with several parts.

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

## Grading

```yaml
grading: generous     # the default; or: strict
```

`grading` is set once per lesson, at the top level (also in a lesson with
`parts`). Every step is worth the same, and a step earns credit only once it
is passed (fully right); an unfinished lesson reports the credit of the steps
passed so far. What a passed step earns:

| Step | `generous` (default) | `strict` |
|---|---|---|
| structure (map), coached or not | 1 | 1 |
| conclusion / explanandum pick | 1 | 0.8 ^ wrong checks |
| evaluate | 1 | 0.8 ^ wrong checks |
| reword | 1 | 1 |
| quiz step | mean of its questions' credit | mean of its questions' credit |
| quiz question (each `classify` item and each `match` pair is one) | first wrong check free, then −0.1 each, never below 0.6 | 0.8 ^ wrong checks |
| poll | not graded | not graded |
| venn, count, counterexample, world or cases step | 1 (like a map step: they are tasks you build and revise, so checking costs nothing) | weighted mean of its parts' credit |
| a part of such a step (weights: venn diagram 2, verdict 1; count parts 1 each; counterexample 2 and 1; world cells 2, row 1) | (not separate: the step earns 1) | 0.8 ^ wrong checks |
| a step passed by **Show me the map** | 0.5 | (not offered) |

Wrong checks are counted per step (per question in a quiz) until it is first
right.

**The escape from a stuck step** (`generous` only). On a conclusion,
structure, reword (`rewording: choose`) or evaluate step:

- After **3** wrong checks the student is offered **Show a stronger hint**. It
  shows the step's `strongHint` if you wrote one, otherwise an automatic one:
  for a map, how many claims and links (of each kind) a correct map has, whether
  the conclusion was right on the last check and how many links were, plus
  your `mistakes` message if the student drew that link; for a conclusion step,
  how to tell the main conclusion (or explanandum) from the rest; for reword
  and evaluate steps, what makes a good wording or judgment, and how many were
  right.

  ```yaml
  - title: Map the argument
    strongHint: There are two separate reasons here, and one of them has a reason of its own.
    answer: ...
  ```

  Write a `strongHint` like a hint, never naming a claim the student has to
  find (`npm test` checks the automatic ones that way).
- After **6** wrong checks the student is also offered **Show me the map and
  move on (worth half credit for this step)**. After a confirmation, the model
  map (what author mode's **Show model answer** shows) replaces their map, the
  step is passed at 0.5 credit, and they continue as usual; the next step starts
  from that map. The step says "The map for this step was shown, so it counts
  for half credit." This is saved (also in a SCORM package's suspend data), and
  "Reset lesson" in a course keeps it.
- Quiz questions need no escape: every question has its right answer among the
  options, so trying the others always ends. (`npm test` checks every quiz step
  can be passed.)

The numbers (3, 6, 0.5, and the quiz 0.1 and 0.6) are in `src/storage/score.ts`
(`ESCAPE`, `GENEROUS_QUIZ`).

With `generous`, a student who finishes every step without showing a map can't
score below the share of mapping, venn, count, counterexample and world steps
plus 0.6 × the share of quiz steps: 87% for Activity 1 and 82% for Activity 2
(12 and 10). (A venn, count, counterexample or world step is a construction
task like a map, so once passed it earns full credit under `generous`; only
quiz questions can drop to 0.6.) For example, 10 such steps, 6 map or evaluate
steps and 4 quiz steps score at least 92%.
Showing every map as well, the floor is 54% and 55%.

Students see these rules in **How this is graded**, under the step's controls
(open on the first screen of a new lesson).

Use `strict` for a lesson where guessing should cost (a test rather than
practice). It scores exactly as lessons did before `grading` existed.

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

Feedback names only claims the student already has on their map, and points
at where to look again rather than saying what the right link is. The stronger
hint (generous grading) says how many claims and links a correct map has, but
names no claim either. The test suite checks both for every lesson. The one
exception is generous grading's **Show me the map and move on**, which a
student can ask for only after 6 wrong checks on a step, must confirm, and
which halves that step's credit (see [Grading](#grading)).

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
