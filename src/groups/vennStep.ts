import {
  checkValidity,
  GROUP_IDS,
  groupsInStatement,
  inGroup,
  isProbably,
  mentionsX,
  OUT,
  parseStatement,
  regionGroups,
  regionsFor,
  statementText,
  type Argument,
  type GroupId,
  type Names,
  type Region,
  type Statement,
} from './model';
import { shadedBy, shownInPicture, vennStates, type VennBlock } from './venn';
import type { VennStepData } from '../model/types';

/**
 * The `task: venn` activity step: the key (computed from the premises, never authored), the names of every
 * region and line the student can use, and the grader that says what to fix first. Pure; no UI.
 */

// ---------------------------------------------------------------------------------------------
// Reading the authored step

/** Reads `groups:` ("A: wizards | wizard") into group ids (in order) and names. */
export function parseGroupNames(raw: Record<string, string>): { groups: GroupId[]; names: Names; error?: string } {
  const names: Names = { plural: {}, singular: {} };
  const groups: GroupId[] = [];
  for (const [key, value] of Object.entries(raw)) {
    if (!(GROUP_IDS as string[]).includes(key)) return { groups, names, error: `groups: "${key}" is not a group name (use A, B or C)` };
    const [plural, singular] = String(value).split('|').map((t) => t.trim());
    if (!plural) return { groups, names, error: `group ${key} has no name` };
    groups.push(key as GroupId);
    names.plural[key as GroupId] = plural;
    if (singular) names.singular![key as GroupId] = singular;
  }
  groups.sort();
  return { groups, names };
}

export const regionIndex = (groups: GroupId[], r: Region) => regionsFor(groups).indexOf(r);

/** Two regions are neighbours when they differ in exactly one group: they share one stretch of outline. */
export const adjacent = (a: Region, b: Region) => {
  const ga = regionGroups(a);
  const gb = regionGroups(b);
  return ga.filter((g) => !gb.includes(g)).length + gb.filter((g) => !ga.includes(g)).length === 1;
};

/** The id of a mark's place: a region name, or the two regions of a line joined by `|` (in region order). Null if it is not a place. */
export function placeId(regions: Region[], groups: GroupId[]): string | null {
  const all = regionsFor(groups);
  const rs = [...new Set(regions)];
  if (!rs.every((r) => all.includes(r))) return null;
  if (rs.length === 1) return rs[0];
  if (rs.length === 2 && adjacent(rs[0], rs[1])) return rs.sort((a, b) => all.indexOf(a) - all.indexOf(b)).join('|');
  return null;
}

/** Reads a place as a student or author may write it ("A&B", "a&b|b", "B | A&B"): its regions, or null. */
export function parsePlace(text: string, groups: GroupId[]): Region[] | null {
  const parts = text.split('|').map((t) => t.trim());
  if (parts.length > 2) return null;
  const rs: Region[] = [];
  for (const part of parts) {
    const t = part.toLowerCase() === 'out' ? OUT : part.split('&').map((g) => g.trim().toUpperCase()).sort().join('&');
    if (!regionsFor(groups).includes(t)) return null;
    rs.push(t);
  }
  const id = placeId(rs, groups);
  return id ? id.split('|') : null;
}

export interface VennInput {
  mode: 'draw' | 'read';
  groups: Record<string, string>;
  individual?: string;
  premises: string[];
  conclusion: string;
  hints?: Record<string, string>;
}

const ALLOWED = 'an "All A are B", "No A are B", "x is an A" or "x is not an A" statement';

