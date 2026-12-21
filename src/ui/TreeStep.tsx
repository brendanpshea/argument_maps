import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { feedbackText } from '../grading/activity';
import { formatFormula, f as formula } from '../logic/formula';
import { counterexample, lineOf, paths, ruleOf } from '../logic/tree';
import { BASIC_RULES, ALL_RULES, cxWords, finishedView, pathState, resultOptions, tinyWords, verdictLine, viewTree, whyChosen, type TreeAction, type TreeFeedback, type TreeView } from '../logic/treeStep';
import type { TreeState, TreeStepData } from '../model/types';
import { FIT_LEVELS, chooseLevel, scrollTarget } from '../logic/treeFit';
import { FormulaText, LetterKeyList, TinyTree, Tf, TfText } from './LogicBits';

interface Props {
  stepIndex: number;
  data: TreeStepData;
  state: TreeState;
  /** What the last action said (null where there is nothing to say). */
  feedback: TreeFeedback | null;
  showModel?: boolean;
  onAct: (a: TreeAction) => void;
}

// ---------------------------------------------------------------------------------------------
// The rule card

const CARD: { rule: 'NOT_NOT' | 'AND' | 'OR' | 'IF' | 'NOT_AND' | 'NOT_OR' | 'NOT_IF'; line: string; why: string }[] = [
  { rule: 'NOT_NOT', line: 'NOT NOT P', why: 'Two NOTs cancel.' },
  { rule: 'AND', line: 'P AND Q', why: 'AND is true in one row: both T.' },
  { rule: 'NOT_OR', line: 'NOT (P OR Q)', why: 'OR is false in one row: both F.' },
  { rule: 'NOT_IF', line: 'NOT (IF P THEN Q)', why: 'IF…THEN is false in one row: P is T and Q is F.' },
  { rule: 'OR', line: 'P OR Q', why: 'OR is true if either part is T: two ways.' },
  { rule: 'IF', line: 'IF P THEN Q', why: 'IF…THEN is false only when P is T and Q is F, so it is true when NOT P, or when Q.' },
  { rule: 'NOT_AND', line: 'NOT (P AND Q)', why: 'AND is true only when both are T, so NOT (P AND Q) is true when NOT P, or when NOT Q.' },
];

