import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { canCheckQuiz, checkQuiz, emptyQuizState, GENERIC_WRONG, gradeQuestion, normalizeQuiz, pickOption, quizFraction, quizPassed } from '../grading/quiz';
import { diagramFromLesson } from '../diagram/fromLesson';
import { emptyMap, type Lesson, type Question, type QuizState } from '../model/types';
import { freshProgress, resetKeepingCredit, validProgress, type LessonProgress } from '../storage/progress';
import { lessonScore, MISS_FACTOR, quizCredit } from '../storage/score';
import { decodeProgress, encodeProgress, lessonKey, SUSPEND_TARGET } from '../storage/suspend';
import { compileLesson } from './compile';
import { lessonImageFiles } from './lessonImages';

const lessonsDir = join(__dirname, '../../lessons');
const sample = () => compileLesson(readFileSync(join(lessonsDir, 'u01-arguments-and-explanations.yaml'), 'utf8'), 'u01-arguments-and-explanations.yaml', { images: lessonImageFiles });

const quizLesson = (steps: string, extra = '') => `
id: t
title: T
${extra}
steps:
${steps}
`;
const quizStep = (questions: string, extra = '') => `  - task: quiz
    instructions: q
${extra}
    questions:
${questions}`;
const structure = `  - instructions: s
    passage: "{{a|A}} so {{b|B}}"
    answer: { conclusion: b, relations: [{ type: support, from: [a], to: b }] }`;
const oneQ = `      - prompt: P
        options:
          - { text: A, correct: true }
          - { text: B }`;

describe('quiz compile errors', () => {
  const bad = (questions: string, pattern: RegExp, extra = '') => expect(() => compileLesson(quizLesson(quizStep(questions, extra)))).toThrow(pattern);
  const q = (body: string) => `      - prompt: P\n${body}`;

  it('needs questions on a quiz step, and forbids them elsewhere', () => {
    expect(() => compileLesson(quizLesson('  - task: quiz\n    instructions: q'))).toThrow(/lists no questions/);
    expect(() => compileLesson(quizLesson('  - task: quiz\n    instructions: q\n    questions: []'))).toThrow(/lists no questions/);
    expect(() => compileLesson(quizLesson(`${structure}\n    questions:\n${oneQ}`))).toThrow(/questions only apply to quiz steps/);
  });

  it('forbids map-step fields on a quiz step', () => {
    for (const field of ['answer: { conclusion: a, relations: [] }', 'alternatives: []', 'mistakes: []', 'evaluations: []', 'conclusionHints: {}', 'ask: full']) {
      bad(oneQ, /quiz step, which has no map to grade; remove/, `    ${field}`);
    }
  });

  it('needs at least 2 options', () => {
    bad(q('        options:\n          - { text: A, correct: true }'), /question 1 needs at least 2 options/);
  });

  it('checks the number of correct options', () => {
    bad(q('        options:\n          - { text: A }\n          - { text: B }'), /no `correct` option/);
    bad(q('        options:\n          - { text: A, correct: true }\n          - { text: B, correct: true }'), /select: one.*2 correct/);
    bad(q('        select: all\n        options:\n          - { text: A }\n          - { text: B }'), /no `correct` option/);
    expect(() => compileLesson(quizLesson(quizStep(q('        select: all\n        options:\n          - { text: A, correct: true }\n          - { text: B, correct: true }'))))).not.toThrow();
  });

  it('keeps polls free of correct options', () => {
    bad(q('        poll: true\n        options:\n          - { text: A, correct: true }\n          - { text: B }'), /poll, so none/);
    expect(() => compileLesson(quizLesson(quizStep(q('        poll: true\n        options:\n          - { text: A }\n          - { text: B }'))))).not.toThrow();
  });

  it('rejects typos and malformed entries with the step and question named', () => {
    bad(q('        options:\n          - { text: A, correc: true }\n          - { text: B }'), /step 1 question 1: options\.0: .*correc/);
    bad('      - options: []', /step 1 question 1: prompt/);
    bad('      - notaquestion', /step 1 question 1/);
  });

  describe('classify', () => {
    const classify = (body: string) => `      - classify:\n          prompt: Which?\n${body}`;
    it('needs an answer that is one of the categories', () => {
      bad(classify('          categories: [X, Y]\n          items:\n            - { text: t, answer: Z }'), /item 1: answer "Z" is not one of the categories \(X, Y\)/);
    });
    it('needs two distinct categories and some items', () => {
      bad(classify('          categories: [X]\n          items:\n            - { text: t, answer: X }'), /at least 2 categories/);
      bad(classify('          categories: [X, X]\n          items:\n            - { text: t, answer: X }'), /same category twice/);
      bad(classify('          categories: [X, Y]\n          items: []'), /lists no items/);
    });
  });
});

