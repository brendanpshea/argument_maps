/**
 * Groups and dots: arguments about groups ("All A are B", "Most A are B", "x is an A") and the
 * pictures that test them. Pure functions, no UI; see course/briefs/groups-and-dots.md.
 *
 * A picture has up to three groups (A, B, C) drawn as overlapping circles and some dots. Only the
 * region each dot is in matters (a region is "the dots in A and B but not C": `A&B`; `out` is
 * outside every circle). An argument is valid when no acceptable picture makes every premise true
 * and the conclusion false; such a picture is a counterexample.
 */

export type GroupId = 'A' | 'B' | 'C';
export const GROUP_IDS: GroupId[] = ['A', 'B', 'C'];

/** A region's name: the groups it is inside, in order, joined by `&` ("A", "A&C", "A&B&C"), or "out". */
export type Region = string;
export const OUT: Region = 'out';

export interface Picture {
  /** The groups drawn, in order (two give 4 regions, three give 8). */
  groups: GroupId[];
  /** Dots in each region; a missing region has none. */
  dots: Record<Region, number>;
  /** The region the individual x is in, if the picture has an x. */
  x?: Region;
}

export type Statement =
  | { kind: 'all' | 'no' | 'some' | 'someNot' | 'most'; a: GroupId; b: GroupId }
  | { kind: 'isA' | 'isNotA'; g: GroupId; /** "x is probably a B": an inductive claim with no truth value (see `isInductive`). */ probably?: boolean };

export interface Argument {
  premises: Statement[];
  conclusion: Statement;
}

// ---------------------------------------------------------------------------------------------
// Regions

/** The regions the circles make, e.g. ['out', 'A', 'B', 'A&B'] for groups A and B. */
export function regionsFor(groups: GroupId[]): Region[] {
  const out: Region[] = [];
  for (let mask = 0; mask < 1 << groups.length; mask++) out.push(regionName(groups.filter((_, i) => mask & (1 << i))));
  return out;
}

/** The cases of a world table (and the numbers on a Venn diagram), numbered from 1: "in all" first, "in none" last (A&B, A, B, out). */
export function caseOrder(groups: GroupId[]): Region[] {
  const n = groups.length;
  const out: Region[] = [];
  for (let mask = (1 << n) - 1; mask >= 0; mask--) out.push(regionName(groups.filter((_, i) => mask & (1 << (n - 1 - i)))));
  return out;
}

export const regionName = (inside: GroupId[]): Region => (inside.length ? [...inside].sort().join('&') : OUT);

/** The groups a region is inside. */
export const regionGroups = (region: Region): GroupId[] => (region === OUT ? [] : (region.split('&') as GroupId[]));

export const inGroup = (region: Region, g: GroupId) => regionGroups(region).includes(g);

/** A region name as an author may write it ("a&b", "B & A", "OUT") in standard form; null if it isn't one. */
export function parseRegion(text: string, groups: GroupId[]): Region | null {
  const t = text.trim();
  if (/^out$/i.test(t)) return OUT;
  const parts = t.split(/\s*&\s*/).map((p) => p.toUpperCase());
  if (!parts.every((p) => (groups as string[]).includes(p)) || new Set(parts).size !== parts.length) return null;
  return regionName(parts as GroupId[]);
}

export function emptyPicture(groups: GroupId[], withX = false): Picture {
  return { groups: [...groups], dots: {}, x: withX ? OUT : undefined };
}

function dotsIn(p: Picture, pred: (r: Region) => boolean): number {
  let n = p.x !== undefined && pred(p.x) ? 1 : 0;
  for (const r in p.dots) if (p.dots[r] && pred(r)) n += p.dots[r];
  return n;
}

// ---------------------------------------------------------------------------------------------
// Statements

const LETTER = '([ABC])';
const letters = (...g: (string | undefined)[]) => g.every((x) => x === undefined || /^[ABC]$/.test(x));

/**
 * Reads a statement as an author writes it: "All A are B", "No A are B", "Some A are B",
 * "Some A are not B", "Most A are B", "x is an A", "x is a B", "x is not an A" (a/an both fine,
 * capital letters for the groups, any case for the other words). Null if it can't be read.
 */
export function parseStatement(text: string): Statement | null {
  const t = text.trim().replace(/\s+/g, ' ').replace(/[.!]$/, '');
  let m = t.match(new RegExp(`^(all|no|some|most) ${LETTER} are (not )?${LETTER}$`, 'i'));
  if (m && letters(m[2], m[4])) {
    const word = m[1].toLowerCase();
    if (m[3]) return word === 'some' ? { kind: 'someNot', a: m[2] as GroupId, b: m[4] as GroupId } : null;
    return { kind: word as 'all' | 'no' | 'some' | 'most', a: m[2] as GroupId, b: m[4] as GroupId };
  }
  m = t.match(new RegExp(`^x is (probably )?(not )?(?:an? )?${LETTER}$`, 'i'));
  if (m && letters(m[3])) return { kind: m[2] ? 'isNotA' : 'isA', g: m[3] as GroupId, ...(m[1] ? { probably: true } : {}) };
  return null;
}

