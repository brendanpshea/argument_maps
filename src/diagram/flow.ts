import dagre from '@dagrejs/dagre';
import {
  CLAIM_WIDTHS,
  COLOR,
  charsFor,
  esc,
  FONT,
  FONT_SIZE,
  fragment,
  LINE,
  midpoint,
  PAD,
  pathThrough,
  SLIDE_AREA,
  wrap,
} from './svg';

/**
 * General flow charts and relationship diagrams: the ```flow code block. Where `argmap` is
 * deliberately narrow (claims that support, object to or explain), `flow` draws procedures,
 * rival explanations and cause chains. Built on the same dagre layout and SVG style as argmap.
 */

export type FlowDir = 'down' | 'right' | 'up' | 'left';
/** Arrow, dashed arrow, plain line, or an arrow blocked by a circled ✗. */
export type FlowEdgeKind = 'arrow' | 'dashed' | 'line' | 'blocked';

export interface FlowNode {
  id: string;
  text: string;
  /** A key of FLOW_STYLES ('default' when none was written). */
  style: string;
  /** 1 = shown from the start; 2, 3, … = revealed on later clicks. */
  step: number;
}

export interface FlowEdge {
  from: string;
  to: string;
  kind: FlowEdgeKind;
  label?: string;
  /** No earlier than both of its nodes. */
  step: number;
}

export interface FlowGroup {
  title: string;
  members: string[];
  /** The earliest step of its members. */
  step: number;
}

export interface FlowChart {
  dir: FlowDir;
  nodes: FlowNode[];
  edges: FlowEdge[];
  groups: FlowGroup[];
  /** Sets of nodes drawn on the same rank. */
  rows: string[][];
}

/** How each node style looks. Adding a style is adding one entry here (and a line in decks/README.md). */
export interface FlowStyle {
  shape: 'box' | 'hexagon' | 'none';
  stroke: string;
  strokeWidth: number;
  dash?: string;
  fill: string;
  textColor: string;
  bold?: boolean;
  /** A small circled ✗ on the corner (so "ruled out" doesn't depend on colour or dashes alone). */
  badge?: boolean;
  /** How the screen-reader description names the style. */
  describe?: string;
}

export const FLOW_STYLES: Record<string, FlowStyle> = {
  default: { shape: 'box', stroke: '#8a8f98', strokeWidth: 2, fill: '#ffffff', textColor: '#1f2328' },
  fact: { shape: 'box', stroke: '#1f2328', strokeWidth: 3.5, fill: '#f3f4f6', textColor: '#1f2328', describe: 'fact' },
  key: { shape: 'box', stroke: COLOR.explanation, strokeWidth: 3, fill: '#efeafa', textColor: '#1f2328', bold: true, describe: 'key' },
  out: { shape: 'box', stroke: '#8a8f98', strokeWidth: 2, dash: '6 4', fill: '#ffffff', textColor: '#646a72', badge: true, describe: 'ruled out' },
  question: { shape: 'hexagon', stroke: '#b7791f', strokeWidth: 2.5, fill: '#fdf6e7', textColor: '#1f2328', describe: 'question' },
  plain: { shape: 'none', stroke: 'none', strokeWidth: 0, fill: 'none', textColor: '#1f2328' },
};

const STYLE_NAMES = Object.keys(FLOW_STYLES).filter((s) => s !== 'default');
const DIRS: Record<string, FlowDir> = { down: 'down', right: 'right', up: 'up', left: 'left' };
const RANKDIR: Record<FlowDir, string> = { down: 'TB', right: 'LR', up: 'BT', left: 'RL' };
const ID = '[A-Za-z][\\w-]*';
const IDS = `${ID}(?:\\s*,\\s*${ID})*`;
const EDGE_KINDS: Record<string, FlowEdgeKind> = { '->': 'arrow', '-->': 'dashed', '--': 'line', '-x': 'blocked' };

