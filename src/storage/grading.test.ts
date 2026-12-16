import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { revealMap, strongHint } from '../grading/escape';
import { gradeStep } from '../grading/grade';
import { checkQuiz, emptyQuizState, quizPassed } from '../grading/quiz';
import { compileLesson } from '../lesson/compile';
import { lessonImageFiles } from '../lesson/lessonImages';
import { mapFromAnswer } from '../model/layout';
import { emptyMap, type Lesson, type QuizState, type StepTask } from '../model/types';
import { freshProgress, resetKeepingCredit, validProgress, type LessonProgress } from './progress';
import { ESCAPE, ESCAPE_TASKS, GENEROUS_QUIZ, lessonScore, MISS_FACTOR, questionCredit, quizCredit, scoreFloor, stepCredit } from './score';
import { decodeProgress, encodeProgress } from './suspend';

const lessonsDir = join(__dirname, '../../lessons');
const lessonFiles = readdirSync(lessonsDir).filter((f) => /\.ya?ml$/.test(f));
const load = (file: string) => compileLesson(readFileSync(join(lessonsDir, file), 'utf8'), file, { images: lessonImageFiles });
const withGrading = (file: string, grading: 'strict' | 'generous') =>
  compileLesson(`grading: ${grading}\n${readFileSync(join(lessonsDir, file), 'utf8')}`, file, { images: lessonImageFiles });

describe('grading setting', () => {
  it('defaults to generous, and accepts strict', () => {
    expect(load('butler.yaml').grading).toBe('generous');
    expect(withGrading('butler.yaml', 'strict').grading).toBe('strict');
    expect(() => compileLesson('id: t\ntitle: T\ngrading: lenient\nsteps:\n  - instructions: i\n    passage: "{{a|A}} so {{b|B}}"\n    answer: { conclusion: b, relations: [] }')).toThrow(/grading/);
  });

  it('allows strongHint on mapping steps only', () => {
    const base = 'id: t\ntitle: T\nsteps:\n  - instructions: i\n    passage: "{{a|A}} so {{b|B}}"\n    strongHint: Look at "so".\n    answer: { conclusion: b, relations: [{ type: support, from: [a], to: b }] }';
    expect(compileLesson(base).steps[0].strongHint).toBe('Look at "so".');
    expect(() =>
      compileLesson('id: t\ntitle: T\nsteps:\n  - task: quiz\n    instructions: q\n    strongHint: x\n    questions:\n      - { prompt: P, options: [{ text: A, correct: true }, { text: B }] }'),
    ).toThrow(/strongHint applies to mapping steps/);
  });
});

describe('strict grading reproduces the old numbers exactly', () => {
  const tasks = (ts: StepTask[]) => ({ grading: 'strict' as const, steps: ts.map((task) => ({ task, questions: [] })) });
  it('decays conclusion and evaluate steps by MISS_FACTOR per wrong check', () => {
    expect(lessonScore(tasks(['conclusion']), { scores: [1], misses: [1] })).toBe(80);
    expect(lessonScore(tasks(['conclusion']), { scores: [1], misses: [2] })).toBe(64);
    expect(lessonScore(tasks(['conclusion', 'structure', 'evaluate']), { scores: [1, 1, 1], misses: [1, 0, 2] })).toBe(81);
    expect(lessonScore(tasks(['conclusion', 'structure']), { scores: [1, 1], misses: [1, 5] })).toBe(90);
  });
  it('decays quiz questions by MISS_FACTOR each', () => {
    const qs = [{ poll: false }, { poll: false }];
    expect(quizCredit(qs, [1, 0], 'strict')).toBeCloseTo((MISS_FACTOR + 1) / 2);
    expect(quizCredit(qs, [2, 3], 'strict')).toBeCloseTo((MISS_FACTOR ** 2 + MISS_FACTOR ** 3) / 2);
  });
  it('a lesson file with grading: strict scores as before for u01', () => {
    const lesson = withGrading('u01-arguments-and-explanations.yaml', 'strict');
    const progress = {
      scores: lesson.steps.map(() => 1),
      misses: lesson.steps.map((_, i) => i % 3),
      quiz: lesson.steps.map((s) => (s.task === 'quiz' ? { picks: [], right: [], misses: s.questions.map((_, k) => k % 2) } : null)),
    };
    // The old formula, written out.
    const old = lesson.steps.reduce((sum, s, i) => {
      if (s.task === 'quiz') {
        const scored = s.questions.flatMap((q, k) => (q.poll ? [] : [MISS_FACTOR ** (k % 2)]));
        return sum + (scored.length ? scored.reduce((a, b) => a + b, 0) / scored.length : 1);
      }
      return sum + (s.task === 'conclusion' || s.task === 'evaluate' ? MISS_FACTOR ** (i % 3) : 1);
    }, 0);
    expect(lessonScore(lesson, progress)).toBe(Math.round((100 * old) / lesson.steps.length));
  });
});

