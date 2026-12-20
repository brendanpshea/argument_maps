/** Shared runtime types for lessons and student maps. */

import type { GroupId, Names, Region, Statement } from '../groups/model';
import type { VennBlock } from '../groups/venn';
import type { WorldBlock, WorldRow } from '../groups/world';
import type { CasesBlock, CasesRow } from '../statements/cases';
import type { Formula } from '../logic/formula';
import type { LetterKey } from '../logic/html';
import type { Key as StatementKey, Letter as StatementLetter, Statement as FormStatement } from '../statements/model';

export type RelationType = 'support' | 'objection' | 'explanation';

/** Argument lessons map reasons for a conclusion; explanation lessons map what explains an explanandum. */
export type LessonKind = 'argument' | 'explanation';

/** A character range within one step's passage text. */
export interface Span {
  segment: number;
  start: number;
  end: number;
}

/** A claim from the lesson's claim bank (not in the passage). */
export interface BankRef {
  bank: string;
}

/** Where a claim comes from: a stretch of passage text, or the claim bank. */
export type ClaimSource = Span | BankRef;

export const isBank = (s: ClaimSource): s is BankRef => 'bank' in s;

export interface WordingChoice {
  text: string;
  /** Why this wording is not the best one (shown in feedback). */
  why?: string;
}

export interface Claim {
  id: string;
  /** 1-based number in order of appearance in the passage, shown in marked mode (0 for bank claims). */
  number: number;
  /** The claim as written: the passage text, or the bank claim's text. */
  passageText: string;
  /** The author's preferred statement of the claim (defaults to passageText). */
  modelText: string;
  source: ClaimSource;
  /** For bank claims: the first step (0-based) in which the claim is offered. */
  bankStep?: number;
  /** For rewording "choose": wordings the student picks from (best one first, unshuffled). */
  wordingChoices?: WordingChoice[];
}

/** `marked`: numbered, clickable claims. `highlight`: students select the words. `tap`: plain prose in tappable sentences. */
export type ClaimMode = 'marked' | 'highlight' | 'tap';

export type RewordingMode = 'none' | 'free' | 'choose';

export interface Relation {
  type: RelationType;
  from: string[];
  to: string;
}

/** A link in a model answer, with the leeway the author allows. */
export interface AnswerRelation {
  type: RelationType;
  from: string[];
  /** Acceptable targets: any one of these is correct. */
  to: string[];
  /** `either`: the premises may be grouped any way (linked, convergent, or a mix). */
  grouping: 'exact' | 'either';
  /** Accepted if present, but not required. */
  optional: boolean;
}

export interface Answer {
  conclusion: string;
  relations: AnswerRelation[];
}

export interface Mistake {
  relation: Relation;
  message: string;
}

export type StepTask = 'conclusion' | 'structure' | 'reword' | 'evaluate' | 'quiz' | 'venn' | 'count' | 'counterexample' | 'world' | 'cases' | 'table' | 'tree';

/** Steps with no map: the student answers questions or draws a picture. */
export const isActivityTask = (t: StepTask) => t === 'quiz' || t === 'venn' || t === 'count' || t === 'counterexample' || t === 'world' || t === 'cases' || t === 'table' || t === 'tree';

export type InferenceType = 'deductive' | 'inductive';
export type InferenceQuality = 'valid' | 'invalid' | 'strong' | 'weak';
export const QUALITIES: Record<InferenceType, [InferenceQuality, InferenceQuality]> = {
  deductive: ['valid', 'invalid'],
  inductive: ['strong', 'weak'],
};

/** A student's (or the key's) judgement of one support link. */
export interface Evaluation {
  type?: InferenceType;
  quality?: InferenceQuality;
}

/** The expected evaluation of one support link in an evaluate step. */
export interface EvaluationKey {
  from: string[];
  to: string;
  type: InferenceType;
  /** Acceptable qualities; empty means quality isn't graded. */
  quality: InferenceQuality[];
  hint?: string;
}

