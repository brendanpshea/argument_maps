import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { withKeyEvaluations } from '../grading/grade';
import { compileLesson } from '../lesson/compile';
import { lessonImageFiles } from '../lesson/lessonImages';
import { autoLayout, mapFromAnswer } from '../model/layout';
import { emptyQuizState } from '../grading/quiz';
import { keyAnswer } from '../groups/vennStep';
import { emptyMap, isActivityTask, partOf, type ActivityState, type ArgumentMap, type Lesson, type QuizState, type StepTask } from '../model/types';
import { localProgressStore, resetKeepingCredit, validProgress, type LessonProgress } from './progress';
import { createScormStore, findApi, formatSessionTime, type ScormApi } from './scorm';
import { DECAYING_TASKS, lessonScore, MISS_FACTOR, stepCredit } from './score';
import { decodeProgress, encodeProgress, lessonStamp, SUSPEND_LIMIT, SUSPEND_TARGET } from './suspend';

const lessonsDir = join(__dirname, '../../lessons');
const lessons = readdirSync(lessonsDir)
  .filter((f) => /\.ya?ml$/.test(f))
  .map((f) => compileLesson(readFileSync(join(lessonsDir, f), 'utf8'), f, { images: lessonImageFiles }));

/** Quiz state with every question answered correctly (the first correct option, and for polls the first option). */
function rightQuiz(questions: Lesson['steps'][number]['questions'], seed = 0): QuizState {
  const state = emptyQuizState(questions);
  questions.forEach((q, i) => {
    const correct = q.options.flatMap((o, k) => (o.correct ? [k] : []));
    state.picks[i] = q.poll ? [0] : correct;
    state.right[i] = true;
    state.misses[i] = q.poll ? 0 : (i + seed) % 3;
  });
  return state;
}

/** A venn or count step answered with its key, after a wrong check on each part. */
function rightActivity(step: Lesson['steps'][number]): ActivityState | null {
  if (step.venn) {
    const k = keyAnswer(step.venn);
    return { kind: 'venn', shaded: k.shaded, mark: k.mark, verdict: k.verdict, right: step.venn.mode === 'draw' ? [true, true] : [true], misses: step.venn.mode === 'draw' ? [1, 0] : [2] };
  }
  if (step.count) {
    const d = step.count;
    return { kind: 'count', picks: d.ask.map((a) => (a === 'count' ? d.count : a === 'strength' ? (d.strength === 'strong' ? 0 : 1) : d.weaken!.options.findIndex((o) => o.correct))), right: d.ask.map(() => true), misses: d.ask.map((_, i) => i) };
  }
  return null;
}

/** Progress as if the student had finished the lesson with every step's model answer. */
function modelProgress(lesson: Lesson): LessonProgress {
  // A quiz step carries the map through unchanged.
  const maps: ArgumentMap[] = [];
  lesson.steps.forEach((step, i) => {
    // (A part starts from an empty map.)
    if (isActivityTask(step.task)) return maps.push(i === partOf(lesson, i).start ? emptyMap() : structuredClone(maps[i - 1] ?? emptyMap()));
    const model = mapFromAnswer(lesson, step.answers[0]);
    maps.push(step.task === 'evaluate' ? withKeyEvaluations(lesson, step, model) : model);
  });
  return {
    stepIndex: lesson.steps.length - 1,
    maps,
    scores: lesson.steps.map(() => 1),
    misses: lesson.steps.map((_, i) => i % 3),
    quiz: lesson.steps.map((step, i) => (step.task === 'quiz' ? rightQuiz(step.questions, i) : null)),
    ...(lesson.steps.some((s) => s.venn || s.count) ? { activity: lesson.steps.map((step) => rightActivity(step)) } : {}),
    completed: true,
  };
}

/** A map without ids or sub-pixel positions, so two maps can be compared by what they say. */
function canon(m: ArgumentMap, positions = true) {
  const idx = (id: string) => m.nodes.findIndex((n) => n.id === id);
  const pos = (p?: { x: number; y: number }) => (positions && p ? [Math.round(p.x), Math.round(p.y)] : null);
  return {
    nodes: m.nodes.map((n) => [n.source, n.text, pos(n.position)]),
    relations: m.relations.map((r) => [r.type, r.from.map(idx), idx(r.to), r.evaluation ?? null, pos(r.position)]),
    conclusion: m.conclusion === undefined ? -1 : idx(m.conclusion),
  };
}
const canonProgress = (p: LessonProgress, positions = true) => ({ ...p, maps: p.maps.map((m) => canon(m, positions)) });