const article = (g: GroupId) => (g === 'A' ? 'an' : 'a');

/** The canonical text of a statement ("All A are B", "x is an A"). */
export function formatStatement(s: Statement): string {
  switch (s.kind) {
    case 'all': return `All ${s.a} are ${s.b}`;
    case 'no': return `No ${s.a} are ${s.b}`;
    case 'some': return `Some ${s.a} are ${s.b}`;
    case 'someNot': return `Some ${s.a} are not ${s.b}`;
    case 'most': return `Most ${s.a} are ${s.b}`;
    case 'isA': return `x is ${s.probably ? 'probably ' : ''}${article(s.g)} ${s.g}`;
    case 'isNotA': return `x is ${s.probably ? 'probably ' : ''}not ${article(s.g)} ${s.g}`;
  }
}

/** "x is probably a B": a claim about likelihood. It has no truth value in a picture, and no validity (see `isInductive`). */
export const isProbably = (s: Statement): boolean => (s.kind === 'isA' || s.kind === 'isNotA') && !!s.probably;

export const groupsInStatement = (s: Statement): GroupId[] => ('g' in s ? [s.g] : [s.a, s.b]);
export const mentionsX = (s: Statement) => s.kind === 'isA' || s.kind === 'isNotA';

/** The groups an argument is about, in order A, B, C. */
export function groupsIn(statements: Statement[]): GroupId[] {
  const used = new Set(statements.flatMap(groupsInStatement));
  return GROUP_IDS.filter((g) => used.has(g));
}

/** The words that fill a statement: the groups' names (plural, as in "cats"), optionally singular ("cat"), and x's name. */
export interface Names {
  plural: Partial<Record<GroupId, string>>;
  singular?: Partial<Record<GroupId, string>>;
  x?: string;
}

const an = (word: string) => (/^[aeiou]/i.test(word) ? 'an' : 'a');

/**
 * A statement in words, with the real names: "All cats are animals", "Dinah is an animal". Where a
 * group has no singular name, "x is an A" reads "Dinah is one of the animals".
 */
export function statementText(s: Statement, names: Names): string {
  const plural = (g: GroupId) => names.plural[g] ?? g;
  const x = names.x ?? 'x';
  switch (s.kind) {
    case 'all': return `All ${plural(s.a)} are ${plural(s.b)}`;
    case 'no': return `No ${plural(s.a)} are ${plural(s.b)}`;
    case 'some': return `Some ${plural(s.a)} are ${plural(s.b)}`;
    case 'someNot': return `Some ${plural(s.a)} are not ${plural(s.b)}`;
    case 'most': return `Most ${plural(s.a)} are ${plural(s.b)}`;
    case 'isA':
    case 'isNotA': {
      const not = (s.probably ? ' probably' : '') + (s.kind === 'isNotA' ? ' not' : '');
      const one = names.singular?.[s.g];
      return one ? `${x} is${not} ${an(one)} ${one}` : `${x} is${not} one of the ${plural(s.g)}`;
    }
  }
}

/** "in cats and animals, not in pets"; "outside all groups". */
export function describeRegion(region: Region, groups: GroupId[], names: Names): string {
  if (region === OUT) return 'outside all groups';
  const name = (g: GroupId) => names.plural[g] ?? g;
  const list = (gs: GroupId[]) => (gs.length < 2 ? gs.map(name).join('') : `${gs.slice(0, -1).map(name).join(', ')} and ${name(gs[gs.length - 1])}`);
  const inside = regionGroups(region);
  const apart = groups.filter((g) => !inside.includes(g));
  return `in ${list(inside)}${apart.length ? `, not in ${list(apart)}` : ''}`;
}

// ---------------------------------------------------------------------------------------------
// Truth, acceptability, validity

/**
 * Is the statement true of the picture? x counts as one of the things in its region, as a dot does
 * (so "All A are B" is false if x is in A outside B). "All A are B": nothing is in A outside B. "Most A are B":
 * more than half of the things in A are in B (the dots, and x if it is in A). "x is an A" is false, and "x is not an A"
 * false too, if the picture has no x. A "probably" statement has no truth value: asking for one throws
 * (use `likelihood` for the count a picture gives it).
 */
export function truth(s: Statement, p: Picture): boolean {
  if (isProbably(s)) throw new RangeError(`"${formatStatement(s)}" is about likelihood, so it is not true or false of a picture`);
  switch (s.kind) {
    case 'all': return dotsIn(p, (r) => inGroup(r, s.a) && !inGroup(r, s.b)) === 0;
    case 'no': return dotsIn(p, (r) => inGroup(r, s.a) && inGroup(r, s.b)) === 0;
    case 'some': return dotsIn(p, (r) => inGroup(r, s.a) && inGroup(r, s.b)) > 0;
    case 'someNot': return dotsIn(p, (r) => inGroup(r, s.a) && !inGroup(r, s.b)) > 0;
    case 'most': return 2 * dotsIn(p, (r) => inGroup(r, s.a) && inGroup(r, s.b)) > dotsIn(p, (r) => inGroup(r, s.a));
    case 'isA': return p.x !== undefined && inGroup(p.x, s.g);
    case 'isNotA': return p.x !== undefined && !inGroup(p.x, s.g);
  }
}

