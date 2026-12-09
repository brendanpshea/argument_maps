# Course plan

Twelve units, two 75-minute lectures and one graded activity each. Unit 1 is
built and is the model for the rest. This file records what the model is, what
each remaining unit covers, and how a unit gets made.

Audience: first-year students and late high-schoolers, many of them wary of
anything that looks like maths. No formal logic beyond unit 5.

## What a lecture deck contains

A deck stands in for a textbook chapter: online students read it in Perusall
with the reading text under each slide. Forty slides is the ceiling.

| Section | Slides | What it does |
|---|---|---|
| First look | 1 | A short case and a question students answer in writing. Revisited at the end. |
| What you will be able to do | 1 | Five outcomes, each a verb. |
| The story, part 1 | 3–4 | A historical case. Ends with an exercise students get stuck on and a bridge slide listing the tools they need. About six minutes. |
| The tools | 10–14 | Definitions, then each skill as numbered steps followed by a worked example. Short examples from several fields; real quotations, some recent. |
| The story, part 2 | 3–4 | The tools applied to the thing that was hard. How it ended. |
| Your turn | 3–4 | A current debate to map or sort, with one model answer. |
| Counterfeits | 2–3 | The bad forms that imitate this unit's good form. |
| A test you can use anywhere | 1 | The unit's procedure in three lines. |
| Return to the first look | 1 | |
| What to take away | 1 | Five bullets. |
| Review: key terms | 1–2 | Glossary table. |
| Check yourself | 1 | One question per outcome. Answers in the reading text only. |
| Before next time | 1 | |

Rules that held up in unit 1:

- **The story has a job.** Say why we are going there, stop it at a problem
  the tools will solve, and come back. History that does no work gets cut.
- **Every skill is a procedure.** Numbered steps, then the steps run on one
  example, then students try.
- **Every slide has a `Reading:` block** written to the student, and a
  teacher `Note:`. Slides that can be skipped in class say "Reference" in the
  note.
- **Quotations are real and checked.** The teacher note says what each was
  checked against. Mix of sources: philosophers, courts, scientists,
  campaigners, athletes, novels, and current debates.
- **Lecture A** leans on story, pattern and procedure. **Lecture B** leans on
  objections, evaluation and longer mapping.
- **Pictures:** one sheet of sixteen cartoons per unit
  (`decks/images/uNN-prompts.md`), heads only for the long dead. Photographs
  linked from Wikimedia Commons where a real image matters.

## What an activity contains

One lesson file, four parts, about ten steps and thirty minutes
(`lessons/u01-arguments-and-explanations.yaml` is the model):

1. **Warm-up:** a sorting block of six to eight short passages, then three or
   four questions on the unit's terms.
2. **Guided map:** a marked passage. Find the conclusion, build the map, then
   one or two questions about the finished map.
3. **Second map** of a different kind (in unit 1, an explanation).
4. **On your own:** an unmarked passage on a current issue, then a last
   question and an ungraded "what was hardest" poll.

Mapping steps earn full credit once right. Questions lose a fifth of their
credit per wrong try. Every hint points back at the text and never gives the
answer.

## The units

Stories and current cases are candidates, to be confirmed against the
argument pool (below).

| # | Unit | Lecture A | Lecture B | Story | Current cases | New procedure | Tool work needed |
|---|---|---|---|---|---|---|---|
| 1 | Arguments and explanations | What is an argument? | Arguments and explanations | Socrates' trial; Semmelweis | Phone bans; teen mental health | Standard form; drawing a map; the doubt test | Done |
| 2 | Structure | Reasons that work alone, together, and in chains | Unstated premises | Sherlock Holmes and the dog that did nothing; Feynman and the O-ring | School start times; minimum wage | The cover test in full; finding the missing premise | A step type for standard form |
| 3 | Objections and replies | Objecting to a premise or to the step | Replies, and when a debate is settled | Turing's 1950 list of objections to thinking machines | Can a chatbot understand? | Where does the objection land? | None (objections and rebuttals exist) |
| 4 | Guarantee and likelihood | Deductive and inductive | Validity by counterexample | Black swans; Russell's chicken | "Every study shows…" | Imagine the premises true: could the conclusion be false? | None (evaluate steps exist) |
| 5 | If, only if, either-or | Conditionals; necessary and sufficient | Dilemmas and false dilemmas | Euthyphro | "If you have nothing to hide…"; "with us or against us" | Naming the pattern | Pattern-naming question |
| 6 | Generalizing | From sample to population | Polls, anecdotes and hasty generalization | The 1936 *Literary Digest* poll | Online reviews; who gets studied in psychology | Three questions for a sample | Icon-array graphic |
| 7 | Whom to trust | Authority and testimony | Consensus; attacking the person | Hume on miracles; Linus Pauling and vitamin C | Scientific consensus; influencers; the AI statement from unit 1 | Five questions for a source | None |
| 8 | Analogy | How arguments from analogy work | Testing an analogy | Paley's watch; Thomson's violinist | Is social media like tobacco? Precedent in court | Listing likenesses and relevant differences | Side-by-side comparison layout |
| 9 | Cause | Correlation and cause | Confounders and experiments | John Snow and the Broad Street pump; smoking and cancer | Phones and teenagers again; diet headlines | Four rivals to "A causes B" | Simple chart graphic |
| 10 | The best explanation | Rival explanations | Testing a hypothesis | Semmelweis again; Clever Hans; Neptune and Vulcan | Conspiracy theories; UFO reports | What would each rival lead you to expect? | Rival-explanations map |
| 11 | Chance and choice | Thinking in frequencies | Decisions under uncertainty | Monte Carlo 1913; the Sally Clark case; Pascal's wager | Medical test results; insurance; lotteries | Draw it as 100 people | Icon arrays; quiz-only activity |
| 12 | Moral arguments | Facts, values and principles | Capstone: one long argument, start to finish | King's "Letter from Birmingham Jail" | Singer on giving; a live campus issue | The whole toolkit in order | None |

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
| 3. Write the activity | Main session | `lessons/uNN-….yaml` |
| 4. Check: every quotation against its source; slides for overflow; the activity played end to end in a browser | Helper | A list of problems, fixed before merge |
| 5. Picture sheet prompt; cut and place the pictures once generated | Main session writes the prompt; instructor generates; script cuts | `decks/images/uNN-prompts.md`, `public/deck-images/uNN/` |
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
