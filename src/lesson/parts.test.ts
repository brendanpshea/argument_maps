import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { diagramFromLesson } from '../diagram/fromLesson';
import { gradeStep } from '../grading/grade';
import { mapFromAnswer } from '../model/layout';
import { emptyMap, partIndexOf, partOf, type ArgumentMap } from '../model/types';
import { type LessonProgress } from '../storage/progress';
import { decodeProgress, encodeProgress, lessonKey, SUSPEND_TARGET } from '../storage/suspend';
import { compileLesson } from './compile';
import { lessonImageFiles } from './lessonImages';

const u01 = () => compileLesson(readFileSync(join(__dirname, '../../lessons/u01-arguments-and-explanations.yaml'), 'utf8'), 'u01', { images: lessonImageFiles });

const structure = (a: string, b: string, extra = '') => `      - instructions: s${extra}
        passage: "{{${a}|A ${a}}} so {{${b}|B ${b}}}"
        answer: { conclusion: ${b}, relations: [{ type: support, from: [${a}], to: ${b} }] }`;
const part = (steps: string, head = '') => `  - title: P\n${head}    steps:\n${steps}`;
const lesson = (parts: string, top = '') => `id: t\ntitle: T\n${top}\nparts:\n${parts}\n`;
const twoParts = lesson([part(structure('a', 'b')), part(structure('c', 'd'))].join('\n'));

