import { esc, FONT, fragment, wrap } from '../diagram/svg';
import { during, INK, NAME_WRAPS, nameWidth, overlaps, pillBox, standardLayout, STROKE, X_LABEL_SIZE, X_LINE, X_SIZE, type Box, type Layout } from './draw';
import {
  caseOrder,
  describeRegion,
  GROUP_IDS,
  groupsInStatement,
  inGroup,
  isProbably,
  mentionsX,
  parseStatement,
  regionsFor,
  statementText,
  type Argument,
  type GroupId,
  type Names,
  type Region,
  type Statement,
} from './model';

/**
 * The ```venn block of a deck (see decks/README.md): a standard Venn diagram drawn from the premises of an
 * argument about groups. Authors place nothing; the picture is computed.
 *
 *   A: ferries on the winter timetable | ferry on the winter timetable
 *   B: ferries from Pier 2 | ferry from Pier 2
 *   C: ...                    (optional third group)
 *   x: the 7:10               (optional individual)
 *   premises: All A are B @1 | x is an A @2
 *   so: x is a B @3           (optional)
 *   labels: off               (no "empty" label in the first shaded region)
 *   verdict: off              (the conclusion without "shown in the picture: valid")
 *   numbers: on               (the case numbers of a world table, small in each region, to set the two side by side)
 *
 * "All A are B" shades (hatches) the part of A outside B, and "No A are B" the overlap: shaded means EMPTY.
 * "x is an A" is a mark for x: in the one region the premises leave for it, or, where they leave two or more,
 * on the line they share. The picture is a test of validity: the conclusion is "shown" if the diagram
 * already contains it (every region it needs empty is shaded; the mark lies wholly inside, or outside, the group).
 */
export interface VennBlock {
  groups: GroupId[];
  names: Names;
  hasX: boolean;
  premises: { statement: Statement; step: number }[];
  conclusion?: { statement: Statement; step: number };
  labels: boolean;
  verdict: boolean;
  /** Print each region's case number (as in a world table) in it. */
  numbers?: boolean;
}

const stepOf = (text: string): { text: string; step: number } => {
  const m = text.match(/(?:^|\s)@(\d+)\s*$/);
  return m ? { text: text.slice(0, m.index).trim(), step: Math.max(1, Number(m[1])) } : { text: text.trim(), step: 1 };
};

const readStatement = (text: string, where: string, errors: string[]): Statement | null => {
  const s = parseStatement(text);
  if (!s) {
    errors.push(`${where}: cannot read the statement "${text}" (a venn block takes "All A are B", "No A are B", "x is an A" or "x is not an A")`);
    return null;
  }
  if (s.kind === 'some' || s.kind === 'someNot' || s.kind === 'most') {
    errors.push(`${where}: "${text}" cannot be drawn in a Venn diagram; "Some" and "Most" belong in a groups (count) picture`);
    return null;
  }
  if (isProbably(s)) {
    errors.push(`${where}: "${text}" is about likelihood, which a Venn diagram cannot show; use a groups (count) picture`);
    return null;
  }
  return s;
};

export function parseVenn(source: string): { block?: VennBlock; errors: string[] } {
  const errors: string[] = [];
  const block: VennBlock = { groups: [], names: { plural: {}, singular: {} }, hasX: false, premises: [], labels: true, verdict: true };
  let sawPremises = false;

  source.split('\n').forEach((raw, i) => {
    const line = raw.trim();
    if (!line || line.startsWith('#') || line.startsWith('//')) return;
    const where = `line ${i + 1}`;
    let m: RegExpMatchArray | null;
    if ((m = line.match(/^(labels|verdict|numbers)\s*:\s*(.*)$/i))) {
      const value = m[2].trim().toLowerCase();
      if (value !== 'on' && value !== 'off') errors.push(`${where}: "${m[1]}:" is "on" or "off"`);
      else block[m[1].toLowerCase() as 'labels' | 'verdict' | 'numbers'] = value === 'on';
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
    } else if (/^tidy$/i.test(line) || /^(dots|x\s+in)\s*:/i.test(line) || /^say\s*:/i.test(line)) {
      errors.push(`${where}: "${line}" belongs in a groups (count) picture; a venn block is computed from "premises:"`);
    } else {
      errors.push(`${where}: expected "A: name", "x: name", "premises: All A are B | x is an A", "so: …", "labels: off", "verdict: off" or "numbers: on", got "${raw.trim()}"`);
    }
  });

  block.groups.sort();
  if (!block.groups.length) errors.push('the picture needs at least one group (write "A: cats")');
  if (block.groups.length > GROUP_IDS.length) errors.push('at most three groups');
  if (!sawPremises || !block.premises.length) {
    if (!errors.length) errors.push('add a "premises:" line (for example "premises: All A are B | x is an A")');
  }
  const all = [...block.premises.map((p) => p.statement), ...(block.conclusion ? [block.conclusion.statement] : [])];
  for (const s of all) {
    for (const g of groupsInStatement(s)) if (!block.groups.includes(g)) errors.push(`"${statementText(s, { plural: {} })}" uses group ${g}, which the picture does not have`);
    if (mentionsX(s) && !block.hasX) errors.push(`"${statementText(s, { plural: {} })}" is about x, but the picture has no "x: name" line`);
  }
  if (block.hasX && !all.some(mentionsX)) errors.push('x is declared, but no statement is about x');

  if (!errors.length) errors.push(...vennGeometry(block).errors);
  return { block: errors.length ? undefined : block, errors };
}

