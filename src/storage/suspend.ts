import { autoLayout } from '../model/layout';
import { emptyMap, isBank, partOf, type ArgumentMap, type ClaimSource, type Evaluation, type Lesson, type MapNode, type MapRelation, type QuizState, type RelationType, type ActivityState } from '../model/types';
import { isQuizEmpty } from '../grading/quiz';
import { emptyCasesState, emptyCounterexampleState, emptyStatementCxState, emptyVennState, emptyWorldState, isCasesEmpty, isCounterexampleEmpty, isCountEmpty, isVennEmpty, isWorldEmpty, normalizeCases, normalizeCount, normalizeCounterexample, normalizeStatementCx, normalizeVenn, normalizeWorld } from '../grading/activity';
import { regionsFor } from '../groups/model';
import { emptyTableState, normalizeTable, isTableEmpty } from '../logic/tableStep';
import { emptyTreeState, normalizeTree, isTreeEmpty } from '../logic/treeStep';
import { validProgress, type LessonProgress } from './progress';

/**
 * A compact text encoding of LessonProgress for SCORM's cmi.suspend_data, which SCORM 1.2
 * caps at 4096 characters. It is a JSON array:
 *
 *   [version, flags, stepIndex, completed, scores, misses, lessonKey, quiz, revealed, activity, ...maps]
 *
 * - scores: whole percents (floored, so only a real 1 reads back as passed), -1 for "not checked yet"
 * - lessonKey: a hash of the lesson's claim ids and the shape of its quiz steps. Claims are stored by
 *   index, so progress saved before claims were added to or removed from the lesson (or questions
 *   or options were) is discarded rather than misread
 * - quiz: one entry per step: 0 for no quiz work, else [codes] or [codes, misses] with one code per
 *   question: 2 * (sum of 2 ** option index over the picked options) + (1 if right). misses is left out
 *   when all zero
 * - revealed: a bitmask, bit i set when step i was passed by showing the map (0 for none). Version 2
 *   data (before this) has no such entry and decodes with nothing revealed
 * - activity: one entry per step: 0 for no work, else for a venn step [shadedMask, mark (a place id, or 0), verdict (0 none, 1 valid,
 *   2 invalid), rightMask, misses], for a count step [picks (-1 unanswered), rightMask, misses], for a counterexample step [pick index per letter (-1 none), show (-1 none), rightMask, misses, formPick (-1 none)], for a world step [cells ('0'/'1' string, '' if none), pick (-1 none), rightMask, misses], for a cases step [cells ('0'/'1' string), verdict (-1 none, 0 valid, 1 invalid), pick (-1 none), rightMask, misses]; for a table step [cells ('0' blank, '1' T, '2' F; column by column), rightMask, misses]; for a tree step [moves (a line broken down: n; a path closed: -n, n the line it ends at; "nothing else closes", only at the end: 0), pick (line chosen, 0 none), verdict (-1 none, 0 valid, 1 invalid), cx ('0' none, '1' T, '2' F, one for each letter), rightMask, misses]; a counterexample step about statements (if... then, or, not) has the same entry as a group one, with each pick the place of the chosen statement in the letter's list. Version 3 data (before venn and count
 *   steps) has no such entry and decodes with none
 * - map: [conclusionIndex, nodes, relations, positions?], or 1 for "same as the previous map"
 * - node: [source] or [source, text]; source is an index into the lesson's claims when it is
 *   one of them, else [segment, start, end]; text is stored only when it differs from the source's own text
 * - relation: [type, fromIndexes, toIndex, evaluationCode, x?, y?]
 * - positions: flat integers, x then y for each node
 *
 * Node and relation ids are replaced by their indexes. If the result is too long the encoder
 * drops positions (the map is laid out afresh on load), and then keeps only the current step's map
 * (which is read back for the steps of the current part; earlier parts' maps are lost).
 */

export const SUSPEND_LIMIT = 4096;
/** Degrade before reaching the limit, leaving room for the LMS's own overhead. */
export const SUSPEND_TARGET = 3900;