/**
 * Parses the `flow` code-block syntax (see decks/README.md):
 *
 *   id: text  [style]  @n      a node
 *   a -> b : label  @n         an edge (also -->, --, -x); chains (a -> b -> c) and fans (a, b -> c) expand
 *   row: a b c                 nodes on the same rank
 *   group Title: a b c         a light box around nodes
 *
 * Blank lines and lines starting with # or // are ignored. `row` and `group` can't be node ids.
 */
export function parseFlow(source: string, options: Record<string, string> = {}): { chart: FlowChart; errors: string[] } {
  const errors: string[] = [];
  let dir: FlowDir = 'down';
  for (const [key, value] of Object.entries(options)) {
    if (key === 'dir') {
      if (DIRS[value]) dir = DIRS[value];
      else errors.push(`unknown dir "${value}" (use down, right, up or left)`);
    } else errors.push(`unknown option "${key}" (the only one is dir=down|right|up|left)`);
  }

  const nodes: FlowNode[] = [];
  const edges: (FlowEdge & { line: number; explicitStep?: number })[] = [];
  const rowDecls: { ids: string[]; line: number }[] = [];
  const groupDecls: { title: string; ids: string[]; line: number }[] = [];

  source.split('\n').forEach((raw, i) => {
    let line = raw.trim();
    if (!line || line.startsWith('#') || line.startsWith('//')) return;
    const where = `line ${i + 1}`;

    const row = line.match(/^row\s*:\s*(.*)$/);
    if (row) {
      const ids = row[1].split(/[\s,]+/).filter(Boolean);
      if (ids.length < 2) errors.push(`${where}: a row needs at least two node IDs`);
      else rowDecls.push({ ids, line: i + 1 });
      return;
    }
    const group = line.match(/^group\s+(.+):\s*(.*)$/);
    if (group) {
      const ids = group[2].split(/[\s,]+/).filter(Boolean);
      if (!ids.length) errors.push(`${where}: group "${group[1].trim()}" has no node IDs`);
      else groupDecls.push({ title: group[1].trim(), ids, line: i + 1 });
      return;
    }

    // A node: `id: text`, optionally ending in [style] and/or @n (either order).
    if (new RegExp(`^${ID}\\s*:`).test(line)) {
      const m = line.match(new RegExp(`^(${ID})\\s*:\\s*(.*)$`))!;
      const id = m[1];
      let rest = m[2].trim();
      let step: number | undefined;
      let style: string | undefined;
      for (let more = true; more; ) {
        more = false;
        const stepMatch = rest.match(/(?:^|\s)@(\d+)\s*$/);
        if (stepMatch && step === undefined) {
          step = Number(stepMatch[1]);
          rest = rest.slice(0, stepMatch.index).trim();
          more = true;
        }
        const styleMatch = rest.match(/(?:^|\s)\[([^\]]*)\]\s*$/);
        if (styleMatch && style === undefined) {
          style = styleMatch[1].trim();
          rest = rest.slice(0, styleMatch.index).trim();
          more = true;
        }
      }
      if (id === 'row' || id === 'group') errors.push(`${where}: "${id}" is reserved (for ${id} lines); choose another node ID`);
      if (nodes.some((n) => n.id === id)) errors.push(`${where}: node ${id} is defined twice`);
      if (style !== undefined && (style === 'default' || !FLOW_STYLES[style] || !Object.hasOwn(FLOW_STYLES, style))) {
        errors.push(`${where}: unknown style "[${style}]" (use ${STYLE_NAMES.join(', ')})`);
        style = undefined;
      }
      if (!rest) errors.push(`${where}: node ${id} has no text`);
      nodes.push({ id, text: rest, style: style ?? 'default', step: Math.max(1, step ?? 1) });
      return;
    }

    // An edge line: `a, b -> c -> d : label @n`.
    let step: number | undefined;
    const stepMatch = line.match(/\s@(\d+)\s*$/);
    if (stepMatch) {
      step = Number(stepMatch[1]);
      line = line.slice(0, stepMatch.index).trim();
    }
    let label: string | undefined;
    const colon = line.indexOf(':');
    if (colon >= 0) {
      label = line.slice(colon + 1).trim() || undefined;
      line = line.slice(0, colon).trim();
    }
    const parts = line.split(/\s+(-->|->|--|-x)\s+/);
    const sides = parts.filter((_, k) => k % 2 === 0);
    if (parts.length < 3 || sides.some((s) => !new RegExp(`^${IDS}$`).test(s))) {
      errors.push(`${where}: expected "ID: text", an edge like "a -> b : label", "row: a b" or "group Title: a b", got "${raw.trim()}"`);
      return;
    }
    for (let k = 0; k + 2 < parts.length; k += 2) {
      const kind = EDGE_KINDS[parts[k + 1]];
      for (const from of parts[k].split(/\s*,\s*/))
        for (const to of parts[k + 2].split(/\s*,\s*/)) {
          if (from === to) errors.push(`${where}: ${from} can't point at itself`);
          else if (edges.some((e) => e.from === from && e.to === to)) errors.push(`${where}: ${from} → ${to} is already in the chart`);
          else edges.push({ from, to, kind, label, step: 1, explicitStep: step, line: i + 1 });
        }
    }
  });

  if (!nodes.length) errors.push('the chart is empty: add nodes like "a: Some text"');
  const byId = new Map(nodes.map((n) => [n.id, n]));
  for (const e of edges) {
    for (const id of [e.from, e.to]) if (!byId.has(id)) errors.push(`line ${e.line}: no node with ID ${id}`);
    const from = byId.get(e.from);
    const to = byId.get(e.to);
    e.step = Math.max(e.explicitStep ?? 1, from?.step ?? 1, to?.step ?? 1);
  }

  const rows: string[][] = [];
  for (const r of rowDecls) {
    const unknown = r.ids.filter((id) => !byId.has(id));
    for (const id of unknown) errors.push(`line ${r.line}: row names ${id}, but there is no node with ID ${id}`);
    if (!unknown.length) rows.push([...new Set(r.ids)]);
  }
  const groups: FlowGroup[] = [];
  const inGroup = new Map<string, string>();
  for (const g of groupDecls) {
    const unknown = g.ids.filter((id) => !byId.has(id));
    for (const id of unknown) errors.push(`line ${g.line}: group "${g.title}" names ${id}, but there is no node with ID ${id}`);
    if (unknown.length) continue;
    const members = [...new Set(g.ids)];
    for (const id of members) {
      const other = inGroup.get(id);
      if (other !== undefined) errors.push(`line ${g.line}: node ${id} is already in group "${other}"`);
      else inGroup.set(id, g.title);
    }
    groups.push({ title: g.title, members, step: Math.min(...members.map((id) => byId.get(id)!.step)) });
  }

  return {
    chart: { dir, nodes, edges: edges.map(({ line: _l, explicitStep: _s, ...e }) => e), groups, rows },
    errors,
  };
}

