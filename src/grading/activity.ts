import { gradeCount, gradeStrength, type CountFeedback } from '../groups/countStep';
import { regionsFor } from '../groups/model';
import { gradeVennDiagram, gradeVennVerdict, parsePlace, placeId, type VennDiagramFeedback, type VennVerdictFeedback } from '../groups/vennStep';
import { canCheckTerms, gradeCounterexample, gradeDeclareValid, gradeShow, isCounterexample, partsOf, type CounterexampleFeedback } from '../groups/counterexampleStep';
import { blankCells, gradeWorldCells, gradeWorldRow, isRowRight, keyCells, type WorldCellFeedback, type WorldRowFeedback } from '../groups/worldStep';
import { complete as stmtComplete, formHint, wrongFormMessage, gradeStatementCx, gradeStatementDeclare, gradeStatementShow, isStatementCounterexample, type StatementCxFeedback } from '../statements/counterexampleStep';
import { blankCells as casesBlank, casesParts, gradeCasesColumn, gradeCasesRow, gradeCasesVerdict, isCounterRow, keyCells as casesKeyCells, type CasesFeedback } from '../statements/casesStep';
import type { CasesState, CasesStepData, CounterexampleState, CounterexampleStepData, CountState, CountStepData, StatementCxData, VennState, VennStepData, WorldState, WorldStepData } from '../model/types';
import { casesWeights, counterexampleWeights, ESCAPE, vennWeights, worldPartWeights } from '../storage/score';
import { gradeQuestion, type Verdict } from './quiz';

// The table and tree steps (src/logic) keep their grading beside their logic; the player and the stores take it from here.
export { canCheckTable, checkTable, emptyTableState, isTableEmpty, normalizeTable, tableFraction, tablePassed, tableStage, tableHint } from '../logic/tableStep';
export { actTree, emptyTreeState, isTreeEmpty, normalizeTree, treeFraction, treePassed } from '../logic/treeStep';

/*
 * Grading and state for `task: venn` and `task: count`, built like a quiz: each part (the diagram, the
 * verdict; the count, strong or weak, the weaken question) locks once it is right and counts its own wrong
 * checks. The step passes when every part is right. After ESCAPE.hintAfter wrong checks of a part, its
 * feedback gets more direct (a piece of the diagram is shown; the count says which dots to count).
 */

/** Messages that ask for an answer (nothing was wrong yet): shown without "Not quite." in front. */
const PROMPT = /^(Choose|Type|Use a different) /;

/** The message of a wrong check without a leading "Not quite." (the screen adds its own), or '' when empty. */
export const plainWrong = (message?: string): string => (message ?? '').replace(/^\s*Not quite\.?\s*/i, '').trim();

/** A wrong-check message as the screen shows it: `lead` says whether "Not quite." goes in front (not for a message that only asks for an answer), `text` has no "Not quite." of its own. */
export function feedbackText(message?: string): { lead: boolean; text: string } {
  const text = plainWrong(message);
  return { lead: !PROMPT.test(text), text };
}

/** What a screen reader hears after a check that was not right: "Not quite. <message>", or just the message when it only asks for an answer. */
export function wrongAnnouncement(message?: string): string {
  const m = plainWrong(message);
  if (!m) return 'Not quite.';
  return PROMPT.test(m) ? m : `Not quite. ${m}`;
}

// ---------------------------------------------------------------------------------------------
// Venn

export const emptyVennState = (d: VennStepData): VennState => ({ kind: 'venn', shaded: [], mark: null, verdict: null, right: vennWeights(d.mode).map(() => false), misses: vennWeights(d.mode).map(() => 0) });