// ---------------------------------------------------------------------------------------------
// What the premises draw

/** The regions a statement shades (declares empty): "All A are B" the part of A outside B, "No A are B" the overlap. */
export function shadedBy(s: Statement, groups: GroupId[]): Region[] {
  if (s.kind === 'all') return regionsFor(groups).filter((r) => inGroup(r, s.a) && !inGroup(r, s.b));
  if (s.kind === 'no') return regionsFor(groups).filter((r) => inGroup(r, s.a) && inGroup(r, s.b));
  return [];
}

/** Is a region compatible with an "x is (not) an A" statement? */
const allowsX = (s: Statement, r: Region) => (s.kind === 'isA' ? inGroup(r, s.g) : s.kind === 'isNotA' ? !inGroup(r, s.g) : true);

export interface VennState {
  /** The click this state is from. */
  step: number;
  /** The regions shaded (empty) by the premises revealed so far. */
  shaded: Region[];
  /** The regions x could be in, given those premises; null if none of them is about x. */
  possible: Region[] | null;
}

/** The picture after each click that reveals a premise (always starting with click 1). */
export function vennStates(block: VennBlock): VennState[] {
  const steps = [...new Set([1, ...block.premises.map((p) => p.step)])].sort((a, b) => a - b);
  return steps.map((step) => {
    const shown = block.premises.filter((p) => p.step <= step).map((p) => p.statement);
    const shaded = [...new Set(shown.flatMap((s) => shadedBy(s, block.groups)))];
    const xs = shown.filter(mentionsX);
    const possible = xs.length ? regionsFor(block.groups).filter((r) => !shaded.includes(r) && xs.every((s) => allowsX(s, r))) : null;
    return { step, shaded, possible };
  });
}

/**
 * Is the conclusion shown by the finished diagram? Read off the picture: "All A are B" if every region of A outside
 * B is shaded, "No A are B" if every region in both is, "x is an A" if the mark lies wholly inside A, "x is not an A" if wholly outside.
 */
export function shownInPicture(block: VennBlock, conclusion: Statement = block.conclusion!.statement): boolean {
  const final = vennStates(block).slice(-1)[0];
  if (conclusion.kind === 'all' || conclusion.kind === 'no') return shadedBy(conclusion, block.groups).every((r) => final.shaded.includes(r));
  if (conclusion.kind === 'isA' || conclusion.kind === 'isNotA') return !!final.possible?.length && final.possible.every((r) => allowsX(conclusion, r));
  return false;
}

/** The argument a block makes, for the validity checker. */
export const vennArgument = (block: VennBlock): Argument | null => (block.conclusion ? { premises: block.premises.map((p) => p.statement), conclusion: block.conclusion.statement } : null);

// ---------------------------------------------------------------------------------------------
// Where things go

