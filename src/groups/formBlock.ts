import { esc } from '../diagram/svg';
import { chipPieces } from './counterexampleStep';
import { groupsInStatement, GROUP_IDS, mentionsX, parseStatement, type GroupId, type Statement } from './model';
import type { CounterexampleStepData, TermLetter } from '../model/types';

/**
 * The ```form block of a deck (see decks/README.md): makes the FORM of an argument visible. A grid with one row for each statement
 * (the premises, then the conclusion) and one column for each version of the argument, revealed left to right by clicks: "In its own
 * words" (optional), "Logical words kept", "The form", "New terms" (optional). Every term is a chip carrying its letter (A, B, C or x) in
 * the same place in every column, so the terms visibly lift out and new ones drop in.
 *
 *   A: things with peanuts | thing with peanuts
 *   B: things banned from the sale | thing banned from the sale
 *   x: James's tray of oat bars
 *   form: All A are B | x is not an A | so: x is not a B
 *   words: Everything with [A: peanuts in it] is [B: banned from the bake sale] | [x: James's tray of oat bars] has [A: no peanuts in it] | So [x: it] is [B: allowed]
 *   tidy: All [A: things with peanuts] are [B: banned] | [x: James's tray] is not [A: a thing with peanuts] | So [x: it] is not [B: banned]   (optional)
 *   new: A: cats / cat | B: animals / animal | x: this dog
 *   truth: true | true | false
 *   blanks: on
 *   reveal: click        (optional: the whole grid arrives on click 1, so the argument can be read plain first)
 */
export interface FormBlock {
  groups: GroupId[];
  /** What each letter stands for in the original argument. */
  key: CounterexampleStepData['key'];
  premises: Statement[];
  conclusion: Statement;
  /** The ordinary wording of each statement (premises, then conclusion), as pieces: words and the chips that mark the terms. */
  words?: { text: string; letter?: TermLetter }[][];
  /** The author's wording of the "Logical words kept" column, in place of the generated one (same pieces as `words`). */
  tidy?: { text: string; letter?: TermLetter }[][];
  /** New terms to put in. */
  fresh?: CounterexampleStepData['key'];
  /** Authored truth of each new sentence. */
  truth?: boolean[];
  /** In "The form" column show empty boxes first, then the letters on the next click. */
  blanks: boolean;
  /** With `reveal: click` nothing shows at the start: the first column (and the row labels) appear on click 1 and every later
   * click moves one along. By default the first column is there from the start. */
  onClick: boolean;
}


/** "A: cats / cat" or "A: cats | cat" (x: a name). */
function readTerm(letter: TermLetter, text: string): { plural?: string; singular?: string; name?: string } {
  if (letter === 'x') return { name: text.trim() };
  const [plural, singular] = text.split(/\s*[|/]\s*/).map((t) => t.trim());
  return { plural, singular: singular || undefined };
}