/**
 * Version 1 (before quiz steps) had no quiz entry; it decodes to null rather than being misread.
 * Version 2 (before revealed steps) is read as having nothing revealed.
 * Version 3 (before venn and count steps) is read as having no such work.
 * Version 4 (before cases steps and statement-form counterexample steps) has the same layout; those steps are new entries.
 * Version 5 (before table and tree steps) has the same layout; those steps are new entries.
 */
const VERSION = 6;
const NO_POSITIONS = 1;
const CURRENT_MAP_ONLY = 2;

const RELATION_TYPES: RelationType[] = ['support', 'objection', 'explanation'];
const EVAL_TYPES = [undefined, 'deductive', 'inductive'] as const;
const EVAL_QUALITIES = [undefined, 'valid', 'invalid', 'strong', 'weak'] as const;

const evalCode = (e?: Evaluation) => (e ? EVAL_TYPES.indexOf(e.type) * 5 + EVAL_QUALITIES.indexOf(e.quality) : 0);
const evalFrom = (code: number): Evaluation | undefined => {
  if (!code) return undefined;
  const e: Evaluation = {};
  const type = EVAL_TYPES[Math.floor(code / 5)];
  const quality = EVAL_QUALITIES[code % 5];
  if (type) e.type = type;
  if (quality) e.quality = quality;
  return e;
};

/**
 * What fixes the meaning of a saved counterexample answer: the form, the terms offered (saved picks are positions in these lists) and, for
 * a step drawn from the term bank, the forms it may use and its seed.
 */
const counterexampleShape = (c: NonNullable<Lesson['steps'][number]['counterexample']>) =>
  [c.formId ?? '', c.letters.map((l) => `${l}:${(c.choices[l] ?? []).join('+')}`).join(';'), c.valid ? 'v' : 'i', c.findForm ? 'f' : '', c.generated ? `g${c.generated.seed}:${c.generated.forms.join('+')}` : c.autoSeed !== undefined ? `s${c.autoSeed}` : ''].join('/');

/** What fixes the meaning of a saved statement-form counterexample answer: the form, the statements offered (saved picks are positions in these lists) and any seed. */
const statementCxShape = (c: NonNullable<Lesson['steps'][number]['statementCx']>) =>
  [c.formId ?? '', c.letters.map((l) => `${l}:${(c.choices[l] ?? []).map((x) => x.id).join('+')}`).join(';'), c.valid ? 'v' : 'i', c.findForm ? 'f' : '', c.generated ? `g${c.generated.seed}:${c.generated.forms.join('+')}` : c.autoSeed !== undefined ? `s${c.autoSeed}` : ''].join('/');

/**
 * Changes whenever the lesson's list of claims does, the number of questions or options in any quiz
 * step, or where its parts start (FNV-1a over the claim ids in order, then the quiz shape, then the parts).
 */
