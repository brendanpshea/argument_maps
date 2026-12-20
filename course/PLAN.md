# Course plan

Twelve units, two 75-minute lectures and one graded activity each. Unit 1 is
built and is the model for the rest. This file records what the model is, what
each remaining unit covers, and how a unit gets made.

Audience: first-year students and late high-schoolers, many of them wary of
anything that looks like math. No formal logic beyond unit 5. Unit 5's notation (decided
2026-12-20): operators in capitals (NOT, AND, OR, IF…THEN), letters for statements,
parentheses, T and F in truth tables; no other symbols. Arguments carry their standard
names (modus ponens and so on).

## What a lecture deck contains

A deck stands in for a textbook chapter: online students read it in Perusall
with the reading text under each slide. Forty slides is the target and 45 the ceiling.

**Writers work from `course/WRITING.md`**, which gives the teaching sequence for every new
idea, what belongs on the slide face, the one format for each kind of thing, and the reader test
a deck must pass before the instructor sees it. Where a line below disagrees with it, the guide wins.

**A deck is built from its outcomes outward.** Each outcome gets a block, in
this order, and the build reports any outcome that lacks a step
(`npm run check:decks`; tags are described in `decks/README.md`):

1. **Teach:** the idea and its definition.
2. **Model:** at least two worked examples, done for the student. Where the
   skill is a procedure, one of them is shown step by step.
3. **Practice:** only then, a question the student answers alone.
4. **Check:** one question on the "Check yourself" slide.

| Section | Slides | What it does |
|---|---|---|
| Opening argument | 1–2 | A real, interesting argument and a question about it. No background needed to follow it. The slide ends with the question this lecture answers, in everyday words with no terms the lecture has yet to teach; the Reading says in a sentence or two where the skill is used. There is no separate "Why this matters" slide: a preview of the lecture's categories presupposes the lecture. |
| What you will be able to do | 1 | Four or five outcomes, each a verb. |
| One block per outcome | 6–8 each | Teach, model, practice, as above. |
| Putting it together | 2–3 | One longer case that uses every outcome. |
| What to take away | 1 | Five bullets. |
| Review: key terms | 1–2 | Glossary table. |
| Check yourself | 1 | One question per outcome. Answers in the reading text only. |
| References | generated | From `course/refs.bib`. |

Rules:

- **The lecture is about its outcomes, not its story.** A thinker or a
  historical case is a *source of examples* threaded through the blocks:
  two or three sentences of background, then their arguments. Unit 1 uses
  Socrates this way.
- **Nothing sits outside an outcome.** There are no free-standing sections
  for "counterfeits", "a test you can use anywhere" or "before next time".
  Bad forms appear as non-examples inside the outcome they imitate.
- **Examples before questions.** Never ask a student to do what the deck
  has not yet shown twice.
- **Questions address one reader.** "Write down…", "Decide before reading
  on." A question never assumes a partner, a group or a classroom; pairing
  suggestions go in the teacher note only.
- **Nothing depends on what the student hasn't seen.** A film, book or
  sketch may be used only if the slide supplies everything needed.
- **Procedures are shown being done.** A map is built click by click beside
  its passage; a passage is shown with its conclusion, premises and
  indicator words marked (`passage` blocks).
- **Say what the tool is for.** When a technique is introduced (standard
  form, maps), one slide says what it lets you see that prose hides.
- **Every slide has a `Reading:` block** written to the student, and a
  teacher `Note:`. Slides that can be skipped in class say "Reference" in
  the note.
- **Sources are cited** with keys from `course/refs.bib`; the build makes
  the references slide. Quotations are real and checked, and the teacher
  note says against what. Translations of Plato and other ancient texts are
  our own, in plain modern English, with the standard passage numbers.
- **One look for each thing.** Standard form is always a `standard` block; a passage to be
  analyzed is always a `passage` block, read as plain text first with its structure on a click.
  Don't hand-format either. A worked example shows the passage, the steps (as the block's own
  step captions where it has them) and the result; fuller commentary goes in the Reading.
- **Names in made-up examples** come from that lecture's own sources and examples (1A: Austen,
  Plato, Conan Doyle; 1B: Dickens), never from a stock list of generic names, and each lecture
  uses an even mix of men's and women's names.
- **No name or scene unless it does work.** A made-up argument is shown on its own. Add a
  speaker or a setting only when the situation is needed to understand or judge the argument (an
  exchange between two sides; an inductive argument that depends on what the speaker has seen; a
  scene the student must picture), and then in one short clause. Refer back to an argument by its
  subject ("the swim-team argument"), not by a speaker, and never name a form after a speaker.
