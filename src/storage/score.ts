import type { Question, QuizState, StepTask } from '../model/types';
import type { LessonProgress } from './progress';

/** Each wrong Check on a pick step multiplies what the step can still earn by this. */
export const MISS_FACTOR = 0.8;

/**
 * Step tasks whose credit decays with wrong tries (the student picks an answer, so
 * guessing is possible), counted per step. Quiz steps decay too, but per question
 * (see `quizCredit`), so they are not listed here. Every other task (mapping steps)
 * earns full credit when passed, however many tries it took.
 */
export const DECAYING_TASKS: ReadonlySet<StepTask> = new Set<StepTask>(['conclusion', 'evaluate']);

/** Credit (0–1) one step has earned. */
export function stepCredit(task: StepTask, passed: boolean, misses: number): number {
  if (!passed) return 0;
  return DECAYING_TASKS.has(task) ? MISS_FACTOR ** misses : 1;
}

/**
 * Credit (0–1) a passed quiz step has earned: the mean over its non-poll questions of
 * MISS_FACTOR ** (wrong checks on that question). A step of only polls earns 1.
 */
export function quizCredit(questions: Pick<Question, 'poll'>[], misses: number[]): number {
  const scored = questions.map((q, i) => (q.poll ? null : MISS_FACTOR ** (misses[i] ?? 0))).filter((c): c is number => c !== null);
  return scored.length ? scored.reduce((a, b) => a + b, 0) / scored.length : 1;
}

/** The lesson score, 0–100: every step is worth the same, and earns credit only once passed. */
export function lessonScore(
  lesson: { steps: { task: StepTask; questions?: Pick<Question, 'poll'>[] }[] },
  progress: Pick<LessonProgress, 'scores' | 'misses'> & { quiz?: (QuizState | null)[] },
): number {
  const n = lesson.steps.length;
  if (!n) return 0;
  const credit = (step: (typeof lesson.steps)[number], i: number) => {
    const passed = progress.scores[i] === 1;
    if (step.task === 'quiz') return passed ? quizCredit(step.questions ?? [], progress.quiz?.[i]?.misses ?? []) : 0;
    return stepCredit(step.task, passed, progress.misses[i] ?? 0);
  };
  const sum = lesson.steps.reduce((acc, step, i) => acc + credit(step, i), 0);
  return Math.round((100 * sum) / n);
}