describe('quiz steps in a lesson', () => {
  it('a lesson of only quiz steps is valid', () => {
    const lesson = compileLesson(quizLesson(quizStep(oneQ)));
    expect(lesson.steps).toHaveLength(1);
    expect(lesson.steps[0]).toMatchObject({ task: 'quiz', answers: [], mistakes: [], evaluations: [] });
    expect(lesson.steps[0].questions).toHaveLength(1);
    expect(lesson.claims).toEqual({});
  });

  it('other steps have no questions', () => {
    expect(compileLesson(quizLesson(structure)).steps[0].questions).toEqual([]);
  });

  it('conclusion, reword and evaluate steps skip over quiz steps to find their structure step', () => {
    const lesson = compileLesson(
      quizLesson(
        [
          `  - task: conclusion\n    instructions: c\n    passage: "{{a|A}} so {{b|B}}"`,
          quizStep(oneQ),
          `  - instructions: s\n    answer: { conclusion: b, relations: [{ type: support, from: [a], to: b }] }`,
          quizStep(oneQ),
          `  - task: reword\n    instructions: r`,
        ].join('\n'),
      ),
    );
    const answers = lesson.steps[2].answers;
    expect(answers).toHaveLength(1);
    expect(lesson.steps[0].answers).toBe(answers);
    expect(lesson.steps[4].answers).toBe(answers);
    expect(lesson.steps[1].answers).toEqual([]);
    expect(lesson.steps[3].answers).toEqual([]);
  });

  it('a quiz step may add passage text (and claims) for a later step', () => {
    const lesson = compileLesson(quizLesson(`${quizStep(oneQ, '    passage: "{{a|A}} so {{b|B}}"')}\n  - instructions: s\n    answer: { conclusion: b, relations: [{ type: support, from: [a], to: b }] }`));
    expect(lesson.steps[0].passage).toBe('A so B');
    expect(Object.keys(lesson.claims)).toEqual(['a', 'b']);
  });

  it('diagrams skip quiz steps', () => {
    const lesson = sample();
    expect(diagramFromLesson(lesson).diagram?.conclusion).toBe('g1');
    expect(diagramFromLesson(lesson, 1).error).toMatch(/quiz step/);
    expect(diagramFromLesson(compileLesson(quizLesson(quizStep(oneQ)))).error).toMatch(/no mapping step/);
  });
});