// ---------------------------------------------------------------------------------------------
// Layout

const NODE_PAD_X = PAD;
const HEX_INSET = 20;
const MIN_WIDTH = 96;
const GROUP_PAD = 16;
const GROUP_TITLE = 24;
const MARGIN = 12;
const EDGE_COLOR = '#3d434b';
const LABEL_H = 22;

type Pt = { x: number; y: number };

/**
 * Each node's rank: its longest-path distance from the top, with `row` members forced equal.
 * (dagre has no "same rank" constraint, so ranks are assigned here and handed to it.)
 */
function computeRanks(chart: FlowChart): Map<string, number> {
  const parent = new Map(chart.nodes.map((n) => [n.id, n.id]));
  const find = (x: string): string => (parent.get(x) === x ? x : (parent.set(x, find(parent.get(x)!)), parent.get(x)!));
  for (const row of chart.rows) for (const id of row.slice(1)) parent.set(find(id), find(row[0]));
  const out = new Map<string, Set<string>>();
  for (const e of chart.edges) {
    const a = find(e.from);
    const b = find(e.to);
    if (a !== b) out.set(a, (out.get(a) ?? new Set()).add(b));
  }
  // Depth-first, dropping edges that close a cycle, then longest path in finishing order.
  const state = new Map<string, 1 | 2>();
  const dag = new Map<string, string[]>();
  const order: string[] = [];
  const visit = (v: string) => {
    state.set(v, 1);
    const kept: string[] = [];
    for (const w of out.get(v) ?? []) {
      if (state.get(w) === 1) continue;
      kept.push(w);
      if (!state.has(w)) visit(w);
    }
    dag.set(v, kept);
    state.set(v, 2);
    order.push(v);
  };
  for (const n of chart.nodes) if (!state.has(find(n.id))) visit(find(n.id));
  const rank = new Map<string, number>();
  for (const v of [...order].reverse()) {
    const r = rank.get(v) ?? 0;
    rank.set(v, r);
    for (const w of dag.get(v) ?? []) rank.set(w, Math.max(rank.get(w) ?? 0, r + 1));
  }
  return new Map(chart.nodes.map((n) => [n.id, rank.get(find(n.id)) ?? 0]));
}