/** Builds the step's argument and key, or says what is wrong with it (the message becomes a compile error). */
export function buildVennStep(input: VennInput): { data?: VennStepData; error?: string } {
  const g = parseGroupNames(input.groups);
  if (g.error) return { error: g.error };
  const { groups, names } = g;
  if (groups.length < 2 || groups.length > 3) return { error: `a venn step has two or three groups (A, B and optionally C), not ${groups.length}` };
  if (input.individual !== undefined) names.x = input.individual.trim();
  if (input.individual !== undefined && !names.x) return { error: '`individual` is empty' };

  const read = (text: string, where: string): Statement | string => {
    const s = parseStatement(text);
    if (!s) return `${where}: cannot read "${text}" (a venn step takes ${ALLOWED})`;
    if (s.kind === 'some' || s.kind === 'someNot' || s.kind === 'most') return `${where}: "${text}" cannot be drawn in a Venn diagram ("some" and "most" belong in a count step)`;
    if (isProbably(s)) return `${where}: "${text}" is about likelihood, which a Venn diagram cannot show; use a count step`;
    for (const id of groupsInStatement(s)) if (!groups.includes(id)) return `${where}: "${text}" uses group ${id}, which the step does not define`;
    if (mentionsX(s) && !names.x) return `${where}: "${text}" is about x, but the step has no \`individual\``;
    return s;
  };
  if (!input.premises.length) return { error: 'a venn step needs at least one premise' };
  const premises: Statement[] = [];
  for (const [i, text] of input.premises.entries()) {
    const s = read(text, `premise ${i + 1}`);
    if (typeof s === 'string') return { error: s };
    premises.push(s);
  }
  const conclusion = read(input.conclusion, 'conclusion');
  if (typeof conclusion === 'string') return { error: conclusion };

  const all = [...premises, conclusion];
  for (const id of groups) if (!all.some((s) => groupsInStatement(s).includes(id))) return { error: `group ${id} is defined but no statement uses it` };
  const hasX = !!names.x;
  if (hasX && !all.some(mentionsX)) return { error: '`individual` is given, but no statement is about it' };
  if (hasX && !premises.some(mentionsX)) return { error: 'the conclusion is about the individual, but no premise places it; add a premise like "x is an A"' };

  const block: VennBlock = {
    groups,
    names,
    hasX,
    premises: premises.map((statement) => ({ statement, step: 1 })),
    conclusion: { statement: conclusion, step: 1 },
    labels: true,
    verdict: true,
  };
  const state = vennStates(block).slice(-1)[0];
  const regions = regionsFor(groups);
  const shaded = regions.filter((r) => state.shaded.includes(r));
  for (const id of groups) {
    if (!regions.some((r) => inGroup(r, id) && !shaded.includes(r))) return { error: `the premises leave nothing in ${names.plural[id]}: every part of its circle would be empty` };
  }
  let mark: Region[] | null = null;
  if (hasX) {
    const possible = state.possible ?? [];
    if (!possible.length) return { error: 'the premises contradict each other: there is nowhere the individual could be' };
    mark = regions.filter((r) => possible.includes(r));
    if (!placeId(mark, groups)) return { error: `the premises leave the mark in ${mark.length} regions that do not share one line, so the diagram cannot place it; add a premise or use fewer groups` };
  }
  const argument: Argument = { premises, conclusion };
  const verdict = checkValidity(argument);
  if (verdict.kind === 'inductive') return { error: 'this argument is inductive, not a Venn argument' };
  const valid = verdict.kind === 'valid';
  if (valid !== shownInPicture(block)) return { error: 'internal: the checker and the diagram disagree about this argument' };

  const hints: Record<string, string> = {};
  for (const [k, v] of Object.entries(input.hints ?? {})) {
    const m = k.match(/^p(\d+)$/);
    if (!(m && Number(m[1]) >= 1 && Number(m[1]) <= premises.length) && k !== 'verdict') return { error: `hints: "${k}" is not p1 to p${premises.length} or verdict` };
    hints[k] = v.trim();
  }
  return { data: { mode: input.mode, block, groups, names, premises, conclusion, shaded, mark, valid, hints } };
}

// ---------------------------------------------------------------------------------------------
// Words

