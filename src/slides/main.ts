import Reveal from 'reveal.js';
import Markdown from 'reveal.js/plugin/markdown';
import Notes from 'reveal.js/plugin/notes';
import 'reveal.js/reveal.css';
import 'reveal.js/theme/white.css';
import './slides.css';
import { buildDeck } from '../diagram/deck';
import { outcomeLabel } from '../diagram/outcomeLabel';
import { course } from '../course/course';
import { parseBibtex, type Reference } from '../diagram/refs';
import { findLesson } from '../lesson/registry';

// Decks are Markdown files in decks/, bundled at build time like lessons.
// (decks/README.md is the authoring guide, not a deck.)
const sources = import.meta.glob(['../../decks/*.md', '!../../decks/README.md'], {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;
// course/refs.bib holds the sources that `[@key]` citations in a deck refer to.
const bibSources = import.meta.glob('../../course/refs.bib', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
let references: Reference[] = [];
try {
  references = Object.values(bibSources).flatMap((src) => parseBibtex(src));
} catch (error) {
  console.error(error);
}
const decks = Object.entries(sources)
  .map(([path, src]) => {
    const id = path.split('/').pop()!.replace(/\.md$/, '');
    // Exported PNGs live next to this page (see scripts/export-diagrams.ts).
    return buildDeck(id, src, findLesson, (n) => `diagrams/${id}/${n}.png`, references);
  })
  .sort((a, b) => a.title.localeCompare(b.title));

const root = document.getElementById('root')!;
const deckId = new URLSearchParams(location.search).get('deck');
const deck = decks.find((d) => d.id === deckId);
const handout = new URLSearchParams(location.search).has('handout');

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

if (!deck) {
  // No deck chosen (or an unknown one): list the decks the way the course home does (course units,
  // then samples), in the same look. The course manifest and the site's stylesheet load only here.
  document.body.classList.add('deck-index');
  void Promise.all([import('../course/course'), import('../ui/course-site.css')]).then(([{ course, deckLinks, deckTitle }]) => {
    document.title = `Slides · ${course.site}`;
    const deckCard = (id: string, label: string, title: string) => {
      const links = deckLinks(id);
      const name = escapeHtml(label ? `${label}: ${title}` : title);
      return `<div class="cs-part">
          ${label ? `<p class="cs-part-label">${escapeHtml(label)}</p>` : ''}
          <h4 class="cs-part-title">${escapeHtml(title)}</h4>
          <p class="cs-actions">
            <a class="cs-button" href="${links.slides}">Present<span class="visually-hidden"> ${name}</span></a>
            <a class="cs-link" href="${links.chapter}">Chapter<span class="visually-hidden"> for ${name}</span></a>
            <a class="cs-link" href="${links.pdf}">PDF<span class="visually-hidden"> of the chapter for ${name}</span></a>
          </p>
        </div>`;
    };
    const withDecks = course.units.filter((u) => u.lectures.some((l) => l.deck));
    const coming = course.units.filter((u) => !u.lectures.some((l) => l.deck));
    const listed = new Set<string | undefined>([...course.units.flatMap((u) => u.lectures.map((l) => l.deck)), ...course.samples.decks]);
    const group = (id: string, heading: string, ids: string[]) =>
      ids.length
        ? `<section aria-labelledby="${id}">
            <h2 id="${id}">${heading}</h2>
            <ul class="cs-deck-list">${ids.map((d) => `<li>${deckCard(d, '', deckTitle(d))}</li>`).join('')}</ul>
          </section>`
        : '';
    root.innerHTML = `
      <div class="course-site">
        <header class="cs-masthead">
          <div class="cs-masthead-text">
            <p class="cs-back"><a href="./">← ${escapeHtml(course.title)}</a></p>
            <h1 id="page-title">Slide decks</h1>
            <p class="cs-lede">The lecture slides, unit by unit. Each lecture is also a chapter: one accessible page with everything on the slides and the students' reading.</p>
          </div>
        </header>
        <main class="cs-main">
          ${deckId ? `<p class="cs-message" role="alert">There is no deck called “${escapeHtml(deckId)}”.</p>` : ''}
          <section aria-labelledby="course-decks">
            <h2 id="course-decks">Course lectures</h2>
            <ol class="cs-deck-units">
              ${withDecks
                .map(
                  (u) => `<li class="cs-deck-unit">
                    <h3><span class="cs-unit-number" aria-hidden="true">${u.number}</span><span><span class="visually-hidden">Unit ${u.number}: </span>${escapeHtml(u.title)}</span></h3>
                    ${u.lectures
                      .map((l, i) => {
                        const label = `Lecture ${u.number}${String.fromCharCode(65 + i)}`;
                        return l.deck
                          ? deckCard(l.deck, label, l.title)
                          : `<div class="cs-part"><p class="cs-part-label">${label}</p><h4 class="cs-part-title">${escapeHtml(l.title)}</h4><p class="cs-coming-note">Coming</p></div>`;
                      })
                      .join('')}
                  </li>`,
                )
                .join('')}
            </ol>
            ${coming.length ? `<p class="cs-coming-list"><strong>Coming:</strong> ${coming.map((u) => `${u.number}. ${escapeHtml(u.title)}`).join(' · ')}</p>` : ''}
          </section>
          ${group('sample-decks', 'Sample slides', course.samples.decks)}
          ${group('other-decks', 'Other decks', decks.filter((d) => !listed.has(d.id)).map((d) => d.id))}
          <div class="cs-hint">
            <p>Press <kbd>S</kbd> during a presentation for speaker notes, <kbd>F</kbd> for full screen, and <kbd>Esc</kbd> for an overview.</p>
            <p>The chapter is one page with everything the slides show and the students' reading; its PDF is built when the site is deployed.
            To save the slides themselves as PDF, add <code>&amp;print-pdf</code> to the address and print.</p>
          </div>
        </main>
        <footer class="cs-footer">
          <p>The mapping tool is open source: <a href="https://github.com/brendanpshea/argument_maps">github.com/brendanpshea/argument_maps</a>.</p>
          <p>For instructors: each activity is also available as a SCORM package for a learning management system.</p>
        </footer>
      </div>`;
  });
} else {
  document.title = deck.title;
  const SLIDE_HEIGHT = 800 * (1 - 0.06);
  /** What each slide is for ("Outcome 2 of 4 · …"), by slide; null for a framing slide. Slides are in the order of deck.slideInfo. */
  const deckLabels = deck.slideInfo.map((info) => outcomeLabel(info.tags, deck.outcomes));
  const GROUPS_MAX_HEIGHT = 420;
  /**
   * Lets a slide's diagram grow into (or shrink to) the slide's free height. A slide whose
   * text would squeeze its only diagram to under 3/4 of its size puts the diagram and the
   * text side by side instead, to use the slide's width.
   */
  const fitDiagram = (slide: Element) => {
    const svgs = [...slide.querySelectorAll<SVGSVGElement>('figure.argmap svg')];
    if (!svgs.length) return;
    // Two maps side by side share the width in proportion to their own widths, so both are
    // drawn at the same scale and the boxes in one are not larger than in the other.
    for (const pair of slide.querySelectorAll<HTMLElement>('.map-pair')) {
      const widths = [...pair.children].map((col) => col.querySelector<SVGSVGElement>('figure.argmap svg')?.viewBox.baseVal.width ?? 0);
      if (widths.every((w) => w > 0)) pair.style.gridTemplateColumns = widths.map((w) => `minmax(0, ${w}fr)`).join(' ');
    }
    const fit = () => {
      for (const svg of svgs) svg.style.maxHeight = '';
      // A few pixels in hand, so rounding never leaves a slide a hair too tall.
      const spare = SLIDE_HEIGHT - 6 - (slide as HTMLElement).offsetHeight;
      // Share the spare (or missing) height among the slide's diagrams.
      const sizes = svgs.map((svg) => svg.clientHeight);
      svgs.forEach((svg, i) => {
        const room = Math.max(160, sizes[i] + spare / svgs.length);
        // A groups picture stays the size it has beside its statements, even on a slide with none.
        svg.style.maxHeight = `${svg.closest('figure.groups') ? Math.min(room, GROUPS_MAX_HEIGHT) : room}px`;
      });
      return { spare, natural: sizes[0] };
    };
    const { spare, natural } = fit();
    const figure = svgs[0].closest('figure')!;
    void natural;
    const squeezed = svgs.length === 1 && !slide.querySelector('.argmap-split, .argmap-stack') && spare < 0;
    if (!squeezed || !figure.parentElement) return;
    // The text is squeezing the map. The map is what the slide is for, so try two layouts that
    // give it more room and keep whichever draws it largest (or leave the slide alone if neither helps):
    //   side by side: the map takes two thirds of the width, the text a narrow column beside it;
    //   stacked: the map takes the full width, the text sits beneath it, small, in two columns.
    // A wide, shallow map does better stacked; a tall one does better side by side.
    const container = figure.parentElement === slide ? figure : figure.parentElement;
    const rest = [...slide.children].filter((el) => el !== container && !/^H[1-3]$/.test(el.tagName) && !el.matches('aside.notes'));
    const isPassage = (el: Element) => el.matches('.passage, blockquote, .credit') || !!el.querySelector('.passage');
    const shown = () => {
      const svg = svgs[0];
      const box = svg.viewBox.baseVal;
      return Math.min(svg.clientWidth / box.width, svg.clientHeight / box.height);
    };
    const plain = shown();
    const order = [...slide.children];
    const home = { parent: figure.parentElement, next: figure.nextSibling };
    const wrap = document.createElement('div');
    const text = document.createElement('div');
    container.replaceWith(wrap);
    const lay = (kind: 'split' | 'stack') => {
      wrap.className = kind === 'split' ? 'argmap-split' : 'argmap-stack';
      text.className = kind === 'split' ? 'argmap-split-text' : 'argmap-stack-text';
      text.append(...rest);
      wrap.replaceChildren(figure, text);
      if (kind === 'split') {
        // A passage the map was drawn from reads first: passage on the left, its map on the right.
        if (text.querySelector('.passage')) {
          wrap.classList.add('passage-first');
          wrap.prepend(text);
        }
      } else {
        // Stacked: the passage stays above its map at full width; only the commentary goes below.
        const before = rest.filter(isPassage);
        if (before.length) {
          const top = document.createElement('div');
          top.className = 'argmap-stack-passage';
          top.append(...before);
          wrap.prepend(top);
        }
      }
      fit();
      return shown();
    };
    const split = lay('split');
    const stack = lay('stack');
    if (Math.max(split, stack) < plain * 1.08) {
      // Neither helps: put everything back where it was.
      home.parent.insertBefore(figure, home.next);
      wrap.remove();
      slide.append(...order);
      fit();
    } else if (split > stack * 1.05) lay('split');
  };

  // The whole deck goes through reveal.js's Markdown plugin: --- separates slides, Note: starts speaker notes.
  // (In handout mode reveal only does the conversion, offscreen; see showHandout.)
  root.innerHTML = `
    <div class="reveal"${handout ? ' id="stage"' : ''}>
      <div class="slides">
        <section data-markdown data-separator="^---$" data-separator-notes="^Note:">
          <textarea data-template></textarea>
        </section>
      </div>
    </div>`;
  // Set the Markdown as text, not HTML: inside a textarea, innerHTML would decode the
  // entities in the rendered diagrams (&quot;, &lt;, &amp;) back into raw characters.
  root.querySelector('textarea')!.textContent = deck.markdown;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /**
   * The title slide (the one with the deck's `# Heading`): the course name above the title, the
   * author and licence below it, and up to three of the deck's own pictures beside it.
   */
  /**
   * Slides are drawn for a wide screen. Held upright, a phone shows them too small to read, so say
   * so once and offer the chapter page, which is the same lecture laid out for a narrow screen.
   */
  const phoneNote = () => {
    if (!deckId || sessionStorage.getItem('slides-phone-note') === 'closed') return;
    const note = document.createElement('div');
    note.className = 'phone-note';
    note.setAttribute('role', 'note');
    note.innerHTML = `<p>Slides are small on a phone. <a href="chapter.html?deck=${encodeURIComponent(deckId)}">Read this lecture as a chapter</a>, or turn your phone sideways.</p><button type="button" aria-label="Close this note">×</button>`;
    note.querySelector('button')?.addEventListener('click', () => {
      sessionStorage.setItem('slides-phone-note', 'closed');
      note.remove();
    });
    document.body.append(note);
  };

  const dressTitleSlide = () => {
    const h1 = document.querySelector('.reveal .slides > section h1');
    const slide = h1?.closest('section');
    if (!h1 || !slide) return;
    slide.classList.add('title-slide');
    const [, lecture, name] = h1.textContent!.match(/^(\d+[A-Z])\s*·\s*(.+)$/) ?? [];
    if (lecture) h1.innerHTML = `<span class="ts-lecture">Lecture ${escapeHtml(lecture)}</span>${escapeHtml(name)}`;
    h1.insertAdjacentHTML('beforebegin', `<p class="ts-course">${escapeHtml(course.title)}</p>`);
    const pictures = [...new Set([...document.querySelectorAll<HTMLImageElement>('.reveal img.sticker')].map((img) => img.getAttribute('src')!))].slice(0, 3);
    slide.insertAdjacentHTML('beforeend', `
      <p class="ts-byline"><strong>${escapeHtml(course.author)}</strong>
        <a href="${escapeHtml(course.licenseUrl)}" rel="license">${escapeHtml(course.license)}</a></p>
      ${pictures.length ? `<div class="ts-pictures" aria-hidden="true">${pictures.map((src) => `<img src="${escapeHtml(src)}" alt="">`).join('')}</div>` : ''}`);
  };

  /** Presenting: the reading isn't on the slide; it goes in the speaker notes after the teacher's note. */
  const readingsToNotes = () => {
    for (const reading of document.querySelectorAll('.reveal .slides .reading')) {
      const slide = reading.closest('section')!;
      let notes = slide.querySelector('aside.notes');
      if (!notes) {
        notes = document.createElement('aside');
        notes.className = 'notes';
        slide.append(notes);
      }
      const label = document.createElement('p');
      label.className = 'students-read';
      label.innerHTML = '<small><strong>Students read:</strong></small>';
      notes.append(label, ...reading.childNodes);
      reading.remove();
    }
  };

  /**
   * Handout: reveal has converted the Markdown (offscreen); take each slide out of it, show it
   * complete at the top of a page with its reading underneath, and throw reveal away. Teacher notes
   * never leave the offscreen copy.
   */
  const showHandout = () => {
    document.body.classList.add('handout');
    const pages = [...document.querySelectorAll('#stage .slides > section')].map((section, i) => {
      const slide = section.cloneNode(true) as HTMLElement;
      slide.removeAttribute('style');
      slide.className = section.classList.contains('title-slide') ? 'present title-slide' : 'present';
      slide.querySelectorAll('aside.notes').forEach((n) => n.remove());
      // Every step and fragment showing (reveal's own `visible` class, so fade-outs finish too).
      slide.querySelectorAll('.fragment').forEach((f) => f.classList.add('visible'));
      const reading = slide.querySelector('.reading');
      reading?.remove();
      const page = document.createElement('article');
      page.className = 'handout-page';
      page.innerHTML = `<div class="slide-box"><div class="reveal"><div class="slides"></div></div></div>
        <div class="reading-text"></div>
        <footer>${escapeHtml(deck.title)} · Slide ${i + 1}${deckLabels[i] ? ` · ${escapeHtml(deckLabels[i]!)}` : ''}</footer>`;
      page.querySelector('.slides')!.append(slide);
      if (reading) page.querySelector('.reading-text')!.append(...reading.childNodes);
      else page.querySelector('.reading-text')!.remove();
      return page;
    });
    Reveal.destroy();
    document.getElementById('stage')!.remove();
    document.documentElement.classList.remove('reveal-full-page');
    root.replaceChildren(...pages);
    const fitAll = () => root.querySelectorAll('.slides > section').forEach((s) => fitDiagram(s));
    void document.fonts.ready.then(() => {
      fitAll();
      // The PDF script waits for this.
      (window as unknown as { handoutReady: boolean }).handoutReady = true;
    });
  };

  /**
   * A quiet line at the bottom of the slide, beside the slide number, that says which outcome the slide is for.
   * It is one element outside the slides (so it changes no slide's layout) that follows the current slide.
   */
  const outcomeLocator = () => {
    const stage = document.querySelector('.reveal');
    const sections = [...document.querySelectorAll('.reveal .slides > section')];
    if (!stage || !deckLabels.some(Boolean) || sections.length !== deck.slideInfo.length) return;
    const line = document.createElement('p');
    line.className = 'outcome-locator';
    stage.append(line);
    const update = () => {
      const label = deckLabels[sections.indexOf(Reveal.getCurrentSlide() as Element)] ?? null;
      line.textContent = label ?? '';
      line.hidden = !label;
    };
    Reveal.on('slidechanged', update);
    update();
  };

  void Reveal.initialize(handout
    ? { embedded: true, hash: false, controls: false, progress: false, keyboard: false, touch: false, transition: 'none', width: 1280, height: 800, margin: 0.06, plugins: [Markdown] }
    : { hash: true, slideNumber: 'c/t', plugins: [Markdown, Notes], width: 1280, height: 800, margin: 0.06,
    // Keep slides as slides on a phone. reveal's scrolling view shrinks each slide to a strip too
    // small to read; phone readers are pointed to the chapter page instead (phoneNote, below).
    scrollActivationWidth: 0,
    // No sliding between slides for people who ask their system for less motion.
    transition: reduceMotion ? 'none' : 'slide',
    backgroundTransition: reduceMotion ? 'none' : 'fade',
    // PDF handouts: one page per slide, showing every step.
    pdfSeparateFragments: false,
  }).then(() => {
    dressTitleSlide();
    if (handout) return showHandout();
    outcomeLocator();
    phoneNote();
    readingsToNotes();
    // reveal.js puts its arrows in an <aside>, a landmark nested inside the page; they're just controls.
    const controls = document.querySelector('.reveal .controls');
    controls?.setAttribute('role', 'none');
    // Size each diagram to the room its slide has left: bigger when the slide is mostly
    // diagram, smaller when text crowds it. (Printing lays out every slide at once.)
    const all = () => document.querySelectorAll('.reveal .slides section');
    const fitAll = () => {
      (new URLSearchParams(location.search).has('print-pdf') ? [...all()] : [Reveal.getCurrentSlide()]).forEach((s) => s && fitDiagram(s));
      Reveal.layout();
    };
    Reveal.on('slidechanged', fitAll);
    void document.fonts.ready.then(fitAll);
    fitAll();
  });
}