/** Where a ray from `c` towards `q` leaves the convex polygon (null if it doesn't). */
function exitPoint(c: Pt, q: Pt, poly: Pt[]): Pt | null {
  const dx = q.x - c.x;
  const dy = q.y - c.y;
  let best: number | null = null;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const ex = b.x - a.x;
    const ey = b.y - a.y;
    const den = dx * ey - dy * ex;
    if (Math.abs(den) < 1e-9) continue;
    const t = ((a.x - c.x) * ey - (a.y - c.y) * ex) / den;
    const s = ((a.x - c.x) * dy - (a.y - c.y) * dx) / den;
    if (t > 0 && s >= -1e-9 && s <= 1 + 1e-9 && (best === null || t < best)) best = t;
  }
  return best === null ? null : { x: c.x + dx * best, y: c.y + dy * best };
}

/** The outline of a node, as a polygon (a box's corners, or a hexagon's six points). */
function outline(shape: FlowStyle['shape'], x: number, y: number, w: number, h: number): Pt[] {
  if (shape === 'hexagon')
    return [
      { x: x + HEX_INSET, y },
      { x: x + w - HEX_INSET, y },
      { x: x + w, y: y + h / 2 },
      { x: x + w - HEX_INSET, y: y + h },
      { x: x + HEX_INSET, y: y + h },
      { x, y: y + h / 2 },
    ];
  return [
    { x, y },
    { x: x + w, y },
    { x: x + w, y: y + h },
    { x, y: y + h },
  ];
}

const labelWidth = (text: string) => Math.ceil(text.length * 6.9 + 20);

/** A point `f` of the way along a polyline (by length). */
function along(points: Pt[], f: number): Pt {
  const lens = points.slice(1).map((p, i) => Math.hypot(p.x - points[i].x, p.y - points[i].y));
  let want = lens.reduce((a, b) => a + b, 0) * f;
  for (let i = 0; i < lens.length; i++) {
    if (want <= lens[i] || i === lens.length - 1) {
      const t = lens[i] ? Math.min(1, want / lens[i]) : 0;
      return { x: points[i].x + (points[i + 1].x - points[i].x) * t, y: points[i].y + (points[i + 1].y - points[i].y) * t };
    }
    want -= lens[i];
  }
  return points[0];
}

interface Placed {
  box: { x: number; y: number; w: number; h: number };
  lines: string[];
}

