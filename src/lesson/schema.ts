import { z } from 'zod';

/**
 * The on-disk lesson format (YAML in `lessons/`). See `lessons/README.md`
 * for an author-facing description.
 */

const claimId = z.string().regex(/^[A-Za-z][\w-]*$/, 'claim ids must start with a letter');

/** `objection` and `rebuttal` are the same relation (an attack); authors may use either word. */
export const relationTypeSchema = z.enum(['support', 'objection', 'rebuttal', 'explanation', 'explains']);

const qualitySchema = z.enum(['valid', 'invalid', 'strong', 'weak']);

/**
 * When a coach instruction counts as done. `checked`: the step has been checked and is fully right.
 * Otherwise one condition, or a list that must all hold. Checked against the lesson in compile.ts.
 */
const coachConditionSchema = z.union([
  z.literal('checked'),
  z.object({ claim: claimId }).strict(),
  z.object({ conclusion: claimId }).strict(),
  z.object({ explanandum: claimId }).strict(),
  z
    .object({
      relation: z.object({ type: relationTypeSchema, from: z.array(claimId).min(1), to: claimId }).strict(),
    })
    .strict(),
]);

/** One instruction of a coached mapping step: shown alone, until its condition holds. */
export const coachStepSchema = z
  .object({
    /** What to do, in words that are true whatever controls the student uses (`**bold**` allowed). */
    say: z.string(),
    until: z.union([coachConditionSchema, z.array(coachConditionSchema).min(1)]),
    /** Replaces the automatic "How:" line (which names the controls for the student's view), or `false` to hide it. */
    how: z.union([z.string(), z.literal(false)]).optional(),
  })
  .strict();

export const answerRelationSchema = z.object({
  type: relationTypeSchema,
  /** Several premises = a linked argument; separate relations = convergent. */
  from: z.array(claimId).min(1),
  /** The claim this bears on, or a list of claims any one of which is acceptable. */
  to: z.union([claimId, z.array(claimId).min(1)]),
  /** `either`: linked, convergent, or any mix of groupings is accepted. */
  grouping: z.enum(['exact', 'either']).default('exact'),
  /** Accepted if present, but not required. */
  optional: z.boolean().default(false),
});

const mistakeRelationSchema = z.object({
  type: relationTypeSchema,
  from: z.array(claimId).min(1),
  to: claimId,
});

export const answerSchema = z
  .object({
    conclusion: claimId.optional(),
    /** Explanation lessons may say `explanandum` instead of `conclusion`. */
    explanandum: claimId.optional(),
    relations: z.array(answerRelationSchema),
  })
  .refine((a) => !!a.conclusion !== !!a.explanandum, 'give exactly one of `conclusion` or `explanandum`')
  .transform(({ conclusion, explanandum, relations }) => ({ conclusion: (conclusion ?? explanandum)!, relations }));

export const mistakeSchema = z.object({
  /** Shown when the student's map contains exactly this relation. */
  relation: mistakeRelationSchema,
  message: z.string(),
});

/**
 * A picture from `lessons/images/`. `alt` is required (`alt: ""` marks a purely decorative picture).
 * `small` is a cut-out beside the text; `large` is a figure students must read, the full width of its column.
 * Whether the file exists and has a sensible name is checked in compile.ts.
 */
export const imageSchema = z
  .object({
    src: z.string({ error: '`src` is required: a file name in lessons/images/' }),
    alt: z.string({ error: '`alt` is required (write `alt: ""` for a purely decorative picture)' }),
    size: z.enum(['small', 'large']).default('small'),
  })
  .strict();

