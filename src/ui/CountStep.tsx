import { useMemo } from 'react';
import { renderGroupsSvg } from '../groups/draw';
import { feedbackText } from '../grading/activity';
import { countBlock, countQuestion, STRENGTH_QUESTION } from '../groups/countStep';
import { statementText } from '../groups/model';
import type { CountState, CountStepData } from '../model/types';

interface Props {
  stepIndex: number;
  data: CountStepData;
  state: CountState;
  /** What the last Check said for each part (null where there is nothing to say). */
  feedback: ({ right: boolean; messages: string[] } | null)[];
  showModel?: boolean;
  onPick: (part: number, value: number | null) => void;
}

const upper = (t: string) => t.replace(/^./, (c) => c.toUpperCase());

/**
 * A `task: count` step: the count picture (the new case is not in it: it is not a dot), the argument in words, and
 * the parts the author asked: the count, strong or weak, and which new fact would weaken it.
 */
export function CountStep({ stepIndex, data, state, feedback, showModel, onPick }: Props) {
  const svg = useMemo(() => renderGroupsSvg(countBlock(data), { animate: false }), [data]);
  const { names } = data;
  const x = names.x!;
  return (
    <div className="count-step">
      <section className="venn-argument" aria-label="The argument">
        <ol className="venn-premises">
          {data.premises.map((p, i) => (
            <li key={i}>
              <span className="venn-label">Premise {i + 1}.</span> {upper(statementText(p, names))}.
            </li>
          ))}
        </ol>
        <p className="venn-conclusion">
          <span className="venn-label">Conclusion.</span> {upper(statementText(data.conclusion, names))}.
        </p>
      </section>
      <figure className="count-picture">
        <div className="count-svg" dangerouslySetInnerHTML={{ __html: svg }} />
        <figcaption className="hint count-legend">
          {x} is the new case. It is not one of the dots, so it is not drawn in the picture and is not counted.
        </figcaption>
      </figure>
      {data.ask.map((a, i) => {
        const right = state.right[i];
        const fb = right ? null : feedback[i];
        const name = `count-${stepIndex}-${i}`;
        const wrongNote = fb && !fb.right && (
          <div className="quiz-feedback" aria-live="polite">
            <p className="quiz-wrong">
              <span aria-hidden="true">✗ </span>
              {feedbackText(fb.messages.join(' ')).lead && <strong>Not quite. </strong>}
              {feedbackText(fb.messages.join(' ')).text}
            </p>
          </div>
        );
        const rightNote = right && (
          <div className="quiz-feedback" aria-live="polite">
            <p className="quiz-right">
              <span aria-hidden="true">✓ </span>Correct.
            </p>
          </div>
        );
        const cls = `quiz-question${right ? ' is-right' : fb && !fb.right ? ' is-wrong' : ''}`;
        if (a === 'count') {
          const id = `${name}-n`;
          return (
            <fieldset key={a} className={cls} disabled={!!showModel || right}>
              <legend>
                <label htmlFor={id}>{countQuestion(data)}</label>
              </legend>
              <input
                id={id}
                className="count-input"
                type="number"
                inputMode="numeric"
                min={0}
                value={state.picks[i] ?? ''}
                onChange={(e) => onPick(i, e.target.value === '' ? null : Math.max(0, Math.floor(Number(e.target.value))))}
              />
              {showModel && <span className="quiz-key"> ✓ {data.count}</span>}
              {rightNote}
              {wrongNote}
            </fieldset>
          );
        }
        const options = a === 'strength' ? ['Strong', 'Weak'] : data.weaken!.options.map((o) => o.text);
        const key = a === 'strength' ? (data.strength === 'strong' ? 0 : 1) : data.weaken!.options.findIndex((o) => o.correct);
        return (
          <fieldset key={a} className={cls} disabled={!!showModel || right}>
            <legend>{a === 'strength' ? STRENGTH_QUESTION : data.weaken!.prompt}</legend>
            <div className="quiz-options">
              {options.map((t, k) => (
                <label key={k} className="quiz-option">
                  <input type="radio" name={name} checked={state.picks[i] === k} onChange={() => onPick(i, k)} />
                  <span>{t}</span>
                  {showModel && key === k && <span className="quiz-key"> ✓ correct</span>}
                </label>
              ))}
            </div>
            {rightNote}
            {wrongNote}
          </fieldset>
        );
      })}
    </div>
  );
}