/** Saved venn state fitted to the step (unknown regions or places are dropped, so an edited lesson cannot crash the player). */
export function normalizeVenn(d: VennStepData, state?: unknown): VennState {
  const out = emptyVennState(d);
  const given = state as Partial<VennState> | null | undefined;
  // In read mode the finished diagram is part of the step, whatever was saved.
  const s: Partial<VennState> = given && given.kind === 'venn' ? given : {};
  const all = regionsFor(d.groups);
  if (d.mode === 'draw') {
    out.shaded = all.filter((r) => Array.isArray(s.shaded) && s.shaded.includes(r));
    const place = typeof s.mark === 'string' && d.mark ? parsePlace(s.mark, d.groups) : null;
    out.mark = place ? placeId(place, d.groups) : null;
  } else {
    out.shaded = [...d.shaded];
    out.mark = d.mark ? placeId(d.mark, d.groups) : null;
  }
  out.verdict = s.verdict === 'valid' || s.verdict === 'invalid' ? s.verdict : null;
  out.right.forEach((_, i) => {
    out.right[i] = !!s.right?.[i];
    const m = s.misses?.[i];
    out.misses[i] = Number.isInteger(m) && (m as number) >= 0 ? (m as number) : 0;
  });
  // A part that is right is shown right: its answer is the key.
  const v = out.right.length - 1;
  if (out.right[v]) out.verdict = d.valid ? 'valid' : 'invalid';
  if (d.mode === 'draw' && out.right[0]) {
    out.shaded = [...d.shaded];
    out.mark = d.mark ? placeId(d.mark, d.groups) : null;
  }
  return out;
}

export const isVennEmpty = (s: VennState | null | undefined) => !s || (!s.shaded.length && !s.mark && !s.verdict && s.right.every((r) => !r) && s.misses.every((m) => m === 0));
export const vennPassed = (s: VennState) => s.right.length > 0 && s.right.every(Boolean);
const fraction = (weights: number[], right: boolean[]) => weights.reduce((n, w, i) => n + (right[i] ? w : 0), 0) / weights.reduce((a, b) => a + b, 0);
export const vennFraction = (d: VennStepData, s: VennState) => fraction(vennWeights(d.mode), s.right);
/** Check needs the verdict question answered (a locked verdict counts). */
export const canCheckVenn = (s: VennState) => s.right[s.right.length - 1] || s.verdict !== null;

export interface VennCheck {
  state: VennState;
  /** Feedback on the diagram (draw mode, while it is not yet right). */
  diagram?: VennDiagramFeedback;
  /** Feedback on the verdict (once the diagram is right). */
  verdict?: VennVerdictFeedback;
}

/**
 * Checks what is not yet right. The diagram first: if it is off, the first thing off is named and the verdict is not
 * judged yet. Once it is right (and locked), the verdict is judged.
 */
export function checkVenn(d: VennStepData, state: VennState): VennCheck {
  const next = structuredClone(state);
  const v = next.right.length - 1;
  const out: VennCheck = { state: next };
  if (d.mode === 'draw' && !next.right[0]) {
    const probe = gradeVennDiagram(d, state);
    if (probe.right) {
      next.right[0] = true;
      next.shaded = [...d.shaded];
      next.mark = d.mark ? placeId(d.mark, d.groups) : null;
    } else {
      next.misses[0] += 1;
      out.diagram = gradeVennDiagram(d, state, next.misses[0] >= ESCAPE.hintAfter);
      return out;
    }
  }
  if (!next.right[v]) {
    const fb = gradeVennVerdict(d, state.verdict);
    if (state.verdict === null) return { ...out, verdict: fb };
    if (fb.right) next.right[v] = true;
    else {
      next.misses[v] += 1;
      out.verdict = gradeVennVerdict(d, state.verdict, next.misses[v] >= ESCAPE.hintAfter);
      return out;
    }
  }
  return out;
}

// ---------------------------------------------------------------------------------------------
// Count

export const emptyCountState = (d: CountStepData): CountState => ({ kind: 'count', picks: d.ask.map(() => null), right: d.ask.map(() => false), misses: d.ask.map(() => 0) });