export function parseForm(source: string): { block?: FormBlock; errors: string[] } {
  const errors: string[] = [];
  const key: FormBlock['key'] = {};
  let premises: Statement[] | undefined;
  let conclusion: Statement | undefined;
  let wordsLine: { where: string; text: string } | undefined;
  let tidyLine: { where: string; text: string } | undefined;
  let freshLine: { where: string; text: string } | undefined;
  let truthLine: { where: string; text: string } | undefined;
  let blanks = false;
  let onClick = false;
  let formWhere = '';

  source.split('\n').forEach((raw, i) => {
    const line = raw.trim();
    if (!line || line.startsWith('#') || line.startsWith('//')) return;
    const where = `line ${i + 1}`;
    let m: RegExpMatchArray | null;
    if ((m = line.match(/^([ABC])\s*:\s*(.*)$/))) {
      if (!m[2].trim()) errors.push(`${where}: group ${m[1]} has no name`);
      else if (key[m[1] as GroupId]) errors.push(`${where}: group ${m[1]} is defined twice`);
      else key[m[1] as GroupId] = readTerm(m[1] as TermLetter, m[2].replace(/\s*\|\s*/, ' | '));
    } else if ((m = line.match(/^x\s*:\s*(.*)$/))) {
      if (!m[1].trim()) errors.push(`${where}: x has no name`);
      else if (key.x) errors.push(`${where}: x is defined twice`);
      else key.x = { name: m[1].trim() };
    } else if ((m = line.match(/^form\s*:\s*(.*)$/i))) {
      formWhere = where;
      const items = m[1].split('|').map((t) => t.trim()).filter(Boolean);
      const ps: Statement[] = [];
      items.forEach((item, k) => {
        const so = item.match(/^so\s*:\s*(.*)$/i);
        const text = so ? so[1] : item;
        const s = parseStatement(text);
        if (!s || s.kind === 'some' || s.kind === 'someNot' || s.kind === 'most' || ('probably' in s && s.probably)) errors.push(`${where}: cannot read "${text}" (a form takes "All A are B", "No A are B", "x is an A" or "x is not an A")`);
        else if (so) {
          if (k !== items.length - 1) errors.push(`${where}: "so:" comes last`);
          else conclusion = s;
        } else ps.push(s);
      });
      premises = ps;
    } else if ((m = line.match(/^words\s*:\s*(.*)$/i))) wordsLine = { where, text: m[1] };
    else if ((m = line.match(/^tidy\s*:\s*(.*)$/i))) tidyLine = { where, text: m[1] };
    else if ((m = line.match(/^new\s*:\s*(.*)$/i))) freshLine = { where, text: m[1] };
    else if ((m = line.match(/^truth\s*:\s*(.*)$/i))) truthLine = { where, text: m[1] };
    else if ((m = line.match(/^blanks\s*:\s*(.*)$/i))) {
      const v = m[1].trim().toLowerCase();
      if (v !== 'on' && v !== 'off') errors.push(`${where}: "blanks:" is "on" or "off"`);
      else blanks = v === 'on';
    } else if ((m = line.match(/^reveal\s*:\s*(.*)$/i))) {
      const v = m[1].trim().toLowerCase();
      if (v !== 'click' && v !== 'start') errors.push(`${where}: "reveal:" is "click" (the grid arrives on click 1) or "start" (the default)`);
      else onClick = v === 'click';
    } else errors.push(`${where}: expected "A: name", "x: name", "form: All A are B | x is an A | so: x is a B", "words: …", "tidy: …", "new: A: cats / cat | x: this dog", "truth: true | false", "blanks: on" or "reveal: click", got "${raw.trim()}"`);
  });

  if (!premises?.length) errors.push('add a "form:" line with the premises and a last "so:" conclusion (for example "form: All A are B | x is an A | so: x is a B")');
  else if (!conclusion) errors.push(`${formWhere}: the form needs a last "so: …" conclusion`);
  if (errors.length || !premises || !conclusion) return { errors };

  const statements = [...premises, conclusion];
  const used = new Set<TermLetter>();
  for (const s of statements) {
    for (const g of groupsInStatement(s)) used.add(g);
    if (mentionsX(s)) used.add('x');
  }
  for (const l of used) if (!key[l]) errors.push(l === 'x' ? 'the form is about x, but there is no "x: name" line' : `the form uses ${l}, which has no "${l}: name" line`);
  for (const l of Object.keys(key) as TermLetter[]) if (!used.has(l)) errors.push(`${l} is named, but no statement in the form uses it`);

  /** A `words:` or `tidy:` line: one sentence per statement, each term marked [A: the words that name it]. */
  const readMarked = (line: { where: string; text: string }, name: string): FormBlock['words'] => {
    const items = line.text.split('|').map((t) => t.trim());
    if (items.length !== statements.length) {
      errors.push(`${line.where}: "${name}:" has ${items.length} sentence${items.length === 1 ? '' : 's'} but the form has ${statements.length} statements (premises, then the conclusion)`);
      return undefined;
    }
    return items.map((item, k) => {
      const pieces: { text: string; letter?: TermLetter }[] = [];
      let at = 0;
      for (const mm of item.matchAll(/\[([ABCx])\s*:\s*([^\]]+)\]/g)) {
        if (mm.index! > at) pieces.push({ text: item.slice(at, mm.index) });
        if (!used.has(mm[1] as TermLetter)) errors.push(`${line.where}: sentence ${k + 1} marks ${mm[1]}, which the form does not use`);
        pieces.push({ text: mm[2].trim(), letter: mm[1] as TermLetter });
        at = mm.index! + mm[0].length;
      }
      if (at < item.length) pieces.push({ text: item.slice(at) });
      const letters = pieces.flatMap((p) => (p.letter ? [p.letter] : []));
      const wanted = [...groupsInStatement(statements[k]), ...(mentionsX(statements[k]) ? (['x'] as TermLetter[]) : [])];
      for (const l of wanted) if (!letters.includes(l)) errors.push(`${line.where}: sentence ${k + 1} does not mark ${l} (write [${l}: the words that name it])`);
      if (item.includes('[') && !letters.length) errors.push(`${line.where}: sentence ${k + 1}: cannot read the marked terms (write [A: the words that name A])`);
      return pieces;
    });
  };
  const words = wordsLine ? readMarked(wordsLine, 'words') : undefined;
  const tidy = tidyLine ? readMarked(tidyLine, 'tidy') : undefined;
  let fresh: FormBlock['fresh'];
  if (freshLine) {
    fresh = {};
    for (const item of freshLine.text.split('|')) {
      const m = item.match(/^\s*([ABCx])\s*:\s*(.+?)\s*$/);
      if (!m) {
        errors.push(`${freshLine.where}: cannot read "${item.trim()}" (write "A: cats / cat" and "x: this dog")`);
        continue;
      }
      if (!used.has(m[1] as TermLetter)) errors.push(`${freshLine.where}: new terms for ${m[1]}, which the form does not use`);
      else fresh[m[1] as TermLetter] = readTerm(m[1] as TermLetter, m[2]);
    }
    for (const l of used) if (!fresh[l] && !errors.length) errors.push(`${freshLine.where}: give a new term for ${l}`);
  }
  let truth: boolean[] | undefined;
  if (truthLine) {
    if (!fresh) errors.push(`${truthLine.where}: "truth:" tags the new-terms sentences, so it needs a "new:" line`);
    const items = truthLine.text.split('|').map((t) => t.trim().toLowerCase());
    if (items.length !== statements.length) errors.push(`${truthLine.where}: "truth:" has ${items.length} value${items.length === 1 ? '' : 's'} but the form has ${statements.length} statements`);
    else if (!items.every((t) => t === 'true' || t === 'false')) errors.push(`${truthLine.where}: each value in "truth:" is true or false`);
    else truth = items.map((t) => t === 'true');
  }
  void GROUP_IDS;
  if (errors.length) return { errors };
  return { block: { groups: GROUP_IDS.filter((g) => used.has(g)), key, premises, conclusion, words, tidy, fresh, truth, blanks, onClick }, errors };
}

