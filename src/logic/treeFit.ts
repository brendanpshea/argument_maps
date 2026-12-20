/**
 * Fitting a truth tree to a narrow screen. The tree is drawn at the first size, in these steps, at which it fits the width it has; if even the
 * smallest does not fit it scrolls sideways. The text never goes below `MIN_FONT` px. From `WORDS_OFF` the starting lines' quoted wording is
 * left out (the argument is written out in full above the tree).
 */
export interface FitLevel {
  /** Text size in px. */
  font: number;
  /** Horizontal padding of a line, and the space between the arms of a fork, in px. */
  pad: number;
  gap: number;
}

export const FIT_LEVELS: FitLevel[] = [
  { font: 15.5, pad: 8, gap: 8 },
  { font: 14.5, pad: 6, gap: 6 },
  { font: 14, pad: 5, gap: 4 },
  { font: 13, pad: 4, gap: 3 },
  { font: 12, pad: 2, gap: 0 },
];
export const MIN_FONT = 12;
/** The first level that leaves out the quoted wording. */
export const WORDS_OFF = 2;

/** `widths[i]` is the tree's natural width at level i. The first level that fits `avail`; if none, the smallest, flagged as overflowing. */
export function chooseLevel(widths: number[], avail: number): { level: number; overflow: boolean } {
  const i = widths.findIndex((w) => w <= avail + 0.5);
  return i >= 0 ? { level: i, overflow: false } : { level: Math.max(0, widths.length - 1), overflow: true };
}

export interface Span {
  left: number;
  right: number;
}

/**
 * The scroll position (px from the left) of a tree `contentW` wide in a window `viewW` wide. `focus` is what must be seen (the newest lines, or
 * the path to close); `trunk` is the first lines. Where the trunk and the focus fit in the window together, both are shown; otherwise the
 * focus is centred. The result is always within the scrollable range.
 */
export function scrollTarget(viewW: number, contentW: number, focus: Span, trunk: Span): number {
  const max = Math.max(0, contentW - viewW);
  const margin = 8;
  const both = { left: Math.min(focus.left, trunk.left), right: Math.max(focus.right, trunk.right) };
  const span = both.right - both.left + 2 * margin <= viewW ? both : focus;
  const x = (span.left + span.right) / 2 - viewW / 2;
  return Math.min(max, Math.max(0, Math.round(x)));
}
