import type { ActivityState, Grading, Question, QuizState, StepTask } from '../model/types';
import type { LessonProgress } from './progress';

/*
 * Scoring. Every step of a lesson is worth the same and earns credit only once passed. How much a
 * passed step earns depends on the lesson's `grading`:
 *
 * strict    conclusion and evaluate steps: MISS_FACTOR ** (wrong checks); quiz questions likewise,
 *           each on its own; other mapping steps: 1. No escape from a stuck step.
 * generous  (the default) every mapping step: 1, however many checks. Venn, count, counterexample, world and cases
 *           steps likewise: 1 once passed (see `activityCredit`). Quiz questions: the first wrong
 *           check is free, each later one costs GENEROUS_QUIZ.missCost, never below GENEROUS_QUIZ.floor.
 *           A stuck mapping step offers a stronger hint after ESCAPE.hintAfter wrong checks, and after
 *           ESCAPE.revealAfter the model map, which passes the step for ESCAPE.revealCredit.
 *
 * Lessons compiled from YAML always say which; an object without `grading` (e.g. in tests) is strict.
 */

/** Strict grading: each wrong Check on a decaying step (or quiz question) multiplies what it can still earn by this. */
export const MISS_FACTOR = 0.8;

/** Generous grading, quiz questions (and each pair of a `match` block). */
export const GENEROUS_QUIZ = { freeMisses: 1, missCost: 0.1, floor: 0.6 } as const;

/** Generous grading: the escape from a stuck mapping step. All the thresholds live here. */
export const ESCAPE = {
  /** Wrong checks on a step before the stronger hint is offered. */
  hintAfter: 2,
  /** Wrong checks on a step before "Show me the map and move on" is offered. */
  revealAfter: 6,
  /** Credit for a step passed by showing the map. */
  revealCredit: 0.5,
} as const;

/**
 * Strict grading: step tasks whose credit decays with wrong tries (the student picks an answer, so
 * guessing is possible), counted per step. Quiz steps decay too, but per question (see `quizCredit`),
 * so they are not listed here. Every other task (mapping steps) earns full credit when passed.
 */
export const DECAYING_TASKS: ReadonlySet<StepTask> = new Set<StepTask>(['conclusion', 'evaluate']);

/** Mapping steps whose escape (stronger hint, then the map) generous grading offers: those a student can be stuck on. */
export const ESCAPE_TASKS: ReadonlySet<StepTask> = new Set<StepTask>(['conclusion', 'structure', 'reword', 'evaluate']);

/** Credit (0–1) one (non-quiz) step has earned. `revealed`: passed by showing the map. */
export function stepCredit(task: StepTask, passed: boolean, misses: number, grading: Grading = 'strict', revealed = false): number {
  if (!passed) return 0;
  if (revealed) return ESCAPE.revealCredit;
  if (grading === 'generous') return 1;
  return DECAYING_TASKS.has(task) ? MISS_FACTOR ** misses : 1;
}

/** Credit (0–1) of one quiz question after `misses` wrong checks. */
export function questionCredit(misses: number, grading: Grading = 'strict'): number {
  if (grading === 'strict') return MISS_FACTOR ** misses;
  const charged = Math.max(0, misses - GENEROUS_QUIZ.freeMisses);
  // Rounded so that 1 - 3 * 0.1 is exactly 0.7.
  return Math.max(GENEROUS_QUIZ.floor, Math.round((1 - GENEROUS_QUIZ.missCost * charged) * 1000) / 1000);
}

/**
 * Credit (0–1) a passed quiz step has earned: the mean over its non-poll questions of each question's
 * credit (see `questionCredit`). A step of only polls earns 1.
 */
export function quizCredit(questions: Pick<Question, 'poll'>[], misses: number[], grading: Grading = 'strict'): number {
  const scored = questions.map((q, i) => (q.poll ? null : questionCredit(misses[i] ?? 0, grading))).filter((c): c is number => c !== null);
  return scored.length ? scored.reduce((a, b) => a + b, 0) / scored.length : 1;
}

/** Point weights of a venn step's parts: the diagram 2 and the verdict 1 (draw mode), or the verdict 1 (read mode). */
export const vennWeights = (mode: 'draw' | 'read') => (mode === 'draw' ? [2, 1] : [1]);
/**
 * A counterexample step: the counterexample 2 and "what does it show" 1 (a valid form has only the counterexample part, 2);
 * with `find_form`, picking the form comes first and is worth 1.
 */
export const counterexampleWeights = (valid: boolean, findForm = false) => [...(findForm ? [1] : []), ...(valid ? [2] : [2, 1])];
/** A world step: the cells 2 and the row 1 (fill mode), or the row 1 (read mode). */
export const worldPartWeights = (mode: 'fill' | 'read') => (mode === 'fill' ? [2, 1] : [1]);
/**
 * A cases step: every part is worth 1 point. The parts are one for each premise (fill mode) or one for premise 1 (read mode), then
 * "valid or invalid", then "which case is the counterexample" (invalid arguments only).
 */
export const casesWeights = (mode: 'fill' | 'read', columns: number, valid: boolean) => new Array((mode === 'fill' ? columns : 1) + (valid ? 1 : 2)).fill(1) as number[];
/** A table step: each column the student fills in is worth 1 point. */
export const tableWeights = (columns: number) => new Array(columns).fill(1) as number[];
/**
 * A tree step: the tree (every rule application, as one part) 2, the closing of paths 1, then the verdict 1 (when asked) and the
 * counterexample 1 (asked for, and the argument is invalid).
 */
