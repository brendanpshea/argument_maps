import { marked } from 'marked';
import './chapter.css';
import { buildDeck, type DeckSlide } from '../diagram/deck';
import { outcomeLabel, outcomesOf } from '../diagram/outcomeLabel';
import { parseBibtex, type Reference } from '../diagram/refs';
import { findLesson } from '../lesson/registry';
import { course, deckLinks } from '../course/course';

/**
 * A lecture as a chapter (chapter.html?deck=<id>): one page that reads top to bottom, with
 * everything the slides show (every step revealed) and the students' reading as the main text.
 * Teacher notes are left out. Slides are grouped under the lecture's outcomes, so the page has
 * real sections and a table of contents. No reveal.js here: plain HTML that works with a screen
 * reader, on a phone, and on paper.
 */
const sources = import.meta.glob(['../../decks/*.md', '!../../decks/README.md'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const bibSources = import.meta.glob('../../course/refs.bib', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = (s: string) => s.toLowerCase().replace(/<[^>]*>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const md = (source: string) => marked.parse(source, { async: false, gfm: true }) as string;
const mdInline = (source: string) => marked.parseInline(source, { async: false, gfm: true }) as string;

const root = document.getElementById('root')!;
const deckId = new URLSearchParams(location.search).get('deck') ?? '';
const path = Object.keys(sources).find((p) => p.endsWith(`/${deckId}.md`));

interface Part {
  info: DeckSlide;
  heading: string;
  /** What the slide shows, as HTML. */
  shown: string;
  /** The students' reading, as HTML ('' if the slide has none). */
  reading: string;
}
interface Section {
  title: string;
  parts: Part[];
}

/** One slide's Markdown, split into what it shows and its reading; the teacher's note is dropped. */
function readSlide(source: string, info: DeckSlide): Part {
  const withoutNote = source.replace(/^Note:[\s\S]*$/m, '');
  const readingStart = withoutNote.indexOf('<div class="reading">');
  let shown = readingStart < 0 ? withoutNote : withoutNote.slice(0, readingStart);
  const reading = readingStart < 0 ? '' : withoutNote.slice(readingStart + '<div class="reading">'.length).replace(/<\/div>\s*$/, '');
  // reveal.js directives and the heading (written separately, at the right level).
  shown = shown.replace(/<!--[\s\S]*?-->/g, '').replace(/^#{1,6}[ \t]+.+$/m, '');
  return { info, heading: mdInline(info.heading), shown: md(shown), reading: md(reading) };
}

/**
 * Groups the slides into the chapter's sections: an introduction, one section for each outcome
 * (titled with the outcome), "Putting it together" for slides that practise several outcomes,
 * and a review. The generated References slides become one last section.
 */
function sections(parts: Part[], outcomes: string[]): { sections: Section[]; references: Part[] } {
  const references = parts.filter((p) => p.info.generated);
  const body = parts.filter((p) => !p.info.generated);
  const single = (p: Part) => {
    const all = [...new Set(p.info.tags.flatMap((t) => t.outcomes))];
    const check = p.info.tags.some((t) => t.role === 'check');
    return all.length === 1 && !check ? all[0] : undefined;
  };
  const lastSingle = body.reduce((last, p, i) => (single(p) !== undefined ? i : last), -1);
  const out: Section[] = [];
  const put = (title: string, part: Part) => {
    const last = out[out.length - 1];
    if (last?.title === title) last.parts.push(part);
    else out.push({ title, parts: [part] });
  };
  // A deck with no outcome tags has nothing to group by: one section.
  let current = lastSingle < 0 ? 'The lecture' : 'Introduction';
  body.forEach((part, i) => {
    const n = single(part);
    const several = part.info.tags.some((t) => t.outcomes.length > 1);
    const check = part.info.tags.some((t) => t.role === 'check');
    if (n !== undefined) current = outcomes[n - 1] ? `${n}. ${mdInline(outcomes[n - 1]).replace(/\.$/, '')}` : `Outcome ${n}`;
    else if (check || (i > lastSingle && !several && lastSingle >= 0)) current = 'Review';
    else if (several && current !== 'Review') current = 'Putting it together';
    put(current, part);
  });
  return { sections: out, references };
}

/** Finishing touches that are easier on the DOM than in the Markdown. */
function polish(main: HTMLElement) {
  // Tables: header cells say they head a column, and a wide table scrolls inside its own box.
  for (const table of main.querySelectorAll('table')) {
    table.querySelectorAll('thead th').forEach((th) => th.setAttribute('scope', 'col'));
    const wrap = document.createElement('div');
    wrap.className = 'ch-table';
    wrap.tabIndex = 0;
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Table');
    table.replaceWith(wrap);
    wrap.append(table);
  }
  // Diagrams: the description a screen reader gets is offered to everyone, under the picture.
  for (const figure of main.querySelectorAll('figure.argmap')) {
    const caption = figure.querySelector('figcaption');
    const text = caption?.textContent?.replace(/^Diagram:\s*/, '').trim();
    figure.querySelector('.argmap-download')?.remove();
    // On a phone a wide diagram scrolls sideways (chapter.css); the keyboard can reach it to scroll.
    (figure as HTMLElement).tabIndex = 0;
    if (!caption || !text) continue;
    // The picture's own label would repeat the description; the words below it are the alternative.
    figure.querySelector('svg')?.setAttribute('aria-label', 'Diagram, described in words below');
    const details = document.createElement('details');
    details.className = 'ch-describe';
    details.innerHTML = `<summary>This diagram in words</summary><p></p>`;
    details.querySelector('p')!.textContent = text;
    caption.replaceWith(details);
  }
  // Where x moves on a slide, the page shows it where it ends up (a caption says where it started): drop the "before" states.
  main.querySelectorAll('figure.groups .fragment.fade-out').forEach((el) => el.remove());
  // Every step of a slide is showing: nothing is a "fragment" on a page.
  main.querySelectorAll('.fragment').forEach((el) => el.classList.remove('fragment'));
  // Pictures the deck still wants are not content.
  main.querySelectorAll('.image-wanted').forEach((el) => el.remove());
  main.querySelectorAll('a[href^="http"]').forEach((a) => a.setAttribute('rel', 'noopener'));
}

function show() {
  if (!path) {
    document.title = `Chapter not found · ${course.title}`;
    root.innerHTML = `<main class="chapter"><h1>Chapter not found</h1><p>There is no lecture called “${esc(deckId)}”. <a href="./">Back to the course</a>.</p></main>`;
    return;
  }
  let references: Reference[] = [];
  try {
    references = Object.values(bibSources).flatMap((src) => parseBibtex(src));
  } catch (error) {
    console.error(error);
  }
  const deck = buildDeck(deckId, sources[path], findLesson, (n) => `diagrams/${deckId}/${n}.png`, references);
  const slides = deck.markdown.split(/^---$/m);
  const parts = slides.map((source, i) => (deck.slideInfo[i] ? readSlide(source, deck.slideInfo[i]) : undefined)).filter((p): p is Part => !!p);
  const [titlePart, ...rest] = parts;
  const { sections: groups, references: refParts } = sections(rest, deck.outcomes);

  const [, code, name] = deck.title.match(/^(\d+[A-Z])\s*·\s*(.+)$/) ?? [undefined, '', deck.title];
  document.title = `${code ? `${code}: ` : ''}${name} · ${course.title}`;
  const links = deckLinks(deckId);
  const used = new Set<string>();
  const idFor = (text: string) => {
    let id = slug(text) || 'section';
    for (let n = 2; used.has(id); n++) id = `${slug(text)}-${n}`;
    used.add(id);
    return id;
  };

  const toc: string[] = [];
  const body = groups
    .map((group) => {
      const groupId = idFor(group.title);
      const items: string[] = [];
      const inner = group.parts
        .map((part) => {
          const id = idFor(part.info.heading);
          items.push(`<li><a href="#${id}">${part.heading}</a></li>`);
          // A question to try alone: its reading holds the answers, so it stays shut until asked for.
          const practice = part.info.questions > 0 && part.info.tags.some((t) => t.role === 'practice' || t.role === 'check');
          const reading = !part.reading.trim()
            ? ''
            : practice
              ? `<details class="ch-answers"><summary>Show the answers and discussion</summary><div class="ch-reading">${part.reading}</div></details>`
              : `<div class="ch-reading">${part.reading}</div>`;
          // A quiet line saying what the slide is for, except where the section's own title already says it.
          const ns = outcomesOf(part.info.tags);
          const label = ns.length === 1 && group.title.startsWith(`${ns[0]}. `) ? null : outcomeLabel(part.info.tags, deck.outcomes);
          return `<section class="ch-part" aria-labelledby="${id}">
            ${label ? `<p class="ch-outcome">${esc(label)}</p>` : ''}
            <h3 id="${id}">${part.heading}</h3>
            ${part.shown.trim() ? `<div class="ch-shown">${part.shown}</div>` : ''}
            ${reading}
          </section>`;
        })
        .join('\n');
      toc.push(`<li><a href="#${groupId}">${group.title}</a><ol>${items.join('')}</ol></li>`);
      return `<section class="ch-section" aria-labelledby="${groupId}"><h2 id="${groupId}">${group.title}</h2>${inner}</section>`;
    })
    .join('\n');

  const refs = refParts.length
    ? `<section class="ch-section" aria-labelledby="references"><h2 id="references">References</h2>${refParts.map((p) => p.shown).join('')}</section>`
    : '';
  if (refs) toc.push('<li><a href="#references">References</a></li>');

  root.innerHTML = `
    <a class="ch-skip" href="#chapter-start">Skip to the chapter</a>
    <div class="chapter">
      <header class="ch-header">
        <p class="ch-course"><a href="./">${esc(course.title)}</a></p>
        <h1>${code ? `<span class="ch-lecture">Lecture ${esc(code)}</span> ` : ''}${mdInline(name)}</h1>
        ${titlePart?.shown.trim() ? `<div class="ch-subtitle">${titlePart.shown}</div>` : ''}
        <p class="ch-byline">${esc(course.author)} · <a href="${esc(course.licenseUrl)}" rel="license">${esc(course.license)}</a></p>
        <p class="ch-links"><a href="${links.slides}">Slides for this lecture</a> · <a href="${links.pdf}">This chapter as a PDF</a></p>
      </header>
      <nav class="ch-toc" aria-labelledby="toc-heading">
        <h2 id="toc-heading">Contents</h2>
        <ol>${toc.join('')}</ol>
      </nav>
      <main id="chapter-start" tabindex="-1">
        ${body}
        ${refs}
      </main>
      <footer class="ch-footer">
        <p>${esc(course.title)} by ${esc(course.author)}. Licensed <a href="${esc(course.licenseUrl)}" rel="license">${esc(course.license)}</a>.</p>
      </footer>
    </div>`;
  polish(root.querySelector('main')!);
  // On paper nothing can be clicked open: answers and diagram descriptions print in full.
  const openAll = () => root.querySelectorAll('details').forEach((d) => (d.open = true));
  if (new URLSearchParams(location.search).has('print')) openAll();
  addEventListener('beforeprint', openAll);
  // The PDF script waits for this.
  void document.fonts.ready.then(() => {
    (window as unknown as { chapterReady: boolean }).chapterReady = true;
  });
}

show();