export interface Pt {
  x: number;
  y: number;
}
export interface Anchor extends Pt {
  /** The regions the mark touches (a diamond's reach around the point). */
  touching: Region[];
  /** The regions at the very point (on an outline, the two it separates). */
  at: Region[];
  /** How far the point is from the outlines it is not on, and the frame. */
  clear: number;
}
export interface VennSlot {
  at: Pt;
  lines: string[];
  tx: number;
  ty: number;
  anchor: 'start' | 'middle' | 'end';
  box: Box;
  /** The diamond's box, then the name's box: what the "empty" label keeps clear of. */
  parts: Box[];
  /** A dotted line from the mark to its name, when the name stands in the open space outside the circles (a region too small for it). */
  leader?: { x1: number; y1: number; x2: number; y2: number };
}
export interface VennMark {
  from: number;
  until?: number;
  /** The regions x could be in (the mark lies on one region, or on the line between several). */
  possible: Region[];
  /** The regions the mark touches that are not shaded: the same as `possible`. */
  touching: Region[];
  slot: VennSlot;
}
export interface VennGeometry {
  layout: Layout;
  marks: VennMark[];
  /** The "empty" label in the first shaded region, if there is room. */
  empty?: { at: Pt; box: Box; step: number };
  /** Case numbers (1 = in all the groups, ... last = in none), one per region that has room. */
  numbers: { region: Region; n: number; at: Pt }[];
  errors: string[];
}

const REACH = 11;
const ANGLES = 16;
const GRID = 8;
export const key = (rs: Region[]) => [...rs].sort().join('|');
export const same = (a: Region[], b: Region[]) => key(a) === key(b);

export const outlineDist = (layout: Layout, x: number, y: number) => layout.circles.map((c) => Math.abs(Math.hypot(x - c.x, y - c.y) - c.r));
export const regionAt = (layout: Layout, x: number, y: number): Region => {
  const inside = layout.circles.filter((c) => Math.hypot(x - c.x, y - c.y) < c.r).map((c) => c.g);
  return inside.length ? [...inside].sort().join('&') : 'out';
};
export const underPill = (layout: Layout, x: number, y: number, pad: number) => layout.pills.some((p) => Math.abs(x - p.x) < p.w / 2 + pad && Math.abs(y - p.y) < p.h / 2 + pad);
export const frameDist = (layout: Layout, x: number, y: number) => {
  const f = layout.frame;
  return Math.min(x - f.x, f.x + f.w - x, y - f.y, f.y + f.h - y);
};

function touchingAt(layout: Layout, x: number, y: number, reach = REACH): Region[] {
  const set = new Set<Region>([regionAt(layout, x, y)]);
  for (let k = 0; k < ANGLES; k++) {
    const a = (k / ANGLES) * 2 * Math.PI;
    set.add(regionAt(layout, x + reach * Math.cos(a), y + reach * Math.sin(a)));
  }
  return [...set];
}

/** Every place a mark could go: the middle of a region, a point on an outline, a point where outlines cross. */
export function anchorsOf(layout: Layout): { interior: Anchor[]; lines: Anchor[] } {
  const { frame, circles } = layout;
  const interior: Anchor[] = [];
  const lines: Anchor[] = [];
  for (let y = frame.y; y <= frame.y + frame.h; y += GRID)
    for (let x = frame.x; x <= frame.x + frame.w; x += GRID) {
      const d = outlineDist(layout, x, y);
      const clear = Math.min(...d, frameDist(layout, x, y));
      if (clear < X_SIZE + 3 || underPill(layout, x, y, 12)) continue;
      const here = regionAt(layout, x, y);
      interior.push({ x, y, touching: [here], at: [here], clear });
    }
  const points: Pt[] = [];
  for (const c of circles) for (let deg = 0; deg < 360; deg += 1.5) points.push({ x: c.x + c.r * Math.cos((deg * Math.PI) / 180), y: c.y + c.r * Math.sin((deg * Math.PI) / 180) });
  for (let i = 0; i < circles.length; i++)
    for (let j = i + 1; j < circles.length; j++) {
      const a = circles[i];
      const b = circles[j];
      const d = Math.hypot(b.x - a.x, b.y - a.y);
      if (d > a.r + b.r || d < Math.abs(a.r - b.r)) continue;
      const along = (a.r * a.r - b.r * b.r + d * d) / (2 * d);
      const h = Math.sqrt(Math.max(0, a.r * a.r - along * along));
      const mx = a.x + (along * (b.x - a.x)) / d;
      const my = a.y + (along * (b.y - a.y)) / d;
      for (const s of [1, -1]) points.push({ x: mx + (s * h * (b.y - a.y)) / d, y: my - (s * h * (b.x - a.x)) / d });
    }
  for (const p of points) {
    if (frameDist(layout, p.x, p.y) < X_SIZE + 3 || underPill(layout, p.x, p.y, 12)) continue;
    const touching = touchingAt(layout, p.x, p.y);
    if (touching.length < 2) continue;
    // How far from the outlines it is not on (a point where two cross is on both).
    const off = outlineDist(layout, p.x, p.y).filter((v) => v > 1);
    lines.push({ ...p, touching, at: touchingAt(layout, p.x, p.y, 2.5), clear: Math.min(40, ...off, frameDist(layout, p.x, p.y)) });
  }
  return { interior, lines };
}