describe('parts: compiling', () => {
  it('a lesson with top-level steps is one part holding the lesson-level settings', () => {
    const l = compileLesson(`id: t\ntitle: T\nkind: explanation\nclaimMode: highlight\nrewording: none\nsteps:\n${structure('a', 'b').replace('support', 'explains')}`);
    expect(l.parts).toEqual([{ title: undefined, kind: 'explanation', claimMode: 'highlight', rewording: 'none', start: 0, end: 1 }]);
    const d = compileLesson(`id: t\ntitle: T\nsteps:\n${structure('a', 'b')}`);
    expect(d.parts[0]).toMatchObject({ kind: 'argument', claimMode: 'marked', rewording: 'free' });
    expect(d).not.toHaveProperty('kind');
    expect(d).not.toHaveProperty('claimMode');
    expect(d).not.toHaveProperty('rewording');
  });

  it('records each part, covering every step in order', () => {
    const l = compileLesson(lesson([part(structure('a', 'b') + '\n' + structure('c', 'd')), part(structure('e', 'f'))].join('\n')));
    expect(l.parts.map((p) => [p.start, p.end])).toEqual([[0, 2], [2, 3]]);
    expect(partIndexOf(l, 1)).toBe(0);
    expect(partIndexOf(l, 2)).toBe(1);
    expect(partOf(l, 2)).toBe(l.parts[1]);
  });

  it('applies each part its own settings', () => {
    const l = compileLesson(lesson([part(structure('a', 'b'), '    claimMode: highlight\n'), part(structure('c', 'd').replace('support', 'explains'), '    kind: explanation\n    rewording: none\n')].join('\n')));
    expect(l.parts.map((p) => [p.kind, p.claimMode, p.rewording])).toEqual([
      ['argument', 'highlight', 'free'],
      ['explanation', 'marked', 'none'],
    ]);
  });

  it('needs either steps or parts, not both, and no top-level part settings beside parts', () => {
    expect(() => compileLesson(`id: t\ntitle: T\n`)).toThrow(/needs `steps`/);
    expect(() => compileLesson(`${twoParts}steps:\n${structure('x', 'y')}\n`)).toThrow(/either `steps` or `parts`/);
    for (const field of ['kind: argument', 'claimMode: marked', 'rewording: none', 'bank: []']) {
      expect(() => compileLesson(lesson(part(structure('a', 'b')), field))).toThrow(new RegExp(`\`${field.split(':')[0]}\` belongs on each part`));
    }
  });

  it('keeps claim ids unique across the whole lesson', () => {
    expect(() => compileLesson(lesson([part(structure('a', 'b')), part(structure('a', 'd'))].join('\n')))).toThrow(/claim "a" is marked more than once/);
  });

  it('restarts claim numbers in each part', () => {
    const l = compileLesson(twoParts);
    expect([l.claims.a.number, l.claims.b.number, l.claims.c.number, l.claims.d.number]).toEqual([1, 2, 1, 2]);
  });

  it('gives bank claims to their own part, with `step` counted within the part', () => {
    const bank = '    bank:\n      - { id: x, text: X }\n      - { id: y, text: Y, step: 2 }\n';
    const l = compileLesson(lesson([part(structure('a', 'b')), part(structure('c', 'd') + '\n' + structure('e', 'f'), bank)].join('\n')));
    expect(l.claims.x.bankStep).toBe(1);
    expect(l.claims.y.bankStep).toBe(2);
    expect(() => compileLesson(lesson([part(structure('a', 'b')), part(structure('c', 'd'), bank)].join('\n')))).toThrow(/step 2, but there are only 1 steps in part 2/);
  });

  it('finds the neighbouring structure step within the part only', () => {
    const conclusion = `      - task: conclusion\n        instructions: c\n        passage: "{{a|A}} so {{b|B}}"`;
    const answer = `      - instructions: s\n        answer: { conclusion: b, relations: [{ type: support, from: [a], to: b }] }`;
    // The structure step that follows is in the next part: not good enough.
    expect(() => compileLesson(lesson([part(conclusion), part(structure('c', 'd'))].join('\n')))).toThrow(/no structure step after it in its part/);
    expect(() => compileLesson(lesson([part(structure('a', 'b')), part(`      - task: reword\n        instructions: r`)].join('\n')))).toThrow(/no structure step before it in its part/);
    const ok = compileLesson(lesson([part(conclusion + '\n' + answer), part(structure('e', 'f'))].join('\n')));
    expect(ok.steps[0].answers).toBe(ok.steps[1].answers);
  });

  it('checks rewording per part', () => {
    const reword = `      - task: reword\n        instructions: r`;
    expect(() => compileLesson(lesson([part(structure('a', 'b') + '\n' + reword), part(structure('c', 'd'))].join('\n')))).not.toThrow();
    expect(() => compileLesson(lesson([part(structure('a', 'b')), part(structure('c', 'd') + '\n' + reword, '    rewording: none\n')].join('\n')))).toThrow(/step 3: a reword step needs/);
    // `rewording: none` in another part doesn't matter.
    expect(() => compileLesson(lesson([part(structure('a', 'b') + '\n' + reword), part(structure('c', 'd'), '    rewording: none\n')].join('\n')))).not.toThrow();
  });

  it('applies the explanation rules per part', () => {
    const explains = structure('c', 'd').replace('support', 'explains');
    expect(() => compileLesson(lesson([part(structure('a', 'b')), part(explains, '    kind: explanation\n')].join('\n')))).not.toThrow();
    expect(() => compileLesson(lesson([part(explains), part(structure('e', 'f'), '    kind: explanation\n')].join('\n')))).toThrow(/need `kind: explanation`/);
    expect(() => compileLesson(lesson([part(structure('a', 'b'), '    kind: explanation\n')].join('\n')))).toThrow(/explanation lessons use/);
  });

  it('refuses an answer, hint or mistake that uses a claim from another part', () => {
    const second = `      - instructions: s\n        passage: "{{c|C}} so {{d|D}}"\n        answer: { conclusion: d, relations: [{ type: support, from: [a], to: d }] }`;
    expect(() => compileLesson(lesson([part(structure('a', 'b')), part(second)].join('\n')))).toThrow(/"a".*earlier step of this part/);
  });

  it('applies wordingChoices only to claims in a part that uses `rewording: choose`', () => {
    const choices = `wordingChoices:\n  c: { best: Better C, others: [{ text: Worse C }] }`;
    expect(() => compileLesson(lesson([part(structure('a', 'b')), part(structure('c', 'd'), '    rewording: choose\n')].join('\n'), choices))).not.toThrow();
    expect(() => compileLesson(lesson([part(structure('a', 'b'), '    rewording: choose\n'), part(structure('c', 'd'))].join('\n'), choices))).toThrow(/its part does not use `rewording: choose`/);
  });

  it('changes the lesson key when the part structure changes', () => {
    const joined = compileLesson(lesson(part(structure('a', 'b') + '\n' + structure('c', 'd'))));
    const split = compileLesson(lesson([part(structure('a', 'b')), part(structure('c', 'd'))].join('\n')));
    expect(Object.keys(joined.claims)).toEqual(Object.keys(split.claims));
    expect(lessonKey(joined)).not.toBe(lessonKey(split));
  });
});

