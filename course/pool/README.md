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
  are written by the main session, not collected here. The one exception is the
  block of course-written arguments on current issues at the end of each file;
  see "Course-written entries" below.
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

Many of the best are arguments to criticize; some are good arguments. Say which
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

## Course-written entries

Each file ends with a block of arguments **written for the course** on current
(2015 on) issues, after the rule in `course/PLAN.md` that current issues may use
arguments we write ourselves. They represent how people really reason about an
issue; nobody said them.

- **Never a quotation.** On a slide a course-written passage is never in
  quotation marks, never attributed to a person, organization or publication,
  and the teacher Note says "Written for the course". The text sits in
  `passage:`, not `quote:`, so it cannot be mistaken for one.
- **How they are marked.** `author: course` and `checked: written` (a level
  that means "nothing to check against": there is no source). `era: current`;
  `year` is the year written; `work` names the voice (a letter to a local paper,
  a manager's email), not a real publication. No `where`, `checked_against`,
  `quote`, `paraphrase`, `reconstructed` or `context`: the passage carries its
  own setting.
- **Extra fields.** `topic` (a short slug; see the ledger below); `stance`
  (`for`, `against` or `neutral`) and, when it is for or against, the
  `proposition` it is for or against; `contested: true` for political or moral
  issues; `quality` (`good`, `mixed` or `flawed`: flawed means a tempting but
  bad argument, and `why` says what is wrong); `domain`; `length: long` and
  `words` for the longer mapping passages. `use` is one of `worked example`,
  `practice`, `activity` or `check`, matching the deck's Model, Practice,
  activity and Check steps.
- **Numbers.** Either none, or plainly illustrative inside the passage ("suppose
  a survey of 400…", "say it costs $90"), with a `figures:` line saying so. Never
  a figure that reads like a real finding, and never a real study, agency,
  company, person or publication.
- **People.** Mostly unnamed ("my son", "our manager"). Where a name helps, an
  ordinary first name, varied across cultures, with an even mix of men's and
  women's names; never a public figure. Avoid Maya, Mia, Priya, Alex and Sam,
  which are overused elsewhere.
- **Balance.** On contested issues, give each side comparable numbers of
  arguments of comparable quality: a counterfeit on one side should usually be
  paired with one on the other (the `why` field names the pair).
- **Variety.** A topic may appear in at most two units, counting every entry
  in the pool and the finished decks and activities, and when it appears twice
  the two entries make different points. No two entries in one unit share a
  topic. Topics already used heavily (social media and teenagers, school start
  times, the minimum wage) are not reused. Check the ledger before adding.

## Topic ledger

Every issue topic in the pool, with the units that use it. "Existing entries"
covers real-world entries on live issues (fiction, and philosophy without a
current issue, are left out) plus the finished decks and activities;
"Course-written" covers the block above. Update it when you add an entry.

| Topic | Domain | Existing entries (pool, decks, activities) | Course-written |
|---|---|---|---|
| abortion | – | u02, u08, u12 | – |
| afghanistan-withdrawal | – | u05 | – |
| ai-and-jobs | – | u12 | – |
| ai-extinction-risk | – | u07, deck 1 | – |
| ai-generated-art | arts and culture | – | u08 |
| ai-health-advice | technology and AI | – | u07 |
| ai-regulation | technology and AI | u03 | u11 |
| ai-training-copyright | – | u08 | – |
| ai-writing-detectors | education (school) | – | u03, u10 |
| airport-expansion | transport | – | u09 |
| alcohol-minimum-pricing | public health | – | u09 |
| animal-moral-status | – | u12 | – |
| anthem-protests | – | u02 | – |
| assisted-dying | health and medicine | – | u02, u12 |
| asteroid-defence | space | – | u11 |
| bank-fraud-alerts | economics and personal finance | – | u11 |
| blood-pressure | health and medicine | – | u02 |
| bottle-deposit-schemes | environment | – | u02 |
| brake-pads | consumer choices | – | u03 |
| breakfast-clubs | education (school) | – | u09 |
| breast-screening | – | u11 | – |
| bridge-closures | local government | – | u07 |
| bus-franchising | transport | – | u07 |
| bus-punctuality | transport | – | u10 |
| business-red-tape | work and business | – | u07 |
| buying-used-cars | consumer choices | – | u04 |
| cameras-in-court | law and courts | – | u02 |
| campus-food-prices | education (college) | – | u06 |
| campus-free-speech | – | u12 | – |
| can-ai-understand | – | u03 | – |
| cash-acceptance | economics and personal finance | – | u03 |
| cctv-cameras | policing | – | u09 |
| chemtrails | – | u10 | – |
| choosing-a-degree | education (college) | – | u05 |
| cinema-attendance | arts and culture | – | u10 |
| civil-disobedience | – | u12 | – |
| climate-science-consensus | – | u07 | – |
| clinical-trial-volunteers | science and research | – | u06 |
| college-athlete-pay | – | u12 | – |
| community-garden | local government | – | u03 |
| compulsory-school-sport | education (school) | – | u09 |
| compulsory-voting | politics and government | – | u04 |
| congestion-charging | transport | – | u01, u02 |
| conscientious-objection | religion and ethics | – | u12 |
| conspiracy-theories | – | u10 | – |
| contraceptive-pill-scare | – | u11 | – |
| cot-death-statistics | – | u11 | – |
| credit-scores | economics and personal finance | – | u08 |
| cruise-ship-limits | international affairs | – | u05 |
| cryptocurrency-investing | economics and personal finance | – | u04, u07 |
| cycle-helmet-laws | transport | – | u11 |
| cycle-lanes | transport | – | u06 |
| deepfake-evidence | technology and AI | – | u04 |
| degree-requirements | work and business | – | u04 |
| detox-products | health and medicine | – | u10 |
| diagnosing-tiredness | health and medicine | – | u10 |
| dogs-on-beaches | animals | – | u01 |
| drinking-age | – | u03 | – |
| driverless-taxis | technology and AI | – | u07 |
| drone-rules | technology and AI | – | u08 |
| drug-testing-athletes | – | activities | – |
| dynamic-ticket-pricing | arts and culture | – | u05 |
| e-bikes-on-trails | environment | – | u02 |
| earthquake-retrofitting | local government | – | u11 |
| electric-cars | energy and climate | – | u06, u09 |
| empty-homes-tax | housing | – | u08 |
| energy-drinks-for-children | public health | – | u05 |
| equipment-replacement | work and business | – | u02 |
| esports-in-schools | internet and gaming | – | u08 |
| exam-grading | education (school) | – | u10 |
| extended-warranties | consumer choices | – | u11 |
| facial-recognition-policing | privacy | – | u11 |
| factory-quality-checks | work and business | – | u06 |
| fare-free-buses | transport | – | u09 |
| faster-than-light-neutrinos | – | u10 | – |
| ferry-cancellations | transport | – | u04 |
| fifteen-minute-cities | local government | – | u10, u12 |
| film-piracy | arts and culture | – | u12 |
| firing-a-coach | sport | – | u02 |
| flight-connections | transport | – | u11 |
| flight-delays | transport | – | u01 |
| flood-insurance | housing | – | u11 |
| food-bank-demand | economics and personal finance | – | u01 |
| food-delivery-apps | public health | – | u09 |
| food-hygiene-ratings | consumer choices | – | u04 |
| food-price-rises | economics and personal finance | – | u10 |
| food-truck-stadium | work and business | – | u03 |
| football-concussions | – | u06 | – |
| fossil-fuel-divestment | energy and climate | – | u12 |
| four-day-week | work and business | deck 1 (a four-day school week, since removed from Activity 1) | u02 |
| free-school-meals | education (school) | – | u02, u03 |
| frequent-flyer-levy | energy and climate | – | u03 |
| gambling-advertising | sport | – | u08 |
| generational-attitudes-to-work | work and business | – | u06 |
| gig-worker-status | work and business | – | u05, u08 |
| giving-to-distant-strangers | – | u02, u03, u12 | – |
| green-belt-building | housing | – | u05 |
| grill-gas-tank | family life | – | u03 |
| herbal-remedies | health and medicine | – | u09 |
| hire-e-scooters | transport | – | u01 |
| home-genetic-tests | health and medicine | – | u11 |
| home-heat-pumps | energy and climate | – | u05 |
| hormone-therapy | – | u09 | – |
| hosepipe-bans | environment | – | u04 |
| household-water-bills | economics and personal finance | – | u05 |
| immigration-levels | immigration | – | u06, u08 |
| indoor-air-quality | work and business | – | u09 |
| influencer-advertising | – | u07 | – |
| inheritance-tax | family life | – | u01 |
| intermittent-fasting | health and medicine | – | u07 |
| iran-nuclear-deal | – | u05 | – |
| job-offer-move | work and business | – | u03 |
| junk-food-advertising | public health | – | u08 |
| jury-trials | law and courts | – | u03, u10 |
| keeping-overpayments | consumer choices | – | u12 |
| lab-grown-meat | agriculture and food | – | u03 |
| learner-drivers | transport | – | u05 |
| leisure-centre-closure | local government | – | u05 |
| lgbt-employment-rights | – | u04 | – |
| library-ebook-lending | arts and culture | – | u08 |
| library-late-fines | local government | – | u01 |
| library-opening-hours | education (college) | – | u06 |
| local-food-buying | agriculture and food | – | u06 |
| loot-boxes | internet and gaming | – | u06 |
| lost-luggage | transport | – | u05 |
| lottery-jackpots | – | u11 | – |
| low-traffic-neighbourhoods | transport | – | u06, u09 |
| masks | – | u04 | – |
| mass-surveillance | – | u05 | – |
| meal-kit-subscriptions | consumer choices | – | u06 |
| meat-eating | animals | – | u02, u12 |
| meat-free-school-days | agriculture and food | – | u03 |
| medicine-risk-headlines | health and medicine | – | u11 |
| minimum-wage | – | u02, deck 1 | – |
| mining-for-battery-metals | environment | – | u12 |
| moon-landing-hoax | – | u10 | – |
| moving-out-of-cities | housing | – | u06 |
| museum-entry-charges | arts and culture | – | u01 |
| naming-suspects | media and journalism | – | u12 |
| national-civic-service | family life | – | u02 |
| neighbourhood-policing | policing | – | u10 |
| net-zero-targets | energy and climate | – | u06, u07 |
| nuclear-power | energy and climate | u02 | u07 |
| octopus-farming | animals | – | u08 |
| offshore-wind | environment | – | u10 |
| online-prize-draws | consumer choices | – | u11 |
| online-reviews | – | u06 | – |
| organ-donation-opt-out | health and medicine | – | u03, u04 |
| parcel-deliveries | consumer choices | – | u07 |
| parking-enforcement | local government | – | u04 |
| passport | travel | – | u02 |
| paying-plasma-donors | health and medicine | – | u02, u08 |
| pension-age | economics and personal finance | – | u07 |
| pharmacist-prescribing | health and medicine | – | u02 |
| pizza-dough | cooking | – | u02 |
| platform-liability | – | u08 | – |
| police-access-to-phones | – | u08 | – |
| primary-homework | education (school) | – | u02 |
| private-health-scans | health and medicine | – | u11 |
| private-school-fees-tax | education (school) | – | u08 |
| problem-of-evil | religion and ethics | deck 2 | u02 |
| processed-meat-and-cancer | – | u04 | – |
| product-recalls | work and business | – | u02 |
| prosthetics-in-sport | – | u03 | – |
| race-in-admissions | – | u02, u03 | – |
| refugee-resettlement | immigration | – | u03, u12 |
| religious-dress-at-work | religion and ethics | – | u12 |
| rent-control | housing | – | u02, u07 |
| rental-car | travel | – | u02 |
| rental-repairs | housing | – | u10 |
| research-replication | – | u04, u06 | – |
| return-to-office | work and business | – | u01 |
| rewilding-predators | animals | – | u03 |
| right-to-disconnect | work and business | – | u03 |
| school-start-times | – | u02, deck 1 | – |
| school-trip-costs | education (school) | – | u05 |
| school-uniforms | education (school) | – | u08, u09 |
| seed-oils | health and medicine | – | u07 |
| self-checkout-tills | consumer choices | – | u01 |
| sewage-in-rivers | environment | – | u01 |
| small-shop-closures | work and business | – | u01 |
| social-media-and-teens | – | u02, u03, u04, u08, u09, activities, deck 1, deck 2 | – |
| space-mining | space | – | u08 |
| space-tourism | space | – | u03 |
| speed-cameras | policing | – | u03, u09 |
| sports-betting | sport | – | u11 |
| sports-data-analysts | sport | – | u10 |
| stadium-subsidies | local government | – | u03 |
| standing-desks | work and business | – | u09 |
| startup-investing | work and business | – | u04, u11 |
| streetlight-switch-off | local government | – | u01 |
| sugar-taxes | public health | – | u02 |
| surprising-lab-results | science and research | – | u10 |
| tenancy-deposits | housing | – | u02 |
| terrorist-data-mining | – | u11 | – |
| tipping-prompts | consumer choices | – | u02 |
| tourist-taxes | local government | – | u03 |
| town-centre-parking | local government | – | u05 |
| train-or-drive | travel | – | u03 |
| travel-documents | international affairs | – | u04 |
| treatment-of-detainees | – | u02 | – |
| trophy-hunting | animals | – | u05, u12 |
| twenty-mph-limits | transport | – | u09 |
| ufos | – | u10 | – |
| university-fees-residency | education (college) | – | u04 |
| vaccines-and-autism | – | u04, u07 | – |
| value-of-a-degree | education (college) | – | u06 |
| vaping-rules | public health | – | u04, u07 |
| video-referees | sport | – | u01 |
| vitamin-c-claims | – | u07 | – |
| volunteer-club-finances | family life | – | u10 |
| voting-age | politics and government | – | u04, u05 |
| war-on-terror | – | u05 | – |
| water-fluoridation | public health | – | u07, u12 |
| wealth-tax | economics and personal finance | – | u01, u12 |
| white-lies | family life | – | u12 |
| who-psychology-studies | – | u06 | – |
| written-driving-test | travel | – | u03 |
| zoos | – | activities | – |

## When the file is done

Report, in a few lines: how many entries at each checking level; the three best
finds; which of the unit's planned stories (see `course/PLAN.md`) you could and
could not confirm wording for; and anything in this brief that was unclear.
