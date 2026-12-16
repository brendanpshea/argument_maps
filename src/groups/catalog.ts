/**
 * Argument forms about groups, and a counterexample generator. Pure functions, no UI.
 *
 * `FORMS` is a catalog of named forms over the groups A, B, C and an individual x, written in the model's own
 * statement grammar (`parseStatement`), some valid and some of the common invalid ones. `generateCounterexample`
 * fills an invalid form with everyday terms so that, by a fact table, every premise is true and the conclusion
 * false: a story-sized counterexample ("All dogs are mammals. Bessie the cow is a mammal. So Bessie the cow is a
 * dog.") that shows the form is bad whatever the terms. A valid form has no counterexample: there is nothing to find.
 *
 * The facts are exceptionless: each is true of every member, so "all cows are mammals" is there and "all birds fly"
 * is not (penguins). A fact is stated once (a category's parents, which categories exclude each other, which overlap)
 * and everything else (that cows are animals, that no cow is a bird) is worked out from those.
 */
import { checkValidity, parseArgument, parseStatement, type Argument, type GroupId, type Statement } from './model';

// ---------------------------------------------------------------------------------------------
// Forms

export interface ArgumentForm {
  id: string;
  /** A short name for the form, for an author's list. */
  name: string;
  valid: boolean;
  /** In the model's grammar: "All A are B", "x is an A" ... */
  premises: string[];
  conclusion: string;
}

export const FORMS: ArgumentForm[] = [
  { id: 'all-x-in-a', name: 'All A are B; x is an A; so x is a B', valid: true, premises: ['All A are B', 'x is an A'], conclusion: 'x is a B' },
  { id: 'no-x-in-a', name: 'No A are B; x is an A; so x is not a B', valid: true, premises: ['No A are B', 'x is an A'], conclusion: 'x is not a B' },
  { id: 'all-chain', name: 'All A are B; all B are C; so all A are C', valid: true, premises: ['All A are B', 'All B are C'], conclusion: 'All A are C' },
  { id: 'all-no-chain', name: 'All A are B; no B are C; so no A are C', valid: true, premises: ['All A are B', 'No B are C'], conclusion: 'No A are C' },
  { id: 'contrapositive', name: 'All A are B; x is not a B; so x is not an A', valid: true, premises: ['All A are B', 'x is not a B'], conclusion: 'x is not an A' },

  { id: 'affirm-the-consequent', name: 'All A are B; x is a B; so x is an A', valid: false, premises: ['All A are B', 'x is a B'], conclusion: 'x is an A' },
  { id: 'deny-the-antecedent', name: 'All A are B; x is not an A; so x is not a B', valid: false, premises: ['All A are B', 'x is not an A'], conclusion: 'x is not a B' },
  { id: 'no-x-outside-a', name: 'No A are B; x is not an A; so x is a B', valid: false, premises: ['No A are B', 'x is not an A'], conclusion: 'x is a B' },
  { id: 'two-subsets', name: 'All A are B; all C are B; so all A are C', valid: false, premises: ['All A are B', 'All C are B'], conclusion: 'All A are C' },
  { id: 'shared-subset', name: 'All A are B; all A are C; so all B are C', valid: false, premises: ['All A are B', 'All A are C'], conclusion: 'All B are C' },
  { id: 'no-no-chain', name: 'No A are B; no B are C; so no A are C', valid: false, premises: ['No A are B', 'No B are C'], conclusion: 'No A are C' },
  { id: 'converse', name: 'All A are B; so all B are A', valid: false, premises: ['All A are B'], conclusion: 'All B are A' },
  { id: 'all-no-reversed', name: 'All A are B; no C are A; so no C are B', valid: false, premises: ['All A are B', 'No C are A'], conclusion: 'No C are B' },
];

export const formById = (id: string): ArgumentForm | undefined => FORMS.find((f) => f.id === id);

/** A form as an Argument for the model's checker. */
export function formArgument(form: ArgumentForm): Argument {
  const { argument, error } = parseArgument(form.premises, form.conclusion);
  if (!argument) throw new Error(`form ${form.id}: ${error}`);
  return argument;
}

/** What the model's checker says about a form (should match `valid`; a test checks every form). */
export const formIsValid = (form: ArgumentForm): boolean => checkValidity(formArgument(form)).kind === 'valid';

// ---------------------------------------------------------------------------------------------
// The term bank