describe('generous grading', () => {
  it('mapping steps earn full credit once right, however many checks', () => {
    for (const task of ['conclusion', 'structure', 'reword', 'evaluate'] as const) expect(stepCredit(task, true, 9, 'generous')).toBe(1);
    expect(stepCredit('structure', false, 0, 'generous')).toBe(0);
  });

  it('quiz questions: first wrong check free, then 0.1 each, never below 0.6', () => {
    expect([0, 1, 2, 3, 4, 5, 6, 20].map((m) => questionCredit(m, 'generous'))).toEqual([1, 1, 0.9, 0.8, 0.7, 0.6, 0.6, 0.6]);
    expect(GENEROUS_QUIZ).toEqual({ freeMisses: 1, missCost: 0.1, floor: 0.6 });
    expect(quizCredit([{ poll: false }, { poll: true }], [3, 9], 'generous')).toBeCloseTo(0.8);
  });

  it('a revealed step earns ESCAPE.revealCredit, under either setting', () => {
    expect(ESCAPE).toEqual({ hintAfter: 2, revealAfter: 6, revealCredit: 0.5 });
    expect(stepCredit('structure', true, 7, 'generous', true)).toBe(0.5);
    const lesson = { grading: 'generous' as const, steps: [{ task: 'structure' as const }, { task: 'structure' as const }] };
    expect(lessonScore(lesson, { scores: [1, 1], misses: [7, 0], revealed: [true, false] })).toBe(75);
    // Unfinished: the steps done still count.
    expect(lessonScore(lesson, { scores: [1, null], misses: [0, 0] })).toBe(50);
  });

  it('keeps a typical activity at or above about 80% for a student who finishes without revealing', () => {
    const floors = Object.fromEntries(['u01-arguments-and-explanations.yaml', 'u02-structure.yaml'].map((f) => [f, scoreFloor(load(f))]));
    expect(floors['u01-arguments-and-explanations.yaml']).toBe(87);
    // u01: 15 mapping steps at 1 and 7 quiz steps at 0.6; u02: 12 mapping steps at 1 and 10 quiz steps at 0.6.
    expect(floors['u02-structure.yaml']).toBe(82);
    // Revealing every mapping step as well: the lowest a finishing student can go.
    expect(scoreFloor(load('u01-arguments-and-explanations.yaml'), 1000, true)).toBe(53);
    expect(scoreFloor(load('u02-structure.yaml'), 1000, true)).toBe(55);
    for (const f of lessonFiles) expect(scoreFloor(load(f)), f).toBeGreaterThanOrEqual(80);
  });

  it('venn, count, counterexample and world steps guarantee what a map step does (full credit once passed)', () => {
    const steps = [{ task: 'venn' as const, venn: { mode: 'draw' as const } }, { task: 'count' as const, count: { ask: [1, 2, 3] } }, { task: 'counterexample' as const, counterexample: { valid: false } }, { task: 'world' as const, world: { mode: 'fill' as const } }];
    expect(scoreFloor({ grading: 'generous', steps })).toBe(100);
    expect(scoreFloor({ grading: 'generous', steps: [...steps, { task: 'structure' as const }] })).toBe(100);
    // Strict grading is unchanged: misses cost.
    expect(scoreFloor({ grading: 'strict', steps })).toBeLessThan(5);
    // 10 activity + 6 map/evaluate + 4 quiz steps, quizzes at their 0.6 floor: 10 + 6 + 2.4 of 20.
    const mix = [...steps.slice(0, 1), ...Array(9).fill(steps[0]), ...Array(6).fill({ task: 'structure' as const }), ...Array(4).fill({ task: 'quiz' as const, questions: [{ poll: false }] })];
    expect(scoreFloor({ grading: 'generous', steps: mix })).toBe(92);
  });
});

