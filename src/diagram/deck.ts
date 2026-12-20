import type { Lesson } from '../model/types';
import { diagramFromLesson } from './fromLesson';
import type { Diagram } from './model';
import { parseArgmap } from './parse';
import { describeFlow, parseFlow, renderFlowSvg, type FlowChart } from './flow';
import { describe, renderDiagramSvg } from './svg';
import { citedSurnames } from './refs';
import { parsePassage, renderPassage } from './passage';
import { CITATION, citationHtml, referenceHtml, sortReferences, type Reference } from './refs';
import { esc, inline } from './text';
import { parseGroups } from '../groups/block';
import { renderGroupsFigure } from '../groups/draw';
import { parseVenn, renderVennFigure } from '../groups/venn';
import { parseForm, renderFormFigure, type FormBlock } from '../groups/formBlock';
import { parseWorld, renderWorldFigure } from '../groups/world';
import { isStatementForm, parseStatementForm, renderStatementFormFigure, type StatementFormBlock } from '../statements/formBlock';
import { parseCases, renderCasesFigure } from '../statements/cases';
import { parseTruthTable, renderTruthTableFigure } from '../logic/truthTableBlock';
import { parseTree, renderTreeFigure } from '../logic/treeBlock';

/** One ```argmap or ```flow block in a deck, numbered from 1 in the order they appear (one sequence for both). */
export interface DeckDiagram {
  index: number;
  type: 'argmap' | 'flow';
  /** The rendered SVG, or undefined if the block has errors. */
  svg?: string;
  /** The parsed argmap (type 'argmap'). */
  diagram?: Diagram;
  /** The parsed flow chart (type 'flow'). */
  chart?: FlowChart;
  errors: string[];
}

/** Renders a deck diagram of either kind; undefined if it has errors. `animate: false` is for PNG export. */
export function renderDeckDiagram(d: DeckDiagram, { animate = true }: { animate?: boolean } = {}): string | undefined {
  if (d.errors.length) return undefined;
  if (d.type === 'flow') return d.chart ? renderFlowSvg(d.chart, { animate }) : undefined;
  return d.diagram ? renderDiagramSvg(d.diagram, { animate }) : undefined;
}

export interface Deck {
  id: string;
  title: string;
  /** The deck's Markdown, with each argmap block replaced by its rendered HTML. */
  markdown: string;
  diagrams: DeckDiagram[];
  /** The deck's `Q:` questions, in order (Q1 first). */
  questions: string[];
  /** Pictures the deck still needs (`IMAGE:` lines). */
  images: DeckImage[];
  /** How many slides have a `Reading:` block (student-facing prose; see decks/README.md). */
  readings: number;
  /** How many slides the deck has (including a generated References slide). */
  slides: number;
  /** The learning outcomes: the items of the first ordered list on the slide marked `<!-- outcomes -->`. */
  outcomes: string[];
  /** What each slide teaches and shows, for the deck report (src/diagram/deckReport.ts). */
  slideInfo: DeckSlide[];
  /** Problems in passages and citations, with the slide they are on. (Diagram errors are in `diagrams`.) */
  errors: DeckError[];
}

export type OutcomeRole = 'teach' | 'model' | 'practice' | 'check';

/** One `<!-- outcome: 2 model -->` comment: `role` is 'none' for a framing slide, 'invalid' if it can't be read. */
export interface OutcomeTag {
  outcomes: number[];
  role: OutcomeRole | 'none' | 'invalid';
  /** The comment's text, for an invalid tag. */
  raw?: string;
}

export interface DeckSlide {
  /** The slide's number, from 1: the page in the handout. */
  index: number;
  heading: string;
  tags: OutcomeTag[];
  questions: number;
  /** Has an argmap, flow chart, passage, image, table or block quote. */
  visual: boolean;
  /** Words on the slide itself (not the Reading or Note, and not inside a diagram). */
  words: number;
  /** Words of plain commentary below the slide's last table, diagram, passage or quotation (0 if it has none). */
  wordsBelow: number;
  /** Run-in labels (`**Label:** text`) in the student-facing text (face and Reading, not the Note). */
  labels: number;
  /** Made by the build (the References slide), not written in the deck. */
  generated?: boolean;
}