export interface Category {
  id: string;
  plural: string;
  singular: string;
  /** Categories this one is wholly inside (each a proper subset). */
  parents?: string[];
}

export interface Individual {
  id: string;
  name: string;
  /** The categories the individual is in (and so every parent of them). */
  in: string[];
  /** Categories it is certainly not in, besides those that follow from the facts. */
  notIn?: string[];
}

const c = (id: string, plural: string, singular: string, parents: string[] = []): Category => ({ id, plural, singular, parents });

export const CATEGORIES: Category[] = [
  c('animals', 'animals', 'animal'),
  c('mammals', 'mammals', 'mammal', ['animals']),
  c('birds', 'birds', 'bird', ['animals']),
  c('fish', 'fish', 'fish', ['animals']),
  c('reptiles', 'reptiles', 'reptile', ['animals']),
  c('insects', 'insects', 'insect', ['animals']),
  c('whales', 'whales', 'whale', ['mammals']),
  c('dogs', 'dogs', 'dog', ['mammals']),
  c('cats', 'cats', 'cat', ['mammals']),
  c('cows', 'cows', 'cow', ['mammals']),
  c('horses', 'horses', 'horse', ['mammals']),
  c('penguins', 'penguins', 'penguin', ['birds']),
  c('eagles', 'eagles', 'eagle', ['birds']),
  c('sparrows', 'sparrows', 'sparrow', ['birds']),
  c('sharks', 'sharks', 'shark', ['fish']),
  c('goldfish', 'goldfish', 'goldfish', ['fish']),
  c('salmon', 'salmon', 'salmon', ['fish']),
  c('flyers', 'things that fly', 'thing that flies'),
  c('plants', 'plants', 'plant'),
  c('trees', 'trees', 'tree', ['plants']),
  c('oaks', 'oaks', 'oak', ['trees']),
  c('pines', 'pines', 'pine', ['trees']),
  c('shapes', 'shapes', 'shape'),
  c('polygons', 'polygons', 'polygon', ['shapes']),
  c('circles', 'circles', 'circle', ['shapes']),
  c('triangles', 'triangles', 'triangle', ['polygons']),
  c('quadrilaterals', 'shapes with four sides', 'shape with four sides', ['polygons']),
  c('rectangles', 'rectangles', 'rectangle', ['quadrilaterals']),
  c('rhombuses', 'rhombuses', 'rhombus', ['quadrilaterals']),
  c('squares', 'squares', 'square', ['rectangles', 'rhombuses']),
  c('places', 'places', 'place'),
  c('us-states', 'US states', 'US state', ['places']),
  c('gulf-states', 'US states on the Gulf of Mexico', 'US state on the Gulf of Mexico', ['us-states']),
  c('cities', 'cities', 'city', ['places']),
  c('cities-usa', 'cities in the USA', 'city in the USA', ['cities']),
  c('cities-texas', 'cities in Texas', 'city in Texas', ['cities-usa']),
  c('cities-canada', 'cities in Canada', 'city in Canada', ['cities']),
  c('foods', 'foods', 'food'),
  c('fruits', 'fruits', 'fruit', ['foods']),
  c('vegetables', 'vegetables', 'vegetable', ['foods']),
  c('apples', 'apples', 'apple', ['fruits']),
  c('bananas', 'bananas', 'banana', ['fruits']),
  c('carrots', 'carrots', 'carrot', ['vegetables']),
  c('vehicles', 'vehicles', 'vehicle'),
  c('cars', 'cars', 'car', ['vehicles']),
  c('bicycles', 'bicycles', 'bicycle', ['vehicles']),
  c('airplanes', 'airplanes', 'airplane', ['vehicles']),
];

/** Sets of categories that exclude one another: nothing is in two of the same set. */
const EXCLUSIVE: string[][] = [
  ['mammals', 'birds', 'fish', 'reptiles', 'insects'],
  ['whales', 'dogs', 'cats', 'cows', 'horses'],
  ['penguins', 'eagles', 'sparrows'],
  ['sharks', 'goldfish', 'salmon'],
  ['oaks', 'pines'],
  ['polygons', 'circles'],
  ['triangles', 'quadrilaterals'],
  ['us-states', 'cities'],
  ['cities-usa', 'cities-canada'],
  ['apples', 'bananas', 'carrots'],
  ['cars', 'bicycles', 'airplanes'],
  ['animals', 'plants', 'vehicles', 'shapes', 'places'],
  ['foods', 'vehicles', 'shapes', 'places'],
];

