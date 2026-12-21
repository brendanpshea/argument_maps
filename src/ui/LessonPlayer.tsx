import { useEffect, useMemo, useRef, useState } from 'react';
import { stringify as toYaml } from 'yaml';
import { evaluationKeys, gradeStep, hasRewordStep, matchNodes, withKeyEvaluations, type GradeResult } from '../grading/grade';
import { differentNote } from '../groups/counterexampleStep';
import { plainWrong, wrongAnnouncement, canCheckCases, canCheckCount, canCheckCounterexample, canCheckStatementCx, canCheckVenn, canCheckWorld, casesFraction, casesPassed, checkCases, checkCount, checkCounterexample, checkStatementCx, checkVenn, checkWorld, counterexampleFraction, counterexampleFractionStatement, counterexamplePassed, countFraction, countPassed, isCasesEmpty, isCounterexampleEmpty, isCountEmpty, isVennEmpty, isWorldEmpty, normalizeCases, normalizeCount, normalizeCounterexample, normalizeStatementCx, normalizeVenn, normalizeWorld, vennFraction, vennPassed, worldFraction, worldPassed, type CounterexampleCheck, type StatementCxCheck, type VennCheck } from '../grading/activity';
import { canCheckQuiz, checkQuiz, isQuizEmpty, normalizeQuiz, pickMatch, pickOption, quizFraction, quizPassed, type Verdict } from '../grading/quiz';
import { mapFromAnswer } from '../model/layout';
import * as ops from '../model/ops';
import { stableShuffle } from '../model/shuffle';
import { emptyMap, isActivityTask, isBank, partIndexOf, type ActivityState, type ArgumentMap, type CasesState, type TableState, type TreeState, type ClaimSource, type CounterexampleState, type CountState, type Lesson, type LessonKind, type Span, type VennState, type WorldState } from '../model/types';
import { vocab } from '../model/vocab';
import { describeChanges } from '../model/describe';
import { freshProgress, resetKeepingCredit, type LessonProgress, type ProgressStore } from '../storage/progress';
import { ESCAPE, ESCAPE_TASKS, lessonScore } from '../storage/score';
import { revealMap, strongHint } from '../grading/escape';
import { GradingNote } from './GradingNote';
import { downloadMapJson, readMapFile } from './exportMap';
import { Feedback } from './Feedback';
import { ClaimBank } from './ClaimBank';
import { MapEditor, type WordingEdit } from './MapEditor';
import { Outline } from './Outline';
import { Passage } from './Passage';
import { LessonPicture } from './LessonPicture';
import { Quiz } from './Quiz';
import { VennStep } from './VennStep';
import { CountStep } from './CountStep';
import { CounterexampleStep } from './CounterexampleStep';
import { WorldStep } from './WorldStep';
import { CasesStep } from './CasesStep';
import { TableStep } from './TableStep';
import { TreeStep } from './TreeStep';
import { canCheckTable, checkTable, isTableEmpty, normalizeTable, tableFraction, tableHint, tablePassed } from '../logic/tableStep';
import { actTree, isTreeEmpty, normalizeTree, treeFraction, treePassed, type TreeAction, type TreeFeedback } from '../logic/treeStep';
import { casesHint } from '../statements/casesStep';
import { StatementCounterexampleStep } from './StatementCounterexampleStep';
import { Coach } from './Coach';
import { coachHow, coachProgress, coachTargets } from '../grading/coach';
import { lessonStamp } from '../storage/suspend';

interface Props {
  lesson: Lesson;
  store: ProgressStore;
  authorMode?: boolean;
  /** Hidden in single-lesson (SCORM) builds. */
  onExit?: () => void;
  /** The exit button's text (where it goes). */
  exitLabel?: string;
}

/** The main area of a conclusion step: the claim the student picked, if any. */
function ConclusionPick({ text, label, kind }: { text?: string; label?: string; kind: LessonKind }) {
  const V = vocab(kind);
  return (
    <div className="conclusion-pick">
      {text ? (
        <div className="conclusion-card">
          <span className="conclusion-tag">Your {V.conclusion}</span>
          <p>
            {label && <span className="claim-number">{label} </span>}
            {text}
          </p>
          <p className="hint">Pick a different claim in the passage to change your answer.</p>
        </div>
      ) : (
        <p className="hint">{V.conclusionQuestion} Pick it in the passage.</p>
      )}
    </div>
  );
}

/** What a map says, ignoring where its claims and labels sit on the canvas. */
const contentKey = (m: ArgumentMap) =>
  JSON.stringify([
    m.conclusion,
    m.nodes.map((n) => [n.id, n.text, n.source]),
    m.relations.map((r) => [r.id, r.type, r.from, r.to, r.evaluation]),
  ]);

const OUTLINE_MODE_KEY = 'argument-maps:outline-mode';

const fresh = freshProgress;
const untouched = (p: LessonProgress) =>
  p.stepIndex === 0 && !p.completed && p.maps.length === 1 && !p.maps[0].nodes.length && p.scores.every((s) => s == null) && p.misses.every((m) => m === 0) && p.quiz.every(isQuizEmpty) && (p.activity ?? []).every((a) => !a || (a.kind === 'venn' ? isVennEmpty(a) : a.kind === 'count' ? isCountEmpty(a) : a.kind === 'counterexample' ? isCounterexampleEmpty(a) : a.kind === 'cases' ? isCasesEmpty(a) : a.kind === 'table' ? isTableEmpty(a) : a.kind === 'tree' ? isTreeEmpty(a) : isWorldEmpty(a)));