export interface DeckError {
  slide: number;
  message: string;
}

/** A picture a deck asks for but doesn't have yet. */
export interface DeckImage {
  description: string;
  /** Where to find it, or a prompt for generating it. */
  source: string;
}

const FENCE = /^```(argmap|flow)(?![\w-])[ \t]*([^\n]*)\n([\s\S]*?)^```[ \t]*$/gm;

/** Words a student sees on a slide: diagrams, comments, tags and table rules don't count. */
function countWords(lines: string[]): number {
  const text = lines
    .filter((l) => !/^\s*<figure/.test(l) && !/^\s*\|[-| :]+\|\s*$/.test(l))
    .join(' ')
    .replace(/<!--.*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\[@[^\]]*\]/g, ' ');
  return (text.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) ?? []).length;
}

/** Commentary under the last visual: click-by-click captions, questions and credits don't count. */
const LABEL_OK = /^\*+(What this shows|In plain words)[:.]?\*+:?$/i;
const LABEL = /(?:^|[.!?)]\s+)(?:(?:Q:|Do:|[-*]|\d+\.)\s+)?(\*\*[^*]{1,40}:\*\*|\*\*[^*]{1,40}\*\*:|\*[^*]{1,40}[:.]\*(?!\*)|\*\*[^*\s]+(?:\s[^*\s]+){0,2}\.\*\*)(?=\s+[^\s"“])/g;
/** Run-in labels on one line: a bold or italic tag stuck in front of a sentence. Speaker labels before a quotation don't count. */
export function countLabels(line: string): number {
  if (/^\s*\|/.test(line)) return 0;
  return [...line.replace(/^(Note|Reading):\s*/, '').matchAll(LABEL)].filter((m) => !LABEL_OK.test(m[1])).length;
}

function wordsBelowVisual(lines: string[]): number {
  let last = -1;
  lines.forEach((l, i) => {
    if ((VISUAL_LINE.test(l) && !/class="sticker"|^IMAGE:/.test(l)) || TABLE_ROW.test(l)) last = i;
  });
  if (last < 0) return 0;
  return countWords(lines.slice(last + 1).filter((l) => !/^Q:|^Do:|^IMAGE:|class="(fragment|credit)"|^<\/?div/.test(l)));
}

const STANDARD_FENCE = /^```standard(?![\w-])[ \t]*\n([\s\S]*?)^```[ \t]*$/gm;

/**
 * A ```standard block: one claim per line, numbered in order. Every argument in standard form is
 * drawn the same way: numbered premises, a rule, then the conclusion beginning "So,".
 *
 *   - The last line is the main conclusion ("So," is added if missing).
 *   - An earlier line beginning "So," is an intermediate conclusion: a chain is one list.
 *   - A line beginning "(unstated)" is a premise the speaker did not say.
 *   - A line ending "(from 1, 2)" shows which lines a conclusion rests on.
 */
export function renderStandardForm(body: string): string {
  const lines = body
    .split('\n')
    .map((l) => l.trim().replace(/^\d+[.)]\s+/, ''))
    .filter(Boolean);
  if (lines.length < 2) return '<div class="argmap-error"><strong>A standard block needs at least one premise and a conclusion.</strong></div>';
  const items = lines.map((raw, i) => {
    const last = i === lines.length - 1;
    let text = raw;
    const from = text.match(/\s*\((from [\d ,and–-]+)\)\s*$/i);
    if (from) text = text.slice(0, from.index);
    const unstated = /^\*?\(unstated\)\*?\s*/i.test(text);
    if (unstated) text = text.replace(/^\*?\(unstated\)\*?\s*/i, '');
    const so = last || /^(so|therefore),?\s+/i.test(text);
    if (so) text = `So, ${text.replace(/^(so|therefore),?\s+/i, '')}`;
    const classes = [so ? 'standard-so' : '', last ? 'standard-conclusion' : '', unstated ? 'standard-unstated' : ''].filter(Boolean).join(' ');
    const tag = unstated ? '<span class="standard-tag">unstated</span>' : '';
    const fromHtml = from ? `<span class="standard-from">(${esc(from[1])})</span>` : '';
    return `<li${classes ? ` class="${classes}"` : ''}>${tag}${inline(text)}${fromHtml}</li>`;
  });
  return `<div class="standard-form" role="group" aria-label="Argument in standard form"><ol>${items.join('')}</ol></div>`;
}

const GROUPS_FENCE = /^```groups(?![\w-])[ \t]*([^\n]*)\n([\s\S]*?)^```[ \t]*$/gm;

const VENN_FENCE = /^```venn(?![\w-])[ \t]*([^\n]*)\n([\s\S]*?)^```[ \t]*$/gm;

const FORM_FENCE = /^```form(?![\w-])[ \t]*([^\n]*)\n([\s\S]*?)^```[ \t]*$/gm;
const CASES_FENCE = /^```cases(?![\w-])[ \t]*([^\n]*)\n([\s\S]*?)^```[ \t]*$/gm;
const TRUTHTABLE_FENCE = /^```truthtable(?![\w-])[ \t]*([^\n]*)\n([\s\S]*?)^```[ \t]*$/gm;
const TREE_FENCE = /^```tree(?![\w-])[ \t]*([^\n]*)\n([\s\S]*?)^```[ \t]*$/gm;
const WORLD_FENCE = /^```world(?![\w-])[ \t]*([^\n]*)\n([\s\S]*?)^```[ \t]*$/gm;

const PASSAGE_FENCE = /^```passage(?![\w-])[ \t]*([^\n]*)\n([\s\S]*?)^```[ \t]*$/gm;

/** Options after `argmap`, e.g. `lesson=zoos step=2 kind=explanation`. */
function parseOptions(info: string): Record<string, string> {
  const options: Record<string, string> = {};
  for (const m of info.matchAll(/([\w-]+)=("[^"]*"|\S+)/g)) options[m[1]] = m[2].replace(/^"|"$/g, '');
  return options;
}

/** Which slide (from 1, counting only slides with something on them) a position in the source is on. */
function slideAt(source: string, offset: number): number {
  const chunks = source.split(/^---$/m);
  let pos = 0;
  let n = 0;
  for (const chunk of chunks) {
    if (chunk.trim()) n++;
    pos += chunk.length + 3;
    if (offset < pos) return Math.max(n, 1);
  }
  return Math.max(n, 1);
}

const OUTCOME_ROLES = ['teach', 'model', 'practice', 'check'];

/** The text of one `<!-- outcome: … -->` comment: `2 model`, `1, 3 practice` or `none`. */
function parseOutcomeTag(body: string): OutcomeTag {
  const text = body.trim().toLowerCase();
  if (text === 'none') return { outcomes: [], role: 'none' };
  const m = text.match(/^(\d+(?:\s*,\s*\d+)*)\s+([a-z]+)$/);
  if (!m || !OUTCOME_ROLES.includes(m[2])) return { outcomes: [], role: 'invalid', raw: body.trim() };
  return { outcomes: m[1].split(',').map((n) => Number(n.trim())), role: m[2] as OutcomeRole };
}

/** Markdown emphasis, code and links removed, for a heading or list item shown as plain text. */
const plainText = (t: string) =>
  t
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/(\*\*|__|\*|_|`)/g, '')
    .replace(/\s+/g, ' ')
    .trim();

/** The items of the first ordered list in some lines of Markdown. */
function firstOrderedList(lines: string[]): string[] {
  const items: string[] = [];
  let started = false;
  for (let k = 0; k < lines.length; k++) {
    const item = lines[k].match(/^\s*\d+[.)]\s+(.*)$/);
    if (item) {
      started = true;
      items.push(item[1]);
    } else if (started && lines[k].trim()) {
      if (/^\s{2,}\S/.test(lines[k])) items[items.length - 1] += ` ${lines[k].trim()}`;
      else break;
    } else if (started && !/^\s*\d+[.)]\s/.test(lines.slice(k + 1).find((l) => l.trim()) ?? '')) break;
  }
  return items.map(plainText);
}

const TABLE_ROW = /^\s*\|.*\|\s*$|^\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/;
const VISUAL_LINE = /<figure class="argmap|<div class="passage|<div class="standard-form|<img[\s>]|!\[[^\]]*\]\(|^IMAGE:[ \t]|^\s*>/;

/**
 * Renders every ```argmap, ```flow and ```passage block in a deck, and the deck's citations.
 * `findLesson` resolves `lesson=` references. `pngPath` gives each diagram's exported PNG (for the
 * download link), if any. `references` are the entries of course/refs.bib (see refs.ts) that `[@key]` citations look up.
 */
export function buildDeck(
  id: string,
  source: string,
  findLesson: (id: string) => Lesson | undefined,
  pngPath?: (index: number) => string,
  references: Reference[] = [],
): Deck {
  const errors: DeckError[] = [];
  let passageCount = 0;
  const withPassages = source.replace(PASSAGE_FENCE, (_, info: string, body: string, offset: number) => {
    const index = ++passageCount;
    const options = parseOptions(info);
    const problems: string[] = [];
    for (const [name, value] of Object.entries(options)) {
      if (name !== 'marks') problems.push(`unknown option "${name}" (the only option is marks=off)`);
      else if (value !== 'on' && value !== 'off') problems.push(`marks=${value} is not allowed (use marks=on or marks=off)`);
    }
    const passage = parsePassage(body);
    problems.push(...passage.errors);
    if (!passage.paragraphs.length && !problems.length) problems.push('the passage is empty');
    if (problems.length) {
      const slide = slideAt(source, offset);
      for (const message of problems) errors.push({ slide, message: `passage ${index}: ${message}` });
      const list = problems.map((e) => `<li>${esc(e)}</li>`).join('');
      return `\n<div class="argmap-error"><strong>Passage ${index} has errors:</strong><ul>${list}</ul></div>\n`;
    }
    return `\n${renderPassage(passage, { marks: options.marks !== 'off' })}\n`;
  });
  const withStandard = withPassages.replace(STANDARD_FENCE, (_, body: string) => `\n${renderStandardForm(body)}\n`);
  // ```groups pictures (src/groups): HTML like passages, so diagram numbers are unchanged; errors name the slide.
  let groupsCount = 0;
  const withGroups = withStandard.replace(GROUPS_FENCE, (_, info: string, body: string, offset: number) => {
    const index = ++groupsCount;
    const problems: string[] = [];
    if (info.trim()) problems.push(`unknown option "${info.trim()}" (a groups block has no options)`);
    const { block, errors: found } = parseGroups(body);
    problems.push(...found);
    if (!block || problems.length) {
      const slide = slideAt(withStandard, offset);
      for (const message of problems) errors.push({ slide, message: `groups picture ${index}: ${message}` });
      const list = problems.map((e) => `<li>${esc(e)}</li>`).join('');
      return `\n<div class="argmap-error"><strong>Groups picture ${index} has errors:</strong><ul>${list}</ul></div>\n`;
    }
    return `\n${renderGroupsFigure(block)}\n`;
  });
  // ```venn pictures (src/groups/venn): the same, drawn from the premises.
  let vennCount = 0;
  const withVenn = withGroups.replace(VENN_FENCE, (_, info: string, body: string, offset: number) => {
    const index = ++vennCount;
    const problems: string[] = [];
    if (info.trim()) problems.push(`unknown option "${info.trim()}" (a venn block has no options on its first line)`);
    const { block, errors: found } = parseVenn(body);
    problems.push(...found);
    if (!block || problems.length) {
      const slide = slideAt(withGroups, offset);
      for (const message of problems) errors.push({ slide, message: `venn picture ${index}: ${message}` });
      const list = problems.map((e) => `<li>${esc(e)}</li>`).join('');
      return `\n<div class="argmap-error"><strong>Venn picture ${index} has errors:</strong><ul>${list}</ul></div>\n`;
    }
    return `\n${renderVennFigure(block, `v${index}`)}\n`;
  });
  // ```world tables (src/groups/world): a truth table whose rows are possible worlds.
  let worldCount = 0;
  const withWorld = withVenn.replace(WORLD_FENCE, (_, info: string, body: string, offset: number) => {
    const index = ++worldCount;
    const problems: string[] = [];
    if (info.trim()) problems.push(`unknown option "${info.trim()}" (a world block has no options on its first line)`);
    const { block, errors: found } = parseWorld(body);
    problems.push(...found);
    if (!block || problems.length) {
      const slide = slideAt(withVenn, offset);
      for (const message of problems) errors.push({ slide, message: `world table ${index}: ${message}` });
      const list = problems.map((e) => `<li>${esc(e)}</li>`).join('');
      return `\n<div class="argmap-error"><strong>World table ${index} has errors:</strong><ul>${list}</ul></div>\n`;
    }
    return `\n${renderWorldFigure(block)}\n`;
  });
  // ```form grids (src/groups/formBlock): the form of an argument, with every term a chip carrying its letter.
  let formCount = 0;
  const withForm = withWorld.replace(FORM_FENCE, (_, info: string, body: string, offset: number) => {
    const index = ++formCount;
    const problems: string[] = [];
    if (info.trim()) problems.push(`unknown option "${info.trim()}" (a form block has no options on its first line)`);
    // A form about statements (letters P, Q, R, S) is read by src/statements; the group form (A, B, C, x) by src/groups.
    const statementForm = isStatementForm(body);
    const { block, errors: found } = statementForm ? parseStatementForm(body) : parseForm(body);
    problems.push(...found);
    if (!block || problems.length) {
      const slide = slideAt(withWorld, offset);
      for (const message of problems) errors.push({ slide, message: `form grid ${index}: ${message}` });
      const list = problems.map((e) => `<li>${esc(e)}</li>`).join('');
      return `\n<div class="argmap-error"><strong>Form grid ${index} has errors:</strong><ul>${list}</ul></div>\n`;
    }
    return `\n${statementForm ? renderStatementFormFigure(block as StatementFormBlock) : renderFormFigure(block as FormBlock)}\n`;
  });
  // ```cases tables (src/statements/cases): the table of cases for arguments whose logical words join statements.
  let casesCount = 0;
  const withCases = withForm.replace(CASES_FENCE, (_, info: string, body: string, offset: number) => {
    const index = ++casesCount;
    const problems: string[] = [];
    if (info.trim()) problems.push(`unknown option "${info.trim()}" (a cases block has no options on its first line)`);
    const { block, errors: found } = parseCases(body);
    problems.push(...found);
    if (!block || problems.length) {
      const slide = slideAt(withForm, offset);
      for (const message of problems) errors.push({ slide, message: `cases table ${index}: ${message}` });
      const list = problems.map((e) => `<li>${esc(e)}</li>`).join('');
      return `\n<div class="argmap-error"><strong>Cases table ${index} has errors:</strong><ul>${list}</ul></div>\n`;
    }
    return `\n${renderCasesFigure(block)}\n`;
  });
  // ```truthtable and ```tree blocks (src/logic): truth tables and truth trees for unit 5.
  let tableCount = 0;
  const withTables = withCases.replace(TRUTHTABLE_FENCE, (_, info: string, body: string, offset: number) => {
    const index = ++tableCount;
    const problems: string[] = [];
    if (info.trim()) problems.push(`unknown option "${info.trim()}" (a truthtable block has no options on its first line)`);
    const { block, errors: found } = parseTruthTable(body);
    problems.push(...found);
    if (!block || problems.length) {
      const slide = slideAt(withCases, offset);
      for (const message of problems) errors.push({ slide, message: `truth table ${index}: ${message}` });
      const list = problems.map((e) => `<li>${esc(e)}</li>`).join('');
      return `\n<div class="argmap-error"><strong>Truth table ${index} has errors:</strong><ul>${list}</ul></div>\n`;
    }
    return `\n${renderTruthTableFigure(block)}\n`;
  });
  let treeCount = 0;
  const withTrees = withTables.replace(TREE_FENCE, (_, info: string, body: string, offset: number) => {
    const index = ++treeCount;
    const problems: string[] = [];
    if (info.trim()) problems.push(`unknown option "${info.trim()}" (a tree block has no options on its first line)`);
    const { block, errors: found } = parseTree(body);
    problems.push(...found);
    if (!block || problems.length) {
      const slide = slideAt(withTables, offset);
      for (const message of problems) errors.push({ slide, message: `truth tree ${index}: ${message}` });
      const list = problems.map((e) => `<li>${esc(e)}</li>`).join('');
      return `\n<div class="argmap-error"><strong>Truth tree ${index} has errors:</strong><ul>${list}</ul></div>\n`;
    }
    return `\n${renderTreeFigure(block)}\n`;
  });
  const diagrams: DeckDiagram[] = [];
  const withDiagrams = withTrees.replace(FENCE, (_, type: 'argmap' | 'flow', info: string, body: string) => {
    const index = diagrams.length + 1;
    const options = parseOptions(info);
    let result: { diagram?: Diagram; chart?: FlowChart; errors: string[] };
    if (type === 'flow') {
      result = parseFlow(body, options);
    } else if (options.lesson) {
      const lesson = findLesson(options.lesson);
      if (!lesson) result = { errors: [`no lesson with id "${options.lesson}"`] };
      else {
        const { diagram, error } = diagramFromLesson(lesson, options.step ? Number(options.step) : undefined);
        result = { diagram, errors: error ? [error] : [] };
      }
    } else {
      result = parseArgmap(body, { kind: options.kind });
    }
    const entry: DeckDiagram = { index, type, diagram: result.diagram, chart: result.chart, errors: result.errors };
    const svg = result.diagram || result.chart ? renderDeckDiagram(entry) : undefined;
    diagrams.push({ ...entry, svg });
    if (!svg) {
      const list = result.errors.map((e) => `<li>${e.replace(/</g, '&lt;')}</li>`).join('');
      return `\n<div class="argmap-error"><strong>Diagram ${index} has errors:</strong><ul>${list}</ul></div>\n`;
    }
    // One line of HTML, surrounded by blank lines, so Markdown passes it through untouched.
    const download = pngPath
      ? `<a class="argmap-download" href="${pngPath(index)}" download title="Download as PNG">PNG<span class="visually-hidden"> image of diagram ${index}</span></a>`
      : '';
    // Screen readers get the description once, as text; the drawing itself is hidden from them
    // (otherwise its labels are read out as a jumble, and the description twice).
    const description = (result.chart ? describeFlow(result.chart) : describe(result.diagram!)).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const hidden = svg.replace(/ role="img" aria-label="[^"]*"/, ' aria-hidden="true"');
    return `\n<figure class="argmap${type === 'flow' ? ' flow' : ''}">${hidden}<figcaption class="visually-hidden">Diagram: ${description}</figcaption>${download}</figure>\n`;
  });
  // From the Markdown after the diagrams are replaced, so a `# comment` in a diagram isn't the title.
  const title = withDiagrams.match(/^#[ \t]+(.+)$/m)?.[1].trim() ?? id;
  const questions: string[] = [];
  const images: DeckImage[] = [];
  let fenced = false;
  let readings = 0;
  let inReading = false;
  let slideHasReading = false;
  // A `Reading:` block runs to `Note:`, the next slide, or the end. It becomes a
  // <div class="reading">; blank lines around its contents keep them Markdown.
  const closeReading = () => {
    const wasOpen = inReading;
    inReading = false;
    return wasOpen ? '\n</div>\n' : '';
  };

  // What each slide holds, collected as the lines go by (for the deck report).
  const slideInfo: DeckSlide[] = [];
  let outcomes: string[] = [];
  const blankSlide = () => ({
    heading: '',
    tags: [] as OutcomeTag[],
    questions: 0,
    visual: false,
    /** Past the `Reading:` or `Note:` line: what follows is not on the slide itself. */
    past: false,
    lines: [] as string[],
    /** The lines before `Reading:` / `Note:`. */
    shown: [] as string[],
    used: false,
    outcomesHere: false,
    inNote: false,
    labels: 0,
  });
  let slide = blankSlide();
  const endSlide = () => {
    if (slide.used) {
      slideInfo.push({ index: slideInfo.length + 1, heading: slide.heading, tags: slide.tags, questions: slide.questions, visual: slide.visual, words: countWords(slide.shown), wordsBelow: wordsBelowVisual(slide.shown), labels: slide.labels });
      if (slide.outcomesHere && !outcomes.length) outcomes = firstOrderedList(slide.lines);
    }
    slide = blankSlide();
  };

  // Citations: `[@key, locator]` becomes a short citation; the keys used are listed on a References slide.
  const byKey = new Map(references.map((r) => [r.key, r]));
  const cited: Reference[] = [];
  const cite = (line: string) =>
    line
      .split(/(`[^`]*`)/)
      .map((piece, k) =>
        k % 2
          ? piece
          : piece.replace(CITATION, (_whole, key: string, locator: string | undefined, offset: number, text: string) => {
              const ref = byKey.get(key);
              if (!ref) {
                errors.push({ slide: slideInfo.length + 1, message: `unknown reference "${key}" (not in refs.bib)` });
                return `<span class="argmap-error cite-error">unknown reference “${esc(key)}”</span>`;
              }
              if (!cited.includes(ref)) cited.push(ref);
              // "Richard Feynman [@feynman-1986]" reads "Richard Feynman 1986", not "… Feynman Feynman 1986".
              const before = text.slice(0, offset).replace(/<[^>]*>/g, '').trimEnd();
              const named = citedSurnames(ref).some((n) => before.endsWith(n));
              return citationHtml(ref, locator, named);
            }),
      )
      .join('');

  const out: string[] = [];
  for (const rawLine of withDiagrams.split('\n')) {
    let line = rawLine;
    if (/^(```|~~~)/.test(line)) fenced = !fenced;
    if (fenced) {
      if (line.trim()) slide.used = true;
      out.push(line);
      continue;
    }
    if (line === '---') {
      endSlide();
      out.push(closeReading() + line);
      slideHasReading = false;
      continue;
    }
    if (line.trim()) slide.used = true;
    // Outcome tags are HTML comments for the report; they are taken out so nothing of them can show.
    if (/<!--\s*outcomes?\b/.test(line)) {
      for (const m of line.matchAll(/<!--\s*outcome:([^>]*?)-->/g)) slide.tags.push(parseOutcomeTag(m[1]));
      if (/<!--\s*outcomes\s*-->/.test(line)) slide.outcomesHere = true;
      const stripped = line.replace(/<!--\s*outcomes?\s*(?::[^>]*?)?-->/g, '');
      if (!stripped.trim()) continue;
      line = stripped.trimEnd();
    }
    if (line.startsWith('Note:') || /^Reading:/.test(line)) slide.past = true;
    if (!slide.heading) slide.heading = plainText(line.match(/^#{1,6}[ \t]+(.+)$/)?.[1] ?? '');
    if (!slide.past && (VISUAL_LINE.test(line) || TABLE_ROW.test(line))) slide.visual = true;
    if (line.startsWith('Note:')) slide.inNote = true;
    if (!slide.inNote) slide.labels += countLabels(line);
    slide.lines.push(line);
    if (!slide.past) slide.shown.push(line);

    if (line.startsWith('Note:')) {
      out.push(closeReading() + cite(line));
      continue;
    }
    const reading = line.match(/^Reading:(.*)$/);
    if (reading && !slideHasReading) {
      inReading = slideHasReading = true;
      readings++;
      out.push(`<div class="reading">\n\n${cite(reading[1].trim())}`);
      continue;
    }
    // `Do: …` is the shared task for the questions that follow it on the slide.
    const todo = line.match(/^Do:[ \t]+(.+)$/);
    if (todo) {
      out.push(cite(`<p class="directions">${inline(todo[1].trim())}</p>`));
      continue;
    }
    // `Q: …` is a question for the class, numbered through the deck.
    const q = line.match(/^Q:[ \t]+(.+)$/);
    if (q) {
      questions.push(q[1].trim());
      slide.questions++;
      // Written as HTML: reveal's `.element` comment would put the class on the last inline element instead.
      // In a dialogue each speaker label (`**Name:**`) starts its own line.
      const text = inline(q[1].trim()).replace(/\s+(<strong>[^<]*:<\/strong>)/g, '<br>$1');
      out.push(cite(`<p class="question"><strong>Q${questions.length}.</strong> ${text}</p>`));
      continue;
    }
    // `IMAGE: what it shows | where to get it` holds the place of a picture that isn't in the deck yet.
    const img = line.match(/^IMAGE:[ \t]+(.+)$/);
    if (img) {
      const [description, ...rest] = img[1].split('|').map((part) => part.trim());
      const where = rest.join(' | ');
      images.push({ description, source: where });
      out.push(`<div class="image-wanted"><strong>Image:</strong> ${esc(description)}${where ? `<small>${esc(where)}</small>` : ''}</div>`);
      continue;
    }
    out.push(line.startsWith('<figure class="argmap') || line.startsWith('<div class="argmap-error') ? line : cite(line));
  }
  endSlide();
  let markdown = out.join('\n') + closeReading();

  // A deck that cites anything ends with its References: 14 to a slide, in smaller type from 9 up.
  if (cited.length) {
    // 14 entries to a slide, or fewer if they are long enough to fill it. Heights are estimated
    // in pixels of the 1280x800 slide (about 540 are free under the heading) for normal and compact type.
    const height = (entries: string[], compact: boolean) =>
      entries.reduce((n, e) => n + Math.ceil(e.replace(/<[^>]*>/g, '').length / (compact ? 88 : 70)) * (compact ? 25 : 35) + (compact ? 10 : 16), 0);
    const pages: string[][] = [];
    for (const html of sortReferences(cited).map(referenceHtml)) {
      const last = pages[pages.length - 1];
      if (last && last.length < 14 && height([...last, html], true) <= 540) last.push(html);
      else pages.push([html]);
    }
    pages.forEach((page, k) => {
      const heading = k ? 'References (continued)' : 'References';
      const compact = page.length > 8 || height(page, false) > 480 ? '\n\n<!-- .slide: class="compact" -->' : '';
      markdown += `\n\n---\n\n## ${heading}${compact}\n\n<div class="references">\n${page.map((e) => `<p>${e}</p>`).join('\n')}\n</div>\n`;
      slideInfo.push({ index: slideInfo.length + 1, heading, tags: [{ outcomes: [], role: 'none' }], questions: 0, visual: false, words: 0, wordsBelow: 0, labels: 0, generated: true });
    });
  }
  return { id, title, markdown, diagrams, questions, images, readings, slides: slideInfo.length, outcomes, slideInfo, errors };
}
