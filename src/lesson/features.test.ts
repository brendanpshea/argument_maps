import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { coachHow, coachProgress, coachTargets } from '../grading/coach';
import { gradeStep } from '../grading/grade';
import { checkQuiz, emptyQuizState, gradeQuestion, pickMatch, quizPassed } from '../grading/quiz';
import { mapFromAnswer } from '../model/layout';
import * as ops from '../model/ops';
import { emptyMap, partOf, type ArgumentMap, type Lesson } from '../model/types';
import { lessonScore, MISS_FACTOR } from '../storage/score';
import { decodeProgress, encodeProgress } from '../storage/suspend';
import { compileLesson } from './compile';
import { lessonImageFiles } from './lessonImages';
import { tapSegments } from './tapSegments';
import { asAnswer, expandVariants } from './variants';

const lessonsDir = join(__dirname, '../../lessons');
const lessonFiles = readdirSync(lessonsDir).filter((f) => /\.ya?ml$/.test(f));
const load = (file: string) => compileLesson(readFileSync(join(lessonsDir, file), 'utf8'), file, { images: lessonImageFiles });

/* ---------------- Coached steps ---------------- */

const coached = (coach: string, extra = '', answer = '{ conclusion: c1, relations: [{ type: support, from: [c2], to: c1 }, { type: support, from: [c3], to: c1 }] }') => `
id: t
title: T
${extra}
steps:
  - instructions: i
    passage: "{{c1|Take an umbrella}} because {{c2|rain is forecast}} and {{c3|your coat leaks}}. {{c4|It is Tuesday}}."
    coach:
${coach}
    answer: ${answer}
`;
const full = `      - { say: "Add (1).", until: { claim: c1 } }
      - { say: "Star it.", until: { conclusion: c1 } }
      - { say: "Add (2).", until: { claim: c2 } }
      - { say: "Link.", until: { relation: { type: support, from: [c2], to: c1 } } }
      - { say: "And (3).", until: [{ claim: c3 }, { relation: { type: support, from: [c3], to: c1 } }] }
      - { say: "Check.", until: checked }`;

const node = (m: ArgumentMap, claim: string) => m.nodes.find((n) => n.id === `n-${claim}`)!.id;

describe('coached steps: compiling', () => {
  it('compiles a coach script, turning each `until` into a list', () => {
    const lesson = compileLesson(coached(full));
    expect(lesson.steps[0].coach).toHaveLength(6);
    expect(lesson.steps[0].coach[4].until).toHaveLength(2);
    expect(lesson.steps[0].coach[5].until).toEqual([{ kind: 'checked' }]);
  });

  it('rejects a script that refers to unknown claims', () => {
    expect(() => compileLesson(coached('      - { say: x, until: { claim: zz } }'))).toThrow(/coach 1 refers to "zz"/);
    expect(() => compileLesson(coached('      - { say: x, until: { relation: { type: support, from: [zz], to: c1 } } }'))).toThrow(/refers to "zz"/);
  });

  it('rejects instructions the accepted answer never meets', () => {
    expect(() => compileLesson(coached('      - { say: x, until: { claim: c4 } }'))).toThrow(/"c4" is not a claim every correct map has/);
    expect(() => compileLesson(coached('      - { say: x, until: { conclusion: c2 } }'))).toThrow(/not the conclusion/);
    expect(() => compileLesson(coached('      - { say: x, until: { relation: { type: support, from: [c2, c3], to: c1 } } }'))).toThrow(/not one every correct map has/);
    expect(() => compileLesson(coached('      - { say: x, until: { relation: { type: objection, from: [c2], to: c1 } } }'))).toThrow(/not one every correct map has/);
  });

  it('rejects a link the student may draw another way (grouping: either, several targets, optional)', () => {
    const either = '{ conclusion: c1, relations: [{ type: support, from: [c2, c3], to: c1, grouping: either }] }';
    expect(() => compileLesson(coached('      - { say: x, until: { relation: { type: support, from: [c2, c3], to: c1 } } }', '', either))).toThrow(/fixed grouping/);
    const optional = '{ conclusion: c1, relations: [{ type: support, from: [c2], to: c1 }, { type: support, from: [c3], to: c1, optional: true }] }';
    expect(() => compileLesson(coached('      - { say: x, until: { relation: { type: support, from: [c3], to: c1 } } }', '', optional))).toThrow(/not one every correct map has/);
    expect(() => compileLesson(coached('      - { say: x, until: { claim: c3 } }', '', optional))).toThrow(/not a claim every correct map has/);
  });

  it('checks alternatives too', () => {
    const src = coached('      - { say: x, until: { claim: c3 } }').replace(
      '    answer:',
      '    alternatives:\n      - { conclusion: c1, relations: [{ type: support, from: [c2], to: c1 }] }\n    answer:',
    );
    expect(() => compileLesson(src)).toThrow(/in alternative 1/);
  });

  it('allows `checked` only last, and coach only on conclusion and structure steps', () => {
    expect(() => compileLesson(coached('      - { say: x, until: checked }\n      - { say: y, until: { claim: c1 } }'))).toThrow(/can only be the last/);
    expect(() =>
      compileLesson(`id: t\ntitle: T\nsteps:\n  - task: quiz\n    instructions: q\n    coach: [{ say: x, until: checked }]\n    questions:\n      - { prompt: P, options: [{ text: A, correct: true }, { text: B }] }\n`),
    ).toThrow(/only applies to conclusion and structure steps/);
    expect(() => compileLesson(coached('      - { say: x, until: { claim: c1 }, typo: 1 }'))).toThrow(/invalid lesson/);
  });

  it('in a conclusion step, accepts only the conclusion and `checked`', () => {
    const src = (coach: string) => `
id: t
title: T
steps:
  - task: conclusion
    instructions: i
    passage: "{{c1|Take an umbrella}} because {{c2|rain is forecast}}."
    coach:
${coach}
  - instructions: s
    answer: { conclusion: c1, relations: [{ type: support, from: [c2], to: c1 }] }
`;
    expect(() => compileLesson(src('      - { say: x, until: { conclusion: c1 } }\n      - { say: y, until: checked }'))).not.toThrow();
    expect(() => compileLesson(src('      - { say: x, until: { claim: c2 } }'))).toThrow(/not the main conclusion/);
    expect(() => compileLesson(src('      - { say: x, until: { relation: { type: support, from: [c2], to: c1 } } }'))).toThrow(/no links to draw/);
  });
});