export const stepSchema = z.object({
  title: z.string().optional(),
  /** A picture for this step; it replaces the part's picture for this step. */
  image: imageSchema.optional(),
  /**
   * What the student does in this step:
   * `conclusion`: pick the main conclusion (answer taken from the next structure step);
   * `structure`: build the map (the default);
   * `reword`: restate the claims on the finished map (answer taken from the previous structure step);
   * `evaluate`: judge the links; `quiz`: answer ordinary questions (no map);
   * `venn`: draw (or read) a Venn diagram for an argument about groups; `count`: read a count picture;
   * `counterexample`: build a counterexample to a form with terms from a list (or statements, for if/or/not forms); `world`: read a world table of cases;
   * `cases`: fill in (or read) a table of cases for an argument about statements;
   * `table`: fill in truth table columns by tapping T or F; `tree`: grow a truth tree for an argument (or a list of lines) by choosing lines and what they become.
   */
  task: z.enum(['conclusion', 'structure', 'reword', 'evaluate', 'quiz', 'venn', 'count', 'counterexample', 'world', 'cases', 'table', 'tree']).default('structure'),
  instructions: z.string(),
  /** Text added to the passage at this step, if any. Claims are marked `{{id|text}}`. */
  passage: z.string().default(''),
  /** The full model map after this step (cumulative, not a diff). Structure steps only. */
  answer: answerSchema.optional(),
  /** Conclusion steps: a hint to show when a student picks this claim, overriding the automatic one. */
  conclusionHints: z.record(z.string(), z.string()).optional(),
  /** Evaluate steps: `type` asks only deductive/inductive; `full` (default) also asks valid/invalid or strong/weak. Count steps: a list of what to ask. */
  ask: z.union([z.enum(['type', 'full', 'verdict', 'counterexample', 'none']), z.array(z.enum(['count', 'strength', 'weaken'])).min(1)]).optional(),
  /** Evaluate steps: the support links to evaluate, with the expected answers. */
  evaluations: z
    .array(
      z.object({
        link: z.object({ from: z.array(claimId).min(1), to: claimId }),
        type: z.enum(['deductive', 'inductive']),
        /** valid/invalid for deductive, strong/weak for inductive; a list accepts any of them. Omit to leave quality ungraded. */
        quality: z.union([qualitySchema, z.array(qualitySchema).min(1)]).optional(),
        /** Shown instead of the automatic hint when the student's answer for this link is wrong. */
        hint: z.string().optional(),
      }),
    )
    .optional(),
  /** Other maps that also earn full credit; the best-scoring one is used. */
  alternatives: z.array(answerSchema).optional(),
  mistakes: z.array(mistakeSchema).optional(),
  /** Quiz steps: the questions. Each entry is a question, a `classify` block or a `match` block; checked in compile.ts. */
  questions: z.array(z.unknown()).optional(),
  /** Venn steps: `draw` (default) or `read`. World steps: `read`. Cases steps: `fill` (default) or `read`. */
  mode: z.enum(['draw', 'read', 'fill', 'guided', 'own']).optional(),
  /** Venn and count steps: the groups, "A: plural name | singular name". */
  groups: z.record(z.string(), z.union([z.string(), z.number()]).transform(String)).optional(),
  /** Venn and count steps: the individual ("x"), by name. */
  individual: z.string().optional(),
  /** Venn and count steps: the premises and the conclusion, as "All A are B", "x is an A", "x is probably a B". */
  premises: z.array(z.string()).optional(),
  conclusion: z.string().optional(),
  /** Count steps: dots per region ("A&B", "A", "B", "out"). */
  dots: z.record(z.string(), z.number()).optional(),
  /** Count steps, when `strength` is asked: the key. */
  strength: z.enum(['strong', 'weak']).optional(),
  /** Count steps, when `weaken` is asked: a single-choice question (prompt optional). */
  weaken: z.unknown().optional(),
  /** Counterexample steps: the form, a catalog form id or explicit statements in the model's grammar. */
  form: z.union([z.string(), z.object({ premises: z.array(z.string()).min(1), conclusion: z.string() }).strict()]).optional(),
  /** Counterexample steps: first ask the student to pick the form of the argument from a few options. */
  find_form: z.boolean().optional(),
  /** Counterexample steps: who says the argument in words. */
  speaker: z.string().optional(),
  /** Counterexample steps: what each letter stands for in the original argument ("A: plural | singular", "x: a name"; for statement forms "P: it rained | it did not rain"). Cases steps: the same, for P, Q, R and S. */
  terms: z.record(z.string(), z.union([z.string(), z.number()]).transform(String)).optional(),
  /** Counterexample steps: the offered terms per letter (term-bank ids), or `auto` (drawn from the bank by `seed`). */
  choices: z
    .union([
      z.literal('auto'),
      z.record(
        z.string(),
        z.array(z.union([z.string(), z.object({ id: z.string().optional(), text: z.string(), not: z.string().optional(), true: z.boolean() }).strict()])),
      ),
    ])
    .optional(),
  /** Counterexample steps about statements: pairs of offered statements ids, [p1, q1], for which "if the first then the second" is plainly true. */
  links: z.array(z.tuple([z.string(), z.string()])).optional(),
  /** Counterexample steps with `choices: auto`: the seed. */
  seed: z.number().int().optional(),
  /** Counterexample steps: draw the whole step from the term bank by seed instead of authoring it. */
  generate: z.object({ forms: z.array(z.string()).min(1), seed: z.number().int() }).strict().optional(),
  /** Table steps: the formulas whose columns the student fills in, in order (for example `IF P THEN Q`). */
  columns: z.array(z.string()).optional(),
  /** Tree steps: a bare list of starting lines (instead of `premises` and `conclusion`). */
  lines: z.array(z.string()).optional(),
  /** Tree steps: `basic` puts only the four rules of lecture 5A on the rule card (and the tree may use only those); `all` (default) has all seven. */
  rules: z.enum(['basic', 'all']).optional(),
  /** Tree steps: rule applications already made (in the engine's order) when the step opens. */
  done: z.number().int().min(0).optional(),
  /** Venn steps: show the argument's form (All A are B ...) with lettered chips above the diagram. */
  show_form: z.boolean().optional(),
  /** World steps: premises whose crossing out is done already (`p1`, `p2`, ...). */
  given: z.array(z.string()).optional(),
  /** World steps: an example thing for some cases, keyed by the case's region ("A&B", "B", "out"). */
  examples: z.record(z.string(), z.string()).optional(),
  /** World steps: the words for being in / out of each group ("A: peanuts / no peanuts"). */
  cases: z.record(z.string(), z.string()).optional(),
  /** Venn steps: messages per premise (`p1`, `p2`, ...) and `verdict`. Count steps: `count`, `strength`, `weaken`. Counterexample steps: `counterexample`, `show`, `form`. World steps: `cells`, `row`. Cases steps: `cells`, `verdict`, `row`. They replace the automatic ones. */
  hints: z.record(z.string(), z.string()).optional(),
  /** Shown once the step is right: venn, count, counterexample and world steps, and map (structure), conclusion and evaluate steps. */
  explain: z.string().optional(),
  /** Mapping steps, generous grading: the stronger hint offered after several wrong checks (else an automatic one). */
  strongHint: z.string().optional(),
  /** Conclusion and structure steps: a script of small instructions shown one at a time (a guided tutorial). */
  coach: z.array(coachStepSchema).min(1).optional(),
});

