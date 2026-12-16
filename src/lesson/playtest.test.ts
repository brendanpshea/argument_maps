import { describe, expect, it } from 'vitest';
import { cmdSelftest, cmdShow, gradeAnswer, loadLesson, modelAnswer } from '../../scripts/playtest';
import { checkCount, checkCounterexample, emptyCountState, emptyCounterexampleState, feedbackText, wrongAnnouncement } from '../grading/activity';
import { differentNote, gradeDeclareValid, groupLetterList, keyAnswer, picksOf } from '../groups/counterexampleStep';
import { gradeStrength } from '../groups/countStep';
import { ESCAPE } from '../storage/score';
import { compileLesson } from './compile';
import type { Attempt } from '../../scripts/playtest';

// The play-test text tool (scripts/playtest.ts) plays the app's real grading code; these tests keep its text paths honest.

const L = 'sample-counterexample';
const lesson = () => loadLesson(L);
const stepOf = (task: string, pred: (s: ReturnType<typeof lesson>['steps'][number]) => boolean) => lesson().steps.findIndex((s) => s.task === task && pred(s)) + 1;

describe('play-test: counterexample steps', () => {
  it('plays a valid form by declaring (no "undefined" feedback, no "what it shows" question)', () => {
    const l = lesson();
    const n = stepOf('counterexample', (s) => !!s.counterexample!.valid && !s.counterexample!.findForm);
    expect(n).toBeGreaterThan(0);
    const wrong = gradeAnswer(l, n, '{"show":1}', 's', false);
    expect(wrong.text).toMatch(/no "what does it show" question/);
    const out = gradeAnswer(l, n, '{"declare":true}', 's', false);
    expect(out.correct).toBe(true);
    expect(out.text).not.toMatch(/undefined|Not quite/);
    expect(out.text).toMatch(/Terms or "valid": ✓ right/);
  });
  it('a wrong declaration on an invalid form does not say how to find a counterexample, and says so plainly', () => {
    const l = lesson();
    const n = stepOf('counterexample', (s) => !s.counterexample!.valid && !s.counterexample!.findForm);
    const out = gradeAnswer(l, n, '{"declare":true}', 's', false);
    expect(out.correct).toBe(false);
    expect(out.text).toContain('This form is not valid: some choice of terms makes the premises true and the conclusion false. Keep looking.');
    expect(out.text).not.toMatch(/Hint: try/);
  });
  it('shows no real answer values, and a letter list made from the form', () => {
    const l = lesson();
    for (const [i, s] of l.steps.entries()) {
      if (s.task !== 'counterexample' && s.task !== 'venn') continue;
      const shown = cmdShow(L, i + 1);
      expect(shown).toContain('the shape only, not an answer');
      expect(shown).not.toMatch(/"show":\s*\d/);
      expect(shown).not.toMatch(/"verdict":\s*"(valid|invalid)"\}/);
      if (s.task === 'counterexample') {
        const d = s.counterexample!;
        const m = shown.match(/CHOOSE A TERM FOR EACH LETTER(?: \(([^)]*)\))?/)!;
        expect(m[1] ?? '').toBe(differentNote(d));
      }
    }
  });
  it('locks a finished step: a later answer is not graded, with a plain message', () => {
    const l = lesson();
    const n = stepOf('counterexample', (s) => !!s.counterexample!.valid && !s.counterexample!.findForm);
    const first = gradeAnswer(l, n, '{"declare":true}', 's', false);
    const prior: Attempt[] = [{ lesson: L, step: n, attempt: 1, session: 's', answer: {}, score: 1, correct: true, activity: first.activity, ts: '' }];
    const again = gradeAnswer(l, n, '{"declare":true}', 's', false, prior);
    expect(again.invalid).toBe(true);
    expect(again.text).toMatch(/already complete; your new answer was not graded/);
  });
  it('every model answer in the samples passes through the text tool', () => {
    for (const id of ['sample-counterexample', 'sample-venn']) expect(cmdSelftest(id).failures, id).toBe(0);
  });
});

describe('feedback wording', () => {
  it('"Not quite." is never doubled, and an empty check is announced as a prompt', () => {
    expect(feedbackText('Not quite. Count inside the circle.')).toEqual({ lead: true, text: 'Count inside the circle.' });
    expect(feedbackText('Choose one of the answers.')).toEqual({ lead: false, text: 'Choose one of the answers.' });
    expect(wrongAnnouncement('Not quite. Count it again.')).toBe('Not quite. Count it again.');
    expect(wrongAnnouncement('Choose one of the answers.')).toBe('Choose one of the answers.');
    expect(wrongAnnouncement(undefined)).toBe('Not quite.');
  });
  it('a check that finds the counterexample does not complain that "what it shows" is unanswered', () => {
    const d = lesson().steps.map((s) => s.counterexample).find((c) => c && !c.valid && !c.findForm)!;
    const s = emptyCounterexampleState(d);
    s.picks = keyAnswer(d).picks;
    const out = checkCounterexample(d, s);
    expect(out.state.right[0]).toBe(true);
    expect(out.show).toBeUndefined();
  });
  it('the "valid" declaration: plain message, one term only after ESCAPE.hintAfter wrong tries', () => {
    const d = lesson().steps.map((s) => s.counterexample).find((c) => c && !c.valid && !c.findForm)!;
    let state = emptyCounterexampleState(d);
    const first = checkCounterexample(d, state, true);
    expect(first.terms?.message).toBe('This form is not valid: some choice of terms makes the premises true and the conclusion false. Keep looking.');
    expect(first.terms?.hint).toBeUndefined();
    state = first.state;
    let last = first;
    for (let k = 1; k < ESCAPE.hintAfter; k++) last = checkCounterexample(d, last.state, true);
    expect(last.terms?.hint).toMatch(/^Hint: in one counterexample, \w stands for /);
    expect(last.terms?.hint?.match(/stands for/g)).toHaveLength(1);
    expect(gradeDeclareValid(d).message).not.toContain(picksOf(d, d.hint!).join(','));
  });
  it('names the letters of the form only', () => {
    expect(groupLetterList({ letters: ['A', 'B', 'x'] })).toBe('A and B');
    expect(groupLetterList({ letters: ['A', 'B', 'C'] })).toBe('A, B and C');
    expect(differentNote({ letters: ['A', 'x'] })).toBe('');
  });
});

