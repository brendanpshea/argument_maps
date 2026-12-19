/**
 * Statement forms: arguments whose logical words join whole statements (if... then, only if, or, not). Pure functions, no UI; see
 * course/briefs/statement-forms.md.
 *
 * Letters P, Q, R and S each stand for a whole statement. A CASE says, for each letter used, whether its statement is true or false.
 * An argument is valid when no case makes every premise true and the conclusion false; such a case is a counterexample.
 */

export type Letter = 'P' | 'Q' | 'R' | 'S';
export const LETTERS: Letter[] = ['P', 'Q', 'R', 'S'];

/** A letter, or "not" the letter. */
export interface Lit {
  letter: Letter;
  not: boolean;
}

export type Statement =
  | { kind: 'lit'; a: Lit }
  /** "If P then Q" */
  | { kind: 'if'; a: Lit; b: Lit }
  /** "P only if Q": the same truth conditions as "If P then Q", kept as its own surface form. */
  | { kind: 'onlyIf'; a: Lit; b: Lit }
  /** "P or Q": inclusive (true when both are true). */
  | { kind: 'or'; a: Lit; b: Lit };

/** One way things could be: true or false for each letter (the letters of the argument, in order). */
export type Case = Partial<Record<Letter, boolean>>;

// ---------------------------------------------------------------------------------------------
// Reading and writing statements

const LIT = '(not )?([PQRS])';

/** "P", "Not P", "If P then Q", "P only if Q", "P or Q", "If not P then Q", "Not P or Q" (any case for the logical words). Null if unreadable. */
export function parseStatement(text: string): Statement | null {
  const t = text.trim().replace(/\s+/g, ' ').replace(/[.!]$/, '');
  const lit = (not: string | undefined, letter: string): Lit => ({ letter: letter as Letter, not: !!not });
  let m = t.match(new RegExp(`^${LIT}$`, 'i'));
  if (m && /^[PQRS]$/.test(m[2])) return { kind: 'lit', a: lit(m[1], m[2]) };
  const two = (re: string, kind: 'if' | 'onlyIf' | 'or'): Statement | null => {
    const mm = t.match(new RegExp(re, 'i'));
    return mm && /^[PQRS]$/.test(mm[2]) && /^[PQRS]$/.test(mm[4]) ? { kind, a: lit(mm[1], mm[2]), b: lit(mm[3], mm[4]) } : null;
  };
  void m;
  return (
    two(`^if ${LIT} then ${LIT}$`, 'if') ?? two(`^${LIT} only if ${LIT}$`, 'onlyIf') ?? two(`^${LIT} or ${LIT}$`, 'or')
  );
}

const litText = (l: Lit) => `${l.not ? 'not ' : ''}${l.letter}`;

/** The canonical text of a statement: "If P then Q", "P only if not Q", "Not P". */
export function formatStatement(s: Statement): string {
  switch (s.kind) {
    case 'lit': return litText(s.a).replace(/^./, (c) => c.toUpperCase());
    case 'if': return `If ${litText(s.a)} then ${litText(s.b)}`;
    case 'onlyIf': return `${litText(s.a).replace(/^./, (c) => c.toUpperCase())} only if ${litText(s.b)}`;
    case 'or': return `${litText(s.a).replace(/^./, (c) => c.toUpperCase())} or ${litText(s.b)}`;
  }
}

export const litsOf = (s: Statement): Lit[] => (s.kind === 'lit' ? [s.a] : [s.a, s.b]);

/** The letters a statement uses, in order P, Q, R, S. */
export const lettersIn = (statements: Statement[]): Letter[] => LETTERS.filter((l) => statements.some((s) => litsOf(s).some((x) => x.letter === l)));

// ---------------------------------------------------------------------------------------------
// Truth in a case

const litTrue = (l: Lit, c: Case): boolean => (c[l.letter] ?? false) !== l.not;

/** Is the statement true in the case? "If P then Q" and "P only if Q" are false only when P is true and Q false; "or" is inclusive. */
export function truth(s: Statement, c: Case): boolean {
  switch (s.kind) {
    case 'lit': return litTrue(s.a, c);
    case 'if':
    case 'onlyIf': return !litTrue(s.a, c) || litTrue(s.b, c);
    case 'or': return litTrue(s.a, c) || litTrue(s.b, c);
  }
}

/**
 * Every case for these letters, in the order students always see: for two letters 1 both true; 2 P true, Q false; 3 P false, Q true;
 * 4 both false. More letters extend the same pattern (the first letter changes slowest): eight cases for three.
 */
export function allCases(letters: Letter[]): Case[] {
  const n = letters.length;
  const out: Case[] = [];
  for (let i = 0; i < 1 << n; i++) {
    const c: Case = {};
    letters.forEach((l, k) => (c[l] = !(i & (1 << (n - 1 - k)))));
    out.push(c);
  }
  return out;
}

/** The cases (for the letters given, or those the statement uses) in which the statement is false: the cases it rules out. */
export function rulesOut(s: Statement, letters: Letter[] = lettersIn([s])): Case[] {
  return allCases(letters).filter((c) => !truth(s, c));
}

export type Validity = { valid: true } | { valid: false; counterexamples: Case[] };

/** Valid, or invalid with every counterexample case: every premise true and the conclusion false. */
export function checkValidity(premises: Statement[], conclusion: Statement): Validity {
  const letters = lettersIn([...premises, conclusion]);
  const counterexamples = allCases(letters).filter((c) => premises.every((p) => truth(p, c)) && !truth(conclusion, c));
  return counterexamples.length ? { valid: false, counterexamples } : { valid: true };
}

// ---------------------------------------------------------------------------------------------
// Words

/** What a letter stands for: the statement, and its denial (what to say when it is false). */
export interface Key {
  text: string;
  denial?: string;
}

/** Words that start a sentence and so are written with a capital: they are lower-cased in the middle of one. Names ("Bessie") keep theirs. */
const COMMON_FIRST = /^(the|a|an|it|its|you|your|he|she|they|we|there|this|that|these|those|some|all|no|every|each|any|my|our|his|her|their|someone|nobody|everyone|one|if|when|there's|it's|you're|i'm)\b/i;

/** "You pass the test" -> "you pass the test", but "Bessie is a whale" stays; the first word of an ordinary sentence only. */
export const lowerFirst = (t: string): string => (COMMON_FIRST.test(t) ? t.replace(/^./, (c) => c.toLowerCase()) : t);
export const upperFirst = (t: string): string => t.replace(/^./, (c) => c.toUpperCase());

/** The words for a letter being true, or false (its denial; null if the denial was not given). */
export const caseWord = (key: Partial<Record<Letter, Key>>, letter: Letter, isTrue: boolean): string | null => {
  const k = key[letter];
  if (!k) return null;
  return isTrue ? k.text : k.denial ?? null;
};

/** "you pass the theory test, and you can book the road test"; three: "a, b, and c". */
export function joinCase(parts: string[]): string {
  return parts.length <= 1 ? parts.join('') : parts.length === 2 ? `${parts[0]}, and ${parts[1]}` : `${parts.slice(0, -1).join(', ')}, and ${parts[parts.length - 1]}`;
}

/** A case in words, from the letters' statements and denials. */
export function caseWords(key: Partial<Record<Letter, Key>>, letters: Letter[], c: Case): string {
  return joinCase(letters.map((l) => lowerFirst(caseWord(key, l, !!c[l]) ?? l)));
}

/** A statement's form in words, for a column header: "If P then Q" is spoken as written; letters are replaced by nothing here. */
export const headerForm = (s: Statement): string => formatStatement(s);
