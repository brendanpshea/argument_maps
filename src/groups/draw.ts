import { esc, FONT, fragment, wrap } from '../diagram/svg';
import { describeGroups, pictureOf, sayLines, xStates, type GroupsBlock } from './block';
import { describeRegion, inGroup, OUT, regionsFor, type GroupId, type Picture, type Region } from './model';

/**
 * Draws a groups-and-dots picture as SVG. Circles sit in fixed positions (no layout engine);
 * dots are spread evenly inside their region, and x is a diamond with its name beside it.
 * Nothing depends on colour: each circle carries its name on a label that straddles its outline,
 * and x differs from the dots in shape.
 *
 * Nothing jumps: every region has a reserved place for the diamond and its name (used or not), and dots
 * are spread around it, so dots depend only on the layout, the names and each region's own count, never
 * on where x is. Labels (the group names, x's name) are measured: they never overlap each other, and
 * x's name never crosses the frame.
 */

type Pt = { x: number; y: number };
interface Circle extends Pt {
  g: GroupId;
  r: number;
}
interface Pill extends Pt {
  g: GroupId;
  w: number;
  h: number;
  lines: string[];
}
export type LayoutKind = 'standard' | 'inside' | 'apart' | 'chain';
interface Layout {
  kind: LayoutKind;
  circles: Circle[];
  pills: Pill[];
  /** The frame (the "everything" box); things outside every circle are inside it. */
  frame: { x: number; y: number; w: number; h: number };
}

const STROKE = '#3d434b';
const INK = '#1f2328';
const LABEL_SIZE = 20;
const LABEL_LINE = 24;
const LABEL_CHARS = 16;
const FRAME_PAD = 44;
/** How far a dot's centre stays from any outline, tried in turn until the region has room for its dots. */
const MARGINS = [17, 13, 9, 6];
/** Candidate points (on a 5px grid) wanted per dot before a margin is accepted. */
const ROOM = 14;
const DOT_MAX = 7;
const DOT_MIN = 4;
const X_SIZE = 10;
const X_LABEL_SIZE = 19;

const radians = (deg: number) => (deg * Math.PI) / 180;

export interface Box {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}
const overlaps = (a: Box, b: Box, gap = 0) => a.x0 < b.x1 + gap && b.x0 < a.x1 + gap && a.y0 < b.y1 + gap && b.y0 < a.y1 + gap;
const pillBox = (p: Pill): Box => ({ x0: p.x - p.w / 2, y0: p.y - p.h / 2, x1: p.x + p.w / 2, y1: p.y + p.h / 2 });
/** Other angles to try for a group's label, in order, when its own place is taken (0 = right, 90 = down). */
const PILL_ANGLES = [270, 90, 225, 315, 135, 45, 180, 0, 250, 290, 110, 70, 200, 340, 160, 20];
const PILL_GAP = 8;

/** The pill (label) for a group, centred on the circle's outline at `angle` (degrees, 0 = right, 90 = down). */
function pillFor(c: Circle, name: string, angle: number): Pill {
  const lines = wrap(name, LABEL_CHARS);
  const w = Math.ceil(Math.max(...lines.map((l) => l.length)) * 11.2 + 28);
  const h = lines.length * LABEL_LINE + 12;
  return { g: c.g, x: c.x + c.r * Math.cos(radians(angle)), y: c.y + c.r * Math.sin(radians(angle)), w, h, lines };
}

/** Which regions have something in them (dots or x): the regions the tidy layouts must respect. */
const occupied = (p: Picture): Region[] => regionsFor(p.groups).filter((r) => (p.dots[r] ?? 0) > 0 || p.x === r);

