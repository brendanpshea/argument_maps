import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { parse as parseYaml } from 'yaml';
import { referencedImages } from '../../scripts/lessonSourcesPlugin';
import { emptyQuizState } from '../grading/quiz';
import { emptyMap } from '../model/types';
import { type LessonProgress } from '../storage/progress';
import { decodeProgress, encodeProgress, lessonKey } from '../storage/suspend';
import { compileLesson } from './compile';
import { lessonImageFiles } from './lessonImages';

const files = ['onion.png', 'chart.svg'];
const compile = (src: string, images: string[] | null = files) => compileLesson(src, 't.yaml', { images: images ?? undefined });

const structure = `      - instructions: s
        passage: "{{a|A}} so {{b|B}}"
        answer: { conclusion: b, relations: [{ type: support, from: [a], to: b }] }`;
const img = (src = 'onion.png', extra = '') => `{ src: ${src}, alt: "An onion"${extra} }`;
const oneStep = (stepExtra: string, top = '') => `id: t\ntitle: T\n${top}\nsteps:\n${structure}${stepExtra}\n`;
const oneQuestion = (q: string) => `id: t\ntitle: T\nsteps:\n  - task: quiz\n    instructions: q\n    questions:\n${q}\n`;
const parts = (partHead: string, steps: string) => `id: t\ntitle: T\nparts:\n  - title: P\n${partHead}\n    steps:\n${steps}\n`;

