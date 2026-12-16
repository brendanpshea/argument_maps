import { esc } from '../diagram/svg';
import {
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
 * The ```world block of a deck (see decks/README.md): a truth table for an argument about groups. Each ROW is one
 * kind of possible world (a thing in some groups and not in others); the columns say, for that row, whether each
 * premise and the conclusion is true. A row with every premise true and the conclusion false is a counterexample.
 *
 *   A: whales | whale
 *   B: mammals | mammal
 *   x: Bessie the cow                          (optional: without it the rows are about "a thing")
 *   premises: All A are B @1 | x is a B @2
 *   so: x is an A @3
 *   examples: A B: a blue whale | B: a cow | : a pebble     (optional: an example thing for some rows)
 *   verdict: off                               (hide the "counterexample" flags and the verdict)
 *
 * Every row is one region of the matching Venn diagram. "All A are B" is false in the rows A-and-not-B (the region
 * a Venn diagram shades), "No A are B" in the rows A-and-B.
 */
export interface WorldBlock {
  groups: GroupId[];
  names: Names;
  hasX: boolean;
  premises: { statement: Statement; step: number }[];
  conclusion?: { statement: Statement; step: number };
  /** An example thing for some rows, keyed by the row's region ("A&B", "B", "out"). */
  examples: Record<Region, string>;
  verdict: boolean;
}

const stepOf = (text: string): { text: string; step: number } => {
  const m = text.match(/(?:^|\s)@(\d+)\s*$/);
  return m ? { text: text.slice(0, m.index).trim(), step: Math.max(1, Number(m[1])) } : { text: text.trim(), step: 1 };
};

const readStatement = (text: string, where: string, errors: string[]): Statement | null => {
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
  const block: WorldBlock = { groups: [], names: { plural: {}, singular: {} }, hasX: false, premises: [], examples: {}, verdict: true };
  let sawPremises = false;
  const exampleLines: { where: string; text: string }[] = [];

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
        const { text, step } = stepOf(item);
        const statement = readStatement(text, where, errors);
        if (statement) block.premises.push({ statement, step });
      }
    } else if ((m = line.match(/^so\s*:\s*(.*)$/i))) {
      const { text, step } = stepOf(m[1]);
      if (block.conclusion) errors.push(`${where}: only one "so:" line`);
      else {
        const statement = readStatement(text, where, errors);
        if (statement) block.conclusion = { statement, step };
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
      errors.push(`${where}: expected "A: name", "x: name", "premises: All A are B | x is an A", "so: …", "examples: A B: a blue whale | : a pebble" or "verdict: off", got "${raw.trim()}"`);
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

  if (!errors.length && block.conclusion) {
    const argument: Argument = { premises: block.premises.map((p) => p.statement), conclusion: block.conclusion.statement };
    const rows = worldRows(block);
    const byTable = rows.some((r) => r.kind === 'counter');
    const byChecker = checkValidity(argument).kind === 'invalid';
    if (byTable !== byChecker) {
      errors.push(
        `the table says ${byTable ? 'invalid' : 'valid'} but the validity checker says ${byChecker ? 'invalid' : 'valid'}: a table of single rows cannot show this argument (it may mix a claim about x with a claim about every member of a group, or its premises leave a group empty); use a venn picture`,
      );
    }
  }
  return { block: errors.length ? undefined : block, errors };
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
  const n = block.groups.length;
  const ordered: Region[] = [];
  for (let mask = (1 << n) - 1; mask >= 0; mask--) ordered.push(regionName(block.groups.filter((_, i) => mask & (1 << (n - 1 - i)))));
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
// Drawing

const an = (word: string) => (/^[aeiou]/i.test(word) ? 'an' : 'a');

const lineText = (s: Statement, conclusion: boolean, names: Names) => {
  const text = statementText(s, names);
  return conclusion === !mentionsX(s) ? text.replace(/^./, (c) => (conclusion ? c.toLowerCase() : c.toUpperCase())) : text;
};

/** The step at which the verdict (and the row flags) appear: the conclusion's click, or the last premise's. */
export const verdictStep = (block: WorldBlock): number => block.conclusion?.step ?? Math.max(1, ...block.premises.map((p) => p.step));

export function renderWorldFigure(block: WorldBlock): string {
  const rows = worldRows(block);
  const frag = (n: number) => (n > 1 ? ` fragment" data-fragment-index="${n}` : '');
  const cls = (base: string, n: number) => `${base}${frag(n)}`;
  const x = block.names.x ?? 'a thing';
  const hasExamples = Object.keys(block.examples).length > 0;
  const mark = (ok: boolean) => (ok ? '<span aria-hidden="true">✓</span><span class="visually-hidden">true</span>' : '<span aria-hidden="true">✗</span><span class="visually-hidden">false</span>');
  const vstep = verdictStep(block);
  const flags = block.verdict && (block.conclusion || rows.some((r) => r.kind === 'out'));

  const head = [
    ...block.groups.map((g) => {
      const one = block.names.singular?.[g];
      const label = one ? `${an(one)} ${one}?` : `in the ${block.names.plural[g]}?`;
      return `<th scope="col" class="world-group">${esc(label)}</th>`;
    }),
    ...block.premises.map((p) => `<th scope="col" class="${cls('world-stmt', p.step)}">${esc(lineText(p.statement, false, block.names))}</th>`),
    ...(block.conclusion ? [`<th scope="col" class="${cls('world-stmt world-so', block.conclusion.step)}">So, ${esc(lineText(block.conclusion.statement, true, block.names))}</th>`] : []),
    ...(flags ? ['<th scope="col" class="world-flag-head"><span class="visually-hidden">Verdict for this row</span></th>'] : []),
    ...(hasExamples ? ['<th scope="col" class="world-eg">An example</th>'] : []),
  ].join('');

  const body = rows
    .map((r) => {
      const cells = [
        ...block.groups.map((g) => `<td class="world-in">${r.inside.includes(g) ? '<span aria-hidden="true">✓</span><span class="visually-hidden">yes</span>' : '<span aria-hidden="true">–</span><span class="visually-hidden">no</span>'}</td>`),
        ...block.premises.map((p, i) => `<td class="${cls(`world-tv ${r.premises[i] ? 'world-true' : 'world-false'}`, p.step)}">${mark(r.premises[i])}</td>`),
        ...(block.conclusion ? [`<td class="${cls(`world-tv world-so ${r.conclusion ? 'world-true' : 'world-false'}`, block.conclusion.step)}">${mark(!!r.conclusion)}</td>`] : []),
        ...(flags
          ? [`<td class="${cls('world-flag', vstep)}">${r.kind === 'counter' ? 'counterexample' : r.kind === 'out' ? 'ruled out' : ''}</td>`]
          : []),
        ...(hasExamples ? [`<td class="world-eg">${r.example ? esc(r.example) : ''}</td>`] : []),
      ].join('');
      return `<tr${flags ? ` data-row="${r.kind}"` : ''}>${cells}</tr>`;
    })
    .join('');

  const caption = `Each row is one way ${esc(x)} could be. ✓ means true, ✗ means false, in that row.`;
  let verdict = '';
  if (block.verdict && block.conclusion) {
    const invalid = worldInvalid(block);
    verdict = `<p class="${cls(`world-verdict ${invalid ? 'world-invalid' : 'world-valid'}`, vstep)}"><span aria-hidden="true">${invalid ? '✗' : '✓'} </span>${
      invalid ? 'A row with every premise true and the conclusion false: invalid' : 'No row has every premise true and the conclusion false: valid'
    }</p>`;
  }
  return `<figure class="argmap world"><table class="world-table"><caption>${caption}</caption><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>${verdict}</figure>`;
}