function layOut(chart: FlowChart, tier: number) {
  const ranks = computeRanks(chart);
  const g = new dagre.graphlib.Graph();
  const gap = 46;
  g.setGraph({
    rankdir: RANKDIR[chart.dir],
    nodesep: gap,
    ranksep: 54,
    edgesep: 18,
    marginx: MARGIN,
    marginy: MARGIN,
    ranker: (graph: InstanceType<typeof dagre.graphlib.Graph>) => {
      for (const v of graph.nodes()) (graph.node(v) as { rank?: number }).rank = 2 * (ranks.get(v.slice(2)) ?? 0);
    },
  } as object);
  g.setDefaultEdgeLabel(() => ({}));
  const sizes = new Map<string, Placed['lines']>();
  for (const n of chart.nodes) {
    const style = FLOW_STYLES[n.style];
    const inset = style.shape === 'hexagon' ? HEX_INSET : 0;
    const lines = wrap(n.text, charsFor(tier - 2 * inset));
    sizes.set(n.id, lines);
    const perChar = style.bold ? 9.6 : 8.8;
    const fit = Math.ceil(2 * NODE_PAD_X + 2 * inset + Math.max(...lines.map((t) => t.length)) * perChar + 8);
    const width = style.shape === 'none' ? Math.ceil(Math.max(...lines.map((t) => t.length)) * perChar) + 8 : Math.min(tier, Math.max(MIN_WIDTH, fit));
    const height = PAD * 2 + lines.length * LINE + (style.shape === 'hexagon' ? 8 : 0);
    g.setNode(`n:${n.id}`, { width, height });
  }
  for (const e of chart.edges)
    g.setEdge(`n:${e.from}`, `n:${e.to}`, e.label ? { width: labelWidth(e.label), height: LABEL_H, labelpos: 'c' } : {});
  dagre.layout(g);

  // Edge paths, ended on each node's real outline (hexagons are narrower than the box dagre knows).
  const shapeOf = (id: string) => FLOW_STYLES[chart.nodes.find((n) => n.id === id)!.style].shape;
  const edgePoints = chart.edges.map((e) => {
    const label = g.edge(`n:${e.from}`, `n:${e.to}`) as { points: Pt[]; x?: number; y?: number };
    const a = g.node(`n:${e.from}`);
    const b = g.node(`n:${e.to}`);
    const pts = label.points.map((p) => ({ x: p.x, y: p.y }));
    const poly = (n: typeof a, id: string) => outline(shapeOf(id), n.x - n.width / 2, n.y - n.height / 2, n.width, n.height);
    const start = exitPoint(a, pts.length > 2 ? pts[1] : b, poly(a, e.from));
    const end = exitPoint(b, pts.length > 2 ? pts[pts.length - 2] : a, poly(b, e.to));
    if (start) pts[0] = start;
    if (end) pts[pts.length - 1] = end;
    // The label sits on the drawn (smoothed) curve, at the control point dagre reserved room at.
    let at = midpoint(pts);
    if (label.x !== undefined && label.y !== undefined && pts.length > 2) {
      let k = 1;
      for (let j = 1; j < pts.length - 1; j++) if (Math.hypot(pts[j].x - label.x, pts[j].y - label.y) < Math.hypot(pts[k].x - label.x, pts[k].y - label.y)) k = j;
      const mid = (a: Pt, b: Pt) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
      const s = k === 1 ? pts[0] : mid(pts[k - 1], pts[k]);
      const e = k === pts.length - 2 ? pts[k + 1] : mid(pts[k], pts[k + 1]);
      at = { x: 0.25 * s.x + 0.5 * pts[k].x + 0.25 * e.x, y: 0.25 * s.y + 0.5 * pts[k].y + 0.25 * e.y };
    }
    return { points: pts, label: at };
  });

  const nodeBox = (id: string) => {
    const n = g.node(`n:${id}`);
    return { x: n.x - n.width / 2, y: n.y - n.height / 2, w: n.width, h: n.height };
  };
  const groupBoxes = chart.groups.map((grp) => {
    const boxes = grp.members.map(nodeBox);
    const x = Math.min(...boxes.map((b) => b.x)) - GROUP_PAD;
    const y = Math.min(...boxes.map((b) => b.y)) - GROUP_PAD - GROUP_TITLE;
    return { x, y, w: Math.max(...boxes.map((b) => b.x + b.w)) + GROUP_PAD - x, h: Math.max(...boxes.map((b) => b.y + b.h)) + GROUP_PAD - y };
  });

  // The drawing's extent, from everything drawn.
  const xs: number[] = [];
  const ys: number[] = [];
  for (const n of chart.nodes) {
    const b = nodeBox(n.id);
    xs.push(b.x - 10, b.x + b.w + 10);
    ys.push(b.y - 10, b.y + b.h + 10);
  }
  for (const b of groupBoxes) (xs.push(b.x, b.x + b.w), ys.push(b.y, b.y + b.h));
  chart.edges.forEach((e, i) => {
    for (const p of edgePoints[i].points) (xs.push(p.x), ys.push(p.y));
    if (e.label) {
      const m = edgePoints[i].label;
      const w = labelWidth(e.label);
      xs.push(m.x - w / 2, m.x + w / 2);
      ys.push(m.y - LABEL_H / 2, m.y + LABEL_H / 2);
    }
  });
  const minX = Math.min(...xs) - MARGIN;
  const minY = Math.min(...ys) - MARGIN;
  const width = Math.ceil(Math.max(...xs) + MARGIN - minX);
  const height = Math.ceil(Math.max(...ys) + MARGIN - minY);
  return { sizes, nodeBox, groupBoxes, edgePoints, minX, minY, width, height, scale: Math.min(SLIDE_AREA.width / width, SLIDE_AREA.height / height) };
}

