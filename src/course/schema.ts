import { z } from 'zod';

/**
 * The course manifest (`course/course.yaml`): the site's single source of truth for
 * the course title, the units in order, and which decks and lessons belong to each.
 */

const id = z.string().regex(/^[\w-]+$/, 'ids are letters, digits, - and _');

export const lectureSchema = z.strictObject({
  title: z.string().min(1),
  /** A deck in decks/ (file name without .md). Left out until the deck is written. */
  deck: id.optional(),
});

export const unitSchema = z.strictObject({
  number: z.number().int().positive(),
  title: z.string().min(1),
  summary: z.string().min(1),
  lectures: z.array(lectureSchema).min(1),
  /** A lesson id from lessons/. Left out until the activity is written. */
  activity: id.optional(),
});

export const courseSchema = z.strictObject({
  /** The tool's name, shown small above the course title. */
  site: z.string().min(1),
  title: z.string().min(1),
  /** Who wrote the course; shown on the site and on every deck's title slide. */
  author: z.string().min(1),
  /** The licence for the course materials: its short name and the page that states it. */
  license: z.string().min(1),
  licenseUrl: z.url(),
  description: z.string().min(1),
  units: z.array(unitSchema).min(1),
  samples: z
    .strictObject({ lessons: z.array(id).default([]), decks: z.array(id).default([]) })
    .default({ lessons: [], decks: [] }),
});

export type Course = z.infer<typeof courseSchema>;
export type Unit = z.infer<typeof unitSchema>;
export type Lecture = z.infer<typeof lectureSchema>;

/** A unit counts as built once it has its activity and a deck for every lecture. */
export const isBuilt = (unit: Unit) => !!unit.activity && unit.lectures.every((l) => l.deck);

/** A unit is shown in full, with "Coming" on its missing parts, once any part of it exists. */
export const isStarted = (unit: Unit) => !!unit.activity || unit.lectures.some((l) => l.deck);

/**
 * Parses a manifest and checks it against what exists: every deck and lesson it names must be
 * there, unit numbers must run 1, 2, 3… in order, and nothing may be listed twice.
 * Returns the course, or the list of problems (each a sentence naming the field).
 */
export function checkCourse(
  raw: unknown,
  existing: { lessons: Iterable<string>; decks: Iterable<string> },
): { course: Course; errors: [] } | { course?: undefined; errors: string[] } {
  const parsed = courseSchema.safeParse(raw);
  if (!parsed.success) {
    return { errors: parsed.error.issues.map((i) => `${i.path.join('.') || '(top level)'}: ${i.message}`) };
  }
  const course = parsed.data;
  const lessons = new Set(existing.lessons);
  const decks = new Set(existing.decks);
  const errors: string[] = [];
  const seenDecks = new Set<string>();
  const seenLessons = new Set<string>();
  const useDeck = (deck: string, where: string) => {
    if (!decks.has(deck)) errors.push(`${where}: there is no deck "${deck}" (expected decks/${deck}.md)`);
    if (seenDecks.has(deck)) errors.push(`${where}: deck "${deck}" is listed more than once`);
    seenDecks.add(deck);
  };
  const useLesson = (lesson: string, where: string) => {
    if (!lessons.has(lesson)) errors.push(`${where}: there is no lesson with id "${lesson}" in lessons/`);
    if (seenLessons.has(lesson)) errors.push(`${where}: lesson "${lesson}" is listed more than once`);
    seenLessons.add(lesson);
  };
  course.units.forEach((unit, i) => {
    const where = `units[${i}] (unit ${unit.number})`;
    if (unit.number !== i + 1) errors.push(`${where}: units must be numbered 1, 2, 3… in order; expected ${i + 1}`);
    unit.lectures.forEach((l, j) => l.deck && useDeck(l.deck, `${where}.lectures[${j}]`));
    if (unit.activity) useLesson(unit.activity, `${where}.activity`);
  });
  course.samples.lessons.forEach((l, i) => useLesson(l, `samples.lessons[${i}]`));
  course.samples.decks.forEach((d, i) => useDeck(d, `samples.decks[${i}]`));
  return errors.length ? { errors } : { course, errors: [] };
}