const lessonWith = (tasks: StepTask[]) => ({ steps: tasks.map((task) => ({ task, questions: [] })) });
const progressOf = (scores: (number | null)[], misses: number[], quiz: (QuizState | null)[] = []) => ({ scores, misses, quiz });

describe('lessonScore', () => {
  it('gives mapping steps full credit however many tries they took', () => {
    const lesson = lessonWith(['structure', 'reword']);
    expect(lessonScore(lesson, progressOf([1, 1], [5, 9]))).toBe(100);
  });

  it('decays pick steps by 0.8 per wrong check', () => {
    expect(MISS_FACTOR).toBe(0.8);
    expect(stepCredit('conclusion', true, 0)).toBe(1);
    expect(stepCredit('conclusion', true, 1)).toBeCloseTo(0.8);
    expect(stepCredit('evaluate', true, 2)).toBeCloseTo(0.64);
    expect(lessonScore(lessonWith(['conclusion']), progressOf([1], [1]))).toBe(80);
    expect(lessonScore(lessonWith(['conclusion']), progressOf([1], [2]))).toBe(64);
  });

  it('weighs steps equally and rounds', () => {
    const lesson = lessonWith(['conclusion', 'structure', 'evaluate']);
    // (0.8 + 1 + 0.64) / 3 = 0.8133
    expect(lessonScore(lesson, progressOf([1, 1, 1], [1, 0, 2]))).toBe(81);
    // 2/3 of the steps passed
    expect(lessonScore(lesson, progressOf([1, 1, null], [0, 0, 0]))).toBe(67);
  });

  it('gives nothing for a step that is not passed, even with partial marks', () => {
    const lesson = lessonWith(['structure', 'structure']);
    expect(lessonScore(lesson, progressOf([0.9, null], [3, 0]))).toBe(0);
    expect(lessonScore(lessonWith([]), progressOf([], []))).toBe(0);
  });

  it('decays exactly the tasks in DECAYING_TASKS', () => {
    expect([...DECAYING_TASKS].sort()).toEqual(['conclusion', 'evaluate']);
  });
});

describe('validProgress', () => {
  const base = { stepIndex: 0, maps: [emptyMap()], scores: [null] };
  it('treats missing misses as zeros', () => {
    expect(validProgress({ ...base, scores: [null, 1], maps: [emptyMap(), emptyMap()], completed: false })?.misses).toEqual([0, 0]);
  });
  it('keeps misses, including more than there are scores', () => {
    expect(validProgress({ ...base, misses: [2, 1] })?.misses).toEqual([2, 1]);
  });
  it('rejects malformed misses', () => {
    for (const bad of ['x', 3, [1.5], [-1], ['a'], [null]]) expect(validProgress({ ...base, misses: bad })).toBeNull();
  });
});