describe('coached steps: progress', () => {
  const lesson = compileLesson(coached(full));
  const step = lesson.steps[0];
  const model = mapFromAnswer(lesson, step.answers[0]);

  it('shows the first unmet instruction and skips ones already met', () => {
    expect(coachProgress(lesson, step, emptyMap(), false).current).toBe(0);
    // Claim (2) added first: instruction 3 is already met, but the coach still asks for (1).
    let m = ops.addNode(emptyMap(), 'rain is forecast', lesson.claims.c2.source);
    expect(coachProgress(lesson, step, m, false)).toMatchObject({ current: 0, met: [false, false, true, false, false, false] });
    m = ops.addNode(m, 'Take an umbrella', lesson.claims.c1.source);
    expect(coachProgress(lesson, step, m, false).current).toBe(1);
    m = { ...m, conclusion: m.nodes[1].id };
    // (2) is already on the map, so the coach skips straight to linking.
    expect(coachProgress(lesson, step, m, false).current).toBe(3);
  });

  it('falls back when the student undoes something, and needs a right check at the end', () => {
    expect(coachProgress(lesson, step, model, false).current).toBe(5);
    expect(coachProgress(lesson, step, model, true).current).toBe(6);
    const unstarred = { ...model, conclusion: undefined };
    expect(coachProgress(lesson, step, unstarred, false).current).toBe(1);
    const noLink = ops.removeRelation(model, model.relations[0].id);
    expect(coachProgress(lesson, step, noLink, false).current).toBe(3);
  });

  it('a link with other premises, or the other type, does not count', () => {
    const reversed = ops.toggleRelationType(model, model.relations[0].id);
    expect(coachProgress(lesson, step, reversed, false).met[3]).toBe(false);
  });

  it('points at the claims and boxes the instruction names', () => {
    expect(coachTargets(lesson, step.coach[0].until, emptyMap(), false)).toEqual({ claims: ['c1'], nodes: [], check: false });
    expect(coachTargets(lesson, step.coach[3].until, model, false).nodes).toEqual([]);
    const noLink = ops.removeRelation(model, model.relations[0].id);
    expect(coachTargets(lesson, step.coach[3].until, noLink, false).nodes.sort()).toEqual([node(model, 'c1'), node(model, 'c2')].sort());
    expect(coachTargets(lesson, step.coach[5].until, model, false).check).toBe(true);
  });

  it('writes a "How:" line for the controls in the student’s view', () => {
    const part = partOf(lesson, 0);
    const empty = emptyMap();
    expect(coachHow(lesson, part, 'structure', step.coach[0].until, empty, false, 'canvas')).toBe('Tap or click it in the passage.');
    const one = ops.addNode(empty, 'x', lesson.claims.c1.source);
    expect(coachHow(lesson, part, 'structure', step.coach[1].until, one, false, 'canvas')).toMatch(/★ on the box of \(1\)/);
    expect(coachHow(lesson, part, 'structure', step.coach[1].until, one, false, 'outline')).toMatch(/“Main conclusion” under \(1\)/);
    expect(coachHow(lesson, part, 'structure', step.coach[1].until, empty, false, 'canvas')).toMatch(/^First add it to the map/);
    const two = ops.addNode(one, 'y', lesson.claims.c2.source);
    expect(coachHow(lesson, part, 'structure', step.coach[3].until, two, false, 'canvas')).toMatch(/New links.*Support.*drag from a dot on the edge of the box of \(2\) to the box of \(1\)/);
    expect(coachHow(lesson, part, 'structure', step.coach[3].until, two, false, 'outline')).toMatch(/select \(2\), choose “supports”, choose \(1\) as the target, then press “Add link”/);
    expect(coachHow(lesson, part, 'structure', step.coach[5].until, two, false, 'canvas')).toMatch(/Check my map/);
    const highlight = { ...part, claimMode: 'highlight' as const };
    expect(coachHow(lesson, highlight, 'structure', step.coach[0].until, empty, false, 'canvas')).toMatch(/Select its words.*Add claim/);
    expect(coachHow(lesson, { ...part, claimMode: 'tap' }, 'structure', step.coach[3].until, two, false, 'canvas')).toMatch(/“rain is forecast”/);
  });
});

