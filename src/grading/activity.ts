import { gradeCount, gradeStrength, type CountFeedback } from '../groups/countStep';
import { regionsFor } from '../groups/model';
import { gradeVennDiagram, gradeVennVerdict, parsePlace, placeId, type VennDiagramFeedback, type VennVerdictFeedback } from '../groups/vennStep';
import type { CountState, CountStepData, VennState, VennStepData } from '../model/types';
import { ESCAPE, vennWeights } from '../storage/score';
import { gradeQuestion, type Verdict } from './quiz';

/*
 * Grading and state for `task: venn` and `task: count`, built like a quiz: each part (the diagram, the
 * verdict; the count, strong or weak, the weaken question) locks once it is right and counts its own wrong
 * checks. The step passes when every part is right. After ESCAPE.hintAfter wrong checks of a part, its
 * feedback gets more direct (a piece of the diagram is shown; the count says which dots to count).
 */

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
      const f = gradeStrength(d, pick === null ? null : (pick as 0 | 1));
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
