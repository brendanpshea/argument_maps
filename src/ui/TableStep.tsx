import { feedbackText } from '../grading/activity';
import { formatFormula } from '../logic/formula';
import { cellAt, rowFacts, tableStage } from '../logic/tableStep';
import type { TableState, TableStepData } from '../model/types';
import { FormulaText, LetterKeyList, Tf } from './LogicBits';

interface Props {
  data: TableStepData;
  state: TableState;
  /** What the last Check said (null where there is nothing to say). */
  feedback: { right: boolean; message?: string; focus?: number } | null;
  showModel?: boolean;
  onChange: (next: TableState) => void;
}

/**
 * A `task: table` step: a truth table whose columns the student fills in, one column at a time, by tapping each cell (blank, then T, then F,
 * then T again). Check judges the open column; a wrong column gets a message about one row. A column that is right is locked and shows T and
 * F plainly. Every cell is a button with a name that says its row, its formula and its state.
 */
export function TableStep({ data, state, feedback, showModel, onChange }: Props) {
  const open = tableStage(state);
  const done = open === null;
  const rows = data.rows.length;
  const model = !!showModel;

  const cycle = (c: number, r: number) => {
    if (model || done || c !== open) return;
    const i = cellAt(data, c, r);
    onChange({ ...state, cells: state.cells.map((v, k) => (k === i ? (v === 1 ? 2 : 1) : v)) });
  };

  const wrong = feedback && !feedback.right && feedback.message ? feedback : null;
  const say = feedback ? feedbackText(feedback.message) : null;

  return (
    <div className="table-step">
      <LetterKeyList letters={data.letters} keys={data.key} />
      <p className="hint table-tip">
        <span aria-hidden="true">Each row is one way things could be: <Tf v plain /> means true, <Tf v={false} plain /> (circled) means false.</span>
        <span className="visually-hidden">Each row is one way things could be: T means true, F means false.</span> {done ? '' : <>Fill in the open column. Tap a cell to make it <Tf v />; tap again for <Tf v={false} />.</>}
      </p>
      <div className="tt-wrap">
        <table className="tt-step-table">
          <caption className="visually-hidden">Truth table for {[...data.given, ...data.columns].map(formatFormula).join(', ')}</caption>
          <thead>
            <tr>
              {data.letters.map((l) => (
                <th key={l} scope="col" className="tt-letter">
                  <span className={`chip chip-${l}`}>
                    <b className="chip-letter">{l}</b>
                  </span>
                </th>
              ))}
              {data.given.map((g, i) => (
                <th key={`g${i}`} scope="col" className="tt-formula">
                  <FormulaText f={g} />
                </th>
              ))}
              {data.columns.map((g, c) => (
                <th key={`c${c}`} scope="col" className={`tt-formula${c === open ? ' is-open' : ''}`}>
                  <FormulaText f={g} />
                  {c === open && !model && <span className="tt-open-tag"> (fill in)</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((row, r) => (
              <tr key={r}>
                {row.map((v, i) => (
                  <td key={i} className="tt-cell tt-in">
                    <Tf v={v} />
                  </td>
                ))}
                {data.givenValues.map((col, g) => (
                  <td key={`g${g}`} className="tt-cell tt-out">
                    <Tf v={col[r]} />
                  </td>
                ))}
                {data.columns.map((g, c) => {
                  const v = state.cells[cellAt(data, c, r)];
                  const locked = state.right[c] || model;
                  const shown = model ? (data.answers[c][r] ? 1 : 2) : v;
                  if (c !== open || model)
                    return (
                      <td key={`c${c}`} className={`tt-cell tt-out${shown === 0 ? ' tt-later' : ''}`}>
                        {shown === 0 ? <span aria-hidden="true">·</span> : <Tf v={shown === 1} />}
                        {shown === 0 && <span className="visually-hidden">not filled in yet</span>}
                        {locked && model && <span className="visually-hidden"> (the model answer)</span>}
                      </td>
                    );
                  const hot = !!wrong && wrong.focus === r;
                  return (
                    <td key={`c${c}`} className={`tt-cell tt-out tt-mine${hot ? ' tt-hot' : ''}`}>
                      <button
                        type="button"
                        className={`tt-btn${v === 0 ? ' is-blank' : ''}`}
                        onClick={() => cycle(c, r)}
                        aria-label={`Row ${r + 1}, ${rowFacts(data.letters, row)}. ${formatFormula(g)}: ${v === 0 ? 'not answered yet. Press to make it T' : v === 1 ? 'T. Press to make it F' : 'F. Press to make it T'}.`}
                      >
                        {v === 0 ? <span aria-hidden="true">?</span> : <span aria-hidden="true"><Tf v={v === 1} plain /></span>}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="quiz-feedback" aria-live="polite">
        {wrong && say && (
          <p className="quiz-wrong">
            <span aria-hidden="true">✗ </span>
            {say.lead && <strong>Not quite. </strong>}
            {say.text}
          </p>
        )}
      </div>
      {done && (
        <p className="quiz-right">
          <span aria-hidden="true">✓ </span>Correct. {rows === 4 ? 'The four rows are every way two statements can be true or false.' : 'Both rows are every way one statement can be true or false.'}
        </p>
      )}
    </div>
  );
}