describe('suspend_data encoding', () => {
  it.each(lessons.map((l) => [l.id, l] as const))('%s round-trips with model answers in every step', (_id, lesson) => {
    const progress = modelProgress(lesson);
    const data = encodeProgress(lesson, progress);
    expect(data.length, `${lesson.id}: ${data.length} chars`).toBeLessThan(SUSPEND_LIMIT);
    const back = decodeProgress(lesson, data);
    expect(back).not.toBeNull();
    expect(validProgress(back)).not.toBeNull();
    // Positions are rounded to whole pixels; the rest must match exactly.
    expect(canonProgress(back!)).toEqual(canonProgress(progress));
  });

  it('discards progress saved before the lesson gained or lost a claim', () => {
    const lesson = lessons[0];
    const data = encodeProgress(lesson, modelProgress(lesson));
    const [first, ...rest] = Object.entries(lesson.claims);
    const edited = { ...lesson, claims: Object.fromEntries([...rest, ['added', first[1]]]) };
    expect(decodeProgress(lesson, data)).not.toBeNull();
    expect(decodeProgress(edited, data)).toBeNull();
  });

  it('round-trips a fresh lesson and partial progress', () => {
    const lesson = lessons[0];
    const fresh: LessonProgress = { stepIndex: 0, maps: [emptyMap()], scores: [null], misses: [0], quiz: [null], completed: false };
    expect(decodeProgress(lesson, encodeProgress(lesson, fresh))).toEqual(fresh);
    const partial = modelProgress(lesson);
    partial.stepIndex = 0;
    partial.maps = partial.maps.slice(0, 1);
    partial.scores = [0.5];
    partial.quiz = partial.quiz.slice(0, 1);
    partial.completed = false;
    const back = decodeProgress(lesson, encodeProgress(lesson, partial))!;
    expect(back.scores).toEqual([0.5]);
    expect(canonProgress(back)).toEqual(canonProgress(partial));
  });

  it.each(lessons.map((l) => [l.id, l] as const))('%s keeps wrong tries and shown maps through a reset and a reload', (_id, lesson) => {
    const done = modelProgress(lesson);
    const spoiled: LessonProgress = {
      ...done,
      misses: done.misses.map(() => 3),
      quiz: done.quiz.map((q) => q && { ...q, misses: q.misses.map(() => 3) }),
      activity: (done.activity ?? []).map((a) => a && { ...a, misses: a.misses.map(() => 3) }),
      revealed: lesson.steps.map((s) => s.task === 'structure'),
    };
    const reset = resetKeepingCredit(spoiled);
    const back = decodeProgress(lesson, encodeProgress(lesson, reset))!;
    expect(back.misses).toEqual(reset.misses);
    lesson.steps.forEach((_, i) => {
      expect(back.quiz[i]?.misses).toEqual(reset.quiz[i]?.misses);
      expect(back.activity?.[i]?.misses).toEqual(reset.activity?.[i]?.misses);
      expect(!!back.revealed?.[i]).toBe(!!reset.revealed?.[i]);
      expect(back.scores[i] ?? null).toBeNull();
    });
  });

  it('never reads a partial score as a pass', () => {
    const lesson = lessons[0];
    const p: LessonProgress = { stepIndex: 0, maps: [emptyMap()], scores: [0.996], misses: [0], quiz: [null], completed: false };
    expect(decodeProgress(lesson, encodeProgress(lesson, p))!.scores[0]).toBeLessThan(1);
  });

  it('returns null for empty, corrupt or foreign data', () => {
    const lesson = lessons[0];
    for (const bad of ['', 'x', '{}', '[]', '[2,0,0,0,[],[]]', '[1,0,0,0,[-1],[0],[0,[[99]],[]]]', '[1,0,5,0,[-1],[0],[-1,[],[]]]']) {
      expect(decodeProgress(lesson, bad)).toBeNull();
    }
  });

  it('degrades when too long: first drops positions, then earlier maps', () => {
    const lesson = lessons.find((l) => l.id === 'zoos') ?? lessons[0];
    const base = modelProgress(lesson);
    const bloat = (n: number): LessonProgress => ({
      ...base,
      maps: base.maps.map((m, i) => ({ ...m, nodes: m.nodes.map((node) => ({ ...node, text: node.text + ` ${'word '.repeat(n)}${i}` })) })),
    });
    // Grow the text until the full encoding no longer fits: the next encoding drops positions only (flags = 1).
    const flagsOf = (n: number) => JSON.parse(encodeProgress(lesson, bloat(n)))[1] as number;
    let n = 1;
    while (flagsOf(n) === 0) n++;
    expect(flagsOf(n)).toBe(1);
    const noPositions = decodeProgress(lesson, encodeProgress(lesson, bloat(n)))!;
    expect(encodeProgress(lesson, bloat(n)).length).toBeLessThanOrEqual(SUSPEND_TARGET);
    expect(noPositions.maps).toHaveLength(base.maps.length);
    // Laid out afresh rather than kept.
    expect(canon(noPositions.maps[0])).toEqual(canon(autoLayout(bloat(n).maps[0])));
    expect(noPositions.maps[0].nodes.map((x) => x.text)).toEqual(bloat(n).maps[0].nodes.map((x) => x.text));

    // Very long: only the current map survives, copied into every earlier step.
    const huge = bloat(60);
    const data = encodeProgress(lesson, huge);
    const back = decodeProgress(lesson, data)!;
    expect(validProgress(back)).not.toBeNull();
    expect(back.maps).toHaveLength(huge.stepIndex + 1);
    expect(canon(back.maps[0], false)).toEqual(canon(huge.maps[huge.stepIndex], false));
    expect(back.scores).toEqual(huge.scores);
    expect(back.misses).toEqual(huge.misses);
  });

  it('reports the largest encoding across the lessons', () => {
    const sizes = lessons.map((l) => [l.id, encodeProgress(l, modelProgress(l)).length] as const);
    console.log('suspend_data sizes (model answers, every step):', JSON.stringify(sizes));
    expect(Math.max(...sizes.map(([, n]) => n))).toBeLessThanOrEqual(SUSPEND_TARGET);
  });
});