export function lessonKey(lesson: Lesson): number {
  let h = 0x811c9dc5;
  const quizShape = lesson.steps.flatMap((s, i) => (s.task === 'quiz' ? [`#${i}:${s.questions.map((q) => q.options.length).join(',')}`] : []));
  // Where each part starts (only for lessons with several parts, so single-part lessons keep their key).
  const partShape = lesson.parts.length > 1 ? [`@${lesson.parts.map((p) => p.start).join(',')}`] : [];
  // The shape of venn and count steps (only lessons with them change their key).
  const activityShape = lesson.steps.flatMap((s, i) =>
    s.cases
      ? [`#${i}k${s.cases.mode}${s.cases.letters.join('')}${s.cases.rows.length}.${s.cases.columns}.${s.cases.counterRows.join(',')}`]
      : s.statementCx
        ? [`#${i}y${statementCxShape(s.statementCx)}`]
        : s.venn
      ? [`#${i}v${s.venn.mode}${s.venn.groups.join('')}`]
      : s.count
        ? [`#${i}c${s.count.ask.join(',')}${s.count.weaken?.options.length ?? ''}`]
        : s.counterexample
          ? [`#${i}x${counterexampleShape(s.counterexample)}`]
          : s.world
            ? [`#${i}w${s.world.mode}${s.world.groups.join('')}${s.world.rows.length}.${s.world.columns}.${s.world.given.join(',')}`]
            : [],
  );
  for (const ch of [Object.keys(lesson.claims).join('|'), ...quizShape, ...activityShape, ...partShape].join('')) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** Which version of a lesson browser progress belongs to: changes with `lessonKey`, or when the kinds or number of steps do. */
export const lessonStamp = (lesson: Lesson): string => `${lessonKey(lesson)}:${lesson.steps.map((s) => s.task).join(',')}`;

const sameSource = (a: ClaimSource, b: ClaimSource) =>
  isBank(a) || isBank(b) ? isBank(a) && isBank(b) && a.bank === b.bank : a.segment === b.segment && a.start === b.start && a.end === b.end;

/** The claim as written: its passage text, or its claim-bank text. */
const originalText = (lesson: Lesson, s: ClaimSource) =>
  isBank(s) ? lesson.claims[s.bank]?.passageText ?? '' : (lesson.steps[s.segment]?.passage ?? '').slice(s.start, s.end).trim();

type Json = unknown;

function encodeMap(lesson: Lesson, map: ArgumentMap, withPositions: boolean): Json[] {
  const claims = Object.values(lesson.claims);
  const nodeIndex = new Map(map.nodes.map((n, i) => [n.id, i]));
  const nodes = map.nodes.map((n) => {
    const k = claims.findIndex((c) => sameSource(c.source, n.source));
    const source = k >= 0 ? k : isBank(n.source) ? null : [n.source.segment, n.source.start, n.source.end];
    return n.text === originalText(lesson, n.source) ? [source] : [source, n.text];
  });
  const relations = map.relations.map((r) => {
    const item: Json[] = [RELATION_TYPES.indexOf(r.type), r.from.map((f) => nodeIndex.get(f)), nodeIndex.get(r.to), evalCode(r.evaluation)];
    if (withPositions && r.position) item.push(Math.round(r.position.x), Math.round(r.position.y));
    return item;
  });
  const out: Json[] = [map.conclusion === undefined ? -1 : nodeIndex.get(map.conclusion), nodes, relations];
  if (withPositions) out.push(map.nodes.flatMap((n) => [Math.round(n.position.x), Math.round(n.position.y)]));
  return out;
}

function encodeQuiz(lesson: Lesson, state: QuizState | null | undefined, step: number): Json {
  if (lesson.steps[step]?.task !== 'quiz' || isQuizEmpty(state)) return 0;
  const s = state!;
  const codes = s.picks.map((picks, q) => 2 * picks.reduce((sum, o) => sum + 2 ** o, 0) + (s.right[q] ? 1 : 0));
  return s.misses.some((m) => m > 0) ? [codes, s.misses] : [codes];
}

function decodeQuiz(lesson: Lesson, data: Json, step: number): QuizState | null {
  if (data === 0) return null;
  const questions = lesson.steps[step]?.questions ?? [];
  const [codes, misses] = data as [number[], number[] | undefined];
  if (codes.length !== questions.length || (misses && misses.length !== questions.length)) throw new Error('quiz shape');
  const state: QuizState = { picks: [], right: [], misses: misses ? [...misses] : questions.map(() => 0) };
  codes.forEach((code, q) => {
    if (!isInt(code) || code < 0) throw new Error('quiz code');
    let mask = Math.floor(code / 2);
    const picks: number[] = [];
    for (let o = 0; mask > 0; o++, mask = Math.floor(mask / 2)) if (mask % 2) picks.push(o);
    if (picks.some((o) => o >= questions[q].options.length)) throw new Error('quiz pick');
    state.picks.push(picks);
    state.right.push(code % 2 === 1);
  });
  return state;
}

const mask = (flags: boolean[]) => flags.reduce((n, f, i) => (f ? n + 2 ** i : n), 0);
const unmask = (n: number, length: number) => Array.from({ length }, (_, i) => Math.floor(n / 2 ** i) % 2 === 1);

function encodeActivity(lesson: Lesson, state: ActivityState | null | undefined, step: number): Json {
  const s = lesson.steps[step];
  if (s?.venn && state?.kind === 'venn') {
    const v = normalizeVenn(s.venn, state);
    if (isVennEmpty(v)) return 0;
    const all = regionsFor(s.venn.groups);
    return [mask(all.map((r) => v.shaded.includes(r))), v.mark ?? 0, v.verdict === 'valid' ? 1 : v.verdict === 'invalid' ? 2 : 0, mask(v.right), v.misses];
  }
  if (s?.count && state?.kind === 'count') {
    const c = normalizeCount(s.count, state);
    if (isCountEmpty(c)) return 0;
    return [c.picks.map((p) => (p === null ? -1 : p)), mask(c.right), c.misses];
  }
  if (s?.statementCx && state?.kind === 'counterexample') {
    const c = normalizeStatementCx(s.statementCx, state);
    if (isCounterexampleEmpty(c)) return 0;
    return [s.statementCx.letters.map((l, i) => (c.picks[i] === null ? -1 : s.statementCx!.choices[l]!.findIndex((x) => x.id === c.picks[i]))), c.show ?? -1, mask(c.right), c.misses, c.formPick ?? -1];
  }
  if (s?.cases && state?.kind === 'cases') {
    const c = normalizeCases(s.cases, state);
    if (isCasesEmpty(c)) return 0;
    return [c.cells.join(''), c.verdict === null ? -1 : c.verdict === 'valid' ? 0 : 1, c.pick ?? -1, mask(c.right), c.misses];
  }
  if (s?.table && state?.kind === 'table') {
    const t = normalizeTable(s.table, state);
    if (isTableEmpty(t)) return 0;
    return [t.cells.join(''), mask(t.right), t.misses];
  }
  if (s?.tree && state?.kind === 'tree') {
    const t = normalizeTree(s.tree, state);
    if (isTreeEmpty(t)) return 0;
    return [t.moves, t.pick, t.verdict === null ? -1 : t.verdict === 'valid' ? 0 : 1, t.cx.join(''), mask(t.right), t.misses];
  }
  if (s?.counterexample && state?.kind === 'counterexample') {
    const c = normalizeCounterexample(s.counterexample, state);
    if (isCounterexampleEmpty(c)) return 0;
    return [s.counterexample.letters.map((l, i) => (c.picks[i] === null ? -1 : s.counterexample!.choices[l]!.indexOf(c.picks[i]!))), c.show ?? -1, mask(c.right), c.misses, c.formPick ?? -1];
  }
  if (s?.world && state?.kind === 'world') {
    const w = normalizeWorld(s.world, state);
    if (isWorldEmpty(w, s.world)) return 0;
    return [s.world.mode === 'fill' ? w.cells.join('') : '', w.pick ?? -1, mask(w.right), w.misses];
  }
  return 0;
}

function decodeActivity(lesson: Lesson, data: Json, step: number): ActivityState | null {
  if (data === 0) return null;
  const s = lesson.steps[step];
  if (s?.venn) {
    const [shadedMask, mark, verdict, rightMask, misses] = data as [number, string | 0, number, number, number[]];
    const base = emptyVennState(s.venn);
    if (!isInt(shadedMask) || !isInt(rightMask) || !Array.isArray(misses) || misses.length !== base.misses.length || !misses.every((m) => isInt(m) && m >= 0)) throw new Error('venn shape');
    if (![0, 1, 2].includes(verdict) || (mark !== 0 && typeof mark !== 'string')) throw new Error('venn shape');
    const all = regionsFor(s.venn.groups);
    return normalizeVenn(s.venn, {
      kind: 'venn',
      shaded: all.filter((_, i) => Math.floor(shadedMask / 2 ** i) % 2 === 1),
      mark: mark === 0 ? null : mark,
      verdict: verdict === 1 ? 'valid' : verdict === 2 ? 'invalid' : null,
      right: unmask(rightMask, base.right.length),
      misses,
    });
  }
  if (s?.count) {
    const [picks, rightMask, misses] = data as [number[], number, number[]];
    const n = s.count.ask.length;
    if (!Array.isArray(picks) || picks.length !== n || !picks.every((p) => isInt(p) && p >= -1) || !isInt(rightMask) || !Array.isArray(misses) || misses.length !== n || !misses.every((m) => isInt(m) && m >= 0)) throw new Error('count shape');
    return normalizeCount(s.count, { kind: 'count', picks: picks.map((p) => (p < 0 ? null : p)), right: unmask(rightMask, n), misses });
  }
  if (s?.statementCx) {
    const [picks, show, rightMask, misses, formPick = -1] = data as [number[], number, number, number[], number?];
    const base = emptyStatementCxState(s.statementCx);
    const letters = s.statementCx.letters;
    if (!Array.isArray(picks) || picks.length !== letters.length || !picks.every((p, i) => isInt(p) && p >= -1 && p < (s.statementCx!.choices[letters[i]]?.length ?? 0))) throw new Error('statement counterexample shape');
    if (!isInt(show) || show < -1 || !isInt(rightMask) || !Array.isArray(misses) || misses.length !== base.misses.length || !misses.every((m) => isInt(m) && m >= 0)) throw new Error('statement counterexample shape');
    return normalizeStatementCx(s.statementCx, {
      kind: 'counterexample',
      picks: picks.map((p, i) => (p < 0 ? null : s.statementCx!.choices[letters[i]]![p].id)),
      show: show < 0 ? null : show,
      formPick: formPick < 0 ? null : formPick,
      right: unmask(rightMask, base.right.length),
      misses,
    });
  }
  if (s?.cases) {
    const [cells, verdict, pick, rightMask, misses] = data as [string, number, number, number, number[]];
    const base = emptyCasesState(s.cases);
    const length = s.cases.rows.length * s.cases.columns;
    if (typeof cells !== 'string' || cells.length !== length || !/^[01]*$/.test(cells) || ![-1, 0, 1].includes(verdict) || !isInt(pick) || pick < -1 || pick >= s.cases.rows.length) throw new Error('cases shape');
    if (!isInt(rightMask) || !Array.isArray(misses) || misses.length !== base.misses.length || !misses.every((m) => isInt(m) && m >= 0)) throw new Error('cases shape');
    return normalizeCases(s.cases, { kind: 'cases', cells: [...cells].map(Number), verdict: verdict < 0 ? null : verdict === 0 ? 'valid' : 'invalid', pick: pick < 0 ? null : pick, right: unmask(rightMask, base.right.length), misses });
  }
  if (s?.table) {
    const [cells, rightMask, misses] = data as [string, number, number[]];
    const base = emptyTableState(s.table);
    if (typeof cells !== 'string' || cells.length !== base.cells.length || !/^[012]*$/.test(cells) || !isInt(rightMask) || !Array.isArray(misses) || misses.length !== base.misses.length || !misses.every((m) => isInt(m) && m >= 0)) throw new Error('table shape');
    return normalizeTable(s.table, { kind: 'table', cells: [...cells].map(Number), right: unmask(rightMask, base.right.length), misses });
  }
  if (s?.tree) {
    const [moves, pick, verdict, cx, rightMask, misses] = data as [number[], number, number, string, number, number[]];
    const base = emptyTreeState(s.tree);
    if (!Array.isArray(moves) || !moves.every(isInt) || !isInt(pick) || pick < 0 || ![-1, 0, 1].includes(verdict) || typeof cx !== 'string' || cx.length !== base.cx.length || !/^[012]*$/.test(cx)) throw new Error('tree shape');
    if (!isInt(rightMask) || !Array.isArray(misses) || misses.length !== base.misses.length || !misses.every((m) => isInt(m) && m >= 0)) throw new Error('tree shape');
    return normalizeTree(s.tree, { kind: 'tree', moves, pick, verdict: verdict < 0 ? null : verdict === 0 ? 'valid' : 'invalid', cx: [...cx].map(Number), right: unmask(rightMask, base.right.length), misses });
  }
  if (s?.counterexample) {
    const [picks, show, rightMask, misses, formPick = -1] = data as [number[], number, number, number[], number?];
    const base = emptyCounterexampleState(s.counterexample);
    const letters = s.counterexample.letters;
    if (!Array.isArray(picks) || picks.length !== letters.length || !picks.every((p, i) => isInt(p) && p >= -1 && p < (s.counterexample!.choices[letters[i]]?.length ?? 0))) throw new Error('counterexample shape');
    if (!isInt(show) || show < -1 || !isInt(rightMask) || !Array.isArray(misses) || misses.length !== base.misses.length || !misses.every((m) => isInt(m) && m >= 0)) throw new Error('counterexample shape');
    return normalizeCounterexample(s.counterexample, {
      kind: 'counterexample',
      picks: picks.map((p, i) => (p < 0 ? null : s.counterexample!.choices[letters[i]]![p])),
      show: show < 0 ? null : show,
      formPick: formPick < 0 ? null : formPick,
      right: unmask(rightMask, base.right.length),
      misses,
    });
  }
  if (s?.world) {
    const [cells, pick, rightMask, misses] = data as [string, number, number, number[]];
    const base = emptyWorldState(s.world);
    const length = s.world.rows.length * s.world.columns;
    if (typeof cells !== 'string' || !(cells === '' || (cells.length === length && /^[01]*$/.test(cells))) || !isInt(pick) || pick < -1 || pick > s.world.rows.length) throw new Error('world shape');
    if (!isInt(rightMask) || !Array.isArray(misses) || misses.length !== base.misses.length || !misses.every((m) => isInt(m) && m >= 0)) throw new Error('world shape');
    return normalizeWorld(s.world, { kind: 'world', cells: cells === '' ? base.cells : [...cells].map(Number), pick: pick < 0 ? null : pick, right: unmask(rightMask, base.right.length), misses });
  }
  throw new Error('activity step');
}

function build(lesson: Lesson, p: LessonProgress, flags: number): string {
  const withPositions = !(flags & NO_POSITIONS);
  const last = p.maps[p.stepIndex];
  const maps = flags & CURRENT_MAP_ONLY ? [last] : p.maps;
  const encoded: Json[] = [];
  let previous = '';
  for (const m of maps) {
    const json = JSON.stringify(encodeMap(lesson, m, withPositions));
    // Each step starts as a copy of the one before, so many maps repeat exactly.
    encoded.push(json === previous ? 1 : JSON.parse(json));
    previous = json;
  }
  // One entry for every step with anything recorded. After a reset that keeps credit, `scores` is short but the
  // wrong tries and shown maps of later steps are still there, and must not be dropped.
  const count = Math.min(lesson.steps.length, Math.max(p.scores.length, p.quiz.length, p.activity?.length ?? 0, p.revealed?.length ?? 0));
  const steps = Array.from({ length: count }, (_, i) => i);
  const scores = steps.map((i) => p.scores[i]).map((s) => (s == null ? -1 : s >= 1 ? 100 : Math.min(99, Math.floor(s * 100))));
  // A number, not a list: suspend_data is small. (2 ** i is exact far beyond any lesson's step count.)
  const revealed = (p.revealed ?? []).reduce((mask, r, i) => (r ? mask + 2 ** i : mask), 0);
  return JSON.stringify([VERSION, flags, p.stepIndex, p.completed ? 1 : 0, scores, p.misses, lessonKey(lesson), steps.map((i) => encodeQuiz(lesson, p.quiz[i], i)), revealed, steps.map((i) => encodeActivity(lesson, p.activity?.[i], i)), ...encoded]);
}

/** Progress as suspend_data text, degrading (positions, then earlier maps) to stay under SUSPEND_TARGET. */
export function encodeProgress(lesson: Lesson, progress: LessonProgress): string {
  let data = '';
  for (const flags of [0, NO_POSITIONS, NO_POSITIONS | CURRENT_MAP_ONLY]) {
    data = build(lesson, progress, flags);
    if (data.length <= SUSPEND_TARGET) break;
  }
  return data;
}

const isInt = (v: unknown): v is number => Number.isInteger(v);

function decodeMap(lesson: Lesson, data: Json, withPositions: boolean): ArgumentMap {
  const claims = Object.values(lesson.claims);
  const [conclusion, rawNodes, rawRels, rawPos] = data as [number, Json[][], Json[][], number[] | undefined];
  const nodes: MapNode[] = rawNodes.map((item, i) => {
    const [src, text] = item as [number | number[] | null, string | undefined];
    const source: ClaimSource = isInt(src) ? { ...claims[src].source } : { segment: (src as number[])[0], start: (src as number[])[1], end: (src as number[])[2] };
    return {
      id: `n${i}`,
      text: text ?? originalText(lesson, source),
      source,
      position: withPositions && rawPos ? { x: rawPos[2 * i], y: rawPos[2 * i + 1] } : { x: 0, y: 0 },
    };
  });
  const relations: MapRelation[] = rawRels.map((item, i) => {
    const [type, from, to, ev, x, y] = item as [number, number[], number, number, number | undefined, number | undefined];
    const r: MapRelation = { id: `r${i}`, type: RELATION_TYPES[type], from: from.map((f) => nodes[f].id), to: nodes[to].id };
    const evaluation = evalFrom(ev);
    if (evaluation) r.evaluation = evaluation;
    if (withPositions && x !== undefined && y !== undefined) r.position = { x, y };
    return r;
  });
  const map: ArgumentMap = { nodes, relations };
  if (conclusion >= 0) map.conclusion = nodes[conclusion].id;
  return withPositions ? map : autoLayout(map);
}

/** Reads suspend_data written by encodeProgress, or null if it is empty, corrupt, or from another lesson. */
export function decodeProgress(lesson: Lesson, data: string): LessonProgress | null {
  try {
    const parsed = JSON.parse(data) as Json[];
    if (!Array.isArray(parsed) || (parsed[0] !== VERSION && parsed[0] !== 5 && parsed[0] !== 4 && parsed[0] !== 3 && parsed[0] !== 2)) return null;
    // Version 2 has no `revealed` entry: put a 0 (nothing revealed) in its place. Versions 2 and 3 have no `activity`: none.
    const withRevealed = parsed[0] === 2 ? [...parsed.slice(0, 8), 0, ...parsed.slice(8)] : parsed;
    const fields = parsed[0] === VERSION || parsed[0] === 5 || parsed[0] === 4 ? withRevealed : [...withRevealed.slice(0, 9), (withRevealed[4] as number[]).map(() => 0), ...withRevealed.slice(9)];
    const [, flags, stepIndex, completed, scores, misses, key, rawQuiz, rawRevealed, rawActivity, ...rawMaps] = fields as [number, number, number, number, number[], number[], number, Json[], number, Json[], ...Json[]];
    if (!isInt(rawRevealed) || rawRevealed < 0) return null;
    if (key !== lessonKey(lesson)) return null;
    const withPositions = !(flags & NO_POSITIONS);
    const maps: ArgumentMap[] = [];
    if (flags & CURRENT_MAP_ONLY) {
      const only = decodeMap(lesson, rawMaps[0], withPositions);
      // The one map kept is the current step's, so it stands in only for the steps of the current part
      // (the same map, as the player carries it forward); earlier parts have their own maps, now lost.
      const start = partOf(lesson, stepIndex).start;
      for (let i = 0; i <= stepIndex; i++) maps.push(i >= start ? structuredClone(only) : emptyMap());
    } else {
      for (const raw of rawMaps) maps.push(raw === 1 ? structuredClone(maps[maps.length - 1]) : decodeMap(lesson, raw, withPositions));
    }
    return validProgress({
      stepIndex,
      completed: completed === 1,
      scores: scores.map((s) => (s < 0 ? null : s / 100)),
      misses,
      quiz: rawQuiz.map((q, i) => decodeQuiz(lesson, q, i)),
      revealed: scores.map((_, i) => Math.floor(rawRevealed / 2 ** i) % 2 === 1),
      activity: rawActivity.map((a, i) => decodeActivity(lesson, a, i)),
      maps,
    });
  } catch {
    return null;
  }
}