describe('every coached step in the lessons can be completed', () => {
  // Whatever accepted map a student builds, every instruction before `checked` is met by it.
  it.each(lessonFiles)('%s', (file) => {
    const lesson = load(file);
    lesson.steps.forEach((step, i) => {
      if (!step.coach.length) return;
      for (const answer of step.answers) {
        for (const variant of expandVariants(answer)) {
          let map = mapFromAnswer(lesson, asAnswer(variant));
          if (step.task === 'conclusion') {
            const c = map.nodes.find((n) => n.id === map.conclusion)!;
            map = { nodes: [c], relations: [], conclusion: c.id };
          }
          const passed = gradeStep(lesson, i, map);
          expect(passed.earned, `step ${i + 1}`).toBe(passed.possible);
          expect(coachProgress(lesson, step, map, true).current, `step ${i + 1}: ${JSON.stringify(variant)}`).toBe(step.coach.length);
        }
      }
    });
  });
});

/* ---------------- Tap mode ---------------- */

describe('tap mode: segments', () => {
  it('makes each claim and each other sentence a piece, and leaves connectives plain', () => {
    const text = 'Look at the sky this morning. The forecast says rain, so take an umbrella. It is Tuesday.';
    const pieces = tapSegments(text, [
      { id: 'c2', start: text.indexOf('The forecast'), end: text.indexOf(', so') },
      { id: 'c1', start: text.indexOf('take'), end: text.indexOf('. It') },
    ]);
    const shown = pieces.map((p) => [text.slice(p.start, p.end), p.tappable, p.claimId]);
    expect(shown).toEqual([
      ['Look at the sky this morning.', true, undefined],
      [' ', false, undefined],
      ['The forecast says rain', true, 'c2'],
      [', so ', false, undefined],
      ['take an umbrella', true, 'c1'],
      ['. ', false, undefined],
      ['It is Tuesday.', true, undefined],
    ]);
    // The pieces cover the text exactly, in order.
    expect(pieces.map((p) => text.slice(p.start, p.end)).join('')).toBe(text);
  });

  it('splits unmarked text into sentences and paragraphs', () => {
    const text = 'One two three four. “Five six seven!” Eight nine ten?\n\nEleven twelve thirteen';
    const tappable = tapSegments(text, []).filter((p) => p.tappable).map((p) => text.slice(p.start, p.end));
    expect(tappable).toEqual(['One two three four.', '“Five six seven!”', 'Eight nine ten?', 'Eleven twelve thirteen']);
    // Fewer than three words: plain text (a connective, or a sentence to mark as a claim if it should be tappable).
    expect(tapSegments('So. Yes indeed.', []).every((p) => !p.tappable)).toBe(true);
  });
});

const tapLesson = (task = '') => `
id: t
title: T
claimMode: tap
steps:
${task}
  - instructions: i
    ${task ? '' : 'passage: "Look at the sky this morning. {{c2|The forecast says rain}}, so {{c1|take an umbrella}}."'}
    answer: { conclusion: c1, relations: [{ type: support, from: [c2], to: c1 }] }
`;

