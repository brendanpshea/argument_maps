/** Reads the files decks are built from (lessons, course/refs.bib, decks/*.md) for the build scripts. */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildDeck, type Deck } from '../src/diagram/deck';
import { parseBibtex, type Reference } from '../src/diagram/refs';
import { compileLesson } from '../src/lesson/compile';
import type { Lesson } from '../src/model/types';

export const root = join(import.meta.dirname, '..');

export function loadLessons(): Map<string, Lesson> {
  const lessons = new Map<string, Lesson>();
  for (const file of readdirSync(join(root, 'lessons')).filter((f) => /\.ya?ml$/.test(f))) {
    const lesson = compileLesson(readFileSync(join(root, 'lessons', file), 'utf8'), file, { images: readdirSync(join(root, 'lessons', 'images')) });
    lessons.set(lesson.id, lesson);
  }
  return lessons;
}

/** course/refs.bib, or no references if the course has none. A syntax error in it stops the script. */
export function loadReferences(): Reference[] {
  const path = join(root, 'course', 'refs.bib');
  return existsSync(path) ? parseBibtex(readFileSync(path, 'utf8')) : [];
}

/** Every deck in decks/, built. */
export function loadDecks(pngPath?: (id: string, index: number) => string): { file: string; deck: Deck }[] {
  const lessons = loadLessons();
  const references = loadReferences();
  return readdirSync(join(root, 'decks'))
    .filter((f) => f.endsWith('.md') && f !== 'README.md')
    .map((file) => {
      const id = file.replace(/\.md$/, '');
      const deck = buildDeck(id, readFileSync(join(root, 'decks', file), 'utf8'), (l) => lessons.get(l), pngPath && ((n) => pngPath(id, n)), references);
      return { file, deck };
    });
}