/** A picture from `lessons/images/`: the file name (resolved to a URL by the UI), its alt text, and how it is shown. */
export interface LessonImage {
  src: string;
  /** Empty for a purely decorative picture. */
  alt: string;
  /** `small`: a cut-out beside the text. `large`: a figure students must read. */
  size: 'small' | 'large';
}

/** One answer choice of a quiz question (already in the order students see). */
export interface QuizOption {
  text: string;
  correct: boolean;
  /** Shown when this option is picked and checked. */
  why?: string;
}

/** A question in a quiz step. Options are shuffled at compile time, so their order is fixed. */
export interface Question {
  prompt: string;
  /** Text shown above the options (blank line = new paragraph). */
  passage?: string;
  options: QuizOption[];
  /** `one`: radio buttons. `all`: checkboxes; right only if exactly the correct set is picked. */
  select: 'one' | 'all';
  /** A poll has no correct option: any pick is accepted. */
  poll: boolean;
  /** Shown on a wrong answer when the picked option has no `why`. */
  hint?: string;
  /** Shown once the question is answered correctly. */
  explain?: string;
  /** Questions expanded from one `classify` or `match` block share a group number (and the prompt). */
  group?: number;
  /** A pair from a `match` block: the definition shown, for which the student chooses a term (the options are the block's terms). */
  definition?: string;
  /** A `match` block's closing note, on each of its questions; shown once every pair is right. */
  groupExplain?: string;
  /** A picture the question is about, shown between the prompt and the options. */
  image?: LessonImage;
}

/** A student's work on one quiz step: everything is per question, in the step's question order. */
export interface QuizState {
  /** Indexes into the question's options. */
  picks: number[][];
  /** Which questions have been answered correctly (and are locked). */
  right: boolean[];
  /** Checks on which the question was wrong, counted until it is first right. Polls stay 0. */
  misses: number[];
}

/** A `task: venn` step as compiled: the argument, and the diagram and verdict COMPUTED from it (authors never write a key). */
export interface VennStepData {
  mode: 'draw' | 'read';
  /** The block the deck's Venn picture uses (groups, names, premises, conclusion). */
  block: VennBlock;
  groups: GroupId[];
  names: Names;
  premises: Statement[];
  conclusion: Statement;
  /** The regions the premises force to be empty, in region order. */
  shaded: Region[];
  /** Where the mark goes: the regions it touches (one = inside that region; two = on the line between them). Null when there is no individual. */
  mark: Region[] | null;
  /** Is the conclusion shown by the finished diagram (= is the argument valid)? */
  valid: boolean;
  /** Show the argument's form (letters in chips) above the diagram. */
  showForm?: boolean;
  /** Author's messages: `p1`, `p2`, ... (per premise) and `verdict`. */
  hints: Record<string, string>;
}

/** A `task: count` step as compiled. */
export interface CountStepData {
  groups: GroupId[];
  names: Names;
  /** Dots per region (regions with none are left out). */
  dots: Record<Region, number>;
  premises: Statement[];
  conclusion: Statement;
  /** What the student answers, in order. */
  ask: CountAsk[];
  /** The count key, from `likelihood`: dots in the group x is placed in that are also in the conclusion's group. */
  count: number;
  of: number;
  /** The group x is placed in by a premise, and the conclusion's group. */
  placedIn: GroupId;
  target: GroupId;
  /** Authored key (when `strength` is asked). */
  strength?: 'strong' | 'weak';
  /** The `weaken` question (when asked): a single-choice quiz question. */
  weaken?: Question;
  hints: Record<string, string>;
}
export type CountAsk = 'count' | 'strength' | 'weaken';