// Marker ids are global to the page (see svg.ts), so each chart gets its own.
let flowCount = 0;

/**
 * Renders a flow chart as a standalone SVG string. With `animate` (the default), later steps
 * are reveal.js fragments; without it, the SVG shows the finished chart (for PNG export).
 */
export function renderFlowSvg(chart: FlowChart, { animate = true }: { animate?: boolean } = {}): string {
  const arrowId = `flow${++flowCount}-arrow`;
  const step = (n: number) => (animate ? n : 1);
  // Same rule as argmap: the width that would show the chart largest on a slide wins; ties go to the narrower.
  const L = CLAIM_WIDTHS.map((tier) => layOut(chart, tier)).reduce((best, next) => (next.scale > best.scale * 1.08 ? next : best));

  const groupEls = chart.groups.map((grp, i) => {
    const b = L.groupBoxes[i];
    const titleW = Math.min(b.w - 20, grp.title.length * 7.6 + 20);
    return fragment(
      step(grp.step),
      `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="14" fill="#f6f7f9" stroke="#b9bdc4" stroke-width="1.5"/>` +
        `<rect x="${b.x + 10}" y="${b.y - 10}" width="${titleW}" height="22" rx="11" fill="#ffffff" stroke="#b9bdc4" stroke-width="1.5"/>` +
        `<text x="${b.x + 10 + titleW / 2}" y="${b.y + 5}" text-anchor="middle" font-size="12.5" font-weight="700" letter-spacing="0.3" fill="#4f545b">${esc(grp.title)}</text>`,
    );
  });

  const nodeEls = chart.nodes.map((n) => {
    const style = FLOW_STYLES[n.style];
    const b = L.nodeBox(n.id);
    const lines = L.sizes.get(n.id)!;
    const parts: string[] = [];
    const attrs = `fill="${style.fill}" stroke="${style.stroke}" stroke-width="${style.strokeWidth}"${style.dash ? ` stroke-dasharray="${style.dash}"` : ''}`;
    if (style.shape === 'box') parts.push(`<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="8" ${attrs}/>`);
    if (style.shape === 'hexagon')
      parts.push(`<polygon points="${outline('hexagon', b.x, b.y, b.w, b.h).map((p) => `${p.x},${p.y}`).join(' ')}" ${attrs} stroke-linejoin="round"/>`);
    const top = b.y + b.h / 2 - (lines.length * LINE) / 2;
    lines.forEach((line, i) =>
      parts.push(
        `<text x="${b.x + b.w / 2}" y="${top + i * LINE + 14.5}" text-anchor="middle" font-size="${FONT_SIZE}"${style.bold ? ' font-weight="700"' : ''} fill="${style.textColor}">${esc(line)}</text>`,
      ),
    );
    if (style.badge) {
      const cx = b.x + b.w;
      const cy = b.y;
      parts.push(
        `<circle cx="${cx}" cy="${cy}" r="10" fill="#fff" stroke="${COLOR.failed}" stroke-width="2"/>` +
          `<text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="${COLOR.failed}">✗</text>`,
      );
    }
    return fragment(step(n.step), parts.join(''));
  });

  const edgeEls = chart.edges.map((e, i) => {
    const { points, label } = L.edgePoints[i];
    const blocked = e.kind === 'blocked';
    const color = blocked ? COLOR.failed : EDGE_COLOR;
    const dash = e.kind === 'dashed' ? ' stroke-dasharray="8 6"' : '';
    const marker = e.kind === 'line' ? '' : ` marker-end="url(#${arrowId}${blocked ? '-grey' : ''})"`;
    const parts = [`<path d="${pathThrough(points)}" fill="none" stroke="${color}" stroke-width="2.4"${dash}${marker}/>`];
    if (blocked) {
      // "Doesn't get through": a circled ✗ breaks the line (nearer the target if a label sits at the middle).
      const m = e.label ? along(points, 0.78) : along(points, 0.5);
      parts.push(
        `<circle cx="${m.x}" cy="${m.y}" r="10" fill="#fff" stroke="${color}" stroke-width="2"/>` +
          `<text x="${m.x}" y="${m.y + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="${color}">✗</text>`,
      );
    }
    if (e.label) {
      const w = labelWidth(e.label);
      parts.push(
        `<rect x="${label.x - w / 2}" y="${label.y - LABEL_H / 2}" width="${w}" height="${LABEL_H}" rx="${LABEL_H / 2}" fill="#ffffff" stroke="#c4c8ce" stroke-width="1.5"/>` +
          `<text x="${label.x}" y="${label.y + 4.5}" text-anchor="middle" font-size="12.5" fill="#2b3036">${esc(e.label)}</text>`,
      );
    }
    return fragment(step(e.step), parts.join(''));
  });

  const marker = (id: string, color: string) =>
    `<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${color}"/></marker>`;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${L.width} ${L.height}" width="${L.width}" height="${L.height}" style="--w:${L.width}" font-family="${esc(FONT)}" role="img" aria-label="${esc(describeFlow(chart))}">` +
    `<defs>${marker(arrowId, EDGE_COLOR)}${marker(`${arrowId}-grey`, COLOR.failed)}</defs>` +
    `<g transform="translate(${-L.minX},${-L.minY})">${groupEls.join('')}${nodeEls.join('')}${edgeEls.join('')}</g></svg>`
  );
}

