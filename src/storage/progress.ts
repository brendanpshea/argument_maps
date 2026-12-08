import { parseMap } from '../model/validate';
import type { ArgumentMap } from '../model/types';

/** Everything we remember about one student's work on one lesson. */
export interface LessonProgress {
  stepIndex: number;
  /** The student's map for each step they have reached. */
  maps: ArgumentMap[];
  /** Best score fraction (0–1) per step, once checked. */
  scores: (number | null)[];
  /**
   * Per step: how many times the student pressed Check and did not get the step fully right,
   * counted only until the step is first passed. Never shorter than `scores`.
   */
  misses: number[];
  completed: boolean;
}

/**
 * Where progress and scores go. The web build uses localStorage; a SCORM
 * build will provide an implementation backed by the LMS (cmi.suspend_data,
 * cmi.core.score.raw, cmi.core.lesson_status).
 */
export interface ProgressStore {
  load(lessonId: string): LessonProgress | null;
  save(lessonId: string, progress: LessonProgress): void;
  clear(lessonId: string): void;
  /** Called by the player whenever progress changes, with the lesson score (0–100). Optional (LMS stores). */
  report?(score: number, completed: boolean): void;
  /** True where "Reset lesson" must keep the wrong-try counts and best score (so a reset cannot farm credit). */
  keepsCredit?: boolean;
}

const key = (lessonId: string) => `argument-maps:lesson:${lessonId}`;


/** Saved progress in the shape we expect, or null (e.g. corrupt, or saved by an older version). */
export function validProgress(data: unknown): LessonProgress | null {
  if (!data || typeof data !== 'object') return null;
  const p = data as LessonProgress;
  if (!Number.isInteger(p.stepIndex) || p.stepIndex < 0) return null;
  if (!Array.isArray(p.maps) || !Array.isArray(p.scores)) return null;
  const maps = p.maps.map(parseMap);
  if (maps.some((m) => !m) || p.stepIndex >= maps.length) return null;
  if (!p.scores.every((s) => s === null || (typeof s === 'number' && s >= 0 && s <= 1))) return null;
  // Progress saved before wrong tries were counted has no `misses`: treat as zeros.
  const rawMisses: unknown = p.misses ?? [];
  if (!Array.isArray(rawMisses) || !rawMisses.every((m) => Number.isInteger(m) && m >= 0)) return null;
  const misses = [...(rawMisses as number[])];
  while (misses.length < p.scores.length) misses.push(0);
  return { stepIndex: p.stepIndex, maps: maps as ArgumentMap[], scores: p.scores, misses, completed: !!p.completed };
}

export const localProgressStore: ProgressStore = {
  load(lessonId) {
    try {
      const raw = localStorage.getItem(key(lessonId));
      return raw ? validProgress(JSON.parse(raw)) : null;
    } catch {
      return null;
    }
  },
  save(lessonId, progress) {
    try {
      localStorage.setItem(key(lessonId), JSON.stringify(progress));
    } catch {
      // Storage full or blocked (e.g. private browsing): work continues unsaved.
    }
  },
  clear(lessonId) {
    try {
      localStorage.removeItem(key(lessonId));
    } catch {
      // ignore
    }
  },
};
