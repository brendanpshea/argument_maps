import type { Statement } from '../groups/model';
import { chipPieces } from '../groups/counterexampleStep';
import type { CounterexampleStepData, TermLetter } from '../model/types';
import type { Letter as StatementLetter } from '../statements/model';

/** A term carrying its letter: the letter is always printed in the chip (colour is only a second cue). */
export function Chip({ letter, children }: { letter: TermLetter | StatementLetter; children?: string }) {
  return (
    <span className={`chip chip-${letter}`}>
      <b className="chip-letter">{letter}</b>
      {children ? <span className="chip-text">{children}</span> : null}
    </span>
  );
}

/** A sentence as logical words (bold: all, no, not, is, are) and chips. `compact`: chips show only their letters (the form); otherwise the term's words too. */
export function ChipLine({ pieces, compact }: { pieces: { text: string; letter?: TermLetter | StatementLetter }[]; compact?: boolean }) {
  return (
    <>
      {pieces.map((p, i) => (p.letter ? <Chip key={i} letter={p.letter}>{compact ? undefined : p.text}</Chip> : <b key={i} className="logic-word">{p.text}</b>))}
    </>
  );
}

type Key = CounterexampleStepData['key'];

/** The letters' own "names" (so that a form line reads "All A are B", "x is a B"). */
export const LETTER_KEY: Key = { A: { plural: 'A', singular: 'A' }, B: { plural: 'B', singular: 'B' }, C: { plural: 'C', singular: 'C' }, x: { name: 'x' } };

export interface FormLines {
  premises: Statement[];
  conclusion: Statement;
}

/** The form with letters only: "All [A] are [B]. [x] is a [B]. So [x] is an [A]." as chips. */
export function FormLetters({ premises, conclusion, label = 'The form' }: FormLines & { label?: string }) {
  const fix = (s: Statement) => chipPieces(s, LETTER_KEY);
  return (
    <section className="form-lines" aria-label={label}>
      <ol className="form-premises">
        {premises.map((s, i) => (
          <li key={i}>
            <span className="venn-label">Premise {i + 1}.</span> <ChipLine pieces={fix(s)} compact />.
          </li>
        ))}
      </ol>
      <p className="form-conclusion">
        <span className="venn-label">So</span> <ChipLine pieces={fix(conclusion)} compact />.
      </p>
    </section>
  );
}

/** The argument with its logical words kept (in bold) and each term as a chip with its letter (so the form shows through the words). */
export function FormWords({ premises, conclusion, keyTerms, label = 'The argument with its logical words kept, and each piece of content marked with its letter' }: FormLines & { keyTerms: Key; label?: string }) {
  return (
    <section className="form-lines form-words" aria-label={label}>
      <ol className="form-premises">
        {premises.map((s, i) => (
          <li key={i}>
            <span className="venn-label">Premise {i + 1}.</span> <ChipLine pieces={chipPieces(s, keyTerms)} />.
          </li>
        ))}
      </ol>
      <p className="form-conclusion">
        <span className="venn-label">So</span> <ChipLine pieces={chipPieces(conclusion, keyTerms)} />.
      </p>
    </section>
  );
}
