import { parseMap } from '../model/validate';
import { emptyMap, type ActivityState, type ArgumentMap, type QuizState } from '../model/types';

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
  /**
   * Quiz steps: the student's picks, which questions are right, and per-question wrong tries.
   * One entry per step (null for steps that are not quizzes or have no quiz work yet); never
   * shorter than `scores`. Progress saved before quiz steps existed has none.
   */
  quiz: (QuizState | null)[];
  /**
   * Per step: passed by "Show me the map and move on" (generous grading), which earns ESCAPE.revealCredit.
   * Absent when no step was revealed (and in progress saved before this existed).
   */
  revealed?: boolean[];
  /**
   * Venn and count steps: the student's drawing or answers, which parts are right, and wrong tries per part.
   * One entry per step (null for other steps or no work yet). Absent when no such step has been touched.
   */
  activity?: (ActivityState | null)[];
  completed: boolean;
}

/**
 * Where progress and scores go. The web build uses localStorage; a SCORM
 * build will provide an implementation backed by the LMS (cmi.suspend_data,
 * cmi.core.score.raw, cmi.core.lesson_status).
 */
export interface ProgressStore {
  /**
   * `stamp` (see `lessonStamp`) says which version of the lesson the progress is for: work saved for a version whose claims,
   * questions or steps were different is not loaded, since its scores would land on the wrong steps. (The SCORM store checks this itself.)
   */
  load(lessonId: string, stamp?: string): LessonProgress | null;
  save(lessonId: string, progress: LessonProgress, stamp?: string): void;
  clear(lessonId: string): void;
  /** Called by the player whenever progress changes, with the lesson score (0–100). Optional (LMS stores). */
  report?(score: number, completed: boolean): void;
  /** True where "Reset lesson" must keep the wrong-try counts and best score (so a reset cannot farm credit). */
  keepsCredit?: boolean;
}

/** Progress for a lesson not yet started. */
export const freshProgress = (): LessonProgress => ({ stepIndex: 0, maps: [emptyMap()], scores: [null], misses: [0], quiz: [null], completed: false });

/**
 * Progress after "Reset lesson" where credit is kept (a course): maps, picks and scores are cleared, but
 * the wrong-try counts stay (steps and quiz questions alike), so a reset cannot be used to retry for full credit.
 */
export const resetKeepingCredit = (p: LessonProgress): LessonProgress => ({
  ...freshProgress(),
  misses: p.misses,
  // A step passed by showing the map stays at half credit, however it is passed again.
  revealed: p.revealed,
  quiz: p.quiz.map((s) => s && { picks: s.picks.map(() => []), right: s.right.map(() => false), misses: [...s.misses] }),
  ...(p.activity ? { activity: p.activity.map((s) => (s ? clearedActivity(s) : null)) } : {}),
});

/** An activity step's state with its work cleared and its wrong tries kept. */
const clearedActivity = (s: ActivityState): ActivityState => {
  const right = s.right.map(() => false);
  const misses = [...s.misses];
  switch (s.kind) {
    case 'venn':
      return { kind: 'venn', shaded: [], mark: null, verdict: null, right, misses };
    case 'count':
      return { kind: 'count', picks: s.picks.map(() => null), right, misses };
    case 'counterexample':
      return { kind: 'counterexample', picks: s.picks.map(() => null), show: null, formPick: null, right, misses };
    case 'world':
      // A world step's own given columns are filled in again when the state is fitted to the step.
      return { kind: 'world', cells: s.cells.map(() => 0), pick: null, right, misses };
    case 'cases':
      // A cases step's key columns are filled in again when the state is fitted to the step.
      return { kind: 'cases', cells: s.cells.map(() => 0), verdict: null, pick: null, right, misses };
    case 'table':
      return { kind: 'table', cells: s.cells.map(() => 0), right, misses };
    case 'tree':
      // A tree step's work is its history: clearing it starts the tree again.
      return { kind: 'tree', moves: [], pick: 0, verdict: null, cx: s.cx.map(() => 0), right, misses };
  }
};

const key = (lessonId: string) => `argument-maps:lesson:${lessonId}`;


const isCount = (n: unknown) => Number.isInteger(n) && (n as number) >= 0;