/** Pairs that overlap: each has members in the other, members outside it, and the other has members outside it too. */
const OVERLAPS: [string, string][] = [
  ['flyers', 'birds'],
  ['flyers', 'mammals'],
  ['flyers', 'insects'],
  ['rectangles', 'rhombuses'],
];

export const INDIVIDUALS: Individual[] = [
  { id: 'bessie', name: 'Bessie the cow', in: ['cows'] },
  { id: 'rex', name: 'Rex the dog', in: ['dogs'] },
  { id: 'tom', name: 'Tom the cat', in: ['cats'] },
  { id: 'goldie', name: 'Goldie the goldfish', in: ['goldfish'] },
  { id: 'willy', name: 'Willy the blue whale', in: ['whales'] },
  { id: 'jaws', name: 'the great white shark in the aquarium', in: ['sharks'] },
  { id: 'pete', name: 'Pete the penguin', in: ['penguins'] },
  { id: 'ed', name: 'Ed the eagle', in: ['eagles'] },
  { id: 'sparky', name: 'Sparky the sparrow', in: ['sparrows'] },
  { id: 'oak', name: 'the old oak by the library', in: ['oaks'] },
  { id: 'texas', name: 'Texas', in: ['gulf-states'] },
  { id: 'ohio', name: 'Ohio', in: ['us-states'], notIn: ['gulf-states'] },
  { id: 'houston', name: 'Houston', in: ['cities-texas'] },
  { id: 'toronto', name: 'Toronto', in: ['cities-canada'] },
  { id: 'tile', name: 'this floor tile', in: ['squares'] },
  { id: 'paper', name: 'this sheet of paper', in: ['rectangles'], notIn: ['squares', 'rhombuses'] },
  { id: 'plate', name: 'this dinner plate', in: ['circles'] },
  { id: 'apple', name: 'this apple', in: ['apples'] },
  { id: 'banana', name: 'this banana', in: ['bananas'] },
  { id: 'carrot', name: 'this carrot', in: ['carrots'] },
  { id: 'taxi', name: 'this taxi', in: ['cars'] },
  { id: 'bike', name: 'this mountain bike', in: ['bicycles'] },
];

// ---------------------------------------------------------------------------------------------
// The fact table

export const categoryById = new Map(CATEGORIES.map((k) => [k.id, k]));
export const CATEGORY_IDS = CATEGORIES.map((k) => k.id);

/** A category and everything it is inside. */
const ancestors = (id: string): Set<string> => {
  const out = new Set<string>([id]);
  for (const p of categoryById.get(id)?.parents ?? []) for (const a of ancestors(p)) out.add(a);
  return out;
};
/** A category and everything inside it. */
const descendants = (id: string): Set<string> => new Set(CATEGORY_IDS.filter((k) => ancestors(k).has(id)));

const excluded = new Set<string>();
for (const group of EXCLUSIVE) for (const a of group) for (const b of group) if (a !== b) excluded.add(`${a}|${b}`);
const overlapping = new Set<string>(OVERLAPS.flatMap(([a, b]) => [`${a}|${b}`, `${b}|${a}`]));

/** Nothing is in both (declared for the categories or for something each is inside). */
export function disjoint(a: string, b: string): boolean {
  const aa = ancestors(a);
  const bb = ancestors(b);
  for (const x of aa) for (const y of bb) if (excluded.has(`${x}|${y}`)) return true;
  return false;
}
/** Every A is a B, and some B is not an A. */
export const properlyInside = (a: string, b: string): boolean => a !== b && ancestors(a).has(b);
/** Some A is a B: they share a sub-category (or are the same, or one holds the other), or overlap by a declared fact. */
function shares(a: string, b: string): boolean {
  const da = descendants(a);
  for (const d of descendants(b)) if (da.has(d)) return true;
  for (const x of da) for (const y of descendants(b)) if (overlapping.has(`${x}|${y}`)) return true;
  return false;
}
/** Some A is not a B: some part of A is disjoint from B, overlaps it, or holds it properly. */
function someOutside(a: string, b: string): boolean {
  for (const d of descendants(a)) if (disjoint(d, b) || overlapping.has(`${d}|${b}`) || properlyInside(b, d)) return true;
  return false;
}