describe('showing the map', () => {
  // The revealed map must pass the step, or a student who asked for it would be stuck anyway.
  it.each(lessonFiles)('%s: the revealed map passes every step that offers the escape', (file) => {
    const lesson = load(file);
    lesson.steps.forEach((step, i) => {
      if (!ESCAPE_TASKS.has(step.task)) return;
      const r = gradeStep(lesson, i, revealMap(lesson, i));
      expect(r.earned, `step ${i + 1}`).toBe(r.possible);
    });
  });

  it('is saved, survives SCORM suspend_data, and is kept by a reset that keeps credit', () => {
    const lesson = load('sample-coached.yaml');
    const p: LessonProgress = { ...freshProgress(), stepIndex: 1, maps: [emptyMap(), revealMap(lesson, 1)], scores: [1, 1], misses: [0, 6], quiz: [null, null], revealed: [false, true] };
    const back = decodeProgress(lesson, encodeProgress(lesson, p))!;
    expect(back.revealed).toEqual([false, true]);
    expect(lessonScore(lesson, back)).toBe(lessonScore(lesson, p));
    expect(validProgress(JSON.parse(JSON.stringify(p)))!.revealed).toEqual([false, true]);
    expect(resetKeepingCredit(p).revealed).toEqual([false, true]);
  });

  it('progress saved before (no revealed entry; suspend_data version 2) still loads, with nothing revealed', () => {
    const lesson = load('sample-coached.yaml');
    const p: LessonProgress = { ...freshProgress(), stepIndex: 1, maps: [emptyMap(), emptyMap()], scores: [1, null], misses: [0, 2], quiz: [null, null] };
    const v4 = JSON.parse(encodeProgress(lesson, p));
    const v2 = JSON.stringify([2, ...v4.slice(1, 8), ...v4.slice(10)]);
    const back = decodeProgress(lesson, v2)!;
    expect(back).not.toBeNull();
    expect(back.revealed).toBeUndefined();
    expect(back.misses).toEqual([0, 2]);
    expect(validProgress({ stepIndex: 0, maps: [{ nodes: [], relations: [] }], scores: [null] })!.revealed).toBeUndefined();
    expect(validProgress({ stepIndex: 0, maps: [{ nodes: [], relations: [] }], scores: [null], revealed: ['x'] })).toBeNull();
  });
});

describe('stronger hints never reveal the answer (only "Show me the map" does, when asked)', () => {
  it.each(lessonFiles)('%s', (file) => {
    const lesson: Lesson = load(file);
    lesson.steps.forEach((step, i) => {
      if (!ESCAPE_TASKS.has(step.task) || step.task === 'quiz' || step.strongHint) return;
      const model = mapFromAnswer(lesson, step.answers[0]);
      for (const removed of model.nodes) {
        const claim = lesson.claims[removed.id.slice(2)];
        const map = { ...model, nodes: model.nodes.filter((n) => n !== removed), conclusion: model.conclusion === removed.id ? undefined : model.conclusion };
        const hint = strongHint(lesson, i, step.task === 'conclusion' ? null : gradeStep(lesson, i, map));
        expect(hint).not.toContain(claim.passageText.slice(0, 30));
        expect(hint).not.toContain(claim.modelText.slice(0, 30));
        if (claim.number) expect(hint).not.toContain(`(${claim.number})`);
      }
    });
  });
});

describe('quiz questions can always be answered', () => {
  // No escape is needed: each question has a right answer among its options, so elimination always ends.
  it.each(lessonFiles)('%s', (file) => {
    for (const step of load(file).steps.filter((s) => s.task === 'quiz')) {
      const state: QuizState = emptyQuizState(step.questions);
      state.picks = step.questions.map((x) => (x.poll ? [0] : x.options.flatMap((o, i) => (o.correct ? [i] : []))));
      expect(quizPassed(checkQuiz(step.questions, state).state)).toBe(true);
    }
  });
});
