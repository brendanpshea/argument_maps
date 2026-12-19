import { esc } from '../diagram/svg';
import { lettersIn, litsOf, lowerFirst, parseStatement, upperFirst, LETTERS, type Key, type Letter, type Lit, type Statement } from './model';

/**
 * The statement version of the ```form block of a deck (see decks/README.md, "Form grids"): the same three columns revealed one per
 * click ("Logical words marked", "The form", "A counterexample" or "New content"), but the letters P, Q, R and S each stand for a
 * whole statement, and the logical words are if, then, only if, or, not, so (and either, in an author's `tidy:` wording).
 *
 *   P: it rained | it did not rain
 *   Q: the street is wet | the street is not wet
 *   form: If P then Q | Q | so: P
 *   tidy: If [P: it rained], then [Q: the street is wet] | [Q: The street is wet] | So [P: it rained]
 *   new: P: Bessie is a whale / Bessie is not a whale | Q: Bessie is a mammal / Bessie is not a mammal
 *   truth: true | true | false
 *
 * `parseForm` (src/groups/formBlock) hands a block over to `parseStatementForm` when its letter lines are P, Q, R or S.
 */
export interface StatementFormBlock {
  letters: Letter[];
  /** What each letter stands for in the original argument (and its denial, when "not" is put on it). */
  key: Partial<Record<Letter, Key>>;
  premises: Statement[];
  conclusion: Statement;
  /** The author's wording of the "Logical words marked" column: words and the chips that mark each statement. */
  tidy?: { text: string; letter?: Letter }[][];
  /** New content to put in (a statement for each letter, and its denial when needed). */
  fresh?: Partial<Record<Letter, Key>>;
  truth?: boolean[];
  blanks: boolean;
  onClick: boolean;
}

/** Does this form block use statement letters (P, Q, R, S)? */
export const isStatementForm = (source: string): boolean => /^\s*[PQRS]\s*:/m.test(source);

/** Needs a denial: is "not" put on this letter anywhere in these statements? */
const negated = (statements: Statement[], letter: Letter) => statements.some((s) => litsOf(s).some((l) => l.letter === letter && l.not));