describe('classify expansion', () => {
  const lesson = compileLesson(
    quizLesson(
      quizStep(`      - prompt: First
        options: [{ text: A, correct: true }, { text: B }]
      - classify:
          prompt: Argument, explanation, or neither?
          categories: [Argument, Explanation, Neither]
          items:
            - { text: "Item one.", answer: Explanation, hint: h1, explain: e1 }
            - { text: "Item two.\\n\\nSecond para.", answer: Neither }
      - classify:
          prompt: Again?
          categories: [Yes, No]
          items:
            - { text: "Item three.", answer: No }`),
    ),
  );
  const qs = lesson.steps[0].questions;

  it('makes one single-choice question per item, sharing the prompt and options', () => {
    expect(qs).toHaveLength(4);
    expect(qs[1]).toMatchObject({ prompt: 'Argument, explanation, or neither?', passage: 'Item one.', select: 'one', poll: false, hint: 'h1', explain: 'e1' });
    expect(qs[2].passage).toBe('Item two.\n\nSecond para.');
    expect(qs[2].hint).toBeUndefined();
  });

  it('keeps the categories in the authored order and marks the answer', () => {
    expect(qs[1].options.map((o) => [o.text, o.correct])).toEqual([['Argument', false], ['Explanation', true], ['Neither', false]]);
    expect(qs[2].options.map((o) => o.correct)).toEqual([false, false, true]);
  });

  it('groups the items of a block, and only those', () => {
    expect(qs.map((q) => q.group)).toEqual([undefined, 1, 1, 2]);
  });
});

describe('deterministic shuffle', () => {
  const options = Array.from({ length: 8 }, (_, i) => `          - { text: "opt ${i}"${i === 0 ? ', correct: true' : ''} }`).join('\n');
  const source = (id: string, shuffle = '') => quizLesson(quizStep(`      - prompt: P\n${shuffle}        options:\n${options}`)).replace('id: t', `id: ${id}`);
  const order = (src: string) => compileLesson(src).steps[0].questions[0].options.map((o) => o.text);

  it('gives the same order every time', () => {
    expect(order(source('t'))).toEqual(order(source('t')));
  });

  it('shuffles by default, differently for different lessons, and keeps every option', () => {
    const authored = Array.from({ length: 8 }, (_, i) => `opt ${i}`);
    expect(order(source('t'))).not.toEqual(authored);
    expect(order(source('t'))).not.toEqual(order(source('u')));
    expect([...order(source('t'))].sort()).toEqual(authored);
  });

  it('keeps the correct flag with its option', () => {
    const q = compileLesson(source('t')).steps[0].questions[0];
    expect(q.options.filter((o) => o.correct).map((o) => o.text)).toEqual(['opt 0']);
  });

  it('keeps the authored order with shuffle: false', () => {
    expect(order(source('t', '        shuffle: false\n'))).toEqual(Array.from({ length: 8 }, (_, i) => `opt ${i}`));
  });

  it('is seeded by step and question, so two identical questions can differ', () => {
    const two = compileLesson(quizLesson(quizStep(`      - prompt: P\n        options:\n${options}\n      - prompt: P\n        options:\n${options}`)));
    const [a, b] = two.steps[0].questions.map((q) => q.options.map((o) => o.text));
    expect(a).not.toEqual(b);
  });
});

/** A hand-made question list: a, b are right for `all`; `one` has c right. */
const q = (over: Partial<Question> & Pick<Question, 'options'>): Question => ({ prompt: 'P', select: 'one', poll: false, ...over });
const opt = (text: string, correct = false, why?: string) => ({ text, correct, why });

