import type { Lesson, StepTask } from '../model/types';
import type { LessonProgress } from './progress';

/** Each wrong Check on a pick step multiplies what the step can still earn by this. */
export const MISS_FACTOR = 0.8;

/**
 * Step tasks whose credit decays with wrong tries (the student picks an answer, so
 * guessing is possible). Add a future 'quiz' task here and nowhere else. Every other
 * task (mapping steps) earns full credit when passed, however many tries it took.
 */
export const DECAYING_TASKS: ReadonlySet<StepTask> = new Set<StepTask>(['conclusion', 'evaluate']);

/** Credit (0–1) one step has earned. */
export function stepCredit(task: StepTask, passed: boolean, misses: number): number {
  if (!passed) return 0;
  return DECAYING_TASKS.has(task) ? MISS_FACTOR ** misses : 1;
}

/** The lesson score, 0–100: every step is worth the same, and earns credit only once passed. */
export function lessonScore(lesson: Pick<Lesson, 'steps'>, progress: Pick<LessonProgress, 'scores' | 'misses'>): number {
  const n = lesson.steps.length;
  if (!n) return 0;
  const sum = lesson.steps.reduce((acc, step, i) => acc + stepCredit(step.task, progress.scores[i] === 1, progress.misses[i] ?? 0), 0);
  return Math.round((100 * sum) / n);
}
