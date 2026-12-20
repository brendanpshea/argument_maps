/**
 * Formulas for unit 5 (course/briefs/truth-trees.md): letters that stand for whole statements, joined by NOT, AND, OR and
 * IF ... THEN. Pure functions, no UI.
 *
 *   P              a letter: any single capital (P Q R S, and H L D A ... when a lesson wants them)
 *   NOT P          negation
 *   P AND Q        conjunction
 *   P OR Q         disjunction, inclusive (both may be true)
 *   IF P THEN Q    conditional
 *
 * Reading: the operator words are case-insensitive ("if p then q" is rejected only because letters must be capitals). NOT binds
 * tightest (`NOT P AND Q` is `(NOT P) AND Q`). AND and OR are never mixed without parentheses (`P AND Q OR R` is an error that
 * says so). `IF ... THEN ...` takes everything up to THEN as its antecedent and the rest as its consequent; an IF inside another
 * formula needs parentheses. `P AND Q AND R` reads left to right.
 *
 * Printing (`formatFormula`) is canonical: operators in capitals, single spaces, `NOT (...)` for a negated compound, and a
 * compound written inside an IF...THEN, an AND or an OR (other than a left-hand run of the same word) is always parenthesized
 * (`IF (P AND Q) THEN R`), because these are read aloud in a lecture hall. The negation of `NOT P` is `NOT NOT P`.
 */

export type Formula =
  | { kind: 'letter'; name: string }
  | { kind: 'not'; a: Formula }
  | { kind: 'and'; a: Formula; b: Formula }
  | { kind: 'or'; a: Formula; b: Formula }
  | { kind: 'if'; a: Formula; b: Formula };

export const letter = (name: string): Formula => ({ kind: 'letter', name });
export const not = (a: Formula): Formula => ({ kind: 'not', a });
export const and = (a: Formula, b: Formula): Formula => ({ kind: 'and', a, b });
export const or = (a: Formula, b: Formula): Formula => ({ kind: 'or', a, b });
export const cond = (a: Formula, b: Formula): Formula => ({ kind: 'if', a, b });

/** The negation of a formula, always by writing NOT in front (so the negation of `NOT P` is `NOT NOT P`). */
export const negate = (f: Formula): Formula => not(f);

export const isCompound = (f: Formula): boolean => f.kind === 'and' || f.kind === 'or' || f.kind === 'if';

// ---------------------------------------------------------------------------------------------
// Printing

export function formatFormula(f: Formula): string {
  switch (f.kind) {
    case 'letter':
      return f.name;
    case 'not':
      return isCompound(f.a) ? `NOT (${formatFormula(f.a)})` : `NOT ${formatFormula(f.a)}`;
    case 'and':
    case 'or': {
      const word = f.kind === 'and' ? 'AND' : 'OR';
      // A run of the same word on the left reads left to right without parentheses.
      const left = isCompound(f.a) && f.a.kind !== f.kind ? `(${formatFormula(f.a)})` : formatFormula(f.a);
      const right = isCompound(f.b) ? `(${formatFormula(f.b)})` : formatFormula(f.b);
      return `${left} ${word} ${right}`;
    }
    case 'if': {
      const side = (g: Formula) => (isCompound(g) ? `(${formatFormula(g)})` : formatFormula(g));
      return `IF ${side(f.a)} THEN ${side(f.b)}`;
    }
  }
}

/** Two formulas are the same when they print the same. */
export const sameFormula = (a: Formula, b: Formula): boolean => formatFormula(a) === formatFormula(b);

/** The letters of a formula (or several), in alphabetical order. */
export function lettersOf(f: Formula | Formula[]): string[] {
  const found = new Set<string>();
  const walk = (g: Formula) => {
    if (g.kind === 'letter') found.add(g.name);
    else if (g.kind === 'not') walk(g.a);
    else {
      walk(g.a);
      walk(g.b);
    }
  };
  (Array.isArray(f) ? f : [f]).forEach(walk);
  return [...found].sort();
}

// ---------------------------------------------------------------------------------------------
// Reading

type Token = { type: 'letter' | 'NOT' | 'AND' | 'OR' | 'IF' | 'THEN' | '(' | ')'; text: string; at: number };

export interface ParseResult {
  formula?: Formula;
  /** One message that names the problem, in words an author can act on. */
  error?: string;
}

const WORDS = new Set(['NOT', 'AND', 'OR', 'IF', 'THEN']);

function tokenize(text: string): { tokens: Token[]; error?: string } {
  const tokens: Token[] = [];
  const re = /\s+|[A-Za-z]+|[()]|./gy;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    const t = m[0];
    if (/^\s+$/.test(t)) continue;
    if (t === '(' || t === ')') tokens.push({ type: t, text: t, at: m.index });
    else if (/^[A-Za-z]+$/.test(t)) {
      const up = t.toUpperCase();
      if (WORDS.has(up)) tokens.push({ type: up as Token['type'], text: t, at: m.index });
      else if (/^[A-Z]$/.test(t)) tokens.push({ type: 'letter', text: t, at: m.index });
      else if (/^[a-z]$/.test(t)) return { tokens, error: `the letter "${t}" must be a capital ("${t.toUpperCase()}")` };
      else return { tokens, error: `"${t}" is not a letter or one of NOT, AND, OR, IF, THEN (a letter is a single capital; write operators as separate words)` };
    } else return { tokens, error: `cannot read "${t}" (use letters, NOT, AND, OR, IF, THEN and parentheses; no symbols)` };
  }
  return { tokens };
}

