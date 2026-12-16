import type { Grading } from '../model/types';
import { ESCAPE, GENEROUS_QUIZ, MISS_FACTOR } from '../storage/score';

const pct = (x: number) => `${Math.round(x * 100)}%`;

/** "How this is graded": the score rules in a few lines, so students know they can experiment. */
export function GradingNote({ grading, open }: { grading: Grading; open?: boolean }) {
  return (
    <details className="grading-note" open={open}>
      <summary>How this is graded</summary>
      {grading === 'generous' ? (
        <ul>
          <li>Try things out: checking a map never costs you anything. A map step earns full credit once it is right, however many times you check.</li>
          <li>
            Quiz questions: your first wrong answer to a question is free. After that each wrong answer costs {pct(GENEROUS_QUIZ.missCost)} of that question, and a
            question always earns at least {pct(GENEROUS_QUIZ.floor)} once you get it right.
          </li>
          <li>Drawing and counting steps work like quiz questions: each part (the picture, the answer to valid or invalid, the count) counts its own wrong answers, and the picture counts double.</li>
          <li>
            Stuck on a map step? After {ESCAPE.hintAfter} checks you can ask for a stronger hint. After {ESCAPE.revealAfter} you can have the map shown and move on; that
            step then earns {pct(ESCAPE.revealCredit)}.
          </li>
          <li>Every step is worth the same. Steps you finish count even if you stop part way.</li>
        </ul>
      ) : (
        <ul>
          <li>A map step earns full credit once it is right, however many times you check.</li>
          <li>
            Picking the main conclusion, judging links and quiz questions: each wrong check takes away {pct(1 - MISS_FACTOR)} of what that step (or question) can
            still earn, until you get it right.
          </li>
          <li>Drawing and counting steps work like quiz questions: each part counts its own wrong answers.</li>
          <li>Every step is worth the same. Steps you finish count even if you stop part way.</li>
        </ul>
      )}
    </details>
  );
}
