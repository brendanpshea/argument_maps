import { useMemo } from 'react';
import { feedbackText, type StatementCxCheck } from '../grading/activity';
import { partsOf } from '../groups/counterexampleStep';
import type { CounterexampleState, StatementCxData } from '../model/types';
import { filledSentences, keyText, statementPieces } from '../statements/counterexampleStep';
import { lowerFirst, type Letter } from '../statements/model';
import { Chip, ChipLine } from './FormChips';

interface Props {
  stepIndex: number;
  data: StatementCxData;
  state: CounterexampleState;
  /** What the last Check said (cleared when the student changes an answer). */
  check: StatementCxCheck | null;
  /** Author mode's model answer: the picture is not editable. */
  showModel?: boolean;
  onChange: (next: CounterexampleState) => void;
  /** The button "No content will work: this form is valid". */
  onDeclare: () => void;
}

const MODEL_NOTE = ' ✓ in the model answer';

/**
 * A `task: counterexample` step about statements (if... then, or, not): the argument in words, its form (letters in chips), a short
 * list of statements for each letter, the sentences filling in as the student chooses, and (once the counterexample is found) what
 * it shows. With `find_form`, the form is picked first, from a few options. The statements are real-world claims; the student
 * decides which make every premise plainly true and the conclusion plainly false.
 */