function frameAround(circles: Circle[], pills: Pill[]) {
  const xs = [...circles.flatMap((c) => [c.x - c.r, c.x + c.r]), ...pills.flatMap((p) => [p.x - p.w / 2, p.x + p.w / 2])];
  const ys = [...circles.flatMap((c) => [c.y - c.r, c.y + c.r]), ...pills.flatMap((p) => [p.y - p.h / 2, p.y + p.h / 2])];
  let x = Math.min(...xs) - FRAME_PAD;
  const y = Math.min(...ys) - FRAME_PAD;
  let w = Math.max(...xs) + FRAME_PAD - x;
  const h = Math.max(...ys) + FRAME_PAD - y;
  // Nested circles make a tall frame; widen it so the corners have room for dots outside everything.
  if (w < h * 1.15) {
    x -= (h * 1.15 - w) / 2;
    w = h * 1.15;
  }
  return { x, y, w, h };
}

function permutations<T>(items: T[]): T[][] {
  return items.length <= 1 ? [items] : items.flatMap((it, i) => permutations([...items.slice(0, i), ...items.slice(i + 1)]).map((rest) => [it, ...rest]));
}

/** Chooses where the circles go: the standard positions, or (with `tidy`, when the dots allow) a simpler arrangement. */
export function chooseLayout(block: GroupsBlock): Layout {
  const picture = pictureOf(block);
  const gs = block.groups;
  const name = (g: GroupId) => block.names.plural[g] ?? g;
  const made = (kind: LayoutKind, specs: { g: GroupId; x: number; y: number; r: number; angle: number }[]): Layout => {
    const circles: Circle[] = specs.map(({ g, x, y, r }) => ({ g, x, y, r }));
    // Each label goes at its circle's preferred angle, or the nearest other one where it would overlap a label already placed.
    const pills: Pill[] = [];
    specs.forEach((s, i) => {
      const options = [s.angle, ...PILL_ANGLES.filter((a) => a !== s.angle)].map((a) => pillFor(circles[i], name(s.g), a));
      pills.push(options.find((o) => pills.every((q) => !overlaps(pillBox(o), pillBox(q), PILL_GAP))) ?? options[0]);
    });
    return { kind, circles, pills, frame: frameAround(circles, pills) };
  };
  const occ = occupied(picture);

  if (block.tidy) {
    if (gs.length === 2) {
      for (const [p, q] of [[gs[0], gs[1]], [gs[1], gs[0]]]) {
        // p inside q: nothing is in p outside q.
        if (occ.every((r) => !inGroup(r, p) || inGroup(r, q)))
          return made('inside', [
            { g: q, x: 0, y: 0, r: 150, angle: 225 },
            { g: p, x: -25, y: 30, r: 82, angle: 90 },
          ]);
      }
      if (occ.every((r) => !(inGroup(r, gs[0]) && inGroup(r, gs[1]))))
        return made('apart', [
          { g: gs[0], x: -130, y: 0, r: 100, angle: 270 },
          { g: gs[1], x: 130, y: 0, r: 100, angle: 270 },
        ]);
    }
    if (gs.length === 3) {
      for (const [p, q, r] of permutations(gs)) {
        if (occ.every((reg) => (!inGroup(reg, p) || inGroup(reg, q)) && (!inGroup(reg, q) || inGroup(reg, r))))
          return made('chain', [
            { g: r, x: 0, y: 0, r: 165, angle: 270 },
            { g: q, x: 0, y: 32, r: 112, angle: 270 },
            { g: p, x: 0, y: 58, r: 60, angle: 270 },
          ]);
      }
    }
  }
  if (gs.length === 1) return made('standard', [{ g: gs[0], x: 0, y: 0, r: 125, angle: 225 }]);
  if (gs.length === 2)
    return made('standard', [
      { g: gs[0], x: -65, y: 0, r: 120, angle: 225 },
      { g: gs[1], x: 65, y: 0, r: 120, angle: 315 },
    ]);
  return made('standard', [
    { g: gs[0], x: -75, y: -43, r: 140, angle: 225 },
    { g: gs[1], x: 75, y: -43, r: 140, angle: 315 },
    { g: gs[2], x: 0, y: 87, r: 140, angle: 90 },
  ]);
}