describe('gradeQuestion', () => {
  const one = q({ options: [opt('a', false, 'why a'), opt('b'), opt('c', true)], hint: 'the hint' });

  it('single choice: right when the correct option is picked', () => {
    expect(gradeQuestion(one, [2])).toEqual({ right: true, messages: [] });
  });
  it('single choice: wrong shows the option why, else the hint, else the generic line', () => {
    expect(gradeQuestion(one, [0])).toEqual({ right: false, messages: ['why a'] });
    expect(gradeQuestion(one, [1])).toEqual({ right: false, messages: ['the hint'] });
    expect(gradeQuestion({ ...one, hint: undefined }, [1])).toEqual({ right: false, messages: [GENERIC_WRONG] });
    expect(GENERIC_WRONG).toBe('Not quite. Look again.');
  });

  const all = q({ select: 'all', options: [opt('a', true), opt('b', true), opt('c', false, 'c is out'), opt('d')], hint: 'hint' });
  it('select all: right only for exactly the correct set', () => {
    expect(gradeQuestion(all, [0, 1]).right).toBe(true);
    expect(gradeQuestion(all, [0]).right).toBe(false);
    expect(gradeQuestion(all, [0, 1, 3]).right).toBe(false);
    expect(gradeQuestion(all, [0, 1, 2]).right).toBe(false);
  });
  it('select all: shows the why of each wrong pick, and says how many true ones are missing, not which', () => {
    expect(gradeQuestion(all, [0])).toEqual({ right: false, messages: ['One more statement is true. Which one?'] });
    expect(gradeQuestion(all, [0, 1, 2]).messages).toEqual(['c is out']);
    expect(gradeQuestion(all, [0, 2]).messages).toEqual(['c is out', 'One more statement is true. Which one?']);
    // A wrong pick with no why falls back to the hint.
    expect(gradeQuestion(all, [0, 1, 3]).messages).toEqual(['hint']);
  });

  it('polls are right as soon as anything is picked, and show the picked why', () => {
    const poll = q({ poll: true, options: [opt('yes', false, 'noted'), opt('no')] });
    expect(gradeQuestion(poll, [0])).toEqual({ right: true, messages: ['noted'] });
    expect(gradeQuestion(poll, [1])).toEqual({ right: true, messages: [] });
    expect(gradeQuestion(poll, []).right).toBe(false);
  });

  it('never mentions the correct option in feedback, in every sample question', () => {
    const lesson = sample();
    for (const step of lesson.steps) {
      for (const question of step.questions) {
        const correct = question.options.filter((o) => o.correct).map((o) => o.text);
        const n = question.options.length;
        for (let mask = 1; mask < 2 ** n; mask++) {
          const picks = question.options.flatMap((_, i) => ((mask >> i) & 1 ? [i] : []));
          if (question.select === 'one' && picks.length > 1) continue;
          const v = gradeQuestion(question, picks);
          if (v.right) continue;
          for (const text of correct) expect(v.messages.join(' ')).not.toContain(text);
        }
      }
    }
  });
});

describe('checkQuiz', () => {
  const questions = [
    q({ options: [opt('a', true), opt('b')] }),
    q({ options: [opt('a'), opt('b', true)] }),
    q({ poll: true, options: [opt('x'), opt('y')] }),
  ];

  it('needs a pick on every question that is not yet right', () => {
    const s = emptyQuizState(questions);
    expect(canCheckQuiz(questions, s)).toBe(false);
    s.picks = [[0], [0], [1]];
    expect(canCheckQuiz(questions, s)).toBe(true);
    s.picks[1] = [];
    expect(canCheckQuiz(questions, s)).toBe(false);
    s.right[1] = true; // already right: no pick needed
    expect(canCheckQuiz(questions, s)).toBe(true);
  });

  it('locks right questions, counts a miss per wrong check, and never counts polls', () => {
    let s: QuizState = { ...emptyQuizState(questions), picks: [[0], [0], [1]] };
    let r = checkQuiz(questions, s);
    expect(r.state.right).toEqual([true, false, true]);
    expect(r.state.misses).toEqual([0, 1, 0]);
    expect(quizFraction(r.state)).toBeCloseTo(2 / 3);
    expect(quizPassed(r.state)).toBe(false);
    expect(r.verdicts.map((v) => v?.right)).toEqual([true, false, true]);

    s = r.state;
    r = checkQuiz(questions, s);
    expect(r.state.misses).toEqual([0, 2, 0]); // a second wrong check on question 2
    expect(r.verdicts[0]).toBeNull(); // already right: not checked again

    s = { ...r.state, picks: [[1], [1], [0]] }; // question 1 is locked, so a wrong pick there doesn't matter
    r = checkQuiz(questions, s);
    expect(r.state.right).toEqual([true, true, true]);
    expect(r.state.misses).toEqual([0, 2, 0]);
    expect(quizPassed(r.state)).toBe(true);
    expect(quizFraction(r.state)).toBe(1);
  });

  it('pickOption replaces for single choice and toggles for select all', () => {
    expect(pickOption(questions[0], [0], 1)).toEqual([1]);
    const all = q({ select: 'all', options: [opt('a', true), opt('b'), opt('c')] });
    expect(pickOption(all, [], 2)).toEqual([2]);
    expect(pickOption(all, [2], 0)).toEqual([0, 2]);
    expect(pickOption(all, [0, 2], 0)).toEqual([2]);
  });

  it('normalizeQuiz drops picks that no longer fit the question', () => {
    const bad: QuizState = { picks: [[0, 7], [-1], []], right: [true, true, false], misses: [2, 1.5, 0] };
    const fixed = normalizeQuiz(questions, bad);
    expect(fixed.picks).toEqual([[0], [], []]);
    expect(fixed.right).toEqual([true, false, false]);
    expect(fixed.misses).toEqual([2, 0, 0]);
    expect(normalizeQuiz(questions, null)).toEqual(emptyQuizState(questions));
  });
});