/** Texts may be written as bare numbers or words in YAML (`1990`, `Yes`); keep them as strings. */
const text = z.union([z.string(), z.number()]).transform(String);

export const quizOptionSchema = z
  .object({ text, correct: z.boolean().default(false), why: z.string().optional() })
  .strict();

export const quizQuestionSchema = z
  .object({
    prompt: z.string(),
    passage: z.string().optional(),
    options: z.array(quizOptionSchema),
    hint: z.string().optional(),
    explain: z.string().optional(),
    select: z.enum(['one', 'all']).default('one'),
    shuffle: z.boolean().default(true),
    poll: z.boolean().default(false),
    /** A picture the question is about, shown between the prompt and the options. */
    image: imageSchema.optional(),
  })
  .strict();

export const quizClassifySchema = z
  .object({
    classify: z
      .object({
        prompt: z.string(),
        categories: z.array(text),
        items: z.array(z.object({ text, answer: text, hint: z.string().optional(), explain: z.string().optional(), image: imageSchema.optional() }).strict()),
      })
      .strict(),
  })
  .strict();

/** Vocabulary matching: each meaning is shown, and the student picks its term from a list (the pairs' terms plus any `extra`). */
export const quizMatchSchema = z
  .object({
    match: z
      .object({
        prompt: z.string(),
        pairs: z.array(z.object({ term: text, meaning: text, hint: z.string().optional(), explain: z.string().optional() }).strict()),
        /** Terms that fit none of the meanings (distractors). */
        extra: z.array(text).optional(),
        /** Shown for a wrong pair that has no `hint` of its own. */
        hint: z.string().optional(),
        /** Shown under the block once every pair is right. */
        explain: z.string().optional(),
      })
      .strict(),
  })
  .strict();