export function normalizeCount(d: CountStepData, state?: unknown): CountState {
  const out = emptyCountState(d);
  const s = state as Partial<CountState> | null | undefined;
  if (!s || s.kind !== 'count') return out;
  d.ask.forEach((a, i) => {
    const pick = s.picks?.[i];
    const ok = typeof pick === 'number' && Number.isInteger(pick) && pick >= 0 && (a === 'count' ? pick <= 100000 : a === 'strength' ? pick <= 1 : pick < (d.weaken?.options.length ?? 0));
    out.picks[i] = ok ? (pick as number) : null;
    out.right[i] = !!s.right?.[i] && out.picks[i] !== null;
    const m = s.misses?.[i];
    out.misses[i] = Number.isInteger(m) && (m as number) >= 0 ? (m as number) : 0;
  });
  return out;
}

export const isCountEmpty = (s: CountState | null | undefined) => !s || (s.picks.every((p) => p === null) && s.right.every((r) => !r) && s.misses.every((m) => m === 0));
export const countPassed = (s: CountState) => s.right.length > 0 && s.right.every(Boolean);
export const countFraction = (s: CountState) => fraction(s.right.map(() => 1), s.right);
export const canCheckCount = (s: CountState) => s.right.every((r, i) => r || s.picks[i] !== null);

export type CountPartFeedback = CountFeedback | (Verdict & { message?: undefined });

/** Checks every part that is not yet right; `feedback[i]` is null for parts already right. */
export function checkCount(d: CountStepData, state: CountState): { state: CountState; feedback: ({ right: boolean; messages: string[] } | null)[] } {
  const next = structuredClone(state);
  const feedback = d.ask.map((a, i) => {
    if (state.right[i]) return null;
    const pick = state.picks[i];
    const direct = next.misses[i] + 1 >= ESCAPE.hintAfter;
    let right: boolean;
    let messages: string[];
    if (a === 'count') {
      const f = gradeCount(d, pick, direct);
      right = f.right;
      messages = f.message ? [f.message] : [];
    } else if (a === 'strength') {
      // The default hint states the count: only once the count part (if asked) is right, now or on this check.
      const ci = d.ask.indexOf('count');
      const countKnown = ci < 0 || state.right[ci] || (state.picks[ci] !== null && state.picks[ci] === d.count);
      const f = gradeStrength(d, pick === null ? null : (pick as 0 | 1), countKnown);
      right = f.right;
      messages = f.message ? [f.message] : [];
    } else {
      const v = gradeQuestion(d.weaken!, pick === null ? [] : [pick]);
      right = v.right;
      messages = d.hints.weaken && !v.right ? [d.hints.weaken] : v.messages;
    }
    if (right) next.right[i] = true;
    else next.misses[i] += 1;
    return { right, messages };
  });
  return { state: next, feedback };
}

// ---------------------------------------------------------------------------------------------
// Counterexample

export const emptyCounterexampleState = (d: CounterexampleStepData): CounterexampleState => ({
  kind: 'counterexample',
  picks: d.letters.map(() => null),
  show: null,
  formPick: null,
  right: counterexampleWeights(d.valid, !!d.findForm).map(() => false),
  misses: counterexampleWeights(d.valid, !!d.findForm).map(() => 0),
});