describe('quiz scoring', () => {
  const two = [q({ options: [] }), q({ options: [] })];
  const withPoll = [q({ options: [] }), q({ poll: true, options: [] })];

  it('averages MISS_FACTOR ** misses over the non-poll questions', () => {
    expect(quizCredit(two, [0, 0])).toBe(1);
    expect(quizCredit(two, [1, 0])).toBeCloseTo((MISS_FACTOR + 1) / 2);
    expect(quizCredit(two, [2, 3])).toBeCloseTo((MISS_FACTOR ** 2 + MISS_FACTOR ** 3) / 2);
    expect(quizCredit(withPoll, [1, 5])).toBeCloseTo(MISS_FACTOR);
    expect(quizCredit([q({ poll: true, options: [] })], [0])).toBe(1);
    expect(quizCredit(two, [])).toBe(1);
  });

  const lesson = { steps: [{ task: 'quiz' as const, questions: two }, { task: 'structure' as const, questions: [] }] };
  const state = (misses: number[]): QuizState => ({ picks: [[0], [0]], right: [true, true], misses });

  it('earns nothing until the quiz is passed, then the decayed credit', () => {
    expect(lessonScore(lesson, { scores: [0.5, null], misses: [0, 0], quiz: [state([0, 0]), null] })).toBe(0);
    expect(lessonScore(lesson, { scores: [1, null], misses: [0, 0], quiz: [state([0, 0]), null] })).toBe(50);
    // mean(0.8, 1) = 0.9 -> 90% of half the lesson
    expect(lessonScore(lesson, { scores: [1, null], misses: [0, 0], quiz: [state([1, 0]), null] })).toBe(45);
    expect(lessonScore(lesson, { scores: [1, 1], misses: [0, 0], quiz: [state([1, 0]), null] })).toBe(95);
  });

  it('ignores the step-level miss count on a quiz step, and a missing quiz state', () => {
    expect(lessonScore(lesson, { scores: [1, null], misses: [9, 0], quiz: [state([0, 0]), null] })).toBe(50);
    expect(lessonScore(lesson, { scores: [1, null], misses: [0, 0] })).toBe(50);
  });

  it('is unchanged for other tasks', () => {
    const l = { steps: [{ task: 'conclusion' as const, questions: [] }, { task: 'structure' as const, questions: [] }] };
    expect(lessonScore(l, { scores: [1, 1], misses: [1, 5], quiz: [null, null] })).toBe(90);
  });
});

