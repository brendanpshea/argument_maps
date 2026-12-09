import sources from 'virtual:lesson-sources';
import imageUrls from 'virtual:lesson-images';
import { compileLesson } from './compile';
import type { Lesson } from '../model/types';

// Lessons are bundled at build time, so the app (and any SCORM package built
// from it) never fetches anything at runtime. The virtual module holds every
// lessons/*.yaml, or in a SCORM build just the one lesson being packaged
// (see scripts/lessonSourcesPlugin.ts). Pictures come the same way: only those
// the bundled lessons use. The plugin leaves out a picture whose file is missing,
// so the compiler rejects the lesson, naming the picture.
export const lessons: Lesson[] = Object.entries(sources)
  .map(([file, src]) => compileLesson(src, file, { images: Object.keys(imageUrls) }))
  .sort((a, b) => a.title.localeCompare(b.title));

export const findLesson = (id: string) => lessons.find((l) => l.id === id);

/** The URL of a lesson picture (by its file name in lessons/images/). */
export const imageUrl = (src: string): string => imageUrls[src];
