import { esc } from '../diagram/svg';
import {
  caseOrder,
  checkValidity,
  groupsInStatement,
  isProbably,
  mentionsX,
  parseStatement,
  regionName,
  regionsFor,
  statementText,
  truth,
  type Argument,
  type GroupId,
  type Names,
  type Picture,
  type Region,
  type Statement,
} from './model';

/**
 * The ```world block of a deck (see decks/README.md): the method of counterexample as a table of CASES. Each row is one case, one way a
 * thing could be in or out of the groups, named in words. Each premise rules out the cases that break it (they are struck through and
 * stay struck); of the cases left, the conclusion is true or false, and a case where it is false is a counterexample.
 *
 *   A: things with peanuts | thing with peanuts
 *   B: things banned from the sale | thing banned from the sale
 *   x: James's tray of oat bars                (optional: without it the cases are about "a thing")
 *   cases: A: peanuts / no peanuts | B: banned / not banned     (optional words for each case; else made from the singular names)
 *   premises: All A are B @1 | x is not an A "The tray has no peanuts" @2     (a quoted sentence replaces the generated header)
 *   so: x is not a B @3
 *   examples: A B: a blue whale | B: a cow | : a pebble          (optional: an example thing for some cases)
 *   verdict: off                               (no "a counterexample" wording, highlight or verdict line)
 *
 * Every case is one region of the matching Venn diagram, numbered the same way (see `caseOrder`: 1 in all, then ... the last in none).
 * "All A are B" rules out the cases A-and-not-B (the region a Venn diagram shades), "No A are B" the cases A-and-B.
 */
export interface WorldBlock {
  groups: GroupId[];
  names: Names;
  hasX: boolean;
  premises: { statement: Statement; step: number; text?: string }[];
  conclusion?: { statement: Statement; step: number; text?: string };
  /** An example thing for some cases, keyed by the case's region ("A&B", "B", "out"). */
  examples: Record<Region, string>;
  /** The words for being in / not in each group, in a case's name ("peanuts" / "no peanuts"). */
  cases: Partial<Record<GroupId, [string, string]>>;
  verdict: boolean;
}

const stepOf = (text: string): { text: string; step: number } => {
  const m = text.match(/(?:^|\s)@(\d+)\s*$/);
  return m ? { text: text.slice(0, m.index).trim(), step: Math.max(1, Number(m[1])) } : { text: text.trim(), step: 1 };
};