describe('saved quiz progress', () => {
  const base = { stepIndex: 0, maps: [emptyMap()], scores: [null] };

  it('still accepts progress saved before quiz steps existed', () => {
    const old = validProgress({ ...base, misses: [1], completed: false });
    expect(old).toMatchObject({ misses: [1], quiz: [null] });
    expect(validProgress(base)?.quiz).toEqual([null]);
  });

  it('keeps quiz state, padded to the number of scores', () => {
    const state = { picks: [[1], []], right: [true, false], misses: [0, 2] };
    const p = validProgress({ ...base, scores: [0.5, null], maps: [emptyMap(), emptyMap()], quiz: [state] })!;
    expect(p.quiz).toEqual([state, null]);
  });

  it('rejects malformed quiz state', () => {
    const good = { picks: [[0]], right: [true], misses: [0] };
    for (const bad of ['x', 3, [1], [{}], [{ ...good, picks: [['a']] }], [{ ...good, right: [1] }], [{ ...good, misses: [-1] }], [{ ...good, misses: [] }], [{ ...good, picks: [[1.5]] }]]) {
      expect(validProgress({ ...base, quiz: bad })).toBeNull();
    }
  });

  it('reset where credit is kept clears picks but keeps every wrong try', () => {
    const p: LessonProgress = {
      stepIndex: 1,
      maps: [emptyMap(), emptyMap()],
      scores: [1, 0.5],
      misses: [2, 1],
      quiz: [null, { picks: [[0], [1]], right: [true, false], misses: [0, 3] }],
      completed: true,
    };
    expect(resetKeepingCredit(p)).toEqual({
      ...freshProgress(),
      misses: [2, 1],
      quiz: [null, { picks: [[], []], right: [false, false], misses: [0, 3] }],
    });
    expect(freshProgress().quiz).toEqual([null]);
  });
});

describe('quiz suspend_data', () => {
  const lesson = sample();
  const quizStepIndex = lesson.steps.findIndex((s) => s.task === 'quiz');
  const questions = lesson.steps[quizStepIndex].questions;

  const progress = (state: QuizState | null, stepIndex = 0): LessonProgress => ({
    stepIndex,
    maps: Array.from({ length: stepIndex + 1 }, () => emptyMap()),
    scores: Array.from({ length: stepIndex + 1 }, () => null),
    misses: Array.from({ length: stepIndex + 1 }, () => 0),
    quiz: Array.from({ length: stepIndex + 1 }, (_, i) => (i === quizStepIndex ? state : null)),
    completed: false,
  });

  it('round-trips picks, which questions are right, and misses', () => {
    const state = emptyQuizState(questions);
    state.picks = questions.map((qu, i) => (qu.select === 'all' ? [0, qu.options.length - 1] : [i % qu.options.length]));
    state.right = questions.map((_, i) => i % 2 === 0);
    state.misses = questions.map((_, i) => (i % 3));
    const p = progress(state);
    expect(decodeProgress(lesson, encodeProgress(lesson, p))).toEqual(p);
  });

  it('round-trips quiz state with no misses, and a step with nothing answered', () => {
    const state = emptyQuizState(questions);
    state.picks[0] = [1];
    const p = progress(state);
    expect(decodeProgress(lesson, encodeProgress(lesson, p))).toEqual(p);
    expect(decodeProgress(lesson, encodeProgress(lesson, progress(null)))).toEqual(progress(null));
    // Misses kept with the picks cleared (after a reset) are still saved.
    const cleared = { ...emptyQuizState(questions), misses: questions.map(() => 1) };
    expect(decodeProgress(lesson, encodeProgress(lesson, progress(cleared)))).toEqual(progress(cleared));
  });

  it('is compact', () => {
    const state: QuizState = {
      picks: questions.map((qu) => qu.options.map((_, k) => k)),
      right: questions.map(() => true),
      misses: questions.map(() => 9),
    };
    const data = encodeProgress(lesson, progress(state, lesson.steps.length - 1));
    expect(data.length).toBeLessThan(SUSPEND_TARGET / 4);
    expect(data.length - encodeProgress(lesson, progress(null, lesson.steps.length - 1)).length).toBeLessThan(10 * questions.length + 10);
  });

  it('decodes data from the format before quiz steps to null rather than misreading it', () => {
    const v1 = JSON.stringify([1, 0, 0, 0, [-1], [0], lessonKey(lesson), [-1, [], []]]);
    expect(decodeProgress(lesson, v1)).toBeNull();
  });

  it('discards data whose quiz entries do not fit the questions', () => {
    const state = emptyQuizState(questions);
    state.picks[0] = [0];
    const parsed = JSON.parse(encodeProgress(lesson, progress(state)));
    parsed[7][quizStepIndex][0] = [999];
    expect(decodeProgress(lesson, JSON.stringify(parsed))).toBeNull();
    parsed[7][quizStepIndex] = [[0, 0]];
    expect(decodeProgress(lesson, JSON.stringify(parsed))).toBeNull();
  });

  it('changes the lesson key when a quiz step gains or loses a question or an option', () => {
    const key = lessonKey(lesson);
    const edit = (f: (s: Lesson['steps'][number]) => Lesson['steps'][number]): Lesson => ({ ...lesson, steps: lesson.steps.map((s, i) => (i === quizStepIndex ? f(s) : s)) });
    const fewerQuestions = edit((s) => ({ ...s, questions: s.questions.slice(1) }));
    const fewerOptions = edit((s) => ({ ...s, questions: s.questions.map((qu, i) => (i === 0 ? { ...qu, options: qu.options.slice(1) } : qu)) }));
    expect(lessonKey(fewerQuestions)).not.toBe(key);
    expect(lessonKey(fewerOptions)).not.toBe(key);
    // ...so saves made before the change are discarded.
    const data = encodeProgress(lesson, progress(emptyQuizState(questions)));
    expect(decodeProgress(fewerQuestions, data)).toBeNull();
    expect(decodeProgress(fewerOptions, data)).toBeNull();
    expect(decodeProgress(lesson, data)).not.toBeNull();
  });

  it('leaves the key of a lesson with no quiz steps depending only on its claims', () => {
    const plain = compileLesson(quizLesson(structure));
    expect(lessonKey(plain)).toBe(lessonKey({ ...plain, steps: [...plain.steps] }));
  });
});