const chip = (letter: TermLetter, text?: string) => `<span class="chip chip-${letter}"><b class="chip-letter">${letter}</b>${text ? `<span class="chip-text">${esc(text)}</span>` : ''}</span>`;
const frag = (n: number) => (n > 0 ? ` fragment" data-fragment-index="${n}` : '');

const LETTER_KEY = { A: { plural: 'A', singular: 'A' }, B: { plural: 'B', singular: 'B' }, C: { plural: 'C', singular: 'C' }, x: { name: 'x' } };

export function renderFormFigure(b: FormBlock): string {
  const statements = [...b.premises, b.conclusion];
  const columns: { id: 'words' | 'allno' | 'form' | 'new'; head: string }[] = [
    ...(b.words ? [{ id: 'words' as const, head: 'In its own words' }] : []),
    { id: 'allno', head: 'Logical words kept' },
    { id: 'form', head: 'The form' },
    ...(b.fresh ? [{ id: 'new' as const, head: 'New terms' }] : []),
  ];
  // With `reveal: click` every column comes one click later, and the row labels come with the first.
  const o = b.onClick ? 1 : 0;
  const counter = !!b.truth && b.truth.slice(0, -1).every(Boolean) && b.truth[b.truth.length - 1] === false;
  // The logical words (everything that is not a chip) are bold in every column after the speaker's own words, so students see
  // them stay put while the chips change.
  const logic = (text: string) => (text.trim() ? `<strong class="form-logic">${esc(text)}</strong>` : esc(text));
  const marked = (ps: { text: string; letter?: TermLetter }[], bold: boolean) => ps.map((p) => (p.letter ? chip(p.letter, p.text) : bold ? logic(p.text) : esc(p.text))).join('');
  /** chipPieces, with neighbouring words joined, so " is not " and "a " are one bold run. */
  const joined = (s: Statement, key: FormBlock['key']) =>
    chipPieces(s, key as CounterexampleStepData['key']).reduce<ReturnType<typeof chipPieces>>((out, p) => {
      const last = out[out.length - 1];
      if (!p.letter && last && !last.letter) out[out.length - 1] = { ...last, text: last.text + p.text };
      else out.push(p);
      return out;
    }, []);
  const pieces = (s: Statement, key: FormBlock['key'], compact: boolean) =>
    joined(s, key).map((p) => (p.letter ? chip(p.letter, compact ? undefined : p.text) : logic(p.text))).join('');

  const cell = (id: (typeof columns)[number]['id'], k: number, at: number): string => {
    const s = statements[k];
    const cls = `form-cell form-col-${id}${frag(at)}`;
    switch (id) {
      case 'words':
        return `<td class="${cls}">${marked(b.words![k], false)}</td>`;
      case 'allno':
        return `<td class="${cls}">${b.tidy ? marked(b.tidy[k], true) : pieces(s, b.key, false)}</td>`;
      case 'form': {
        if (!b.blanks) return `<td class="${cls}">${pieces(s, LETTER_KEY, true)}</td>`;
        // Empty boxes first; the letters drop in on the next click.
        const html = joined(s, LETTER_KEY)
          .map((p) => (p.letter ? `<span class="form-slot"><span class="chip chip-blank" aria-hidden="true">&nbsp;</span><span class="${`form-slot-on${frag(at + 1)}`}">${chip(p.letter)}</span></span>` : logic(p.text)))
          .join('');
        return `<td class="${cls}">${html}</td>`;
      }
      case 'new': {
        const tag = b.truth ? `<span class="form-truth form-${b.truth[k] ? 'true' : 'false'}">${b.truth[k] ? 'true' : 'false'}</span>` : '';
        return `<td class="${cls}">${pieces(s, b.fresh!, false)}${tag}</td>`;
      }
    }
  };
  const head = columns.map((c, j) => `<th scope="col" class="form-head${frag(j + o)}">${c.head}</th>`).join('');
  const rows = statements
    .map((_, k) => {
      const label = k < b.premises.length ? `Premise ${k + 1}` : 'So';
      return `<tr${k === b.premises.length ? ' class="form-so"' : ''}><th scope="row" class="form-row${frag(o)}">${label}</th>${columns.map((c, j) => cell(c.id, k, j + o)).join('')}</tr>`;
    })
    .join('');
  const last = columns.length - 1;
  const note = counter ? `<p class="form-counter${frag(last + o)}"><span aria-hidden="true">✗ </span>True premises, false conclusion: a counterexample to the form</p>` : '';
  return `<figure class="argmap form-grid"><table class="form-table"><caption class="visually-hidden">The argument's form: each term is a chip carrying its letter</caption><thead><tr><th class="form-corner${frag(o)}"><span class="visually-hidden">Statement</span></th>${head}</tr></thead><tbody>${rows}</tbody></table>${note}</figure>`;
}
