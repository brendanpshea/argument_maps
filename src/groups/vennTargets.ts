import { esc, FONT } from '../diagram/svg';
import { INK, overlaps, pillBox, standardLayout, STROKE, X_LABEL_SIZE, X_SIZE, type Box, type Layout } from './draw';
import { regionsFor, type GroupId, type Names, type Region } from './model';
import {
  anchorsOf,
  awaySlot,
  EMPTY_H,
  EMPTY_W,
  nameSlot,
  outlineDist,
  regionAt,
  same,
  shadeRegion,
  vennDefs,
  type Anchor,
  type Pt,
  type VennSlot,
} from './venn';
import { adjacent, lineGroup, lineLabel, parsePlace, placeId, placeWords, regionLabel, type VennFocus } from './vennStep';

/**
 * Where things go in the student's Venn diagram: a place for the individual's mark in every region and on every
 * line between two neighbouring regions (the deck's geometry, reused), the name of each, and the SVG of a
 * picture in progress. Nothing here depends on the answer, so the picture never jumps when the student changes it.
 */

export interface VennTarget {
  /** A region name, or two joined by `|` for the line between them. */
  id: string;
  kind: 'region' | 'line';
  regions: Region[];
  /** Where the mark (and, for a line, its handle) sits, in picture units. */
  at: Pt;
  /** "wizards only" / "the wizards line inside hat-owners". */
  label: string;
  slot: VennSlot;
}

export interface VennLayout {
  layout: Layout;
  groups: GroupId[];
  targets: VennTarget[];
  byId: Map<string, VennTarget>;
  /** Where "empty" can be written in a shaded region, if it fits. */
  empty: Map<Region, Pt>;
  /** Targets the picture could not place (should be none). */
  missing: string[];
}

const cache = new Map<string, VennLayout>();
const CANDIDATES = 10;

function bestSlot(layout: Layout, pool: Anchor[], name: string): { a: Anchor; slot: VennSlot } | null {
  const sorted = [...pool].sort((p, q) => q.clear - p.clear).slice(0, CANDIDATES);
  let best: { a: Anchor; slot: VennSlot; score: number; inlineOk: boolean } | undefined;
  for (const a of sorted) {
    const s = nameSlot(layout, a, name);
    if (s && (!best || s.score < best.score)) best = { a, ...s };
  }
  if (best && !best.inlineOk) {
    const away = awaySlot(layout, best.a, name);
    if (away && away.score < best.score) best = { ...best, ...away };
  }
  if (!best) {
    // No room beside the mark for its name: stand the name in the open space outside the circles, joined by a dotted line.
    for (const a of sorted) {
      const away = awaySlot(layout, a, name);
      if (away && (!best || away.score < best.score)) best = { a, ...away, inlineOk: false };
    }
  }
  return best ?? null;
}