export const treeWeights = (ask: 'verdict' | 'counterexample' | 'none', valid: boolean): number[] => [2, 1, ...(ask === 'none' ? [] : [1]), ...(ask === 'counterexample' && !valid ? [1] : [])];
/** Every part of a count step is worth 1 point. */
export const countWeights = (ask: unknown[]) => ask.map(() => 1);

/** The point weights of an activity step's parts. */
const activityWeights = (step: ScoredStep): number[] => {
  if (step.task === 'venn') return vennWeights(step.venn?.mode ?? 'draw');
  if (step.task === 'counterexample') {
    const cx = step.statementCx ?? step.counterexample;
    return counterexampleWeights(cx?.valid ?? false, !!cx?.findForm);
  }
  if (step.task === 'world') return worldPartWeights(step.world?.mode ?? 'fill');
  if (step.task === 'cases') return casesWeights(step.cases?.mode ?? 'fill', step.cases?.columns ?? 1, step.cases?.valid ?? false);
  if (step.task === 'table') return tableWeights(step.table?.columns.length ?? 1);
  if (step.task === 'tree') return treeWeights(step.tree?.ask ?? 'counterexample', step.tree?.valid ?? false);
  return countWeights(step.count?.ask ?? []);
};

/**
 * Credit (0–1) a passed venn, count, counterexample or world step has earned. Strict: the weighted mean of each part's credit
 * (`MISS_FACTOR ** wrong checks`), so a part that took more wrong checks earns less, as a quiz question does. Generous: 1. These are
 * multi-attempt construction tasks like map steps (not one-shot quiz questions), so, like a passed map step, a passed one earns full credit
 * however many checks it took; the guaranteed minimum is the same as for a map step.
 */
export function activityCredit(weights: number[], misses: number[], grading: Grading = 'strict'): number {
  if (grading === 'generous') return 1;
  const total = weights.reduce((a, b) => a + b, 0);
  return weights.reduce((n, w, i) => n + w * questionCredit(misses[i] ?? 0, grading), 0) / total;
}

type ScoredStep = { task: StepTask; questions?: Pick<Question, 'poll'>[]; venn?: { mode: 'draw' | 'read' }; count?: { ask: unknown[] }; counterexample?: { valid: boolean; findForm?: unknown }; statementCx?: { valid: boolean; findForm?: unknown }; world?: { mode: 'fill' | 'read' }; cases?: { mode: 'fill' | 'read'; columns: number; valid: boolean }; table?: { columns: unknown[] }; tree?: { ask: 'verdict' | 'counterexample' | 'none'; valid: boolean } };

/** The lesson score, 0–100: every step is worth the same, and earns credit only once passed. */
export function lessonScore(
  lesson: { grading?: Grading; steps: ScoredStep[] },
  progress: Pick<LessonProgress, 'scores' | 'misses'> & { quiz?: (QuizState | null)[]; activity?: (ActivityState | null)[]; revealed?: boolean[] },
): number {
  const n = lesson.steps.length;
  if (!n) return 0;
  const grading = lesson.grading ?? 'strict';
  const credit = (step: (typeof lesson.steps)[number], i: number) => {
    const passed = progress.scores[i] === 1;
    if (step.task === 'quiz') return passed ? quizCredit(step.questions ?? [], progress.quiz?.[i]?.misses ?? [], grading) : 0;
    if (step.task === 'venn' || step.task === 'count' || step.task === 'counterexample' || step.task === 'world' || step.task === 'cases' || step.task === 'table' || step.task === 'tree') {
      const weights = activityWeights(step);
      return passed ? activityCredit(weights, progress.activity?.[i]?.misses ?? [], grading) : 0;
    }
    return stepCredit(step.task, passed, progress.misses[i] ?? 0, grading, !!progress.revealed?.[i]);
  };
  const sum = lesson.steps.reduce((acc, step, i) => acc + credit(step, i), 0);
  return Math.round((100 * sum) / n);
}

/**
 * The lowest score of a student who passes every step after `misses` wrong checks on each step and
 * each quiz question; with `revealed`, every mapping step that can be revealed was. For checks and docs.
 */
export function scoreFloor(lesson: { grading?: Grading; steps: ScoredStep[] }, misses = 1000, revealed = false): number {
  return lessonScore(lesson, {
    scores: lesson.steps.map(() => 1),
    misses: lesson.steps.map(() => misses),
    quiz: lesson.steps.map((s) => (s.task === 'quiz' ? { picks: [], right: [], misses: (s.questions ?? []).map(() => misses) } : null)),
    activity: lesson.steps.map((s) =>
      s.task === 'venn' || s.task === 'count' || s.task === 'counterexample' || s.task === 'world' || s.task === 'cases' || s.task === 'table' || s.task === 'tree'
        ? ({ kind: s.task, shaded: [], picks: [], cells: [], mark: null, verdict: null, show: null, formPick: null, pick: null, right: [], misses: activityWeights(s).map(() => misses) } as unknown as ActivityState)
        : null,
    ),
    revealed: lesson.steps.map((s) => revealed && ESCAPE_TASKS.has(s.task)),
  });
}