/**
 * The name beside a mark (or, in a narrow region, centred above or below it): the side and wrapping that cross the
 * fewest outlines and stay in the frame and clear of the group labels.
 */
export function nameSlot(layout: Layout, anchor: Anchor, name: string): { slot: VennSlot; score: number; inlineOk: boolean } | null {
  let best = null as { slot: VennSlot; score: number } | null;
  let inlineOk = false;
  const pills = layout.pills.map(pillBox);
  const f = layout.frame;
  NAME_WRAPS.forEach((wrapAt, wi) => {
    const lines = wrap(name, wrapAt);
    const w = nameWidth(lines);
    const h = lines.length * X_LINE;
    for (const side of ['right', 'left', 'below', 'above'] as const) {
      const x0 = side === 'right' ? anchor.x + 15 : side === 'left' ? anchor.x - 15 - w : anchor.x - w / 2;
      const y0 = side === 'below' ? anchor.y + X_SIZE + 4 : side === 'above' ? anchor.y - X_SIZE - 4 - h : anchor.y - h / 2;
      const label: Box = { x0, y0, x1: x0 + w, y1: y0 + h };
      const diamond: Box = { x0: anchor.x - X_SIZE, y0: anchor.y - X_SIZE, x1: anchor.x + X_SIZE, y1: anchor.y + X_SIZE };
      const box: Box = { x0: Math.min(label.x0, diamond.x0), y0: Math.min(label.y0, diamond.y0), x1: Math.max(label.x1, diamond.x1), y1: Math.max(label.y1, diamond.y1) };
      if (pills.some((p) => overlaps(box, p, 5))) continue;
      let crossings = 0;
      for (let y = label.y0; y <= label.y1; y += 6) for (let x = label.x0; x <= label.x1; x += 6) if (outlineDist(layout, x, y).some((d) => d < 4)) crossings++;
      const overflow = Math.max(0, f.x + 4 - box.x0) + Math.max(0, box.x1 - (f.x + f.w - 4)) + Math.max(0, f.y + 4 - box.y0) + Math.max(0, box.y1 - (f.y + f.h - 4));
      if (crossings === 0) inlineOk = true;
      const score = crossings * 4 + overflow * 0.6 + wi * 4 - Math.min(anchor.clear, 40) * 0.1 + (side === 'right' ? 0 : side === 'left' ? 0.05 : 0.5);
      if (!best || score < best.score) {
        const middle = side === 'below' || side === 'above';
        best = { slot: { at: { x: anchor.x, y: anchor.y }, lines, anchor: middle ? 'middle' : side === 'right' ? 'start' : 'end', tx: middle ? anchor.x : side === 'right' ? x0 + 1 : x0 + w - 1, ty: y0 + h / 2, box, parts: [diamond, label] }, score };
      }
    }
  });
  return best && { ...best, inlineOk };
}

