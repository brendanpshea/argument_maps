# The argument pool

One file per unit, `uNN.yaml`: candidate arguments, explanations and pieces of
reasoning to draw on when the unit's two lectures and its activity are written.
The pool is raw material. Nothing in it is on a slide until the main session
picks it, and nothing marked below `page` goes on a slide without the instructor
seeing the source.

This file is also the brief for whoever fills a pool file.

## What a good candidate is

- **Usually short.** Most quotations should be under about 60 words, because
  most will sit on a slide. That is a default, not a limit. Where the skill
  needs room (a longer passage to map, an exchange of objection and reply, a
  capstone argument), collect a longer passage and add `length: long` with a
  word count. Long passages from works still in copyright are kept to what
  the teaching point needs, and the entry says so. Cut with `…` inside a
  quotation; never join text across a cut without marking it.
- **Real.** Somebody said or wrote it, and the entry says where. Made-up examples
  are written by the main session, not collected here.
- **Usable cold.** The audience is late high school and first-year college, many
  of them wary of anything technical. `context` must give a reader who has never
  heard of the person, book, case, film or show everything needed to follow the
  reasoning: who is speaking, to whom, about what, and what is at stake. If it
  takes more than three sentences, the candidate is too hard to use.
- **Shows the unit's skill.** `why` says which skill and what makes this a clean
  (or instructively messy) instance of it.
- **Safe for a general classroom.** Contested topics are welcome, and so is
  reasoning whose quality is unclear or disputed (say so in `why`). Avoid material
  that is graphic, or that needs a partisan premise accepted to be followed.
  Where a current issue has two sides, look for a candidate on each.

## The mix

**25 entries per file from real-world sources, plus up to 10 from popular sources.** For the 25, aim for:

| Share | What |
|---|---|
| about 8 | Philosophy, any period |
| about 8 | Other fields: science, medicine, law, history, politics, economics, sport, technology |
| about 9 | `recent` or `current` (see `era`), most of them not philosophy |

Within those, include:

- **6 to 10 from popular books, films, television and games** (field `fiction`
  or `popular`), on top of the 25. See "Popular sources" below.
- **3 to 5 counterfeits** (`use: counterfeit`): things that look like the unit's
  skill done well but are not.
- At most **2 entries on any one topic** (two on school phone bans is the limit,
  whoever the authors are). No limit per author, but prefer variety.

## Popular sources

Stories let us bring in reasoning from fields our real-world sources reach
poorly, and students already know the characters. Use them to widen the range
of **domains**, and record the domain in a `domain:` field (medicine, business,
law, science, war and politics, ethics, family, sport, crime, technology …):

