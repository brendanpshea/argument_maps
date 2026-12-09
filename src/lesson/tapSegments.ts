/**
 * Tap mode: the passage is shown as plain prose split into tappable pieces. Each marked claim is one
 * piece; the unmarked text between claims is split into sentences, and each of those is a piece too,
 * so nothing shows which pieces are claims in the argument. Short connecting words between claims
 * ("because", "so", "That is why") stay plain text.
 */

export interface TapPiece {
  start: number;
  end: number;
  /** A piece the student can tap: a marked claim or an unmarked sentence or clause. */
  tappable: boolean;
  /** The marked claim this piece is, if any. */
  claimId?: string;
}

/** Unmarked text needs at least this many words to be tappable (shorter is a connective). */
export const TAP_MIN_WORDS = 3;

const words = (s: string) => (s.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) ?? []).length;

/** Splits unmarked text into sentences (ending at . ! ? plus any closing quote or bracket) and paragraphs. */
function sentences(text: string, offset: number): TapPiece[] {
  const out: TapPiece[] = [];
  const re = /[.!?]+["”’)\]]*(?=\s|$)|\n\n/g;
  let last = 0;
  const push = (end: number) => {
    const raw = text.slice(last, end);
    const lead = raw.length - raw.trimStart().length;
    const body = raw.trim();
    if (lead) out.push({ start: offset + last, end: offset + last + lead, tappable: false });
    if (body) out.push({ start: offset + last + lead, end: offset + last + lead + body.length, tappable: words(body) >= TAP_MIN_WORDS });
    const trail = raw.length - lead - body.length;
    if (trail && body) out.push({ start: offset + end - trail, end: offset + end, tappable: false });
    last = end;
  };
  for (const m of text.matchAll(re)) push(m[0] === '\n\n' ? m.index! : m.index! + m[0].length);
  if (last < text.length) push(text.length);
  // A paragraph break handled above is left as an untappable gap.
  return mergePlain(fillGaps(out, offset, offset + text.length));
}

function fillGaps(pieces: TapPiece[], start: number, end: number): TapPiece[] {
  const out: TapPiece[] = [];
  let pos = start;
  for (const p of pieces) {
    if (p.start > pos) out.push({ start: pos, end: p.start, tappable: false });
    out.push(p);
    pos = p.end;
  }
  if (pos < end) out.push({ start: pos, end, tappable: false });
  return out;
}

/** Joins neighbouring plain pieces. */
function mergePlain(pieces: TapPiece[]): TapPiece[] {
  const out: TapPiece[] = [];
  for (const p of pieces) {
    const prev = out[out.length - 1];
    if (prev && !prev.tappable && !p.tappable && prev.end === p.start) prev.end = p.end;
    else out.push({ ...p });
  }
  return out;
}

/** The pieces of one passage segment, in order, covering all of `text`. */
export function tapSegments(text: string, claims: { id: string; start: number; end: number }[]): TapPiece[] {
  const sorted = [...claims].sort((a, b) => a.start - b.start);
  const out: TapPiece[] = [];
  let pos = 0;
  for (const c of sorted) {
    if (c.start > pos) out.push(...sentences(text.slice(pos, c.start), pos));
    out.push({ start: c.start, end: c.end, tappable: true, claimId: c.id });
    pos = c.end;
  }
  if (pos < text.length) out.push(...sentences(text.slice(pos), pos));
  return mergePlain(out);
}
