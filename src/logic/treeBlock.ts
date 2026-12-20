import { esc } from '../diagram/svg';
import { formatFormula, parseFormula, negate, type Formula } from './formula';
import { formulaHtml, formulaWords, readLetterLine, splitBars, splitQuoted, type LetterKey } from './html';
import { argumentTree, counterexample, finishVerbose, lineOf, paths, ruleOf, startTree, verdict, type Path, type Tree } from './tree';

/**
 * The ```tree block of a deck (see decks/README.md): a truth tree grown one rule a click.
 *
 *   P: there is a leak under our road | there is no leak under our road
 *   Q: all our water bills go up
 *   premises: IF P THEN Q "If there were a leak, all our bills would go up" | Q "Our bills have gone up"
 *   so: P "So there is a leak"
 *   order: 1
 *   blanks: 5, 6
 *
 * Either `premises:` + `so:` (an argument: the block writes the line NOT (conclusion) itself) or `lines:` (a bare list of starting
 * lines). Options: `start: click` (premises on click 1, NOT the conclusion on click 2), `order:` (line numbers to break down first),
 * `stop: n` (end after n rule applications, no verdict), `verdict: off`, `rule: off` (no "from n" notes), `blanks:` (these lines
 * are empty boxes until the last click). The drawing is in `renderTreeFigure`; the tree itself is the engine in `./tree`.
 */
export interface TreeBlock {
  key: Record<string, LetterKey>;
  /** Starting lines, with the quoted ordinary wording shown beside each. */
  start: { formula: Formula; words?: string }[];
  argument: boolean;
  /** For an argument: the conclusion as written (the last starting line is NOT this). */
  conclusion?: Formula;
  order: number[];
  stop?: number;
  startOnClick: boolean;
  verdict: boolean;
  rule: boolean;
  blanks: number[];
  /** `key: show`: the letters drawn as a definition list beside the tree. */
  showKey: boolean;
  /** Captions for the tree's reveal steps (click 0 is the state before any click), in click order. */
  captions: { click: number; text: string }[];
}

const numbers = (text: string): number[] | null => {
  const parts = text.split(',').map((t) => t.trim());
  const nums = parts.map(Number);
  return parts.every(Boolean) && nums.every((n) => Number.isInteger(n) && n >= 1) ? nums : null;
};

export const MAX_TREE_LINES = 40;