describe('tap mode: grading', () => {
  it('a tapped sentence that is not a claim gets the background note and costs nothing', () => {
    const lesson = compileLesson(tapLesson());
    const model = mapFromAnswer(lesson, lesson.steps[0].answers[0]);
    const withExtra = ops.addNode(model, 'Look at the sky this morning.', { segment: 0, start: 0, end: 29 });
    const r = gradeStep(lesson, 0, withExtra);
    expect(r.earned).toBe(r.possible);
    expect(r.items.some((i) => i.status === 'note' && /“Look at the sky this morning.” isn't part of the argument/.test(i.message))).toBe(true);
  });

  it('in a conclusion step, picking a sentence that is not a claim gets the background hint', () => {
    const lesson = compileLesson(
      tapLesson('  - task: conclusion\n    instructions: c\n    passage: "Look at the sky this morning. {{c2|The forecast says rain}}, so {{c1|take an umbrella}}."'),
    );
    const pick = ops.addNode(emptyMap(), 'Look at the sky this morning.', { segment: 0, start: 0, end: 29 });
    const r = gradeStep(lesson, 0, { ...pick, conclusion: pick.nodes[0].id });
    expect(r.items[0].message).toMatch(/setting the scene/);
  });

  it('is accepted by the schema per part, and tapped sentences survive suspend_data', () => {
    const lesson = compileLesson(tapLesson());
    expect(lesson.parts[0].claimMode).toBe('tap');
    const map = ops.addNode(emptyMap(), 'Look at the sky this morning.', { segment: 0, start: 0, end: 29 });
    const back = decodeProgress(lesson, encodeProgress(lesson, { stepIndex: 0, maps: [map], scores: [null], misses: [0], quiz: [null], completed: false }));
    expect(back!.maps[0].nodes[0].source).toEqual({ segment: 0, start: 0, end: 29 });
  });
});

/* ---------------- Matching ---------------- */

const matchLesson = (block: string) => `
id: t
title: T
steps:
  - task: quiz
    instructions: q
    questions:
${block}
`;
const match = `      - match:
          prompt: Match each term to its meaning.
          pairs:
            - { term: Premise, meaning: A reason. }
            - { term: Conclusion, meaning: What the reasons are for., hint: Which one is argued for? }
            - { term: Explanandum, meaning: What is explained. }
          extra: [Indicator word]
          hint: Look at the key-terms slide.
          explain: Well done.`;

describe('match blocks', () => {
  const lesson = compileLesson(matchLesson(match));
  const qs = lesson.steps[0].questions;

  it('become one single-choice question per pair: a definition, with one alphabetical list of terms', () => {
    expect([...qs.map((q) => q.definition)].sort()).toEqual(['A reason.', 'What is explained.', 'What the reasons are for.']);
    expect(new Set(qs.map((q) => q.group)).size).toBe(1);
    expect(qs.every((q) => q.select === 'one' && q.options.length === 4)).toBe(true);
    expect(qs[1].options.map((o) => o.text)).toEqual(['Conclusion', 'Explanandum', 'Indicator word', 'Premise']);
    expect(qs[0].options.map((o) => o.text)).toEqual(qs[1].options.map((o) => o.text));
    const termFor = Object.fromEntries(qs.map((q) => [q.definition, q.options.find((o) => o.correct)!.text]));
    expect(termFor).toEqual({ 'A reason.': 'Premise', 'What the reasons are for.': 'Conclusion', 'What is explained.': 'Explanandum' });
    // Deterministic: the same order every time.
    expect(compileLesson(matchLesson(match)).steps[0].questions.map((q) => q.definition)).toEqual(qs.map((q) => q.definition));
    const byDef = (d: string) => qs.find((q) => q.definition === d)!;
    expect(byDef('What the reasons are for.').hint).toBe('Which one is argued for?');
    expect(byDef('A reason.').hint).toBe('Look at the key-terms slide.');
    expect(qs[0].groupExplain).toBe('Well done.');
  });

  it('rejects malformed blocks', () => {
    const bad = (block: string, pattern: RegExp) => expect(() => compileLesson(matchLesson(block))).toThrow(pattern);
    bad('      - match: { prompt: P, pairs: [{ term: A, meaning: a }] }', /needs at least 2 pairs/);
    bad('      - match: { prompt: P, pairs: [{ term: A, meaning: a }, { term: A, meaning: b }] }', /same term twice/);
    bad('      - match: { prompt: P, pairs: [{ term: A, meaning: a }, { term: B, meaning: a }] }', /same meaning twice/);
    bad('      - match: { prompt: P, pairs: [{ term: A, meaning: a }, { term: B, meaning: b }], extra: [a] }', /same term twice/);
    bad('      - match: { prompt: P, pairs: [{ term: A, meaning: a }, { term: B, meaning: b }], typo: 1 }', /question 1 \(match\)/);
    bad('      - match: { prompt: P, pairs: [{ term: Premises that work separately from each other, meaning: a }, { term: B, meaning: b }] }', /word or short phrase/);
    const many = Array.from({ length: 9 }, (_, i) => `{ term: T${i}, meaning: m${i} }`).join(', ');
    bad(`      - match: { prompt: P, pairs: [${many}] }`, /at most 8/);
  });

  it('each term goes with one meaning: choosing it again moves it, but never off a right pair', () => {
    const correct = (i: number) => qs[i].options.findIndex((o) => o.correct);
    let s = emptyQuizState(qs);
    s = pickMatch(qs, s, 0, correct(1)).state;
    const moved = pickMatch(qs, s, 1, correct(1));
    expect(moved.changed).toEqual([1, 0]);
    expect(moved.state.picks[0]).toEqual([]);
    s = moved.state;
    s = pickMatch(qs, s, 0, correct(0)).state;
    s = pickMatch(qs, s, 2, correct(0)).state; // wrong: takes the first row's term
    expect(s.picks[0]).toEqual([]);
    s = pickMatch(qs, s, 0, correct(0)).state;
    s = pickMatch(qs, s, 2, correct(2)).state;
    const checked = checkQuiz(qs, s);
    expect(quizPassed(checked.state)).toBe(true);
    // A right pair is locked, and its term can't be taken.
    const locked = { ...checked.state, right: [true, false, false] };
    expect(pickMatch(qs, locked, 1, correct(0)).changed).toEqual([]);
    expect(pickMatch(qs, locked, 0, correct(1)).changed).toEqual([]);
    expect(pickMatch(qs, locked, 1, -1).state.picks[1]).toEqual([]);
  });

  it('marks pairs right or wrong without naming the right term, and scores per pair', () => {
    const correct = (i: number) => qs[i].options.findIndex((o) => o.correct);
    const extra = qs[0].options.findIndex((o) => o.text === 'Indicator word');
    let s = emptyQuizState(qs);
    s.picks = [[correct(0)], [extra], [correct(2)]];
    const first = checkQuiz(qs, s);
    expect(first.state.right).toEqual([true, false, true]);
    expect(first.verdicts[1]!.messages).toEqual([qs[1].hint]);
    for (const v of first.verdicts) for (const o of qs[1].options.filter((x) => x.correct)) expect((v?.messages ?? []).join(' ')).not.toContain(o.text);
    const second = checkQuiz(qs, { ...first.state, picks: [[correct(0)], [correct(1)], [correct(2)]] });
    expect(quizPassed(second.state)).toBe(true);
    const progress = { stepIndex: 0, maps: [emptyMap()], scores: [1], misses: [0], quiz: [second.state], completed: true };
    // Generous (the default): a pair's first wrong check is free. Strict: the usual decay, per pair.
    expect(lessonScore(lesson, progress)).toBe(100);
    expect(lessonScore({ ...lesson, grading: 'strict' }, progress)).toBe(Math.round((100 * (2 + MISS_FACTOR)) / 3));
    // Saved and resumed through SCORM suspend_data.
    expect(decodeProgress(lesson, encodeProgress(lesson, progress))!.quiz[0]).toEqual(second.state);
  });
});

describe('quiz feedback never names a correct option, in every lesson', () => {
  it.each(lessonFiles)('%s', (file) => {
    const lesson: Lesson = load(file);
    for (const step of lesson.steps) {
      for (const question of step.questions) {
        const correct = question.options.filter((o) => o.correct).map((o) => o.text);
        const n = question.options.length;
        const pickSets = question.select === 'one' ? question.options.map((_, i) => [i]) : Array.from({ length: 2 ** n - 1 }, (_, m) => question.options.flatMap((__, i) => (((m + 1) >> i) & 1 ? [i] : [])));
        for (const picks of pickSets) {
          const v = gradeQuestion(question, picks);
          if (v.right) continue;
          for (const text of correct) expect(v.messages.join(' ')).not.toContain(text);
        }
      }
    }
  });
});

describe('sample-coached lesson', () => {
  const lesson = load('sample-coached.yaml');
  it('uses all three features', () => {
    expect(lesson.steps.some((s) => s.coach.length)).toBe(true);
    expect(lesson.parts.some((p) => p.claimMode === 'tap' && p.kind === 'explanation')).toBe(true);
    expect(lesson.steps[0].questions.some((q) => q.definition)).toBe(true);
    expect(lesson.steps[0].questions.some((q) => q.select === 'all')).toBe(true);
  });
});
