import type { Formula } from '../logic/formula';
import { formatFormula } from '../logic/formula';
import type { LetterKey } from '../logic/html';

/** Pieces shared by the table and tree steps: a formula with its operators in bold capitals, tiny trees, and the key. */

/** A formula as text: operators in bold capitals (class `op`), letters as they are, parentheses as printed. The words are the same as `formatFormula`'s. */
export function FormulaText({ f }: { f: Formula }) {
  const parts = formatFormula(f).split(/\b(NOT|AND|OR|IF|THEN)\b|\b([A-Z])\b/);
  return (
    <span className="lf">
      {parts.map((part, i) => {
        if (part === undefined || part === '') return null;
        if (i % 3 === 1) return <b key={i} className="op">{part}</b>;
        if (i % 3 === 2) return <span key={i} className={`lt lt-${part}`}>{part}</span>;
        return <span key={i}>{part}</span>;
      })}
    </span>
  );
}

/** A result drawn small: a stack is one line under the other, a branch is two side by side under a fork. */
export function TinyTree({ shape, lines }: { shape: 'stack' | 'branch'; lines: Formula[] }) {
  if (shape === 'stack') {
    return (
      <span className="tiny tiny-stack" aria-hidden="true">
        {lines.map((l, i) => (
          <span key={i} className="tiny-line">
            <FormulaText f={l} />
          </span>
        ))}
      </span>
    );
  }
  return (
    <span className="tiny tiny-branch" aria-hidden="true">
      <span className="tiny-fork" />
      <span className="tiny-arms">
        {lines.map((l, i) => (
          <span key={i} className="tiny-arm">
            <span className="tiny-line">
              <FormulaText f={l} />
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}

/** What each letter stands for, as a list: "P  there is a leak under our road". */
export function LetterKeyList({ letters, keys }: { letters: string[]; keys: Record<string, LetterKey> }) {
  if (!letters.every((l) => keys[l])) return null;
  return (
    <ul className="cx-key" aria-label="What the letters stand for">
      {letters.map((l) => (
        <li key={l}>
          <span className={`chip chip-${l}`}>
            <b className="chip-letter">{l}</b>
          </span>{' '}
          {keys[l].text}
          {keys[l].denial && <span className="lk-denial"> (F: {keys[l].denial})</span>}
        </li>
      ))}
    </ul>
  );
}

/** T and F as the deck's truth tables show them: F in a circle, T plain (so they differ by shape, not only by letter). `plain`: the caller says the word for a screen reader. */
export function Tf({ v, plain }: { v: boolean; plain?: boolean }) {
  return (
    <span className={v ? 'tt-t' : 'tt-f'}>
      <span aria-hidden="true">{v ? 'T' : 'F'}</span>
      {!plain && <span className="visually-hidden">{v ? 'true' : 'false'}</span>}
    </span>
  );
}

/** A line of text in which the lone words T and F are drawn with `Tf`. */
export function TfText({ text }: { text: string }) {
  return (
    <>
      {text.split(/\b([TF])\b/).map((part, i) => (i % 2 ? <Tf key={i} v={part === 'T'} plain /> : <span key={i}>{part}</span>))}
    </>
  );
}