/** Saved state fitted to the step: picks that are not among the offered terms are dropped, and a part is right only if its answer is. */
export function normalizeCounterexample(d: CounterexampleStepData, state?: unknown): CounterexampleState {
  const out = emptyCounterexampleState(d);
  const s = state as Partial<CounterexampleState> | null | undefined;
  if (!s || s.kind !== 'counterexample') return out;
  const P = partsOf(d);
  d.letters.forEach((l, i) => {
    const p = s.picks?.[i];
    out.picks[i] = typeof p === 'string' && (d.choices[l] ?? []).includes(p) ? p : null;
  });
  const int = (v: unknown, max: number) => (typeof v === 'number' && Number.isInteger(v) && v >= 0 && v < max ? v : null);
  out.show = d.show ? int(s.show, d.show.options.length) : null;
  out.formPick = d.findForm ? int(s.formPick, d.findForm.options.length) : null;
  out.right.forEach((_, i) => {
    out.right[i] = !!s.right?.[i];
    const m = s.misses?.[i];
    out.misses[i] = Number.isInteger(m) && (m as number) >= 0 ? (m as number) : 0;
  });
  if (P.form >= 0) {
    if (out.right[P.form]) out.formPick = d.findForm!.correct;
    else if (out.right[P.cx]) out.right[P.cx] = false; // the form comes first
  }
  if (!d.valid) {
    // A counterexample counts as found only if the saved terms really are one; the last part needs it.
    if (out.right[P.cx] && !isCounterexample(d, out.picks)) out.right[P.cx] = false;
    if (!out.right[P.cx]) out.right[P.show] = false;
    if (out.right[P.show]) out.show = d.show!.options.findIndex((o) => o.correct);
  }
  return out;
}

export const isCounterexampleEmpty = (s: CounterexampleState | null | undefined) => !s || (s.picks.every((p) => p === null) && s.show === null && s.formPick === null && s.right.every((r) => !r) && s.misses.every((m) => m === 0));
export const counterexamplePassed = (s: CounterexampleState) => s.right.length > 0 && s.right.every(Boolean);
export const counterexampleFraction = (d: CounterexampleStepData, s: CounterexampleState) => fraction(counterexampleWeights(d.valid, !!d.findForm), s.right);
/** Check needs an answer to the part now open: the form, terms for every letter (different for A, B and C), or what the counterexample shows. */
export function canCheckCounterexample(d: CounterexampleStepData, s: CounterexampleState): boolean {
  const P = partsOf(d);
  if (P.form >= 0 && !s.right[P.form]) return s.formPick !== null;
  if (!s.right[P.cx]) return canCheckTerms(d, s.picks);
  return !d.valid && !s.right[P.show] && s.show !== null;
}

export interface CounterexampleCheck {
  state: CounterexampleState;
  /** What the check said about the form (while it is not yet right). */
  form?: { right: boolean; message?: string };
  /** What the check said about the terms (while the counterexample is not yet right). */
  terms?: CounterexampleFeedback;
  /** What it said about "what does it show" (once the counterexample is right). */
  show?: { right: boolean; message?: string };
}

/**
 * Checks the part now open, in order: the form (when the step has `find_form`), the terms, then what the counterexample shows. In an
 * invalid form, a wrong check of the terms counts against the part (and after two, a piece of a working answer is shown). In a valid
 * form, trying terms is how a student explores, so a Check of terms costs nothing; only the button "No terms will work: this form is
 * valid" (`declare`) is an answer, right for a valid form and wrong for an invalid one.
 */