const layoutWords = (layout: Layout, block: GroupsBlock): string | undefined => {
  const name = (g: GroupId) => block.names.plural[g] ?? g;
  const [a, b, c] = layout.circles.map((x) => name(x.g));
  if (layout.kind === 'inside') return `Drawn with the circle for ${b} inside the circle for ${a}.`;
  if (layout.kind === 'apart') return `Drawn with the circles for ${a} and ${b} apart.`;
  if (layout.kind === 'chain') return `Drawn with the circle for ${c} inside the circle for ${b}, inside the circle for ${a}.`;
  return undefined;
};

// ---------------------------------------------------------------------------------------------
// Placing dots

interface Cand extends Pt {
  /** How far the point is from the nearest outline or frame edge. */
  clear: number;
}

/** What region a point is in, and how clear of every outline; null if it is too close to one (or under a label). */
function classify(layout: Layout, px: number, py: number, margin: number): { region: Region; clear: number } | null {
  const { frame, circles, pills } = layout;
  let clear = Math.min(px - frame.x, frame.x + frame.w - px, py - frame.y, frame.y + frame.h - py);
  if (clear < margin) return null;
  const inside: GroupId[] = [];
  for (const c of circles) {
    const d = Math.hypot(px - c.x, py - c.y) - c.r;
    if (Math.abs(d) < margin) return null;
    clear = Math.min(clear, Math.abs(d));
    if (d < 0) inside.push(c.g);
  }
  for (const p of pills) {
    if (Math.abs(px - p.x) < p.w / 2 + margin - 4 && Math.abs(py - p.y) < p.h / 2 + margin - 4) return null;
  }
  return { region: inside.length ? [...inside].sort().join('&') : OUT, clear };
}

/** Evenly spread n points over the candidates: farthest-point seeds, then a few rounds of Lloyd relaxation. */
function spread(cands: Cand[], n: number): Pt[] {
  if (n === 0 || !cands.length) return [];
  if (cands.length <= n) return Array.from({ length: n }, (_, i) => cands[i % cands.length]);
  const dist = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y);
  let seeds: Pt[] = [cands.reduce((best, c) => (c.clear > best.clear ? c : best))];
  while (seeds.length < n) {
    let far = cands[0];
    let farD = -1;
    for (const c of cands) {
      const d = Math.min(...seeds.map((s) => dist(s, c)));
      if (d > farD) (far = c), (farD = d);
    }
    seeds.push(far);
  }
  for (let round = 0; round < 24; round++) {
    const cells: Cand[][] = seeds.map(() => []);
    for (const c of cands) {
      let k = 0;
      let kd = Infinity;
      seeds.forEach((s, j) => {
        const d = dist(s, c);
        if (d < kd) (k = j), (kd = d);
      });
      cells[k].push(c);
    }
    seeds = cells.map((cell, j) => {
      if (!cell.length) return seeds[j];
      const cx = cell.reduce((s, c) => s + c.x, 0) / cell.length;
      const cy = cell.reduce((s, c) => s + c.y, 0) / cell.length;
      return cell.reduce((best, c) => (dist(c, { x: cx, y: cy }) < dist(best, { x: cx, y: cy }) ? c : best));
    });
  }
  return seeds;
}

/** The reserved place for the diamond in one region, and its name beside it. */
export interface Slot {
  at: Pt;
  lines: string[];
  /** Where the name's text starts (or ends, for `anchor` "end"), and its baseline offset is set when drawing. */
  tx: number;
  anchor: 'start' | 'end';
  /** Where the name's middle line is (the diamond's height, unless the name is put away from it). */
  ty: number;
  /** The diamond and its name together. */
  box: Box;
  /** The diamond's box, then the name's box: what dots keep clear of. */
  parts: Box[];
  /** A line from the diamond to its name, when a region is too small for the name and it stands in the open space outside the circles. */
  leader?: { x1: number; y1: number; x2: number; y2: number };
  /** True if the name does not fit inside the region (a very small one): other regions' dots then keep clear of it too. */
  spills: boolean;
}

