import type { OutcomeTag } from './deck';

/** An outcome's text cut to a short phrase: up to the first colon, comma, semicolon or full stop, or about 60 characters. */
export function shortOutcome(text: string): string {
  const plain = text.replace(/\s+/g, ' ').trim();
  const cut = plain.search(/[:;,]|\.(\s|$)/);
  const head = (cut > 0 ? plain.slice(0, cut) : plain).trim();
  if (head.length <= 60) return head;
  const clipped = head.slice(0, 60).replace(/\s+\S*$/, '');
  return `${clipped}…`;
}

/** The outcomes a slide is tagged with, in order, once each (none for a framing slide). */
export const outcomesOf = (tags: OutcomeTag[]): number[] => [...new Set(tags.flatMap((t) => t.outcomes))].sort((a, b) => a - b);

/**
 * The quiet line that says what a slide is for: "Outcome 2 of 4 · Break an invalid step with a counterexample", or
 * "Outcomes 1, 2, 3" for a slide that serves several. Null for a slide with no outcome (`none`, or untagged).
 * `outcomes` is the lecture's numbered list (empty if it has none, then only the number is given).
 */
export function outcomeLabel(tags: OutcomeTag[], outcomes: string[]): string | null {
  const ns = outcomesOf(tags);
  if (!ns.length) return null;
  if (ns.length > 1) return `Outcomes ${ns.join(', ')}`;
  const n = ns[0];
  const text = outcomes[n - 1];
  const of = outcomes.length ? ` of ${outcomes.length}` : '';
  return text ? `Outcome ${n}${of} · ${shortOutcome(text)}` : `Outcome ${n}${of}`;
}