export function parseTree(source: string): { block?: TreeBlock; errors: string[] } {
  const errors: string[] = [];
  const key: Record<string, LetterKey> = {};
  let premises: TreeBlock['start'] | undefined;
  let conclusion: { formula: Formula; words?: string } | undefined;
  let lines: TreeBlock['start'] | undefined;
  let order: number[] = [];
  let blanks: number[] = [];
  let stop: number | undefined;
  let startOnClick = false;
  let verdictOn: boolean | undefined;
  let rule = true;
  let showKey = false;
  const rawCaptions: { click?: number; text: string; where: string }[] = [];

  const readList = (text: string, where: string): TreeBlock['start'] => {
    const out: TreeBlock['start'] = [];
    for (const item of splitBars(text)) {
      if (!item) continue;
      const { text: t, words } = splitQuoted(item);
      const r = parseFormula(t);
      if (!r.formula) errors.push(`${where}: "${t}": ${r.error}`);
      else out.push({ formula: r.formula, words });
    }
    return out;
  };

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
    } else if ((m = line.match(/^premises\s*:\s*(.*)$/i))) {
      if (premises) errors.push(`${where}: only one "premises:" line`);
      else premises = readList(m[1], where);
    } else if ((m = line.match(/^so\s*:\s*(.*)$/i))) {
      const { text, words } = splitQuoted(m[1]);
      const r = parseFormula(text);
      if (conclusion) errors.push(`${where}: only one "so:" line`);
      else if (!r.formula) errors.push(`${where}: "${text}": ${r.error}`);
      else conclusion = { formula: r.formula, words };
    } else if ((m = line.match(/^lines\s*:\s*(.*)$/i))) {
      if (lines) errors.push(`${where}: only one "lines:" line`);
      else lines = readList(m[1], where);
    } else if ((m = line.match(/^key\s*:\s*(.*)$/i))) {
      const v = m[1].trim().toLowerCase();
      if (v === 'show') showKey = true;
      else if (v === 'off' || v === 'hide') showKey = false;
      else errors.push(`${where}: "key:" is "show" (or leave the line out)`);
    } else if ((m = line.match(/^step(?:\s+(\d+))?\s*:\s*(.*)$/i))) {
      if (!m[2].trim()) errors.push(`${where}: this step caption has no text`);
      else rawCaptions.push({ click: m[1] === undefined ? undefined : Number(m[1]), text: m[2].trim(), where });
    } else if ((m = line.match(/^(order|blanks)\s*:\s*(.*)$/i))) {
      const nums = numbers(m[2]);
      if (!nums) errors.push(`${where}: "${m[1].toLowerCase()}:" is a list of line numbers, like "${m[1].toLowerCase()}: 1, 3"`);
      else if (m[1].toLowerCase() === 'order') order = nums;
      else blanks = nums;
    } else if ((m = line.match(/^stop\s*:\s*(\d+)\s*$/i))) stop = Number(m[1]);
    else if ((m = line.match(/^start\s*:\s*(.*)$/i))) {
      if (m[1].trim().toLowerCase() === 'click') startOnClick = true;
      else errors.push(`${where}: "start:" is "click" (or leave the line out to show the starting lines at once)`);
    } else if ((m = line.match(/^(verdict|rule)\s*:\s*(.*)$/i))) {
      const v = m[2].trim().toLowerCase();
      if (v !== 'on' && v !== 'off') errors.push(`${where}: "${m[1].toLowerCase()}:" is "on" or "off"`);
      else if (m[1].toLowerCase() === 'verdict') verdictOn = v === 'on';
      else rule = v === 'on';
    } else errors.push(`${where}: expected a letter line ("P: words | denial"), "premises: IF P THEN Q | Q", "so: P", "lines: …", "order: 1, 2", "blanks: 5", "start: click", "stop: 2", "verdict: off", "rule: off", "key: show", "step: caption" or "step 3: caption", got "${raw.trim()}"`);
  });

  if (premises && lines) errors.push('give either "premises:" with "so:" (an argument) or "lines:" (starting lines), not both');
  else if (!premises && !lines) {
    if (!errors.length) errors.push('add "premises: … " and "so: …" (an argument) or "lines: …" (starting lines)');
  } else if (premises && !conclusion) errors.push('an argument needs a "so:" line for its conclusion');
  else if (lines && conclusion) errors.push('"so:" goes with "premises:"; a "lines:" tree has no conclusion');
  else if (premises && !premises.length && !errors.length) errors.push('"premises:" is empty');
  else if (lines && !lines.length && !errors.length) errors.push('"lines:" is empty');
  if (errors.length) return { errors };

  const argument = !!premises;
  const start = argument ? [...premises!, { formula: negate(conclusion!.formula), words: 'NOT the conclusion' }] : lines!;
  const block: TreeBlock = {
    key,
    start,
    argument,
    conclusion: conclusion?.formula,
    order,
    stop,
    startOnClick,
    verdict: verdictOn ?? stop === undefined,
    rule,
    blanks,
    showKey,
    captions: [],
  };

  // Build once to check everything the author wrote against the real tree.
  const { tree, problems } = growTree(block);
  errors.push(...problems);
  if (tree.lines.length > MAX_TREE_LINES) errors.push(`the tree has ${tree.lines.length} lines; more than ${MAX_TREE_LINES} will not fit a slide`);
  for (const b of blanks) if (b > tree.lines.length) errors.push(`"blanks:" names line ${b}, but the tree has only ${tree.lines.length} lines`);
  const used = new Set(start.flatMap((s) => formulaLetters(s.formula)));
  for (const l of used) if (block.verdict && Object.keys(key).length && !key[l]) errors.push(`the tree uses ${l}, which has no "${l}: words" line (add one for every letter, or none at all)`);
  if (showKey && !Object.keys(key).length) errors.push('"key: show" needs at least one letter line like "P: words | denial"');
  const last = lastClick(block, tree);
  let next = block.startOnClick ? 1 : 0;
  let prev = -1;
  for (const c of rawCaptions) {
    const click = c.click ?? next;
    if (click > last) errors.push(`${c.where}: step ${click} has no click: this tree has clicks ${block.startOnClick ? 1 : 0} to ${last}${last === 0 ? '' : ` (click ${last} is the last)`}`);
    else if (click <= prev) errors.push(`${c.where}: step ${click} comes after step ${prev}; captions go in click order, one to a click`);
    else block.captions.push({ click, text: c.text });
    prev = Math.max(prev, click);
    next = click + 1;
  }
  if (errors.length) return { errors };
  return { block, errors };
}