/** The layout and every place a mark can go. `markName` is the individual's name (labels the mark), if there is one. */
export function vennLayout(groups: GroupId[], names: Names): VennLayout {
  const cacheKey = JSON.stringify([groups, names.plural, names.x ?? null]);
  const hit = cache.get(cacheKey);
  if (hit) return hit;
  const layout0 = standardLayout(groups, (g) => names.plural[g] ?? g);
  const { interior, lines } = anchorsOf(layout0);
  const name = names.x ?? 'x';
  const all = regionsFor(groups);
  const targets: VennTarget[] = [];
  const missing: string[] = [];
  for (const r of all) {
    const found = bestSlot(layout0, interior.filter((a) => a.touching[0] === r), name);
    if (!found) missing.push(r);
    else targets.push({ id: r, kind: 'region', regions: [r], at: found.slot.at, label: regionLabel(r, groups, names), slot: found.slot });
  }
  for (let i = 0; i < all.length; i++)
    for (let j = i + 1; j < all.length; j++) {
      if (!adjacent(all[i], all[j])) continue;
      const id = placeId([all[i], all[j]], groups)!;
      const pair = [all[i], all[j]];
      // Where the line is short, the mark may also touch a neighbouring region a little: take the points that touch the fewest others.
      const exact = lines.filter((a) => same(a.touching, pair));
      const near = lines.filter((a) => pair.every((r) => a.touching.includes(r))).sort((p, q) => p.touching.length - q.touching.length || q.clear - p.clear);
      const fewest = near.length ? near.filter((a) => a.touching.length === near[0].touching.length) : [];
      const found = bestSlot(layout0, exact.length ? exact : fewest, name);
      if (!found) missing.push(id);
      else targets.push({ id, kind: 'line', regions: id.split('|'), at: found.slot.at, label: lineLabel(id.split('|')[0], id.split('|')[1], groups, names), slot: found.slot });
    }
  // The frame grows to take in every name that does not fit in it.
  const f = layout0.frame;
  let x0 = f.x;
  let y0 = f.y;
  let x1 = f.x + f.w;
  let y1 = f.y + f.h;
  for (const t of targets) {
    x0 = Math.min(x0, t.slot.box.x0 - 6);
    y0 = Math.min(y0, t.slot.box.y0 - 6);
    x1 = Math.max(x1, t.slot.box.x1 + 6);
    y1 = Math.max(y1, t.slot.box.y1 + 6);
  }
  const layout: Layout = { ...layout0, frame: { x: x0, y: y0, w: x1 - x0, h: y1 - y0 } };

  // "empty" in each region where it fits, clear of the outlines and the group labels.
  const empty = new Map<Region, Pt>();
  const pills = layout.pills.map(pillBox);
  for (const r of all) {
    let bestClear = -1;
    for (let y = layout.frame.y; y <= layout.frame.y + layout.frame.h; y += 6)
      for (let x = layout.frame.x; x <= layout.frame.x + layout.frame.w; x += 6) {
        if (regionAt(layout, x, y) !== r) continue;
        const clear = Math.min(...outlineDist(layout, x, y));
        if (clear <= bestClear) continue;
        const box: Box = { x0: x - EMPTY_W / 2, y0: y - EMPTY_H / 2, x1: x + EMPTY_W / 2, y1: y + EMPTY_H / 2 };
        if (pills.some((p) => overlaps(box, p, 4))) continue;
        let fits = true;
        for (let yy = box.y0; fits && yy <= box.y1; yy += 6)
          for (let xx = box.x0; xx <= box.x1; xx += 6) if (regionAt(layout, xx, yy) !== r || Math.min(...outlineDist(layout, xx, yy)) < 5) fits = false;
        if (fits) {
          bestClear = clear;
          empty.set(r, { x, y });
        }
      }
  }
  const out: VennLayout = { layout, groups, targets, byId: new Map(targets.map((t) => [t.id, t])), empty, missing };
  cache.set(cacheKey, out);
  return out;
}

/** The region under a point of the picture (taps in the picture use this). */
export const regionAtPoint = (vl: VennLayout, x: number, y: number): Region => regionAt(vl.layout, x, y);

// ---------------------------------------------------------------------------------------------
// Words for the picture

/** What a screen reader hears for the picture as it stands. */
export function describeStudentVenn(vl: VennLayout, names: Names, shaded: Region[], mark: string | null): string {
  const { groups } = vl;
  const parts = [`Venn diagram. Circles: ${groups.map((g) => names.plural[g] ?? g).join(', ')}.`];
  const sh = regionsFor(groups).filter((r) => shaded.includes(r));
  parts.push(sh.length ? `Shaded (hatched, so empty): ${sh.map((r) => regionLabel(r, groups, names)).join('; ')}.` : 'Nothing is shaded yet.');
  if (names.x) {
    const place = mark ? parsePlace(mark, groups) : null;
    parts.push(place ? `The mark for ${names.x} (a diamond) is ${placeWords(place, groups, names)}.` : `The mark for ${names.x} is not placed yet.`);
  }
  return parts.join(' ');
}

// ---------------------------------------------------------------------------------------------
// SVG

export interface VennDrawing {
  shaded: Region[];
  mark: string | null;
  focus?: VennFocus;
  uid: string;
  names: Names;
  /** No "empty" labels or focus: not used yet; reserved. */
  label?: string;
}