interface Placed {
  /** The layout drawn: the chosen one, its frame widened if the name of x needed room outside the circles. */
  layout: Layout;
  dots: Map<Region, Pt[]>;
  slots: Map<Region, Slot>;
  dotR: number;
}

const X_LINE = 22;
/** Ways to wrap the individual's name, in turn, until it fits beside the diamond in its region. */
const NAME_WRAPS = [40, 18, 13, 9];
const STEP = 5;
const nameWidth = (lines: string[]) => Math.ceil(Math.max(...lines.map((l) => l.length)) * 10.6 + 12);

function placeIn(layout: Layout, block: GroupsBlock): Placed {
  const picture = pictureOf(block);
  const { frame } = layout;
  const cols = Math.floor(frame.w / STEP) + 1;
  const rows = Math.floor(frame.h / STEP) + 1;
  const px = (i: number) => frame.x + i * STEP;
  const py = (j: number) => frame.y + j * STEP;
  /** Every grid point in a region at least `margin` from any outline. */
  const grid = (margin: number) => {
    const byRegion = new Map<Region, (Cand & { i: number; j: number })[]>();
    for (let j = 0; j < rows; j++)
      for (let i = 0; i < cols; i++) {
        const c = classify(layout, px(i), py(j), margin);
        if (c) (byRegion.get(c.region) ?? byRegion.set(c.region, []).get(c.region)!).push({ x: px(i), y: py(j), clear: c.clear, i, j });
      }
    return byRegion;
  };
  const grids = new Map<number, ReturnType<typeof grid>>();
  const gridAt = (m: number) => grids.get(m) ?? grids.set(m, grid(m)).get(m)!;
  /** The region of every grid point with a hand's breadth to spare, or null (an outline, a label or the frame is too close). */
  const cls = Array.from({ length: rows }, (_, j) =>
    Array.from({ length: cols }, (_, i) => {
      // Clear of the group labels by a few pixels, so a name never touches one.
      const under = layout.pills.some((p) => Math.abs(px(i) - p.x) < p.w / 2 + 8 && Math.abs(py(j) - p.y) < p.h / 2 + 8);
      return under ? null : (classify(layout, px(i), py(j), 3)?.region ?? null);
    }),
  );

  // The diamond's place in every region, used or not: the most open point with room beside it for the name.
  const slots = new Map<Region, Slot>();
  const name = block.names.x ?? 'x';
  if (block.hasX) {
    const wanted = new Set(xStates(block).map((st) => st.region));
    for (const region of regionsFor(block.groups)) {
      let cands: (Cand & { i: number; j: number })[] = [];
      for (const m of MARGINS) {
        cands = gridAt(m).get(region) ?? [];
        if (cands.length >= ROOM) break;
      }
      // A region the circles do not make (A outside B when A is drawn inside B) has no place for x, unless x is put there.
      if (!cands.length && !wanted.has(region)) continue;
      let chosen: Slot | undefined;
      for (const wrapAt of NAME_WRAPS) {
        const lines = wrap(name, wrapAt);
        const w = nameWidth(lines);
        const wc = Math.ceil(w / STEP);
        const hc = Math.ceil((lines.length * X_LINE) / 2 / STEP) + 1;
        const fits = (c: { i: number; j: number }, right: boolean) => {
          // The whole box (the diamond and its name, a few pixels to spare) is in this region.
          const i0 = right ? c.i - 2 : c.i - 3 - wc;
          const i1 = right ? c.i + 3 + wc : c.i + 2;
          if (i0 < 0 || i1 >= cols || c.j - hc < 0 || c.j + hc >= rows) return false;
          for (let j = c.j - hc; j <= c.j + hc; j++) for (let i = i0; i <= i1; i++) if (cls[j][i] !== region) return false;
          return true;
        };
        const best = (right: boolean) => cands.filter((c) => fits(c, right)).reduce<(typeof cands)[number] | undefined>((b, c) => (!b || c.clear > b.clear ? c : b), undefined);
        const r = best(true);
        const l = best(false);
        const right = !!r && (!l || r.clear >= l.clear);
        const at = right ? r : l;
        if (at) {
          chosen = slotAt(at, right, lines, w, false);
          break;
        }
      }
      if (!chosen) {
        // A region too small for the name: the name may cross its outline, but never the frame or a group label.
        // Take the place (and wrapping, and side) that leaves the least of the name outside the region.
        let bestScore = Infinity;
        const pillBoxes = layout.pills.map(pillBox);
        const home = cands.reduce<Pt & { clear: number }>((b, c) => (c.clear > b.clear ? c : b), cands[0] ?? { x: frame.x + frame.w / 2, y: frame.y + frame.h / 2, clear: 0 });
        let inlineShare = 1;
        for (const wrapAt of NAME_WRAPS.slice(1)) {
          const lines = wrap(name, wrapAt);
          const w = nameWidth(lines);
          for (const c of cands.length ? cands : [{ x: frame.x + frame.w / 2, y: frame.y + frame.h / 2, clear: 0, i: Math.floor(cols / 2), j: Math.floor(rows / 2) }]) {
            for (const right of [true, false]) {
              const sl = slotAt(c, right, lines, w, true);
              const b = sl.box;
              if (b.x0 < frame.x + 3 || b.x1 > frame.x + frame.w - 3 || b.y0 < frame.y + 3 || b.y1 > frame.y + frame.h - 3) continue;
              if (pillBoxes.some((pb) => overlaps(b, pb, 6))) continue;
              let outside = 0;
              for (let y = b.y0; y <= b.y1; y += STEP)
                for (let x = b.x0; x <= b.x1; x += STEP) {
                  const i = Math.round((x - frame.x) / STEP);
                  const j = Math.round((y - frame.y) / STEP);
                  if (cls[j]?.[i] !== region) outside++;
                }
              const score = outside * 10 - c.clear;
              if (score < bestScore) {
                bestScore = score;
                chosen = sl;
                inlineShare = outside / (((b.x1 - b.x0) / STEP + 1) * ((b.y1 - b.y0) / STEP + 1));
              }
            }
          }
        }
        // If the name would stick out of its region a lot, stand it in the open space outside the circles, joined to the diamond by a line.
        const open = gridAt(MARGINS[1]).get(OUT) ?? [];
        if (inlineShare > 0.12 && region !== OUT && cands.length) {
          let awaySlot: Slot | undefined;
          for (const wrapAt of NAME_WRAPS.slice(1, 3)) {
            const lines = wrap(name, wrapAt);
            const w = nameWidth(lines);
            const wc = Math.ceil(w / STEP);
            const hc = Math.ceil((lines.length * X_LINE) / 2 / STEP) + 1;
            let bestD = Infinity;
            for (const c of open) {
              const ci = Math.round((c.x - frame.x) / STEP);
              const cj = Math.round((c.y - frame.y) / STEP);
              if (ci + wc >= cols || cj - hc < 0 || cj + hc >= rows) continue;
              const d = Math.hypot(c.x + w / 2 - home.x, c.y - home.y);
              if (d >= bestD) continue;
              let ok = true;
              for (let j = cj - hc; ok && j <= cj + hc; j++) for (let i = ci; i <= ci + wc; i++) if (cls[j][i] !== OUT) ok = false;
              if (ok) {
                bestD = d;
                awaySlot = slotAt(home, true, lines, w, true, { x0: c.x, y: c.y });
              }
            }
            if (awaySlot) break;
          }
          if (awaySlot) chosen = awaySlot;
        }
        if (!chosen) {
          const lines = wrap(name, NAME_WRAPS[NAME_WRAPS.length - 1]);
          const at = cands.reduce<Pt & { clear: number }>((b, c) => (c.clear > b.clear ? c : b), cands[0] ?? { x: frame.x + frame.w / 2, y: frame.y + frame.h / 2, clear: 0 });
          chosen = slotAt(at, true, lines, nameWidth(lines), true);
        }
      }
      slots.set(region, chosen);
    }
  }
  function slotAt(at: Pt, right: boolean, lines: string[], w: number, spills: boolean, labelAt?: { x0: number; y: number }): Slot {
    let x0 = labelAt ? labelAt.x0 : right ? at.x + 15 : at.x - 15 - w;
    // Never across the frame.
    x0 += Math.max(frame.x + 4 - x0, Math.min(0, frame.x + frame.w - 4 - (x0 + w)));
    const half = (lines.length * X_LINE) / 2;
    const ty = labelAt ? labelAt.y : at.y;
    const diamond: Box = { x0: at.x - X_SIZE, y0: at.y - X_SIZE, x1: at.x + X_SIZE, y1: at.y + X_SIZE };
    const label: Box = { x0, y0: ty - half, x1: x0 + w, y1: ty + half };
    const box: Box = { x0: Math.min(diamond.x0, label.x0), y0: Math.min(diamond.y0, label.y0), x1: Math.max(diamond.x1, label.x1), y1: Math.max(diamond.y1, label.y1) };
    const slot: Slot = { at: { x: at.x, y: at.y }, lines, anchor: right ? 'start' : 'end', tx: right ? x0 + 1 : x0 + w - 1, ty, box, parts: [diamond, label], spills };
    if (labelAt) {
      // The leader runs from the diamond's edge to the nearest point of the name's box.
      const nx = Math.max(label.x0, Math.min(at.x, label.x1));
      const ny = Math.max(label.y0, Math.min(at.y, label.y1));
      const d = Math.hypot(nx - at.x, ny - at.y) || 1;
      slot.leader = { x1: at.x + ((nx - at.x) / d) * (X_SIZE + 2), y1: at.y + ((ny - at.y) / d) * (X_SIZE + 2), x2: nx, y2: ny };
    }
    return slot;
  }

  /** Is the point under the reserved place (the diamond, or with `full` its name too) in this region, or a name that spills out of its own region? */
  const blocked = (region: Region, c: Pt, full: boolean) => {
    for (const [r, sl] of slots) {
      if (r !== region && !sl.spills) continue;
      for (const b of full || r !== region ? sl.parts : sl.parts.slice(0, 1)) if (c.x > b.x0 - 9 && c.x < b.x1 + 9 && c.y > b.y0 - 9 && c.y < b.y1 + 9) return true;
    }
    return false;
  };
  /**
   * The points for a region: from the first (widest) margin that leaves room for `n` things around the reserved
   * places. A region too crowded to keep the diamond's name clear gives up the name's space (never the diamond's).
   */
  const room = (region: Region, n: number): Cand[] => {
    let last: Cand[] = [];
    // Roomy first; then squeezed but still clear of the name; last, clear of the diamond only.
    for (const [full, per] of [[true, ROOM], [true, 3], [false, ROOM]] as const)
      for (const m of MARGINS) {
        last = (gridAt(m).get(region) ?? []).filter((c) => !blocked(region, c, full));
        if (last.length >= n * per) return last;
      }
    return last;
  };

  const dots = new Map<Region, Pt[]>();
  for (const r of regionsFor(block.groups)) {
    const n = picture.dots[r] ?? 0;
    if (!n) continue;
    dots.set(r, spread(room(r, n), n));
  }

  // One dot size for the whole picture: as big as the most crowded region allows.
  let nearest = Infinity;
  for (const pts of dots.values())
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) nearest = Math.min(nearest, Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y));
  const dotR = Math.max(DOT_MIN, Math.min(DOT_MAX, nearest * 0.4));
  return { layout, dots, slots, dotR };
}