const formulaLetters = (f: Formula): string[] => {
  const out: string[] = [];
  const walk = (g: Formula) => {
    if (g.kind === 'letter') out.push(g.name);
    else if (g.kind === 'not') walk(g.a);
    else {
      walk(g.a);
      walk(g.b);
    }
  };
  walk(f);
  return out;
};

/** The tree this block draws: the starting lines, then the author's `order`, then the engine's own, up to `stop` applications. */
export function growTree(block: TreeBlock): { tree: Tree; problems: string[] } {
  const base = block.argument ? argumentTree(block.start.slice(0, -1).map((s) => s.formula), block.conclusion!) : startTree(block.start.map((s) => s.formula));
  const { tree, problems } = finishVerbose(base, block.order, block.stop ?? Infinity);
  return { tree, problems: problems.map((p) => `order: ${p}`) };
}

// ---------------------------------------------------------------------------------------------
// The clicks

interface Schedule {
  /** The click on which each line appears (0: from the start). */
  appear: number[];
  /** The click on which each line is checked off (0: never). */
  checked: number[];
  /** The click that shows the verdict and the blanks' answers (0: none). */
  last: number;
  /** The click on which each leaf's CLOSED or OPEN mark appears. */
  end: Map<number, number>;
}

/** The last click that shows anything: the verdict (or the blanks' answers), else the last rule. */
export function lastClick(block: TreeBlock, tree: Tree): number {
  const { appear, last, end } = schedule(block, tree);
  return Math.max(last, ...appear, ...end.values());
}

function schedule(block: TreeBlock, tree: Tree): Schedule {
  const startClicks = block.startOnClick ? (block.argument ? [...block.start.slice(0, -1).map(() => 1), 2] : block.start.map(() => 1)) : block.start.map(() => 0);
  const base = block.startOnClick ? (block.argument ? 2 : 1) : 0;
  const appear = tree.lines.map((l) => (l.n <= block.start.length ? startClicks[l.n - 1] : 0));
  const checked = tree.lines.map(() => 0);
  tree.steps.forEach((s, i) => {
    const click = base + i + 1;
    s.added.forEach((n) => (appear[n - 1] = click));
    checked[s.source - 1] = click;
  });
  const steps = tree.steps.length;
  const last = block.verdict || block.blanks.length ? base + steps + 1 : 0;
  const end = new Map<number, number>();
  for (const p of paths(tree)) {
    if (p.status === 'closed') end.set(p.leaf, Math.max(appear[p.clash![0] - 1], appear[p.clash![1] - 1]));
    else if (p.status === 'open') {
      const work = p.lines.filter((n) => ruleOf(lineOf(tree, n).formula));
      end.set(p.leaf, Math.max(appear[p.leaf - 1], ...work.map((n) => checked[n - 1])));
    }
  }
  return { appear, checked, last, end };
}

// ---------------------------------------------------------------------------------------------
// Words

const denialOf = (key: Record<string, LetterKey>, l: string) => key[l].denial ?? `it is not the case that ${key[l].text}`;

/** An open path in words from the key ("there is no leak; all our water bills go up") and as letters ("P is F, Q is T"). */
function cxText(tree: Tree, path: Path, key: Record<string, LetterKey>): { words?: string; letters: string } {
  const cx = counterexample(tree, path);
  const ls = tree.letters;
  const letters = ls.map((l) => `${l} is ${cx[l] === 'either' ? 'either T or F' : cx[l] ? 'T' : 'F'}`).join(', ');
  const keyed = ls.every((l) => key[l]);
  const words = keyed
    ? ls
        .filter((l) => cx[l] !== 'either')
        .map((l) => (cx[l] ? key[l].text : denialOf(key, l)))
        .join('; ')
    : undefined;
  return { words, letters };
}

// ---------------------------------------------------------------------------------------------
// Drawing

const fragAttr = (click: number) => (click > 0 ? ` fragment" data-fragment-index="${click}` : '');
const cls = (base: string, click: number) => `class="${base}${fragAttr(click)}"`;

/** The type sizes a tree is drawn at (as a multiple of the slide's text), largest first: it shrinks in steps, only when it must. */
export const TREE_SIZES = [
  { name: 'lg', scale: 0.95 },
  { name: 'md', scale: 0.86 },
  { name: 'sm', scale: 0.7 },
  { name: 'xs', scale: 0.6 },
  { name: 'xxs', scale: 0.5 },
] as const;
/** The room a tree has on a 1280-wide slide, in em of slide text, beside a heading (and a two-line passage, for the height). */
const ROOM = { width: 30.5, height: 14 };

