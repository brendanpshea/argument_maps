import { feedbackText } from '../grading/activity';
import { casesParts, rowWords, verdictLine } from '../statements/casesStep';
import { statementPieces } from '../statements/counterexampleStep';
import type { CasesState, CasesStepData } from '../model/types';
import { formatStatement } from '../statements/model';
import { Chip, ChipLine } from './FormChips';

interface Props {
  stepIndex: number;
  data: CasesStepData;
  state: CasesState;
  /** What the last Check said (null where there is nothing to say). */
  feedback: { right: boolean; message?: string } | null;
  showModel?: boolean;
  onChange: (next: CasesState) => void;
}

const MODEL_NOTE = ' ✓ in the model answer';

/**
 * A `task: cases` step: the argument in its form, and its table of cases as a list of large buttons, one row for each case, named in
 * words. In `fill` mode the student takes the premises in turn and taps the cases each one rules out, then says whether the conclusion
 * is true in every case left (valid or invalid), and taps a counterexample. In `read` mode the finished table is shown and the same
 * questions are asked. Every row says in words what state it is in; nothing depends on colour.
 */
export function CasesStep({ stepIndex, data, state, feedback, showModel, onChange }: Props) {
  const P = casesParts(data);
  const done = state.right.every(Boolean);
  const stage = state.right.findIndex((r) => !r);
  const fill = data.mode === 'fill';
  const col = stage >= 0 && stage < P.premises ? (fill ? stage : 0) : -1;
  const onVerdict = stage === P.verdict;
  const onPick = P.cx >= 0 && stage === P.cx;
  const verdictShown = stage >= P.verdict || done;
  const modelRows = fill && col >= 0 ? data.rows.flatMap((r, i) => (r.premises[col] ? [] : [i])) : [];
  const cell = (r: number, c: number) => !!state.cells[r * data.columns + c];

  const toggle = (r: number) => {
    if (showModel || done || col < 0 || !fill) return;
    onChange({ ...state, cells: state.cells.map((v, i) => (i === r * data.columns + col ? (v ? 0 : 1) : v)) });
  };
  const choose = (r: number) => {
    if (showModel || done || !onPick) return;
    onChange({ ...state, pick: r });
  };
  const toggleRead = (r: number) => {
    if (showModel || col < 0) return;
    onChange({ ...state, cells: state.cells.map((v, i) => (i === r * data.columns ? (v ? 0 : 1) : v)) });
  };

  const wrong = feedback && !feedback.right && feedback.message ? feedback : null;
  const fb = wrong ? (
    <div className="quiz-feedback" aria-live="polite">
      <p className="quiz-wrong">
        <span aria-hidden="true">✗ </span>
        {feedbackText(wrong.message).lead && <strong>Not quite. </strong>}
        {feedbackText(wrong.message).text}
      </p>
    </div>
  ) : (
    <div className="quiz-feedback" aria-live="polite" />
  );

  /** The words saying what each premise does to a case, in order, as the table's columns do. */
  const statuses = (r: number): { text: string; strong?: boolean }[] => {
    const out: { text: string; strong?: boolean }[] = [];
    data.premises.forEach((_, c) => {
      const label = data.columns === 1 ? 'Premise' : `Premise ${c + 1}`;
      if (!fill || state.right[c]) out.push({ text: `${label}: ${data.rows[r].premises[c] ? 'fits' : 'ruled out'}`, strong: !data.rows[r].premises[c] });
      else if (c === col) out.push({ text: `${label}: ${cell(r, c) ? 'ruled out by you' : 'not ruled out'}`, strong: cell(r, c) });
    });
    if (!fill || verdictShown) out.push({ text: `Still possible: ${data.rows[r].kind === 'out' ? 'no' : 'yes'}` });
    if ((!fill && data.rows[r].kind !== 'out') || (done && data.rows[r].kind !== 'out')) out.push({ text: `Conclusion: ${data.rows[r].conclusion ? 'true' : done ? 'false: a counterexample' : 'false'}`, strong: !data.rows[r].conclusion });
    return out;
  };
  /** A case is struck through once a premise (checked, or tapped now) rules it out. */
  const struck = (r: number) => data.premises.some((_, c) => (!fill ? !data.rows[r].premises[c] : state.right[c] ? !data.rows[r].premises[c] : c === col && cell(r, c)));

  const interactive = fill ? col >= 0 || onPick : onPick;
  const pressed = (r: number) => (onPick ? state.pick === r : col >= 0 ? cell(r, col) : false);

  return (
    <div className="cases-step">
      <section className="venn-argument cases-argument" aria-label="The argument, in its form">
        <p className="cx-speaker">The argument, with a letter for each statement:</p>
        <ol className="venn-premises">
          {data.premises.map((s, i) => (
            <li key={i}>
              <span className="venn-label">Premise {i + 1}.</span> <ChipLine pieces={statementPieces(s, null)} compact />
              {data.block.premises[i].text && <span className="cases-words"> {'\u201c'}{data.block.premises[i].text}{'\u201d'}</span>}
            </li>
          ))}
        </ol>
        <p className="venn-conclusion">
          <span className="venn-label">So</span> <ChipLine pieces={statementPieces(data.conclusion, null)} compact />
          {data.block.conclusion?.text && <span className="cases-words"> {'\u201c'}{data.block.conclusion.text}{'\u201d'}</span>}
        </p>
      </section>
      <ul className="cx-key" aria-label="What the letters stand for">
        {data.letters.map((l) => (
          <li key={l}>
            <Chip letter={l} /> {data.block.key[l]!.text}
          </li>
        ))}
      </ul>
      <p className="hint cases-tip">
        A <strong>case</strong> is one way things could be: it says which of the statements are true and which are false. A premise <strong>rules out</strong> a case when the premise would be false in that case. A <strong>counterexample</strong> is a case the premises leave open where the conclusion is false.
      </p>

      {col >= 0 && fill && !showModel && (
        <p className="cases-prompt" aria-live="polite">
          <strong>{data.columns === 1 ? 'The premise' : `Premise ${col + 1}`}: {formatStatement(data.premises[col])}.</strong> Tap each case where this premise would be false, then press Check. Tap a case again to take it back.{col > 0 && ' Cases an earlier premise already struck out can be left alone (tapping them or not makes no difference).'}
        </p>
      )}
      {col >= 0 && !fill && (
        <fieldset className={`quiz-question${wrong ? ' is-wrong' : ''}`} disabled={!!showModel}>
          <legend>
            Which cases does {data.columns === 1 ? 'the premise' : 'premise 1'} ({formatStatement(data.premises[0])}) rule out? Choose all that apply.
          </legend>
          <div className="quiz-options">
            {data.rows.map((_, r) => (
              <label key={r} className="quiz-option">
                <input type="checkbox" checked={cell(r, 0)} onChange={() => toggleRead(r)} />
                <span>Case {r + 1}: {rowWords(data, r)}</span>
                {showModel && !data.rows[r].premises[0] && <span className="quiz-key">{MODEL_NOTE}</span>}
              </label>
            ))}
          </div>
          {fb}
        </fieldset>
      )}
      {onPick && !showModel && (
        <p className="cases-prompt" aria-live="polite">
          <strong>Which case is a counterexample?</strong> Tap a case the premises leave open where the conclusion is false, then press Check.
        </p>
      )}

      <ol className="cases-rows" aria-label="The table of cases">
        {data.rows.map((row, r) => {
          const st = statuses(r);
          const isStruck = struck(r);
          const kind = done && row.kind === 'counter' ? 'counter' : isStruck ? 'out' : 'open';
          const body = (
            <>
              <span className="cases-row-main">
                <span className="world-num">Case {r + 1} ·</span> <span className={`cases-row-text${isStruck ? ' is-struck' : ''}`}>{rowWords(data, r)}</span>
                {showModel && ((fill && col >= 0 && modelRows.includes(r)) || (onPick && data.counterRows.includes(r))) && <span className="quiz-key">{MODEL_NOTE}</span>}
              </span>
              <span className="cases-row-status">
                {st.map((x, k) => (
                  <span key={k} className={x.strong ? 'cases-status is-strong' : 'cases-status'}>
                    {x.text}
                  </span>
                ))}
              </span>
            </>
          );
          return (
            <li key={r} data-row={kind}>
              {interactive && !done ? (
                <button type="button" className={`cases-row-btn${pressed(r) ? ' is-pressed' : ''}`} aria-pressed={pressed(r)} onClick={() => (onPick ? choose(r) : toggle(r))} disabled={!!showModel}>
                  {body}
                </button>
              ) : (
                <div className="cases-row-btn is-plain">{body}</div>
              )}
            </li>
          );
        })}
      </ol>
      {col >= 0 && fill && fb}
      {onPick && fb}

      {verdictShown && (
        <fieldset className={`quiz-question${state.right[P.verdict] ? ' is-right' : onVerdict && wrong ? ' is-wrong' : ''}`} disabled={!!showModel || state.right[P.verdict]}>
          <legend>Look only at the cases that are still possible. Is the conclusion true in every one of them?</legend>
          <div className="quiz-options">
            <label className="quiz-option">
              <input type="radio" name={`cases-${stepIndex}`} checked={state.verdict === 'valid'} onChange={() => onChange({ ...state, verdict: 'valid' })} />
              <span>Yes: it is true in every case still possible, so the argument is valid.</span>
              {showModel && data.valid && <span className="quiz-key">{MODEL_NOTE}</span>}
            </label>
            <label className="quiz-option">
              <input type="radio" name={`cases-${stepIndex}`} checked={state.verdict === 'invalid'} onChange={() => onChange({ ...state, verdict: 'invalid' })} />
              <span>No: it is false in some case still possible, so the argument is invalid.</span>
              {showModel && !data.valid && <span className="quiz-key">{MODEL_NOTE}</span>}
            </label>
          </div>
          {onVerdict && fb}
        </fieldset>
      )}
      {done && (
        <p className="quiz-right">
          <span aria-hidden="true">✓ </span>Correct. {verdictLine(data)}
        </p>
      )}
    </div>
  );
}
