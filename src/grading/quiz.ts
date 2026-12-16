import type { Question, QuizState } from '../model/types';

/** Shown when a wrong answer has no `why` and the question has no `hint`. */
export const GENERIC_WRONG = 'Not quite. Look again.';

/** A student's state for a quiz step with nothing answered yet. */
export const emptyQuizState = (questions: Question[]): QuizState => ({
  picks: questions.map(() => []),
  right: questions.map(() => false),
  misses: questions.map(() => 0),
});

/**
 * Saved quiz state fitted to the step's questions: missing or malformed state is empty, and picks
 * that point at options that don't exist are dropped (so an edited lesson can't crash the player).
 */
export function normalizeQuiz(questions: Question[], state?: QuizState | null): QuizState {
  const out = emptyQuizState(questions);
  if (!state) return out;
  questions.forEach((q, i) => {
    const picks = state.picks?.[i];
    if (Array.isArray(picks)) {
      const valid = [...new Set(picks)].filter((p) => Number.isInteger(p) && p >= 0 && p < q.options.length).sort((a, b) => a - b);
      out.picks[i] = q.select === 'one' ? valid.slice(0, 1) : valid;
    }
    out.right[i] = !!state.right?.[i] && out.picks[i].length > 0;
    const misses = state.misses?.[i];
    out.misses[i] = Number.isInteger(misses) && misses >= 0 ? misses : 0;
  });
  return out;
}

export const isQuizEmpty = (s: QuizState | null | undefined) =>
  !s || (s.picks.every((p) => !p.length) && s.right.every((r) => !r) && s.misses.every((m) => m === 0));

/** Every question right (polls count once answered). */
export const quizPassed = (state: QuizState) => state.right.length > 0 && state.right.every(Boolean);

/** Fraction of questions currently right (1 when the step is passed). */
export const quizFraction = (state: QuizState) => (state.right.length ? state.right.filter(Boolean).length / state.right.length : 0);

/** Check is possible once every question that is not yet right has a pick. */
export const canCheckQuiz = (questions: Question[], state: QuizState) => questions.every((_, i) => state.right[i] || state.picks[i].length > 0);

export interface Verdict {
  right: boolean;
  /** Feedback lines. For a wrong answer these never name the correct option. */
  messages: string[];
}

/** Grades one question against the picked option indexes. */
export function gradeQuestion(q: Question, picks: number[]): Verdict {
  const picked = picks.map((i) => q.options[i]).filter(Boolean);
  if (q.poll) return { right: picked.length > 0, messages: picked.flatMap((o) => (o.why ? [o.why] : [])) };

  if (q.select === 'one') {
    const choice = picked[0];
    if (choice?.correct) return { right: true, messages: [] };
    return { right: false, messages: [choice?.why ?? q.hint ?? GENERIC_WRONG] };
  }

  const wrongPicks = picked.filter((o) => !o.correct);
  const missing = q.options.filter((o, i) => o.correct && !picks.includes(i)).length;
  if (!wrongPicks.length && !missing && picked.length) return { right: true, messages: [] };
  const messages = wrongPicks.flatMap((o) => (o.why ? [o.why] : []));
  // Wrong picks with no explanation of their own fall back to the hint, then to the generic line.
  if (wrongPicks.some((o) => !o.why)) messages.push(q.hint ?? GENERIC_WRONG);
  if (missing) messages.push(missing === 1 ? 'One more statement is true. Which one?' : `${missing} more statements are true. Which ones?`);
  return { right: false, messages: messages.length ? messages : [q.hint ?? GENERIC_WRONG] };
}

/**
 * Checks every question that is not yet right. A right one locks; a wrong, non-poll one gains a miss.
 * `verdicts[i]` is null for questions that were already right.
 */
export function checkQuiz(questions: Question[], state: QuizState): { state: QuizState; verdicts: (Verdict | null)[] } {
  const next = structuredClone(state);
  const verdicts = questions.map((q, i) => {
    if (state.right[i]) return null;
    const v = gradeQuestion(q, state.picks[i]);
    if (v.right) next.right[i] = true;
    else if (!q.poll) next.misses[i] += 1;
    // From the second miss on a choose-all question, point at one true statement still unchosen.
    if (!v.right && !q.poll && q.select === 'all' && next.misses[i] >= 2) {
      const unchosen = q.options.find((o, k) => o.correct && !state.picks[i].includes(k));
      if (unchosen) return { ...v, messages: [...v.messages, `Look again at this one: “${unchosen.text}”`] };
    }
    return v;
  });
  return { state: next, verdicts };
}

/** Picks after the student clicks option `option`: replaces for `one`, toggles for `all`. */
export function pickOption(q: Question, picks: number[], option: number): number[] {
  if (q.select === 'one') return [option];
  return picks.includes(option) ? picks.filter((p) => p !== option) : [...picks, option].sort((a, b) => a - b);
}

/**
 * A `match` pair: the definition at `question` gets term `option` (-1 clears it). A term goes with one
 * definition at a time, so another unlocked definition of the same block that had it loses it. A term
 * held by a pair that is already right (locked) can't be taken. Returns the new state and the questions changed.
 */
export function pickMatch(questions: Question[], state: QuizState, question: number, option: number): { state: QuizState; changed: number[] } {
  const q = questions[question];
  if (state.right[question] || q.definition === undefined) return { state, changed: [] };
  const sameBlock = (i: number) => i !== question && questions[i].group === q.group && questions[i].definition !== undefined;
  if (option >= 0 && questions.some((_, i) => sameBlock(i) && state.right[i] && state.picks[i][0] === option)) return { state, changed: [] };
  const next = structuredClone(state);
  next.picks[question] = option >= 0 && option < q.options.length ? [option] : [];
  const changed = [question];
  questions.forEach((_, i) => {
    if (option >= 0 && sameBlock(i) && !state.right[i] && state.picks[i][0] === option) {
      next.picks[i] = [];
      changed.push(i);
    }
  });
  return { state: next, changed };
}