export function checkCounterexample(d: CounterexampleStepData, state: CounterexampleState, declare = false): CounterexampleCheck {
  const next = structuredClone(state);
  const out: CounterexampleCheck = { state: next };
  const P = partsOf(d);
  if (P.form >= 0 && !next.right[P.form]) {
    const pick = state.formPick;
    if (pick === null) return { ...out, form: { right: false, message: 'Choose the form you think this argument has.' } };
    if (pick === d.findForm!.correct) next.right[P.form] = true;
    else {
      next.misses[P.form] += 1;
      const base = d.hints.form ?? 'Look at the pattern, not the topic: which term comes first in each sentence, and which comes second? Compare each letter with the words it stands for in the argument above.';
      out.form = { right: false, message: next.misses[P.form] >= ESCAPE.hintAfter && !d.hints.form ? `${base} Hint: premise 1 of the right form is "${d.findForm!.options[d.findForm!.correct].premises[0]}".` : base };
    }
    return out;
  }
  if (!next.right[P.cx]) {
    if (declare) {
      const fb = gradeDeclareValid(d);
      if (fb.right) next.right[P.cx] = true;
      else {
        next.misses[P.cx] += 1;
        out.terms = gradeDeclareValid(d, next.misses[P.cx] >= ESCAPE.hintAfter);
        return out;
      }
      out.terms = fb;
      return out;
    }
    if (!canCheckTerms(d, state.picks)) {
      out.terms = gradeCounterexample(d, state.picks);
      return out;
    }
    if (d.valid) {
      out.terms = gradeCounterexample(d, state.picks);
      return out;
    }
    if (gradeCounterexample(d, state.picks).right) next.right[P.cx] = true;
    else {
      next.misses[P.cx] += 1;
      out.terms = gradeCounterexample(d, state.picks, next.misses[P.cx] >= ESCAPE.hintAfter);
      return out;
    }
  }
  if (!d.valid && !next.right[P.show]) {
    const fb = gradeShow(d, state.show);
    // The counterexample was just found by this check: the question about it appears now, and has not been answered, so there is nothing to say about it yet.
    if (state.show === null) return state.right[P.cx] ? { ...out, show: fb } : out;
    if (fb.right) next.right[P.show] = true;
    else {
      next.misses[P.show] += 1;
      out.show = gradeShow(d, state.show, next.misses[P.show] >= ESCAPE.hintAfter);
    }
  }
  return out;
}

// ---------------------------------------------------------------------------------------------
// World

export const emptyWorldState = (d: WorldStepData): WorldState => {
  const parts = worldPartWeights(d.mode);
  return { kind: 'world', cells: d.mode === 'read' ? keyCells(d) : startCells(d), pick: null, right: parts.map(() => false), misses: parts.map(() => 0) };
};

/** A fill table starts with the given columns filled in and the rest blank. */
function startCells(d: WorldStepData): number[] {
  const key = keyCells(d);
  return blankCells(d).map((_, i) => (d.given.includes(i % d.columns) ? key[i] : 0));
}

export function normalizeWorld(d: WorldStepData, state?: unknown): WorldState {
  const out = emptyWorldState(d);
  const s = state as Partial<WorldState> | null | undefined;
  if (!s || s.kind !== 'world') return out;
  const key = keyCells(d);
  if (d.mode === 'fill' && Array.isArray(s.cells) && s.cells.length === key.length) {
    out.cells = key.map((k, i) => (d.given.includes(i % d.columns) ? k : s.cells![i] === 1 ? 1 : 0));
  }
  out.pick = typeof s.pick === 'number' && Number.isInteger(s.pick) && s.pick >= 0 && s.pick <= d.rows.length ? s.pick : null;
  out.right.forEach((_, i) => {
    out.right[i] = !!s.right?.[i];
    const m = s.misses?.[i];
    out.misses[i] = Number.isInteger(m) && (m as number) >= 0 ? (m as number) : 0;
  });
  if (d.mode === 'fill' && out.right[0]) out.cells = key;
  const last = out.right.length - 1;
  if (out.right[last]) {
    if (out.pick === null || !isRowRight(d, out.pick)) out.pick = d.counterRows.length ? d.counterRows[0] : d.rows.length;
  }
  return out;
}

export const isWorldEmpty = (s: WorldState | null | undefined, d?: WorldStepData) =>
  !s || (s.pick === null && s.right.every((r) => !r) && s.misses.every((m) => m === 0) && (!d || d.mode === 'read' || s.cells.every((c, i) => c === startCells(d)[i])));
export const worldPassed = (s: WorldState) => s.right.length > 0 && s.right.every(Boolean);
export const worldFraction = (d: WorldStepData, s: WorldState) => fraction(worldPartWeights(d.mode), s.right);
/** Check needs something to judge: a case crossed out (fill mode, before the crossing out is right), or an answer to the question on the cases left. */
export const canCheckWorld = (d: WorldStepData, s: WorldState) => {
  const last = s.right.length - 1;
  if (s.right[last]) return false;
  if (d.mode === 'fill' && !s.right[0]) return s.cells.some((c, i) => !d.given.includes(i % d.columns) && c !== 0);
  return s.pick !== null;
};