export type Fact = boolean | undefined;

/** Is "All a are b" true, false, or not settled by the facts? */
export const allFact = (a: string, b: string): Fact => (a === b || properlyInside(a, b) ? true : someOutside(a, b) ? false : undefined);
/** Is "No a are b" true, false, or not settled? */
export const noFact = (a: string, b: string): Fact => (disjoint(a, b) ? true : shares(a, b) ? false : undefined);

export const individualById = new Map(INDIVIDUALS.map((i) => [i.id, i]));
const membership = (i: Individual): Set<string> => new Set(i.in.flatMap((k) => [...ancestors(k)]));

/** Is the individual in the category, certainly not, or not settled? */
export function memberFact(individual: Individual, category: string): Fact {
  if (membership(individual).has(category)) return true;
  for (const k of individual.notIn ?? []) if (ancestors(category).has(k)) return false;
  for (const k of membership(individual)) if (disjoint(k, category)) return false;
  return undefined;
}

// ---------------------------------------------------------------------------------------------
// Generating

export interface TermRef {
  id: string;
  plural: string;
  singular: string;
}

export interface Counterexample {
  formId: string;
  seed: number;
  /** The category each group letter stands for. */
  terms: Partial<Record<GroupId, TermRef>>;
  /** The individual x stands for, if the form has an x. */
  x?: { id: string; name: string };
  /** The filled-in sentences, capitalised, each ending without a full stop. */
  premises: string[];
  conclusion: string;
}

export interface Assignment {
  terms: Partial<Record<GroupId, string>>;
  x?: string;
}

/** Does the fact table make the statement true, false, or neither, under the assignment? */
export function factTruth(s: Statement, a: Assignment): Fact {
  switch (s.kind) {
    case 'all': return allFact(a.terms[s.a]!, a.terms[s.b]!);
    case 'no': return noFact(a.terms[s.a]!, a.terms[s.b]!);
    case 'isA': return memberFact(individualById.get(a.x!)!, a.terms[s.g]!);
    case 'isNotA': {
      const f = memberFact(individualById.get(a.x!)!, a.terms[s.g]!);
      return f === undefined ? undefined : !f;
    }
    default: throw new RangeError(`the catalog has no fact for "${s.kind}" statements`);
  }
}

/** Every premise is true and the conclusion false, by the fact table. */
export function breaksByFacts(arg: Argument, a: Assignment): boolean {
  return arg.premises.every((s) => factTruth(s, a) === true) && factTruth(arg.conclusion, a) === false;
}

export const usesX = (arg: Argument) => [...arg.premises, arg.conclusion].some((s) => s.kind === 'isA' || s.kind === 'isNotA');
export const lettersOf = (arg: Argument): GroupId[] => {
  const used = new Set<GroupId>();
  for (const s of [...arg.premises, arg.conclusion]) {
    if ('g' in s) used.add(s.g);
    else {
      used.add(s.a);
      used.add(s.b);
    }
  }
  return (['A', 'B', 'C'] as GroupId[]).filter((g) => used.has(g));
};