/** A region too small for the name: stands it in the open space outside the circles, joined to the mark by a dotted line. */
export function awaySlot(layout: Layout, anchor: Anchor, name: string): { slot: VennSlot; score: number } | null {
  const pills = layout.pills.map(pillBox);
  const f = layout.frame;
  let away = null as { slot: VennSlot; score: number } | null;
  for (const wrapAt of NAME_WRAPS.slice(0, 3)) {
    const lines = wrap(name, wrapAt);
    const w = nameWidth(lines);
    const h = lines.length * X_LINE;
    for (let cy = f.y + h / 2 + 6; cy <= f.y + f.h - h / 2 - 6; cy += 8)
      for (let cx = f.x + w / 2 + 6; cx <= f.x + f.w - w / 2 - 6; cx += 8) {
        const label: Box = { x0: cx - w / 2, y0: cy - h / 2, x1: cx + w / 2, y1: cy + h / 2 };
        if (pills.some((p) => overlaps(label, p, 6))) continue;
        let open = true;
        for (let y = label.y0; open && y <= label.y1; y += 6)
          for (let x = label.x0; x <= label.x1; x += 6) if (regionAt(layout, x, y) !== 'out' || outlineDist(layout, x, y).some((d) => d < 6)) open = false;
        if (!open) continue;
        const nx = Math.max(label.x0, Math.min(anchor.x, label.x1));
        const ny = Math.max(label.y0, Math.min(anchor.y, label.y1));
        const d = Math.hypot(nx - anchor.x, ny - anchor.y) || 1;
        const score = 6 + d * 0.03 + (wrapAt === NAME_WRAPS[0] ? 0 : 3);
        if (away && score >= away.score) continue;
        const diamond: Box = { x0: anchor.x - X_SIZE, y0: anchor.y - X_SIZE, x1: anchor.x + X_SIZE, y1: anchor.y + X_SIZE };
        away = {
          score,
          slot: {
            at: { x: anchor.x, y: anchor.y },
            lines,
            anchor: 'middle',
            tx: cx,
            ty: cy,
            box: { x0: Math.min(label.x0, diamond.x0), y0: Math.min(label.y0, diamond.y0), x1: Math.max(label.x1, diamond.x1), y1: Math.max(label.y1, diamond.y1) },
            parts: [diamond, label],
            leader: { x1: anchor.x + ((nx - anchor.x) / d) * (X_SIZE + 2), y1: anchor.y + ((ny - anchor.y) / d) * (X_SIZE + 2), x2: nx, y2: ny },
          },
        };
      }
  }
  return away;
}

/** The empty-region label's size. */
export const EMPTY_W = 58;
export const EMPTY_H = 24;