export interface WorldCheck {
  state: WorldState;
  /** Feedback on the cells (fill mode, while the table is not yet right). */
  cells?: WorldCellFeedback;
  /** Feedback on the row question (once the table is right). */
  row?: WorldRowFeedback;
}

/** The table first (the first cell off is named, and the row question waits); once it is right and locked, the row question. */
export function checkWorld(d: WorldStepData, state: WorldState): WorldCheck {
  const next = structuredClone(state);
  const out: WorldCheck = { state: next };
  const last = next.right.length - 1;
  if (d.mode === 'fill' && !next.right[0]) {
    const probe = gradeWorldCells(d, state.cells);
    if (probe.right) {
      next.right[0] = true;
      next.cells = keyCells(d);
    } else {
      next.misses[0] += 1;
      out.cells = gradeWorldCells(d, state.cells, next.misses[0] >= ESCAPE.hintAfter);
      return out;
    }
  }
  if (!next.right[last]) {
    const fb = gradeWorldRow(d, state.pick);
    if (state.pick === null) return { ...out, row: fb };
    if (fb.right) next.right[last] = true;
    else {
      next.misses[last] += 1;
      out.row = gradeWorldRow(d, state.pick, next.misses[last] >= ESCAPE.hintAfter);
    }
  }
  return out;
}


// ---------------------------------------------------------------------------------------------
// Counterexample, statement forms (if... then, or, not)

export const emptyStatementCxState = (d: StatementCxData): CounterexampleState => ({
  kind: 'counterexample',
  picks: d.letters.map(() => null),
  show: null,
  formPick: null,
  right: counterexampleWeights(d.valid, !!d.findForm).map(() => false),
  misses: counterexampleWeights(d.valid, !!d.findForm).map(() => 0),
});

/** Saved state fitted to the step: picks that are not among the offered statements are dropped, and a part is right only if its answer is. */
export function normalizeStatementCx(d: StatementCxData, state?: unknown): CounterexampleState {
  const out = emptyStatementCxState(d);
  const s = state as Partial<CounterexampleState> | null | undefined;
  if (!s || s.kind !== 'counterexample') return out;
  const P = partsOf(d);
  d.letters.forEach((l, i) => {
    const p = s.picks?.[i];
    out.picks[i] = typeof p === 'string' && (d.choices[l] ?? []).some((c) => c.id === p) ? p : null;
  });
  const int = (v: unknown, max: number) => (typeof v === 'number' && Number.isInteger(v) && v >= 0 && v < max ? v : null);
  out.show = d.show ? int(s.show, d.show.options.length) : null;
  out.formPick = d.findForm ? int(s.formPick, d.findForm.options.length) : null;
  out.right.forEach((_, i) => {
    out.right[i] = !!s.right?.[i];
    const m = s.misses?.[i];
    out.misses[i] = Number.isInteger(m) && (m as number) >= 0 ? (m as number) : 0;
  });
  if (P.form >= 0) {
    if (out.right[P.form]) out.formPick = d.findForm!.correct;
    else if (out.right[P.cx]) out.right[P.cx] = false;
  }
  if (!d.valid) {
    if (out.right[P.cx] && !isStatementCounterexample(d, out.picks)) out.right[P.cx] = false;
    if (!out.right[P.cx]) out.right[P.show] = false;
    if (out.right[P.show]) out.show = d.show!.options.findIndex((o) => o.correct);
  }
  return out;
}

export const counterexampleFractionStatement = (d: StatementCxData, s: CounterexampleState) => fraction(counterexampleWeights(d.valid, !!d.findForm), s.right);

/** Check needs an answer to the part now open: the form, a statement for every letter, or what the counterexample shows. */
export function canCheckStatementCx(d: StatementCxData, s: CounterexampleState): boolean {
  const P = partsOf(d);
  if (P.form >= 0 && !s.right[P.form]) return s.formPick !== null;
  if (!s.right[P.cx]) return stmtComplete(d, s.picks);
  return !d.valid && !s.right[P.show] && s.show !== null;
}