const lower = (t: string) => t.replace(/^./, (c) => c.toLowerCase());
const upper = (t: string) => t.replace(/^./, (c) => c.toUpperCase());
const gname = (names: Names, g: GroupId) => names.plural[g] ?? g;
const list = (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`);

/** A statement as a sentence ("All wizards are people who own a hat.", "The Scarecrow is a person who owns a hat."). */
export const sentence = (s: Statement, names: Names) => `${upper(statementText(s, names))}.`;
/** A statement inside a sentence ("says all wizards are ...": the quantifier lower-cased, a name left alone). */
export const inline = (s: Statement, names: Names) => (mentionsX(s) ? statementText(s, names) : lower(statementText(s, names)));

const quoted = (names: Names, g: GroupId) => `'${gname(names, g)}'`;
/** "the 'wizards' circle", "the 'wizards' and 'cats' circles". */
const circles = (names: Names, gs: GroupId[]) => (gs.length === 1 ? `the ${quoted(names, gs[0])} circle` : `the ${list(gs.map((g) => quoted(names, g)))} circles`);

/**
 * A part of the picture in plain words: "inside both circles", "inside the 'wizards' circle only", "outside both circles",
 * "inside the 'wizards' and 'cats' circles, but outside the 'hat-owners' circle".
 */
export function regionLabel(region: Region, groups: GroupId[], names: Names): string {
  if (region === OUT) return groups.length === 2 ? 'outside both circles' : 'outside all three circles';
  const inside = regionGroups(region);
  const outside = groups.filter((g) => !inside.includes(g));
  if (!outside.length) return groups.length === 2 ? 'inside both circles' : 'inside all three circles';
  if (inside.length === 1) return `inside ${circles(names, inside)} only`;
  return `inside ${circles(names, inside)}, but outside ${circles(names, outside)}`;
}

/** A part of the picture as "inside ..." or "outside ..." (a region label already says which). */
export const inRegion = (label: string) => (/^(inside|outside) /.test(label) ? label : `inside ${label}`);

/** The group whose outline separates two neighbouring regions. */
export const lineGroup = (a: Region, b: Region): GroupId => [...regionGroups(a), ...regionGroups(b)].find((g) => inGroup(a, g) !== inGroup(b, g))!;

/**
 * A line between two neighbouring parts in plain words: "on the edge of the 'wizards' circle, inside the 'hat-owners' circle (could be in or
 * out of 'wizards')": the mark is on that outline, so it is not known whether it is in the circle or not.
 */
export function lineLabel(a: Region, b: Region, groups: GroupId[], names: Names): string {
  const g = lineGroup(a, b);
  const others = groups.filter((o) => o !== g);
  const inside = others.filter((o) => inGroup(a, o));
  const outside = others.filter((o) => !inGroup(a, o));
  const where = [inside.length ? `inside ${circles(names, inside)}` : '', outside.length ? `outside ${circles(names, outside)}` : ''].filter(Boolean).join(' and ');
  return `on the edge of the ${quoted(names, g)} circle${where ? `, ${where}` : ''} (could be in or out of ${quoted(names, g)})`;
}

/** Where a mark is, in words ("inside the 'wizards' circle only", "on the edge of the 'wizards' circle, ..."). */
export function placeWords(regions: Region[], groups: GroupId[], names: Names): string {
  return regions.length === 1 ? regionLabel(regions[0], groups, names) : lineLabel(regions[0], regions[1], groups, names);
}

// ---------------------------------------------------------------------------------------------
// The student's answer

export interface VennAnswer {
  shaded: Region[];
  mark: string | null;
  verdict: 'valid' | 'invalid' | null;
}

/** One thing to show on the diagram once the student has been wrong twice: a part to shade or clear, or where the mark goes. */
export type VennFocus = { kind: 'shade' | 'clear'; region: Region } | { kind: 'mark'; id: string };

export interface VennDiagramFeedback {
  right: boolean;
  /** The first thing that is off, in plain words. */
  message?: string;
  /** A more direct second line (the author's, if there is one) shown with the focus. */
  hint?: string;
  focus?: VennFocus;
}

const keyMarkId = (d: VennStepData) => (d.mark ? placeId(d.mark, d.groups)! : null);

/**
 * Is the diagram right (the shaded set equals the computed one, and the mark is where the premises put it)?
 * If not, what is the first thing off, in premise order: a part that should be shaded, then a part shaded that
 * should not be, then the mark. `direct` (after two wrong checks) adds `focus`: one correct piece to show.
 */
export function gradeVennDiagram(d: VennStepData, answer: Pick<VennAnswer, 'shaded' | 'mark'>, direct = false): VennDiagramFeedback {
  const { groups, names } = d;
  const given = regions(groups).filter((r) => answer.shaded.includes(r));
  const say = (message: string, hintKey: string | undefined, focus: VennFocus, directHint: string): VennDiagramFeedback => ({
    right: false,
    message: (hintKey && d.hints[hintKey]) || message,
    focus: direct ? focus : undefined,
    hint: direct ? directHint : undefined,
  });

  // 1. A part the premises make empty, not shaded: premise by premise.
  for (const [i, s] of d.premises.entries()) {
    const missing = shadedBy(s, groups).filter((r) => !given.includes(r));
    if (!missing.length) continue;
    const lead = `Premise ${i + 1} says ${inline(s, names)}.`;
    const circle = (g: GroupId) => `the ${gname(names, g)} circle`;
    const what =
      s.kind === 'all'
        ? `So ${missing.length === 1 ? 'the part' : 'the parts'} of ${circle(s.a)} outside ${circle(s.b)} ${missing.length === 1 ? 'is' : 'are'} empty.`
        : `So ${missing.length === 1 ? 'the part' : 'the parts'} where ${circle((s as { a: GroupId }).a)} and ${circle((s as { b: GroupId }).b)} overlap ${missing.length === 1 ? 'is' : 'are'} empty.`;
    const which = groups.length === 3 ? ` (${missing.map((r) => regionLabel(r, groups, names)).join('; ')})` : '';
    return say(`${lead} ${what} Shade ${missing.length === 1 ? 'it' : 'them'}${which}.`, `p${i + 1}`, { kind: 'shade', region: missing[0] }, 'Hint: the dotted part of the picture is one that has to be shaded.');
  }
  // 2. A part shaded that the premises say nothing about.
  const extra = given.filter((r) => !d.shaded.includes(r));
  if (extra.length) {
    const words = extra.map((r) => regionLabel(r, groups, names)).join('; ');
    return say(`You shaded ${extra.length === 1 ? 'a part' : 'parts'} the premises say nothing about: ${words}. Shading means "empty", so tap ${extra.length === 1 ? 'it' : 'them'} again to clear ${extra.length === 1 ? 'it' : 'them'}.`, undefined, { kind: 'clear', region: extra[0] }, 'Hint: the dotted part of the picture is one that should not be shaded.');
  }
  // 3. The mark.
  if (d.mark) {
    const x = names.x!;
    const key = keyMarkId(d)!;
    const firstX = d.premises.findIndex(mentionsX);
    const xs = d.premises[firstX];
    const lead = `Premise ${firstX + 1} says ${inline(xs, names)}`;
    const hintKey = `p${firstX + 1}`;
    const ring: VennFocus = { kind: 'mark', id: key };
    const ringHint = 'Hint: the ring on the picture shows where the mark goes.';
    const placed = answer.mark ? parsePlace(answer.mark, groups) : null;
    if (!placed) return say(`Now place the mark for ${x}. ${lead}.`, hintKey, ring, ringHint);
    if (placeId(placed, groups) === key) return { right: true };
    const bad = placed.filter((r) => d.shaded.includes(r));
    if (bad.length) {
      return say(`The mark for ${x} is ${placed.length === 1 ? 'in' : 'on the edge of'} a part you shaded, and shaded parts are empty: ${x} cannot be there. ${lead}.`, hintKey, ring, ringHint);
    }
    for (const [i, s] of d.premises.entries()) {
      if ((s.kind !== 'isA' && s.kind !== 'isNotA') || placed.every((r) => inGroup(r, s.g) === (s.kind === 'isA'))) continue;
      const side = s.kind === 'isA' ? 'inside' : 'outside';
      return say(`Premise ${i + 1} says ${inline(s, names)}. So the mark has to be completely ${side} the ${gname(names, s.g)} circle, not on its line or on the other side.`, `p${i + 1}`, ring, ringHint);
    }
    // Everything the premises allow, but the mark is in one of two regions where it should be on the line between them.
    const g = lineGroup(d.mark[0], d.mark[1]);
    const whether = statementText({ kind: 'isA', g }, names);
    return say(`${lead}, but not whether ${whether}. The premises don't put ${x} on one side of the ${gname(names, g)} line, so the mark goes on the line.`, hintKey, ring, ringHint);
  }
  return { right: true };
}

