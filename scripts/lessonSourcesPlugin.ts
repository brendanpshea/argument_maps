import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from 'vite';
import { parse as parseYaml } from 'yaml';

const SOURCES = 'virtual:lesson-sources';
const IMAGES = 'virtual:lesson-images';
const resolved = (id: string) => '\0' + id;

/** Every `image: { src }` anywhere in a parsed lesson (on the lesson, a part, a step, a question or a classify item). */
export function referencedImages(parsed: unknown, found = new Set<string>()): Set<string> {
  if (Array.isArray(parsed)) parsed.forEach((x) => referencedImages(x, found));
  else if (parsed && typeof parsed === 'object') {
    for (const [key, value] of Object.entries(parsed)) {
      const src = key === 'image' && value && typeof value === 'object' ? (value as { src?: unknown }).src : undefined;
      if (typeof src === 'string') found.add(src);
      else referencedImages(value, found);
    }
  }
  return found;
}

/**
 * Supplies two virtual modules to src/lesson/registry.ts.
 *
 * `virtual:lesson-sources`: the lesson YAML sources (`{ 'zoos.yaml': '<source>' }`). With `onlyLessonId`
 * set (SCORM builds), only that lesson's file is included, so other lessons' answers never ship in its package.
 *
 * `virtual:lesson-images`: `{ 'onion.png': '<url>' }` for the pictures in lessons/images/ that the included
 * lessons refer to. Each is imported, so Vite emits it as a hashed asset (relative to `base: './'`) and only
 * those pictures end up in a build: a SCORM package holds just its own lesson's pictures.
 */
export function lessonSources(lessonsDir: string, onlyLessonId?: string): Plugin {
  const included = (plugin: { addWatchFile(p: string): void }) => {
    const sources: Record<string, string> = {};
    const images = new Set<string>();
    for (const file of readdirSync(lessonsDir).filter((f) => /\.ya?ml$/.test(f)).sort()) {
      const path = join(lessonsDir, file);
      plugin.addWatchFile(path);
      const source = readFileSync(path, 'utf8');
      const parsed = parseYaml(source) as { id?: string } | null;
      if (onlyLessonId && parsed?.id !== onlyLessonId) continue;
      sources[file] = source;
      referencedImages(parsed, images);
    }
    return { sources, images: [...images].sort() };
  };
  return {
    name: 'lesson-sources',
    resolveId: (id) => (id === SOURCES || id === IMAGES ? resolved(id) : undefined),
    load(id) {
      if (id !== resolved(SOURCES) && id !== resolved(IMAGES)) return undefined;
      const { sources, images } = included(this);
      if (id === resolved(SOURCES)) {
        if (onlyLessonId && !Object.keys(sources).length) this.error(`No lesson with id "${onlyLessonId}" in ${lessonsDir}`);
        return `export default ${JSON.stringify(sources)};`;
      }
      // A name that isn't an existing plain file in lessons/images/ is reported by the compiler (it is left out here).
      const files = images.filter((name) => /^[^/\\]+$/.test(name) && existsSync(join(lessonsDir, 'images', name)));
      return [
        ...files.map((name, i) => `import image${i} from ${JSON.stringify(join(lessonsDir, 'images', name))};`),
        `export default {${files.map((name, i) => `${JSON.stringify(name)}: image${i}`).join(', ')}};`,
      ].join('\n');
    },
  };
}