function validQuizState(q: unknown): q is QuizState {
  if (!q || typeof q !== 'object') return false;
  const { picks, right, misses } = q as QuizState;
  return (
    Array.isArray(picks) &&
    Array.isArray(right) &&
    Array.isArray(misses) &&
    picks.length === right.length &&
    right.length === misses.length &&
    picks.every((p) => Array.isArray(p) && p.every(isCount)) &&
    right.every((r) => typeof r === 'boolean') &&
    misses.every(isCount)
  );
}

function validActivity(a: unknown): a is ActivityState {
  if (!a || typeof a !== 'object') return false;
  const s = a as Record<string, unknown>;
  const flags = Array.isArray(s.right) && s.right.every((r) => typeof r === 'boolean') && Array.isArray(s.misses) && s.misses.length === s.right.length && s.misses.every(isCount);
  if (!flags) return false;
  if (s.kind === 'venn') return Array.isArray(s.shaded) && s.shaded.every((r) => typeof r === 'string') && (s.mark === null || typeof s.mark === 'string') && (s.verdict === null || s.verdict === 'valid' || s.verdict === 'invalid');
  if (s.kind === 'count') return Array.isArray(s.picks) && s.picks.length === (s.right as unknown[]).length && s.picks.every((p) => p === null || isCount(p));
  if (s.kind === 'counterexample') return Array.isArray(s.picks) && s.picks.every((p) => p === null || typeof p === 'string') && (s.show === null || isCount(s.show)) && (s.formPick === null || isCount(s.formPick));
  if (s.kind === 'cases') return Array.isArray(s.cells) && s.cells.every((c) => c === 0 || c === 1) && (s.verdict === null || s.verdict === 'valid' || s.verdict === 'invalid') && (s.pick === null || isCount(s.pick));
  if (s.kind === 'table') return Array.isArray(s.cells) && s.cells.every((c) => c === 0 || c === 1 || c === 2);
  if (s.kind === 'tree') return Array.isArray(s.moves) && s.moves.every((m) => Number.isInteger(m)) && isCount(s.pick) && (s.verdict === null || s.verdict === 'valid' || s.verdict === 'invalid') && Array.isArray(s.cx) && s.cx.every((c) => c === 0 || c === 1 || c === 2);
  if (s.kind === 'world') return Array.isArray(s.cells) && s.cells.every((c) => c === 0 || c === 1) && (s.pick === null || isCount(s.pick));
  return false;
}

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
  // Likewise `quiz`: absent means no quiz work.
  const rawQuiz: unknown = p.quiz ?? [];
  if (!Array.isArray(rawQuiz) || !rawQuiz.every((q) => q === null || validQuizState(q))) return null;
  const quiz = [...(rawQuiz as (QuizState | null)[])];
  while (quiz.length < p.scores.length) quiz.push(null);
  // Likewise `revealed`: absent means no step was revealed.
  const rawRevealed: unknown = p.revealed ?? [];
  if (!Array.isArray(rawRevealed) || !rawRevealed.every((r) => typeof r === 'boolean')) return null;
  const revealed = [...(rawRevealed as boolean[])];
  while (revealed.length < p.scores.length) revealed.push(false);
  // Likewise `activity` (venn and count steps): absent means no such work.
  const rawActivity: unknown = p.activity ?? [];
  if (!Array.isArray(rawActivity) || !rawActivity.every((a) => a === null || validActivity(a))) return null;
  const activity = [...(rawActivity as (ActivityState | null)[])];
  while (activity.length < p.scores.length) activity.push(null);
  // Left out when no step was revealed (the usual case), so such progress looks as it always did.
  return { stepIndex: p.stepIndex, maps: maps as ArgumentMap[], scores: p.scores, misses, quiz, ...(revealed.some(Boolean) ? { revealed } : {}), ...(activity.some(Boolean) ? { activity } : {}), completed: !!p.completed };
}

export const localProgressStore: ProgressStore = {
  load(lessonId, stamp) {
    try {
      const raw = localStorage.getItem(key(lessonId));
      if (!raw) return null;
      const data = JSON.parse(raw);
      // Progress saved before stamps existed has none: we can't tell, so the student keeps it.
      if (stamp !== undefined && data?.stamp !== undefined && data.stamp !== stamp) return null;
      return validProgress(data);
    } catch {
      return null;
    }
  },
  save(lessonId, progress, stamp) {
    try {
      localStorage.setItem(key(lessonId), JSON.stringify(stamp === undefined ? progress : { ...progress, stamp }));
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