export function StatementCounterexampleStep({ stepIndex, data, state, check, showModel, onChange, onDeclare }: Props) {
  const P = partsOf(data);
  const formRight = P.form < 0 || state.right[P.form];
  const cxRight = state.right[P.cx];
  const showRight = P.show >= 0 && state.right[P.show];
  const sentences = useMemo(() => filledSentences(data, state.picks), [data, state.picks]);
  const hintFocus = check?.terms?.focus;

  const pick = (letter: Letter, id: string) => {
    if (cxRight || showModel) return;
    onChange({ ...state, picks: state.picks.map((p, i) => (data.letters[i] === letter ? id : p)) });
  };

  const feedback = (fb: { right: boolean; message?: string } | undefined, extra?: string) =>
    fb && !fb.right && fb.message ? (
      <div className="quiz-feedback" aria-live="polite">
        <p className="quiz-wrong">
          <span aria-hidden="true">✗ </span>
          {feedbackText(fb.message).lead ? <strong>Not quite. </strong> : null}
          {feedbackText(fb.message).text}
        </p>
        {extra && (
          <p className="venn-hint">
            <span aria-hidden="true">☞ </span>
            {extra}
          </p>
        )}
      </div>
    ) : null;

  const formLine = (s: (typeof data.formPremises)[number], withWords: boolean) => <ChipLine pieces={statementPieces(s, withWords ? data.key : null)} compact={!withWords} />;
  const soLine = (text: string) => `So ${lowerFirst(text)}.`;

  return (
    <div className="cx-step">
      <section className="venn-argument cx-original" aria-label="The argument in words">
        <p className="cx-speaker">{data.speaker ? `${data.speaker} says:` : 'The argument:'}</p>
        <ol className="venn-premises">
          {data.premises.map((p, i) => (
            <li key={i}>
              <span className="venn-label">Premise {i + 1}.</span> {p}
            </li>
          ))}
        </ol>
        <p className="venn-conclusion">
          <span className="venn-label">Conclusion.</span> {data.conclusion}
        </p>
      </section>

      {data.findForm && (
        <section className="form-lines form-words" aria-label="The argument with its logical words kept, and each statement marked with its letter">
          <ol className="form-premises">
            {data.formPremises.map((s, i) => (
              <li key={i}>
                <span className="venn-label">Premise {i + 1}.</span> {formLine(s, true)}.
              </li>
            ))}
          </ol>
          <p className="form-conclusion">
            <span className="venn-label">So</span> {formLine(data.formConclusion, true)}.
          </p>
        </section>
      )}

      {data.findForm && !formRight && (
        <fieldset className={`quiz-question${check?.form && !check.form.right ? ' is-wrong' : ''}`} disabled={!!showModel}>
          <legend>Which form does this argument have? Keep the logical words (if, then, or, not, so); put a letter in place of each whole statement. A letter stands for the same statement every time.</legend>
          <div className="quiz-options">
            {data.findForm.options.map((o, k) => (
              <label key={k} className="quiz-option">
                <input type="radio" name={`cx-form-${stepIndex}`} checked={state.formPick === k} onChange={() => onChange({ ...state, formPick: k })} />
                <span className="form-option">
                  {o.premises.map((p, i) => (
                    <span key={i} className="form-option-line">{p}.</span>
                  ))}
                  <span className="form-option-line">{soLine(o.conclusion)}</span>
                </span>
                {showModel && data.findForm!.correct === k && <span className="quiz-key">{MODEL_NOTE}</span>}
              </label>
            ))}
          </div>
          {feedback(check?.form)}
        </fieldset>
      )}

      {formRight && (
        <>
          {data.findForm && (
            <p className="quiz-right">
              <span aria-hidden="true">✓ </span>That is the form.
            </p>
          )}
          <section className="form-lines" aria-label="The form">
            <ol className="form-premises">
              {data.formPremises.map((s, i) => (
                <li key={i}>
                  <span className="venn-label">Premise {i + 1}.</span> {formLine(s, false)}.
                </li>
              ))}
            </ol>
            <p className="form-conclusion">
              <span className="venn-label">So</span> {formLine(data.formConclusion, false)}.
            </p>
          </section>
          <ul className="cx-key" aria-label="What the letters stand for in the original argument">
            {data.letters.map((l) => (
              <li key={l}>
                <Chip letter={l} /> stands for {'\u201c'}{keyText(data, l)}{'\u201d'} in the original
              </li>
            ))}
          </ul>

          <p className="hint cx-tip">
            {cxRight
              ? 'Your counterexample:'
              : 'Now choose one statement for each letter, to make a new argument with this same form. A counterexample has every premise plainly true and the conclusion plainly false, in the real world.'}
          </p>
          <div className="cx-letters">
            {data.letters.map((l) => (
              <fieldset key={l} className="quiz-question cx-letter" disabled={cxRight || !!showModel}>
                <legend>
                  <Chip letter={l} /> stands for:
                </legend>
                <div className="quiz-options">
                  {(data.choices[l] ?? []).map((c) => {
                    const hinted = hintFocus && hintFocus.letter === l && hintFocus.id === c.id;
                    return (
                      <label key={c.id} className={`quiz-option${hinted ? ' is-hinted' : ''}`}>
                        <input type="radio" name={`cx-${stepIndex}-${l}`} checked={state.picks[data.letters.indexOf(l)] === c.id} onChange={() => pick(l, c.id)} />
                        <span>{c.text}</span>
                        {hinted && <span className="cx-hint-tag"> (hint: try this one)</span>}
                        {showModel && data.hint?.[l] === c.id && <span className="quiz-key">{MODEL_NOTE}</span>}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            ))}
          </div>

          <section className="venn-argument cx-filled" aria-label="Your argument, filled in" aria-live="polite">
            <p className="cx-speaker">Your argument, so far:</p>
            <ol className="venn-premises">
              {sentences.premises.map((p, i) => (
                <li key={i}>
                  <span className="venn-label">Premise {i + 1}.</span> {p}.
                </li>
              ))}
            </ol>
            <p className="venn-conclusion">
              <span className="venn-label">So</span> {lowerFirst(sentences.conclusion)}.
            </p>
          </section>

          {cxRight && !data.valid && (
            <p className="quiz-right">
              <span aria-hidden="true">✓ </span>That is a counterexample: every premise is true and the conclusion is false.
            </p>
          )}
          {cxRight && data.valid && (
            <p className="quiz-right">
              <span aria-hidden="true">✓ </span>Right: no content can make a counterexample, so this form is valid.
            </p>
          )}
          {feedback(check?.terms, check?.terms?.hint)}

          {!cxRight && !showModel && (
            <div className="cx-declare">
              <button onClick={onDeclare}>No content will work: this form is valid</button>
              <span className="hint"> Press this only if you are sure no choice of statements can make true premises and a false conclusion.</span>
            </div>
          )}
          {showModel && data.valid && <p className="quiz-key"> ✓ In the model answer: no content will work, the form is valid.</p>}

          {cxRight && !data.valid && data.show && (
            <fieldset className={`quiz-question${showRight ? ' is-right' : check?.show && !check.show.right ? ' is-wrong' : ''}`} disabled={showRight || !!showModel}>
              <legend>{data.show.prompt}</legend>
              <div className="quiz-options">
                {data.show.options.map((o, k) => (
                  <label key={k} className="quiz-option">
                    <input type="radio" name={`cx-show-${stepIndex}`} checked={state.show === k} onChange={() => onChange({ ...state, show: k })} />
                    <span>{o.text}</span>
                    {showModel && o.correct && <span className="quiz-key">{MODEL_NOTE}</span>}
                  </label>
                ))}
              </div>
              {showRight ? (
                <div className="quiz-feedback">
                  <p className="quiz-right">
                    <span aria-hidden="true">✓ </span>Correct.
                  </p>
                </div>
              ) : (
                feedback(check?.show)
              )}
            </fieldset>
          )}
        </>
      )}
    </div>
  );
}