export function LessonPlayer({ lesson, store, authorMode, onExit, exitLabel = '← All lessons' }: Props) {
  const [progress, setProgress] = useState<LessonProgress>(() => {
    const saved = store.load(lesson.id, lessonStamp(lesson));
    // Saved before the lesson was shortened: start again rather than point past the last step.
    return saved && saved.stepIndex < lesson.steps.length ? saved : fresh();
  });
  const [result, setResult] = useState<GradeResult | null>(null);
  const [showModel, setShowModel] = useState(false);
  const [message, setMessage] = useState('');
  /** Free-rewording steps: the student confirms they compared their wording with the model's. */
  const [compared, setCompared] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  /** Outline mode: the map is built in a list instead of on the canvas (remembered in this browser). */
  const [stepsOpen, setStepsOpen] = useState(false);
  const [outlineMode, setOutlineMode] = useState(() => {
    try {
      return !!localStorage.getItem(OUTLINE_MODE_KEY);
    } catch {
      return false;
    }
  });

  const { stepIndex } = progress;
  const step = lesson.steps[stepIndex];
  const map = progress.maps[stepIndex] ?? emptyMap();
  const isLast = stepIndex === lesson.steps.length - 1;
  const partIndex = partIndexOf(lesson, stepIndex);
  const part = lesson.parts[partIndex];
  const task = step.task;
  const isQuizStep = task === 'quiz';
  const noMap = isActivityTask(task);
  const isVennStep = task === 'venn';
  const isCountStep = task === 'count';
  const isCxStep = task === 'counterexample';
  const isWorldStep = task === 'world';
  const isCasesStep = task === 'cases';
  const isTableStep = task === 'table';
  const isTreeStep = task === 'tree';
  const isStmtCx = isCxStep && !!step.statementCx;
  const vennState = useMemo(() => (step.venn ? normalizeVenn(step.venn, progress.activity?.[stepIndex]) : null) as VennState, [step, progress.activity, stepIndex]);
  const countState = useMemo(() => (step.count ? normalizeCount(step.count, progress.activity?.[stepIndex]) : null) as CountState, [step, progress.activity, stepIndex]);
  const cxState = useMemo(() => (step.statementCx ? normalizeStatementCx(step.statementCx, progress.activity?.[stepIndex]) : step.counterexample ? normalizeCounterexample(step.counterexample, progress.activity?.[stepIndex]) : null) as CounterexampleState, [step, progress.activity, stepIndex]);
  const casesState = useMemo(() => (step.cases ? normalizeCases(step.cases, progress.activity?.[stepIndex]) : null) as CasesState, [step, progress.activity, stepIndex]);
  const tableState = useMemo(() => (step.table ? normalizeTable(step.table, progress.activity?.[stepIndex]) : null) as TableState, [step, progress.activity, stepIndex]);
  const treeState = useMemo(() => (step.tree ? normalizeTree(step.tree, progress.activity?.[stepIndex]) : null) as TreeState, [step, progress.activity, stepIndex]);
  const [tableFeedback, setTableFeedback] = useState<{ right: boolean; message?: string; focus?: number } | null>(null);
  const [treeFeedback, setTreeFeedback] = useState<TreeFeedback | null>(null);
  const worldState = useMemo(() => (step.world ? normalizeWorld(step.world, progress.activity?.[stepIndex]) : null) as WorldState, [step, progress.activity, stepIndex]);
  const [cxCheckResult, setCxCheckResult] = useState<CounterexampleCheck | StatementCxCheck | null>(null);
  const [casesFeedback, setCasesFeedback] = useState<{ right: boolean; message?: string } | null>(null);
  const [worldFeedback, setWorldFeedback] = useState<{ right: boolean; message?: string } | null>(null);
  /** What the last Check said about a venn step, or about each part of a count step; cleared when the student changes an answer. */
  const [vennCheckResult, setVennCheckResult] = useState<VennCheck | null>(null);
  const [countFeedback, setCountFeedback] = useState<({ right: boolean; messages: string[] } | null)[]>([]);
  const quizState = useMemo(() => normalizeQuiz(step.questions, progress.quiz[stepIndex]), [step, progress.quiz, stepIndex]);
  /** What the last Check said about each wrong question; cleared when the student changes that answer. */
  const [verdicts, setVerdicts] = useState<(Verdict | null)[]>([]);

  // Just opening a lesson (or resetting it) leaves nothing to remember.
  useEffect(() => (untouched(progress) ? store.clear(lesson.id) : store.save(lesson.id, progress, lessonStamp(lesson))), [store, lesson, progress]);
  const score = lessonScore(lesson, progress);
  useEffect(() => store.report?.(score, progress.completed), [store, score, progress.completed]);

  const { mapping } = useMemo(() => matchNodes(lesson, map), [lesson, map]);
  const modelMap = useMemo(() => {
    if (noMap) return emptyMap();
    const model = mapFromAnswer(lesson, step.answers[0]);
    return step.task === 'evaluate' ? withKeyEvaluations(lesson, step, model) : model;
  }, [lesson, step]);
  const evaluated = useMemo(() => (step.task === 'evaluate' ? evaluationKeys(lesson, step, map) : new Map()), [lesson, step, map]);

  /** The claim as written: its passage text, or its claim-bank text. */
  const originalTextOf = (source: ClaimSource) =>
    isBank(source)
      ? lesson.claims[source.bank]?.passageText ?? ''
      : (lesson.steps[source.segment]?.passage ?? '').slice(source.start, source.end).trim();
  const editFor = (m: ArgumentMap, nodeId: string): WordingEdit => {
    const node = nodeById(m, nodeId);
    if (!node || part.rewording === 'none' || isBank(node.source)) return { kind: 'none' };
    // With a reword step, wording waits until the structure is done; evaluate steps don't change wording.
    if (m !== modelMap && (task === 'evaluate' || (hasRewordStep(lesson, part) && task !== 'reword'))) return { kind: 'none' };
    if (part.rewording === 'free') return { kind: 'free' };
    const claimId = m === modelMap ? nodeId.slice(2) : mapping[nodeId];
    const choices = claimId ? lesson.claims[claimId]?.wordingChoices : undefined;
    if (!choices) return { kind: 'none' };
    return { kind: 'choose', choices: stableShuffle(choices.map((c) => c.text), (t) => t, claimId) };
  };
  const nodeById = (m: ArgumentMap, id: string) => m.nodes.find((n) => n.id === id);
  const numberFor = (m: ArgumentMap, id: string) => {
    const claimId = m === modelMap ? id.slice(2) : mapping[id];
    const claim = claimId ? lesson.claims[claimId] : undefined;
    return part.claimMode === 'marked' && claim && !isBank(claim.source) ? `(${claim.number})` : undefined;
  };
  const nameIn = (m: ArgumentMap, mapped: Record<string, string>) => (id: string) => {
    const n = nodeById(m, id);
    const claim = mapped[id] ? lesson.claims[mapped[id]] : undefined;
    const number = part.claimMode === 'marked' && claim && !isBank(claim.source) ? `(${claim.number}) ` : '';
    return `${number}“${n?.text ?? ''}”`;
  };
  const nameFor = nameIn(map, mapping);

  // One polite live region, always on the page, says what just happened: what changed on
  // the map, the result of a check, the step. (Clearing it first lets the same words repeat.)
  const [spoken, setSpoken] = useState('');
  const announce = (text: string) => {
    setSpoken('');
    setTimeout(() => setSpoken(text), 60);
  };

  const setMap = (next: ArgumentMap) => {
    // Moving claims around doesn't change the answer, so it doesn't undo a check.
    if (contentKey(next) !== contentKey(map)) {
      setResult(null);
      setCompared(false);
      const changes =
        task === 'conclusion' && next.conclusion
          ? [`Your answer: ${nameIn(next, matchNodes(lesson, next).mapping)(next.conclusion)}.`]
          : describeChanges(map, next, { prev: nameFor, next: nameIn(next, matchNodes(lesson, next).mapping) }, vocab(part.kind).conclusion);
      if (changes.length) announce(changes.slice(0, 4).join(' '));
    }
    setProgress((p) => ({ ...p, maps: p.maps.map((m, i) => (i === p.stepIndex ? next : m)) }));
  };

  const freeReword = task === 'reword' && part.rewording === 'free';
  const passed = isQuizStep ? quizPassed(quizState) : isVennStep ? vennPassed(vennState) : isCountStep ? countPassed(countState) : isCxStep ? counterexamplePassed(cxState) : isWorldStep ? worldPassed(worldState) : isCasesStep ? casesPassed(casesState) : isTableStep ? tablePassed(tableState) : isTreeStep ? treePassed(treeState) : !!result && result.earned === result.possible && (!freeReword || compared);
  const canCheckActivity = isVennStep ? canCheckVenn(vennState) : isStmtCx ? canCheckStatementCx(step.statementCx!, cxState) : isCxStep ? canCheckCounterexample(step.counterexample!, cxState) : isCasesStep ? canCheckCases(step.cases!, casesState) : isTableStep ? canCheckTable(step.table!, tableState) : isWorldStep ? canCheckWorld(step.world!, worldState) : isCountStep ? canCheckCount(countState) : false;
  /** Steps unlock one at a time: a student moves on only after getting the current step fully right. */
  const unlocked = (index: number) => authorMode || index < progress.maps.length;
  const canAdvance = !isLast && (passed || unlocked(stepIndex + 1));

  // Generous grading: a way out of a stuck mapping step (a stronger hint, then the map for half credit).
  const [hintOpen, setHintOpen] = useState(false);
  const stepMisses = progress.misses[stepIndex] ?? 0;
  const revealed = !!progress.revealed?.[stepIndex];
  const canEscape = lesson.grading === 'generous' && ESCAPE_TASKS.has(task) && !freeReword && !passed && progress.scores[stepIndex] !== 1 && !showModel;
  const offerHint = canEscape && stepMisses >= ESCAPE.hintAfter;
  const offerReveal = canEscape && stepMisses >= ESCAPE.revealAfter;

  // Coached steps: the instruction to show, and what it points at.
  const coached = step.coach.length > 0 && (task === 'conclusion' || task === 'structure') && !showModel;
  const coachState = useMemo(() => (coached ? coachProgress(lesson, step, map, passed) : null), [coached, lesson, step, map, passed]);
  const coachStep = coachState && coachState.current < step.coach.length ? step.coach[coachState.current] : null;
  const coachPoint = coachStep ? coachTargets(lesson, coachStep.until, map, passed) : { claims: [], nodes: [], check: false };
  const coachHowText = coachStep ? coachHow(lesson, part, task, coachStep.until, map, passed, outlineMode ? 'outline' : 'canvas') : '';

  // After moving to another step, focus its instructions and say which step this is.
  const instructions = useRef<HTMLParagraphElement>(null);
  const firstRender = useRef(true);
  useEffect(() => {
    document.title = `${lesson.title}: step ${stepIndex + 1} of ${lesson.steps.length} | Argument Maps`;
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    instructions.current?.focus();
    announce(`${lesson.parts.length > 1 ? `Part ${partIndex + 1} of ${lesson.parts.length}${part.title ? `, ${part.title}` : ''}. ` : ''}Step ${stepIndex + 1} of ${lesson.steps.length}: ${step.title ?? ''}`);
  }, [stepIndex]);

  const goTo = (index: number) => {
    setResult(null);
    setCompared(false);
    setShowModel(false);
    setVerdicts([]);
    setVennCheckResult(null);
    setCountFeedback([]);
    setCxCheckResult(null);
    setWorldFeedback(null);
    setCasesFeedback(null);
    setTableFeedback(null);
    setTreeFeedback(null);
    setHintOpen(false);
    setProgress((p) => {
      const maps = [...p.maps];
      const scores = [...p.scores];
      const misses = [...p.misses];
      const quiz = [...p.quiz];
      const activity = [...(p.activity ?? [])];
      // A newly unlocked step starts from the student's own (correct) map. (Authors can jump
      // ahead; fill any steps skipped on the way so saved progress has no gaps.)
      // The first step of a part starts from an empty map: each part has its own passage and map.
      for (let i = 0; i <= index; i++) {
        if (!maps[i]) maps[i] = i === lesson.parts[partIndexOf(lesson, i)].start ? emptyMap() : structuredClone(maps[i - 1] ?? maps[p.stepIndex] ?? emptyMap());
      }
      while (scores.length <= index) scores.push(null);
      while (misses.length <= index) misses.push(0);
      while (quiz.length <= index) quiz.push(null);
      while (activity.length <= index) activity.push(null);
      return { ...p, stepIndex: index, maps, scores, misses, quiz, ...(activity.some(Boolean) ? { activity } : {}) };
    });
  };

  /** Conclusion steps: the student's answer is a map holding just the claim they picked. */
  const pickConclusion = (source: ClaimSource, text: string) => {
    const withNode = ops.addNode(emptyMap(), text, source);
    setMap({ ...withNode, conclusion: withNode.nodes[0].id });
  };

  // After a reload, or on coming back to it, a step the student already got right stays passed (if the map still is right).
  useEffect(() => {
    if (progress.scores[stepIndex] !== 1 || freeReword || noMap) return;
    const r = gradeStep(lesson, stepIndex, map);
    if (r.earned === r.possible) setResult(r);
    // Only on opening the step, not on every edit.
  }, [stepIndex]);

  // Feedback often lands off screen (a long quiz, a full side panel): after a check, bring it into view.
  const body = useRef<HTMLElement>(null);
  const [checks, setChecks] = useState(0);
  const showFeedback = () => setChecks((n) => n + 1);
  useEffect(() => {
    if (!checks) return;
    const target = body.current?.querySelector('.feedback, .quiz-main .match-row.is-wrong, .quiz-main .quiz-question.is-wrong') ?? body.current?.querySelector('.quiz-main .done');
    target?.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, [checks]);

  const recordScore = (fraction: number) => {
    setProgress((p) => {
      const scores = [...p.scores];
      const misses = [...p.misses];
      // A check that is not fully right counts against the step, until the step is first passed.
      if (fraction < 1 && scores[p.stepIndex] !== 1) misses[p.stepIndex] = (misses[p.stepIndex] ?? 0) + 1;
      scores[p.stepIndex] = Math.max(scores[p.stepIndex] ?? 0, fraction);
      const done = fraction === 1 && p.stepIndex === lesson.steps.length - 1;
      return { ...p, scores, misses, completed: p.completed || done };
    });
  };

  const check = () => {
    const r = gradeStep(lesson, stepIndex, map);
    setResult(r);
    showFeedback();
    const notes = r.items.filter((i) => i.status !== 'correct').length;
    announce(
      r.earned === r.possible && !freeReword
        ? `Correct. ${isLast ? 'Lesson complete.' : 'Step complete: you can go on to the next step.'}`
        : `${r.possible ? Math.round((r.earned / r.possible) * 100) : 0}%: ${r.earned} of ${r.possible} points. ${notes} ${notes === 1 ? 'note' : 'notes'} below.`,
    );
    // A free-rewording step counts once the student confirms the comparison.
    if (!(task === 'reword' && part.rewording === 'free')) recordScore(r.possible ? r.earned / r.possible : 0);
  };

  /** "Show me the map and move on": the model map becomes the student's, and the step passes at half credit. */
  const revealStep = () => {
    const pct = Math.round(ESCAPE.revealCredit * 100);
    if (!confirm(`Show the map for this step and move on?\n\nThis step will then be worth ${pct}% of its credit. This can't be undone.`)) return;
    const model = revealMap(lesson, stepIndex);
    setMap(model);
    setResult(gradeStep(lesson, stepIndex, model));
    showFeedback();
    setHintOpen(false);
    setProgress((p) => {
      const scores = [...p.scores];
      scores[p.stepIndex] = 1;
      const revealedSteps = [...(p.revealed ?? [])];
      while (revealedSteps.length < scores.length) revealedSteps.push(false);
      revealedSteps[p.stepIndex] = true;
      return { ...p, scores, revealed: revealedSteps, completed: p.completed || p.stepIndex === lesson.steps.length - 1 };
    });
    announce(`The map for this step is shown. ${isLast ? 'Lesson complete.' : 'You can go on to the next step.'}`);
  };

  const pickAnswer = (question: number, option: number) => {
    const q = step.questions[question];
    if (quizState.right[question]) return;
    const next = structuredClone(quizState);
    next.picks[question] = pickOption(q, quizState.picks[question], option);
    setVerdicts((v) => v.map((x, i) => (i === question ? null : x)));
    setProgress((p) => ({ ...p, quiz: p.quiz.map((s, i) => (i === p.stepIndex ? next : s)) }));
  };

  const matchAnswer = (question: number, option: number) => {
    const { state: next, changed } = pickMatch(step.questions, quizState, question, option);
    if (!changed.length) return;
    setVerdicts((v) => v.map((x, i) => (changed.includes(i) ? null : x)));
    setProgress((p) => ({ ...p, quiz: p.quiz.map((s, i) => (i === p.stepIndex ? next : s)) }));
  };

  const checkAnswers = () => {
    const { state, verdicts: checked } = checkQuiz(step.questions, quizState);
    const fraction = quizFraction(state);
    setVerdicts(checked);
    showFeedback();
    setProgress((p) => {
      const scores = [...p.scores];
      scores[p.stepIndex] = fraction;
      const done = quizPassed(state) && p.stepIndex === lesson.steps.length - 1;
      return { ...p, scores, quiz: p.quiz.map((s, i) => (i === p.stepIndex ? state : s)), completed: p.completed || done };
    });
    const wrong = checked.filter((v) => v && !v.right).length;
    announce(
      wrong === 0
        ? `All correct. ${isLast ? 'Lesson complete.' : 'Step complete: you can go on to the next step.'}`
        : `${state.right.filter(Boolean).length} of ${state.right.length} right. ${wrong} ${wrong === 1 ? 'answer needs' : 'answers need'} another look.`,
    );
  };

  const setActivity = (next: ActivityState) => setProgress((p) => {
    const activity = [...(p.activity ?? [])];
    while (activity.length <= p.stepIndex) activity.push(null);
    activity[p.stepIndex] = next;
    return { ...p, activity };
  });

  const changeVenn = (next: VennState) => {
    setVennCheckResult(null);
    setActivity(next);
  };

  const checkVennStep = () => {
    const d = step.venn!;
    const out = checkVenn(d, vennState);
    const fraction = vennFraction(d, out.state);
    setVennCheckResult(out);
    showFeedback();
    setProgress((p) => {
      const scores = [...p.scores];
      scores[p.stepIndex] = fraction;
      const activity = [...(p.activity ?? [])];
      while (activity.length <= p.stepIndex) activity.push(null);
      activity[p.stepIndex] = out.state;
      return { ...p, scores, activity, completed: p.completed || (vennPassed(out.state) && p.stepIndex === lesson.steps.length - 1) };
    });
    announce(
      vennPassed(out.state)
        ? `Correct. ${isLast ? 'Lesson complete.' : 'Step complete: you can go on to the next step.'}`
        : wrongAnnouncement(out.diagram?.message ?? out.verdict?.message),
    );
  };

  const pickCount = (part: number, value: number | null) => {
    if (countState.right[part]) return;
    setCountFeedback((f) => f.map((x, i) => (i === part ? null : x)));
    setActivity({ ...countState, picks: countState.picks.map((p, i) => (i === part ? value : p)) });
  };

  const checkCountStep = () => {
    const d = step.count!;
    const out = checkCount(d, countState);
    setCountFeedback(out.feedback);
    showFeedback();
    setProgress((p) => {
      const scores = [...p.scores];
      scores[p.stepIndex] = countFraction(out.state);
      const activity = [...(p.activity ?? [])];
      while (activity.length <= p.stepIndex) activity.push(null);
      activity[p.stepIndex] = out.state;
      return { ...p, scores, activity, completed: p.completed || (countPassed(out.state) && p.stepIndex === lesson.steps.length - 1) };
    });
    const wrong = out.feedback.filter((f) => f && !f.right).length;
    announce(wrong === 0 ? `All correct. ${isLast ? 'Lesson complete.' : 'Step complete: you can go on to the next step.'}` : `${wrong} ${wrong === 1 ? 'answer needs' : 'answers need'} another look. ${out.feedback.flatMap((f) => (f && !f.right ? f.messages.map(plainWrong) : [])).join(' ')}`);
  };

  const changeCx = (next: CounterexampleState) => {
    setCxCheckResult(null);
    setActivity(next);
  };

  const checkCxStep = (declare = false) => {
    const stmt = step.statementCx;
    const out = stmt ? checkStatementCx(stmt, cxState, declare) : checkCounterexample(step.counterexample!, cxState, declare);
    const fraction = stmt ? counterexampleFractionStatement(stmt, out.state) : counterexampleFraction(step.counterexample!, out.state);
    setCxCheckResult(out);
    showFeedback();
    setProgress((p) => {
      const scores = [...p.scores];
      scores[p.stepIndex] = fraction;
      const activity = [...(p.activity ?? [])];
      while (activity.length <= p.stepIndex) activity.push(null);
      activity[p.stepIndex] = out.state;
      return { ...p, scores, activity, completed: p.completed || (counterexamplePassed(out.state) && p.stepIndex === lesson.steps.length - 1) };
    });
    announce(counterexamplePassed(out.state) ? `Correct. ${isLast ? 'Lesson complete.' : 'Step complete: you can go on to the next step.'}` : wrongAnnouncement(out.form?.message ?? out.terms?.message ?? out.show?.message));
  };

  const changeCases = (next: CasesState) => {
    setCasesFeedback(null);
    setActivity(next);
  };

  const checkCasesStep = () => {
    const d = step.cases!;
    const out = checkCases(d, casesState);
    const fraction = casesFraction(d, out.state);
    setCasesFeedback(out.feedback ?? null);
    showFeedback();
    setProgress((p) => {
      const scores = [...p.scores];
      scores[p.stepIndex] = fraction;
      const activity = [...(p.activity ?? [])];
      while (activity.length <= p.stepIndex) activity.push(null);
      activity[p.stepIndex] = out.state;
      return { ...p, scores, activity, completed: p.completed || (casesPassed(out.state) && p.stepIndex === lesson.steps.length - 1) };
    });
    const stage = casesPassed(out.state) ? 'done' : out.state.right.filter(Boolean).length > casesState.right.filter(Boolean).length ? 'step' : 'wrong';
    announce(stage === 'done' ? `Correct. ${isLast ? 'Lesson complete.' : 'Step complete: you can go on to the next step.'}` : stage === 'step' ? 'Right. On to the next question.' : wrongAnnouncement(out.feedback?.message));
  };

  const changeTable = (next: TableState) => {
    setTableFeedback(null);
    setActivity(next);
  };

  const checkTableStep = () => {
    const d = step.table!;
    const out = checkTable(d, tableState, ESCAPE.hintAfter);
    const fraction = tableFraction(out.state);
    setTableFeedback(out.feedback ?? null);
    showFeedback();
    setProgress((p) => {
      const scores = [...p.scores];
      scores[p.stepIndex] = fraction;
      const activity = [...(p.activity ?? [])];
      while (activity.length <= p.stepIndex) activity.push(null);
      activity[p.stepIndex] = out.state;
      return { ...p, scores, activity, completed: p.completed || (tablePassed(out.state) && p.stepIndex === lesson.steps.length - 1) };
    });
    const gained = out.state.right.filter(Boolean).length > tableState.right.filter(Boolean).length;
    announce(tablePassed(out.state) ? `Correct. ${isLast ? 'Lesson complete.' : 'Step complete: you can go on to the next step.'}` : gained ? 'Right. On to the next column.' : wrongAnnouncement(out.feedback?.message));
  };

  /** One tap in a tree step: judged at once (there is no Check button), saved, and spoken. */
  const actTreeStep = (action: TreeAction) => {
    const d = step.tree!;
    if (treePassed(treeState)) return;
    const out = actTree(d, treeState, action);
    setTreeFeedback(out.feedback.message ? out.feedback : null);
    setProgress((p) => {
      const scores = [...p.scores];
      scores[p.stepIndex] = treeFraction(d, out.state);
      const activity = [...(p.activity ?? [])];
      while (activity.length <= p.stepIndex) activity.push(null);
      activity[p.stepIndex] = out.state;
      return { ...p, scores, activity, completed: p.completed || (treePassed(out.state) && p.stepIndex === lesson.steps.length - 1) };
    });
    if (treePassed(out.state)) announce(`${out.feedback.message} ${isLast ? 'Lesson complete.' : 'Step complete: you can go on to the next step.'}`);
    else if (out.feedback.message) announce(out.feedback.kind === 'wrong' ? wrongAnnouncement(out.feedback.message) : out.feedback.message);
  };

  const pickWorld = (pick: number) => {
    if (worldState.right[worldState.right.length - 1]) return;
    setWorldFeedback(null);
    setActivity({ ...worldState, pick });
  };

  const checkWorldStep = () => {
    const d = step.world!;
    const out = checkWorld(d, worldState);
    const fraction = worldFraction(d, out.state);
    setWorldFeedback(out.row ?? out.cells ?? null);
    showFeedback();
    setProgress((p) => {
      const scores = [...p.scores];
      scores[p.stepIndex] = fraction;
      const activity = [...(p.activity ?? [])];
      while (activity.length <= p.stepIndex) activity.push(null);
      activity[p.stepIndex] = out.state;
      return { ...p, scores, activity, completed: p.completed || (worldPassed(out.state) && p.stepIndex === lesson.steps.length - 1) };
    });
    announce(worldPassed(out.state) ? `Correct. ${isLast ? 'Lesson complete.' : 'Step complete: you can go on to the next step.'}` : wrongAnnouncement(out.row?.message ?? out.cells?.message));
  };

  const importMap = async (file: File) => {
    if (task !== 'structure') {
      setMessage('Maps can only be loaded on a mapping step: on this step, the structure of your map is fixed.');
      announce('Maps can only be loaded on a mapping step.');
      return;
    }
    try {
      setMap(await readMapFile(file, lesson.id));
      setMessage('Map loaded.');
      announce('Map loaded.');
    } catch (e) {
      setMessage((e as Error).message);
      announce((e as Error).message);
    }
  };

  const copyAnswerYaml = async () => {
    const claim = (id: string) => mapping[id] ?? `?${id}`;
    const answer = {
      conclusion: map.conclusion ? claim(map.conclusion) : '?',
      relations: map.relations.map((r) => ({ type: r.type, from: r.from.map(claim), to: claim(r.to) })),
    };
    const yaml = toYaml({ answer }, { flowCollectionPadding: true });
    await navigator.clipboard.writeText(yaml);
    setMessage('Answer YAML copied to the clipboard.');
  };

  const reset = () => {
    const keeps = !!store.keepsCredit;
    if (!confirm(keeps ? 'Erase your maps and start this lesson again? Your score so far is kept, and so are your wrong tries.' : 'Erase all your work on this lesson?')) return;
    setResult(null);
    setShowModel(false);
    setVerdicts([]);
    setVennCheckResult(null);
    setCountFeedback([]);
    setCxCheckResult(null);
    setWorldFeedback(null);
    setCasesFeedback(null);
    setTableFeedback(null);
    setTreeFeedback(null);
    // Where the score is reported to a course, a reset must not let a student retry for full credit:
    // the wrong-try counts stay (and the best score already reported is never lowered).
    if (keeps) setProgress(resetKeepingCredit);
    else {
      store.clear(lesson.id);
      setProgress(fresh());
    }
  };

  // A long lesson's step list would fill a third of the screen: it shows one line (where you are,
  // Back and Next) and keeps the full list behind "All steps".
  const longLesson = lesson.steps.length > 8;

  /** One button in the step navigation. */
  const stepButton = (i: number) => {
    const s = lesson.steps[i];
    return (
      <button
        key={i}
        aria-current={i === stepIndex ? 'step' : undefined}
        disabled={!unlocked(i) && !(i === stepIndex + 1 && canAdvance)}
        title={unlocked(i) || (i === stepIndex + 1 && canAdvance) ? undefined : 'Get the previous step right to unlock this one'}
        onClick={() => goTo(i)}
      >
        {i + 1}. {s.title ?? `Step ${i + 1}`}
        {progress.scores[i] === 1 ? (
          <span className="step-score">
            <span aria-hidden="true">✓</span>
            <span className="visually-hidden"> (correct)</span>
          </span>
        ) : (
          progress.scores[i] != null && (
            <span className="step-score partial">
              <span className="visually-hidden"> (score </span>
              {Math.round(progress.scores[i]! * 100)}%<span className="visually-hidden">)</span>
            </span>
          )
        )}
      </button>
    );
  };

  return (
    <div className={`player${coachState ? ' has-coach' : ''}`}>
      <div className="visually-hidden" role="status" aria-live="polite">
        {spoken}
      </div>
      <header className="player-header">
        {onExit && (
          <button className="link-button" onClick={onExit}>
            {exitLabel}
          </button>
        )}
        <h1 tabIndex={-1} id="lesson-title">
          {lesson.title}
        </h1>
        {progress.scores.some((s) => s != null) && <span className="lesson-score">Score {score}%</span>}
        {!noMap && (
        <button
          className="outline-toggle"
          aria-pressed={outlineMode}
          title="Work in a list of claims and links instead of the drag-and-drop map (for keyboards and screen readers)"
          onClick={() => {
            const next = !outlineMode;
            setOutlineMode(next);
            try {
              localStorage.setItem(OUTLINE_MODE_KEY, next ? '1' : '');
            } catch {
              // Not remembered (storage blocked), but it still works for now.
            }
          }}
        >
          Outline mode
        </button>
        )}
        {lesson.steps.length > 1 && !longLesson && (
          <nav className="steps" aria-label="Steps">
            {lesson.parts.length === 1
              ? lesson.steps.map((_, i) => stepButton(i))
              : lesson.parts.map((p, pi) => (
                  <div key={pi} className={`steps-part${pi === partIndex ? ' is-current' : ''}`} role="group" aria-label={`Part ${pi + 1} of ${lesson.parts.length}${p.title ? `: ${p.title}` : ''}`}>
                    <span className="steps-part-title" aria-hidden="true">
                      {pi + 1}. {p.title ?? `Part ${pi + 1}`}
                    </span>
                    <div className="steps-part-buttons">{lesson.steps.slice(p.start, p.end).map((_, k) => stepButton(p.start + k))}</div>
                  </div>
                ))}
          </nav>
        )}
        {longLesson && (
          <div className="steps-compact">
            <button className="steps-arrow" disabled={stepIndex === 0} onClick={() => goTo(stepIndex - 1)}>
              <span aria-hidden="true">‹</span> Back
            </button>
            <p className="steps-where">
              <strong>
                Step {stepIndex + 1} of {lesson.steps.length}
              </strong>
              {step.title && <span className="steps-where-title"> · {step.title}</span>}
            </p>
            <button
              className="steps-arrow"
              disabled={stepIndex === lesson.steps.length - 1 || !(unlocked(stepIndex + 1) || canAdvance)}
              title={stepIndex < lesson.steps.length - 1 && !(unlocked(stepIndex + 1) || canAdvance) ? 'Get this step right to unlock the next one' : undefined}
              onClick={() => goTo(stepIndex + 1)}
            >
              Next <span aria-hidden="true">›</span>
            </button>
            <button className="steps-toggle" aria-expanded={stepsOpen} aria-controls="all-steps" onClick={() => setStepsOpen(!stepsOpen)}>
              All steps <span aria-hidden="true">{stepsOpen ? '▴' : '▾'}</span>
            </button>
            <div className="steps-track" aria-hidden="true">
              {lesson.steps.map((_, i) => (
                <span key={i} className={i === stepIndex ? 'is-current' : progress.scores[i] != null ? 'is-done' : ''} />
              ))}
            </div>
            {stepsOpen && (
              <div id="all-steps" className="steps-panel" onClick={(e) => (e.target as HTMLElement).closest('button') && setStepsOpen(false)}>
                <nav className="steps" aria-label="Steps">
            {lesson.parts.length === 1
              ? lesson.steps.map((_, i) => stepButton(i))
              : lesson.parts.map((p, pi) => (
                  <div key={pi} className={`steps-part${pi === partIndex ? ' is-current' : ''}`} role="group" aria-label={`Part ${pi + 1} of ${lesson.parts.length}${p.title ? `: ${p.title}` : ''}`}>
                    <span className="steps-part-title" aria-hidden="true">
                      {pi + 1}. {p.title ?? `Part ${pi + 1}`}
                    </span>
                    <div className="steps-part-buttons">{lesson.steps.slice(p.start, p.end).map((_, k) => stepButton(p.start + k))}</div>
                  </div>
                ))}
          </nav>
              </div>
            )}
          </div>
        )}
      </header>

      <main className="player-body" ref={body}>
        <section className="side" aria-label="Lesson">
          {lesson.parts.length > 1 && (
            <p className="part-context">
              <span className="part-tag">
                Part {partIndex + 1} of {lesson.parts.length}
              </span>
              {part.title && <strong> {part.title}</strong>}
              {step.title && <span className="step-name"> · {step.title}</span>}
            </p>
          )}
          <div className={`instructions-row${step.image?.size === 'small' ? ' with-image' : ''}`}>
            <p className="instructions" ref={instructions} tabIndex={-1}>
              {step.instructions}
            </p>
            {step.image?.size === 'small' && <LessonPicture image={step.image} />}
          </div>
          {step.image?.size === 'large' && <LessonPicture image={step.image} />}
          {coachState && <Coach key={stepIndex} coach={step.coach} met={coachState.met} current={coachState.current} how={coachHowText} />}
          {(!noMap || lesson.steps.slice(part.start, stepIndex + 1).some((s) => s.passage)) && (
            <Passage
              lesson={lesson}
              part={part}
              stepIndex={stepIndex}
              usedSpans={map.nodes.flatMap((n) => (isBank(n.source) ? [] : [n.source]))}
              readOnly={showModel || noMap || task === 'reword' || task === 'evaluate'}
              addLabel={task === 'conclusion' ? `This is the ${vocab(part.kind).conclusion}` : undefined}
              onAddClaim={(span: Span, text: string) => (task === 'conclusion' ? pickConclusion(span, text) : setMap(ops.addNode(map, text, span)))}
              pointAt={coachPoint.claims}
            />
          )}
          {task === 'structure' && (
            <ClaimBank
              lesson={lesson}
              stepIndex={stepIndex}
              used={map.nodes.flatMap((n) => (isBank(n.source) ? [n.source.bank] : []))}
              readOnly={showModel}
              onAdd={(claim) => setMap(ops.addNode(map, claim.passageText, claim.source))}
              pointAt={coachPoint.claims}
            />
          )}

          {!noMap && (
          <div className="actions">
            <button className={`primary${coachPoint.check ? ' coach-target' : ''}`} onClick={check} disabled={task === 'conclusion' ? !map.conclusion : !map.nodes.length}>
              {task === 'conclusion' ? 'Check' : task === 'reword' ? 'Check wording' : task === 'evaluate' ? 'Check evaluations' : 'Check my map'}
            </button>
            {authorMode && (
              <button onClick={() => setShowModel((v) => !v)} aria-pressed={showModel}>
                {showModel ? 'Back to my map' : 'Show model answer (author)'}
              </button>
            )}
            {!isLast && (
              <button className={passed ? 'primary' : ''} onClick={(e) => e.detail <= 1 && goTo(stepIndex + 1)} disabled={!canAdvance} title={canAdvance ? undefined : 'Get this step fully right to continue'}>
                Next step →
              </button>
            )}
          </div>
          )}

          {result && !showModel && (
            <Feedback
              lesson={lesson}
              part={part}
              map={map}
              result={result}
              rewordStep={task === 'reword'}
              conclusionStep={task === 'conclusion'}
              evaluateStep={task === 'evaluate'}
              compared={compared}
              onCompared={() => {
                setCompared(true);
                recordScore(1);
              }}
            />
          )}
          {offerHint && (
            <section className="escape" aria-label="Stuck?">
              <p className="escape-lead">
                Stuck? You have checked this step {stepMisses} times.
              </p>
              <button aria-expanded={hintOpen} onClick={() => setHintOpen(!hintOpen)}>
                {hintOpen ? 'Hide the stronger hint' : 'Show a stronger hint'}
              </button>
              {hintOpen && (
                <p className="escape-hint" role="status">
                  <strong>Stronger hint: </strong>
                  {strongHint(lesson, stepIndex, result)}
                </p>
              )}
              {offerReveal ? (
                <button className="escape-reveal" onClick={revealStep}>
                  Show me the map and move on <span className="escape-cost">(worth half credit for this step)</span>
                </button>
              ) : (
                <p className="hint">
                  After {ESCAPE.revealAfter} checks you can also have the map shown and move on, for half credit on this step.
                </p>
              )}
            </section>
          )}
          {!noMap && passed && step.explain && <p className="quiz-explain venn-explain">{step.explain}</p>}
          {!noMap && revealed && <p className="hint revealed-note">The map for this step was shown, so it counts for half credit.</p>}
          {!noMap && passed && !isLast && <p className="done">Step complete. Continue to the next step when you're ready.</p>}
          {!noMap && passed && isLast && <p className="done">Lesson complete. Nice work!</p>}

          {task !== 'conclusion' && !noMap && !outlineMode && (
            <details className="outline-wrap">
              <summary>
                <h2>Outline view</h2> (edit with the keyboard)
              </summary>
              <Outline
                kind={part.kind}
                map={map}
                onChange={setMap}
                nameFor={nameFor}
                labelFor={(id) => numberFor(map, id)}
                tagFor={(id) => (nodeById(map, id) && isBank(nodeById(map, id)!.source) ? 'unstated' : undefined)}
                editFor={(id) => editFor(map, id)}
                locked={task === 'reword' || task === 'evaluate'}
                evaluateFor={(id) => (evaluated.has(id) ? step.ask : null)}
              />
            </details>
          )}

          <GradingNote grading={lesson.grading} open={stepIndex === 0 && progress.scores.every((s) => s == null)} />
          <details className="more">
            <summary>Save, load, and reset</summary>
            <div className="actions">
              {!noMap && <button onClick={() => downloadMapJson(lesson.id, stepIndex, map)}>Download map file</button>}
              {!noMap && <button onClick={() => fileInput.current?.click()}>Load map file…</button>}
              <input
                ref={fileInput}
                type="file"
                accept=".json,application/json"
                hidden
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void importMap(f);
                  e.target.value = '';
                }}
              />
              {authorMode && !noMap && <button onClick={copyAnswerYaml}>Copy answer YAML</button>}
              <button className="danger" onClick={reset}>
                Reset lesson
              </button>
            </div>
            <p className="hint">{store.report ? 'Your work is saved automatically to your course.' : 'Your work is saved automatically in this browser.'}</p>
          </details>
          {message && <p className="message">{message}</p>}
        </section>

        {isVennStep || isCountStep || isCxStep || isWorldStep || isCasesStep || isTableStep || isTreeStep ? (
          <section key={`activity-${stepIndex}`} className="canvas quiz-main" aria-label={isVennStep ? 'Venn diagram' : isCountStep ? 'Count picture' : isCxStep ? 'Counterexample' : isCasesStep ? 'Table of cases' : isTableStep ? 'Truth table' : isTreeStep ? 'Truth tree' : 'Cases'}>
            {showModel && <div className="model-banner">Model answer (read-only)</div>}
            {isVennStep ? (
              <VennStep key={stepIndex} stepIndex={stepIndex} data={step.venn!} state={vennState} check={vennCheckResult} showModel={showModel} onChange={changeVenn} />
            ) : isStmtCx ? (
              <StatementCounterexampleStep stepIndex={stepIndex} data={step.statementCx!} state={cxState} check={cxCheckResult as StatementCxCheck | null} showModel={showModel} onChange={changeCx} onDeclare={() => checkCxStep(true)} />
            ) : isTableStep ? (
              <TableStep data={step.table!} state={tableState} feedback={tableFeedback} showModel={showModel} onChange={changeTable} />
            ) : isTreeStep ? (
              <TreeStep key={stepIndex} stepIndex={stepIndex} data={step.tree!} state={treeState} feedback={treeFeedback} showModel={showModel} onAct={actTreeStep} />
            ) : isCasesStep ? (
              <CasesStep stepIndex={stepIndex} data={step.cases!} state={casesState} feedback={casesFeedback} showModel={showModel} onChange={changeCases} />
            ) : isCxStep ? (
              <CounterexampleStep stepIndex={stepIndex} data={step.counterexample!} state={cxState} check={cxCheckResult as CounterexampleCheck | null} showModel={showModel} onChange={changeCx} onDeclare={() => checkCxStep(true)} />
            ) : isWorldStep ? (
              <WorldStep stepIndex={stepIndex} data={step.world!} state={worldState} feedback={worldFeedback} showModel={showModel} onPick={pickWorld} />
            ) : (
              <CountStep stepIndex={stepIndex} data={step.count!} state={countState} feedback={countFeedback} showModel={showModel} onPick={pickCount} />
            )}
            {passed && step.explain && <p className="quiz-explain venn-explain">{step.explain}</p>}
            <div className="actions">
              <button
                className="primary"
                onClick={isVennStep ? checkVennStep : isCxStep ? () => checkCxStep() : isWorldStep ? checkWorldStep : isCasesStep ? checkCasesStep : isTableStep ? checkTableStep : checkCountStep}
                disabled={showModel || passed || !canCheckActivity}
                hidden={isTreeStep}
              >
                {isVennStep || isCxStep || isWorldStep || isCasesStep || isTableStep ? 'Check' : 'Check answers'}
              </button>
              {authorMode && (
                <button onClick={() => setShowModel((v) => !v)} aria-pressed={showModel}>
                  {showModel ? 'Back to my answers' : 'Show model answer (author)'}
                </button>
              )}
              {!isLast && (
                <button className={passed ? 'primary' : ''} onClick={(e) => e.detail <= 1 && goTo(stepIndex + 1)} disabled={!canAdvance} title={canAdvance ? undefined : 'Get this step right to continue'}>
                  Next step →
                </button>
              )}
            </div>
            {!passed && !canCheckActivity && !isTreeStep && <p className="hint">{isTableStep ? tableHint(tableState) : isVennStep ? 'Answer the valid or invalid question to check.' : isCxStep ? `Make a choice to check${step.counterexample && differentNote(step.counterexample) ? ` (${differentNote(step.counterexample, 'term')})` : ''}.` : isCasesStep ? casesHint(step.cases!, casesState) : isWorldStep ? 'Choose an answer to check.' : 'Answer every question to check.'}</p>}
            {passed && !isLast && <p className="done">Step complete. Continue to the next step when you're ready.</p>}
            {passed && isLast && <p className="done">Lesson complete. Nice work!</p>}
          </section>
        ) : isQuizStep ? (
          <section key={`quiz-${stepIndex}`} className="canvas quiz-main" aria-label="Questions">
            {showModel && <div className="model-banner">Model answer (read-only)</div>}
            <Quiz stepIndex={stepIndex} questions={step.questions} state={quizState} verdicts={verdicts} showModel={showModel} onPick={pickAnswer} onMatch={matchAnswer} />
            <div className="actions">
              <button className="primary" onClick={checkAnswers} disabled={showModel || passed || !canCheckQuiz(step.questions, quizState)}>
                Check answers
              </button>
              {authorMode && (
                <button onClick={() => setShowModel((v) => !v)} aria-pressed={showModel}>
                  {showModel ? 'Back to my answers' : 'Show model answer (author)'}
                </button>
              )}
              {!isLast && (
                <button className={passed ? 'primary' : ''} onClick={(e) => e.detail <= 1 && goTo(stepIndex + 1)} disabled={!canAdvance} title={canAdvance ? undefined : 'Get every question right to continue'}>
                  Next step →
                </button>
              )}
            </div>
            {verdicts.some((v) => v && !v.right) && (
              <p className="quiz-tally">
                {quizState.right.filter(Boolean).length} of {quizState.right.length} right. Change the {quizState.right.filter((r) => !r).length === 1 ? 'answer' : 'answers'} marked <span aria-hidden="true">✗</span><span className="visually-hidden">wrong</span> and check again.
              </p>
            )}
            {!passed && !canCheckQuiz(step.questions, quizState) && <p className="hint">Answer every question to check.</p>}
            {passed && !isLast && <p className="done">Step complete. Continue to the next step when you're ready.</p>}
            {passed && isLast && <p className="done">Lesson complete. Nice work!</p>}
          </section>
        ) : (
        <section className="canvas" aria-label={outlineMode ? 'Your map (outline)' : 'Your map (drag and drop)'}>
          {showModel && <div className="model-banner">Model answer (read-only)</div>}
          {task === 'conclusion' && !showModel ? (
            <ConclusionPick
              kind={part.kind}
              text={map.nodes.find((n) => n.id === map.conclusion)?.text}
              label={map.conclusion ? numberFor(map, map.conclusion) : undefined}
            />
          ) : outlineMode && !showModel ? (
            <div className="outline-main">
              <h2>Your map</h2>
              <Outline
                kind={part.kind}
                map={map}
                onChange={setMap}
                nameFor={nameFor}
                labelFor={(id) => numberFor(map, id)}
                tagFor={(id) => (nodeById(map, id) && isBank(nodeById(map, id)!.source) ? 'unstated' : undefined)}
                editFor={(id) => editFor(map, id)}
                locked={task === 'reword' || task === 'evaluate'}
                evaluateFor={(id) => (evaluated.has(id) ? step.ask : null)}
                pointAt={coachPoint.nodes}
              />
            </div>
          ) : (
          <MapEditor
            kind={part.kind}
            key={showModel ? `model-${stepIndex}` : `mine-${stepIndex}`}
            map={showModel ? modelMap : map}
            onChange={setMap}
            readOnly={showModel}
            locked={task === 'reword' || task === 'evaluate'}
            evaluateFor={(id) => (!showModel && evaluated.has(id) ? step.ask : null)}
            labelFor={(id) => numberFor(showModel ? modelMap : map, id)}
            originalTextFor={(id) => {
              const n = nodeById(showModel ? modelMap : map, id);
              return n ? originalTextOf(n.source) : '';
            }}
            editFor={(id) => editFor(showModel ? modelMap : map, id)}
            tagFor={(id) => {
              const n = nodeById(showModel ? modelMap : map, id);
              return n && isBank(n.source) ? 'unstated' : undefined;
            }}
            exportName={`${lesson.id}-step${stepIndex + 1}${showModel ? '-model' : ''}`}
            pointAt={showModel ? undefined : coachPoint.nodes}
          />
          )}
        </section>
        )}
      </main>
    </div>
  );
}