describe('parts: the u01 activity', () => {
  const l = u01();
  const taskList = (i: number) => l.steps.slice(l.parts[i].start, l.parts[i].end).map((s) => s.task);

  it('has ten parts with their own settings', () => {
    expect(l.parts.map((p) => [p.title, p.kind, p.claimMode, p.rewording])).toEqual([
      ['Key terms', 'argument', 'marked', 'free'],
      ['Warm-up', 'argument', 'marked', 'free'],
      ['Your first map, step by step', 'argument', 'marked', 'none'],
      ['Map 1: A fountain for the park', 'argument', 'marked', 'none'],
      ['Map 2: Should museums charge?', 'argument', 'marked', 'none'],
      ["Map 3: A tax on what's left", 'argument', 'marked', 'none'],
      ['Map 4: Dogs on the beach', 'argument', 'tap', 'none'],
      ['Explanation 1: The Thursday queue', 'explanation', 'marked', 'none'],
      ['Explanation 2: A late flight', 'explanation', 'tap', 'none'],
      ['On your own: A charge to drive into town', 'argument', 'tap', 'none'],
    ]);
    expect(taskList(0)).toEqual(['quiz', 'quiz']);
    expect(taskList(1)).toEqual(['quiz']);
    expect(taskList(2)).toEqual(['structure', 'quiz']);
    expect(taskList(3)).toEqual(['conclusion', 'structure']);
    expect(taskList(4)).toEqual(['conclusion', 'structure', 'quiz']);
    expect(taskList(7)).toEqual(['conclusion', 'structure']);
    expect(taskList(8)).toEqual(['conclusion', 'structure', 'quiz']);
    expect(taskList(9)).toEqual(['conclusion', 'structure', 'quiz']);
  });

  it('numbers claims from 1 in each part and keeps answers within parts', () => {
    expect(l.claims.k1.number).toBe(1);
    expect(l.claims.f1.number).toBe(1);
    expect(l.claims.q1.number).toBe(1);
    expect(l.steps[3].answers[0].conclusion).toBe('kc');
    expect(l.steps[6].answers[0].conclusion).toBe('fc');
    expect(l.steps[15].answers[0].conclusion).toBe('q2');
    expect(l.steps[20].answers[0].conclusion).toBe('g1');
  });

  it('words feedback after the kind of the step\'s part', () => {
    const explanation = gradeStep(l, 14, emptyMap()).items.map((i) => i.message).join(' ');
    const argument = gradeStep(l, 5, emptyMap()).items.map((i) => i.message).join(' ');
    expect(explanation).toMatch(/explanandum/);
    expect(argument).toMatch(/main conclusion/);
    expect(argument).not.toMatch(/explanandum/);
  });

  it('draws diagrams from any part, defaulting to the last map step', () => {
    expect(diagramFromLesson(l).diagram?.conclusion).toBe('g1');
    expect(diagramFromLesson(l, 16).diagram).toMatchObject({ kind: 'explanation', conclusion: 'q2' });
    expect(diagramFromLesson(l, 7).diagram).toMatchObject({ kind: 'argument', conclusion: 'fc' });
  });
});

describe('parts: saved progress', () => {
  const l = u01();
  const model = (i: number): ArgumentMap => (l.steps[i].task === 'quiz' ? emptyMap() : mapFromAnswer(l, l.steps[i].answers[0]));

  /** The student has finished everything up to and including step `last` with the model maps (a part starts empty). */
  const progressAt = (last: number, current = last): LessonProgress => {
    const maps: ArgumentMap[] = [];
    for (let i = 0; i <= last; i++) {
      maps.push(i === partOf(l, i).start ? (l.steps[i].task === 'quiz' ? emptyMap() : model(i)) : l.steps[i].task === 'quiz' ? structuredClone(maps[i - 1]) : model(i));
    }
    return { stepIndex: current, maps, scores: maps.map(() => 1), misses: maps.map(() => 0), quiz: maps.map(() => null), completed: false };
  };

  it('round-trips a lesson in the middle of a part, across part boundaries', () => {
    for (const last of [4, 6, 9, 15]) {
      const p = progressAt(last);
      const back = decodeProgress(l, encodeProgress(l, p))!;
      expect(back.maps.map((m) => m.nodes.map((n) => n.text))).toEqual(p.maps.map((m) => m.nodes.map((n) => n.text)));
      expect(back.maps.map((m) => m.relations.length)).toEqual(p.maps.map((m) => m.relations.length));
    }
  });

  it('does not copy a map across a part boundary when the previous map is identical', () => {
    // An empty quiz map at the start of part 2 after an empty quiz map at the end of part 1 is the "same as before" shortcut:
    // the decoded maps must still be right either way.
    const p = progressAt(4, 4);
    const back = decodeProgress(l, encodeProgress(l, p))!;
    expect(back.maps[1].nodes).toEqual([]);
    expect(back.maps[2].nodes).toEqual([]);
    expect(back.maps[3].nodes.length).toBeGreaterThan(0);
    expect(back.maps[4].nodes.length).toBeGreaterThan(0);
  });

  it('with the full 22-step lesson stays well under the suspend target', () => {
    const data = encodeProgress(l, { ...progressAt(21), stepIndex: 21, completed: true });
    expect(data.length).toBeLessThan(SUSPEND_TARGET / 2);
  });

  it('degrades to the current map only, restoring it for the current part and leaving earlier parts empty', () => {
    const k = 20; // a map step in the middle of the last part
    const base = progressAt(k, k);
    const bloat = (n: number): LessonProgress => ({
      ...base,
      maps: base.maps.map((m, i) => ({ ...m, nodes: m.nodes.map((node) => ({ ...node, text: node.text + ` ${'word '.repeat(n)}${i}` })) })),
    });
    const data = encodeProgress(l, bloat(60));
    expect(JSON.parse(data)[1] & 2).toBe(2); // current map only
    const back = decodeProgress(l, data)!;
    const part = partOf(l, k);
    expect(back.maps).toHaveLength(k + 1);
    for (let i = 0; i < part.start; i++) expect(back.maps[i].nodes).toEqual([]);
    for (let i = part.start; i <= k; i++) expect(back.maps[i].nodes.map((n) => n.text)).toEqual(bloat(60).maps[k].nodes.map((n) => n.text));
  });
});