describe('image rules', () => {
  it('accepts a picture on a step, the lesson, a question and a classify item', () => {
    expect(compile(oneStep(`\n        image: ${img()}`)).steps[0].image).toEqual({ src: 'onion.png', alt: 'An onion', size: 'small' });
    expect(compile(oneStep('', `image: ${img('chart.svg', ', size: large')}`)).steps[0].image).toEqual({ src: 'chart.svg', alt: 'An onion', size: 'large' });
    const q = compile(oneQuestion(`      - prompt: P\n        image: ${img()}\n        options: [{ text: A, correct: true }, { text: B }]`)).steps[0].questions[0];
    expect(q.image?.src).toBe('onion.png');
  });

  it('lets alt be empty (decorative), but not missing', () => {
    expect(compile(oneStep(`\n        image: { src: onion.png, alt: "" }`)).steps[0].image?.alt).toBe('');
    expect(() => compile(oneStep(`\n        image: { src: onion.png }`))).toThrow(/`alt` is required/);
    expect(() => compile(oneStep(`\n        image: { alt: x }`))).toThrow(/`src` is required/);
  });

  it('rejects paths and URLs, bad extensions, and unknown files', () => {
    expect(() => compile(oneStep(`\n        image: ${img('sub/onion.png')}`))).toThrow(/step 1: image src "sub\/onion.png" must be a file name/);
    expect(() => compile(oneStep(`\n        image: ${img('..\\\\onion.png')}`))).toThrow(/must be a file name/);
    expect(() => compile(oneStep(`\n        image: ${img('https://x.org/a.png')}`))).toThrow(/must be a file name/);
    expect(() => compile(oneStep(`\n        image: ${img('onion.bmp')}`))).toThrow(/must be a png, jpg, jpeg, webp, svg, gif file/);
    expect(() => compile(oneStep(`\n        image: ${img('onion')}`))).toThrow(/must be a png/);
    expect(() => compile(oneStep(`\n        image: ${img('nope.png')}`))).toThrow(/step 1: no image "nope.png" in lessons\/images\//);
    expect(() => compile(oneStep(`\n        image: ${img('onion.png', ', size: huge')}`))).toThrow();
  });

  it('skips the existence check only when no list of files is given', () => {
    expect(() => compile(oneStep(`\n        image: ${img('nope.png')}`), null)).not.toThrow();
    expect(() => compile(oneStep(`\n        image: ${img('nope.bmp')}`), null)).toThrow(/must be a png/);
  });

  it('names the question or classify item that has the problem', () => {
    expect(() => compile(oneQuestion(`      - prompt: P\n        image: ${img('nope.png')}\n        options: [{ text: A, correct: true }, { text: B }]`))).toThrow(/step 1 question 1: no image "nope.png"/);
    expect(() =>
      compile(oneQuestion(`      - classify:\n          prompt: P\n          categories: [X, Y]\n          items:\n            - { text: t, answer: X }\n            - { text: u, answer: Y, image: ${img('nope.png')} }`)),
    ).toThrow(/question 1 \(classify\) item 2: no image "nope.png"/);
  });

  it('keeps a lesson-level image off lessons with parts', () => {
    expect(() => compile(`id: t\ntitle: T\nimage: ${img()}\nparts:\n  - steps:\n${structure}\n`)).toThrow(/`image` belongs on each part/);
  });
});

describe('image inheritance', () => {
  const lesson = compile(
    parts(
      `    image: ${img('onion.png')}`,
      `${structure}\n        image: ${img('chart.svg', ', size: large')}\n${structure.replace('{{a|A}} so {{b|B}}', '{{c|C}} so {{d|D}}').replace('conclusion: b', 'conclusion: d').replace('from: [a], to: b', 'from: [c], to: d')}`,
    ) + `  - title: Q\n    steps:\n${structure.replace('{{a|A}} so {{b|B}}', '{{e|E}} so {{f|F}}').replace('conclusion: b', 'conclusion: f').replace('from: [a], to: b', 'from: [e], to: f')}\n`,
  );

  it('gives a step its part picture unless it has its own', () => {
    expect(lesson.parts[0].image?.src).toBe('onion.png');
    expect(lesson.steps[0].image?.src).toBe('chart.svg'); // its own replaces the part's
    expect(lesson.steps[1].image?.src).toBe('onion.png'); // inherited
    expect(lesson.steps[2].image).toBeUndefined(); // another part
    expect(lesson.parts[1].image).toBeUndefined();
  });

  it('treats a one-part lesson\'s top-level image as the part image', () => {
    const l = compile(oneStep('', `image: ${img()}`));
    expect(l.parts[0].image?.src).toBe('onion.png');
    expect(l.steps[0].image?.src).toBe('onion.png');
  });

  it('shows a quiz step the part picture too', () => {
    const l = compile(parts(`    image: ${img()}`, `      - task: quiz\n        instructions: q\n        questions:\n          - { prompt: P, options: [{ text: A, correct: true }, { text: B }] }`));
    expect(l.steps[0].image?.src).toBe('onion.png');
  });
});

describe('classify expansion', () => {
  it('carries an item picture to its own question only', () => {
    const l = compile(
      oneQuestion(`      - classify:
          prompt: Which?
          categories: [X, Y]
          items:
            - { text: one, answer: X, image: ${img('onion.png')} }
            - { text: two, answer: Y }
            - { text: three, answer: Y, image: ${img('chart.svg', ', size: large')} }`),
    );
    expect(l.steps[0].questions.map((q) => q.image?.src)).toEqual(['onion.png', undefined, 'chart.svg']);
    expect(l.steps[0].questions[2].image?.size).toBe('large');
  });
});

describe('pictures do not touch saved progress', () => {
  const plain = compile(parts('', `${structure}\n      - task: quiz\n        instructions: q\n        questions:\n          - { prompt: P, options: [{ text: A, correct: true }, { text: B }] }`));
  const pictured = compile(
    parts(
      `    image: ${img()}`,
      `${structure}\n        image: ${img('chart.svg')}\n      - task: quiz\n        instructions: q\n        questions:\n          - { prompt: P, image: ${img()}, options: [{ text: A, correct: true }, { text: B }] }`,
    ),
  );

  it('leaves lessonKey alone', () => {
    expect(lessonKey(pictured)).toBe(lessonKey(plain));
  });

  it('decodes suspend data written for the same lesson without pictures', () => {
    const quiz = emptyQuizState(plain.steps[1].questions);
    quiz.picks[0] = [1];
    const p: LessonProgress = { stepIndex: 1, maps: [emptyMap(), emptyMap()], scores: [1, null], misses: [0, 0], quiz: [null, quiz], completed: false };
    const data = encodeProgress(plain, p);
    expect(encodeProgress(pictured, p)).toBe(data);
    expect(decodeProgress(pictured, data)?.quiz[1]).toEqual(quiz);
  });
});

describe('lessons/images', () => {
  const lessonsDir = join(__dirname, '../../lessons');

  it('has every picture the lessons name (compiling each lesson with the real file list also checks the names)', () => {
    for (const f of readdirSync(lessonsDir).filter((f) => /\.ya?ml$/.test(f))) {
      for (const name of referencedImages(parseYaml(readFileSync(join(lessonsDir, f), 'utf8')))) {
        expect(lessonImageFiles, `${f} uses ${name}`).toContain(name);
      }
    }
  });

  it('finds pictures wherever they are in a lesson', () => {
    const parsed = parseYaml(`
image: { src: a.png, alt: x }
parts:
  - image: { src: b.png, alt: x }
    steps:
      - image: { src: c.png, alt: x }
        questions:
          - image: { src: d.png, alt: x }
          - classify: { items: [{ text: t, image: { src: e.png, alt: x } }] }
`);
    expect([...referencedImages(parsed)].sort()).toEqual(['a.png', 'b.png', 'c.png', 'd.png', 'e.png']);
  });

  it('compiles a real picture as a part picture, inherited by that part\'s steps only', () => {
    // No lesson shows onion.png since Activity 1 was rewritten; compile it in a small lesson with the real file list.
    const l = compileLesson(
      `id: pictured
title: Pictured
parts:
  - steps:
      - task: quiz
        instructions: q
        questions: [{ prompt: p, options: [{ text: a, correct: true }, { text: b }] }]
  - image: { src: onion.png, alt: A cut onion with a teardrop beside it }
    kind: explanation
    steps:
      - task: conclusion
        instructions: c
        passage: "{{n2|Your eyes water}} because {{n3|the onion gives off a gas}}."
      - instructions: s
        answer: { explanandum: n2, relations: [{ type: explains, from: [n3], to: n2 }] }
`,
      'pictured',
      { images: lessonImageFiles },
    );
    expect(l.parts[1].image).toEqual({ src: 'onion.png', alt: 'A cut onion with a teardrop beside it', size: 'small' });
    expect(l.steps[2].image?.src).toBe('onion.png');
    expect(l.steps[0].image).toBeUndefined();
  });
});