const regions = regionsFor;

export interface VennVerdictFeedback {
  right: boolean;
  message?: string;
}

/** The verdict question. `diagramRight`: the student's picture is the right one (so the question is about it). */
export function gradeVennVerdict(d: VennStepData, verdict: VennAnswer['verdict'], direct = false): VennVerdictFeedback {
  if (!verdict) return { right: false, message: 'Choose "Yes: valid" or "No: invalid".' };
  if (verdict === (d.valid ? 'valid' : 'invalid')) return { right: true };
  const { names, conclusion: c } = d;
  const x = names.x ?? 'x';
  const pair = 'g' in c ? null : c;
  const look =
    'g' in c
      ? `is ${x} shown ${c.kind === 'isA' ? 'inside' : 'outside'} the ${gname(names, c.g)} circle, or only on its line?`
      : `${shadedBy(c, d.groups).length === 1 ? 'is the part' : 'are all the parts'} ${c.kind === 'all' ? `of the ${gname(names, pair!.a)} circle outside the ${gname(names, pair!.b)} circle` : `where the ${gname(names, pair!.a)} and ${gname(names, pair!.b)} circles overlap`} shaded in ${d.mode === 'draw' ? 'your' : 'the'} picture?`;
  const direct2 =
    'g' in c
      ? `The conclusion counts as shown only if the mark is completely ${c.kind === 'isA' ? 'inside' : 'outside'} the ${gname(names, c.g)} circle. A mark on the line is not completely on either side.`
      : 'The conclusion counts as shown only if every part it says is empty is already shaded in the picture.';
  const base = d.hints.verdict ?? `${d.mode === 'draw' ? 'Your picture is right. Now look again' : 'Look again at the picture'}: ${look}`;
  return { right: false, message: direct && !d.hints.verdict ? `${base} Hint: ${direct2}` : base };
}

/** The correct answer (for the self-test, the model answer and the read-mode picture). */
export function keyAnswer(d: VennStepData): VennAnswer {
  return { shaded: [...d.shaded], mark: keyMarkId(d), verdict: d.valid ? 'valid' : 'invalid' };
}
