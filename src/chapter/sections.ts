import type { DeckSlide } from '../diagram/deck';

/** A run of slides under one heading. `outcome` is the outcome the heading names (from 1), if it names one. */
export interface SectionPlan {
  kind: 'lecture' | 'intro' | 'outcome' | 'together' | 'review';
  outcome?: number;
  /** Positions in the list of slides given, in order. */
  slides: number[];
}

/**
 * Groups a lecture's slides (in their order) into the chapter's sections: an introduction, one section for each
 * outcome, "Putting it together" for closing slides that practise several outcomes, and a review.
 *
 * Every heading appears at most once, and outcomes appear in number order. Lectures weave outcomes together, so a slide may
 * sit in another outcome's section: the breaks between sections are placed where the most slides (those serving just one
 * outcome) fall under their own heading.
 */
export function planSections(slides: Pick<DeckSlide, 'tags'>[]): SectionPlan[] {
  const isCheck = (i: number) => slides[i].tags.some((t) => t.role === 'check');
  const outcomesAt = slides.map((s) => new Set(s.tags.flatMap((t) => t.outcomes)));
  const single = slides.map((_, i) => (outcomesAt[i].size === 1 && !isCheck(i) ? [...outcomesAt[i]][0] : undefined));
  const first = single.findIndex((n) => n !== undefined);
  // A deck with no outcome tags has nothing to group by: one section.
  if (first < 0) return slides.length ? [{ kind: 'lecture', slides: slides.map((_, i) => i) }] : [];
  const last = single.reduce<number>((at, n, i) => (n === undefined ? at : i), first);

  // best[i]: the best way to cut slides first..i, ending inside section `n`; a section for n starts at a slide for n alone,
  // except the first section, which starts wherever the outcomes do.
  type Plan = { fit: number; starts: { outcome: number; at: number }[] };
  const outcomes = [...new Set(single.filter((n): n is number => n !== undefined))].sort((a, b) => a - b);
  let best = new Map<number, Plan>();
  for (let i = first; i <= last; i++) {
    const next = new Map<number, Plan>();
    for (const n of outcomes) {
      let plan = best.get(n);
      if (single[i] === n) {
        for (const [m, before] of best) {
          if (m < n && (!plan || before.fit > plan.fit)) plan = { fit: before.fit, starts: [...before.starts, { outcome: n, at: i }] };
        }
      }
      if (i === first) plan = { fit: 0, starts: [{ outcome: n, at: i }] };
      if (plan) next.set(n, { fit: plan.fit + (single[i] === n ? 1 : 0), starts: plan.starts });
    }
    best = next;
  }
  const { starts } = [...best.values()].reduce((a, b) => (b.fit > a.fit ? b : a));

  const range = (from: number, to: number) => Array.from({ length: to - from }, (_, k) => from + k);
  // After the last slide for one outcome: slides for several outcomes, then (from the first check or framing slide) the review.
  const reviewAt = slides.findIndex((_, i) => i > last && (isCheck(i) || outcomesAt[i].size === 0));
  const end = reviewAt < 0 ? slides.length : reviewAt;
  const plans: SectionPlan[] = [
    { kind: 'intro', slides: range(0, first) },
    ...starts.map(({ outcome, at }, k): SectionPlan => ({ kind: 'outcome', outcome, slides: range(at, starts[k + 1]?.at ?? last + 1) })),
    { kind: 'together', slides: range(last + 1, end) },
    { kind: 'review', slides: range(end, slides.length) },
  ];
  return plans.filter((p) => p.slides.length);
}