- **Current issues can use arguments we write ourselves**, representing how people really
  reason about the issue, so long as nobody is quoted or named as having said them. Label them
  as written for the course in the Note. Real quotations still have to be real and checked.
- **One move per slide.** A slide does one thing a teacher can point at: state a fact, show a
  quotation, compare two things, build one map. If a slide introduces a case AND quotes someone
  AND gives a reply AND tests it, split it, or reveal it a step at a time.
- **Slides are not busy, but they are complete.** A slide is one visual (table, map, passage,
  cards, tree) plus the words a student needs to follow it: the definition, the reason, the steps.
  The Reading deepens; it never holds the only explanation. When a face gets crowded, split the slide. The deck check warns when the
  commentary under a visual passes about 26 words, a text-only slide passes 70, or any slide passes 120.
- **Charity runs through every unit.** The principle of charity (restate or fill in an argument
  at its strongest and most sensible, as far as the text allows, in words the author would accept)
  is named in 1A and applied in 1B (argument or explanation), 2A (structure) and 2B (unstated
  premises). Every later unit applies it to its own kind of argument at least once (in unit 3, for
  example, objecting to the best version of an argument). Each activity has at least one "which
  reading is most charitable?" question.
- **Support before truth.** When an argument is judged, ask first whether the premises, if true,
  would support the conclusion, and only then whether they are true. Slides, readings and
  activities keep that order (1A names the two questions; unit 4 builds on the first).
- **A clear conclusion.** In standard form and on a map the conclusion is a plain claim someone
  could accept or reject ("It is irrational to fear death"), even when the passage puts it in a
  roundabout way. The passage keeps the author's words; the restatement is charity at work.
- **A mix of voices.** No lecture's named sources should all be long-dead white men. At the outline
  stage, list the named voices (authors, speakers, characters) and check the mix of women and men,
  backgrounds and eras. Top up the pool where it is thin.
- **A mix of portraits.** The same goes for the pictures. A cartoon head of a long-dead white man
  is fine now and then, but they must not be the only portraits. When a picture sheet is planned,
  count the portraits across the unit: at least half should be women or people who are not white
  (Sojourner Truth, Ada Lovelace, Julian of Norwich, Elisabeth of Bohemia and the like), and where
  a man's portrait adds little, draw an object or a scene instead. Only the long dead are drawn.
