import {
  acceptable,
  groupsInStatement,
  inGroup,
  isInductive,
  isProbably,
  likelihood,
  mentionsX,
  parseRegion,
  parseStatement,
  regionsFor,
  truth,
  type GroupId,
  type Picture,
  type Region,
  type Statement,
} from './model';
import { MAX_DOTS, type GroupsBlock } from './block';
import { parseGroupNames } from './vennStep';
import type { CountAsk, CountStepData, Question } from '../model/types';

/**
 * The `task: count` activity step: a fixed count picture and a "probably" argument. The count is computed
 * (`likelihood`); whether the argument is strong or weak is the author's call (computing strength is not
 * attempted); a `weaken` question is an ordinary single-choice quiz question. Pure; no UI.
 */

export interface CountInput {
  groups: Record<string, string>;
  individual?: string;
  dots: Record<string, number>;
  premises: string[];
  conclusion: string;
  ask: CountAsk[];
  strength?: 'strong' | 'weak';
  /** The compiled `weaken` question, when asked. */
  weaken?: Question;
  hints?: Record<string, string>;
}

export const dotsWord = (n: number) => (n === 1 ? '1 dot' : n === 0 ? 'no dots' : `${n} dots`);

export function buildCountStep(input: CountInput): { data?: CountStepData; error?: string } {
  const g = parseGroupNames(input.groups);
  if (g.error) return { error: g.error };
  const { groups, names } = g;
  if (groups.length < 2 || groups.length > 3) return { error: `a count step has two or three groups, not ${groups.length}` };
  if (!input.individual?.trim()) return { error: 'a count step needs an `individual` (the new case)' };
  names.x = input.individual.trim();

  const statement = (text: string, where: string): Statement | string => {
    const s = parseStatement(text);
    if (!s) return `${where}: cannot read "${text}" (use "All A are B", "No A are B", "Some A are B", "Most A are B", "x is an A", "x is probably a B")`;
    for (const id of groupsInStatement(s)) if (!groups.includes(id)) return `${where}: "${text}" uses group ${id}, which the step does not define`;
    return s;
  };
  const premises: Statement[] = [];
  for (const [i, text] of input.premises.entries()) {
    const s = statement(text, `premise ${i + 1}`);
    if (typeof s === 'string') return { error: s };
    if (isProbably(s)) return { error: `premise ${i + 1}: "${text}" is a "probably" claim; only the conclusion is` };
    premises.push(s);
  }
  const conclusion = statement(input.conclusion, 'conclusion');
  if (typeof conclusion === 'string') return { error: conclusion };
  if (!isProbably(conclusion)) return { error: 'the conclusion of a count step is a "probably" claim, like "x is probably a B"' };
  if (!isInductive({ premises, conclusion })) return { error: 'internal: not inductive' };
  for (const id of groups) if (![...premises, conclusion].some((s) => groupsInStatement(s).includes(id))) return { error: `group ${id} is defined but no statement uses it` };

  const dots: Record<Region, number> = {};
  const all = regionsFor(groups);
  for (const [raw, n] of Object.entries(input.dots)) {
    const r = parseRegion(raw, groups);
    if (!r || !all.includes(r)) return { error: `dots: "${raw}" is not a region of this picture (use ${all.join(', ')})` };
    if (r in dots) return { error: `dots: region ${r} is listed twice` };
    if (!Number.isInteger(n) || n < 0) return { error: `dots: ${raw} must be a whole number of dots` };
    if (n) dots[r] = n;
  }
  const total = Object.values(dots).reduce((a, b) => a + b, 0);
  if (total > MAX_DOTS) return { error: `more than ${MAX_DOTS} dots` };
  const picture: Picture = { groups, dots };
  if (!acceptable(picture)) return { error: 'put at least one dot in each group' };
  const wrong = premises.findIndex((s) => !mentionsX(s) && !truth(s, picture));
  if (wrong >= 0) return { error: `premise ${wrong + 1} ("${input.premises[wrong]}") is not true of the dots as given` };

  const found = likelihood(conclusion, premises, picture);
  if (!found) return { error: 'the count cannot be worked out: a premise must place the individual in a group ("x is an A") other than the conclusion\'s, and that group needs dots' };
  const placement = premises.find((s) => s.kind === 'isA' && !s.probably && s.g !== (conclusion as { g: GroupId }).g) as { g: GroupId };

  const ask = input.ask;
  if (!ask.length) return { error: '`ask` lists nothing; use count, strength and/or weaken' };
  if (new Set(ask).size !== ask.length) return { error: '`ask` lists the same thing twice' };
  if (ask.includes('strength') && !input.strength) return { error: '`ask` includes strength, so give the key: `strength: strong` or `strength: weak`' };
  if (!ask.includes('strength') && input.strength) return { error: '`strength` is given, but `ask` does not include strength' };
  if (ask.includes('weaken') && !input.weaken) return { error: '`ask` includes weaken, so give a `weaken:` question with options' };
  if (!ask.includes('weaken') && input.weaken) return { error: '`weaken` is given, but `ask` does not include weaken' };

  const hints: Record<string, string> = {};
  for (const [k, v] of Object.entries(input.hints ?? {})) {
    if (!(['count', 'strength', 'weaken'] as string[]).includes(k)) return { error: `hints: "${k}" is not count, strength or weaken` };
    if (!ask.includes(k as CountAsk)) return { error: `hints: "${k}" is not asked in this step` };
    hints[k] = v.trim();
  }
  return {
    data: { groups, names, dots, premises, conclusion, ask, count: found.count, of: found.of, placedIn: placement.g, target: (conclusion as { g: GroupId }).g, strength: input.strength, weaken: input.weaken, hints },
  };
}