/** A statement, then an optional ordinary wording in quotes: `All A are B "Everything with peanuts is banned"`. */
const quoted = (text: string): { text: string; words?: string } => {
  const m = text.match(/^(.*?)\s*["\u201c]([^"\u201d]*)["\u201d]\s*$/);
  return m ? { text: m[1].trim(), words: m[2].trim() || undefined } : { text: text.trim() };
};

export const readStatement = (text: string, where: string, errors: string[]): Statement | null => {
  const s = parseStatement(text);
  if (!s) {
    errors.push(`${where}: cannot read the statement "${text}" (a world block takes "All A are B", "No A are B", "x is an A" or "x is not an A")`);
    return null;
  }
  if (s.kind === 'some' || s.kind === 'someNot' || s.kind === 'most') {
    errors.push(`${where}: "${text}" cannot be a column of a world table; "Some" and "Most" belong in a groups (count) picture`);
    return null;
  }
  if (isProbably(s)) {
    errors.push(`${where}: "${text}" is about likelihood, which a world table cannot show; use a groups (count) picture`);
    return null;
  }
  return s;
};

export function parseWorld(source: string): { block?: WorldBlock; errors: string[] } {
  const errors: string[] = [];
  const block: WorldBlock = { groups: [], names: { plural: {}, singular: {} }, hasX: false, premises: [], examples: {}, cases: {}, verdict: true };
  let sawPremises = false;
  const exampleLines: { where: string; text: string }[] = [];
  const caseLines: { where: string; text: string }[] = [];

  source.split('\n').forEach((raw, i) => {
    const line = raw.trim();
    if (!line || line.startsWith('#') || line.startsWith('//')) return;
    const where = `line ${i + 1}`;
    let m: RegExpMatchArray | null;
    if ((m = line.match(/^verdict\s*:\s*(.*)$/i))) {
      const value = m[1].trim().toLowerCase();
      if (value !== 'on' && value !== 'off') errors.push(`${where}: "verdict:" is "on" or "off"`);
      else block.verdict = value === 'on';
    } else if ((m = line.match(/^labels\s*:\s*(.*)$/i))) {
      // Accepted and ignored, so a block can be switched between venn and world.
    } else if ((m = line.match(/^cases\s*:\s*(.*)$/i))) {
      caseLines.push({ where, text: m[1] });
    } else if ((m = line.match(/^examples\s*:\s*(.*)$/i))) {
      exampleLines.push({ where, text: m[1] });
    } else if ((m = line.match(/^([ABC])\s*:\s*(.*)$/))) {
      const g = m[1] as GroupId;
      const [plural, singular] = m[2].split('|').map((t) => t.trim());
      if (!plural) errors.push(`${where}: group ${g} has no name`);
      else if (block.groups.includes(g)) errors.push(`${where}: group ${g} is defined twice`);
      else {
        block.groups.push(g);
        block.names.plural[g] = plural;
        if (singular) block.names.singular![g] = singular;
      }
    } else if ((m = line.match(/^premises\s*:\s*(.*)$/i))) {
      sawPremises = true;
      for (const item of m[1].split('|')) {
        if (!item.trim()) continue;
        const { text: rest, step } = stepOf(item);
        const { text, words } = quoted(rest);
        const statement = readStatement(text, where, errors);
        if (statement) block.premises.push({ statement, step, text: words });
      }
    } else if ((m = line.match(/^so\s*:\s*(.*)$/i))) {
      const { text: rest, step } = stepOf(m[1]);
      const { text, words } = quoted(rest);
      if (block.conclusion) errors.push(`${where}: only one "so:" line`);
      else {
        const statement = readStatement(text, where, errors);
        if (statement) block.conclusion = { statement, step, text: words };
      }
    } else if ((m = line.match(/^x\s*:\s*(.*)$/))) {
      if (!m[1].trim()) errors.push(`${where}: x has no name`);
      else if (block.hasX) errors.push(`${where}: x is defined twice`);
      else {
        block.hasX = true;
        block.names.x = m[1].trim();
      }
    } else if (/^things\s*:/i.test(line) || /^(dots|x\s+in)\s*:/i.test(line)) {
      errors.push(`${where}: "${line}" is not part of a world block: the rows are computed (one for each way a thing could be in or out of the groups)`);
    } else {
      errors.push(`${where}: expected "A: name", "x: name", "cases: A: peanuts / no peanuts", "premises: All A are B | x is an A", "so: …", "examples: A B: a blue whale | : a pebble" or "verdict: off", got "${raw.trim()}"`);
    }
  });

  block.groups.sort();
  if (!block.groups.length) errors.push('the table needs at least one group (write "A: cats")');
  if (!sawPremises || !block.premises.length) {
    if (!errors.length) errors.push('add a "premises:" line (for example "premises: All A are B | x is an A")');
  }
  const all = [...block.premises.map((p) => p.statement), ...(block.conclusion ? [block.conclusion.statement] : [])];
  for (const s of all) {
    for (const g of groupsInStatement(s)) if (!block.groups.includes(g)) errors.push(`"${statementText(s, { plural: {} })}" uses group ${g}, which the table does not have`);
    if (mentionsX(s) && !block.hasX) errors.push(`"${statementText(s, { plural: {} })}" is about x, but the table has no "x: name" line`);
  }
  if (block.hasX && !all.some(mentionsX)) errors.push('x is declared, but no statement is about x');

  // cases: "A: peanuts / no peanuts | B: banned / not banned"
  for (const { where, text } of caseLines) {
    for (const item of text.split('|')) {
      if (!item.trim()) continue;
      const m = item.match(/^\s*([ABC])\s*:\s*(.+?)\s*\/\s*(.+?)\s*$/);
      if (!m) errors.push(`${where}: cannot read the cases "${item.trim()}" (write "A: peanuts / no peanuts": the words for being in the group, a slash, the words for being out)`);
      else if (!block.groups.includes(m[1] as GroupId)) errors.push(`${where}: cases for group ${m[1]}, which the table does not have`);
      else if (block.cases[m[1] as GroupId]) errors.push(`${where}: cases for group ${m[1]} are given twice`);
      else block.cases[m[1] as GroupId] = [m[2], m[3]];
    }
  }
  // examples: "A B: a blue whale | B: a cow | : a pebble"
  for (const { where, text } of exampleLines) {
    for (const item of text.split('|')) {
      if (!item.trim()) continue;
      const m = item.match(/^\s*([ABC\s]*):\s*(.+?)\s*$/);
      if (!m) {
        errors.push(`${where}: cannot read the example "${item.trim()}" (write the letters it is in, a colon, then the example: "A B: a blue whale"; no letters for "in none")`);
        continue;
      }
      const letters = m[1].split(/\s+/).filter(Boolean) as GroupId[];
      if (!letters.every((l) => block.groups.includes(l)) || new Set(letters).size !== letters.length) {
        errors.push(`${where}: the example "${item.trim()}" names a group the table does not have (or names one twice)`);
        continue;
      }
      const region = regionName(letters);
      if (block.examples[region]) errors.push(`${where}: two examples for the same row (${letters.join(' ') || 'in none'})`);
      else block.examples[region] = m[2];
    }
  }

  if (!errors.length) {
    const crossCheck = worldCrossCheck(block);
    if (crossCheck) errors.push(crossCheck);
  }
  return { block: errors.length ? undefined : block, errors };
}

/**
 * The deck block's own cross-check, shared with the `task: world` step: the table of single rows must agree with the validity
 * checker. Returns the error message, or null when they agree (or there is no conclusion to judge).
 */
export function worldCrossCheck(block: WorldBlock): string | null {
  if (!block.conclusion) return null;
  const argument: Argument = { premises: block.premises.map((p) => p.statement), conclusion: block.conclusion.statement };
  const byTable = worldRows(block).some((r) => r.kind === 'counter');
  const byChecker = checkValidity(argument).kind === 'invalid';
  if (byTable === byChecker) return null;
  return `the table says ${byTable ? 'invalid' : 'valid'} but the validity checker says ${byChecker ? 'invalid' : 'valid'}: a table of single rows cannot show this argument (it may mix a claim about x with a claim about every member of a group, or its premises leave a group empty); use a venn picture`;
}

// ---------------------------------------------------------------------------------------------
// The rows

export interface WorldRow {
  region: Region;
  /** The groups this row's thing is in. */
  inside: GroupId[];
  /** Is each premise true in this world, in order. */
  premises: boolean[];
  /** Is the conclusion true here (undefined without a conclusion). */
  conclusion?: boolean;
  /** counter: every premise true, conclusion false; out: some premise false; fine: the rest. */
  kind: 'counter' | 'out' | 'fine';
  example?: string;
}

/** The world a row stands for: one thing in that region (and x, if there is an x, is that thing). */
const worldOf = (block: WorldBlock, region: Region): Picture => ({ groups: [...block.groups], dots: { [region]: 1 }, x: block.hasX ? region : undefined });

/** Every combination of in and out, "in all" first and "in none" last. */
export function worldRows(block: WorldBlock): WorldRow[] {
  const regions = regionsFor(block.groups);
  const ordered = caseOrder(block.groups);
  return ordered.filter((r) => regions.includes(r)).map((region) => {
    const world = worldOf(block, region);
    const premises = block.premises.map((p) => truth(p.statement, world));
    const conclusion = block.conclusion ? truth(block.conclusion.statement, world) : undefined;
    const kind = !premises.every(Boolean) ? 'out' : conclusion === false ? 'counter' : 'fine';
    return { region, inside: region === 'out' ? [] : (region.split('&') as GroupId[]), premises, conclusion, kind, example: block.examples[region] };
  });
}

/** Does the table show the argument invalid (some row has every premise true and the conclusion false)? */
export const worldInvalid = (block: WorldBlock): boolean => worldRows(block).some((r) => r.kind === 'counter');

// ---------------------------------------------------------------------------------------------
// Words

const an = (word: string) => (/^[aeiou]/i.test(word) ? 'an' : 'a');
const upper = (t: string) => t.replace(/^./, (c) => c.toUpperCase());

/** The words for a group being in or out of a case: the author's `cases:`, else "a thing with peanuts" / "not a thing with peanuts". */
export function caseWord(block: Pick<WorldBlock, 'cases' | 'names'>, g: GroupId, inside: boolean): string {
  const given = block.cases[g];
  if (given) return given[inside ? 0 : 1];
  const one = block.names.singular?.[g];
  const phrase = one ? `${an(one)} ${one}` : `one of the ${block.names.plural[g] ?? g}`;
  return inside ? phrase : `not ${phrase}`;
}

/** A case in words: "peanuts, banned" or "a thing with peanuts, not a thing banned from the sale". */
export const caseWords = (block: Pick<WorldBlock, 'cases' | 'names' | 'groups'>, row: Pick<WorldRow, 'inside'>): string => block.groups.map((g) => caseWord(block, g, row.inside.includes(g))).join(', ');

/** A statement as a column header or in a message: the author's ordinary wording, else the generated sentence. */
export const headerText = (item: { statement: Statement; text?: string }, names: Names): string => item.text ?? upper(statementText(item.statement, names));

/** The step at which the verdict (and the highlight) appear: the conclusion's click, or the last premise's. */
export const verdictStep = (block: WorldBlock): number => block.conclusion?.step ?? Math.max(1, ...block.premises.map((p) => p.step));

/** The click at which a case is struck out: the first premise that rules it out. Null if no premise does. */
export function strikeStep(block: WorldBlock, row: WorldRow): number | null {
  const steps = block.premises.flatMap((p, i) => (row.premises[i] ? [] : [p.step]));
  return steps.length ? Math.min(...steps) : null;
}

// ---------------------------------------------------------------------------------------------
// Drawing

export function renderWorldFigure(block: WorldBlock): string {
  const rows = worldRows(block);
  const frag = (n: number) => (n > 1 ? ` fragment" data-fragment-index="${n}` : '');
  const cls = (base: string, n: number) => `${base}${frag(n)}`;
  const x = block.names.x ?? 'a thing';
  const hasExamples = Object.keys(block.examples).length > 0;
  const lastPremise = Math.max(1, ...block.premises.map((p) => p.step));
  const vstep = verdictStep(block);
  const flags = block.verdict && !!block.conclusion;

  const head = [
    '<th scope="col" class="world-case-head">Case</th>',
    ...block.premises.map((p, i) => `<th scope="col" class="${cls('world-prem', p.step)}">Premise ${i + 1}: ${esc(headerText(p, block.names))}</th>`),
    `<th scope="col" class="${cls('world-open-head', lastPremise)}">Still possible?</th>`,
    ...(block.conclusion ? [`<th scope="col" class="${cls('world-concl-head', block.conclusion.step)}">Conclusion: ${esc(headerText(block.conclusion, block.names))}</th>`] : []),
  ].join('');

  const body = rows
    .map((r, i) => {
      const strike = strikeStep(block, r);
      const example = r.example ? `<span class="world-eg">${esc(r.example)}</span>` : '';
      const mark = strike !== null ? `<span class="${cls('world-mark', strike)}" aria-hidden="true"></span>` : '';
      const cells = [
        `<th scope="row" class="world-case"><span class="world-case-text"><span class="world-num">${i + 1}.</span> ${esc(caseWords(block, r))}</span>${example}${mark}</th>`,
        ...block.premises.map((p, k) => `<td class="${cls(`world-prem-cell ${r.premises[k] ? 'world-fits' : 'world-ruled'}`, p.step)}">${r.premises[k] ? 'fits' : 'ruled out'}</td>`),
        `<td class="${cls(`world-open-cell ${r.kind === 'out' ? 'world-no' : 'world-yes'}`, lastPremise)}">${r.kind === 'out' ? 'no' : 'yes'}</td>`,
        ...(block.conclusion
          ? [
              `<td class="${cls(`world-concl-cell ${r.kind === 'out' ? 'world-blank' : r.conclusion ? 'world-true' : 'world-false'}`, block.conclusion.step)}">${
                r.kind === 'out' ? '' : r.conclusion ? 'true' : flags ? 'false: a counterexample' : 'false'
              }</td>`,
            ]
          : []),
      ].join('');
      const state = r.kind === 'out' ? 'out' : r.kind === 'counter' && flags ? 'counter' : 'open';
      return `<tr data-row="${state}">${cells}</tr>`;
    })
    .join('');

  const caption = `Each case is one way ${esc(x)} could be. A premise rules out the cases that break it: they are struck through and stay out.${hasExamples ? ' The example under a case is one thing of that kind.' : ''}`;
  let verdict = '';
  if (flags) {
    const invalid = worldInvalid(block);
    verdict = `<p class="${cls(`world-verdict ${invalid ? 'world-invalid' : 'world-valid'}`, vstep)}"><span aria-hidden="true">${invalid ? '✗' : '✓'} </span>${
      invalid ? 'The conclusion is false in a case the premises leave open: invalid' : 'The conclusion is true in every case the premises leave open: valid'
    }</p>`;
  }
  return `<figure class="argmap world"><table class="world-table"><caption>${caption}</caption><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>${verdict}</figure>`;
}
