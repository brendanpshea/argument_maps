import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { deckTitle, loadCourse } from '../../scripts/courseManifestPlugin';
import { checkCourse, isBuilt, isStarted } from './schema';

const root = join(import.meta.dirname, '..', '..');

describe('course/course.yaml', () => {
  const { course, errors, deckTitles } = loadCourse(root);

  it('is valid and names only decks and lessons that exist', () => {
    expect(errors).toEqual([]);
    expect(course).toBeDefined();
  });

  it('has twelve units, unit 1 built', () => {
    expect(course!.units).toHaveLength(12);
    expect(isBuilt(course!.units[0])).toBe(true);
  });

  it('finds every deck title', () => {
    expect(deckTitles['01a-what-is-an-argument']).toBe('1A · What Is an Argument?');
  });
});

describe('isStarted', () => {
  it('is true once a unit has one deck, before it is built', () => {
    const unit = { number: 3, title: 'U', summary: 'S', lectures: [{ title: 'A', deck: 'd' }, { title: 'B' }] };
    expect(isStarted(unit)).toBe(true);
    expect(isBuilt(unit)).toBe(false);
    expect(isStarted({ ...unit, lectures: [{ title: 'A' }] })).toBe(false);
  });
});

describe('checkCourse', () => {
  const unit = (n: number, extra = {}) => ({ number: n, title: 'U', summary: 'S', lectures: [{ title: 'L' }], ...extra });
  const base = { site: 'S', title: 'T', author: 'A', license: 'L', licenseUrl: 'https://example.org/l', description: 'D' };
  const existing = { lessons: ['a'], decks: ['d'] };

  it('accepts a course with unbuilt units', () => {
    expect(checkCourse({ ...base, units: [unit(1), unit(2)] }, existing).errors).toEqual([]);
  });

  it('names a missing deck or lesson', () => {
    const { errors } = checkCourse(
      { ...base, units: [unit(1, { lectures: [{ title: 'L', deck: 'nope' }], activity: 'gone' })], samples: { decks: ['d', 'd'] } },
      existing,
    );
    expect(errors).toEqual([
      'units[0] (unit 1).lectures[0]: there is no deck "nope" (expected decks/nope.md)',
      'units[0] (unit 1).activity: there is no lesson with id "gone" in lessons/',
      'samples.decks[1]: deck "d" is listed more than once',
    ]);
  });

  it('checks unit numbering and unknown fields', () => {
    expect(checkCourse({ ...base, units: [unit(2)] }, existing).errors[0]).toMatch(/expected 1/);
    expect(checkCourse({ ...base, units: [unit(1, { activty: 'a' })] }, existing).errors[0]).toMatch(/activty/);
  });
});

describe('deckTitle', () => {
  it('skips headings in code blocks', () => {
    expect(deckTitle('```argmap\n# not this\n```\n# Real', 'x')).toBe('Real');
    expect(deckTitle('no heading', 'x')).toBe('x');
  });
});