/** Does every named group have a member? x counts as a member of the regions it is in. */
export const emptyGroups = (p: Picture): GroupId[] => p.groups.filter((g) => dotsIn(p, (r) => inGroup(r, g)) === 0);

export const acceptable = (p: Picture): boolean => emptyGroups(p).length === 0;

/**
 * The count behind "x is probably a B" (or "probably not a B"), given the premise that places x in a
 * group A ("x is an A"): the dots in A that are also in B (outside B, for "not"), out of the dots in A.
 * x itself is not counted, so the count does not change when x moves. Null if the premise is missing, is
 * about the same group, or A has no dots.
 */
export function likelihood(conclusion: Statement, premises: Statement[], p: Picture): { count: number; of: number } | null {
  if (!isProbably(conclusion) || !('g' in conclusion)) return null;
  const premise = premises.find((s) => s.kind === 'isA' && !s.probably && s.g !== conclusion.g);
  if (!premise || !('g' in premise)) return null;
  let of = 0;
  let count = 0;
  for (const r in p.dots) {
    if (!inGroup(r, premise.g)) continue;
    of += p.dots[r];
    if (inGroup(r, conclusion.g) === (conclusion.kind === 'isA')) count += p.dots[r];
  }
  return of ? { count, of } : null;
}

/** A counterexample: an acceptable picture where every premise is true and the conclusion is false. */
export const breaks = (a: Argument, p: Picture): boolean => acceptable(p) && a.premises.every((s) => truth(s, p)) && !truth(a.conclusion, p);

/**
 * Inductive arguments are not checked for validity. An argument is inductive if its conclusion (or any
 * premise) is a "probably" statement. `parseArgument` flags it (`inductive: true`), `checkValidity` says
 * `'inductive'` instead of a verdict, and `findCounterexample` / `isValid` throw rather than quietly
 * treat "probably" as plain. Activities should call `checkValidity`, or test `isInductive`, first.
 */
export const isInductive = (a: Argument): boolean => [...a.premises, a.conclusion].some(isProbably);

/** Reads an argument written as statement texts; `error` names the first one that can't be read; `inductive` flags a "probably" argument. */
export function parseArgument(premises: string[], conclusion: string): { argument?: Argument; error?: string; inductive?: boolean } {
  const ps: Statement[] = [];
  for (const text of premises) {
    const s = parseStatement(text);
    if (!s) return { error: `cannot read "${text}"` };
    ps.push(s);
  }
  const c = parseStatement(conclusion);
  if (!c) return { error: `cannot read "${conclusion}"` };
  const argument = { premises: ps, conclusion: c };
  return { argument, inductive: isInductive(argument) };
}

/**
 * The smallest picture that breaks the argument (fewest dots; x is not counted), or null if none
 * does and the argument is valid. All, no, some and x statements care only whether a region is
 * empty, so 0–1 dots per region is enough; "Most" needs counts, so an argument with "Most" is
 * searched with 0–3 dots per region (`maxDots` overrides). The search is exhaustive: at most
 * 4^8 × 8 pictures.
 */
export function findCounterexample(a: Argument, maxDots?: number): Picture | null {
  if (isInductive(a)) throw new RangeError('an argument with "probably" is inductive: it is not checked for validity (see isInductive)');
  const all = [...a.premises, a.conclusion];
  const groups = groupsIn(all);
  const hasX = all.some(mentionsX);
  const limit = maxDots ?? (all.some((s) => s.kind === 'most') ? 3 : 1);
  const regions = regionsFor(groups);
  const xChoices: (Region | undefined)[] = hasX ? regions : [undefined];
  const counts: number[] = regions.map(() => 0);
  let best: Picture | null = null;
  let bestTotal = Infinity;
  for (;;) {
    const total = counts.reduce((n, c) => n + c, 0);
    if (total < bestTotal) {
      const dots: Record<Region, number> = {};
      regions.forEach((r, i) => {
        if (counts[i]) dots[r] = counts[i];
      });
      for (const x of xChoices) {
        const p: Picture = { groups, dots, x };
        if (breaks(a, p)) {
          best = { groups, dots: { ...dots }, x };
          bestTotal = total;
          break;
        }
      }
    }
    let i = 0;
    while (i < counts.length && ++counts[i] > limit) counts[i++] = 0;
    if (i === counts.length) break;
  }
  return best;
}

export const isValid = (a: Argument, maxDots?: number): boolean => findCounterexample(a, maxDots) === null;

/** The verdict for an argument: valid, invalid (with the smallest counterexample), or inductive (not checked). */
export function checkValidity(a: Argument, maxDots?: number): { kind: 'valid' } | { kind: 'invalid'; counterexample: Picture } | { kind: 'inductive' } {
  if (isInductive(a)) return { kind: 'inductive' };
  const counterexample = findCounterexample(a, maxDots);
  return counterexample ? { kind: 'invalid', counterexample } : { kind: 'valid' };
}
