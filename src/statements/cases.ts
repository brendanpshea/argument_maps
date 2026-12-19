import { esc } from '../diagram/svg';
import { allCases, caseWords, formatStatement, lettersIn, parseStatement, truth, LETTERS, type Case, type Key, type Letter, type Statement } from './model';

/**
 * The ```cases block of a deck (see decks/README.md): the table of cases, the check for whether any counterexample exists for an
 * argument whose logical words join statements (if, only if, or, not). It is the ```world table's counterpart, with the same look: each
 * row is one case, one way things could be, named in words; each premise rules out the cases that break it (struck through, they stay
 * struck); of the cases left, the conclusion is true or false, and a case where it is false is a counterexample.
 *
 *   P: you pass the theory test | you do not pass
 *   Q: you can book the road test | you cannot book
 *   premises: If P then Q "If you pass the theory test, you can book the road test" @1 | Q @2
 *   so: P @3
 *   verdict: off                                (no "a counterexample" wording, highlight or verdict line)
 *   rule: on                                    (one premise only: what a single statement rules out)
 *
 * Every row needs the words for a letter being false, so each letter line has its denial after a bar.
 */
export interface CasesBlock {
  letters: Letter[];
  key: Partial<Record<Letter, Key>>;
  premises: { statement: Statement; step: number; text?: string }[];
  conclusion?: { statement: Statement; step: number; text?: string };
  verdict: boolean;
  /** Show only the first premise column: no "Still possible?" or conclusion columns, no verdict. */
  rule: boolean;
}

const stepOf = (text: string): { text: string; step: number } => {
  const m = text.match(/(?:^|\s)@(\d+)\s*$/);
  return m ? { text: text.slice(0, m.index).trim(), step: Math.max(1, Number(m[1])) } : { text: text.trim(), step: 1 };
};

