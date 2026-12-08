import sources from 'virtual:lesson-sources';
import { compileLesson } from './compile';
import type { Lesson } from '../model/types';

// Lessons are bundled at build time, so the app (and any SCORM package built
// from it) never fetches anything at runtime. The virtual module holds every
// lessons/*.yaml, or in a SCORM build just the one lesson being packaged
// (see scripts/lessonSourcesPlugin.ts).
export const lessons: Lesson[] = Object.entries(sources)
  .map(([file, src]) => compileLesson(src, file))
  .sort((a, b) => a.title.localeCompare(b.title));

export const findLesson = (id: string) => lessons.find((l) => l.id === id);
