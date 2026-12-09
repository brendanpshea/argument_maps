/**
 * Citations from a BibTeX file (course/refs.bib): a small reader, short citations for the text
 * (`[@key, locator]` in a deck) and full entries for the generated References slide.
 */
import { esc, inline } from './text';

export interface Name {
  last: string;
  first?: string;
}

export interface Reference {
  key: string;
  /** The entry type, lower case (`book`, `article`, …). */
  type: string;
  author: Name[];
  editor: Name[];
  translator: Name[];
  title: string;
  shorttitle?: string;
  year?: string;
  journal?: string;
  booktitle?: string;
  volume?: string;
  number?: string;
  pages?: string;
  publisher?: string;
  url?: string;
  note?: string;
}

export class BibtexError extends Error {}

const lineOf = (src: string, pos: number) => src.slice(0, pos).split('\n').length;

/** Removes the braces and the few LaTeX escapes a bibliography value uses. */
function clean(value: string): string {
  return value
    .replace(/\\([&%$#_{}])/g, '$1')
    .replace(/---/g, '—')
    .replace(/--/g, '–')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Splits at a separator that is outside braces. */
function splitTopLevel(value: string, sep: RegExp): string[] {
  const out: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < value.length; i++) {
    if (value[i] === '{') depth++;
    else if (value[i] === '}') depth--;
    else if (depth === 0) {
      const m = value.slice(i).match(sep);
      if (m && m.index === 0) {
        out.push(value.slice(start, i));
        i += m[0].length - 1;
        start = i + 1;
      }
    }
  }
  out.push(value.slice(start));
  return out;
}

function parseName(raw: string): Name {
  const name = raw.replace(/\s+/g, ' ').trim();
  // A wholly braced name, `{Plato}` or `{Stanford University}`, is a single name and stays as is.
  if (/^\{[^{}]*\}$/.test(name)) return { last: clean(name) };
  const comma = splitTopLevel(name, /,/);
  if (comma.length >= 2) return { last: clean(comma[0]), first: clean(comma.slice(1).join(', ')) || undefined };
  const words = splitTopLevel(name, /\s+/).filter(Boolean);
  if (words.length === 1) return { last: clean(words[0]) };
  // "First Last", with lower-case particles ("Ludwig van Beethoven") going with the surname.
  let at = words.length - 1;
  while (at > 1 && /^[a-z]/.test(words[at - 1])) at--;
  return { last: clean(words.slice(at).join(' ')), first: clean(words.slice(0, at).join(' ')) };
}

const parseNames = (value: string | undefined): Name[] =>
  value ? splitTopLevel(value, /\s+and\s+/i).map(parseName).filter((n) => n.last) : [];

/**
 * Reads BibTeX: `@type{key, field = {value} | "value" | number, …}` with nested braces, `%` comments
 * (outside values) and case-insensitive field names. `@string`, `@preamble` and `@comment` are skipped.
 * Throws a BibtexError, naming the line, on anything it cannot read.
 */
export function parseBibtex(src: string): Reference[] {
  const refs: Reference[] = [];
  const seen = new Set<string>();
  let i = 0;
  const fail = (message: string, at = i): never => {
    throw new BibtexError(`refs.bib line ${lineOf(src, at)}: ${message}`);
  };
  const skipSpace = () => {
    for (;;) {
      while (i < src.length && /\s/.test(src[i])) i++;
      if (src[i] === '%') while (i < src.length && src[i] !== '\n') i++;
      else return;
    }
  };
  /** A balanced {…} or "…" starting at i; returns the inside. */
  const delimited = (): string => {
    const open = src[i];
    const start = i;
    if (open === '{') {
      let depth = 0;
      for (let j = i; j < src.length; j++) {
        if (src[j] === '\\') j++;
        else if (src[j] === '{') depth++;
        else if (src[j] === '}' && --depth === 0) {
          i = j + 1;
          return src.slice(start + 1, j);
        }
      }
      return fail('a { is never closed', start);
    }
    let depth = 0;
    for (let j = i + 1; j < src.length; j++) {
      if (src[j] === '\\') j++;
      else if (src[j] === '{') depth++;
      else if (src[j] === '}') depth--;
      else if (src[j] === '"' && depth === 0) {
        i = j + 1;
        return src.slice(start + 1, j);
      }
    }
    return fail('a " is never closed', start);
  };
  const value = (): string => {
    let out = '';
    for (;;) {
      skipSpace();
      if (src[i] === '{' || src[i] === '"') out += delimited();
      else {
        const m = src.slice(i).match(/^[^\s,={}"#()]+/);
        if (!m) return fail('expected a value');
        out += m[0];
        i += m[0].length;
      }
      skipSpace();
      if (src[i] === '#') i++;
      else return out;
    }
  };

  for (;;) {
    const at = src.indexOf('@', i);
    if (at < 0) break;
    // Anything outside an entry is ignored; an `@` not followed by a type and a brace is just text.
    i = at + 1;
    const head = src.slice(i).match(/^\s*([A-Za-z]+)\s*([{(])/);
    if (!head) {
      i = at + 1;
      continue;
    }
    const type = head[1].toLowerCase();
    i += head[0].length;
    if (type === 'comment' || type === 'string' || type === 'preamble') {
      // Skip to the matching close.
      let depth = 1;
      while (i < src.length && depth > 0) {
        if (src[i] === '{' || src[i] === '(') depth++;
        else if (src[i] === '}' || src[i] === ')') depth--;
        i++;
      }
      continue;
    }
    const close = head[2] === '{' ? '}' : ')';
    skipSpace();
    const keyMatch = src.slice(i).match(/^[^\s,={}()"]+/);
    if (!keyMatch) fail(`@${type} needs a key`);
    const key = keyMatch![0];
    i += key.length;
    const fields: Record<string, string> = {};
    for (;;) {
      skipSpace();
      if (src[i] === ',') {
        i++;
        continue;
      }
      if (src[i] === close) {
        i++;
        break;
      }
      if (i >= src.length) fail(`entry "${key}" is never closed`);
      const nameMatch = src.slice(i).match(/^[A-Za-z][\w-]*/);
      if (!nameMatch) fail(`expected a field name in "${key}"`);
      i += nameMatch![0].length;
      skipSpace();
      if (src[i] !== '=') fail(`expected = after "${nameMatch![0]}" in "${key}"`);
      i++;
      fields[nameMatch![0].toLowerCase()] = value();
    }
    if (seen.has(key)) fail(`the key "${key}" is used twice`);
    seen.add(key);
    const text = (name: string) => (fields[name] === undefined ? undefined : clean(fields[name])) || undefined;
    refs.push({
      key,
      type,
      author: parseNames(fields.author),
      editor: parseNames(fields.editor),
      translator: parseNames(fields.translator),
      title: text('title') ?? '',
      shorttitle: text('shorttitle'),
      year: text('year'),
      journal: text('journal'),
      booktitle: text('booktitle'),
      volume: text('volume'),
      number: text('number'),
      pages: text('pages'),
      publisher: text('publisher'),
      url: text('url'),
      note: text('note'),
    });
  }
  return refs;
}

// ---- Short citations ----

/** Who a work is by: its authors, else its editors, else nobody. */
const creators = (r: Reference) => (r.author.length ? r.author : r.editor);

const surnames = (names: Name[]) => {
  const last = names.map((n) => n.last);
  if (last.length <= 2) return last.join(' and ');
  return `${last[0]} et al.`;
};

/** A work with no year (the classics) is cited by author and short title; otherwise author-date. */
/** The surnames a short citation would print, for spotting a name already written just before it. */
export const citedSurnames = (r: Reference) => creators(r).map((n) => n.last).filter(Boolean);

export function shortCitation(r: Reference, locator?: string, omitAuthor = false): string {
  const who = !omitAuthor && creators(r).length ? surnames(creators(r)) : '';
  const loc = locator?.trim() ? inline(locator.trim()) : '';
  if (r.year) {
    // No author at all: lead with the title.
    if (omitAuthor && creators(r).length) return `${esc(r.year)}${loc ? `, ${loc}` : ''}`;
    const lead = who ? esc(who) : `<em>${esc(r.shorttitle ?? r.title)}</em>`;
    return `${lead} ${esc(r.year)}${loc ? `, ${loc}` : ''}`;
  }
  const title = `<em>${esc(r.shorttitle ?? r.title)}</em>`;
  return `${who ? `${esc(who)}, ` : ''}${title}${loc ? ` ${loc}` : ''}`;
}

/** `<cite class="ref" data-key="…">…</cite>` for a deck's `[@key, locator]`. */
export const citationHtml = (r: Reference, locator?: string, omitAuthor = false) =>
  `<cite class="ref" data-key="${esc(r.key).replace(/"/g, '&quot;')}">${shortCitation(r, locator, omitAuthor)}</cite>`;

/** Finds `[@key]` and `[@key, locator]`. */
export const CITATION = /\[@([\w:.+/-]+?)(?:,[ \t]*([^\]\n]*))?\]/g;

// ---- The References list ----

const endWith = (s: string) => (/[.?!”)]$/.test(s) ? s : `${s}.`);

/** "Last, First" for the first name of a list in an entry, "First Last" for the rest. */
function nameList(names: Name[], invertFirst: boolean): string {
  const fmt = names.map((n, i) => (n.first ? (i === 0 && invertFirst ? `${n.last}, ${n.first}` : `${n.first} ${n.last}`) : n.last));
  // "Smith, Ann, and Bo Brown" once the first name is inverted; "Ann Smith and Bo Brown" otherwise.
  if (fmt.length === 1 || (fmt.length === 2 && !(invertFirst && names[0].first))) return fmt.join(' and ');
  return `${fmt.slice(0, -1).join(', ')}, and ${fmt[fmt.length - 1]}`;
}

const dashes = (pages: string) => pages.replace(/(\d)\s*[-–—]+\s*(\d)/, '$1–$2');

/** One full entry in a simple author-date style (Chicago-like), as inline HTML. */
export function referenceHtml(r: Reference): string {
  const parts: string[] = [];
  const who = creators(r);
  const editorOnly = !r.author.length && r.editor.length > 0;
  if (who.length) parts.push(endWith(`${esc(nameList(who, true))}${editorOnly ? (r.editor.length > 1 ? ', eds' : ', ed') : ''}`));
  if (r.year) parts.push(endWith(esc(r.year)));
  const article = r.type === 'article' || (!!r.journal && !r.booktitle);
  const inBook = !!r.booktitle;
  if (r.title) parts.push(article || inBook ? `“${esc(r.title)}${/[.?!]$/.test(r.title) ? '' : '.'}”` : endWith(`<em>${esc(r.title)}</em>`));
  if (r.journal) {
    const issue = `${r.volume ? ` ${esc(r.volume)}` : ''}${r.number ? ` (${esc(r.number)})` : ''}`;
    parts.push(endWith(`<em>${esc(r.journal)}</em>${issue}${r.pages ? `: ${esc(dashes(r.pages))}` : ''}`));
  } else {
    if (r.booktitle) {
      const eds = r.editor.length && r.author.length ? `, edited by ${esc(nameList(r.editor, false))}` : '';
      parts.push(endWith(`In <em>${esc(r.booktitle)}</em>${eds}${r.pages ? `, ${esc(dashes(r.pages))}` : ''}`));
    } else if (r.editor.length && r.author.length) parts.push(endWith(`Edited by ${esc(nameList(r.editor, false))}`));
    if (r.translator.length) parts.push(endWith(`Translated by ${esc(nameList(r.translator, false))}`));
    if (r.publisher) parts.push(endWith(esc(r.publisher)));
  }
  if (r.journal && r.translator.length) parts.push(endWith(`Translated by ${esc(nameList(r.translator, false))}`));
  if (r.note) parts.push(endWith(esc(r.note)));
  if (r.url) {
    const safe = /^https?:\/\//i.test(r.url);
    const shown = esc(r.url);
    parts.push(safe ? `<a href="${shown.replace(/"/g, '&quot;')}">${shown}</a>` : shown);
  }
  return parts.join(' ');
}

const sortKey = (r: Reference) =>
  `${creators(r).map((n) => `${n.last} ${n.first ?? ''}`).join(' ; ')}`.toLowerCase();

/** Sorted by author, then year (a work with no year first), then title. */
export function sortReferences(refs: Reference[]): Reference[] {
  return [...refs].sort(
    (a, b) =>
      sortKey(a).localeCompare(sortKey(b)) || (a.year ?? '').localeCompare(b.year ?? '') || a.title.localeCompare(b.title),
  );
}