/** A statement, then an optional ordinary wording in quotes. */
const quoted = (text: string): { text: string; words?: string } => {
  const m = text.match(/^(.*?)\s*["\u201c]([^"\u201d]*)["\u201d]\s*$/);
  return m ? { text: m[1].trim(), words: m[2].trim() || undefined } : { text: text.trim() };
};

export const MAX_CASE_LETTERS = 3;

export function parseCases(source: string): { block?: CasesBlock; errors: string[] } {
  const errors: string[] = [];
  const key: CasesBlock['key'] = {};
  const premises: CasesBlock['premises'] = [];
  let conclusion: CasesBlock['conclusion'];
  let verdict = true;
  let rule = false;
  let sawPremises = false;

  const read = (text: string, where: string): Statement | null => {
    const s = parseStatement(text);
    if (!s) errors.push(`${where}: cannot read the statement "${text}" (a cases block takes "P", "Not P", "If P then Q", "P only if Q" or "P or Q", with "not" allowed on any letter)`);
    return s;
  };

  source.split('\n').forEach((raw, i) => {
    const line = raw.trim();
    if (!line || line.startsWith('#') || line.startsWith('//')) return;
    const where = `line ${i + 1}`;
    let m: RegExpMatchArray | null;
    if ((m = line.match(/^([PQRS])\s*:\s*(.*)$/))) {
      const [text, denial] = m[2].split('|').map((t) => t.trim());
      if (!text) errors.push(`${where}: statement ${m[1]} has no words`);
      else if (key[m[1] as Letter]) errors.push(`${where}: statement ${m[1]} is defined twice`);
      else if (!denial) errors.push(`${where}: statement ${m[1]} needs its denial after a bar ("${m[1]}: ${text} | …"): the rows say what the case is when it is false`);
      else key[m[1] as Letter] = { text, denial };
    } else if ((m = line.match(/^([ABCx])\s*:/))) {
      errors.push(`${where}: a cases block uses the letters P, Q, R and S for statements; "${m[1]}:" is for groups (use a world block)`);
    } else if ((m = line.match(/^premises\s*:\s*(.*)$/i))) {
      sawPremises = true;
      for (const item of m[1].split('|')) {
        if (!item.trim()) continue;
        const { text: rest, step } = stepOf(item);
        const { text, words } = quoted(rest);
        const statement = read(text, where);
        if (statement) premises.push({ statement, step, text: words });
      }
    } else if ((m = line.match(/^so\s*:\s*(.*)$/i))) {
      const { text: rest, step } = stepOf(m[1]);
      const { text, words } = quoted(rest);
      if (conclusion) errors.push(`${where}: only one "so:" line`);
      else {
        const statement = read(text, where);
        if (statement) conclusion = { statement, step, text: words };
      }
    } else if ((m = line.match(/^(verdict|rule)\s*:\s*(.*)$/i))) {
      const value = m[2].trim().toLowerCase();
      const name = m[1].toLowerCase();
      if (value !== 'on' && value !== 'off') errors.push(`${where}: "${name}:" is "on" or "off"`);
      else if (name === 'verdict') verdict = value === 'on';
      else rule = value === 'on';
    } else {
      errors.push(`${where}: expected "P: you pass | you do not pass", "premises: If P then Q @1 | Q @2", "so: P @3", "verdict: off" or "rule: on", got "${raw.trim()}"`);
    }
  });

  if (!sawPremises || !premises.length) {
    if (!errors.length) errors.push('add a "premises:" line (for example "premises: If P then Q | Q")');
  }
  const all = [...premises.map((p) => p.statement), ...(conclusion ? [conclusion.statement] : [])];
  const letters = lettersIn(all);
  for (const l of letters) if (!key[l]) errors.push(`"${formatStatement(all.find((s) => lettersIn([s]).includes(l))!)}" uses ${l}, which has no "${l}: statement | denial" line`);
  for (const l of LETTERS) if (key[l] && !letters.includes(l) && all.length) errors.push(`${l} is named, but no statement uses it`);
  if (LETTERS.filter((l) => key[l]).length > MAX_CASE_LETTERS || letters.length > MAX_CASE_LETTERS)
    errors.push('a table of cases takes at most three statements (three give eight cases; four would give sixteen rows): show an argument map instead');
  if (rule && (premises.length > 1 || conclusion)) errors.push('"rule: on" shows what ONE premise rules out: give one premise and no "so:" line');

  if (errors.length) return { errors };
  return { block: { letters, key, premises, conclusion, verdict, rule }, errors };
}

// ---------------------------------------------------------------------------------------------
// The rows

export interface CasesRow {
  number: number;
  case: Case;
  /** Is each premise true in this case, in order. */
  premises: boolean[];
  conclusion?: boolean;
  /** counter: every premise true, conclusion false; out: some premise false; fine: the rest. */
  kind: 'counter' | 'out' | 'fine';
}

/** Every case, 1 both true first and the last both false, with each statement's truth in it. */
export function casesRows(block: CasesBlock): CasesRow[] {
  return allCases(block.letters).map((c, i) => {
    const premises = block.premises.map((p) => truth(p.statement, c));
    const conclusion = block.conclusion ? truth(block.conclusion.statement, c) : undefined;
    const kind = !premises.every(Boolean) ? 'out' : conclusion === false ? 'counter' : 'fine';
    return { number: i + 1, case: c, premises, conclusion, kind };
  });
}

export const casesInvalid = (block: CasesBlock): boolean => casesRows(block).some((r) => r.kind === 'counter');

/** The click at which a case is struck out: the first premise that rules it out. Null if no premise does. */
export function strikeStep(block: CasesBlock, row: CasesRow): number | null {
  const steps = block.premises.flatMap((p, i) => (row.premises[i] ? [] : [p.step]));
  return steps.length ? Math.min(...steps) : null;
}

// ---------------------------------------------------------------------------------------------
// Drawing

const letterChip = (l: Letter) => `<span class="chip chip-${l}"><b class="chip-letter">${l}</b></span>`;
const upper = (t: string) => t.replace(/^./, (c) => c.toUpperCase());

/** "If P then Q" with the logical words highlighted and letters as small chips (so the header reads as the form). */
const formHtml = (s: Statement) =>
  esc(formatStatement(s))
    .split(/\b([PQRS])\b/)
    .map((part, i) => (i % 2 ? letterChip(part as Letter) : part))
    .join('');

const headerText = (item: { statement: Statement; text?: string }) => `<span class="cases-form">${formHtml(item.statement)}</span>${item.text ? `<span class="world-eg">“${esc(item.text)}”</span>` : ''}`;

export function renderCasesFigure(block: CasesBlock): string {
  const rows = casesRows(block);
  const frag = (n: number) => (n > 1 ? ` fragment" data-fragment-index="${n}` : '');
  const cls = (base: string, n: number) => `${base}${frag(n)}`;
  const premises = block.rule ? block.premises.slice(0, 1) : block.premises;
  const conclusion = block.rule ? undefined : block.conclusion;
  const lastPremise = Math.max(1, ...premises.map((p) => p.step));
  const vstep = conclusion?.step ?? lastPremise;
  const flags = block.verdict && !!conclusion;

  const head = [
    '<th scope="col" class="world-case-head">Case</th>',
    ...premises.map((p, i) => `<th scope="col" class="${cls('world-prem', p.step)}">Premise ${i + 1}: ${headerText(p)}</th>`),
    ...(block.rule ? [] : [`<th scope="col" class="${cls('world-open-head', lastPremise)}">Still possible?</th>`]),
    ...(conclusion ? [`<th scope="col" class="${cls('world-concl-head', conclusion.step)}">Conclusion: ${headerText(conclusion)}</th>`] : []),
  ].join('');

  const body = rows
    .map((r) => {
      const strike = strikeStep({ ...block, premises }, r);
      const mark = strike !== null ? `<span class="${cls('world-mark', strike)}" aria-hidden="true"></span>` : '';
      const words = caseWords(block.key, block.letters, r.case);
      const cells = [
        `<th scope="row" class="world-case"><span class="world-case-text"><span class="world-num">${r.number} ·</span> ${esc(words)}</span>${mark}</th>`,
        ...premises.map((p, k) => `<td class="${cls(`world-prem-cell ${r.premises[k] ? 'world-fits' : 'world-ruled'}`, p.step)}">${r.premises[k] ? 'fits' : 'ruled out'}</td>`),
        ...(block.rule ? [] : [`<td class="${cls(`world-open-cell ${r.kind === 'out' ? 'world-no' : 'world-yes'}`, lastPremise)}">${r.kind === 'out' ? 'no' : 'yes'}</td>`]),
        ...(conclusion
          ? [
              `<td class="${cls(`world-concl-cell ${r.kind === 'out' ? 'world-blank' : r.conclusion ? 'world-true' : 'world-false'}`, conclusion.step)}">${
                r.kind === 'out' ? '' : r.conclusion ? 'true' : flags ? 'false: a counterexample' : 'false'
              }</td>`,
            ]
          : []),
      ].join('');
      const state = block.rule ? (r.kind === 'out' ? 'out' : 'open') : r.kind === 'out' ? 'out' : r.kind === 'counter' && flags ? 'counter' : 'open';
      return `<tr data-row="${state}">${cells}</tr>`;
    })
    .join('');

  const keyText = block.letters.map((l) => `${letterChip(l)} ${esc(block.key[l]!.text)}`).join('; ');
  const caption = `Each case is one way things could be. ${block.rule ? 'The premise rules out the cases that break it: they are struck through.' : 'A premise rules out the cases that break it: they are struck through and stay out.'} <span class="cases-key">${keyText}</span>`;
  let verdict = '';
  if (flags && conclusion) {
    const invalid = casesInvalid(block);
    verdict = `<p class="${cls(`world-verdict ${invalid ? 'world-invalid' : 'world-valid'}`, vstep)}"><span aria-hidden="true">${invalid ? '✗' : '✓'} </span>${
      invalid ? 'The conclusion is false in a case the premises leave open: invalid' : 'The conclusion is true in every case the premises leave open: valid'
    }</p>`;
  }
  return `<figure class="argmap world cases${rows.length > 4 ? ' cases-many' : ''}"><table class="world-table"><caption>${upper(caption)}</caption><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>${verdict}</figure>`;
}