/** A student's work on a venn step. `right` has one entry per part (draw: diagram, verdict; read: verdict). */
export interface VennState {
  kind: 'venn';
  shaded: Region[];
  /** A region name ("A&B") or the line between two regions ("B|A&B", regions in region order); null = not placed. */
  mark: string | null;
  verdict: 'valid' | 'invalid' | null;
  right: boolean[];
  misses: number[];
}

/** A student's work on a count step, aligned with the step's `ask`: the number, 0 = strong / 1 = weak, or the option index; null = unanswered. */
export interface CountState {
  kind: 'count';
  picks: (number | null)[];
  right: boolean[];
  misses: number[];
}

/** What a letter in a form stands for: a group (A, B, C) or the individual (x). */
export type TermLetter = GroupId | 'x';

/** One choice of terms for a form: the bank term id for each group letter, and the bank individual for x. */
export interface TermChoice {
  terms: Partial<Record<GroupId, string>>;
  x?: string;
}

/** A `task: counterexample` step as compiled: the argument in words, its form, the offered terms and the key (computed from the fact table). */
export interface CounterexampleStepData {
  /** Who says the argument in words, if anyone. */
  speaker?: string;
  /** The original argument as plain sentences (authored, or drawn from the term bank for a generated step). */
  premises: string[];
  conclusion: string;
  /** The form, in the model's statements. */
  formPremises: Statement[];
  formConclusion: Statement;
  /** The catalog form id, when the form came from the catalog. */
  formId?: string;
  /** The letters the form uses, in order (A, B, C, then x), and so the blanks the student fills. */
  letters: TermLetter[];
  /** What each letter stands for in the original argument (for the key under the form). */
  key: Partial<Record<TermLetter, { plural?: string; singular?: string; name?: string }>>;
  /** Is the form valid (no terms can work)? */
  valid: boolean;
  /** The terms offered for each letter (bank ids: categories for A, B, C and individuals for x), in the order shown. */
  choices: Partial<Record<TermLetter, string[]>>;
  /** One assignment from the offered terms that is a counterexample (invalid forms only). */
  hint?: TermChoice;
  /** Optional first part: pick the form of the argument from a few options (the right one, and near misses). */
  findForm?: { options: { premises: string[]; conclusion: string }[]; correct: number };
  /** The "what does your counterexample show?" question (invalid forms only): a single-choice question with fixed options, shuffled once. */
  show?: Question;
  /** Set for a step drawn from the term bank by seed: the forms it may use and the seed (part of the saved-progress key). */
  generated?: { forms: string[]; seed: number };
  /** `choices: auto` with this seed (the offered terms were drawn from the bank). */
  autoSeed?: number;
  /** Author's messages: `counterexample`, `show` and `form`. */
  hints: Record<string, string>;
}

/** A `task: world` step as compiled. */
export interface WorldStepData {
  mode: 'fill' | 'read';
  block: WorldBlock;
  groups: GroupId[];
  names: Names;
  premises: Statement[];
  conclusion: Statement;
  /** Every case, in order (1 = in all the groups, last = in none), with the truth of each statement in it (the key). */
  rows: WorldRow[];
  /** The columns of the crossing out: one per premise. */
  columns: number;
  /** Premises whose crossing out is done already (fill mode). */
  given: number[];
  /** Cases (indexes) that are counterexamples; empty when the argument is valid. */
  counterRows: number[];
  valid: boolean;
  /** Author's messages: `cells` and `row`. */
  hints: Record<string, string>;
}


/** One statement offered for a letter in a statement-form counterexample step, and whether it is true in the real world. */
export interface StatementChoice {
  /** "p1", "q2" ...: the letter in lower case and the place in the list, unless the author gave one. */
  id: string;
  /** The statement ("Bessie the cow is a whale"). */
  text: string;
  /** Its denial ("Bessie the cow is not a whale"); needed where the form puts "not" on the letter. */
  not?: string;
  /** Is the statement true? */
  true: boolean;
}

/** A pair of statements (choice ids, "not " before one for its denial) such that "If the first then the second" is plainly true. */
export type StatementLink = [string, string];

