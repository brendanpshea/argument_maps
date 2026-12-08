import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from 'vite';
import { parse as parseYaml } from 'yaml';

const VIRTUAL = 'virtual:lesson-sources';
const RESOLVED = '\0' + VIRTUAL;

/**
 * Supplies the lesson YAML sources to src/lesson/registry.ts as a virtual module
 * (`{ 'zoos.yaml': '<source>' }`). With `onlyLessonId` set (SCORM builds), only that
 * lesson's file is included, so other lessons' answers never ship in its package.
 */
export function lessonSources(lessonsDir: string, onlyLessonId?: string): Plugin {
  return {
    name: 'lesson-sources',
    resolveId: (id) => (id === VIRTUAL ? RESOLVED : undefined),
    load(id) {
      if (id !== RESOLVED) return undefined;
      const sources: Record<string, string> = {};
      for (const file of readdirSync(lessonsDir).filter((f) => /\.ya?ml$/.test(f)).sort()) {
        const path = join(lessonsDir, file);
        this.addWatchFile(path);
        const source = readFileSync(path, 'utf8');
        if (onlyLessonId && (parseYaml(source) as { id?: string } | null)?.id !== onlyLessonId) continue;
        sources[file] = source;
      }
      if (onlyLessonId && !Object.keys(sources).length) this.error(`No lesson with id "${onlyLessonId}" in ${lessonsDir}`);
      return `export default ${JSON.stringify(sources)};`;
    },
  };
}
