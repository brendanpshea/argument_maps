/**
 * The eight argument forms of unit 5 (course/outlines/u05.md, "The argument forms"), with their standard names. Each form is
 * named after its tree has been grown. The look-alike of disjunctive syllogism has no standard name (`name: null`).
 */
import { f, type Formula } from './formula';

export interface ArgumentForm {
  id: string;
  /** The standard name, or null when the form has none. */
  name: string | null;
  premises: Formula[];
  conclusion: Formula;
  /** Is the form valid (its tree closes)? */
  valid: boolean;
  /** The lecture where it is taught. */
  lecture: '5A' | '5B';
}

const form = (id: string, name: string | null, premises: string[], conclusion: string, valid: boolean, lecture: '5A' | '5B'): ArgumentForm => ({
  id,
  name,
  premises: premises.map(f),
  conclusion: f(conclusion),
  valid,
  lecture,
});

export const FORMS: ArgumentForm[] = [
  form('modus-ponens', 'modus ponens', ['IF P THEN Q', 'P'], 'Q', true, '5A'),
  form('modus-tollens', 'modus tollens', ['IF P THEN Q', 'NOT Q'], 'NOT P', true, '5A'),
  form('affirming-the-consequent', 'affirming the consequent', ['IF P THEN Q', 'Q'], 'P', false, '5A'),
  form('denying-the-antecedent', 'denying the antecedent', ['IF P THEN Q', 'NOT P'], 'NOT Q', false, '5A'),
  form('disjunctive-syllogism', 'disjunctive syllogism', ['P OR Q', 'NOT P'], 'Q', true, '5B'),
  form('disjunctive-lookalike', null, ['P OR Q', 'P'], 'NOT Q', false, '5B'),
  form('hypothetical-syllogism', 'hypothetical syllogism', ['IF P THEN Q', 'IF Q THEN R'], 'IF P THEN R', true, '5B'),
  form('dilemma', 'dilemma', ['P OR Q', 'IF P THEN R', 'IF Q THEN S'], 'R OR S', true, '5B'),
];

export const formById = (id: string): ArgumentForm | undefined => FORMS.find((x) => x.id === id);