- **Medicine:** diagnostic reasoning in medical dramas (*House*, *Scrubs*, *ER*,
  *Grey's Anatomy*): ruling out rivals, testing a hypothesis, trusting or
  doubting the patient's report.
- **Business and work:** *The Office*, *Parks and Recreation*, *Shark Tank*,
  *Moneyball*, *Succession*: pitches, forecasts, excuses, arguments from
  authority and from "we've always done it this way".
- **Satire:** *The Simpsons*, *Futurama*, *Monty Python*, *The Onion*: usually a
  bad argument made on purpose, which makes a clean counterfeit.
- **Law and crime:** courtroom and detective stories.
- **The big shared worlds:** Marvel, DC, Disney and Pixar, *Star Wars*,
  *Harry Potter*, Tolkien, *Star Trek*: a villain's justification, a council
  debating what to do, a mentor's advice, a hero's dilemma.

Many of the best are arguments to criticise; some are good arguments. Say which
in `why`.

Rules for these entries:

- **The spirit is enough.** An exact quotation is welcome when it can be
  checked, but it is not required. Otherwise set `quote: null`,
  `paraphrase: true`, and write the character's reasoning in `standard_form`
  in plain words. On a slide this will appear as "X argues, roughly: …", never
  in quotation marks.
- **Pin down the scene.** `work` names the film, or the series with season and
  episode where you can; `context` says who is speaking to whom and what is at
  stake, for someone who has never seen it. If you are not sure the scene
  exists as you remember it, check Wikipedia's plot summary or Wikiquote, and
  drop it if you cannot find it.
- **`checked`** for a paraphrase says how the scene was confirmed: `page` (the
  plot summary or Wikiquote page describes it), or `memory`.
- Keep to scenes a general classroom can watch. No spoilers that matter for
  anything released in the last ten years.
- Spread them: no more than two entries per franchise in one file, and at
  least four different domains.

## Fields of an entry

```yaml
- id: u07-hume-miracles          # uNN-short-slug, unique
  pattern: testimony weighed     # the unit-specific type; free text, be consistent within the file
  field: philosophy              # philosophy | science | medicine | law | history | politics | economics
                                 # | education | technology | sport | fiction | popular | other
  era: past                      # past (before 1990) | recent (1990-2014) | current (2015 on)
  author: David Hume             # for fiction: the author or screenwriter; put the speaking character in context
  work: An Enquiry Concerning Human Understanding, section 10
  year: 1748
  where: Project Gutenberg ebook 9662; also Cahn, ch. …   # how a reader finds it
  quote: "…"                     # the words themselves, usually under 60 words; null only for `paraphrase: true`
  paraphrase: false              # true when the reasoning is well documented but no short wording could be confirmed
  checked: page                  # see below
  checked_against: "https://www.gutenberg.org/cache/epub/9662/pg9662.txt, paragraph beginning 'A wise man…'"
  context: >                     # at most three sentences, for someone who knows nothing about it
  standard_form:                 # premises and conclusion, one per line
    - "P1: …"
    - "P2 (unstated): …"         # mark every premise the source does not state: (unstated)
    - "C: …"
  reconstructed: false           # true if any STATED premise is your rewording of loose or scattered text
                                 # rather than a close match to the quotation
  map: "P1 + P2 -> C"            # argmap syntax: -> supports, + linked, -x objects, => explains
  why: "…"                       # one or two sentences: the skill it shows
  use: lecture example           # story | lecture example | exercise | activity | counterfeit
  difficulty: 2                  # 1 easy, 2 medium, 3 hard, for this audience
```

Units about exchanges (3, and anywhere an objection matters) also use
`objection_quote` and `reply_quote`. Give a quoted reply wherever one exists;
`null` means none was found, not that none was looked for. A counterfeit
objection or reply puts the offending words in the matching field and says in
`why` what is wrong with them.

Units about numbers (6, 9, 11) may add `figures:` with the numbers a slide would
need, each with its own source.

## How well it was checked

`checked` is the **lowest** level among the quotations in the entry.

| Level | Meaning |
|---|---|
| `text` | Found, word for word, in one of the two course books (the local text files; see below). Give line numbers. |
| `page` | You opened the source itself (or a full transcription of it) and found the words there. Give the URL and where on the page. |
| `summary` | The wording matches what a web search reported, but you could not open a page that contains it. |
| `memory` | From recall only. Use sparingly, and never for a `current` entry. |

Be honest about the level. An entry marked `page` that turns out to be `summary`
costs more than one marked `summary` from the start. If a famous line turns out
to be misquoted or apocryphal ("Elementary, my dear Watson"), drop it or record
the true wording and say so in `why`.

### Sources that can be opened from the course environment

Fetch with `curl -sL -A 'ArgumentMapsCourseSlides/1.0 (https://github.com/brendanpshea/argument_maps)'`.
Save downloads under the scratchpad, never in the repository, and search them
with `grep`. Be gentle: one request at a time per site, and a pause after any
`429`.

| Site | What works |
|---|---|
| `www.gutenberg.org` | Plain text of public-domain books: `/cache/epub/<id>/pg<id>.txt`; search at `/ebooks/search/?query=…`. The best source for anything before about 1928. |
| `en.wikisource.org` | Speeches, court opinions, older essays: `/w/index.php?title=<Page_title>&action=raw`. The search API is often rate-limited; guess titles or find them by web search. |
| `en.wikiquote.org` | Film, television and book quotations, and sourced quotations by person: `/w/index.php?title=<Page_title>&action=raw`. Use only quotations the page gives a source for, and record that source. Counts as `page`, with "via Wikiquote" in `checked_against`. |
| `www.supremecourt.gov` | Opinions from about 2000 on as PDF (`pdftotext` is installed). |
| `archive.org` | Search works (`/advancedsearch.php?…&output=json`); full-text downloads may be redirected to hosts that are not allowed. Try, and move on if blocked. |
| `en.wikipedia.org` | For finding the primary source and checking facts and figures: `/w/index.php?title=<Page_title>&action=raw`. A quotation found only here is `summary`, not `page`. |
| `www.presidency.ucsb.edu` | Speeches, debates and statements by presidents and candidates, to the present. |
| `api.oyez.org` | Supreme Court cases as JSON (`/cases/<term>/<docket>`), with links to oral-argument transcripts. |
| `www.govinfo.gov` | Congressional hearings and the Congressional Record. |
| `pmc.ncbi.nlm.nih.gov`, `arxiv.org` | Open-access papers. |
| `theconversation.com` | Academics writing short pieces on current issues. |
| `www.pewresearch.org`, `ourworldindata.org` | Polling methods and figures. |
| `text.npr.org` | Plain-text news. |
| Web search | Finds things and reports wording, but cannot open pages. On its own it supports only `summary`. |

Allowed but refusing automated requests when last tried: `www.imdb.com`, `www.britannica.com` and `www.procon.org` (ProCon), `www.hhs.gov`, `opentodebate.org`; `www.courtlistener.com` needs an account.

### The two course books

Plain-text extractions of Cahn, *Exploring Philosophy*, and Salmon,
*Introduction to Logic and Critical Thinking*, are kept on the working machine
only. **They are copyrighted. Never copy them into the repository.** A pool
entry may carry a short quotation and a citation, nothing more. Page breaks and
publisher notices interrupt the text, so a quotation may need rejoining; say so
in `checked_against`.

## When the file is done

Report, in a few lines: how many entries at each checking level; the three best
finds; which of the unit's planned stories (see `course/PLAN.md`) you could and
could not confirm wording for; and anything in this brief that was unclear.