export interface StatementCxCheck {
  state: CounterexampleState;
  form?: { right: boolean; message?: string };
  terms?: StatementCxFeedback;
  show?: { right: boolean; message?: string };
}

/** As `checkCounterexample`, for statement forms: the form (with `find_form`), then the statements, then what the counterexample shows. */
export function checkStatementCx(d: StatementCxData, state: CounterexampleState, declare = false): StatementCxCheck {
  const next = structuredClone(state);
  const out: StatementCxCheck = { state: next };
  const P = partsOf(d);
  if (P.form >= 0 && !next.right[P.form]) {
    const pick = state.formPick;
    if (pick === null) return { ...out, form: { right: false, message: 'Choose the form you think this argument has.' } };
    if (pick === d.findForm!.correct) next.right[P.form] = true;
    else {
      next.misses[P.form] += 1;
      const base = d.hints.form ?? wrongFormMessage(d, pick) ?? 'Look at the pattern, not the topic: which statements are joined by "if... then" or "or", which are only a letter, and which have "not"? Compare each letter with the words it stands for in the argument above.';
      out.form = { right: false, message: next.misses[P.form] >= ESCAPE.hintAfter && !d.hints.form ? `${base} ${formHint(d)}` : base };
    }
    return out;
  }
  if (!next.right[P.cx]) {
    if (declare) {
      const fb = gradeStatementDeclare(d);
      if (fb.right) next.right[P.cx] = true;
      else {
        next.misses[P.cx] += 1;
        out.terms = gradeStatementDeclare(d, next.misses[P.cx] >= ESCAPE.hintAfter);
        return out;
      }
      out.terms = fb;
      return out;
    }
    if (!stmtComplete(d, state.picks)) {
      out.terms = gradeStatementCx(d, state.picks);
      return out;
    }
    if (d.valid) {
      out.terms = gradeStatementCx(d, state.picks);
      return out;
    }
    if (gradeStatementCx(d, state.picks).right) next.right[P.cx] = true;
    else {
      next.misses[P.cx] += 1;
      out.terms = gradeStatementCx(d, state.picks, next.misses[P.cx] >= ESCAPE.hintAfter);
      return out;
    }
  }
  if (!d.valid && !next.right[P.show]) {
    const fb = gradeStatementShow(d, state.show);
    if (state.show === null) return state.right[P.cx] ? { ...out, show: fb } : out;
    if (fb.right) next.right[P.show] = true;
    else {
      next.misses[P.show] += 1;
      out.show = gradeStatementShow(d, state.show, next.misses[P.show] >= ESCAPE.hintAfter);
    }
  }
  return out;
}

// ---------------------------------------------------------------------------------------------
// Cases

export const emptyCasesState = (d: CasesStepData): CasesState => {
  const n = casesWeights(d.mode, d.columns, d.valid).length;
  return { kind: 'cases', cells: casesBlank(d), verdict: null, pick: null, right: new Array(n).fill(false), misses: new Array(n).fill(0) };
};

