/** Shared helpers for the ```truthtable and ```tree deck blocks: reading their text lines and drawing formulas. */
import { esc } from '../diagram/svg';
import { formatFormula, type Formula } from './formula';

/** A statement that a letter stands for, and its denial (optional: a tree falls back to "it is not the case that ..."). */
export interface LetterKey {
  text: string;
  denial?: string;
}

/** Does this line name a letter ("P: you pass | you do not pass")? Returns the pieces, or null. */
export function readLetterLine(line: string): { letter: string; key: LetterKey } | null {
  const m = line.match(/^([A-Z])\s*:\s*(.*)$/);
  if (!m) return null;
  const [text, denial] = m[2].split('|').map((t) => t.trim());
  return { letter: m[1], key: { text: text ?? '', ...(denial ? { denial } : {}) } };
}

/** Split on bars that are not inside double quotes. */
export function splitBars(text: string): string[] {
  const out: string[] = [];
  let cur = '';
  let inQuote = false;
  for (const ch of text) {
    if (ch === '"') inQuote = !inQuote;
    else if (ch === '\u201c') inQuote = true;
    else if (ch === '\u201d') inQuote = false;
    if (ch === '|' && !inQuote) {
      out.push(cur.trim());
      cur = '';
    } else cur += ch;
  }
  out.push(cur.trim());
  return out;
}

/** "text "quoted words"": the text and the optional quoted words. */
export function splitQuoted(text: string): { text: string; words?: string } {
  const m = text.match(/^(.*?)\s*["\u201c]([^"\u201d]*)["\u201d]\s*$/);
  return m ? { text: m[1].trim(), words: m[2].trim() || undefined } : { text: text.trim() };
}

/**
 * A formula as HTML: operators in capitals (class `op`), letters (class `lt lt-X`, or a chip when `chips`), parentheses as
 * they are printed. The text is `formatFormula`'s, so the page and the screen reader say the same thing.
 */
export function formulaHtml(f: Formula, chips = false): string {
  // split() with two capture groups gives [text, operator, letter, text, operator, letter, ...]
  return formatFormula(f)
    .split(/\b(NOT|AND|OR|IF|THEN)\b|\b([A-Z])\b/)
    .map((part, i) => {
      if (part === undefined || part === '') return '';
      if (i % 3 === 1) return `<span class="op">${part}</span>`;
      if (i % 3 === 2) return chips ? `<span class="chip chip-${part}"><b class="chip-letter">${part}</b></span>` : `<span class="lt lt-${part}">${part}</span>`;
      return esc(part);
    })
    .join('');
}

/** The plain words a screen reader gets for a formula: the same capitals, with parentheses spoken. */
export const formulaWords = (f: Formula): string => formatFormula(f).replace(/\(/g, 'open bracket ').replace(/\)/g, ' close bracket').replace(/\s+/g, ' ').trim();
