import { useMemo } from 'react';
import { feedbackText } from '../grading/activity';
import { renderWorldFigure } from '../groups/world';
import { rowLabel, verdictLine } from '../groups/worldStep';
import { openCases } from '../groups/worldStep';
import type { WorldState, WorldStepData } from '../model/types';

interface Props {
  stepIndex: number;
  data: WorldStepData;
  state: WorldState;
  /** What the last Check said about the question (null where there is nothing to say). */
  feedback: { right: boolean; message?: string } | null;
  showModel?: boolean;
  onPick: (pick: number) => void;
}

/**
 * A `task: world` step in read mode: the finished table (each premise has crossed out the cases it rules out; the conclusion is
 * given for the cases left), and the question: which case left open is a counterexample, if any?
 */
export function WorldStep({ stepIndex, data, state, feedback, showModel, onPick }: Props) {
  const html = useMemo(() => renderWorldFigure({ ...data.block, verdict: false }), [data]);
  const right = state.right[state.right.length - 1];
  const open = openCases(data);
  const none = data.rows.length;
  const key = data.counterRows.length ? data.counterRows[0] : none;
  return (
    <div className="world-step">
      <div className="world-wrap" dangerouslySetInnerHTML={{ __html: html }} />
      <p className="hint world-tip">
        A case is one way a thing could be. A struck-through case is ruled out by a premise. A <strong>counterexample</strong> is a case the premises leave open where the conclusion is false.
      </p>
      <fieldset className={`quiz-question${right ? ' is-right' : feedback && !feedback.right ? ' is-wrong' : ''}`} disabled={!!showModel || right}>
        <legend>Is the conclusion false in any case the premises leave open?</legend>
        <div className="quiz-options">
          {open.map((i) => (
            <label key={i} className="quiz-option">
              <input type="radio" name={`world-${stepIndex}`} checked={state.pick === i} onChange={() => onPick(i)} />
              <span>Yes: {rowLabel(data, i)}</span>
              {showModel && key === i && <span className="quiz-key"> ✓ in the model answer</span>}
            </label>
          ))}
          <label className="quiz-option">
            <input type="radio" name={`world-${stepIndex}`} checked={state.pick === none} onChange={() => onPick(none)} />
            <span>No: the conclusion is true in all of them</span>
            {showModel && key === none && <span className="quiz-key"> ✓ in the model answer</span>}
          </label>
        </div>
        <div className="quiz-feedback" aria-live="polite">
          {right && (
            <p className="quiz-right">
              <span aria-hidden="true">✓ </span>Correct. {verdictLine(data)}
            </p>
          )}
          {!right && feedback && !feedback.right && feedback.message && (
            <p className="quiz-wrong">
              <span aria-hidden="true">✗ </span>
              {feedbackText(feedback.message).lead && <strong>Not quite. </strong>}
              {feedbackText(feedback.message).text}
            </p>
          )}
        </div>
      </fieldset>
    </div>
  );
}