- **Variety across lectures.** A story thread (Socrates, Semmelweis, "Silver Blaze", the ice water)
  belongs to one lecture and takes no more than about a third of its slides. A current-issue topic
  appears in one unit only. One detective per unit: public-domain detectives may be quoted (Loveday
  Brooke, Lady Molly, Violet Strange, Father Brown, early Poirot and Marple, as well as Holmes);
  modern ones (Precious Ramotswe, Benoit Blanc, Veronica Mars, Columbo) are described, not quoted.
  Vary everyday props too: work, sport, cooking, money and travel, not only exams and phones.
  A planned return is allowed when a later unit applies a new tool to an argument already mapped
  (3A maps the replies to 2B's Lisbon argument), limited to one block and recorded in the register
  with `also:`.
- **The topic register.** `course/topics.yaml` records which lecture or activity owns each story,
  source and current-issue topic, and lists stock examples never to use. `npm run check:repeats`
  fails when a topic turns up anywhere else, including in the same unit's other lecture or its
  activity. Before a lecture or activity is written, run `npm run check:repeats -- --ledger` and
  give the writer the whole list as what is already taken; every new example's topic is added to
  the register in the same change. Writers draw on pool entries not yet used and on fields the
  ledger shows are thin. Left alone, language models return to the same few examples.
- **American English.** Everything written for the course uses American spelling, vocabulary,
  money and dates ("recognize", "color", "math", "apartment", dollars and cents, "January 28,
  1986"), and course-written passages are set in American places unless the story needs
  otherwise. Quoted sources keep their own spelling. Pool passages written before this rule are
  converted when they are used.
- **Every practice argument is unique.** No Try-it, check question or activity passage is about
  the same thing as another one anywhere in the course, as in a good textbook's exercise sets.
  `npm run check:repeats` compares every question and passage with those in every other file and
  reports pairs that share several distinctive words; it needs no register entry and runs in the
  build.
- **One question per practice item.** On a Try-it slide each argument is its own `Q:` with its own
  task, not several arguments in one passage with a shared question at the end. Give only the
  set-up the argument needs: the source's name, the speakers' names, and a few words of context
  if the argument cannot be followed without them. No plot summaries and no job titles for their
  own sake.
  A paraphrase is introduced the same way as any other speech: a bare speaker label (`**Maddox:**`)
  or "Searle's argument:", never "in our words" on the slide. Quotation marks are kept for real
  quotations; the Reading or Note says which passages are paraphrase.
  In a dialogue each speaker gets a bare name (`**Rey:**`, not "Rey, who sells scrap parts:") and
  starts a new line. When several items share a task, put it once in a `Do:` line above them, so each `Q:` holds
  only its own argument and the directions do not blend into the passages.
- **"That doesn't follow" is met by supplying the premise.** From unit 3 on, an objection to the
  step is never just an arrow at a dashed box. Teach the habit: ask what would have to be true for
  the conclusion to follow, write that premise in (charitably, as in 2B), and then ask whether it
  is true. The supplied premise repairs the argument for its author and gives the objector a
  definite target. Always model a kind of objection before asking students to produce or spot it,
  and teach objections to stated premises before objections to unstated ones.
- **A fictional world for each practice set.** From unit 3 on, each unit's practice arguments
  (Try-its, check questions, activity passages) are set in one existing fictional world that
  students are likely to recognize, listed in `course/worlds.yaml` with the rules for using it:
  set-up for those who have never seen it, no quotation from works in copyright, one world per
  unit. Worked examples that test whether premises are true stay in the real world.
**Readable at sight.** The audience is first-year and late-high-school students with no
background. A passage on a slide or in an activity must make sense to them on one reading:
no specialist words, no "it" or "our problem" that points outside the passage, and a stated
conclusion unless leaving it out is the thing being taught. When a famous real quotation
fails this (Feynman's "no resilience in this particular material" did), tell the story in
plain words, give the argument in a plain-words passage written for the course and labeled
as ours, and put the quotation in the Reading with its hard words explained. A popular-culture
example gets its set-up on the slide, in a sentence or two, before the passage.

**Teach it before you use it.** Sequence each block by difficulty, and check it:
- The first worked example of a skill has that skill's difficulty and no other (for unstated
  premises: one stated premise, one conclusion, one gap).
- Nothing appears in an example before it has been taught (an unstated conclusion, two
  unstated premises on one arrow, a gap inside a chain).
- A Try-it has the same form as the worked examples just before it. It is never harder, and
  never the first place a new complication appears.
- Hard real quotations come late in a block, after the plain cases, or go in the Reading.
- A map's boxes use the passage's words, one box per stated claim; a box never "sums up"
  several sentences.

- **No map without its passage.** In decks and activities, a map or standard form is always shown
  with, or straight after, the passage it comes from, and anything in it that the passage does not
  state is marked unstated.
- **Visual interest:** no more than two text-only slides in a row. Maps,
  flow charts, marked passages, tables, cartoons from the unit's sheet
  (`decks/images/uNN-prompts.md`, heads only for the long dead), and
  photographs from Wikimedia Commons where a real image matters.
- **Lecture A** leans on pattern and procedure. **Lecture B** leans on
  objections, evaluation and longer mapping.

## What an activity contains

One lesson file per unit: a proper homework assignment of **one to two hours**,
not a thirty-minute check. About twenty to twenty-five steps in six parts:

1. **Vocabulary:** a matching question on the unit's key terms, then two or
   three "which of the following are true about X?" questions (choose all that
   apply).
2. **Warm-up:** a sorting block of six to eight short passages.
3. **Tutorial:** a coached map. The tool tells the student each move (add this
   claim, make it the conclusion, connect these two) and confirms it before the
   next. Every activity that introduces a new kind of map or a new tool feature
   starts with one; unit 1's is the student's first map of any kind.
4. **Argument maps:** three or four, rising in difficulty: a marked passage with
   strong hints, then marked passages with less help, then one where the student
   picks out the claims by tapping sentences.
5. **Second kind of map:** two of whatever else the unit teaches (in unit 1,
   two explanations).
6. **On your own:** an unmarked passage on a current issue, a last question, and
   an ungraded "what was hardest" poll.

Rules:

- **At least one argument from the unit's ideas.** Besides the passages set in the unit's fictional
  world, every activity has at least one novel argument on the philosophical themes of its two
  lectures (in unit 3, machine minds and the problem of evil). It must be new: not an argument
  from the slides. Write it as a plain two-person dialogue and quote nobody.
- **A passage reads as what it is.** An explanation passage uses causal and
  explanatory words ("because", "that is why", "as a result", "which causes");
  an argument passage sounds like someone trying to convince.
- **Works on a phone.** Students pick claims by tapping a sentence, not by
  dragging a highlight, unless choosing where a claim starts and stops is the
  skill being taught.
- **Grading is generous by default**, so students experiment. Nothing on a map
  costs credit: maps, picking the conclusion and coached steps earn full credit
  once right. A question's first wrong try is free, later ones cost a tenth, and
  a question never earns less than 60%. A student stuck on a map gets a stronger
  hint after three wrong checks, and after six can choose to see the model map
  and move on for half credit on that step. A `strict` setting keeps the old
  rules for later units. Ordinary hints still point back at the text and never
  give the answer.
- Passages on current issues are written for the course (see the pool's
  course-written entries); real quotations must be real and checked.

`lessons/u01-arguments-and-explanations.yaml` is the model.

## The units

Stories and current cases are candidates, to be confirmed against the
argument pool (below).

| # | Unit | Lecture A | Lecture B | Story | Current cases | New procedure | Tool work needed |
|---|---|---|---|---|---|---|---|
| 1 | Arguments and explanations | What is an argument? | Arguments and explanations | Socrates' trial; Semmelweis | Phone bans; teen mental health | Standard form; drawing a map; the doubt test | Done |
| 2 | Structure | Reasons that work alone, together, and in chains | Unstated premises | Sherlock Holmes and the dog that did nothing (2A); the problem of evil (2B) | Sugar tax; paid plasma; minimum wage | The cover test in full; finding the missing premise | A step type for standard form |
| 3 | Objections and replies | Objecting to a premise or to the step | Replies, and when a debate is settled | 3A goes from objections to stated premises (Lovelace and Turing, 1950) to objections to the step, where the Lisbon argument from 2B returns for one block so its replies can be mapped onto the premise the class supplied | Can a chatbot understand? | Where does the objection land? | None (objections and rebuttals exist) |
| 4 | Guarantee and likelihood | Deductive and inductive | Counterexamples | Black swans; Russell's chicken | None in 4B (the "every study shows…" slides are parked for units 6 and 9: `course/outlines/parked-u04-studies.md`) | Imagine the premises true: could the conclusion be false? | None (evaluate steps exist) |
| 5 | NOT, AND, OR, IF | Four operators, truth tables, a first truth tree | Bigger trees, dilemmas and false dilemmas | Euthyphro | "If you have nothing to hide…"; "with us or against us" | Testing an argument with a truth tree | Truth table and truth tree steps |
| 6 | Generalizing | From sample to population | Polls, anecdotes and hasty generalization | The 1936 *Literary Digest* poll | Online reviews; who gets studied in psychology | Three questions for a sample | Icon-array graphic |
| 7 | Whom to trust | Authority and testimony | Consensus; attacking the person | Hume on miracles; Linus Pauling and vitamin C | Scientific consensus; influencers; the AI statement from unit 1 | Five questions for a source | None |
| 8 | Analogy | How arguments from analogy work | Testing an analogy | Paley's watch (may point back briefly to the problem of evil in 2B: the same strategy from the other side); Thomson's violinist | Is social media like tobacco? Precedent in court | Listing likenesses and relevant differences | Side-by-side comparison layout |
| 9 | Cause | Correlation and cause | Confounders and experiments | John Snow and the Broad Street pump; smoking and cancer | Phones and teenagers again; diet headlines | Four rivals to "A causes B" | Simple chart graphic |
| 10 | The best explanation | Rival explanations | Testing a hypothesis | Semmelweis again; Clever Hans; Neptune and Vulcan | Conspiracy theories; UFO reports | What would each rival lead you to expect? | Rival-explanations map |
| 11 | Chance and choice | Thinking in frequencies | Decisions under uncertainty | Monte Carlo 1913; the Sally Clark case; Pascal's wager | Medical test results; insurance; lotteries | Draw it as 100 people | Icon arrays; quiz-only activity |
| 12 | Moral arguments | Facts, values and principles | Capstone: one long argument, start to finish | King's "Letter from Birmingham Jail" | Singer on giving; a live campus issue | The whole toolkit in order | None |

Unit 4A introduces the inductive families by name (generalization, prediction, authority,
analogy, cause, best explanation), each with an ordinary-speech example that sounds certain
and the reason it cannot be a guarantee; `course/outlines/u04.md` has the table.

The thread through units 6–10: each kind of inductive argument rests on a
characteristic unstated premise (the sample is representative, the source is
reliable, the cases are relevantly alike, nothing else explains the link, no
rival explains it better), and that premise is where objections land. Each
fallacy is taught beside the good form it imitates.

## How a unit gets made

| Step | Who | Output |
|---|---|---|
| 1. Pull candidates from the argument pool; choose the story, the worked examples, the current case | Main session | A one-page outline for both lectures and the activity |
| 2. Write lecture A and lecture B, with readings and notes | Main session | `decks/NNa-….md`, `decks/NNb-….md` |
| 2b. Reader test (see `course/WRITING.md`, section 7): two readers given only the slide faces, one weak student and one careful student who also checks accuracy; fix what they find; weak reader once more | Helpers, then main session | A deck a slides-only student can follow |
| 3. Write the activity | Main session | `lessons/uNN-….yaml` |
| 4. Check: every quotation against its source; slides for overflow and shrunken maps (`npm run check:slides`); the activity played end to end in a browser | Helper | A list of problems, fixed before merge |
| 5. Picture sheet prompt (a fenced block that can be pasted into an image generator as it stands, plus the 2×2 and single-picture versions; a table of wanted pictures is not enough: see `decks/images/u02-prompts.md`); cut and place the pictures once generated | Main session writes the prompt; instructor generates; script cuts | `decks/images/uNN-prompts.md`, `public/deck-images/uNN/` |
| 6. Any tool feature the unit needs | Helper, to a written brief | Merged before the unit that needs it |

Tool features still to build, in the order they are needed: a standard-form
step (unit 2), pattern naming (unit 5), icon arrays and simple charts
(units 6, 9, 11), comparison layout (unit 8), rival explanations (unit 10),
an ungraded sandbox map for in-class use (any time).

## The argument pool

A file of candidate arguments per unit, gathered ahead of the writing so that
examples can be balanced across the course and reused on purpose (the phone
debate returns in units 1, 8 and 9).

- **Where:** `course/pool/uNN.yaml`. The brief, the entry format and the
  list of sources that can be opened are in `course/pool/README.md`.
- **How many:** twenty-five candidates per unit, of which a unit uses ten to
  fifteen.
- **Mix per unit:** about eight philosophy, eight from other fields, nine
  recent or current, with three to five counterfeits. On top of the 25, six
  to ten from popular books, films, television and games, chosen to widen
  the range of domains (medical dramas, workplace comedies, satire, the big
  shared worlds). These may capture the spirit of a character's reasoning
  without an exact quotation, and always carry enough context for someone
  who has never seen them.
- **Checking levels:** `text` (found in one of the two course books),
  `page` (found on the source page itself), `summary` (matches a web-search
  report only), `memory`. Only `text` and `page` go on a slide without the
  instructor seeing the source first.
- **Sources:** the two course books held locally (never committed; short
  quotations with citations only), Project Gutenberg, Wikisource, Wikiquote,
  the Supreme Court's site, and web search for recent cases.

**Activities stand on their own.** For many students the activity is the main way they learn the material, so no step may depend on having memorized the lecture. Each term or named test is explained in one plain sentence where a step first uses it, and every hint states its idea in full; "(lecture 3A)" may follow as a pointer but is never the whole hint. Play-test each activity with `scripts/playtest.ts` before release.

**No map without an introduction.** A new argument never appears first as a map: it gets a context slide (who is speaking, what is at stake, and the argument as a short passage or quotation) before any map of it. After that, each slide adds one new thing to the map (one objection, one reply or one supplied premise), and the new box is introduced in words on the slide (a passage line, a quotation or a one-sentence lead-in) before or as it appears. A repair is shown as a before-and-after pair of maps, and when the challenged or answered marks change, the slide says what changed.

**Say the point plainly, and connect the examples.** An example never carries a rule by itself. Before a run of examples, state the idea they teach on the slide face in plain declarative words (a definition, a rule, or a short how-to in bullets). When one example follows another, one line says what is the same and what is new. The Reading opens by saying what the slide teaches and how it follows from the last one. A named thinker's argument is taught as an argument: its steps listed first, one slide a step, then the whole in one diagram.

**English first, takeaway last.** Every slide that analyzes an argument with a visual (form grid, Venn diagram, table of cases, count picture, map, flow chart) has three parts on its face, in this order. First the argument in plain English, as a person would say it, with the speaker named and one clause of context, visible from the start and shown once (a quoted line or a passage, never repeated inside the visual). Then the breakdown, one thing per click. Last, on the final click, a line beginning **What this shows:** that says in one plain sentence what has been shown about this argument and what follows (and, where the verdict is "invalid", what it does not show); the slide's Reading ends with the same takeaway.

**Never narrate the clicks.** Slides may reveal things click by click, but student-facing text (the slide face and the Reading) never says "click 1", "on the last click" or "click by click": it uses order words (first, next, then) or names the thing itself. Click references belong only in speaker Notes. **Arguments are boxed.** An English argument that a slide goes on to put into letters, test or judge sits in its own `passage` box, with its logical words in bold where the unit is about those words (unit 5: if, then, or, not, and), never run into a paragraph.