/** A plain-text description of the chart for screen readers. */
export function describeFlow(chart: FlowChart): string {
  const bare = (t: string) => t.replace(/[.\s]+$/, '');
  const name = (id: string) => {
    const n = chart.nodes.find((x) => x.id === id);
    if (!n) return id;
    const note = FLOW_STYLES[n.style]?.describe;
    return `${bare(n.text)}${note ? ` (${note})` : ''}`;
  };
  const parts = ['Flow chart.'];
  for (const e of chart.edges) {
    const label = e.label ? `: ${bare(e.label)}` : '';
    if (e.kind === 'line') parts.push(`${name(e.from)} — ${name(e.to)}${label}.`);
    else if (e.kind === 'blocked') parts.push(`${name(e.from)} → ${name(e.to)} is blocked${label}.`);
    else parts.push(`${name(e.from)} → ${name(e.to)}${label}${e.kind === 'dashed' ? ' (dashed)' : ''}.`);
  }
  const linked = new Set(chart.edges.flatMap((e) => [e.from, e.to]));
  const alone = chart.nodes.filter((n) => !linked.has(n.id));
  if (alone.length) parts.push(`${chart.edges.length ? 'Also: ' : ''}${alone.map((n) => name(n.id)).join('; ')}.`);
  for (const grp of chart.groups) parts.push(`Group ${grp.title}: ${grp.members.map((id) => bare(chart.nodes.find((n) => n.id === id)?.text ?? id)).join('; ')}.`);
  return parts.join(' ');
}