/** An in-memory LMS: records every call, and keeps data between launches like a real one. */
function fakeLms(initial: Record<string, string> = {}) {
  const data: Record<string, string> = { 'cmi.core.lesson_status': 'not attempted', ...initial };
  const calls: string[] = [];
  const api: ScormApi = {
    LMSInitialize: () => (calls.push('LMSInitialize'), 'true'),
    LMSFinish: () => (calls.push('LMSFinish'), 'true'),
    LMSGetValue: (k) => data[k] ?? '',
    LMSSetValue: (k, v) => ((data[k] = v), calls.push(`set ${k}=${v}`), 'true'),
    LMSCommit: () => (calls.push('LMSCommit'), 'true'),
  };
  return { api, data, calls };
}

describe('SCORM store', () => {
  const lesson = lessons[0];
  const noWindow = { target: null };

  it('initialises, and moves "not attempted" to "incomplete"', () => {
    const { api, data, calls } = fakeLms();
    createScormStore(lesson, api, noWindow);
    expect(calls[0]).toBe('LMSInitialize');
    expect(data['cmi.core.lesson_status']).toBe('incomplete');
  });

  it('saves progress to suspend_data and restores it in the next session', () => {
    const { api, data } = fakeLms();
    const store = createScormStore(lesson, api, noWindow);
    expect(store.load(lesson.id)).toBeNull();
    const progress = modelProgress(lesson);
    progress.completed = false;
    store.save(lesson.id, progress);
    expect(data['cmi.core.lesson_status']).toBe('incomplete');
    expect(data['cmi.suspend_data'].length).toBeLessThan(SUSPEND_LIMIT);

    const next = createScormStore(lesson, fakeLmsFrom(data).api, noWindow);
    expect(canonProgress(next.load(lesson.id)!)).toEqual(canonProgress(progress));
  });

  it('reports a score that never goes down, and passes for good', () => {
    const { api, data } = fakeLms();
    const store = createScormStore(lesson, api, noWindow);
    store.report!(40, false);
    expect([data['cmi.core.score.raw'], data['cmi.core.score.min'], data['cmi.core.score.max']]).toEqual(['40', '0', '100']);
    store.report!(25, false);
    expect(data['cmi.core.score.raw']).toBe('40');
    store.report!(100.4, false);
    expect(data['cmi.core.score.raw']).toBe('100');
    expect(data['cmi.core.lesson_status']).toBe('incomplete');
    store.report!(100, true);
    expect(data['cmi.core.lesson_status']).toBe('passed');
    store.report!(0, false); // e.g. after a reset
    expect(data['cmi.core.lesson_status']).toBe('passed');
    expect(data['cmi.core.score.raw']).toBe('100');
  });

  it('remembers the best score and passed status across launches', () => {
    const first = fakeLms();
    const s1 = createScormStore(lesson, first.api, noWindow);
    s1.report!(90, true);
    const second = fakeLmsFrom(first.data);
    const s2 = createScormStore(lesson, second.api, noWindow);
    s2.report!(50, false);
    expect(second.data['cmi.core.score.raw']).toBe('90');
    expect(second.data['cmi.core.lesson_status']).toBe('passed');
  });

  it('closes the session on pagehide: session_time, exit=suspend unless passed, LMSFinish once', () => {
    let hide = () => {};
    let t = 1_000_000;
    const target = { addEventListener: (_: string, fn: () => void) => void (hide = fn) };
    const { api, data, calls } = fakeLms();
    createScormStore(lesson, api, { target, now: () => t });
    t += 3_725_000;
    hide();
    hide();
    expect(data['cmi.core.session_time']).toBe('01:02:05');
    expect(data['cmi.core.exit']).toBe('suspend');
    expect(calls.filter((c) => c === 'LMSFinish')).toHaveLength(1);

    const done = fakeLms();
    const store = createScormStore(lesson, done.api, noWindow);
    store.report!(100, true);
    store.finish();
    expect(done.data['cmi.core.exit']).toBe('');
  });

  it('keeps credit on reset (the player reads keepsCredit)', () => {
    expect(createScormStore(lesson, fakeLms().api, noWindow).keepsCredit).toBe(true);
  });

  it('warns and works unsaved without an LMS API', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const store = createScormStore(lesson, null, noWindow);
    expect(warn).toHaveBeenCalled();
    expect(store.load(lesson.id)).toBeNull();
    expect(() => {
      store.save(lesson.id, modelProgress(lesson));
      store.report!(50, false);
      store.clear(lesson.id);
      store.finish();
    }).not.toThrow();
    warn.mockRestore();
  });

  it('formats session time', () => {
    expect(formatSessionTime(0)).toBe('00:00:00');
    expect(formatSessionTime(59_400)).toBe('00:00:59');
    expect(formatSessionTime(36_000_000)).toBe('10:00:00');
  });
});

