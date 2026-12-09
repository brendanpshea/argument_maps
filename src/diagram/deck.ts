import type { Lesson } from '../model/types';
import { diagramFromLesson } from './fromLesson';
import type { Diagram } from './model';
import { parseArgmap } from './parse';
import { describeFlow, parseFlow, renderFlowSvg, type FlowChart } from './flow';
import { describe, renderDiagramSvg } from './svg';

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
  /** How many slides the deck has. */
  slides: number;
}

/** A picture a deck asks for but doesn't have yet. */
export interface DeckImage {
  description: string;
  /** Where to find it, or a prompt for generating it. */
  source: string;
}

const FENCE = /^```(argmap|flow)(?![\w-])[ \t]*([^\n]*)\n([\s\S]*?)^```[ \t]*$/gm;

const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/** The inline Markdown a question may use: **bold**, *italics* and `code`. */
const inline = (t: string) =>
  esc(t)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');

/** Options after `argmap`, e.g. `lesson=zoos step=2 kind=explanation`. */
function parseOptions(info: string): Record<string, string> {
  const options: Record<string, string> = {};
  for (const m of info.matchAll(/([\w-]+)=("[^"]*"|\S+)/g)) options[m[1]] = m[2].replace(/^"|"$/g, '');
  return options;
}

/**
 * Renders every ```argmap block in a deck. `findLesson` resolves `lesson=` references.
 * `pngPath` gives each diagram's exported PNG (for the download link), if any.
 */
export function buildDeck(
  id: string,
  source: string,
  findLesson: (id: string) => Lesson | undefined,
  pngPath?: (index: number) => string,
): Deck {
  const diagrams: DeckDiagram[] = [];
  const withDiagrams = source.replace(FENCE, (_, type: 'argmap' | 'flow', info: string, body: string) => {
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
  const markdown = withDiagrams
    .split('\n')
    .map((line) => {
      if (/^(```|~~~)/.test(line)) fenced = !fenced;
      if (fenced) return line;
      if (line === '---') slideHasReading = false;
      if (line === '---' || line.startsWith('Note:')) return closeReading() + line;
      const reading = line.match(/^Reading:(.*)$/);
      if (reading && !slideHasReading) {
        inReading = slideHasReading = true;
        readings++;
        return `<div class="reading">\n\n${reading[1].trim()}`;
      }
      // `Q: …` is a question for the class, numbered through the deck.
      const q = line.match(/^Q:[ \t]+(.+)$/);
      if (q) {
        questions.push(q[1].trim());
        // Written as HTML: reveal's `.element` comment would put the class on the last inline element instead.
        return `<p class="question"><strong>Q${questions.length}.</strong> ${inline(q[1].trim())}</p>`;
      }
      // `IMAGE: what it shows | where to get it` holds the place of a picture that isn't in the deck yet.
      const img = line.match(/^IMAGE:[ \t]+(.+)$/);
      if (img) {
        const [description, ...rest] = img[1].split('|').map((part) => part.trim());
        const source = rest.join(' | ');
        images.push({ description, source });
        return `<div class="image-wanted"><strong>Image:</strong> ${esc(description)}${source ? `<small>${esc(source)}</small>` : ''}</div>`;
      }
      return line;
    })
    .join('\n');
  const slides = withDiagrams.split(/^---$/m).filter((chunk) => chunk.trim()).length;
  return { id, title, markdown: markdown + closeReading(), diagrams, questions, images, readings, slides };
}