export function parseStatementForm(source: string): { block?: StatementFormBlock; errors: string[] } {
  const errors: string[] = [];
  const key: StatementFormBlock['key'] = {};
  let premises: Statement[] | undefined;
  let conclusion: Statement | undefined;
  let tidyLine: { where: string; text: string } | undefined;
  let freshLine: { where: string; text: string } | undefined;
  let truthLine: { where: string; text: string } | undefined;
  let blanks = false;
  let onClick = true;
  let formWhere = '';

  source.split('\n').forEach((raw, i) => {
    const line = raw.trim();
    if (!line || line.startsWith('#') || line.startsWith('//')) return;
    const where = `line ${i + 1}`;
    let m: RegExpMatchArray | null;
    if ((m = line.match(/^([PQRS])\s*:\s*(.*)$/))) {
      const [text, denial] = m[2].split('|').map((t) => t.trim());
      if (!text) errors.push(`${where}: statement ${m[1]} has no words`);
      else if (key[m[1] as Letter]) errors.push(`${where}: statement ${m[1]} is defined twice`);
      else key[m[1] as Letter] = { text, ...(denial ? { denial } : {}) };
    } else if ((m = line.match(/^([ABCx])\s*:/))) {
      errors.push(`${where}: a form about statements uses the letters P, Q, R and S; "${m[1]}:" is for groups (a form block cannot mix the two)`);
    } else if ((m = line.match(/^form\s*:\s*(.*)$/i))) {
      formWhere = where;
      const items = m[1].split('|').map((t) => t.trim()).filter(Boolean);
      const ps: Statement[] = [];
      items.forEach((item, k) => {
        const so = item.match(/^so\s*:\s*(.*)$/i);
        const text = so ? so[1] : item;
        const s = parseStatement(text);
        if (!s) errors.push(`${where}: cannot read "${text}" (a statement form takes "P", "Not P", "If P then Q", "P only if Q" or "P or Q", with "not" allowed on any letter)`);
        else if (so) {
          if (k !== items.length - 1) errors.push(`${where}: "so:" comes last`);
          else conclusion = s;
        } else ps.push(s);
      });
      premises = ps;
    } else if (/^words\s*:/i.test(line)) errors.push(`${where}: "words:" was removed: show the argument in plain English above the grid, once, and give the marked wording in "tidy:"`);
    else if ((m = line.match(/^tidy\s*:\s*(.*)$/i))) tidyLine = { where, text: m[1] };
    else if ((m = line.match(/^new\s*:\s*(.*)$/i))) freshLine = { where, text: m[1] };
    else if ((m = line.match(/^truth\s*:\s*(.*)$/i))) truthLine = { where, text: m[1] };
    else if ((m = line.match(/^blanks\s*:\s*(.*)$/i))) {
      const v = m[1].trim().toLowerCase();
      if (v !== 'on' && v !== 'off') errors.push(`${where}: "blanks:" is "on" or "off"`);
      else blanks = v === 'on';
    } else if ((m = line.match(/^reveal\s*:\s*(.*)$/i))) {
      const v = m[1].trim().toLowerCase();
      if (v !== 'click' && v !== 'start') errors.push(`${where}: "reveal:" is "click" (the default: the grid arrives on click 1) or "start" (its first column is there from the start)`);
      else onClick = v === 'click';
    } else errors.push(`${where}: expected "P: it rained | it did not rain", "form: If P then Q | Q | so: P", "tidy: …", "new: P: a / not a | Q: b / not b", "truth: true | false", "blanks: on" or "reveal: start", got "${raw.trim()}"`);
  });

  if (!premises?.length) errors.push('add a "form:" line with the premises and a last "so:" conclusion (for example "form: If P then Q | P | so: Q")');
  else if (!conclusion) errors.push(`${formWhere}: the form needs a last "so: …" conclusion`);
  if (errors.length || !premises || !conclusion) return { errors };

  const statements = [...premises, conclusion];
  const letters = lettersIn(statements);
  if (letters.length > 3) errors.push('a form takes at most three statement letters');
  for (const l of letters) {
    if (!key[l]) errors.push(`the form uses ${l}, which has no "${l}: statement" line`);
    else if (negated(statements, l) && !key[l]!.denial) errors.push(`the form puts "not" on ${l}, so line "${l}:" needs its denial after a bar ("${l}: ${key[l]!.text} | …is not the case")`);
  }
  for (const l of LETTERS) if (key[l] && !letters.includes(l)) errors.push(`${l} is named, but no statement in the form uses it`);

  /** The `tidy:` line: one sentence per statement, each statement marked [P: the words that say it]. */
  const readMarked = (line: { where: string; text: string }): StatementFormBlock['tidy'] => {
    const items = line.text.split('|').map((t) => t.trim());
    if (items.length !== statements.length) {
      errors.push(`${line.where}: "tidy:" has ${items.length} sentence${items.length === 1 ? '' : 's'} but the form has ${statements.length} statements (premises, then the conclusion)`);
      return undefined;
    }
    return items.map((item, k) => {
      const pieces: { text: string; letter?: Letter }[] = [];
      let at = 0;
      for (const mm of item.matchAll(/\[([PQRS])\s*:\s*([^\]]+)\]/g)) {
        if (mm.index! > at) pieces.push({ text: item.slice(at, mm.index) });
        if (!letters.includes(mm[1] as Letter)) errors.push(`${line.where}: sentence ${k + 1} marks ${mm[1]}, which the form does not use`);
        pieces.push({ text: mm[2].trim(), letter: mm[1] as Letter });
        at = mm.index! + mm[0].length;
      }
      if (at < item.length) pieces.push({ text: item.slice(at) });
      const marked = pieces.flatMap((p) => (p.letter ? [p.letter] : []));
      for (const l of litsOf(statements[k]).map((x) => x.letter)) if (!marked.includes(l)) errors.push(`${line.where}: sentence ${k + 1} does not mark ${l} (write [${l}: the words that say it])`);
      if (item.includes('[') && !marked.length) errors.push(`${line.where}: sentence ${k + 1}: cannot read the marked statements (write [P: the words that say P])`);
      return pieces;
    });
  };
  const tidy = tidyLine ? readMarked(tidyLine) : undefined;

  let fresh: StatementFormBlock['fresh'];
  if (freshLine) {
    fresh = {};
    for (const item of freshLine.text.split('|')) {
      const m = item.match(/^\s*([PQRS])\s*:\s*(.+?)\s*$/);
      if (!m) {
        errors.push(`${freshLine.where}: cannot read "${item.trim()}" (write "P: Bessie is a whale / Bessie is not a whale": the statement, a slash, its denial)`);
        continue;
      }
      if (!letters.includes(m[1] as Letter)) errors.push(`${freshLine.where}: new content for ${m[1]}, which the form does not use`);
      else {
        const [text, denial] = m[2].split(/\s+\/\s+/).map((t) => t.trim());
        fresh[m[1] as Letter] = { text, ...(denial ? { denial } : {}) };
      }
    }
    for (const l of letters) {
      if (!fresh[l]) {
        if (!errors.length) errors.push(`${freshLine.where}: give new content for ${l}`);
      } else if (negated(statements, l) && !fresh[l]!.denial) errors.push(`${freshLine.where}: the form puts "not" on ${l}, so the new content for ${l} needs its denial after a slash ("${l}: … / …")`);
    }
  }
  let truth: boolean[] | undefined;
  if (truthLine) {
    if (!fresh) errors.push(`${truthLine.where}: "truth:" tags the new-content sentences, so it needs a "new:" line`);
    const items = truthLine.text.split('|').map((t) => t.trim().toLowerCase());
    if (items.length !== statements.length) errors.push(`${truthLine.where}: "truth:" has ${items.length} value${items.length === 1 ? '' : 's'} but the form has ${statements.length} statements`);
    else if (!items.every((t) => t === 'true' || t === 'false')) errors.push(`${truthLine.where}: each value in "truth:" is true or false`);
    else truth = items.map((t) => t === 'true');
  }
  if (errors.length) return { errors };
  return { block: { letters, key, premises, conclusion, tidy, fresh, truth, blanks, onClick }, errors };
}

