import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from 'vite';
import { parse as parseYaml } from 'yaml';
import { checkCourse, type Course } from '../src/course/schema.ts';

const COURSE = 'virtual:course';
const resolved = '\0' + COURSE;

/** A deck's title: its first `# Heading` outside a code block (decks/README.md), as the slides page shows it. */
export function deckTitle(markdown: string, fallback: string): string {
  let fenced = false;
  for (const line of markdown.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) fenced = !fenced;
    else if (!fenced) {
      const m = line.match(/^#[ \t]+(.+)$/);
      if (m) return m[1].trim();
    }
  }
  return fallback;
}

/**
 * Reads course/course.yaml and checks it against lessons/*.yaml and decks/*.md.
 * `files` lists the files read, for the dev server to watch.
 */
export function loadCourse(root: string): { course?: Course; deckTitles: Record<string, string>; errors: string[]; files: string[] } {
  const manifest = join(root, 'course', 'course.yaml');
  const lessonsDir = join(root, 'lessons');
  const decksDir = join(root, 'decks');
  const files = [manifest];
  const lessons: string[] = [];
  for (const file of readdirSync(lessonsDir).filter((f) => /\.ya?ml$/.test(f))) {
    files.push(join(lessonsDir, file));
    const id = (parseYaml(readFileSync(join(lessonsDir, file), 'utf8')) as { id?: unknown } | null)?.id;
    if (typeof id === 'string') lessons.push(id);
  }
  const deckTitles: Record<string, string> = {};
  for (const file of readdirSync(decksDir).filter((f) => f.endsWith('.md') && f !== 'README.md')) {
    files.push(join(decksDir, file));
    const id = file.replace(/\.md$/, '');
    deckTitles[id] = deckTitle(readFileSync(join(decksDir, file), 'utf8'), id);
  }
  let raw: unknown;
  try {
    raw = parseYaml(readFileSync(manifest, 'utf8'));
  } catch (e) {
    return { deckTitles, errors: [`could not read it: ${(e as Error).message}`], files };
  }
  const { course, errors } = checkCourse(raw, { lessons, decks: Object.keys(deckTitles) });
  return { course, deckTitles, errors, files };
}

/**
 * Supplies `virtual:course` (src/course/course.ts): the checked course manifest and the
 * title of every deck. The build stops, listing the problems, if the manifest is invalid
 * or names a deck or lesson that does not exist.
 */
export function courseManifest(root: string): Plugin {
  return {
    name: 'course-manifest',
    resolveId: (id) => (id === COURSE ? resolved : undefined),
    load(id) {
      if (id !== resolved) return undefined;
      const { course, deckTitles, errors, files } = loadCourse(root);
      files.forEach((f) => this.addWatchFile(f));
      if (!course) this.error(`course/course.yaml is not valid:\n  - ${errors.join('\n  - ')}`);
      return `export default ${JSON.stringify({ course, deckTitles })};`;
    },
  };
}
