import {
  describeRegion,
  emptyGroups,
  GROUP_IDS,
  groupsInStatement,
  isProbably,
  likelihood,
  mentionsX,
  parseRegion,
  parseStatement,
  regionsFor,
  statementText,
  truth,
  type GroupId,
  type Names,
  type Picture,
  type Region,
  type Statement,
} from './model';

/**
 * The ```groups block of a deck (see decks/README.md):
 *
 *   A: cats | cat            a group, with its name (and, optionally, the singular, for "Dinah is a cat")
 *   x: Dinah                 the individual
 *   dots: A&B 3, B 4 @2      dots in a region (`out` is outside every circle); @n reveals them on click n
 *   x in: A&B @3             where x is (appears on click 3)
 *   x in: A&B, then A @2     x moves to A on click 2 (any number of `then REGION @n` steps)
 *   say: All A are B | x is an A | so: x is a B @4     statements to print under the picture, each marked ✓ or ✗
 *   tidy                     draw a circle inside another (or two apart) when the dots allow
 */
export interface GroupsBlock {
  groups: GroupId[];
  names: Names;
  hasX: boolean;
  dots: { region: Region; count: number; step: number }[];
  xIn?: { region: Region; step: number };
  /** Later places x moves to: `then A @2`. Each has the click it happens on. */
  xThen: { region: Region; step: number }[];
  say: { statement: Statement; step: number; conclusion: boolean }[];
  tidy: boolean;
}

/** More dots than this in one picture is not a picture anyone reads at a glance. */
export const MAX_DOTS = 100;

const stepOf = (text: string): { text: string; step: number } => {
  const m = text.match(/(?:^|\s)@(\d+)\s*$/);
  return m ? { text: text.slice(0, m.index).trim(), step: Math.max(1, Number(m[1])) } : { text: text.trim(), step: 1 };
};

export function parseGroups(source: string): { block?: GroupsBlock; errors: string[] } {
  const errors: string[] = [];
  const block: GroupsBlock = { groups: [], names: { plural: {}, singular: {} }, hasX: false, dots: [], say: [], tidy: false, xThen: [] };
  const seenDots = new Set<Region>();
  let sawDots = false;

  source.split('\n').forEach((raw, i) => {
    const line = raw.trim();
    if (!line || line.startsWith('#') || line.startsWith('//')) return;
    const where = `line ${i + 1}`;
    let m: RegExpMatchArray | null;

    if (/^tidy$/i.test(line)) {
      block.tidy = true;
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
    } else if ((m = line.match(/^x\s+in\s*:\s*(.*)$/i))) {
      const [first, ...later] = m[1].split(',');
      const { text, step } = stepOf(first);
      if (block.xIn) errors.push(`${where}: "x in:" appears twice`);
      else {
        block.xIn = { region: text, step };
        for (const part of later) {
          const t = part.trim().match(/^then\s+(.+?)\s+@(\d+)$/i);
          if (!t) errors.push(`${where}: cannot read "${part.trim()}" (a move is written "then A @2": the region, then the click)`);
          else block.xThen.push({ region: t[1], step: Number(t[2]) });
        }
      }
    } else if ((m = line.match(/^x\s*:\s*(.*)$/))) {
      if (!m[1].trim()) errors.push(`${where}: x has no name`);
      else if (block.hasX) errors.push(`${where}: x is defined twice`);
      else {
        block.hasX = true;
        block.names.x = m[1].trim();
      }
    } else if ((m = line.match(/^dots\s*:\s*(.*)$/i))) {
      sawDots = true;
      for (const entry of m[1].split(',')) {
        if (!entry.trim()) continue;
        const { text, step } = stepOf(entry);
        const e = text.match(/^(.+?)\s+(\d+)$/);
        if (!e) {
          errors.push(`${where}: cannot read dots "${entry.trim()}" (write a region and a number, like "A&B 3")`);
          continue;
        }
        // Regions are checked against the groups once all lines are read.
        block.dots.push({ region: e[1], count: Number(e[2]), step });
      }
    } else if ((m = line.match(/^say\s*:\s*(.*)$/i))) {
      for (const item of m[1].split('|')) {
        if (!item.trim()) continue;
        let { text, step } = stepOf(item);
        const so = text.match(/^so\s*:\s*(.*)$/i);
        if (so) text = so[1].trim();
        const statement = parseStatement(text);
        if (!statement) errors.push(`${where}: cannot read the statement "${text}" (use "All A are B", "No A are B", "Some A are B", "Some A are not B", "Most A are B", "x is an A" or "x is not an A")`);
        else block.say.push({ statement, step, conclusion: !!so });
      }
    } else {
      errors.push(`${where}: expected "A: name", "x: name", "dots: A&B 3, B 4", "x in: A&B", "say: …" or "tidy", got "${raw.trim()}"`);
    }
  });

  if (!block.groups.length) errors.push('the picture needs at least one group (write "A: cats")');
  block.groups.sort();
  if (block.groups.length > GROUP_IDS.length) errors.push('at most three groups');

  // Regions in `dots:` and `x in:` must be made of declared groups.
  const regions = new Set(regionsFor(block.groups));
  block.dots = block.dots.flatMap((d) => {
    const region = parseRegion(d.region, block.groups);
    if (!region || !regions.has(region)) {
      errors.push(`dots: "${d.region}" is not a region of this picture (use ${[...regions].join(', ')})`);
      return [];
    }
    if (seenDots.has(region)) errors.push(`dots: region ${region} is listed twice`);
    seenDots.add(region);
    return [{ ...d, region }];
  });
  if (block.dots.reduce((n, d) => n + d.count, 0) > MAX_DOTS) errors.push(`more than ${MAX_DOTS} dots`);
  if (!sawDots) errors.push('add a "dots:" line (for example "dots: A&B 3, B 4")');
  if (block.xIn) {
    if (!block.hasX) errors.push('"x in:" needs an "x: name" line');
    else {
      const region = parseRegion(block.xIn.region, block.groups);
      if (!region) errors.push(`x in: "${block.xIn.region}" is not a region of this picture (use ${[...regions].join(', ')})`);
      else block.xIn.region = region;
      let from = block.xIn.step;
      block.xThen = block.xThen.flatMap((t) => {
        const r = parseRegion(t.region, block.groups);
        if (!r) {
          errors.push(`x in: "then ${t.region}" is not a region of this picture (use ${[...regions].join(', ')})`);
          return [];
        }
        if (t.step <= from) errors.push(`x in: "then ${t.region} @${t.step}" must come on a later click than the one before it (click ${from})`);
        from = t.step;
        return [{ region: r, step: t.step }];
      });
    }
  } else if (block.hasX) errors.push('x is declared, so say where x is with "x in: A&B"');

  for (const s of block.say) {
    for (const g of groupsInStatement(s.statement))
      if (!block.groups.includes(g)) errors.push(`say: "${statementText(s.statement, { plural: {} })}" uses group ${g}, which the picture does not have`);
    if (mentionsX(s.statement) && !block.hasX) errors.push(`say: "${statementText(s.statement, { plural: {} })}" is about x, but the picture has no x`);
  }
  if (block.say.filter((s) => s.conclusion).length > 1) errors.push('say: only one statement can follow "so:"');

  if (!errors.length) {
    // Every state of the picture (x in each place it moves to) must be acceptable.
    const states = xStates(block);
    for (let i = 0; i < Math.max(1, states.length); i++) {
      const empty = emptyGroups(pictureOf(block, i));
      if (empty.length) errors.push(`Put at least one dot in each group (nothing is in ${empty.map((g) => block.names.plural[g] ?? g).join(' or ')}${i ? `, once x has moved to ${states[i].region}` : ''})`);
    }
  }
  return { block: errors.length ? undefined : block, errors };
}