export function vennGeometry(block: VennBlock): VennGeometry {
  const errors: string[] = [];
  const layout0 = standardLayout(block.groups, (g) => block.names.plural[g] ?? g);
  let layout = layout0;
  const states = vennStates(block);
  const marks: VennMark[] = [];
  if (block.hasX) {
    const { interior, lines } = anchorsOf(layout0);
    const name = block.names.x ?? 'x';
    let previous: VennMark | undefined;
    for (const st of states) {
      if (!st.possible) continue;
      if (!st.possible.length) {
        errors.push('the premises contradict each other');
        break;
      }
      if (previous && same(previous.possible, st.possible)) continue;
      const shaded = st.shaded;
      const wanted = st.possible;
      const live = (a: Anchor) => a.touching.filter((r) => !shaded.includes(r));
      const eligible: Anchor[] = wanted.length === 1 ? interior.filter((a) => a.touching[0] === wanted[0]) : [];
      // The point itself must be on the regions x could be in (not in the middle of a thin shaded sliver between them).
      const onLines = lines.filter((a) => same(live(a), wanted) && a.at.some((r) => !shaded.includes(r)) && a.at.every((r) => shaded.includes(r) || wanted.includes(r)));
      // A mark that touches only the regions x could be in beats one that also touches a shaded region.
      const exact = onLines.filter((a) => same(a.touching, wanted));
      const pool = eligible.length ? eligible : exact.length ? exact : onLines;
      if (!pool.length) {
        errors.push(wanted.length === 1 ? 'there is no room to draw x in its region' : 'x could be in too many places to draw; add a premise or use two groups');
        break;
      }
      let best: { a: Anchor; slot: VennSlot; score: number; inlineOk: boolean } | undefined;
      for (const a of pool) {
        const s = nameSlot(layout0, a, name);
        if (s && (!best || s.score < best.score)) best = { a, ...s };
      }
      if (best && !best.inlineOk) {
        const away = awaySlot(layout0, best.a, name);
        if (away && away.score < best.score) best = { ...best, ...away };
      }
      if (!best) {
        errors.push('there is no room for the name of x');
        break;
      }
      if (previous) previous.until = st.step;
      previous = { from: st.step, possible: wanted, touching: live(best.a), slot: best.slot };
      marks.push(previous);
    }
  }
  // The frame grows to take in a name that does not fit in it.
  if (marks.length) {
    const f = layout.frame;
    let x0 = f.x;
    let y0 = f.y;
    let x1 = f.x + f.w;
    let y1 = f.y + f.h;
    for (const m of marks) {
      x0 = Math.min(x0, m.slot.box.x0 - 6);
      y0 = Math.min(y0, m.slot.box.y0 - 6);
      x1 = Math.max(x1, m.slot.box.x1 + 6);
      y1 = Math.max(y1, m.slot.box.y1 + 6);
    }
    layout = { ...layout, frame: { x: x0, y: y0, w: x1 - x0, h: y1 - y0 } };
  }

  // "empty" in the first shaded region, if it fits there clear of the outlines, the marks and the group labels.
  let empty: VennGeometry['empty'];
  const first = block.labels ? block.premises.find((p) => shadedBy(p.statement, block.groups).length) : undefined;
  if (first) {
    const targets = shadedBy(first.statement, block.groups);
    const pills = layout.pills.map(pillBox);
    let bestClear = -1;
    for (let y = layout.frame.y; y <= layout.frame.y + layout.frame.h; y += 6)
      for (let x = layout.frame.x; x <= layout.frame.x + layout.frame.w; x += 6) {
        const region = regionAt(layout, x, y);
        if (!targets.includes(region)) continue;
        const clear = Math.min(...outlineDist(layout, x, y));
        if (clear <= bestClear) continue;
        const box: Box = { x0: x - EMPTY_W / 2, y0: y - EMPTY_H / 2, x1: x + EMPTY_W / 2, y1: y + EMPTY_H / 2 };
        if (pills.some((p) => overlaps(box, p, 4)) || marks.some((m) => m.slot.parts.some((q) => overlaps(box, q, 4)))) continue;
        let fits = true;
        for (let yy = box.y0; fits && yy <= box.y1; yy += 6)
          for (let xx = box.x0; xx <= box.x1; xx += 6) if (regionAt(layout, xx, yy) !== region || Math.min(...outlineDist(layout, xx, yy)) < 5) fits = false;
        if (fits) (bestClear = clear), (empty = { at: { x, y }, box, step: first.step });
      }
  }
  // Case numbers: small, in the clearest spot of each region that is free of the labels, the marks and "empty".
  const numbers: VennGeometry['numbers'] = [];
  if (block.numbers) {
    const pills = layout.pills.map(pillBox);
    const taken: Box[] = [...marks.flatMap((m) => m.slot.parts), ...(empty ? [empty.box] : [])];
    caseOrder(block.groups).forEach((region, k) => {
      let best: { x: number; y: number; clear: number } | undefined;
      for (let y = layout.frame.y + 14; y <= layout.frame.y + layout.frame.h - 14; y += 6)
        for (let x = layout.frame.x + 14; x <= layout.frame.x + layout.frame.w - 14; x += 6) {
          if (regionAt(layout, x, y) !== region) continue;
          const box: Box = { x0: x - 9, y0: y - 11, x1: x + 9, y1: y + 11 };
          if (pills.some((p) => overlaps(box, p, 4)) || taken.some((t) => overlaps(box, t, 4))) continue;
          const clear = Math.min(...outlineDist(layout, x, y), frameDist(layout, x, y));
          if (clear >= 12 && (!best || clear > best.clear)) best = { x, y, clear };
        }
      if (best) {
        numbers.push({ region, n: k + 1, at: { x: best.x, y: best.y } });
        taken.push({ x0: best.x - 9, y0: best.y - 11, x1: best.x + 9, y1: best.y + 11 });
      }
    });
  }
  return { layout, marks, empty, numbers, errors };
}

// ---------------------------------------------------------------------------------------------
// In words

const regionWords = (r: Region, block: VennBlock) => describeRegion(r, block.groups, block.names);

/** Where a mark is, in words: "in cats and animals", or "on the line between (in cats, not in animals) and (in cats and animals)". */
export function whereIs(possible: Region[], block: VennBlock): string {
  if (possible.length === 1) return regionWords(possible[0], block);
  const parts = possible.map((r) => `(${regionWords(r, block)})`);
  const list = `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`;
  return possible.length === 2 ? `on the line between ${list}` : `where the regions ${list} meet`;
}

export function describeVenn(block: VennBlock, geometry = vennGeometry(block)): string {
  const names = block.names;
  const final = vennStates(block).slice(-1)[0];
  const parts = [`Venn diagram. Groups: ${block.groups.map((g) => names.plural[g] ?? g).join(', ')}.`];
  parts.push(final.shaded.length ? `Shaded (hatched) regions are empty: ${regionsFor(block.groups).filter((r) => final.shaded.includes(r)).map((r) => regionWords(r, block)).join('; ')}.` : 'No region is shaded.');
  const x = names.x ?? 'x';
  const marks = geometry.marks;
  if (marks.length) {
    const last = marks[marks.length - 1];
    parts.push(`${x} (drawn as a diamond) is ${whereIs(last.possible, block)}.`);
    for (const m of marks.slice(0, -1)) parts.push(`At first ${x} is ${whereIs(m.possible, block)}; it moves when a later premise is drawn.`);
  }
  if (block.conclusion && block.verdict) parts.push(`The conclusion "${statementText(block.conclusion.statement, names)}" is ${shownInPicture(block) ? 'shown in the picture: valid' : 'not shown in the picture: invalid'}.`);
  return parts.join(' ');
}

