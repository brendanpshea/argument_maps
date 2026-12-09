import { mapFromAnswer } from '../model/layout';
import { vocab } from '../model/vocab';
import { partOf, type ArgumentMap, type Lesson } from '../model/types';
import { canonical, withKeyEvaluations, type GradeResult } from './grade';

/**
 * Generous grading's escape from a stuck mapping step (thresholds in storage/score.ts, ESCAPE):
 * a stronger hint, and at last the model map. The stronger hint says more than ordinary feedback
 * (how many claims and links a correct map has, which of the student's are right) but still names no
 * claim the student hasn't found. Showing the map is the one deliberate exception to "students never
 * see the answer", and the student has to ask for it.
 */

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

/** The stronger hint for a step: the author's `strongHint` if there is one, else one built from the answer and the last check. */
export function strongHint(lesson: Lesson, stepIndex: number, result: GradeResult | null): string {
  const step = lesson.steps[stepIndex];
  if (step.strongHint) return step.strongHint;
  const part = partOf(lesson, stepIndex);
  const V = vocab(part.kind);
  const explanation = part.kind === 'explanation';
  const items = result?.items ?? [];
  // The author's own note on a link the student drew, if the last check showed one: the most specific hint there is.
  const authored = items.find((i) => i.status !== 'correct' && step.mistakes.some((m) => m.message === i.message))?.message;
  switch (step.task) {
    case 'conclusion':
      return explanation
        ? 'Look for the claim nobody doubts: the fact or event the other claims are there to explain. It does not itself explain anything else in the passage.'
        : `Ask of each claim: is it offered as a reason for something else here? The ${V.conclusion} is the one claim that is not. The other claims are reasons for it, directly or through another claim.`;
    case 'structure': {
      const answer = step.answers[0];
      const canon = (id: string) => canonical(lesson, id);
      const required = answer.relations.filter((r) => !r.optional);
      const claims = new Set([answer.conclusion, ...required.flatMap((r) => [...r.from, ...(r.to.length === 1 ? r.to : [])])].map(canon));
      const kinds = (['support', 'objection', 'explanation'] as const)
        .map((t) => [t, required.filter((r) => r.type === t).length] as const)
        .filter(([, n]) => n > 0);
      const linkWords = explanation ? `${plural(required.length, 'link')}` : `${plural(required.length, 'link')} (${kinds.map(([t, n]) => `${n} ${t}`).join(', ')})`;
      const together = required.some((r) => r.from.length > 1 || r.grouping === 'either') ? ` A link from claims that only work together counts as one.` : '';
      const rightLinks = items.filter((i) => i.status === 'correct' && /^Correct link/.test(i.message)).length;
      const conclusionRight = items.some((i) => i.status === 'correct' && i.message.startsWith(`${V.Conclusion}:`));
      const parts = [
        `A correct map has ${plural(claims.size, 'claim')} and ${linkWords}.${together}`,
        result ? `On your last check, your ${V.conclusion} was ${conclusionRight ? 'right' : 'not right yet'}, and ${rightLinks} of ${plural(required.length, 'link')} ${rightLinks === 1 ? 'was' : 'were'} right.` : '',
        authored ?? '',
      ];
      return parts.filter(Boolean).join(' ');
    }
    case 'reword': {
      const right = items.filter((i) => i.status === 'correct').length;
      return `For each claim, choose the wording that says just what the passage says but makes sense on its own: no "it", "this" or "they" left unexplained, and nothing stronger, weaker or broader than the original.${items.length ? ` On your last check, ${right} of ${items.length} wordings were right.` : ''}`;
    }
    case 'evaluate': {
      const right = items.filter((i) => i.status === 'correct').length;
      const total = items.length;
      return `First the type. Deductive: the arguer presents the premises as guaranteeing the conclusion ("must", "so it follows"). Inductive: as making it likely ("probably", evidence from cases). Then the quality. Valid: if the premises were true, the conclusion could not be false. Strong: given everything on the map, the conclusion is likely.${total ? ` On your last check, ${right} of ${total} judgements were right.` : ''}`;
    }
    default:
      return '';
  }
}

/** The model map for a step (what author mode's "Show model answer" shows), as the student's map. */
export function revealMap(lesson: Lesson, stepIndex: number): ArgumentMap {
  const step = lesson.steps[stepIndex];
  const model = mapFromAnswer(lesson, step.answers[0]);
  if (step.task === 'conclusion') {
    const node = model.nodes.find((n) => n.id === model.conclusion)!;
    return { nodes: [{ ...node, position: { x: 0, y: 0 } }], relations: [], conclusion: node.id };
  }
  return step.task === 'evaluate' ? withKeyEvaluations(lesson, step, model) : model;
}