/** The SVG of the diagram as the student has drawn it so far. */
export function renderStudentVenn(vl: VennLayout, d: VennDrawing): string {
  const { layout } = vl;
  const { frame } = layout;
  const { uid } = d;
  const defs = vennDefs(layout, uid);
  defs.push(`<pattern id="${uid}-ghost" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2" fill="${INK}"/></pattern>`);
  const parts: string[] = [`<defs>${defs.join('')}</defs>`];
  parts.push(`<rect x="${frame.x}" y="${frame.y}" width="${frame.w}" height="${frame.h}" rx="12" fill="#ffffff" stroke="#b9bdc4" stroke-width="1.5"/>`);
  const block = { groups: vl.groups };
  for (const r of regionsFor(vl.groups)) if (d.shaded.includes(r)) parts.push(shadeRegion(r, block, layout, uid));
  if (d.focus && d.focus.kind !== 'mark') {
    // One piece shown with dots (not hatching) and a dashed outline of the circles around it: the hint.
    const f = d.focus;
    const inner = `<rect x="${frame.x}" y="${frame.y}" width="${frame.w}" height="${frame.h}" fill="url(#${uid}-ghost)" opacity="0.55"/>`;
    let clipped = inner;
    for (const g of vl.groups) clipped = `<g clip-path="url(#${uid}-${f.region.split('&').includes(g) ? 'in' : 'out'}-${g})">${clipped}</g>`;
    parts.push(`<g data-focus="${f.kind}">${clipped}</g>`);
  }
  for (const c of layout.circles) parts.push(`<circle cx="${c.x}" cy="${c.y}" r="${c.r}" fill="none" stroke="${STROKE}" stroke-width="3"/>`);
  for (const r of d.shaded) {
    const at = vl.empty.get(r);
    if (at && regionsFor(vl.groups).includes(r))
      parts.push(`<text x="${at.x}" y="${at.y + 6}" text-anchor="middle" font-size="19" font-style="italic" font-weight="700" fill="#454b53" stroke="#ffffff" stroke-width="5" stroke-linejoin="round" paint-order="stroke">empty</text>`);
  }
  if (d.focus?.kind === 'mark') {
    const t = vl.byId.get(d.focus.id);
    if (t) parts.push(`<circle cx="${t.at.x}" cy="${t.at.y}" r="${X_SIZE + 11}" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="5 5" data-focus="mark"/>`);
  }
  const mark = d.mark ? vl.byId.get(placeId(parsePlace(d.mark, vl.groups) ?? [], vl.groups) ?? '') : undefined;
  if (mark && d.names.x) {
    const { at } = mark.slot;
    const s = X_SIZE;
    parts.push(
      (mark.slot.leader ? `<line x1="${mark.slot.leader.x1}" y1="${mark.slot.leader.y1}" x2="${mark.slot.leader.x2}" y2="${mark.slot.leader.y2}" stroke="${INK}" stroke-width="2" stroke-dasharray="1 5" stroke-linecap="round"/>` : '') +
        `<polygon points="${at.x},${at.y - s} ${at.x + s},${at.y} ${at.x},${at.y + s} ${at.x - s},${at.y}" fill="#ffffff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
        mark.slot.lines
          .map((l, k) => `<text x="${mark.slot.tx}" y="${mark.slot.ty + 6.5 + (k - (mark.slot.lines.length - 1) / 2) * 22}" text-anchor="${mark.slot.anchor}" font-size="${X_LABEL_SIZE}" font-weight="700" fill="${INK}" stroke="#ffffff" stroke-width="4" stroke-linejoin="round" paint-order="stroke">${esc(l)}</text>`)
          .join(''),
    );
  }
  for (const p of layout.pills) {
    const top = p.y - (p.lines.length * 24) / 2;
    parts.push(
      `<rect x="${p.x - p.w / 2}" y="${p.y - p.h / 2}" width="${p.w}" height="${p.h}" rx="${Math.min(14, p.h / 2)}" fill="#ffffff" stroke="${STROKE}" stroke-width="2.5"/>` +
        p.lines.map((l, i) => `<text x="${p.x}" y="${top + i * 24 + 17.5}" text-anchor="middle" font-size="20" font-weight="700" fill="${INK}">${esc(l)}</text>`).join(''),
    );
  }
  const label = d.label ?? describeStudentVenn(vl, d.names, d.shaded, d.mark);
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${frame.x} ${frame.y} ${frame.w} ${frame.h}" width="${frame.w}" height="${frame.h}" font-family="${esc(FONT)}" role="img" aria-label="${esc(label)}">` +
    parts.join('') +
    `</svg>`
  );
}

export { lineGroup };
