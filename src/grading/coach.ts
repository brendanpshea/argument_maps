import { vocab } from '../model/vocab';
import { isBank, type ArgumentMap, type CoachCondition, type Lesson, type Part, type Step, type StepTask } from '../model/types';
import { canonical, matchNodes } from './grade';

/**
 * Coached steps: a script of small instructions, shown one at a time. Each is done when its
 * conditions hold on the student's map (or, for `checked`, when the step has been checked and is right).
 * The current instruction is always the first one not yet met, so a condition already true when its
 * turn comes is skipped, and undoing something falls back to the instruction that needs it.
 */

const sameSet = (a: string[], b: string[]) => a.length === b.length && a.every((x) => b.includes(x));
const uniq = <T,>(xs: T[]) => [...new Set(xs)];

/** Whether one condition holds. `passed`: the step has been checked and is fully right. */
export function conditionHolds(lesson: Lesson, cond: CoachCondition, map: ArgumentMap, passed: boolean, mapping = matchNodes(lesson, map).mapping): boolean {
  const canon = (id: string) => canonical(lesson, id);
  const nodeOf = (claimId: string) => map.nodes.find((n) => mapping[n.id] && canon(mapping[n.id]) === canon(claimId));
  switch (cond.kind) {
    case 'checked':
      return passed;
    case 'claim':
      return !!nodeOf(cond.claim);
    case 'conclusion':
      return !!map.conclusion && !!mapping[map.conclusion] && canon(mapping[map.conclusion]) === canon(cond.claim);
    case 'relation': {
      const from = uniq(cond.from.map(canon));
      return map.relations.some(
        (r) =>
          r.type === cond.type &&
          !!mapping[r.to] &&
          canon(mapping[r.to]) === canon(cond.to) &&
          r.from.every((f) => mapping[f]) &&
          sameSet(uniq(r.from.map((f) => canon(mapping[f]))), from),
      );
    }
  }
}

export interface CoachProgress {
  /** Per instruction: are all its conditions met now? */
  met: boolean[];
  /** Index of the instruction to show: the first not met, or `coach.length` when all are done. */
  current: number;
}

export function coachProgress(lesson: Lesson, step: Pick<Step, 'coach'>, map: ArgumentMap, passed: boolean): CoachProgress {
  const { mapping } = matchNodes(lesson, map);
  const met = step.coach.map((c) => c.until.every((u) => conditionHolds(lesson, u, map, passed, mapping)));
  const first = met.indexOf(false);
  return { met, current: first < 0 ? met.length : first };
}

/** Where the student is working: the drag-and-drop canvas or the outline. */
export type CoachView = 'canvas' | 'outline';

const truncate = (s: string, n = 40) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);

/** How a claim is named in "How:" lines: its number in marked mode, else its words. */
export function coachName(lesson: Lesson, part: Part, claimId: string): string {
  const c = lesson.claims[claimId];
  if (!c) return claimId;
  if (part.claimMode === 'marked' && !isBank(c.source)) return `(${c.number})`;
  return `“${truncate(c.passageText)}”`;
}

/** How to add a claim to the map (or pick it, in a conclusion step), in the words of the real controls. */
function addHow(lesson: Lesson, part: Part, task: StepTask, claimId: string): string {
  const c = lesson.claims[claimId];
  if (c && isBank(c.source)) return 'Press “Add” beside it in the Claim bank.';
  if (part.claimMode === 'highlight') {
    return `Select its words in the passage, then press “${task === 'conclusion' ? `This is the ${vocab(part.kind).conclusion}` : 'Add claim'}”.`;
  }
  return 'Tap or click it in the passage.';
}

/**
 * The automatic "How:" line for an instruction: which controls do what it asks, for the view the
 * student is in. It explains the first condition not yet met (or the first, if all are).
 */
export function coachHow(
  lesson: Lesson,
  part: Part,
  task: StepTask,
  conditions: CoachCondition[],
  map: ArgumentMap,
  passed: boolean,
  view: CoachView,
): string {
  const { mapping } = matchNodes(lesson, map);
  const cond = conditions.find((u) => !conditionHolds(lesson, u, map, passed, mapping)) ?? conditions[0];
  const V = vocab(part.kind);
  const name = (id: string) => coachName(lesson, part, id);
  const onMap = (id: string) => conditionHolds(lesson, { kind: 'claim', claim: id }, map, false, mapping);
  switch (cond.kind) {
    case 'checked':
      return task === 'conclusion' ? 'Press “Check”.' : 'Press “Check my map”, then read what it says.';
    case 'claim':
      return addHow(lesson, part, task, cond.claim);
    case 'conclusion': {
      if (task === 'conclusion') return addHow(lesson, part, task, cond.claim);
      const mark = view === 'outline' ? `choose “${V.Conclusion}” under ${name(cond.claim)} in the outline.` : `press the ★ on the box of ${name(cond.claim)}.`;
      return onMap(cond.claim) ? mark.charAt(0).toUpperCase() + mark.slice(1) : `First add it to the map (${addHow(lesson, part, task, cond.claim).replace(/\.$/, '')}), then ${mark}`;
    }
    case 'relation': {
      const missing = [...cond.from, cond.to].filter((id) => !onMap(id));
      if (missing.length) return `First put ${missing.map(name).join(' and ')} on the map. ${addHow(lesson, part, task, missing[0])}`;
      const word = cond.type === 'support' ? 'supports' : cond.type === 'explanation' ? 'explains' : 'objects to / rebuts';
      if (view === 'outline') {
        const ticks = cond.from.map(name).join(' and ');
        return `In the outline, under “Add a link”, select ${ticks}, choose “${word}”, choose ${name(cond.to)} as the target, then press “Add link”.`;
      }
      const setType = cond.type === 'explanation' ? '' : `Set “New links” (above the map) to ${cond.type === 'support' ? 'Support' : 'Objection'}. Then d`;
      const draw = `${setType || 'D'}rag from a dot on the edge of the box of ${name(cond.from[0])} to the box of ${name(cond.to)}`;
      if (cond.from.length === 1) return `${draw}.`;
      const rest = cond.from.slice(1).map(name).join(' and ');
      return `${draw}. Then add ${rest} to the same arrow: drag from ${cond.from.length > 2 ? 'each one' : 'it'} onto the arrow's label, or tap the label and choose “${V.linkWith}”.`;
    }
  }
}

/** What the current instruction is about, so the player can point at it: claims in the passage or bank, and boxes on the map. */
export function coachTargets(lesson: Lesson, conditions: CoachCondition[], map: ArgumentMap, passed: boolean): { claims: string[]; nodes: string[]; check: boolean } {
  const { mapping } = matchNodes(lesson, map);
  const canon = (id: string) => canonical(lesson, id);
  const unmet = conditions.filter((u) => !conditionHolds(lesson, u, map, passed, mapping));
  const claims: string[] = [];
  const nodes: string[] = [];
  let check = false;
  const point = (id: string) => {
    const node = map.nodes.find((n) => mapping[n.id] && canon(mapping[n.id]) === canon(id));
    if (node) nodes.push(node.id);
    else claims.push(id);
  };
  for (const u of unmet) {
    if (u.kind === 'checked') check = true;
    else if (u.kind === 'relation') [...u.from, u.to].forEach(point);
    else point(u.claim);
  }
  return { claims: uniq(claims), nodes: uniq(nodes), check };
}
