import { esc, FONT, fragment, wrap } from '../diagram/svg';
import { describeGroups, pictureOf, sayLines, type GroupsBlock } from './block';
import { inGroup, OUT, regionsFor, type GroupId, type Picture, type Region } from './model';

/**
 * Draws a groups-and-dots picture as SVG. Circles sit in fixed positions (no layout engine);
 * dots are spread evenly inside their region, and x is a diamond with its name beside it.
 * Nothing depends on colour: each circle carries its name on a label that straddles its outline,
 * and x differs from the dots in shape.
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
    const pills = specs.map((s, i) => pillFor(circles[i], name(s.g), s.angle));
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
            { g: p, x: -25, y: 30, r: 82, angle: 270 },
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

interface Placed {
  dots: Map<Region, Pt[]>;
  x?: { at: Pt; labelRight: boolean; labelW: number };
  dotR: number;
}

const xLabelWidth = (name: string) => Math.ceil(name.length * 10.6 + 12);

function place(layout: Layout, block: GroupsBlock): Placed {
  const picture = pictureOf(block);
  const { frame } = layout;
  const step = 5;
  /** Every grid point in a region at least `margin` from any outline. */
  const grid = (margin: number) => {
    const byRegion = new Map<Region, Cand[]>();
    for (let py = frame.y; py <= frame.y + frame.h; py += step)
      for (let px = frame.x; px <= frame.x + frame.w; px += step) {
        const c = classify(layout, px, py, margin);
        if (c) (byRegion.get(c.region) ?? byRegion.set(c.region, []).get(c.region)!).push({ x: px, y: py, clear: c.clear });
      }
    return byRegion;
  };
  const grids = new Map<number, Map<Region, Cand[]>>();
  /** The points for a region: from the first (widest) margin that leaves room for `n` things. */
  const room = (region: Region, n: number): Cand[] => {
    let last: Cand[] = [];
    for (const m of MARGINS) {
      const g = grids.get(m) ?? grids.set(m, grid(m)).get(m)!;
      last = g.get(region) ?? [];
      if (last.length >= n * ROOM) break;
    }
    return last;
  };

  // x first: the point in its region with most room around it, with room beside it for its name.
  let placedX: Placed['x'];
  const dots = new Map<Region, Pt[]>();
  const xr = picture.x;
  let xCands: Cand[] | undefined;
  if (xr !== undefined) {
    const cands = room(xr, (picture.dots[xr] ?? 0) + 1);
    const labelW = xLabelWidth(block.names.x ?? 'x');
    const fits = (c: Pt, right: boolean) => {
      const x0 = right ? c.x + 15 : c.x - 15 - labelW;
      const x1 = x0 + labelW;
      return [x0, (x0 + x1) / 2, x1].every((sx) => [c.y - 11, c.y, c.y + 11].every((sy) => classify(layout, sx, sy, 3)?.region === xr));
    };
    const best = (right: boolean) => cands.filter((c) => fits(c, right)).reduce<Cand | undefined>((b, c) => (!b || c.clear > b.clear ? c : b), undefined);
    const r = best(true);
    const l = best(false);
    const pickRight = r && (!l || r.clear >= l.clear);
    const at = pickRight ? r! : l ?? cands.reduce((b, c) => (c.clear > b.clear ? c : b), cands[0] ?? { x: 0, y: 0, clear: 0 });
    placedX = { at, labelRight: pickRight || !l, labelW };
    // Dots in x's region keep clear of x and of its name.
    const x0 = placedX.labelRight ? at.x + 15 : at.x - 15 - labelW;
    xCands = cands.filter((c) => Math.hypot(c.x - at.x, c.y - at.y) > 24 && !(c.x > x0 - 10 && c.x < x0 + labelW + 10 && Math.abs(c.y - at.y) < 24));
  }

  for (const r of regionsFor(block.groups)) {
    const n = picture.dots[r] ?? 0;
    if (!n) continue;
    dots.set(r, spread(r === xr && xCands ? xCands : room(r, n), n));
  }

  // One dot size for the whole picture: as big as the most crowded region allows.
  let nearest = Infinity;
  for (const pts of dots.values())
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) nearest = Math.min(nearest, Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y));
  const dotR = Math.max(DOT_MIN, Math.min(DOT_MAX, nearest * 0.4));
  return { dots, x: placedX, dotR };
}

// ---------------------------------------------------------------------------------------------
// SVG

/** Renders the picture's SVG. With `animate` (the default) later steps are reveal.js fragments. */
export function renderGroupsSvg(block: GroupsBlock, { animate = true }: { animate?: boolean } = {}): string {
  const layout = chooseLayout(block);
  const placed = place(layout, block);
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

  if (placed.x && block.hasX) {
    const { at, labelRight } = placed.x;
    const s = X_SIZE;
    const name = block.names.x ?? 'x';
    const lx = labelRight ? at.x + 16 : at.x - 16;
    parts.push(
      fragment(
        step(block.xIn?.step ?? 1),
        `<polygon points="${at.x},${at.y - s} ${at.x + s},${at.y} ${at.x},${at.y + s} ${at.x - s},${at.y}" fill="#ffffff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
          `<text x="${lx}" y="${at.y + 6.5}" text-anchor="${labelRight ? 'start' : 'end'}" font-size="${X_LABEL_SIZE}" font-weight="700" fill="${INK}" stroke="#ffffff" stroke-width="4" stroke-linejoin="round" paint-order="stroke">${esc(name)}</text>`,
      ),
    );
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

/** The whole figure for a deck: the picture, the statements under it with ✓ or ✗, and a description in words. */
export function renderGroupsFigure(block: GroupsBlock): string {
  const svg = renderGroupsSvg(block);
  const description = describeGroups(block, layoutWords(chooseLayout(block), block));
  const say = sayLines(block);
  const list = say.length
    ? `<ul class="groups-say" aria-label="Statements about the picture">${say
        .map((s) => {
          const frag = s.step > 1 ? ` fragment" data-fragment-index="${s.step}` : '';
          const cls = `${s.true ? 'say-true' : 'say-false'}${s.conclusion ? ' say-conclusion' : ''}${frag}`;
          const so = s.conclusion ? '<span class="say-so">So,</span> ' : '';
          return `<li class="${cls}"><span class="say-mark" aria-hidden="true">${s.true ? '✓' : '✗'}</span><span class="visually-hidden">${s.true ? 'True' : 'False'}: </span>${so}${esc(s.text)}</li>`;
        })
        .join('')}</ul>`
    : '';
  const hidden = svg.replace(/ role="img" aria-label="[^"]*"/, ' aria-hidden="true"');
  return `<figure class="argmap groups">${hidden}${list}<figcaption class="visually-hidden">Diagram: ${esc(description)}</figcaption></figure>`;
}
