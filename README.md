# argument_maps

A web app for practicing argument (and explanation) maps: premises, conclusions, linked vs.
convergent support, objections, and rebuttals. Students read a passage, build
a map, check it against a model answer, and get feedback. Everything runs in
the browser, with no server.

## What students do

1. **Add claims** from the passage. Depending on the lesson, they either click
   numbered claims or select the claim text themselves.
2. **Reword** claims so each one is clear on its own. Depending on the lesson,
   students type their own wording (unscored, compared with the model
   wording), **choose** from wordings the author wrote (scored), or keep the
   passage wording. Students never create claims by typing: every claim comes
   from the passage or the **claim bank**, which holds unstated premises plus
   decoys. That is what keeps the maps autogradable.
3. **Mark the main conclusion** (★) and **draw links**: drag from any dot on
   a premise to the claim it supports or objects to. The claim you start
   from is always the premise, whichever dot you use.
   Drag another premise onto an existing link's label to make a linked
   argument. An objection to an objection is shown as *rebuts*. Click a
   link's label for a menu to link it with another premise (mutual
   support), split a linked link into independent reasons, switch it between
   *supports* and *objects to*, reverse its direction, or delete it. Click a line to get an × button that
   removes it (for a linked argument, that removes just that premise).
4. **Check my map** scores the map and gives hints that point students back
   to the text without giving the answer away. Students never see the model
   answer; they revise and check again until the map is right.
5. Multi-step lessons add new text (evidence, objections, replies) at each
   step. Getting a step fully right unlocks the next, and the student's map
   carries forward.
6. Lessons can be **scaffolded** one skill at a time: first find the main
   conclusion (wrong picks get a hint based on the role that claim plays),
   then map the argument, then restate the claims clearly on the finished,
   locked map.
7. **Evaluate the reasoning**: for each support link, say whether it is
   deductive or inductive, then whether it is valid/invalid or strong/weak.
   Inductive strength is judged on everything on the map, so an unanswered
   objection can make an inductive link weak; validity depends only on the
   premises.
8. **Objections land on premises.** Unstated premises (from the claim bank)
   have a dashed border. A claim with an unanswered objection is marked
   **? challenged**, and **✓ answered** once every objection to it is rebutted.
   This comes from the map's structure, not from judging whether the premise
   is true. For generalizations, the premise that the sample is representative
   goes on the map, and that's where objections usually land.
9. **Explanations** work the same way: students find the explanandum (what
   is being explained) and map what explains it with "explains" links.
10. A lesson can be made of several **parts**: separate passages, each with
    its own map, and its own settings (argument or explanation, numbered or
    highlighted claims), plus quiz steps with ordinary questions. The whole
    lesson is still one activity with one score (and one SCORM package).

Students can also use an **outline view** to do everything with the keyboard
(**Outline mode** makes it the main view, in place of the drag-and-drop map),
**download** their map as a PNG or as a map file they can load again later,
and pick up where they left off (work is saved in the browser).

## Accessibility

- Everything can be done with a keyboard or a screen reader: **Outline mode**
  replaces the drag-and-drop map with a list of claims and links (every action
  is a labelled control), and highlight-mode lessons have a "Choose the words"
  picker in place of selecting text with a mouse.
- A polite live region announces what changed (claims and links added or
  removed, the conclusion, evaluations), check results, and step changes; focus
  moves to something sensible after each action.
- Link types, verdicts, and statuses are shown with words and shapes, not
  colour alone. Slide diagrams have a text description.
- Checked with axe-core (WCAG 2.2 AA) on the lesson list, every step type,
  outline mode, highlight mode, and the slides.

## The course site

The home page (`index.html`) is the course: its title, description and twelve
units, each with two lectures (slides, handout page, handout PDF) and an
activity. `#/samples` lists the older sample lessons and decks, and
`slides.html` with no deck lists the decks the same way. All three are built
from one file, [`course/course.yaml`](course/course.yaml), checked at build
time (`scripts/courseManifestPlugin.ts`, schema in `src/course/schema.ts`): the
build stops if it names a deck or lesson that does not exist.

To add a unit, write its decks and activity, then in `course/course.yaml` add
`deck: <file name without .md>` to each of the unit's lectures and
`activity: <lesson id>` to the unit. A unit shows as "coming" until it has its
activity and both decks. Lesson routes (`#/lesson/<id>`, `?author`) and deck
addresses are unchanged.

## Slide decks for teaching

