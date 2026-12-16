/** Shared runtime types for lessons and student maps. */

import type { GroupId, Names, Region, Statement } from '../groups/model';
import type { VennBlock } from '../groups/venn';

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

export type StepTask = 'conclusion' | 'structure' | 'reword' | 'evaluate' | 'quiz' | 'venn' | 'count';

/** Steps with no map: the student answers questions or draws a picture. */
export const isActivityTask = (t: StepTask) => t === 'quiz' || t === 'venn' || t === 'count';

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
export type ActivityState = VennState | CountState;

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
  /** Venn and count steps: shown once the step is right. */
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