/** A `task: counterexample` step whose form is about whole statements (if... then, or, not), as compiled. */
export interface StatementCxData {
  speaker?: string;
  /** The original argument as plain sentences. */
  premises: string[];
  conclusion: string;
  formPremises: FormStatement[];
  formConclusion: FormStatement;
  formId?: string;
  /** The letters the form uses (P, Q, R, S in order), and so the blanks the student fills. */
  letters: StatementLetter[];
  /** What each letter stands for in the original argument. */
  key: Partial<Record<StatementLetter, StatementKey>>;
  valid: boolean;
  /** The statements offered for each letter, in the order shown. */
  choices: Partial<Record<StatementLetter, StatementChoice[]>>;
  /** The if-then statements that are plainly true (by what the offered statements are about). */
  links: StatementLink[];
  /** One working choice for each letter (choice ids; invalid forms only). */
  hint?: Partial<Record<StatementLetter, string>>;
  findForm?: { options: { premises: string[]; conclusion: string }[]; correct: number };
  show?: Question;
  generated?: { forms: string[]; seed: number };
  autoSeed?: number;
  /** Author's messages: `counterexample`, `show` and `form`. */
  hints: Record<string, string>;
}

/** A `task: cases` step as compiled: a table of cases for an argument whose logical words join statements. */
export interface CasesStepData {
  /** `fill`: the student crosses out the cases each premise rules out; `read`: the finished table is shown and questions are asked. */
  mode: 'fill' | 'read';
  block: CasesBlock;
  letters: StatementLetter[];
  premises: FormStatement[];
  conclusion: FormStatement;
  /** Every case, in order (1 = all true, last = all false), with the truth of each statement in it (the key). */
  rows: CasesRow[];
  /** One column for each premise. */
  columns: number;
  /** Cases (indexes) that are counterexamples; empty when the argument is valid. */
  counterRows: number[];
  valid: boolean;
  /** Author's messages: `cells`, `verdict` and `row`. */
  hints: Record<string, string>;
}

/** A student's work on a counterexample step: a pick per letter (a bank id, or null), the "what does it show" answer, and per-part right/misses. */
export interface CounterexampleState {
  kind: 'counterexample';
  /** Aligned with the step's `letters`. */
  picks: (string | null)[];
  /** Index of the option picked in the "what does it show" question. */
  show: number | null;
  /** Index of the form picked in the find-the-form part (when the step has one). */
  formPick: number | null;
  right: boolean[];
  misses: number[];
}

/**
 * A student's work on a world step. `cells` is cases x premises, case by case: 1 if the student crossed the case out for that premise, else 0.
 * `pick` is the case chosen as the counterexample (an index), or the number of rows for "No: it is true in all of them"; null = not answered.
 */
export interface WorldState {
  kind: 'world';
  cells: number[];
  pick: number | null;
  right: boolean[];
  misses: number[];
}

/**
 * A student's work on a cases step. `cells` is cases x premises, case by case: 1 if the student marked the case ruled out by that
 * premise (fill mode; in read mode only the first premise's column is used). `verdict` is valid or invalid; `pick` the case chosen as
 * the counterexample (an index). The parts, in order: one for each premise (fill) or one for premise 1 (read), the verdict, and the
 * counterexample (invalid arguments only).
 */
export interface CasesState {
  kind: 'cases';
  cells: number[];
  verdict: 'valid' | 'invalid' | null;
  pick: number | null;
  right: boolean[];
  misses: number[];
}

/** A `task: table` step as compiled: truth table columns for the student to fill in (src/logic/tableStep.ts). */
export interface TableStepData {
  /** One or two capital letters, alphabetical. */
  letters: string[];
  /** What each letter stands for (empty when the lesson gives no key). */
  key: Record<string, LetterKey>;
  /** Columns shown already filled in, then the columns the student fills in, one at a time. */
  given: Formula[];
  columns: Formula[];
  /** The rows in the course's fixed order (TT, TF, FT, FF): each letter's value. */
  rows: boolean[][];
  /** The key: givenValues[g][row] and answers[c][row]. */
  givenValues: boolean[][];
  answers: boolean[][];
  /** Author's message `cells`: replaces the automatic one for a wrong row. */
  hints: Record<string, string>;
}