/** An estimate of the tree's drawn width and height in em at scale 1 (a line is about 0.5em a character, plus its number, check and note). */
export function treeExtent(tree: Tree): { width: number; height: number } {
  const wide = (n: number): number => {
    const l = lineOf(tree, n);
    const own = formatFormula(l.formula).length * 0.5 + 3.6;
    if (!l.children.length) return Math.max(own, 4.6);
    if (l.children.length === 1) return Math.max(own, wide(l.children[0]));
    return Math.max(own, l.children.reduce((sum, c) => sum + wide(c), 0));
  };
  const ps = paths(tree);
  const rows = Math.max(...ps.map((p) => p.lines.length));
  const splits = Math.max(...ps.map((p) => p.lines.filter((n) => lineOf(tree, n).children.length > 1).length));
  const open = ps.some((p) => p.status === 'open');
  return { width: wide(1), height: rows * 1.25 + splits * 0.6 + 2.2 + (open ? 2 : 0) };
}

/** The share of the room a tree has when it sits in the right-hand column beside the key and captions. */
const SPLIT_WIDTH = 0.56;

export function treeSize(tree: Tree, split = false): (typeof TREE_SIZES)[number]['name'] {
  const { width, height } = treeExtent(tree);
  const room = split ? ROOM.width * SPLIT_WIDTH : ROOM.width;
  return (TREE_SIZES.find((s) => width * s.scale <= room && height * s.scale <= ROOM.height) ?? TREE_SIZES[TREE_SIZES.length - 1]).name;
}