/** A small seeded generator (mulberry32): the same seed always gives the same stream. */
export function rng(seed: number): () => number {
  let t = (seed | 0) + 0x6d2b79f5;
  return () => {
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export const article = (word: string) => {
  if (/^(uni|use|usu|eu|one|ur[aeiou]|us\b)/i.test(word)) return 'a';
  if (/^(hour|honest|heir)/i.test(word)) return 'an';
  return /^[aeiou]/i.test(word) ? 'an' : 'a';
};
export const capital = (text: string) => text.replace(/^./, (ch) => ch.toUpperCase());

/** A statement in words, with the assignment's terms: "All dogs are mammals", "Bessie the cow is not a dog". */
export function sentence(s: Statement, a: Assignment): string {
  const term = (g: GroupId) => categoryById.get(a.terms[g]!)!;
  switch (s.kind) {
    case 'all': return `All ${term(s.a).plural} are ${term(s.b).plural}`;
    case 'no': return `No ${term(s.a).plural} are ${term(s.b).plural}`;
    case 'isA':
    case 'isNotA': {
      const one = term(s.g).singular;
      return `${capital(individualById.get(a.x!)!.name)} is ${s.kind === 'isNotA' ? 'not ' : ''}${article(one)} ${one}`;
    }
    default: throw new RangeError(`the catalog cannot say "${s.kind}"`);
  }
}


/**
 * Like `sentence`, but a letter with no term yet shows as "___" (so a student sees the sentences fill in as they choose):
 * "All ___ are mammals", "Bessie the cow is a ___".
 */
export function partialSentence(s: Statement, a: Assignment, blank = '___'): string {
  const term = (g: GroupId) => (a.terms[g] ? categoryById.get(a.terms[g]!) : undefined);
  const plural = (g: GroupId) => term(g)?.plural ?? blank;
  const name = a.x ? individualById.get(a.x)?.name : undefined;
  switch (s.kind) {
    case 'all': return `All ${plural(s.a)} are ${plural(s.b)}`;
    case 'no': return `No ${plural(s.a)} are ${plural(s.b)}`;
    case 'isA':
    case 'isNotA': {
      const one = term(s.g)?.singular;
      return `${name ? capital(name) : blank} is ${s.kind === 'isNotA' ? 'not ' : ''}${one ? `${article(one)} ${one}` : `a ${blank}`}`;
    }
    default: throw new RangeError(`the catalog cannot say "${s.kind}"`);
  }
}

const ref = (id: string): TermRef => ({ id, plural: categoryById.get(id)!.plural, singular: categoryById.get(id)!.singular });

/** All the assignments, in a fixed order, that break the argument by the facts (used for a search that must be exhaustive). */
function* assignments(letters: GroupId[], withX: boolean): Generator<Assignment> {
  const pick = function* (i: number, chosen: string[]): Generator<string[]> {
    if (i === letters.length) {
      yield chosen;
      return;
    }
    for (const id of CATEGORY_IDS) if (!chosen.includes(id)) yield* pick(i + 1, [...chosen, id]);
  };
  for (const ids of pick(0, [])) {
    const terms: Partial<Record<GroupId, string>> = {};
    letters.forEach((g, i) => (terms[g] = ids[i]));
    if (withX) for (const ind of INDIVIDUALS) yield { terms, x: ind.id };
    else yield { terms };
  }
}

/**
 * A counterexample to an invalid form, filled in with terms from the bank: by the fact table every premise is true
 * and the conclusion false. The same form and seed always give the same one; other seeds give others. A valid form
 * has none: null (and so does an unknown form id).
 */
export function generateCounterexample(formId: string, seed: number): Counterexample | null {
  const form = formById(formId);
  if (!form || form.valid) return null;
  const arg = formArgument(form);
  const letters = lettersOf(arg);
  const withX = usesX(arg);
  const next = rng(seed);
  let found: Assignment | null = null;
  for (let tries = 0; tries < 4000 && !found; tries++) {
    const ids: string[] = [];
    while (ids.length < letters.length) {
      const id = CATEGORY_IDS[Math.floor(next() * CATEGORY_IDS.length)];
      if (!ids.includes(id)) ids.push(id);
    }
    const terms: Partial<Record<GroupId, string>> = {};
    letters.forEach((g, i) => (terms[g] = ids[i]));
    const x = withX ? INDIVIDUALS[Math.floor(next() * INDIVIDUALS.length)].id : undefined;
    const candidate: Assignment = { terms, x };
    if (breaksByFacts(arg, candidate)) found = candidate;
  }
  if (!found) for (const candidate of assignments(letters, withX)) if (breaksByFacts(arg, candidate)) { found = candidate; break; }
  if (!found) return null;
  const terms: Partial<Record<GroupId, TermRef>> = {};
  for (const g of letters) terms[g] = ref(found.terms[g]!);
  return {
    formId,
    seed,
    terms,
    x: found.x ? { id: found.x, name: individualById.get(found.x)!.name } : undefined,
    premises: arg.premises.map((s) => sentence(s, found!)),
    conclusion: sentence(arg.conclusion, found),
  };
}

/** Does any assignment from the bank break the form by the facts? (For tests: a valid form must say no.) */
export function anyAssignmentBreaks(form: ArgumentForm): boolean {
  const arg = formArgument(form);
  for (const candidate of assignments(lettersOf(arg), usesX(arg))) if (breaksByFacts(arg, candidate)) return true;
  return false;
}

/** The sentences of a statement text under an assignment (for a form read from a deck: "All A are B"). */
export function fill(text: string, a: Assignment): string | null {
  const s = parseStatement(text);
  return s ? sentence(s, a) : null;
}
