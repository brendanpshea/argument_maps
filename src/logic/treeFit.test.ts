import { describe, expect, it } from 'vitest';
import { FIT_LEVELS, MIN_FONT, chooseLevel, scrollTarget } from './treeFit';

describe('tree fit', () => {
  it('uses the largest size that fits', () => {
    expect(chooseLevel([500, 420, 380, 340, 300], 400)).toEqual({ level: 2, overflow: false });
    expect(chooseLevel([300, 280], 400)).toEqual({ level: 0, overflow: false });
  });
  it('scrolls only when even the smallest size does not fit', () => {
    expect(chooseLevel([900, 800, 700, 650, 600], 350)).toEqual({ level: 4, overflow: true });
  });
  it('never goes below the minimum text size', () => {
    expect(Math.min(...FIT_LEVELS.map((l) => l.font))).toBeGreaterThanOrEqual(MIN_FONT);
  });
  it('centres the newest lines, clamped to the scroll range', () => {
    expect(scrollTarget(350, 700, { left: 500, right: 600 }, { left: 0, right: 50 })).toBe(350);
    expect(scrollTarget(350, 700, { left: 0, right: 100 }, { left: 0, right: 50 })).toBe(0);
  });
  it('keeps the trunk in view when it fits with the newest lines', () => {
    expect(scrollTarget(350, 700, { left: 150, right: 250 }, { left: 40, right: 140 })).toBe(0);
  });
});
