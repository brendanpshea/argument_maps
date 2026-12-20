import { esc } from '../diagram/svg';
import { formulaHtml, readLetterLine, splitBars, type LetterKey } from './html';
import { formatFormula, lettersOf, parseFormula, truthTable, type Formula } from './formula';

/**
 * The ```truthtable block of a deck (see decks/README.md): a truth table for one or more formulas, with two letters (four rows) or
 * one letter (two rows). Rows come in the course's fixed order: TT, TF, FT, FF.
 *
 *   P: you pass | you do not pass                    (optional key, shown under the table)
 *   Q: I buy you dinner | I do not buy you dinner
 *   columns: P AND Q @1 | P OR Q @2 | IF P THEN Q @3
 *   mark: IF P THEN Q: 2                              (highlight these rows in that column; the "one false row")
 *   rows: click                                       (one row a click; cannot be combined with @)
 *
 * `@n` is the click on which a column's T and F appear (none: at once). The letter columns are always there.
 */
export interface TruthTableBlock {
  letters: string[];
  key: Record<string, LetterKey>;
  columns: { formula: Formula; step: number }[];
  /** Rows (1-based) to highlight, for each column index. */
  marks: Map<number, Set<number>>;
  rowsOnClick: boolean;
}

export function parseTruthTable(source: string): { block?: TruthTableBlock; errors: string[] } {
  const errors: string[] = [];
  const key: Record<string, LetterKey> = {};
  const columns: TruthTableBlock['columns'] = [];
  const markLines: { where: string; text: string }[] = [];
  let rowsOnClick = false;
  let sawColumns = false;
  let usedAt = false;

  source.split('\n').forEach((raw, i) => {
    const line = raw.trim();
    if (!line || line.startsWith('#') || line.startsWith('//')) return;
    const where = `line ${i + 1}`;
    let m: RegExpMatchArray | null;
    const letter = readLetterLine(line);
    if (letter) {
      if (!letter.key.text) errors.push(`${where}: letter ${letter.letter} has no words`);
      else if (key[letter.letter]) errors.push(`${where}: letter ${letter.letter} is defined twice`);
      else key[letter.letter] = letter.key;
    } else if ((m = line.match(/^columns\s*:\s*(.*)$/i))) {
      sawColumns = true;
      for (const item of splitBars(m[1])) {
        if (!item) continue;
        const at = item.match(/^(.*?)\s*@(\d+)\s*$/);
        if (at) usedAt = true;
        const r = parseFormula(at ? at[1] : item);
        if (!r.formula) errors.push(`${where}: "${item}": ${r.error}`);
        else columns.push({ formula: r.formula, step: at ? Math.max(1, Number(at[2])) : 0 });
      }
    } else if ((m = line.match(/^mark\s*:\s*(.*)$/i))) markLines.push({ where, text: m[1] });
    else if ((m = line.match(/^rows\s*:\s*(.*)$/i))) {
      if (m[1].trim().toLowerCase() !== 'click') errors.push(`${where}: "rows:" is "click" (or leave the line out to show every row at once)`);
      else rowsOnClick = true;
    } else errors.push(`${where}: expected "P: words | denial", "columns: P AND Q @1 | P OR Q @2", "mark: IF P THEN Q: 2" or "rows: click", got "${raw.trim()}"`);
  });

  if (!sawColumns || !columns.length) {
    if (!errors.length) errors.push('add a "columns:" line (for example "columns: P AND Q | P OR Q")');
    return { errors };
  }
  const letters = lettersOf(columns.map((c) => c.formula));
  if (letters.length > 2) errors.push(`tables in this course have two letters (this one uses ${letters.join(', ')}); use a tree instead`);
  if (rowsOnClick && usedAt) errors.push('"rows: click" cannot be combined with @n on the columns (use one or the other)');

  const marks = new Map<number, Set<number>>();
  const nRows = 2 ** letters.length;
  for (const { where, text } of markLines) {
    const at = text.lastIndexOf(':');
    if (at < 0) {
      errors.push(`${where}: "mark:" needs a formula, a colon and the rows, as in "mark: IF P THEN Q: 2"`);
      continue;
    }
    const parsed = parseFormula(text.slice(0, at));
    if (!parsed.formula) {
      errors.push(`${where}: "${text.slice(0, at).trim()}": ${parsed.error}`);
      continue;
    }
    const target = formatFormula(parsed.formula);
    const col = columns.findIndex((c) => formatFormula(c.formula) === target);
    if (col < 0) {
      errors.push(`${where}: no column "${target}" to mark`);
      continue;
    }
    const rows = text
      .slice(at + 1)
      .split(',')
      .map((r) => Number(r.trim()));
    if (!rows.length || rows.some((r) => !Number.isInteger(r) || r < 1 || r > nRows)) {
      errors.push(`${where}: the rows to mark are numbers from 1 to ${nRows}, for example "mark: ${target}: 2"`);
      continue;
    }
    const set = marks.get(col) ?? new Set<number>();
    rows.forEach((r) => set.add(r));
    marks.set(col, set);
  }
  if (errors.length) return { errors };
  return { block: { letters, key, columns, marks, rowsOnClick }, errors };
}

const TF = (v: boolean) =>
  v
    ? '<span class="tt-t"><span aria-hidden="true">T</span><span class="visually-hidden">true</span></span>'
    : '<span class="tt-f"><span aria-hidden="true">F</span><span class="visually-hidden">false</span></span>';

export function renderTruthTableFigure(block: TruthTableBlock): string {
  const { letters, columns } = block;
  const table = truthTable(
    columns.map((c) => c.formula),
    letters,
  );
  const frag = (n: number) => (n > 0 ? ` fragment" data-fragment-index="${n}` : '');
  const head = [
    ...letters.map((l) => `<th scope="col" class="tt-letter"><span class="chip chip-${l}"><b class="chip-letter">${l}</b></span></th>`),
    ...columns.map((c) => `<th scope="col" class="tt-formula">${formulaHtml(c.formula, true)}</th>`),
  ].join('');
  const body = table.rows
    .map((row, r) => {
      const cells = [
        ...row.values.map((v) => `<td class="tt-cell tt-in">${TF(v)}</td>`),
        ...row.results.map((v, k) => {
          const marked = block.marks.get(k)?.has(r + 1);
          return `<td class="tt-cell tt-out${marked ? ' tt-mark' : ''}${block.rowsOnClick ? '' : frag(columns[k].step)}">${TF(v)}${marked ? '<span class="visually-hidden"> (the row to notice)</span>' : ''}</td>`;
        }),
      ].join('');
      return `<tr class="tt-row${block.rowsOnClick ? ` fragment" data-fragment-index="${r + 1}` : ''}">${cells}</tr>`;
    })
    .join('');
  const keyText = letters
    .filter((l) => block.key[l])
    .map((l) => `<span class="chip chip-${l}"><b class="chip-letter">${l}</b></span> ${esc(block.key[l].text)}`)
    .join('; ');
  const label = `Truth table for ${columns.map((c) => formatFormula(c.formula)).join(', ')}`;
  return `<figure class="argmap truthtable tt-${letters.length}"><table class="tt-table"><caption class="visually-hidden">${esc(label)}</caption><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>${
    keyText ? `<figcaption class="tt-key">${keyText}</figcaption>` : ''
  }</figure>`;
}
