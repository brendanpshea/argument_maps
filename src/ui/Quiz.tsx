import { GENERIC_WRONG, gradeQuestion, type Verdict } from '../grading/quiz';
import type { Question, QuizState } from '../model/types';
import { LessonPicture } from './LessonPicture';

interface Props {
  /** Used to give each question's inputs a unique name. */
  stepIndex: number;
  questions: Question[];
  state: QuizState;
  /** What the last Check said about each wrong question (null where there is nothing to say). */
  verdicts: (Verdict | null)[];
  /** Author mode's model answer: marks the correct options. */
  showModel?: boolean;
  onPick: (question: number, option: number) => void;
  /** A `match` pair: choose meaning `option` for this term (-1 clears it). */
  onMatch: (question: number, option: number) => void;
}

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

/**
 * A `match` block: each term has a native select listing the block's meanings (letters A, B, …, the
 * same shuffled order for every term). Above, the meanings are listed in full with the term each is
 * used for, so it is plain that each meaning goes with one term. Right pairs lock.
 */
function MatchGroup({ block, props }: { block: number[]; props: Props }) {
  const { questions, state, verdicts, showModel, stepIndex } = props;
  const first = questions[block[0]];
  const meanings = first.options;
  const usedBy = (o: number) => block.find((i) => state.picks[i][0] === o);
  const extras = meanings.length > block.length;
  const allRight = block.every((i) => state.right[i]);
  return (
    <div className="quiz-group match-group" role="group" aria-labelledby={`match-${stepIndex}-${block[0]}`}>
      <h3 className="quiz-group-prompt" id={`match-${stepIndex}-${block[0]}`}>
        {first.prompt}
      </h3>
      <p className="quiz-select-note">
        Choose a meaning for each term. Each meaning can be used only once{extras ? ', and some are not used at all' : ''}.
      </p>
      <ul className="match-bank" aria-label="Meanings">
        {meanings.map((m, o) => {
          const by = usedBy(o);
          return (
            <li key={o} className={by !== undefined ? 'is-used' : ''}>
              <span className="match-letter">{LETTERS[o]}</span>
              <span className="match-text">{m.text}</span>
              {by !== undefined && (
                <span className="match-used">
                  <span aria-hidden="true">✓ </span>used for {questions[by].term}
                </span>
              )}
            </li>
          );
        })}
      </ul>
      <div className="match-rows">
        {block.map((i) => {
          const q = questions[i];
          const right = state.right[i];
          const verdict = right ? null : verdicts[i];
          const id = `match-${stepIndex}-${i}`;
          const value = state.picks[i][0] ?? -1;
          return (
            <div key={i} className={`match-row${right ? ' is-right' : verdict ? ' is-wrong' : ''}`}>
              <label htmlFor={id} className="match-term">
                {q.term}
              </label>
              <select id={id} value={value} disabled={right || !!showModel} onChange={(e) => props.onMatch(i, Number(e.target.value))}>
                <option value={-1}>Choose a meaning…</option>
                {meanings.map((m, o) => {
                  const by = usedBy(o);
                  const other = by !== undefined && by !== i;
                  return (
                    <option key={o} value={o} disabled={other && state.right[by!]}>
                      {LETTERS[o]}. {m.text}
                      {other ? ` (used for ${questions[by!].term})` : ''}
                    </option>
                  );
                })}
              </select>
              {showModel && <span className="quiz-key"> ✓ {LETTERS[q.options.findIndex((o) => o.correct)]}</span>}
              <div className="quiz-feedback" aria-live="polite">
                {right && (
                  <>
                    <p className="quiz-right">
                      <span aria-hidden="true">✓ </span>Correct.
                    </p>
                    {q.explain && <p className="quiz-explain">{q.explain}</p>}
                  </>
                )}
                {verdict && !verdict.right && (
                  <>
                    <p className="quiz-wrong">
                      <span aria-hidden="true">✗ </span>
                      {verdict.messages[0] === GENERIC_WRONG ? GENERIC_WRONG : <strong>Not quite.</strong>}
                    </p>
                    {verdict.messages.filter((m) => m !== GENERIC_WRONG).map((m, n) => (
                      <p key={n}>{m}</p>
                    ))}
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
      {allRight && first.groupExplain && <p className="quiz-explain">{first.groupExplain}</p>}
    </div>
  );
}

const paragraphs = (text: string) => text.split(/\n\n/).map((p, i) => <p key={i}>{p}</p>);

function QuestionView({ q, i, props, compact }: { q: Question; i: number; props: Props; compact: boolean }) {
  const { state, verdicts, showModel, stepIndex } = props;
  const right = state.right[i];
  const verdict = right ? null : verdicts[i];
  const name = `quiz-${stepIndex}-${i}`;
  const type = q.select === 'all' ? 'checkbox' : 'radio';
  // Right answers stay on screen after a reload: a poll still shows what its picked option said.
  const rightMessages = right ? gradeQuestion(q, state.picks[i]).messages : [];

  return (
    <fieldset className={`quiz-question${compact ? ' compact' : ''}${right ? ' is-right' : verdict ? ' is-wrong' : ''}`} disabled={!!showModel}>
      <legend>
        {compact ? (
          <>
            <span className="visually-hidden">{q.prompt}: </span>
            {q.passage}
          </>
        ) : (
          q.prompt
        )}
        {q.select === 'all' && <span className="quiz-select-note choose-all"> Choose all that apply.</span>}
      </legend>
      {!compact && q.passage && <div className="quiz-passage">{paragraphs(q.passage)}</div>}
      <LessonPicture image={q.image} />
      <div className="quiz-options">
        {q.options.map((o, k) => (
          <label key={k} className="quiz-option">
            <input
              type={type}
              name={name}
              checked={state.picks[i].includes(k)}
              disabled={right}
              onChange={() => props.onPick(i, k)}
            />
            <span>{o.text}</span>
            {showModel && o.correct && <span className="quiz-key"> ✓ correct</span>}
          </label>
        ))}
      </div>
      <div className="quiz-feedback" aria-live="polite">
        {right && (
          <>
            <p className="quiz-right">
              <span aria-hidden="true">✓ </span>
              {q.poll ? 'Answer recorded.' : 'Correct.'}
            </p>
            {rightMessages.map((m, n) => (
              <p key={n}>{m}</p>
            ))}
            {q.explain && <p className="quiz-explain">{q.explain}</p>}
          </>
        )}
        {verdict && !verdict.right && (
          <>
            <p className="quiz-wrong">
              <span aria-hidden="true">✗ </span>
              {verdict.messages[0] === GENERIC_WRONG ? GENERIC_WRONG : <strong>Not quite.</strong>}
            </p>
            {verdict.messages.filter((m) => m !== GENERIC_WRONG).map((m, n) => (
              <p key={n}>{m}</p>
            ))}
          </>
        )}
      </div>
    </fieldset>
  );
}

/** The questions of a quiz step. Questions made from one `classify` block share a heading and sit close together. */
export function Quiz(props: Props) {
  const { questions } = props;
  const blocks: number[][] = [];
  questions.forEach((q, i) => {
    const last = blocks[blocks.length - 1];
    if (q.group !== undefined && last && questions[last[0]].group === q.group) last.push(i);
    else blocks.push([i]);
  });
  return (
    <div className="quiz">
      {blocks.map((block) =>
        questions[block[0]].term !== undefined ? (
          <MatchGroup key={block[0]} block={block} props={props} />
        ) : questions[block[0]].group !== undefined ? (
          <div key={block[0]} className="quiz-group">
            <h3 className="quiz-group-prompt">{questions[block[0]].prompt}</h3>
            {block.map((i) => (
              <QuestionView key={i} q={questions[i]} i={i} props={props} compact />
            ))}
          </div>
        ) : (
          <QuestionView key={block[0]} q={questions[block[0]]} i={block[0]} props={props} compact={false} />
        ),
      )}
    </div>
  );
}