/** Places everything, widening the frame (never moving a circle) until x's name fits outside the circles, if x can be there. */
function place(base: Layout, block: GroupsBlock): Placed {
  let layout = base;
  let placed = placeIn(layout, block);
  for (let tries = 0; tries < 15 && placed.slots.get(OUT)?.spills; tries++) {
    const f = layout.frame;
    layout = { ...base, frame: { x: f.x - 20, y: f.y, w: f.w + 40, h: f.h } };
    placed = placeIn(layout, block);
  }
  return placed;
}

/** The measured geometry of a picture, for tests: the layout, every dot, and the reserved place for x in each region. */
export function groupsGeometry(block: GroupsBlock) {
  const placed = place(chooseLayout(block), block);
  const layout = placed.layout;
  return { layout, dots: placed.dots, slots: placed.slots, dotR: placed.dotR, pillBoxes: layout.pills.map(pillBox) };
}

// ---------------------------------------------------------------------------------------------
// SVG

/** Shown from click `from` until click `until` (when it fades out; none = stays). A reveal.js fragment pair, as in diagrams. */
const during = (from: number, until: number | undefined, body: string) =>
  until === undefined ? fragment(from, body) : `<g class="fragment fade-out" data-fragment-index="${until}">${fragment(from, body)}</g>`;

