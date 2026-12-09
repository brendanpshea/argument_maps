import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { join } from 'node:path';
import { lessonSources } from './scripts/lessonSourcesPlugin.ts';
import { courseManifest } from './scripts/courseManifestPlugin.ts';

// `base: './'` keeps every asset path relative, so the same build works on
// GitHub Pages (served under /argument_maps/) and inside a SCORM package
// (served from whatever path the LMS chooses).
//
// SCORM builds (scripts/build-scorm.ts) set SCORM_LESSON to one lesson's id and
// SCORM_OUT to the output folder: the build then bundles only that lesson and
// only the single-lesson page scorm.html.
const scormLesson = process.env.SCORM_LESSON;

export default defineConfig({
  base: './',
  plugins: [
    react(),
    lessonSources(join(import.meta.dirname, 'lessons'), scormLesson),
    // course/course.yaml, for the home page and the deck index. SCORM packages don't use it.
    ...(scormLesson ? [] : [courseManifest(import.meta.dirname)]),
  ],
  // public/ holds pictures for the slide decks; lesson packages don't need them.
  publicDir: scormLesson ? false : 'public',
  build: scormLesson
    ? {
        outDir: process.env.SCORM_OUT,
        emptyOutDir: true,
        chunkSizeWarningLimit: 1000,
        rollupOptions: { input: { scorm: 'scorm.html' } },
      }
    : {
        chunkSizeWarningLimit: 1000,
        // Three pages: the practice app, the slide decks, and a lecture as a chapter.
        rollupOptions: { input: { main: 'index.html', slides: 'slides.html', chapter: 'chapter.html' } },
      },
  test: {
    environment: 'node',
    // Worktrees of this repo (under .claude/) hold their own copies of the tests.
    exclude: ['**/node_modules/**', '**/dist/**', '**/.claude/**'],
  },
});