/** The block the groups drawing takes, without the individual (it is the new case, not a dot). */
export function countBlock(d: CountStepData): GroupsBlock {
  return {
    groups: d.groups,
    names: { plural: d.names.plural, singular: d.names.singular },
    hasX: false,
    dots: Object.entries(d.dots).map(([region, count]) => ({ region, count, step: 1 })),
    xThen: [],
    say: [],
  };
}

const gname = (d: CountStepData, g: GroupId) => d.names.plural[g] ?? g;
const negated = (d: CountStepData) => d.conclusion.kind === 'isNotA';

/** "Of the 20 dots in the gale mornings circle, how many are also in the mornings the ferry stays in port circle?" */
export function countQuestion(d: CountStepData): string {
  return `Of the ${d.of} dots in the ${gname(d, d.placedIn)} circle, how many ${negated(d) ? 'are NOT in' : 'are also in'} the ${gname(d, d.target)} circle? ${d.names.x} is the new case, not one of the dots, so it is not counted.`;
}

export const STRENGTH_QUESTION = 'Is this argument strong or weak?';

/** Dots in each of the "in the placed group" and "in the target group" counts, for tailoring the feedback. */
function tallies(d: CountStepData) {
  let inTarget = 0;
  let total = 0;
  for (const r in d.dots) {
    total += d.dots[r];
    if (inGroup(r, d.target)) inTarget += d.dots[r];
  }
  return { inTarget, total };
}

export interface CountFeedback {
  right: boolean;
  message?: string;
}

/** The count: wrong answers say which circle to count in, and that the new case is not counted. */
export function gradeCount(d: CountStepData, value: number | null, direct = false): CountFeedback {
  if (value === null || !Number.isFinite(value)) return { right: false, message: 'Type a number.' };
  if (value === d.count) return { right: true };
  const { inTarget, total } = tallies(d);
  const here = `the ${gname(d, d.placedIn)} circle`;
  const there = `the ${gname(d, d.target)} circle`;
  const fixed = d.hints.count;
  let message: string;
  if (value === d.of) message = `That is every dot in ${here}. We want only the ones that ${negated(d) ? 'are NOT in' : 'are also in'} ${there}.`;
  else if (value === total && total !== d.of) message = `That counts every dot in the picture. Count only the dots inside ${here}.`;
  else if (value === inTarget && inTarget !== d.of) message = `That counts all the dots in ${there}, including some outside ${here}. Count only the dots inside ${here}.`;
  else if (value === d.of - d.count) message = `That is the other group of dots: the ones that ${negated(d) ? 'ARE' : 'are NOT'} in ${there}. Count the other ones.`;
  else message = `Count inside ${here} only (${d.names.x} is in ${gname(d, d.placedIn)}, so these are the cases that matter), and then count how many of those dots ${negated(d) ? 'are NOT in' : 'are also in'} ${there}. ${d.names.x} is not one of the dots, so it is not counted.`;
  if (direct && !fixed) message += ` Hint: the dots ${negated(d) ? `inside ${here} but outside ${there}` : `where the two circles overlap`} are the ones to count.`;
  return { right: false, message: fixed ?? message };
}

/**
 * Strong or weak: the automatic hint asks whether the new case could easily be one of the other dots. It states the count, so it is given only
 * once the count is right (`countKnown`; a step that does not ask for the count always has it): until then the hint does not give the number away.
 */
export function gradeStrength(d: CountStepData, pick: 0 | 1 | null, countKnown = true): CountFeedback {
  if (pick === null) return { right: false, message: 'Choose strong or weak.' };
  const answer = pick === 0 ? 'strong' : 'weak';
  if (answer === d.strength) return { right: true };
  if (d.hints.strength) return { right: false, message: d.hints.strength };
  if (!countKnown) return { right: false, message: 'Get the count right first; then ask yourself whether it would be surprising if the new case were one of the dots that does not fit.' };
  const others = d.of - d.count;
  const x = d.names.x;
  const claim = negated(d) ? `are not ${gname(d, d.target)}` : `are ${gname(d, d.target)}`;
  return {
    right: false,
    message:
      d.strength === 'strong'
        ? `${d.count} of ${d.of} is most of them: would it be surprising if ${x} were one of the other ${others}?`
        : `Only ${d.count} of the ${d.of} dots in the circle ${x} is in ${claim}. Would it be surprising if ${x} were one of the other ${others}?`,
  };
}