/** The seven rules in two columns: lines that stack (one way) and lines that branch (more than one way). The lesson's `rules: basic` shows only the four of lecture 5A. */
export function RuleCard({ rules }: { rules: 'basic' | 'all' }) {
  const shown = CARD.filter((c) => (rules === 'basic' ? BASIC_RULES : ALL_RULES).includes(c.rule));
  const col = (shape: 'stack' | 'branch') => (
    <section className="rc-col" aria-label={shape === 'stack' ? 'Rules that stack' : 'Rules that branch'}>
      <h4>{shape === 'stack' ? 'Stack: one way, so one line under the other' : 'Branch: more than one way, so the path splits'}</h4>
      <ul>
        {shown
          .filter((c) => ruleOf(formula(c.line))!.shape === shape)
          .map((c) => {
            const r = ruleOf(formula(c.line))!;
            return (
              <li key={c.rule} className="rc-rule">
                <span className="rc-head">
                  <FormulaText f={formula(c.line)} /> <span aria-hidden="true">→</span> <span className="visually-hidden">becomes</span>
                </span>
                <TinyTree shape={r.shape} lines={r.results} />
                <span className="visually-hidden">{tinyWords(r.shape, r.results)}.</span>
                <span className="rc-why"><TfText text={c.why} /></span>
              </li>
            );
          })}
      </ul>
    </section>
  );
  return (
    <div className="rule-card" role="group" aria-label="Rule card">
      <div className="rc-cols">
        {col('stack')}
        {col('branch')}
      </div>
      <p className="rc-notes">
        <b>Close a path</b> when it holds a statement and the same statement with NOT in front. <b>Stack before you branch.</b>
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------
// Keeping the active part of a wide tree in view

function reveal(scroller: HTMLElement, tree: HTMLElement, els: Element[]) {
  const trunk = tree.querySelector('.tr-line[data-line="1"]');
  const aim = els.length ? els : trunk ? [trunk] : [];
  if (!aim.length) return;
  const base = tree.getBoundingClientRect().left;
  const span = (list: Element[]) => {
    const rs = list.map((e) => e.getBoundingClientRect());
    return { left: Math.min(...rs.map((r) => r.left)) - base, right: Math.max(...rs.map((r) => r.right)) - base };
  };
  const pad = parseFloat(getComputedStyle(scroller).paddingLeft);
  const x = scrollTarget(scroller.clientWidth, tree.offsetWidth + 2 * pad, { left: span(aim).left + pad, right: span(aim).right + pad }, span(trunk ? [trunk] : aim));
  scroller.scrollLeft = x;
}

// ---------------------------------------------------------------------------------------------
// The argument, written out in full above the tree

function ArgumentText({ data }: { data: TreeStepData }) {
  const n = data.start.length;
  const rows = data.start.map((f, i) => ({ f, words: data.words[i], last: data.argument && i === n - 1 }));
  const premises = data.argument ? rows.slice(0, -1) : rows;
  const concl = data.argument ? data.start[n - 1] : null;
  const cw = data.conclusionWords;
  const plainWords = (w?: string) => (w && w !== 'NOT the conclusion' ? w : '');
  return (
    <div className="tr-argument" role="group" aria-label={data.argument ? 'The argument' : 'The statements'}>
      <ol className="tr-arg-list">
        {premises.map((r, i) => (
          <li key={i}>
            <FormulaText f={r.f} />
            {plainWords(r.words) && <span className="tr-arg-words"> “{plainWords(r.words)}”</span>}
          </li>
        ))}
      </ol>
      {concl && (
        <p className="tr-arg-so">
          <b>So:</b> <FormulaText f={concl.kind === 'not' ? concl.a : concl} />
          {plainWords(cw) && <span className="tr-arg-words"> “{plainWords(cw).replace(/^so[,:]?\s+/i, '')}”</span>}
        </p>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------------------------
// The step

export function TreeStep({ stepIndex, data, state, feedback, showModel, onAct }: Props) {
  const model = !!showModel;
  const view: TreeView = model ? finishedView(data) : viewTree(data, state);
  const tree = view.tree;
  const own = data.mode === 'own';
  const phase = view.phase;
  const [closing, setClosing] = useState<number | null>(null);
  const [picks, setPicks] = useState<number[]>([]);
  const [tried, setTried] = useState<number[]>([]);
  const [cardOpen, setCardOpen] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const treeEl = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState({ level: 0, overflow: false });
  const [more, setMore] = useState({ left: false, right: false });
  const panel = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const askFor = view.target ?? 0;

  // A new line to break down, or a new phase, starts with nothing tried and nothing half-chosen.
  useEffect(() => {
    setTried([]);
  }, [askFor, state.moves.length]);
  useEffect(() => {
    setClosing(null);
    setPicks([]);
  }, [phase, state.moves.length]);

  // Fit: the largest size at which the tree fits the width it has; if none does, the smallest, and the tree scrolls sideways.
  const shape = JSON.stringify(tree.lines.map((l) => [l.children.length, !!l.checked])) + (closing ?? '') + phase;
  const measure = () => {
    const sc = scroller.current;
    const t = treeEl.current;
    if (!sc || !t) return;
    const cs = getComputedStyle(sc);
    const avail = sc.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    // The level lives on the element itself (data-level and three CSS variables), so that each size can be measured in turn.
    const apply = (i: number) => {
      const l = FIT_LEVELS[i];
      t.dataset.level = String(i);
      t.style.setProperty('--tr-font', `${l.font}px`);
      t.style.setProperty('--tr-pad', `${l.pad}px`);
      t.style.setProperty('--tr-gap', `${l.gap}px`);
    };
    const widths = FIT_LEVELS.map((_, i) => (apply(i), t.offsetWidth));
    const next = chooseLevel(widths, avail);
    apply(next.level);
    setFit((f) => (f.level === next.level && f.overflow === next.overflow ? f : next));
    setMore({ left: sc.scrollLeft > 4, right: sc.scrollLeft < sc.scrollWidth - sc.clientWidth - 4 });
  };
  useLayoutEffect(measure, [shape, view.added.join(','), showModel]);
  useEffect(() => {
    const sc = scroller.current;
    if (!sc || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(sc);
    return () => ro.disconnect();
  });

  // Keep the lines just written (or the path to close) in view, and the question in view.
  useLayoutEffect(() => {
    const el = scroller.current;
    const t = treeEl.current;
    if (el && t) {
      const fresh = [...t.querySelectorAll('.tr-line.is-new')];
      const buttons = [...t.querySelectorAll('.tr-closebtn')];
      const aim = fresh.length ? fresh : phase === 'close' ? buttons.slice(0, 1) : [...t.querySelectorAll('.tr-line.is-target')];
      reveal(el, t, aim);
      setMore({ left: el.scrollLeft > 4, right: el.scrollLeft < el.scrollWidth - el.clientWidth - 4 });
    }
  }, [state.moves.length, phase, state.pick, fit.level, fit.overflow, showModel]);
  useEffect(() => {
    if (!first.current) panel.current?.scrollIntoView?.({ block: 'nearest' });
    first.current = false;
  }, [state.moves.length, phase, state.pick]);

  const pathOf = (leaf: number) => paths(tree).find((p) => p.leaf === leaf);
  const closingPath = closing === null ? null : pathOf(closing);

  const tapLine = (n: number) => {
    if (model) return;
    if (closingPath) {
      if (!closingPath.lines.includes(n)) return;
      const next = picks.includes(n) ? picks.filter((x) => x !== n) : [...picks, n];
      if (next.length === 2) {
        onAct({ t: 'close', leaf: closingPath.leaf, a: next[0], b: next[1] });
        setPicks([]);
      } else setPicks(next);
      return;
    }
    onAct({ t: 'break', n });
  };

  const lineButtons = !model && ((own && (phase === 'line' || phase === 'result')) || !!closingPath);

  // ---- the tree, as nested lists
  const lineView = (n: number): ReactNode => {
    const l = lineOf(tree, n);
    const picked = picks.includes(n);
    const target = view.target === n;
    const onClosing = !!closingPath && closingPath.lines.includes(n);
    const classes = ['tr-line', view.added.includes(n) && 'is-new', target && 'is-target', l.checked && 'is-checked', picked && 'is-picked', onClosing && 'is-pathline'].filter(Boolean).join(' ');
    const words = n <= data.start.length ? data.words[n - 1] : undefined;
    const say = `Line ${n}: ${formatFormula(l.formula)}${l.from ? `, from line ${l.from}` : ''}${l.checked ? ', broken down' : ruleOf(l.formula) ? ', not yet broken down' : ''}${words ? `, ${words === 'NOT the conclusion' ? words : `“${words}”`}` : ''}`;
    const inner = (
      <>
        <span className="tr-num" aria-hidden="true">{n}</span>
        <span aria-hidden="true" className="tr-f"><FormulaText f={l.formula} /></span>
        {l.checked && <span className="tr-check" aria-hidden="true">✓</span>}
        {l.from && <span className="tr-from" aria-hidden="true">from {l.from}</span>}
        {words && <span className="tr-words" aria-hidden="true">{words === 'NOT the conclusion' ? words : `“${words}”`}</span>}
      </>
    );
    return lineButtons && (closingPath ? onClosing : true) ? (
      <button type="button" className={classes} data-line={n} onClick={() => tapLine(n)} aria-pressed={closingPath ? picked : target} aria-label={`${say}.${closingPath ? ' Tap to pick this line as one of the two that contradict.' : ' Tap to break this line down.'}`}>
        {inner}
      </button>
    ) : (
      <div className={classes} data-line={n}>
        {inner}
        <span className="visually-hidden">{say}.</span>
      </div>
    );
  };

  const endView = (leaf: number): ReactNode => {
    const p = pathOf(leaf)!;
    const st = pathState(view, p);
    if (st === 'marked') {
      return (
        <div className="tr-end tr-closed">
          CLOSED<span className="tr-end-note" aria-hidden="true"> <span className="tr-lw">lines </span>{p.clash![0]}<span className="tr-lw"> and</span><span className="tr-amp">,</span> {p.clash![1]}</span>
          <span className="visually-hidden">. This path is CLOSED: lines {p.clash![0]} and {p.clash![1]} contradict each other.</span>
        </div>
      );
    }
    if (st === 'open') {
      const cx = counterexample(tree, p);
      // Reading the values off the path is the question asked next: show them only once it is answered.
      const showValues = model || phase === 'done';
      const short = tree.letters.filter((l) => cx[l] !== 'either').map((l) => ({ l, v: !!cx[l] }));
      return (
        <div className="tr-end tr-open">
          OPEN{showValues && short.length > 0 && (
            <span className="tr-end-note" aria-hidden="true">
              {' '}
              {short.map((x, i) => (
                <span key={x.l}>{i ? ', ' : ''}{x.l} is <Tf v={x.v} plain /></span>
              ))}
            </span>
          )}
          {showValues && short.length > 0 && <span className="visually-hidden">. {short.map((x) => `${x.l} is ${x.v ? 'T' : 'F'}`).join(', ')}.</span>}
          <span className="visually-hidden">. This path is OPEN: nothing on it contradicts anything and nothing is left to break down.</span>
        </div>
      );
    }
    if (!model && (phase === 'line' || phase === 'result' || phase === 'close')) {
      const here = closing === leaf;
      return (
        <button type="button" className={`tr-closebtn${here ? ' is-here' : ''}`} onClick={() => { setClosing(here ? null : leaf); setPicks([]); }} aria-pressed={here} aria-label={`${here ? 'Stop closing' : 'Close'} the path ending at line ${leaf}`}>
          {here ? 'Cancel' : 'Close this path'}
        </button>
      );
    }
    return null;
  };

  const segment = (start: number): ReactNode => {
    const chain: number[] = [];
    let n = start;
    for (;;) {
      chain.push(n);
      const l = lineOf(tree, n);
      if (l.children.length !== 1) break;
      n = l.children[0];
    }
    const last = lineOf(tree, chain[chain.length - 1]);
    return (
      <ol className="tr-seg">
        {chain.map((k, i) => (
          <li key={k} className="tr-li">
            {lineView(k)}
            {i === chain.length - 1 &&
              (last.children.length === 0 ? (
                endView(k)
              ) : (
                <ul className="tr-branch" aria-label="The path splits in two">
                  {last.children.map((c) => (
                    <li key={c} className="tr-arm">
                      {segment(c)}
                    </li>
                  ))}
                </ul>
              ))}
          </li>
        ))}
      </ol>
    );
  };

  // ---- the question being asked
  const options = phase === 'result' && view.target ? resultOptions(tree, view.target) : null;
  const target = view.target ? lineOf(tree, view.target) : null;
  const wrong = feedback && feedback.kind === 'wrong' && feedback.message ? feedback : null;
  const say = feedback ? feedbackText(feedback.message) : null;

  const lines = data.argument ? 'premises true and the conclusion false' : 'starting lines all true';
  const verdictBtn = (valid: boolean) => (
    <button type="button" className="tr-choice" onClick={() => onAct({ t: 'verdict', valid })} disabled={model}>
      <b>{valid ? (data.argument ? 'Valid' : 'They cannot all be true') : data.argument ? 'Invalid' : 'They can all be true'}</b>
      <span>{valid ? 'every path is CLOSED' : 'some path is OPEN'}</span>
    </button>
  );
  const cxChoice = (l: string, i: number) => {
    const v = state.cx[i];
    const k = data.key[l];
    return (
      <fieldset key={l} className="tr-cx-letter">
        <legend>
          <span className={`chip chip-${l}`}>
            <b className="chip-letter">{l}</b>
          </span>
          {k ? ` ${k.text}` : ''}
        </legend>
        <div className="tr-cx-btns">
          {(['T', 'F'] as const).map((val) => (
            <button key={val} type="button" className={`tr-cx-btn${v === (val === 'T' ? 1 : 2) ? ' is-on' : ''}`} aria-pressed={v === (val === 'T' ? 1 : 2)} disabled={model} onClick={() => onAct({ t: 'cx', letter: l, value: val })}>
              <b aria-hidden="true"><Tf v={val === 'T'} plain /></b>
              <span className="visually-hidden">{val}: </span>
              <span>{k ? (val === 'T' ? k.text : k.denial ?? `it is not the case that ${k.text}`) : val === 'T' ? 'true' : 'false'}</span>
            </button>
          ))}
        </div>
      </fieldset>
    );
  };

  let question: ReactNode = null;
  if (model) question = <p className="tr-prompt"><b>Model answer.</b> The finished tree, with every path closed or open as it should be.</p>;
  else if (closingPath && (phase === 'line' || phase === 'result' || phase === 'close')) {
    question = (
      <p className="tr-prompt">
        <b>Tap the two lines on this path that contradict each other.</b> {picks.length ? `You have picked line ${picks[0]}.` : 'They are highlighted.'}{' '}
        <button type="button" className="tr-link" onClick={() => { setClosing(null); setPicks([]); }}>Cancel</button>
      </p>
    );
  } else if (phase === 'line') {
    question = (
      <p className="tr-prompt">
        <b>Choose a line to break down.</b> Tap any line that has an operator in it (not a letter, and not a line with a check mark).
      </p>
    );
  } else if (phase === 'result' && target && options) {
    question = (
      <>
        <p className="tr-prompt">
          {!own && <span className="tr-why">{whyChosen(tree, view.target!)} </span>}
          <b>Line {view.target}: <FormulaText f={target.formula} />.</b> What does it become?
        </p>
        <div className="tr-options" role="group" aria-label={`What line ${view.target} becomes`}>
          {options.options.map((o, i) => (
            <button key={i} type="button" className={`tr-option${tried.includes(i) ? ' is-tried' : ''}`} disabled={tried.includes(i)} onClick={() => { if (i !== options.correct && !view.closable.length) setTried((t) => [...t, i]); onAct({ t: 'result', option: i }); }} aria-label={`Option ${i + 1}: ${tinyWords(o.shape, o.lines)}${tried.includes(i) ? ' (you tried this one)' : ''}`}>
              <TinyTree shape={o.shape} lines={o.lines} />
              <span className="tr-opt-cap" aria-hidden="true">{o.shape === 'stack' ? 'stack' : 'branch'}</span>
            </button>
          ))}
        </div>
        {own && (
          <button type="button" className="tr-link" onClick={() => onAct({ t: 'unpick' })}>
            Choose a different line
          </button>
        )}
      </>
    );
  } else if (phase === 'close') {
    question = (
      <>
        <p className="tr-prompt">
          <b>The tree is fully grown: nothing is left to break down.</b> Can any more paths be closed? If so, tap <b>Close this path</b> under one. If not, press the button.
        </p>
        <div className="tr-actions">
          <button type="button" className="tr-choice tr-nothing" onClick={() => onAct({ t: 'nothing' })}>
            <b>Nothing else closes</b>
          </button>
        </div>
      </>
    );
  } else if (phase === 'verdict') {
    question = (
      <>
        <p className="tr-prompt">
          <b>The tree is finished: nothing is left to break down.</b> {data.argument ? 'Is the argument valid or invalid?' : 'Can the starting lines all be true?'}
        </p>
        <div className="tr-options tr-verdict" role="group" aria-label="The verdict">
          {verdictBtn(true)}
          {verdictBtn(false)}
        </div>
      </>
    );
  } else if (phase === 'cx') {
    const complete = state.cx.every((c) => c === 1 || c === 2);
    question = (
      <>
        <p className="tr-prompt">
          <b>{data.argument ? 'Counterexample.' : 'A way they can all be true.'}</b> Look at the OPEN path: choose <Tf v plain /> or <Tf v={false} plain /> for each letter to make the {lines}.
        </p>
        <div className="tr-cx">{data.letters.map(cxChoice)}</div>
        <div className="tr-actions">
          <button type="button" className="primary tr-check-btn" disabled={!complete} onClick={() => onAct({ t: 'cxcheck' })}>
            Check my counterexample
          </button>
          {!complete && <span className="hint"> Choose <Tf v plain /> or <Tf v={false} plain /> for every letter.</span>}
        </div>
      </>
    );
  } else if (phase === 'done') {
    const open = paths(tree).find((p) => p.status === 'open');
    const cx = open ? counterexample(tree, open) : null;
    const words = !data.valid && cx ? cxWords(data, data.letters.map((l) => cx[l])) : null;
    question = (
      <p className="quiz-right">
        <span aria-hidden="true">✓ </span>Correct. {verdictLine(data, tree)}
        {!data.valid && data.ask === 'counterexample' && words ? ` Counterexample: ${words}.` : ''}
      </p>
    );
  }

  return (
    <div className="tree-step" data-phase={phase}>
      <LetterKeyList letters={data.letters} keys={data.key} />
      <div className="tr-tools">
        <button type="button" className="tr-card-btn" aria-expanded={cardOpen} onClick={() => setCardOpen((v) => !v)}>
          {cardOpen ? 'Hide the rule card' : 'Rule card'}
        </button>
        <span className="hint">{own ? 'You choose the line and what it becomes.' : 'The app chooses the line; you choose what it becomes.'} Mark a path CLOSED whenever it holds a statement and its NOT.</span>
      </div>
      {cardOpen && <RuleCard rules={data.rules} />}
      <div className="tr-panel" ref={panel}>
        {question}
        <div className="quiz-feedback tr-msg" aria-live="polite">
          {say && say.text && feedback && phase !== 'done' && (
            <p className={feedback.kind === 'wrong' ? 'quiz-wrong' : feedback.kind === 'right' ? 'quiz-right' : 'tr-info'}>
              <span aria-hidden="true">{feedback.kind === 'wrong' ? '✗ ' : feedback.kind === 'right' ? '✓ ' : ''}</span>
              {wrong && say.lead && <strong>Not quite. </strong>}
              {say.text}
            </p>
          )}
        </div>
      </div>
      {(data.words.some((w) => w && w !== 'NOT the conclusion') || data.conclusionWords) && <ArgumentText data={data} />}
      <div className="tr-frame" data-more-left={more.left || undefined} data-more-right={more.right || undefined}>
        <div className="tr-scroll" ref={scroller} role="region" aria-label="The truth tree" tabIndex={0} onScroll={(e) => setMore({ left: e.currentTarget.scrollLeft > 4, right: e.currentTarget.scrollLeft < e.currentTarget.scrollWidth - e.currentTarget.clientWidth - 4 })}>
          <div
            ref={treeEl}
            className={`tr-tree${paths(tree).length > 1 ? ' is-wide' : ''}`}
            id={`tree-${stepIndex}`}
          >
            {segment(1)}
          </div>
        </div>
      </div>
      {fit.overflow && (more.left || more.right) && (
        <p className="tr-scrollhint" aria-hidden="true">
          {more.left ? '← ' : ''}Scroll sideways to see the rest of the tree{more.right ? ' →' : ''}
        </p>
      )}
    </div>
  );
}
