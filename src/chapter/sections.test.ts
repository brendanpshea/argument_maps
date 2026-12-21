import { describe, expect, it } from 'vitest';
import type { OutcomeRole } from '../diagram/deck';
import { buildDeck } from '../diagram/deck';
import { planSections } from './sections';

const slide = (outcomes: number[], role: OutcomeRole = 'teach') => ({ tags: [{ outcomes, role }] });
const none = slide([], 'none' as OutcomeRole);
const shape = (plans: ReturnType<typeof planSections>) => plans.map((p) => `${p.outcome ?? p.kind}:${p.slides.length}`);

describe('chapter sections', () => {
  it('gives an introduction, the outcomes in order, closing practice and a review', () => {
    expect(shape(planSections([none, slide([1]), slide([2]), slide([1, 2], 'practice'), none, slide([1, 2], 'check')]))).toEqual(['intro:1', '1:1', '2:1', 'together:1', 'review:2']);
  });
  it('keeps a slide for another outcome inside the section it interrupts', () => {
    expect(shape(planSections([slide([1]), slide([2]), slide([1]), slide([1, 2]), slide([1]), slide([2]), slide([2])]))).toEqual(['1:5', '2:2']);
  });
  it('does not skip an outcome because a later one is mentioned early', () => {
    expect(shape(planSections([slide([1]), slide([3]), slide([2]), slide([2]), slide([3]), slide([3])]))).toEqual(['1:2', '2:2', '3:2']);
  });
  it('starts with outcome 1 even if the first slide serves a later one', () => {
    expect(shape(planSections([slide([2]), slide([1]), slide([1]), slide([2])]))).toEqual(['1:3', '2:1']);
  });
  it('makes one section of a deck without outcomes', () => {
    expect(shape(planSections([{ tags: [] }, { tags: [] }]))).toEqual(['lecture:2']);
    expect(planSections([])).toEqual([]);
  });

  const decks = import.meta.glob(['../../decks/*.md', '!../../decks/README.md'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
  it.each(Object.entries(decks).map(([path, source]) => [path.split('/').pop()!, source]))('%s: every slide once, in order, under headings that never repeat', (id, source) => {
    const deck = buildDeck(id.replace('.md', ''), source, () => undefined, () => '');
    const slides = deck.slideInfo.filter((s) => !s.generated);
    const plans = planSections(slides);
    expect(plans.flatMap((p) => p.slides)).toEqual(slides.map((_, i) => i));
    const named = plans.flatMap((p) => p.outcome ?? []);
    expect(named).toEqual([...new Set(named)].sort((a, b) => a - b));
    if (deck.outcomes.length) expect(named).toEqual(deck.outcomes.map((_, i) => i + 1));
  });
});