describe('sample lesson (u01)', () => {
  it('has quiz steps with a classify block and a select-all question, and a poll at the end', () => {
    const lesson = sample();
    expect(lesson.steps.map((s) => s.task)).toEqual([
      'quiz', 'quiz', 'quiz', 'structure', 'quiz', 'conclusion', 'structure', 'conclusion', 'structure', 'quiz', 'conclusion',
      'structure', 'conclusion', 'structure', 'conclusion', 'structure', 'conclusion', 'structure', 'quiz', 'conclusion', 'structure', 'quiz',
    ]);
    expect(lesson.steps[2].questions.filter((x) => x.group !== undefined)).toHaveLength(8);
    expect(lesson.steps[1].questions.filter((x) => x.select === 'all')).toHaveLength(3);
    expect(lesson.steps[21].questions.filter((x) => x.poll)).toHaveLength(1);
  });

  it('every quiz step is passed by picking the correct options', () => {
    for (const step of sample().steps.filter((s) => s.task === 'quiz')) {
      const { questions } = step;
      const state = emptyQuizState(questions);
      state.picks = questions.map((x) => (x.poll ? [0] : x.options.flatMap((o, i) => (o.correct ? [i] : []))));
      expect(quizPassed(checkQuiz(questions, state).state)).toBe(true);
    }
  });
});

describe('choose-all nudge', () => {
  it('names one unchosen true statement from the second miss', async () => {
    const { checkQuiz, emptyQuizState } = await import('../grading/quiz');
    const question = { prompt: 'p', select: 'all', options: [{ text: 'a', correct: true }, { text: 'b', correct: true }, { text: 'c', correct: false }] } as never;
    let state = { ...emptyQuizState([question]), picks: [[0]] };
    let out = checkQuiz([question], state);
    expect(out.verdicts[0]!.messages.join(' ')).not.toContain('Look again at this one');
    state = { ...out.state, picks: [[0]] };
    out = checkQuiz([question], state);
    expect(out.verdicts[0]!.messages.at(-1)).toBe('Look again at this one: “b”');
  });
});