class ParseError extends Error {}

/** Read a formula from text. Never throws. */
export function parseFormula(text: string): ParseResult {
  const src = text.trim().replace(/[.!]$/, '');
  if (!src) return { error: 'empty formula' };
  const lexed = tokenize(src);
  if (lexed.error) return { error: lexed.error };
  const tokens = lexed.tokens;
  let pos = 0;
  const peek = () => tokens[pos];
  const fail = (message: string): never => {
    throw new ParseError(message);
  };
  const describe = (t: Token | undefined) => (t ? `"${t.text}"` : 'the end');

  // formula := IF formula-without-IF THEN formula-without-IF | binary
  const parseFormulaTop = (): Formula => {
    if (peek()?.type === 'IF') {
      pos++;
      const antecedent = parseBinary();
      if (peek()?.type !== 'THEN') {
        if (peek()?.type === 'IF') fail('an IF inside an IF needs parentheses');
        fail(`IF needs a THEN (found ${describe(peek())})`);
      }
      pos++;
      if (peek()?.type === 'IF') fail('an IF inside an IF needs parentheses, for example IF P THEN (IF Q THEN R)');
      const consequent = parseBinary();
      return cond(antecedent, consequent);
    }
    return parseBinary();
  };

  // binary := unary (AND unary)* | unary (OR unary)*
  const parseBinary = (): Formula => {
    let left = parseUnary();
    let word: 'AND' | 'OR' | null = null;
    for (;;) {
      const t = peek();
      if (!t || (t.type !== 'AND' && t.type !== 'OR')) break;
      if (word && word !== t.type) fail('AND and OR together need parentheses: write (P AND Q) OR R or P AND (Q OR R)');
      word = t.type;
      pos++;
      const right = parseUnary();
      left = word === 'AND' ? and(left, right) : or(left, right);
    }
    return left;
  };

  const parseUnary = (): Formula => {
    const t = peek();
    if (!t) return fail('the formula ends too soon (a letter or ( was expected)');
    if (t.type === 'NOT') {
      pos++;
      if (peek()?.type === 'IF') fail('NOT in front of an IF needs parentheses: NOT (IF P THEN Q)');
      return not(parseUnary());
    }
    if (t.type === 'letter') {
      pos++;
      return letter(t.text);
    }
    if (t.type === '(') {
      pos++;
      const inner = parseFormulaTop();
      if (peek()?.type !== ')') fail(`a ) is missing (found ${describe(peek())})`);
      pos++;
      return inner;
    }
    if (t.type === 'IF') return fail('an IF inside another formula needs parentheses');
    return fail(`a letter, NOT or ( was expected, found ${describe(t)}`);
  };

  try {
    const formula = parseFormulaTop();
    if (pos < tokens.length) {
      const t = tokens[pos];
      return { error: t.type === ')' ? 'a ) has no matching (' : t.type === 'THEN' ? 'THEN without an IF before it' : `unexpected ${describe(t)} (two letters in a row need AND, OR or IF...THEN between them)` };
    }
    return { formula };
  } catch (e) {
    if (e instanceof ParseError) return { error: e.message };
    throw e;
  }
}

/** Read a formula or throw (for tests and for code that writes its own formulas). */
export function f(text: string): Formula {
  const r = parseFormula(text);
  if (!r.formula) throw new Error(`"${text}": ${r.error}`);
  return r.formula;
}

// ---------------------------------------------------------------------------------------------
// Meaning

/** An assignment: true or false for each letter. */
export type Assignment = Record<string, boolean>;

export function evaluate(formula: Formula, a: Assignment): boolean {
  switch (formula.kind) {
    case 'letter':
      if (!(formula.name in a)) throw new Error(`no value for ${formula.name}`);
      return a[formula.name];
    case 'not':
      return !evaluate(formula.a, a);
    case 'and':
      return evaluate(formula.a, a) && evaluate(formula.b, a);
    case 'or':
      return evaluate(formula.a, a) || evaluate(formula.b, a);
    case 'if':
      return !evaluate(formula.a, a) || evaluate(formula.b, a);
  }
}

/** The rows of a truth table in the course's fixed order: TT, TF, FT, FF (one letter: T, F; three letters: TTT, TTF, ...). */
export function assignments(letters: string[]): Assignment[] {
  const rows: Assignment[] = [];
  const n = letters.length;
  for (let i = 0; i < 2 ** n; i++) {
    const row: Assignment = {};
    letters.forEach((l, k) => {
      row[l] = ((i >> (n - 1 - k)) & 1) === 0;
    });
    rows.push(row);
  }
  return rows;
}

export interface TruthRow {
  /** The letters' values, in the order of `letters`. */
  values: boolean[];
  /** The value of each formula in this row. */
  results: boolean[];
}

/** A truth table for one formula or several over the given letters (default: all the letters used, alphabetical). */
export function truthTable(formulas: Formula | Formula[], letters?: string[]): { letters: string[]; rows: TruthRow[] } {
  const list = Array.isArray(formulas) ? formulas : [formulas];
  const ls = letters ?? lettersOf(list);
  return {
    letters: ls,
    rows: assignments(ls).map((a) => ({ values: ls.map((l) => a[l]), results: list.map((g) => evaluate(g, a)) })),
  };
}