function fakeLmsFrom(data: Record<string, string>) {
  return fakeLms(data);
}

describe('findApi', () => {
  it('finds the API in a parent frame, and in the opener', () => {
    const api = fakeLms().api;
    const top = { API: api } as { API?: unknown; parent?: unknown };
    top.parent = top;
    const frame = { parent: { parent: top } };
    expect(findApi(frame as never)).toBe(api);
    expect(findApi({ opener: top } as never)).toBe(api);
    expect(findApi({} as never)).toBeNull();
  });
});

describe('browser progress and lesson edits', () => {
  const items = new Map<string, string>();
  const [file] = readdirSync(join(import.meta.dirname, '../../lessons')).filter((f) => /^u01-.*\.yaml$/.test(f));
  const source = readFileSync(join(import.meta.dirname, '../../lessons', file), 'utf8');
  const lesson = compileLesson(source, file, { images: lessonImageFiles });
  const progress: LessonProgress = { stepIndex: 0, maps: [emptyMap()], scores: [1], misses: [2], quiz: [null], completed: false };
  const withStorage = (run: () => void) => {
    items.clear();
    vi.stubGlobal('localStorage', { getItem: (k: string) => items.get(k) ?? null, setItem: (k: string, v: string) => void items.set(k, v), removeItem: (k: string) => void items.delete(k) });
    try {
      run();
    } finally {
      vi.unstubAllGlobals();
    }
  };

  it('keeps work on the same version, and sets it aside when the steps, questions or claims change', () =>
    withStorage(() => {
      localProgressStore.save(lesson.id, progress, lessonStamp(lesson));
      expect(localProgressStore.load(lesson.id, lessonStamp(lesson))).toEqual(progress);
      const shorter = { ...lesson, steps: lesson.steps.slice(1) } as Lesson;
      const fewerClaims = { ...lesson, claims: Object.fromEntries(Object.entries(lesson.claims).slice(1)) } as Lesson;
      for (const edited of [shorter, fewerClaims]) expect(localProgressStore.load(lesson.id, lessonStamp(edited))).toBeNull();
      // Wording alone does not lose a student's work.
      expect(lessonStamp({ ...lesson, title: 'Another title' })).toBe(lessonStamp(lesson));
    }));

  it('keeps work saved before versions were recorded', () =>
    withStorage(() => {
      localProgressStore.save(lesson.id, progress);
      expect(localProgressStore.load(lesson.id, lessonStamp(lesson))).toEqual(progress);
    }));
});