const partFields = {
  /** A picture shown for the whole part (a step's own picture replaces it). */
  image: imageSchema.optional(),
  /** `argument` (the default) or `explanation`: links read "explains", the conclusion is the explanandum. */
  kind: z.enum(['argument', 'explanation']).optional(),
  /**
   * `marked`: claims are numbered in the passage and students click them.
   * `highlight`: the passage is plain text; students select the claims themselves.
   * `tap`: the passage is plain text split into tappable sentences and clauses; a tap adds one to the map.
   */
  claimMode: z.enum(['marked', 'highlight', 'tap']).optional(),
  /**
   * How students may restate claims on their map:
   * `none` (passage wording only), `free` (type freely; not scored),
   * `choose` (pick from `wordingChoices`; scored).
   */
  rewording: z.enum(['none', 'free', 'choose']).optional(),
  /**
   * Claims that are not in the passage: unstated premises the argument
   * needs, and decoys it doesn't. Students add them from the claim bank.
   */
  bank: z
    .array(
      z.object({
        id: claimId,
        text: z.string(),
        /** First step (1-based, within the part) in which the claim is offered. Defaults to 1. */
        step: z.number().int().min(1).optional(),
      }),
    )
    .optional(),
};

/** One passage-and-map activity within a lesson (see `parts` below). */
export const partSchema = z.object({
  title: z.string().optional(),
  ...partFields,
  steps: z.array(stepSchema).min(1),
});

export const lessonFileSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/, 'lesson ids must be lowercase-with-dashes'),
  title: z.string(),
  description: z.string().optional(),
  /**
   * `generous` (the default): mapping steps earn full credit once right however many checks, quiz
   * questions lose little for wrong checks, and a stuck student can get a stronger hint and, at last,
   * the map (for half credit). `strict`: wrong checks cost more and there is no escape.
   */
  grading: z.enum(['generous', 'strict']).optional(),
  // `kind`, `claimMode`, `rewording` and `bank` (see partFields) go either here, for a lesson with
  // top-level `steps`, or on each part. Defaults are applied in compile.ts, so that using them
  // beside `parts` can be reported.
  ...partFields,
  /** For `rewording: choose`: the best wording of a claim plus plausible but flawed alternatives. */
  wordingChoices: z
    .record(
      z.string(),
      z.object({
        best: z.string(),
        others: z.array(z.object({ text: z.string(), why: z.string().optional() })).min(1),
      }),
    )
    .optional(),
  /**
   * Clearer or stronger statements of claims, keyed by claim id. Shown next
   * to the student's own wording when they check their work.
   */
  modelWording: z.record(z.string(), z.string()).optional(),
  /**
   * Sets of claims that say the same thing (e.g. a conclusion restated).
   * Any member of a set can stand in for any other, everywhere.
   */
  equivalent: z.array(z.array(claimId).min(2)).optional(),
  /** The steps of a one-part lesson. Give either `steps` or `parts`. */
  steps: z.array(stepSchema).min(1).optional(),
  /** Several passages in one lesson, each with its own map and settings. */
  parts: z.array(partSchema).min(1).optional(),
});

export type LessonFile = z.infer<typeof lessonFileSchema>;
export type AnswerFile = z.infer<typeof answerSchema>;
export type RelationTypeFile = z.infer<typeof relationTypeSchema>;