// ---------------------------------------------------------------------------------------------
// SVG

export const HATCH = '#6f767f';

/** The nested clips that cut the region out of the frame: inside each circle it is in, outside each it is not. */
export function shadeRegion(region: Region, block: { groups: GroupId[] }, layout: Layout, uid: string): string {
  const f = layout.frame;
  let inner = `<rect x="${f.x}" y="${f.y}" width="${f.w}" height="${f.h}" fill="url(#${uid}-hatch)"/>`;
  for (const g of block.groups) inner = `<g clip-path="url(#${uid}-${inGroup(region, g) ? 'in' : 'out'}-${g})">${inner}</g>`;
  return `<g data-region="${esc(region)}">${inner}</g>`;
}

/** The hatch pattern and the clips that cut each region out of the frame (ids start with `uid`). */
export function vennDefs(layout: Layout, uid: string): string[] {
  const { frame } = layout;
  const defs: string[] = [`<pattern id="${uid}-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="9" stroke="${HATCH}" stroke-width="2"/></pattern>`];
  for (const c of layout.circles) {
    defs.push(`<clipPath id="${uid}-in-${c.g}"><circle cx="${c.x}" cy="${c.y}" r="${c.r}"/></clipPath>`);
    const ring = `M ${c.x - c.r} ${c.y} a ${c.r} ${c.r} 0 1 0 ${2 * c.r} 0 a ${c.r} ${c.r} 0 1 0 ${-2 * c.r} 0 Z`;
    defs.push(`<clipPath id="${uid}-out-${c.g}"><path clip-rule="evenodd" d="M ${frame.x} ${frame.y} h ${frame.w} v ${frame.h} h ${-frame.w} Z ${ring}"/></clipPath>`);
  }
  return defs;
}

export function renderVennSvg(block: VennBlock, { animate = true, uid = 'v1' }: { animate?: boolean; uid?: string } = {}): string {
  const geometry = vennGeometry(block);
  const { layout } = geometry;
  const { frame } = layout;
  const step = (n: number) => (animate ? n : 1);
  const defs = vennDefs(layout, uid);
  const parts: string[] = [`<defs>${defs.join('')}</defs>`];
  parts.push(`<rect x="${frame.x}" y="${frame.y}" width="${frame.w}" height="${frame.h}" rx="12" fill="#ffffff" stroke="#b9bdc4" stroke-width="1.5"/>`);

  for (const p of block.premises) {
    const regions = shadedBy(p.statement, block.groups);
    if (regions.length) parts.push(fragment(step(p.step), regions.map((r) => shadeRegion(r, block, layout, uid)).join('')));
  }
  for (const c of layout.circles) parts.push(`<circle cx="${c.x}" cy="${c.y}" r="${c.r}" fill="none" stroke="${STROKE}" stroke-width="3"/>`);

  const shown = animate ? geometry.marks : geometry.marks.slice(-1);
  for (const m of shown) {
    const { at } = m.slot;
    const s = X_SIZE;
    const body =
      (m.slot.leader ? `<line x1="${m.slot.leader.x1}" y1="${m.slot.leader.y1}" x2="${m.slot.leader.x2}" y2="${m.slot.leader.y2}" stroke="${INK}" stroke-width="2" stroke-dasharray="1 5" stroke-linecap="round"/>` : '') +
      `<polygon points="${at.x},${at.y - s} ${at.x + s},${at.y} ${at.x},${at.y + s} ${at.x - s},${at.y}" fill="#ffffff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
      m.slot.lines
        .map((l, k) => `<text x="${m.slot.tx}" y="${m.slot.ty + 6.5 + (k - (m.slot.lines.length - 1) / 2) * X_LINE}" text-anchor="${m.slot.anchor}" font-size="${X_LABEL_SIZE}" font-weight="700" fill="${INK}" stroke="#ffffff" stroke-width="4" stroke-linejoin="round" paint-order="stroke">${esc(l)}</text>`)
        .join('');
    parts.push(animate ? during(m.from, m.until, body) : `<g>${body}</g>`);
  }

  for (const p of layout.pills) {
    const top = p.y - (p.lines.length * 24) / 2;
    parts.push(
      `<rect x="${p.x - p.w / 2}" y="${p.y - p.h / 2}" width="${p.w}" height="${p.h}" rx="${Math.min(14, p.h / 2)}" fill="#ffffff" stroke="${STROKE}" stroke-width="2.5"/>` +
        p.lines.map((l, i) => `<text x="${p.x}" y="${top + i * 24 + 17.5}" text-anchor="middle" font-size="20" font-weight="700" fill="${INK}">${esc(l)}</text>`).join(''),
    );
  }
  if (geometry.empty) {
    const e = geometry.empty;
    parts.push(fragment(step(e.step), `<text x="${e.at.x}" y="${e.at.y + 6}" text-anchor="middle" font-size="19" font-style="italic" font-weight="700" fill="#454b53" stroke="#ffffff" stroke-width="5" stroke-linejoin="round" paint-order="stroke">empty</text>`));
  }
  for (const n of geometry.numbers) {
    parts.push(`<text x="${n.at.x}" y="${n.at.y + 5.5}" text-anchor="middle" font-size="16" font-weight="700" fill="#454b53" stroke="#ffffff" stroke-width="4" stroke-linejoin="round" paint-order="stroke" class="venn-case-number">${n.n}</text>`);
  }
  const label = describeVenn(block, geometry);
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${frame.x} ${frame.y} ${frame.w} ${frame.h}" width="${frame.w}" height="${frame.h}" style="--w:${frame.w}" font-family="${esc(FONT)}" role="img" aria-label="${esc(label)}">` +
    parts.join('') +
    `</svg>`
  );
}

