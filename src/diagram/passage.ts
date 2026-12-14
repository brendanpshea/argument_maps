import { inline } from './text';

/**
 * Marked-up passages: a ```passage block shows a few sentences with the conclusion, premises and
 * indicator words marked, optionally switched on one click at a time (see decks/README.md).
 *
 *   [c: …]  conclusion      [ic: …]  intermediate conclusion      [p: …] [p1: …]  premise      {…}  indicator word      [o: …] [o1: …]  objection      [r: …] [r1: …]  reply      [x: …]  not part of the argument
 *   add @n after the mark name (`[c@2: …]`) or after the closing brace (`{because}@2`) to switch the mark on at click n;
 *   without @n the mark switches on at the first click, so the passage is always read plain first.
 */

export type MarkKind = 'conclusion' | 'intermediate' | 'premise' | 'objection' | 'reply' | 'indicator' | 'aside';

export type PassagePart =
  | { text: string }
  | { kind: MarkKind; text: string; step: number; label: string; className: string };

export interface Passage {
  /** Paragraphs, split at blank lines. */
  paragraphs: PassagePart[][];
  errors: string[];
}

/** `[name:` or `[name@2:` at the start of the string. */
const MARK_START = /^\[([A-Za-z][A-Za-z0-9]*)(?:@(\d+))?:[ \t]*/;

function markOf(name: string): { kind: MarkKind; label: string; className: string } | undefined {
  if (name === 'c') return { kind: 'conclusion', label: 'conclusion', className: 'mark-c' };
  if (name === 'ic') return { kind: 'intermediate', label: 'intermediate conclusion', className: 'mark-ic' };
  if (name === 'x') return { kind: 'aside', label: 'aside', className: 'mark-x' };
  if (name === 'p') return { kind: 'premise', label: 'premise', className: 'mark-p' };
  const p = name.match(/^p(\d+)$/);
  if (p) return { kind: 'premise', label: `P${p[1]}`, className: 'mark-p' };
  if (name === 'o') return { kind: 'objection', label: 'objection', className: 'mark-o' };
  const o = name.match(/^o(\d+)$/);
  if (o) return { kind: 'objection', label: `objection ${o[1]}`, className: 'mark-o' };
  if (name === 'r') return { kind: 'reply', label: 'reply', className: 'mark-r' };
  const r = name.match(/^r(\d+)$/);
  if (r) return { kind: 'reply', label: `reply ${r[1]}`, className: 'mark-r' };
  return undefined;
}

const excerpt = (s: string) => {
  const one = s.replace(/\s+/g, ' ').trim();
  return one.length > 30 ? `${one.slice(0, 30)}…` : one;
};

/** Parses the body of a ```passage block. */
export function parsePassage(body: string): Passage {
  const errors: string[] = [];
  const paragraphs: PassagePart[][] = [];
  const text = body.replace(/\r\n?/g, '\n').trim();
  let parts: PassagePart[] = [];
  let plain = '';
  const flush = () => {
    if (plain) parts.push({ text: plain });
    plain = '';
  };
  let i = 0;
  while (i < text.length) {
    const ch = text[i];
    const gap = ch === '\n' ? text.slice(i).match(/^\n(?:[ \t]*\n)+/) : null;
    if (gap) {
      // A blank line ends the paragraph.
      flush();
      paragraphs.push(parts);
      parts = [];
      i += gap[0].length;
      continue;
    }
    if (ch === '[') {
      const m = text.slice(i).match(MARK_START);
      if (m) {
        const mark = markOf(m[1]);
        if (!mark) {
          errors.push(`unknown mark "[${m[1]}:" (use c, ic, p, p1, p2, …, o, o1, …, r, r1, … or x, or {…} for an indicator word)`);
        }
        const start = i + m[0].length;
        // Find the closing ], allowing plain [ ] pairs inside; marks do not nest.
        let j = start;
        let depth = 0;
        let end = -1;
        let nested = false;
        while (j < text.length) {
          const c = text[j];
          if (c === '[') {
            if (MARK_START.test(text.slice(j))) {
              errors.push(`marks cannot nest: "${excerpt(text.slice(j))}" is inside [${m[1]}: …]`);
              nested = true;
              break;
            }
            depth++;
          } else if (c === '{') {
            errors.push(`marks cannot nest: the indicator "${excerpt(text.slice(j))}" is inside [${m[1]}: …]`);
            nested = true;
            break;
          } else if (c === ']') {
            if (depth === 0) {
              end = j;
              break;
            }
            depth--;
          }
          j++;
        }
        if (nested) return { paragraphs, errors };
        if (end < 0) {
          errors.push(`unclosed bracket: "[${m[1]}: ${excerpt(text.slice(start))}" has no closing ]`);
          return { paragraphs, errors };
        }
        if (mark) {
          flush();
          parts.push({ ...mark, text: text.slice(start, end), step: m[2] ? Number(m[2]) : 1 });
        } else plain += text.slice(i, end + 1);
        i = end + 1;
        continue;
      }
    }
    if (ch === '{') {
      const end = text.indexOf('}', i + 1);
      const inner = end < 0 ? text.slice(i + 1) : text.slice(i + 1, end);
      if (end < 0) {
        errors.push(`unclosed brace: "{${excerpt(inner)}" has no closing }`);
        return { paragraphs, errors };
      }
      const bad = inner.match(/[{[]/);
      if (bad) {
        errors.push(`marks cannot nest: "${bad[0]}" appears inside the indicator {${excerpt(inner)}}`);
        return { paragraphs, errors };
      }
      const at = text.slice(end + 1).match(/^@(\d+)/);
      flush();
      parts.push({ kind: 'indicator', text: inner, step: at ? Number(at[1]) : 1, label: 'indicator', className: 'mark-i' });
      i = end + 1 + (at ? at[0].length : 0);
      continue;
    }
    plain += ch;
    i++;
  }
  flush();
  if (parts.length) paragraphs.push(parts);
  return { paragraphs, errors };
}

/** Every mark is a fragment, so a passage is first read as plain text; unnumbered marks switch on at the first click. */
const fragmentAttrs = (step: number) => ` fragment custom mark-on" data-fragment-index="${Math.max(1, step)}`;

/**
 * The passage as one line of HTML (so Markdown passes it through untouched). With `marks: false` it
 * is the same text and typography with no marks. Marks are reveal.js fragments that change style
 * rather than appear: the passage is shown plain first, and the marks switch on at click n (click 1
 * without `@n`).
 */
export function renderPassage(passage: Passage, { marks = true }: { marks?: boolean } = {}): string {
  const paragraphs = passage.paragraphs.map((parts) => {
    const inner = parts
      .map((part) => {
        if (!('kind' in part)) return inline(part.text.replace(/\n/g, ' '));
        const text = inline(part.text.replace(/\n/g, ' '));
        if (!marks) return text;
        // The tag is real text (not CSS content) so screen readers read it; it comes before the span's words.
        const tag =
          part.kind === 'indicator'
            ? '<span class="mark-tag visually-hidden">indicator: </span>'
            : `<span class="mark-tag">${part.label}<span class="visually-hidden">: </span> </span>`;
        return `<span class="mark ${part.className}${fragmentAttrs(part.step)}">${tag}${text}</span>`;
      })
      .join('');
    return `<p>${inner}</p>`;
  });
  return `<div class="passage${marks ? '' : ' passage-plain'}" role="group" aria-label="Passage${marks ? ' with its argument marked' : ''}">${paragraphs.join('')}</div>`;
}