const frag = (n: number) => (n > 0 ? ` fragment" data-fragment-index="${n}` : '');

/** A chip for a statement: its letter ("not Q" when the form puts "not" on it) and, if given, the words. */
const chip = (letter: Letter, not: boolean, text?: string) =>
  `<span class="chip chip-${letter}"><b class="chip-letter">${not ? 'not ' : ''}${letter}</b>${text ? `<span class="chip-text">${esc(text)}</span>` : ''}</span>`;

/** The logical words (everything that is not a chip), highlighted; the spaces and commas around them stay outside the box. */
const logic = (text: string) => {
  const m = text.match(/^([\s,;:.]*)([\s\S]*?)([\s,;:.]*)$/)!;
  return m[2] ? `${esc(m[1])}<strong class="form-logic">${esc(m[2])}</strong>${esc(m[3])}` : esc(text);
};

/** A statement as pieces: logical words and one slot for each letter. */
function slots(s: Statement): ({ words: string } | { lit: Lit })[] {
  switch (s.kind) {
    case 'lit': return [{ lit: s.a }];
    case 'if': return [{ words: 'If ' }, { lit: s.a }, { words: ' then ' }, { lit: s.b }];
    case 'onlyIf': return [{ lit: s.a }, { words: ' only if ' }, { lit: s.b }];
    case 'or': return [{ lit: s.a }, { words: ' or ' }, { lit: s.b }];
  }
}

/** The words a statement's slot holds in some content: the statement, or its denial for "not". */
const words = (key: Partial<Record<Letter, Key>>, l: Lit): string => (l.not ? key[l.letter]?.denial : key[l.letter]?.text) ?? l.letter;

export function renderStatementFormFigure(b: StatementFormBlock): string {
  const statements = [...b.premises, b.conclusion];
  const counter = !!b.truth && b.truth.slice(0, -1).every(Boolean) && b.truth[b.truth.length - 1] === false;
  const columns: { id: 'allno' | 'form' | 'new'; head: string }[] = [
    { id: 'allno', head: 'Logical words marked' },
    { id: 'form', head: 'The form' },
    ...(b.fresh ? [{ id: 'new' as const, head: counter ? 'A counterexample' : 'New content' }] : []),
  ];
  const o = b.onClick ? 1 : 0;

  /** The statement with content in its slots (or compact letter chips when there is no key). */
  const fill = (s: Statement, key?: Partial<Record<Letter, Key>>) =>
    slots(s)
      .map((p, at) => {
        if ('words' in p) return logic(p.words);
        if (!key) return chip(p.lit.letter, p.lit.not);
        const t = words(key, p.lit);
        return chip(p.lit.letter, p.lit.not, at === 0 ? upperFirst(t) : lowerFirst(t));
      })
      .join('');
  /** The author's marked sentence: each piece marked with a letter becomes a chip, "not" shown when the form puts it on that slot. */
  const marked = (ps: { text: string; letter?: Letter }[], s: Statement) => {
    const left = [...litsOf(s)];
    return ps
      .map((p) => {
        if (!p.letter) return logic(p.text);
        const at = left.findIndex((l) => l.letter === p.letter);
        const lit = at >= 0 ? left.splice(at, 1)[0] : { letter: p.letter, not: false };
        return chip(p.letter, lit.not, p.text);
      })
      .join('');
  };

  const cell = (id: (typeof columns)[number]['id'], k: number, at: number): string => {
    const s = statements[k];
    const cls = `form-cell form-col-${id}${frag(at)}`;
    switch (id) {
      case 'allno':
        return `<td class="${cls}">${b.tidy ? marked(b.tidy[k], s) : fill(s, b.key)}</td>`;
      case 'form': {
        if (!b.blanks) return `<td class="${cls}">${fill(s)}</td>`;
        const html = slots(s)
          .map((p) =>
            'words' in p
              ? logic(p.words)
              : `<span class="form-slot"><span class="chip chip-blank" aria-hidden="true">&nbsp;</span><span class="${`form-slot-on${frag(at + 1)}`}">${chip(p.lit.letter, p.lit.not)}</span></span>`,
          )
          .join('');
        return `<td class="${cls}">${html}</td>`;
      }
      case 'new': {
        const tag = b.truth ? `<span class="form-truth form-${b.truth[k] ? 'true' : 'false'}">${b.truth[k] ? 'true' : 'false'}</span>` : '';
        return `<td class="${cls}">${fill(s, b.fresh)}${tag}</td>`;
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
  return `<figure class="argmap form-grid"><table class="form-table"><caption class="visually-hidden">The argument's form: each statement is a chip carrying its letter</caption><thead><tr><th class="form-corner${frag(o)}"><span class="visually-hidden">Statement</span></th>${head}</tr></thead><tbody>${rows}</tbody></table>${note}</figure>`;
}
