import data from 'virtual:course';

// The course manifest (course/course.yaml), checked and bundled at build time by
// scripts/courseManifestPlugin.ts, like the lessons.
export const course = data.course;

/** A deck's title (its first `# Heading`), by deck id. */
export const deckTitle = (id: string): string => data.deckTitles[id] ?? id;

/** The pages for a deck, relative to either page of the site (index.html and slides.html sit side by side). */
export const deckLinks = (id: string) => ({
  slides: `slides.html?deck=${encodeURIComponent(id)}`,
  /** The lecture as a chapter: one accessible page with everything on the slides and the reading. */
  chapter: `chapter.html?deck=${encodeURIComponent(id)}`,
  handout: `slides.html?deck=${encodeURIComponent(id)}&handout`,
  pdf: `handouts/${encodeURIComponent(id)}.pdf`,
});

const courseActivities = new Set(course.units.flatMap((u) => (u.activity ? [u.activity] : [])));
export const isCourseActivity = (lessonId: string) => courseActivities.has(lessonId);

export { isBuilt, isStarted, type Course, type Unit, type Lecture } from './schema';