`slides.html` presents reveal.js slide decks written in Markdown, with
argument and explanation diagrams in `argmap` code blocks (or pulled from a
lesson's model answer). Diagrams can build up one click at a time, and every
diagram is also exported as a PNG. See [`decks/README.md`](decks/README.md).

## SCORM packages

`npm run scorm` (also the last step of `npm run build`) writes one SCORM 1.2
package per lesson to `dist/scorm/<lesson-id>-scorm12.zip`, so the GitHub Pages
deploy publishes them next to the app. Each zip is a separate build that
contains only its own lesson (no other lesson's answers, no slide decks, no
lesson list, and no author mode) and an `imsmanifest.xml` at the root that
launches `scorm.html`. Upload the zip to an LMS as a SCORM 1.2 package. Build
just one with `npx tsx scripts/build-scorm.ts <lesson-id>`.

What is reported to the LMS:

- `cmi.core.lesson_status`: `incomplete` from the first launch, `passed` once
  every step is passed; it never goes back.
- `cmi.core.score.raw` (0 to 100, min 0, max 100): the lesson score, which never
  goes down once reported. No mastery score is set in the manifest.
- `cmi.suspend_data`: the student's maps and progress, in a compact encoding
  (`src/storage/suspend.ts`) so they resume where they left off.
- `cmi.core.session_time` and `LMSFinish` when the page is closed
  (`cmi.core.exit` is `suspend` until the lesson is passed).

The score: each step is worth the same and earns credit only once it is passed.
It is round(100 x credit / steps), and it is shown in the lesson header. How much
a passed step earns depends on the lesson's `grading`:

- **`generous`** (the default): a map or activity step (Venn, table, tree and so
  on) earns full credit however many tries it took. On a quiz, each question's
  first wrong Check is free and each later one costs 10%, down to 60%; the step
  earns the mean over its non-poll questions. A student stuck on a map is
  offered a stronger hint after 2 wrong Checks and, after 6, "Show me the map
  and move on", which passes the step for half credit.
- **`strict`**: every wrong Check on a pick step (conclusion, evaluate), a quiz
  question or a part of an activity step multiplies what it can earn by 0.8
  (100%, 80%, 64%, and so on). Structure and reword steps still earn full
  credit. The map is never shown.

In a package, "Reset lesson" clears the maps and answers but keeps the wrong-try
counts, the "map was shown" flags and the best score, so resetting cannot be used
to retry for full credit. The constants are in `src/storage/score.ts`.

On the website, progress is kept in the student's browser. If you change a
lesson's claims, questions or steps, work saved for the old version is set aside
and the student starts that lesson again (a package does the same). Changing
only wording keeps it.

SCORM 1.2 limits `suspend_data` to 4096 characters. A finished lesson with the
model answer in every step is under 1,300 characters for the current lessons.
If an encoding ever passes about 3,900, it first drops the claim positions (maps
are laid out automatically on load), then keeps only the current step's map.

Answers are graded in the student's browser, so anyone who can open the
developer tools can read the answers or report any score. Packages are suitable
for low-stakes practice, not for graded assessment.

## Writing lessons

Lessons are YAML files in [`lessons/`](lessons/). See
[`lessons/README.md`](lessons/README.md) for the format.

## Development

```sh
npm install
npm run dev        # local dev server
npm test           # grader tests + validates every lesson file
npm run build      # typecheck + production build into dist/, plus the SCORM zips
```

Pushing to `main` runs the tests, builds, and deploys to GitHub Pages
(`.github/workflows/deploy.yml`). In the repo settings, set
**Pages → Source** to **GitHub Actions**.

## Code layout

| Path | What it does |
|---|---|
| `src/lesson/` | Lesson file schema, passage markup parser, compiler |
| `src/grading/` | Compares a student map to the model answer(s) |
| `src/model/` | Map types, editing operations, auto-layout |
| `src/storage/` | `ProgressStore` interface, the localStorage and SCORM 1.2 stores, scoring, `suspend_data` encoding |
| `src/ui/` | React components; the canvas uses React Flow |
| `src/diagram/` | `argmap` syntax, static SVG renderer, deck builder |
| `src/slides/` | The reveal.js slides page |
| `scripts/export-diagrams.ts` | Renders every deck diagram to PNG at build time |
| `scripts/build-scorm.ts` | Builds one SCORM 1.2 zip per lesson (`scorm.html` is its entry page) |

## Roadmap

- SCORM follow-ups: SCORM 2004 or xAPI export, per-step interaction reporting
  (`cmi.interactions`), and a way to check answers on a server for graded use.
  (SCORM 1.2 packages are done: see above.)
- Objections aimed at an inference rather than a claim (undercutters).
