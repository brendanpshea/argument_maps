import type { Deck, OutcomeRole } from './deck';

/** One learning outcome and how many slides teach, model, practise and check it. */
export interface OutcomeRow {
  /** The outcome's number, from 1. */
  outcome: number;
  text: string;
  teach: number;
  model: number;
  practice: number;
  check: number;
}

export interface DeckProblem {
  level: 'error' | 'warning';
  /** The slide it is about (from 1), if any. */
  slide?: number;
  message: string;
}

/** What `<!-- outcome: … -->` tags promise: see decks/README.md, "Teaching to the outcomes". */
export const MAX_SLIDES = 40;
const MAX_WORDS_ON_SLIDE = 120;
const MAX_WORDS_TEXT_ONLY = 70;
const MAX_WORDS_BELOW_VISUAL = 26;
export const MAX_SLIDES_WITHOUT_VISUAL = 2;

/** Phrases in a `Q:` question that only make sense with other people in the room. */
const OTHERS_PRESENT = /\bpartners?\b|\bneighbou?rs?\b|person next to you|\bin pairs\b|with a pair\b|your group\b|\bin groups\b|as a class\b|with a classmate|\bturn to\b/i;

/** Does the deck teach to its stated outcomes? A table of counts per outcome, and the problems found. */
export function reportDeck(deck: Deck): { rows: OutcomeRow[]; problems: DeckProblem[] } {
  // Errors found while building the slides (groups pictures, passages, citations).
  const problems: DeckProblem[] = deck.errors.map((e) => ({ level: 'error' as const, slide: e.slide, message: e.message }));
  const slides = deck.slideInfo;
  if (!deck.outcomes.length) {
    return { rows: [], problems: [...problems, { level: 'warning', message: 'no outcome tags' }] };
  }

  // Slides per outcome and role.
  const bySlide = (outcome: number, role: OutcomeRole) =>
    slides.filter((s) => s.tags.some((t) => t.role === role && t.outcomes.includes(outcome))).map((s) => s.index);
  const rows: OutcomeRow[] = deck.outcomes.map((text, i) => {
    const n = i + 1;
    return { outcome: n, text, teach: bySlide(n, 'teach').length, model: bySlide(n, 'model').length, practice: bySlide(n, 'practice').length, check: bySlide(n, 'check').length };
  });

  for (const row of rows) {
    const label = `outcome ${row.outcome} (${row.text})`;
    if (!row.teach) problems.push({ level: 'error', message: `${label} has no teach slide` });
    if (row.model < 2) problems.push({ level: 'error', message: `${label} has ${row.model === 0 ? 'no model slide' : 'only 1 model slide'} (needs 2)` });
    if (!row.practice) problems.push({ level: 'error', message: `${label} has no practice slide` });
    if (!row.check) problems.push({ level: 'error', message: `${label} has no check slide` });
    const models = bySlide(row.outcome, 'model');
    const practices = bySlide(row.outcome, 'practice');
    if (models.length >= 2 && practices.length && practices[0] < models[1]) {
      problems.push({
        level: 'error',
        slide: practices[0],
        message: `outcome ${row.outcome}: the first practice slide comes before the second model slide (slide ${models[1]})`,
      });
    }
  }

  for (const slide of slides) {
    if (!slide.tags.length) problems.push({ level: 'error', slide: slide.index, message: 'slide has no outcome tag (use <!-- outcome: none --> for a framing slide)' });
    for (const tag of slide.tags) {
      if (tag.role === 'invalid') {
        problems.push({ level: 'error', slide: slide.index, message: `cannot read the tag "<!-- outcome: ${tag.raw} -->" (use numbers then teach, model, practice or check; or none)` });
        continue;
      }
      for (const n of tag.outcomes) {
        if (n < 1 || n > deck.outcomes.length) {
          problems.push({ level: 'error', slide: slide.index, message: `tag names outcome ${n}, but the deck has ${deck.outcomes.length} outcome${deck.outcomes.length === 1 ? '' : 's'}` });
        }
      }
    }
  }

  // Questions that need other people in the room; online students answer alone.
  let q = 0;
  for (const slide of slides) {
    for (let k = 0; k < slide.questions; k++, q++) {
      const match = deck.questions[q]?.match(OTHERS_PRESENT);
      if (match) {
        problems.push({ level: 'error', slide: slide.index, message: `Q${q + 1} assumes other people are present ("${match[0]}"); online students work alone` });
      }
    }
  }

  // Runs of slides with nothing to look at (framing slides are skipped).
  let run: number[] = [];
  const endRun = () => {
    if (run.length > MAX_SLIDES_WITHOUT_VISUAL) {
      problems.push({ level: 'warning', slide: run[MAX_SLIDES_WITHOUT_VISUAL], message: `${run.length} slides in a row without a visual (slides ${run[0]}–${run[run.length - 1]})` });
    }
    run = [];
  };
  for (const slide of slides) {
    if (slide.tags.length && slide.tags.every((t) => t.role === 'none')) continue;
    if (slide.visual) endRun();
    else run.push(slide.index);
  }
  endRun();

  // Busy slides: a slide is read in a few seconds; the detail belongs in the Reading.
  for (const slide of slides) {
    if (slide.generated) continue;
    if (slide.labels) {
      problems.push({ level: 'warning', slide: slide.index, message: `${slide.labels} run-in label${slide.labels === 1 ? '' : 's'} ("**Label:** text") on the slide or in its Reading: write a sentence with the key term inside it` });
    }
    if (slide.wordsBelow > MAX_WORDS_BELOW_VISUAL) {
      problems.push({ level: 'warning', slide: slide.index, message: `${slide.wordsBelow} words of commentary under the visual (keep it to one sentence, about ${MAX_WORDS_BELOW_VISUAL} words; the rest goes in the Reading)` });
    }
    const practice = slide.tags.some((t) => t.role === 'check' || t.role === 'practice');
    if (!slide.visual && !practice && slide.words > MAX_WORDS_TEXT_ONLY) {
      problems.push({ level: 'warning', slide: slide.index, message: `${slide.words} words on a text-only slide (more than ${MAX_WORDS_TEXT_ONLY} is busy: cut it to the one point, use a table, or split it)` });
      continue;
    }
    if (slide.words <= MAX_WORDS_ON_SLIDE) continue;
    if (slide.tags.every((t) => t.role === 'none' || t.role === 'check' || t.role === 'practice')) continue;
    problems.push({ level: 'warning', slide: slide.index, message: `${slide.words} words on the slide (more than ${MAX_WORDS_ON_SLIDE} is busy: move commentary to the Reading)` });
  }

  const written = slides.filter((s) => !s.generated).length;
  if (written > MAX_SLIDES) problems.push({ level: 'warning', message: `${written} slides; more than ${MAX_SLIDES} is too long for one lecture` });

  problems.sort((a, b) => (a.level === b.level ? 0 : a.level === 'error' ? -1 : 1) || (a.slide ?? 0) - (b.slide ?? 0));
  return { rows, problems };
}