/** Saved state fitted to the step: a part that is right is shown right (its columns, verdict and case are the key), and none is right before the parts ahead of it. */
export function normalizeCases(d: CasesStepData, state?: unknown): CasesState {
  const out = emptyCasesState(d);
  const s = state as Partial<CasesState> | null | undefined;
  if (!s || s.kind !== 'cases') return out;
  const P = casesParts(d);
  const key = casesKeyCells(d);
  if (Array.isArray(s.cells) && s.cells.length === key.length) out.cells = s.cells.map((c) => (c === 1 ? 1 : 0));
  out.verdict = s.verdict === 'valid' || s.verdict === 'invalid' ? s.verdict : null;
  out.pick = typeof s.pick === 'number' && Number.isInteger(s.pick) && s.pick >= 0 && s.pick < d.rows.length ? s.pick : null;
  let ahead = true;
  out.right.forEach((_, i) => {
    out.right[i] = ahead && !!s.right?.[i];
    if (!out.right[i]) ahead = false;
    const m = s.misses?.[i];
    out.misses[i] = Number.isInteger(m) && (m as number) >= 0 ? (m as number) : 0;
  });
  for (let i = 0; i < P.premises; i++) {
    if (!out.right[i]) continue;
    const col = d.mode === 'fill' ? i : 0;
    d.rows.forEach((_, r) => (out.cells[r * d.columns + col] = key[r * d.columns + col]));
  }
  if (out.right[P.verdict]) out.verdict = d.valid ? 'valid' : 'invalid';
  if (P.cx >= 0 && out.right[P.cx] && !isCounterRow(d, out.pick)) out.pick = d.counterRows[0];
  return out;
}

export const isCasesEmpty = (s: CasesState | null | undefined) => !s || (s.cells.every((c) => c === 0) && s.verdict === null && s.pick === null && s.right.every((r) => !r) && s.misses.every((m) => m === 0));
export const casesPassed = (s: CasesState) => s.right.length > 0 && s.right.every(Boolean);
export const casesFraction = (d: CasesStepData, s: CasesState) => fraction(casesWeights(d.mode, d.columns, d.valid), s.right);

/** The part now open: the first one not yet right (null when the step is done). */
export const casesStage = (s: CasesState): number | null => {
  const k = s.right.findIndex((r) => !r);
  return k < 0 ? null : k;
};

/** Check needs something to judge in the part now open: a case marked in its column, a verdict, or a case picked. */
export function canCheckCases(d: CasesStepData, s: CasesState): boolean {
  const P = casesParts(d);
  const stage = casesStage(s);
  if (stage === null) return false;
  if (stage < P.premises) {
    const col = d.mode === 'fill' ? stage : 0;
    return d.rows.some((_, r) => !!s.cells[r * d.columns + col]);
  }
  if (stage === P.verdict) return s.verdict !== null;
  return s.pick !== null;
}

export interface CasesCheck {
  state: CasesState;
  /** What the check said about the part now open (null when it was right). */
  feedback?: CasesFeedback & { part: 'column' | 'verdict' | 'row' };
}

/** Checks the part now open, one at a time (the premises in order, then the verdict, then the counterexample). */
export function checkCases(d: CasesStepData, state: CasesState): CasesCheck {
  const next = structuredClone(state);
  const out: CasesCheck = { state: next };
  const stage = casesStage(next);
  if (stage === null) return out;
  const P = casesParts(d);
  const wrong = (part: 'column' | 'verdict' | 'row', make: (direct: boolean) => CasesFeedback) => {
    next.misses[stage] += 1;
    out.feedback = { ...make(next.misses[stage] >= ESCAPE.hintAfter), part };
  };
  if (stage < P.premises) {
    const col = d.mode === 'fill' ? stage : 0;
    if (gradeCasesColumn(d, state.cells, col).right) {
      next.right[stage] = true;
      d.rows.forEach((_, r) => (next.cells[r * d.columns + col] = casesKeyCells(d)[r * d.columns + col]));
    } else wrong('column', (direct) => gradeCasesColumn(d, state.cells, col, direct));
  } else if (stage === P.verdict) {
    if (state.verdict === null) out.feedback = { ...gradeCasesVerdict(d, null), part: 'verdict' };
    else if (gradeCasesVerdict(d, state.verdict).right) next.right[stage] = true;
    else wrong('verdict', (direct) => gradeCasesVerdict(d, state.verdict, direct));
  } else {
    if (state.pick === null) out.feedback = { ...gradeCasesRow(d, null), part: 'row' };
    else if (gradeCasesRow(d, state.pick).right) next.right[stage] = true;
    else wrong('row', (direct) => gradeCasesRow(d, state.pick, direct));
  }
  return out;
}