/**
 * A student's work on a table step. `cells` is column-major (column c, row r at c * rows + r): 0 not answered, 1 T, 2 F. One part for
 * each column the student fills in; a part that is right is locked and shows the key.
 */
export interface TableState {
  kind: 'table';
  cells: number[];
  right: boolean[];
  misses: number[];
}

/** A `task: tree` step as compiled: a truth tree the student grows by choosing lines and what they become (src/logic/treeStep.ts). */
export interface TreeStepData {
  /** `guided`: the app chooses the line to break down (stack before branch); `own`: the student does. */
  mode: 'guided' | 'own';
  /** `basic`: only the four rules of lecture 5A are on the rule card (and the tree may use only those). */
  rules: 'basic' | 'all';
  /** What follows the tree: the verdict; the verdict and (for an invalid argument) the counterexample; or nothing. */
  ask: 'verdict' | 'counterexample' | 'none';
  /** An argument (premises, then NOT conclusion) or a bare list of starting lines. */
  argument: boolean;
  /** The starting lines (for an argument the last is NOT the conclusion), with the ordinary words shown beside them. */
  start: Formula[];
  words: (string | undefined)[];
  /** The conclusion's own wording (the last starting line is NOT the conclusion). */
  conclusionWords?: string;
  key: Record<string, LetterKey>;
  letters: string[];
  /** Rule applications (in the engine's own order) already made when the step opens. */
  done: number;
  /** The key: does every path close (a valid argument; for bare lines, "they cannot all be true")? */
  valid: boolean;
  /** Author's messages: `result`, `close`, `verdict`, `counterexample`. They replace the automatic ones. */
  hints: Record<string, string>;
}

/**
 * A student's work on a tree step. `moves` is the history, in order, and everything else on the screen follows from it: a positive
 * number is a line broken down; a negative number -n is the path ending at line n marked CLOSED; 0 is "Nothing else closes" (only once the tree is fully grown). `pick` is
 * the line chosen to break down (own mode) and not yet given its result (0 for none). `verdict` is kept only when right. `cx` is the
 * student's counterexample, one entry for each letter (0 not chosen, 1 T, 2 F). Parts: the tree (rules), the closings, then (as the step
 * asks) the verdict and the counterexample.
 */
export interface TreeState {
  kind: 'tree';
  moves: number[];
  pick: number;
  verdict: 'valid' | 'invalid' | null;
  cx: number[];
  right: boolean[];
  misses: number[];
}

export type ActivityState = VennState | CountState | CounterexampleState | WorldState | CasesState | TableState | TreeState;

/** When a coach instruction is done. Claim ids as in the lesson file. */
export type CoachCondition =
  | { kind: 'checked' }
  | { kind: 'claim'; claim: string }
  | { kind: 'conclusion'; claim: string }
  | { kind: 'relation'; type: RelationType; from: string[]; to: string };

/** One instruction of a coached mapping step. */
export interface CoachStep {
  say: string;
  /** All must hold. */
  until: CoachCondition[];
  /** Replaces the automatic "How:" line; `false` hides it. */
  how?: string | false;
}