export function renderTreeFigure(block: TreeBlock): string {
  const { tree } = growTree(block);
  const sch = schedule(block, tree);
  const ps = paths(tree);
  const blank = new Set(block.blanks);
  const final = sch.last;

  // Lines that clash on a closed path glow when the path closes.
  const clashMarks = new Map<number, number[]>();
  for (const p of ps) if (p.status === 'closed') for (const n of p.clash!) clashMarks.set(n, [...(clashMarks.get(n) ?? []), sch.end.get(p.leaf)!]);

  const lineHtml = (n: number): string => {
    const l = lineOf(tree, n);
    const startIdx = n <= block.start.length ? block.start[n - 1] : undefined;
    const isBlank = blank.has(n);
    const formula = isBlank
      ? `<span class="tl-f tl-blank"><span ${cls('tl-ft', final)}>${formulaHtml(l.formula)}</span></span>`
      : `<span class="tl-f">${formulaHtml(l.formula)}</span>`;
    const check = l.checked ? `<span ${cls('tl-check', sch.checked[n - 1])} aria-hidden="true">&#10003;</span>` : '';
    const from = block.rule && l.from ? `<span class="tl-from">from ${l.from}</span>` : '';
    const words = startIdx?.words ? `<span class="tl-words">${startIdx.words === 'NOT the conclusion' ? startIdx.words : `&ldquo;${esc(startIdx.words)}&rdquo;`}</span>` : '';
    const clash = (clashMarks.get(n) ?? []).map((c) => `<span ${cls('tl-clash', c)} aria-hidden="true"></span>`).join('');
    return `<div ${cls('tl', sch.appear[n - 1])}><span class="tl-num">${n}</span>${formula}${check}${from}${words}${clash}</div>`;
  };

  const endHtml = (leaf: number): string => {
    const p = ps.find((x) => x.leaf === leaf)!;
    if (p.status === 'closed') return `<div ${cls('tend tend-closed', sch.end.get(leaf)!)}>CLOSED</div>`;
    if (p.status === 'open' && block.verdict) {
      const cx = counterexample(tree, p);
      const short = tree.letters.filter((l) => cx[l] !== 'either').map((l) => `${l} is ${cx[l] ? 'T' : 'F'}`).join(', ');
      return `<div ${cls('tend tend-open', sch.end.get(leaf)!)}>OPEN${short ? `<span ${cls('tend-cx', final)}>${esc(short)}</span>` : ''}</div>`;
    }
    return '';
  };

  const nodeHtml = (n: number): string => {
    const l = lineOf(tree, n);
    const own = lineHtml(n);
    if (!l.children.length) return `${own}${endHtml(n)}`;
    if (l.children.length === 1) return `${own}${nodeHtml(l.children[0])}`;
    const arms = l.children.map((c) => `<div ${cls('tarm', sch.appear[c - 1])}>${nodeHtml(c)}</div>`).join('');
    const first = Math.min(...l.children.map((c) => sch.appear[c - 1]));
    return `${own}<div ${cls('tbr', first)}>${arms}</div>`;
  };

  // The verdict, and under it the way the starting lines can all be true (the counterexample, for an argument).
  let verdictHtml = '';
  const v = verdict(tree);
  if (block.verdict && v) {
    const text = block.argument
      ? v.valid
        ? 'Every path is CLOSED: valid'
        : 'A path is OPEN: invalid'
      : v.valid
        ? 'Every path is CLOSED: these lines cannot all be true'
        : 'A path is OPEN: these lines can all be true';
    const cxs = v.open.map((p) => cxText(tree, p, block.key));
    const seen = new Set<string>();
    const unique = cxs.filter((c) => (seen.has(c.letters) ? false : (seen.add(c.letters), true)));
    const cxHtml = unique
      .slice(0, 2)
      .map((c) => {
        const lead = block.argument ? 'Counterexample' : 'They can all be true when';
        return `<span class="tv-cx"><b>${lead}:</b> ${c.words ? `${esc(c.words)}. ` : ''}<span class="tv-letters">${esc(c.letters)}</span></span>`;
      })
      .join('') + (unique.length > 2 ? `<span class="tv-cx">(and ${unique.length - 2} more open path${unique.length === 3 ? '' : 's'}: see the tree)</span>` : '');
    verdictHtml = `<div ${cls(`tverdict ${v.valid ? 'tv-valid' : 'tv-invalid'}`, final)}><p class="tv-line">${text}</p>${cxHtml}</div>`;
  }

  const split = block.showKey || block.captions.length > 0;
  const size = treeSize(tree, split);
  const wide = ps.length > 1 ? ' tree-wide' : '';
  const treeHtml = `<div class="tree-body" aria-hidden="true"><div class="tn">${nodeHtml(1)}</div></div>${verdictHtml}`;
  if (!split) return `<figure class="argmap tree tree-${size}${wide}" role="group" aria-label="Truth tree">${treeHtml}${outline(block, tree)}</figure>`;
  // Two columns on a slide (key, then captions, on the left; tree and verdict on the right); stacked in the chapter and on a phone.
  const keyHtml = block.showKey
    ? `<dl class="tkey">${Object.entries(block.key)
        .map(([l, k]) => `<div class="tkey-row"><dt class="lt lt-${l}">${l}</dt><dd>${esc(k.text)}</dd></div>`)
        .join('')}</dl>`
    : '';
  const capsHtml = block.captions.length
    ? `<ol class="tsteps" aria-hidden="true">${block.captions.map((c) => `<li ${cls('tcap', c.click)}>${esc(c.text)}</li>`).join('')}</ol>`
    : '';
  return `<figure class="argmap tree tree-split tree-${size}${wide}${block.showKey ? ' tree-keyed' : ''}${capsHtml ? ' tree-captioned' : ''}" role="group" aria-label="Truth tree">${keyHtml}${capsHtml}<div class="tree-main">${treeHtml}</div>${outline(block, tree)}</figure>`;
}

/** The tree as a nested list for a screen reader (the drawn tree is hidden from it), final state. */
function outline(block: TreeBlock, tree: Tree): string {
  const ps = paths(tree);
  const item = (n: number): string => {
    const l = lineOf(tree, n);
    const say = [`Line ${n}: ${formulaWords(l.formula)}`];
    if (l.from) say.push(`from line ${l.from}`);
    if (l.checked) say.push('broken down');
    const base = block.start[n - 1];
    if (base?.words) say.push(base.words);
    let html = esc(say.join(', '));
    const kids = l.children;
    if (!kids.length) {
      const p = ps.find((x) => x.leaf === n)!;
      html += p.status === 'closed' ? `. This path is CLOSED (lines ${p.clash![0]} and ${p.clash![1]} contradict each other)` : p.status === 'open' ? '. This path is OPEN' : '';
    } else html += `<ul${kids.length > 1 ? ' aria-label="The path splits in two"' : ''}>${kids.map((k) => `<li>${item(k)}</li>`).join('')}</ul>`;
    return html;
  };
  const steps = block.captions.length ? `<ol class="visually-hidden" aria-label="Steps">${block.captions.map((c) => `<li>${esc(c.text)}</li>`).join('')}</ol>` : '';
  return `${steps}<ul class="visually-hidden"><li>${item(1)}</li></ul>`;
}

