import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { CoachStep } from '../model/types';

interface Props {
  coach: CoachStep[];
  /** Which instructions are done now. */
  met: boolean[];
  /** The instruction to show (coach.length when all are done). */
  current: number;
  /** The automatic "How:" line for the current instruction. */
  how: string;
}

/** `**bold**` in coach text. */
export function richText(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) => (part.startsWith('**') && part.endsWith('**') && part.length > 4 ? <strong key={i}>{part.slice(2, -2)}</strong> : part));
}
const plain = (text: string) => text.replace(/\*\*([^*]+)\*\*/g, '$1');

/**
 * The coach card of a coached step: one instruction at a time, with progress ("Step 2 of 5") and a
 * brief tick when an instruction is done. On a phone it sits at the bottom of the screen, so it stays
 * in view while the student works on the map. Screen readers hear each new instruction (polite).
 */
export function Coach({ coach, met, current, how }: Props) {
  const total = coach.length;
  const done = current >= total;
  const step = coach[Math.min(current, total - 1)];
  const [justDone, setJustDone] = useState<number | null>(null);
  const [small, setSmall] = useState(false);
  const previous = useRef(current);
  useEffect(() => {
    if (current > previous.current) {
      const finished = current - 1;
      setJustDone(finished);
      const t = setTimeout(() => setJustDone((d) => (d === finished ? null : d)), 1800);
      previous.current = current;
      return () => clearTimeout(t);
    }
    previous.current = current;
  }, [current]);

  // On a phone the card is fixed at the bottom: leave room for it under the page.
  const card = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = card.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => document.documentElement.style.setProperty('--coach-height', `${el.offsetHeight}px`));
    ro.observe(el);
    return () => {
      ro.disconnect();
      document.documentElement.style.removeProperty('--coach-height');
    };
  }, []);

  const howText = step.how === false ? '' : (step.how ?? how);
  const spoken = done ? `All ${total} guided steps done.` : `Guided step ${current + 1} of ${total}: ${plain(step.say)}${howText ? ` How: ${howText}` : ''}`;
  return (
    <section ref={card} className={`coach${done ? ' is-done' : ''}${small ? ' is-small' : ''}`} aria-labelledby="coach-heading">
      <div className="coach-head">
        <h2 id="coach-heading">
          {done ? `All ${total} steps done` : `Step ${current + 1} of ${total}`}
        </h2>
        {justDone !== null ? (
          <span className="coach-tick">
            <span aria-hidden="true">✓ </span>Step {justDone + 1} done!
          </span>
        ) : (
          <ol className="coach-dots" aria-hidden="true">
            {coach.map((_, i) => (
              <li key={i} className={met[i] ? 'met' : i === current ? 'now' : ''}>
                {met[i] ? '✓' : i + 1}
              </li>
            ))}
          </ol>
        )}
        <button className="coach-toggle" aria-expanded={!small} onClick={() => setSmall(!small)}>
          {small ? 'Show' : 'Hide'}
          <span className="visually-hidden"> the guided steps</span>
        </button>
      </div>
      {!small && (done ? <p className="coach-say">{justDone === null && <span aria-hidden="true">✓ </span>}Well done: you have followed every step.</p> : (
        <>
          <p className="coach-say">{richText(step.say)}</p>
          {howText && (
            <p className="coach-how">
              <strong>How: </strong>
              {richText(howText)}
            </p>
          )}
        </>
      ))}
      <div className="visually-hidden" role="status" aria-live="polite">
        {spoken}
      </div>
    </section>
  );
}
