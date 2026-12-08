import type { Lesson } from '../model/types';
import type { LessonProgress, ProgressStore } from './progress';
import { decodeProgress, encodeProgress } from './suspend';

/** The SCORM 1.2 runtime API an LMS provides as `window.API`. */
export interface ScormApi {
  LMSInitialize(arg: string): string | boolean;
  LMSFinish(arg: string): string | boolean;
  LMSGetValue(key: string): string;
  LMSSetValue(key: string, value: string): string | boolean;
  LMSCommit(arg: string): string | boolean;
  LMSGetLastError?(): string | number;
}

type WindowLike = { API?: unknown; parent?: WindowLike | null; opener?: WindowLike | null };

/** The SCORM 1.2 API discovery algorithm: look up the window's parents, then the opener's. */
export function findApi(win: WindowLike): ScormApi | null {
  const search = (w: WindowLike): ScormApi | null => {
    let depth = 0;
    while (w.API == null && w.parent != null && w.parent !== w) {
      if (++depth > 7) break;
      w = w.parent;
    }
    return (w.API as ScormApi | undefined) ?? null;
  };
  let api: ScormApi | null = null;
  try {
    api = search(win);
    if (!api && win.opener) api = search(win.opener);
  } catch {
    // A cross-origin parent: nothing to find.
  }
  return api;
}

/** SCORM 1.2 CMITimespan, HHHH:MM:SS. */
export function formatSessionTime(ms: number): string {
  const secs = Math.max(0, Math.round(ms / 1000));
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(Math.floor(secs / 3600))}:${pad(Math.floor(secs / 60) % 60)}:${pad(secs % 60)}`;
}

export interface ScormStore extends ProgressStore {
  /** Ends the session (session_time, exit, LMSFinish). Runs automatically on pagehide. */
  finish(): void;
}

interface Options {
  /** Listens for pagehide; defaults to the browser window. */
  target?: Pick<EventTarget, 'addEventListener'> | null;
  now?: () => number;
}

/**
 * A ProgressStore backed by an LMS through the SCORM 1.2 API. Progress goes in
 * cmi.suspend_data (see suspend.ts), the best score so far in cmi.core.score.raw, and
 * cmi.core.lesson_status is 'incomplete' until the lesson is finished, then 'passed'
 * for good. With no API it warns and works unsaved.
 */
export function createScormStore(lesson: Lesson, api: ScormApi | null, options: Options = {}): ScormStore {
  const now = options.now ?? Date.now;
  const started = now();
  let live = false;
  if (!api) {
    console.warn('[scorm] No LMS API found: running unconnected. Progress will not be saved to the LMS.');
  } else {
    live = String(api.LMSInitialize('')) === 'true';
    if (!live) console.warn('[scorm] LMSInitialize failed:', api.LMSGetLastError?.());
  }
  const get = (k: string) => (live ? String(api!.LMSGetValue(k) ?? '') : '');
  const set = (k: string, v: string | number) => {
    if (live) api!.LMSSetValue(k, String(v));
  };
  const commit = () => {
    if (live) api!.LMSCommit('');
  };

  const status = get('cmi.core.lesson_status');
  let passed = status === 'passed';
  const rawScore = get('cmi.core.score.raw');
  let best = rawScore !== '' && Number.isFinite(Number(rawScore)) ? Number(rawScore) : -1;
  let lastSuspend: string | null = null;
  let finished = false;

  // First launch: move "not attempted" to "incomplete" so the LMS shows the lesson as started.
  if (live && (!status || status === 'not attempted')) {
    set('cmi.core.lesson_status', 'incomplete');
    commit();
  }

  const store: ScormStore = {
    keepsCredit: true,
    load(lessonId) {
      if (lessonId !== lesson.id) return null;
      const data = get('cmi.suspend_data');
      if (!data) return null;
      const progress = decodeProgress(lesson, data);
      if (!progress) console.warn('[scorm] Could not read the saved progress; starting again.');
      else lastSuspend = data;
      return progress;
    },
    save(lessonId, progress: LessonProgress) {
      if (lessonId !== lesson.id || !live) return;
      const data = encodeProgress(lesson, progress);
      if (data.length > 4096) console.warn(`[scorm] suspend_data is ${data.length} characters, over SCORM 1.2's 4096 limit.`);
      if (data === lastSuspend) return;
      lastSuspend = data;
      set('cmi.suspend_data', data);
      commit();
    },
    clear(lessonId) {
      // Nothing worth keeping. (The score and a passed status stay: the LMS keeps the best.)
      if (lessonId !== lesson.id || !live || !lastSuspend) return;
      lastSuspend = '';
      set('cmi.suspend_data', '');
      commit();
    },
    report(score, completed) {
      if (!live) return;
      const rounded = Math.max(0, Math.min(100, Math.round(score)));
      const newlyPassed = !passed && completed;
      // Never report a lower score than before, and never move 'passed' back.
      if (rounded <= best && !newlyPassed) return;
      if (rounded > best) {
        best = rounded;
        set('cmi.core.score.min', 0);
        set('cmi.core.score.max', 100);
        set('cmi.core.score.raw', best);
      }
      if (newlyPassed) {
        passed = true;
        set('cmi.core.lesson_status', 'passed');
      }
      commit();
    },
    finish() {
      if (!live || finished) return;
      finished = true;
      set('cmi.core.session_time', formatSessionTime(now() - started));
      set('cmi.core.exit', passed ? '' : 'suspend');
      commit();
      api!.LMSFinish('');
      live = false;
    },
  };

  const target = options.target === undefined ? (typeof window === 'undefined' ? null : window) : options.target;
  target?.addEventListener('pagehide', () => store.finish());
  return store;
}
