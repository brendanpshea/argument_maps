/**
 * The patterns of argument whose logical words join whole statements (if... then, or, not), under their plain names. Used by the
 * `task: counterexample` activity step (see course/briefs/statement-forms.md). Written in the statement model's own grammar
 * (`parseStatement`); a test checks that every `valid` flag agrees with `checkValidity`.
 */
import { checkValidity, parseStatement, type Statement } from './model';

export interface StatementForm {
  id: string;
  /** The plain name students see. */
  name: string;
  /** The standard name ("modus ponens"), shown only where a lesson asks for it; empty when there is none. */
  also: string;
  valid: boolean;
  premises: string[];
  conclusion: string;
}

export const STATEMENT_FORMS: StatementForm[] = [
  { id: 'affirm-if', name: 'Affirming the if-part', also: 'modus ponens', valid: true, premises: ['If P then Q', 'P'], conclusion: 'Q' },
  { id: 'deny-then', name: 'Denying the then-part', also: 'modus tollens', valid: true, premises: ['If P then Q', 'Not Q'], conclusion: 'Not P' },
  { id: 'affirm-then', name: 'Affirming the then-part', also: 'affirming the consequent', valid: false, premises: ['If P then Q', 'Q'], conclusion: 'P' },
  { id: 'deny-if', name: 'Denying the if-part', also: 'denying the antecedent', valid: false, premises: ['If P then Q', 'Not P'], conclusion: 'Not Q' },
  { id: 'elimination', name: 'Elimination', also: 'disjunctive syllogism', valid: true, premises: ['P or Q', 'Not P'], conclusion: 'Q' },
  { id: 'affirm-or', name: 'Affirming one option', also: '', valid: false, premises: ['P or Q', 'P'], conclusion: 'Not Q' },
  { id: 'chain', name: 'Chain', also: 'hypothetical syllogism', valid: true, premises: ['If P then Q', 'If Q then R'], conclusion: 'If P then R' },
];

export const statementFormById = (id: string): StatementForm | undefined => STATEMENT_FORMS.find((f) => f.id === id);

export interface StatementArgument {
  premises: Statement[];
  conclusion: Statement;
}

/** Reads premises and a conclusion in the statement grammar. */
export function parseStatementArgument(premises: string[], conclusion: string): { argument?: StatementArgument; error?: string } {
  const ps: Statement[] = [];
  for (const [i, text] of premises.entries()) {
    const s = parseStatement(text);
    if (!s) return { error: `cannot read premise ${i + 1} "${text}" (a statement form takes "P", "Not P", "If P then Q", "P only if Q" or "P or Q", with "not" allowed on any letter)` };
    ps.push(s);
  }
  const c = parseStatement(conclusion);
  if (!c) return { error: `cannot read the conclusion "${conclusion}" (a statement form takes "P", "Not P", "If P then Q", "P only if Q" or "P or Q")` };
  return { argument: { premises: ps, conclusion: c } };
}

/** A catalog form as statements. */
export function statementFormArgument(f: StatementForm): StatementArgument {
  const { argument, error } = parseStatementArgument(f.premises, f.conclusion);
  if (!argument) throw new Error(`form ${f.id}: ${error}`);
  return argument;
}

/** What `checkValidity` says about a catalog form (should match `valid`; a test checks every form). */
export const statementFormIsValid = (f: StatementForm): boolean => {
  const a = statementFormArgument(f);
  return checkValidity(a.premises, a.conclusion).valid;
};