export interface Step {
  title?: string;
  task: StepTask;
  instructions: string;
  /** Plain passage text for this step, with claim markup removed. */
  passage: string;
  /** For conclusion and reword steps, these come from the neighbouring structure step. */
  answers: Answer[];
  mistakes: Mistake[];
  /** Conclusion steps: per-claim hints that override the automatic ones. */
  conclusionHints: Record<string, string>;
  /** Evaluate steps: what to ask, and the expected evaluations. */
  ask: 'type' | 'full';
  evaluations: EvaluationKey[];
  /** Quiz steps: the questions (empty for every other task). */
  questions: Question[];
  /** Venn steps: the argument and its computed key. */
  venn?: VennStepData;
  /** Count steps: the picture, the argument and the key. */
  count?: CountStepData;
  /** Counterexample steps: the argument, its form, the offered terms and the key. */
  counterexample?: CounterexampleStepData;
  /** World steps: the table and its key. */
  world?: WorldStepData;
  /** Counterexample steps about statements (if... then, or, not) instead of groups: the argument, its form, the offered statements. */
  statementCx?: StatementCxData;
  /** Cases steps: the table of cases and its key. */
  cases?: CasesStepData;
  /** Table steps: the columns to fill in and their key. */
  table?: TableStepData;
  /** Tree steps: the starting lines and how the student works. */
  tree?: TreeStepData;
  /** Shown once the step is right (venn, count, counterexample, world, structure, conclusion and evaluate steps). */
  explain?: string;
  /** Conclusion and structure steps: instructions shown one at a time (empty if the step is not coached). */
  coach: CoachStep[];
  /** Mapping steps: the author's stronger hint for a student who is stuck (generous grading). */
  strongHint?: string;
  /** The step's own picture, else its part's. */
  image?: LessonImage;
}

/**
 * A run of consecutive steps with their own passage, map, kind, claim mode and rewording. Within a part
 * the passage and map accumulate from its first step; a new part starts from nothing. A lesson with
 * no `parts` in its file is one part.
 */
export interface Part {
  title?: string;
  kind: LessonKind;
  claimMode: ClaimMode;
  rewording: RewordingMode;
  /** Index of the part's first step in `lesson.steps`. */
  start: number;
  /** Index just past the part's last step (exclusive). */
  end: number;
  /** A picture for the whole part. */
  image?: LessonImage;
}

/** How generously a lesson is scored (see storage/score.ts). */
export type Grading = 'generous' | 'strict';

export interface Lesson {
  id: string;
  title: string;
  description?: string;
  grading: Grading;
  /** Always at least one; they cover every step in order. Kind, claim mode and rewording belong to parts, not the lesson. */
  parts: Part[];
  claims: Record<string, Claim>;
  /** Claim id -> representative of its `equivalent` set (only claims in a set appear). */
  equivalent: Record<string, string>;
  steps: Step[];
  /** Things that compile but are probably a mistake (for example a fill table with too many cells); shown by `playtest.ts list`, checked by `npm test`. */
  warnings?: string[];
}

/* ---- Student work ---- */

export interface MapNode {
  id: string;
  /** The student's (possibly reworded) statement of the claim. */
  text: string;
  /** Where the claim came from: the passage or the claim bank. */
  source: ClaimSource;
  position: { x: number; y: number };
}

export interface MapRelation {
  id: string;
  type: RelationType;
  /** Evaluate steps: the student's judgement of this (support) link. */
  evaluation?: Evaluation;
  /** Node ids. More than one = linked premises. */
  from: string[];
  to: string;
  position?: { x: number; y: number };
}

export interface ArgumentMap {
  nodes: MapNode[];
  relations: MapRelation[];
  /** Node id the student marked as the main conclusion. */
  conclusion?: string;
}

/** Index into `lesson.parts` of the part a step belongs to. */
export const partIndexOf = (lesson: Pick<Lesson, 'parts'>, stepIndex: number): number =>
  Math.max(0, lesson.parts.findIndex((p) => stepIndex >= p.start && stepIndex < p.end));

/** The part a step belongs to. */
export const partOf = (lesson: Pick<Lesson, 'parts'>, stepIndex: number): Part => lesson.parts[partIndexOf(lesson, stepIndex)];

export const emptyMap = (): ArgumentMap => ({ nodes: [], relations: [] });