/** The same for HTML (the marks beside the statements). */
const duringHtml = (from: number, until: number | undefined, body: string, tag = 'span') => {
  const inner = from > 1 ? `<${tag} class="fragment" data-fragment-index="${from}">${body}</${tag}>` : body;
  return until === undefined ? inner : `<${tag} class="fragment fade-out" data-fragment-index="${until}">${inner}</${tag}>`;
};

/** Renders the picture's SVG. With `animate` (the default) later steps are reveal.js fragments; without, x is where it ends up. */
export function renderGroupsSvg(block: GroupsBlock, { animate = true }: { animate?: boolean } = {}): string {
  const placed = place(chooseLayout(block), block);
  const layout = placed.layout;
  const step = (n: number) => (animate ? n : 1);
  const { frame } = layout;
  const parts: string[] = [];
  parts.push(`<rect x="${frame.x}" y="${frame.y}" width="${frame.w}" height="${frame.h}" rx="12" fill="#ffffff" stroke="#b9bdc4" stroke-width="1.5"/>`);
  for (const c of layout.circles) parts.push(`<circle cx="${c.x}" cy="${c.y}" r="${c.r}" fill="none" stroke="${STROKE}" stroke-width="3"/>`);

  const dotSteps = new Map(block.dots.map((d) => [d.region, d.step]));
  for (const [region, pts] of placed.dots)
    parts.push(
      fragment(
        step(dotSteps.get(region) ?? 1),
        `<g data-region="${esc(region)}">${pts.map((p) => `<circle cx="${p.x}" cy="${p.y}" r="${placed.dotR}" fill="${INK}"/>`).join('')}</g>`,
      ),
    );

  const states = xStates(block);
  if (block.hasX && states.length) {
    const s = X_SIZE;
    // Static: only where x ends up. Animated: each place from its click until the click x leaves it.
    const shown = animate ? states : states.slice(-1);
    for (const st of shown) {
      const slot = placed.slots.get(st.region);
      if (!slot) continue;
      const { at } = slot;
      const body =
        (slot.leader ? `<line x1="${slot.leader.x1}" y1="${slot.leader.y1}" x2="${slot.leader.x2}" y2="${slot.leader.y2}" stroke="${INK}" stroke-width="2" stroke-dasharray="1 5" stroke-linecap="round"/>` : '') +
        `<polygon points="${at.x},${at.y - s} ${at.x + s},${at.y} ${at.x},${at.y + s} ${at.x - s},${at.y}" fill="#ffffff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
        slot.lines
          .map((l, k) => `<text x="${slot.tx}" y="${slot.ty + 6.5 + (k - (slot.lines.length - 1) / 2) * X_LINE}" text-anchor="${slot.anchor}" font-size="${X_LABEL_SIZE}" font-weight="700" fill="${INK}" stroke="#ffffff" stroke-width="4" stroke-linejoin="round" paint-order="stroke">${esc(l)}</text>`)
          .join('');
      parts.push(animate ? during(st.from, st.until, body) : `<g>${body}</g>`);
    }
  }

  for (const p of layout.pills) {
    const top = p.y - (p.lines.length * LABEL_LINE) / 2;
    parts.push(
      `<rect x="${p.x - p.w / 2}" y="${p.y - p.h / 2}" width="${p.w}" height="${p.h}" rx="${Math.min(14, p.h / 2)}" fill="#ffffff" stroke="${STROKE}" stroke-width="2.5"/>` +
        p.lines.map((l, i) => `<text x="${p.x}" y="${top + i * LABEL_LINE + 17.5}" text-anchor="middle" font-size="${LABEL_SIZE}" font-weight="700" fill="${INK}">${esc(l)}</text>`).join(''),
    );
  }

  const label = describeGroups(block, layoutWords(layout, block));
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${frame.x} ${frame.y} ${frame.w} ${frame.h}" width="${frame.w}" height="${frame.h}" style="--w:${frame.w}" font-family="${esc(FONT)}" role="img" aria-label="${esc(label)}">` +
    parts.join('') +
    `</svg>`
  );
}

const MARK = { true: '✓', false: '✗', likely: '≈' } as const;
const WORD = { true: 'True', false: 'False', likely: 'Likely' } as const;

/** The whole figure for a deck: the picture, the statements under it with ✓, ✗ or ≈, and a description in words. */
export function renderGroupsFigure(block: GroupsBlock): string {
  const svg = renderGroupsSvg(block);
  const description = describeGroups(block, layoutWords(chooseLayout(block), block));
  const states = xStates(block);
  const say = sayLines(block);
  const list = say.length
    ? `<ul class="groups-say" aria-label="Statements about the picture">${say
        .map((s) => {
          const frag = s.step > 1 ? ` fragment" data-fragment-index="${s.step}` : '';
          const changes = new Set(s.marks).size > 1;
          const base = s.conclusion ? ' say-conclusion' : '';
          const so = s.conclusion ? '<span class="say-so">So,</span> ' : '';
          const tag = s.tag ? `<span class="say-count" aria-hidden="true">${esc(s.tag)}</span><span class="visually-hidden"> (${esc(s.tag)})</span>` : '';
          if (!changes) {
            const kind = s.marks[0];
            return `<li class="say-${kind}${base}${frag}"><span class="say-mark" aria-hidden="true">${MARK[kind]}</span><span class="visually-hidden">${WORD[kind]}: </span>${so}${esc(s.text)}${tag}</li>`;
          }
          // The mark changes when x moves: each place's mark shows from the click x gets there until the click it leaves.
          const span = (i: number) => ({ from: i === 0 ? 1 : states[i].from, until: states[i].until });
          const marks = s.marks.map((kind, i) => duringHtml(span(i).from, span(i).until, `<span class="mk say-${kind}">${MARK[kind]}</span>`)).join('');
          const words = s.marks.map((kind, i) => duringHtml(span(i).from, span(i).until, `${WORD[kind]}: `)).join('');
          return `<li class="say-moves${base}${frag}"><span class="say-mark" aria-hidden="true">${marks}</span><span class="visually-hidden">${words}</span>${so}${esc(s.text)}${tag}</li>`;
        })
        .join('')}</ul>`
    : '';
  const hidden = svg.replace(/ role="img" aria-label="[^"]*"/, ' aria-hidden="true"');
  const names = block.names;
  const where = (r: Region) => describeRegion(r, block.groups, names);
  const moves =
    states.length > 1
      ? `<p class="groups-moves">The picture shows ${esc(names.x ?? 'x')} after it has moved. In the slides it starts ${esc(where(states[0].region))}${states
          .slice(1)
          .map((st) => `, then is ${esc(where(st.region))}`)
          .join('')}.</p>`
      : '';
  return `<figure class="argmap groups">${hidden}${list}${moves}<figcaption class="visually-hidden">Diagram: ${esc(description)}</figcaption></figure>`;
}