describe('count: the strength hint does not give the count away', () => {
  const d = () => {
    const l = loadLesson('sample-venn');
    return l.steps.map((s) => s.count).find((c) => c && c.ask.includes('count') && c.ask.includes('strength') && !c.hints.strength)!;
  };
  it('only after the count part is right does the default hint state the count', () => {
    const c = d();
    expect(gradeStrength(c, c.strength === 'strong' ? 1 : 0, false).message).not.toMatch(/\d/);
    expect(gradeStrength(c, c.strength === 'strong' ? 1 : 0, true).message).toContain(String(c.count));
    const s = emptyCountState(c);
    s.picks = c.ask.map((a) => (a === 'count' ? c.count + 1 : a === 'strength' ? (c.strength === 'strong' ? 1 : 0) : 0));
    const wrongCount = checkCount(c, s).feedback[c.ask.indexOf('strength')];
    expect(wrongCount?.messages.join(' ')).not.toContain(String(c.count));
    s.picks[c.ask.indexOf('count')] = c.count;
    const rightCount = checkCount(c, s).feedback[c.ask.indexOf('strength')];
    expect(rightCount?.messages.join(' ')).toContain(String(c.count));
  });
});

describe('play-test: evaluate steps', () => {
  it('shows the links to judge and grades what is answered with the real grader', () => {
    for (const id of ['butler', 'survey']) {
      const l = loadLesson(id);
      const n = l.steps.findIndex((s) => s.task === 'evaluate') + 1;
      expect(n, id).toBeGreaterThan(0);
      const shown = cmdShow(id, n);
      expect(shown).toMatch(/Link 1: /);
      expect(shown).toContain('the shape only, not an answer');
      const model = JSON.parse(modelAnswer(l, n - 1, 0)) as Record<string, { type: string; quality?: string }>;
      expect(gradeAnswer(l, n, JSON.stringify(model), 's', false).correct, id).toBe(true);
      const flipped = Object.fromEntries(Object.entries(model).map(([k, v]) => [k, { type: v.type === 'deductive' ? 'inductive' : 'deductive' }]));
      const out = gradeAnswer(l, n, JSON.stringify(flipped), 's', false);
      expect(out.correct, id).toBe(false);
      expect(out.text).toMatch(/NOT fully right/);
      expect(gradeAnswer(l, n, '{"7":{"type":"deductive"}}', 's', false).invalid).toBe(true);
    }
  });
});

describe('completion text on map, conclusion and evaluate steps', () => {
  const src = `id: done-text
title: Done text
claimMode: marked
steps:
  - task: conclusion
    instructions: Pick it.
    passage: |
      {{c2|The forecast says rain}}, so {{c1|take an umbrella}}.
    explain: "What this shows: the umbrella is what she argues for."
  - instructions: Map it.
    answer:
      conclusion: c1
      relations:
        - { type: support, from: [c2], to: c1 }
    explain: "What this shows: one reason, one arrow."
  - task: evaluate
    instructions: Judge it.
    evaluations:
      - link: { from: [c2], to: c1 }
        type: inductive
        quality: strong
    explain: "What this shows: likely, not certain."
`;
  it('compiles `explain` on these steps, and rejects it on a quiz step', () => {
    const l = compileLesson(src, 'done-text');
    expect(l.steps.map((s) => s.explain)).toEqual(['What this shows: the umbrella is what she argues for.', 'What this shows: one reason, one arrow.', 'What this shows: likely, not certain.']);
    const quiz = `id: q\ntitle: Q\nsteps:\n  - task: quiz\n    instructions: x\n    explain: no\n    questions:\n      - prompt: p\n        options: [{ text: a, correct: true }, { text: b }]\n`;
    expect(() => compileLesson(quiz, 'q')).toThrow(/explain/);
  });
  it('the play-test prints it only once the step is right', () => {
    const l = compileLesson(src, 'done-text');
    expect(gradeAnswer(l, 1, '{"conclusion":"1"}', 's', false).text).not.toContain('What this shows');
    const right = gradeAnswer(l, 1, '{"conclusion":"2"}', 's', false);
    expect(right.text).toContain("Yes, that's the main conclusion.");
    expect(right.text).toContain('What this shows: the umbrella is what she argues for.');
    expect(gradeAnswer(l, 2, '{"conclusion":"2","claims":["1"]}', 's', false).text).not.toContain('What this shows');
    expect(gradeAnswer(l, 2, '{"conclusion":"2","relations":[{"type":"support","from":["1"],"to":"2"}]}', 's', false).text).toContain('What this shows: one reason, one arrow.');
    expect(gradeAnswer(l, 3, '{"1":{"type":"deductive","quality":"valid"}}', 's', false).text).not.toContain('What this shows');
    const judged = gradeAnswer(l, 3, '{"1":{"type":"inductive","quality":"strong"}}', 's', false);
    expect(judged.text).toContain('All your evaluations are right.');
    expect(judged.text).toContain('What this shows: likely, not certain.');
  });
});
