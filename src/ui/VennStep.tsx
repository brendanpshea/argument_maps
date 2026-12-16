import { useMemo, useState, type MouseEvent } from 'react';
import { feedbackText, type VennCheck } from '../grading/activity';
import { regionsFor, type Region } from '../groups/model';
import { inline, placeId, regionLabel, sentence } from '../groups/vennStep';
import { describeStudentVenn, regionAtPoint, renderStudentVenn, vennLayout } from '../groups/vennTargets';
import type { VennState, VennStepData } from '../model/types';
import { Chip, FormLetters } from './FormChips';

interface Props {
  /** Used to give the picture's definitions a unique id. */
  stepIndex: number;
  data: VennStepData;
  state: VennState;
  /** What the last Check said (cleared when the student changes the picture). */
  check: VennCheck | null;
  /** Author mode's model answer: the picture is not editable. */
  showModel?: boolean;
  onChange: (next: VennState) => void;
}

type Tool = 'shade' | 'mark';

/**
 * A `task: venn` step: the premises in words, the diagram (tap a part to shade it; with the mark tool, tap a part
 * or a handle on a line to place the individual's mark), the same controls as a list of real buttons, and the
 * verdict question. Read mode shows the finished diagram and only asks the verdict.
 */
export function VennStep({ stepIndex, data, state, check, showModel, onChange }: Props) {
  const { names, groups } = data;
  const vl = useMemo(() => vennLayout(groups, names), [groups, names]);
  const [tool, setTool] = useState<Tool>('shade');
  const draw = data.mode === 'draw';
  const diagramRight = draw ? state.right[0] : true;
  const verdictRight = state.right[state.right.length - 1];
  const locked = !draw || diagramRight || !!showModel;
  const hasMark = !!data.mark;
  const x = names.x ?? 'x';
  const f = vl.layout.frame;

  const shown: VennState = showModel ? { ...state, shaded: data.shaded, mark: data.mark ? placeId(data.mark, groups) : null } : state;
  const diagramFeedback = check?.diagram && !diagramRight ? check.diagram : null;
  const svg = renderStudentVenn(vl, { shaded: shown.shaded, mark: shown.mark, focus: diagramFeedback?.focus, uid: `vs${stepIndex}`, names });

  const toggle = (r: Region) => !locked && onChange({ ...state, shaded: state.shaded.includes(r) ? state.shaded.filter((s) => s !== r) : [...state.shaded, r] });
  const place = (id: string | null) => !locked && onChange({ ...state, mark: id });

  const tap = (e: MouseEvent<HTMLDivElement>) => {
    if (locked || (e.target as HTMLElement).closest('button')) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = f.x + ((e.clientX - rect.left) / rect.width) * f.w;
    const py = f.y + ((e.clientY - rect.top) / rect.height) * f.h;
    const region = regionAtPoint(vl, px, py);
    if (tool === 'shade') toggle(region);
    else place(region);
  };

  const lines = vl.targets.filter((t) => t.kind === 'line');
  const regionTargets = vl.targets.filter((t) => t.kind === 'region');

  return (
    <div className="venn-step">
      <section className="venn-argument" aria-label="The argument">
        <ol className="venn-premises">
          {data.premises.map((p, i) => (
            <li key={i}>
              <span className="venn-label">Premise {i + 1}.</span> {sentence(p, names)}
            </li>
          ))}
        </ol>
        <p className="venn-conclusion">
          <span className="venn-label">Conclusion.</span> {sentence(data.conclusion, names)}
        </p>
      </section>

      {data.showForm && (
        <>
          <FormLetters premises={data.premises} conclusion={data.conclusion} />
          <ul className="cx-key" aria-label="What the letters stand for">
            {groups.map((g) => (
              <li key={g}>
                <Chip letter={g} /> stands for {names.plural[g]}
              </li>
            ))}
            {names.x && (
              <li>
                <Chip letter="x" /> is {names.x}
              </li>
            )}
          </ul>
        </>
      )}

      {draw && !showModel && !diagramRight && (
        <div className="venn-tools" role="group" aria-label="Drawing tool">
          <button aria-pressed={tool === 'shade'} onClick={() => setTool('shade')}>
            Shade a part (empty)
          </button>
          {hasMark && (
            <button aria-pressed={tool === 'mark'} onClick={() => setTool('mark')}>
              Place the mark for {x}
            </button>
          )}
        </div>
      )}
      {draw && !showModel && !diagramRight && (
        <p className="venn-tip hint">
          {tool === 'shade'
            ? 'Tap a part of the picture to shade it (shading means empty). Tap again to clear it.'
            : `Tap a part of the picture to put the mark inside it, or tap one of the round handles to put the mark on that line.`}
        </p>
      )}
      {!draw && <p className="venn-tip hint">This diagram is already drawn from the premises. Shaded (hatched) parts are empty.</p>}

      <div className="venn-board" onClick={tap} data-tool={tool} data-locked={locked ? 'yes' : 'no'}>
        <div className="venn-svg" dangerouslySetInnerHTML={{ __html: svg }} />
        {!locked && tool === 'mark' &&
          lines.map((t) => (
            <button
              key={t.id}
              className={`venn-handle${state.mark === t.id ? ' is-on' : ''}`}
              style={{ left: `${((t.at.x - f.x) / f.w) * 100}%`, top: `${((t.at.y - f.y) / f.h) * 100}%` }}
              tabIndex={-1}
              aria-hidden="true"
              title={`Put the mark ${t.label}`}
              onClick={() => place(t.id)}
            >
              <span />
            </button>
          ))}
      </div>
      <p className="visually-hidden" aria-live="polite">
        {describeStudentVenn(vl, names, shown.shaded, shown.mark)}
      </p>
      {diagramFeedback?.hint && (
        <p className="venn-hint">
          <span aria-hidden="true">☞ </span>
          {diagramFeedback.hint}
        </p>
      )}

      {draw && !locked && (
        <details className="venn-list">
          <summary>Use a list of buttons instead of tapping the picture</summary>
          <div className="venn-list-group" role="group" aria-label="Shading: parts of the picture">
            <h3>Shading (shaded means empty)</h3>
            {regionsFor(groups).map((r) => (
              <button key={r} aria-pressed={state.shaded.includes(r)} onClick={() => toggle(r)}>
                {state.shaded.includes(r) ? '✓ Shaded (empty): ' : 'Not shaded: '}
                {regionLabel(r, groups, names)}
              </button>
            ))}
          </div>
          {hasMark && (
            <div className="venn-list-group" role="group" aria-label={`The mark for ${x}`}>
              <h3>Where the mark for {x} goes</h3>
              {regionTargets.map((t) => (
                <button key={t.id} aria-pressed={state.mark === t.id} onClick={() => place(t.id)}>
                  {state.mark === t.id ? '◆ ' : ''}{t.label.replace(/^./, (c) => c.toUpperCase())}
                </button>
              ))}
              {lines.map((t) => (
                <button key={t.id} aria-pressed={state.mark === t.id} onClick={() => place(t.id)}>
                  {state.mark === t.id ? '◆ ' : ''}{t.label.replace(/^./, (c) => c.toUpperCase())}
                </button>
              ))}
              <button onClick={() => place(null)} disabled={!state.mark}>
                Take the mark off the picture
              </button>
            </div>
          )}
        </details>
      )}

      {draw && diagramRight && !showModel && (
        <p className="quiz-right">
          <span aria-hidden="true">✓ </span>Your picture is right.
        </p>
      )}
      {diagramFeedback?.message && (
        <div className="quiz-feedback venn-feedback" aria-live="polite">
          <p className="quiz-wrong">
            <span aria-hidden="true">✗ </span>
            {feedbackText(diagramFeedback.message).lead && <strong>Not quite. </strong>}
            {feedbackText(diagramFeedback.message).text}
          </p>
        </div>
      )}

      <fieldset className={`quiz-question venn-verdict${verdictRight ? ' is-right' : check?.verdict && !check.verdict.right ? ' is-wrong' : ''}`} disabled={!!showModel || verdictRight}>
        <legend>{draw ? 'Is the conclusion already in your picture?' : 'Is the conclusion already in the picture?'}</legend>
        <p className="hint venn-ask">
          Conclusion: {inline(data.conclusion, names).replace(/^./, (c) => c.toUpperCase())}.
        </p>
        <div className="venn-verdict-buttons" role="group" aria-label="Valid or invalid">
          <button aria-pressed={state.verdict === 'valid'} onClick={() => onChange({ ...state, verdict: 'valid' })}>
            Yes: valid
          </button>
          <button aria-pressed={state.verdict === 'invalid'} onClick={() => onChange({ ...state, verdict: 'invalid' })}>
            No: invalid
          </button>
        </div>
        {showModel && <span className="quiz-key"> ✓ {data.valid ? 'Yes: valid' : 'No: invalid'}</span>}
        <div className="quiz-feedback" aria-live="polite">
          {verdictRight && (
            <p className="quiz-right">
              <span aria-hidden="true">✓ </span>Correct: the conclusion is {data.valid ? 'shown in the picture, so the argument is valid' : 'not shown in the picture, so the argument is invalid'}.
            </p>
          )}
          {!verdictRight && check?.verdict && check.verdict.message && (
            <p className="quiz-wrong">
              <span aria-hidden="true">✗ </span>
              {!check.verdict.right && feedbackText(check.verdict.message).lead && <strong>Not quite. </strong>}
              {feedbackText(check.verdict.message).text}
            </p>
          )}
        </div>
      </fieldset>
    </div>
  );
}