/**
 * Where x is over the clicks: its first place (from the click `x in:` gives it) and each move, with the
 * click each place is shown from and the click it is replaced on (`until`, absent for the last).
 */
export function xStates(block: GroupsBlock): { region: Region; from: number; until?: number }[] {
  if (!block.hasX || !block.xIn) return [];
  const all = [block.xIn, ...block.xThen];
  return all.map((st, i) => ({ region: st.region, from: st.step, until: all[i + 1]?.step }));
}

/** The picture the block describes, with x in its `state`th place (0 = where it starts). */
export function pictureOf(block: GroupsBlock, state = 0): Picture {
  const dots: Record<Region, number> = {};
  for (const d of block.dots) if (d.count) dots[d.region] = d.count;
  return { groups: block.groups, dots, x: block.hasX ? xStates(block)[state]?.region : undefined };
}

export const dotWord = (n: number) => (n === 1 ? '1 dot' : n === 0 ? 'no dots' : `${n} dots`);

/** A plain-text description of the picture for screen readers: every region and its count, and x. */
export function describeGroups(block: GroupsBlock, layout?: string): string {
  const p = pictureOf(block);
  const names = block.names;
  const parts = [`Groups and dots. Groups: ${block.groups.map((g) => names.plural[g] ?? g).join(', ')}.`];
  if (layout) parts.push(layout);
  for (const r of regionsFor(block.groups)) parts.push(`${describeRegion(r, block.groups, names).replace(/^./, (c) => c.toUpperCase())}: ${dotWord(p.dots[r] ?? 0)}.`);
  if (block.hasX && p.x) parts.push(`${names.x} (drawn as a diamond) is ${describeRegion(p.x, block.groups, names)}.`);
  for (const st of xStates(block).slice(1)) parts.push(`On click ${st.from - 1 || 1} ${names.x} moves, and is then ${describeRegion(st.region, block.groups, names)}.`);
  return parts.join(' ');
}

/**
 * The statements under the picture, with each one's mark worked out from the picture: `marks` has one
 * entry per place x can be (a single entry unless x moves): 'true' (✓), 'false' (✗) or 'likely' (≈, for a
 * "probably" statement, which has no truth value). `true` is the first place's mark, as a boolean.
 * A "probably" statement also gets `tag`: "17 of 20", the count `likelihood` finds from the premise that
 * places x in a group (x itself not counted), if there is such a premise.
 */
export function sayLines(block: GroupsBlock) {
  const states = Math.max(1, xStates(block).length);
  return block.say.map((s) => {
    let text = statementText(s.statement, block.names);
    // "So, all cats are animals"; but "Dinah is a cat" starts with a capital however x's name was written.
    const first = s.conclusion === !mentionsX(s.statement) ? (c: string) => (s.conclusion ? c.toLowerCase() : c.toUpperCase()) : undefined;
    if (first) text = text.replace(/^./, first);
    const probably = isProbably(s.statement);
    const marks = Array.from({ length: states }, (_, i): 'true' | 'false' | 'likely' => (probably ? 'likely' : truth(s.statement, pictureOf(block, i)) ? 'true' : 'false'));
    const found = probably ? likelihood(s.statement, block.say.map((o) => o.statement), pictureOf(block)) : null;
    return { ...s, text, marks, true: marks[0] === 'true', likely: probably, tag: found ? `${found.count} of ${found.of}` : undefined };
  });
}