/** A statement's words, with a capital where it starts a line and lower case after "So,". */
const lineText = (s: Statement, conclusion: boolean, names: Names) => {
  const text = statementText(s, names);
  return conclusion === !mentionsX(s) ? text.replace(/^./, (c) => (conclusion ? c.toLowerCase() : c.toUpperCase())) : text;
};

/** The whole figure for a deck: the picture, the premises (each with a "drawn" tick), and the conclusion with its verdict. */
export function renderVennFigure(block: VennBlock, uid = 'v1'): string {
  const geometry = vennGeometry(block);
  const svg = renderVennSvg(block, { uid });
  const frag = (n: number) => (n > 1 ? ` fragment" data-fragment-index="${n}` : '');
  const items = block.premises.map(
    (p) =>
      `<li class="venn-premise${frag(p.step)}"><span class="venn-text">${esc(lineText(p.statement, false, block.names))}</span><span class="venn-drawn" aria-hidden="true">drawn ✓</span><span class="visually-hidden"> (drawn in the picture)</span></li>`,
  );
  if (block.conclusion) {
    const c = block.conclusion;
    const ok = shownInPicture(block);
    const tag = block.verdict
      ? `<span class="venn-verdict ${ok ? 'venn-valid' : 'venn-invalid'}"><span aria-hidden="true">${ok ? '✓' : '✗'} </span>${ok ? 'shown in the picture: valid' : 'not shown: invalid'}</span>`
      : '';
    items.push(`<li class="venn-conclusion${frag(c.step)}"><span class="venn-so">So,</span> <span class="venn-text">${esc(lineText(c.statement, true, block.names))}</span>${tag}</li>`);
  }
  const hidden = svg.replace(/ role="img" aria-label="[^"]*"/, ' aria-hidden="true"');
  const x = block.names.x ?? 'x';
  const moves =
    geometry.marks.length > 1
      ? `<p class="groups-moves">The picture shows ${esc(x)} after it has moved. In the slides it starts ${esc(whereIs(geometry.marks[0].possible, block))}${geometry.marks
          .slice(1)
          .map((m) => `, then is ${esc(whereIs(m.possible, block))}`)
          .join('')}.</p>`
      : '';
  return `<figure class="argmap groups venn">${hidden}<ul class="venn-say" aria-label="Premises and conclusion">${items.join('')}</ul>${moves}<figcaption class="visually-hidden">Diagram: ${esc(describeVenn(block, geometry))}</figcaption></figure>`;
}
