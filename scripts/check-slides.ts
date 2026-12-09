/**
 * Opens every deck in headless Chromium and reports slides that don't fit or can't be read:
 *
 *   - OVERFLOW: the slide's content is taller than the slide.
 *   - SMALL MAP: a diagram fits only by shrinking until its text is too small to read
 *     (diagrams shrink to fit, so an overfull map slide never shows as an overflow).
 *   - ERROR: a diagram or passage that failed to build.
 *
 *   npm run check:slides                 every lecture deck
 *   npm run check:slides -- 02a 02b      decks whose file name contains one of these
 *   npm run check:slides -- --verbose    also print the size each map is drawn at
 *
 * Starts its own Vite server; needs Playwright (pre-installed in cloud sessions, else
 * `npm install --no-save playwright@1 && npx playwright install chromium`).
 */
import { createRequire } from 'node:module';
import { createServer } from 'vite';
import { loadDecks, root } from './deckSources';

const SLIDE_HEIGHT = 800 * (1 - 0.06);
/** Diagram text is drawn at 14px; below this scale it is under about 10px on a 1280-wide slide. */
const MIN_MAP_SCALE = 0.7;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let chromium: any;
try {
  const name = 'playwright';
  ({ chromium } = await import(name));
} catch {
  try {
    ({ chromium } = createRequire(import.meta.url)('playwright'));
  } catch {
    console.error('check-slides: Playwright not found; run `npm install --no-save playwright@1` and `npx playwright install chromium`.');
    process.exit(1);
  }
}

const verbose = process.argv.includes('--verbose');
const wanted = process.argv.slice(2).filter((a) => !a.startsWith('-'));
const decks = loadDecks()
  .map(({ file }) => file.replace(/\.md$/, ''))
  .filter((id) => (wanted.length ? wanted.some((w) => id.includes(w)) : /^\d/.test(id)));

const server = await createServer({ root, logLevel: 'silent', server: { port: 0, strictPort: false } });
await server.listen();
const address = server.httpServer?.address();
const port = typeof address === 'object' && address ? address.port : 5173;
const browser = await chromium.launch();
let problems = 0;

for (const id of decks) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  await page.goto(`http://localhost:${port}/slides.html?deck=${id}`);
  await page.waitForSelector('.reveal .slides > section');
  await page.waitForTimeout(1200);
  const total: number = await page.evaluate(() => document.querySelectorAll('.reveal .slides > section').length);
  const lines: string[] = [];
  for (let i = 0; i < total; i++) {
    await page.evaluate((n: number) => {
      location.hash = `#/${n}`;
    }, i);
    await page.waitForTimeout(120);
    // Show every click's content, then let the diagram refit.
    await page.evaluate(() => {
      document.querySelectorAll('.present .fragment').forEach((f) => f.classList.add('visible'));
      window.dispatchEvent(new Event('resize'));
    });
    await page.waitForTimeout(450);
    const info = await page.evaluate(() => {
      const s = document.querySelector<HTMLElement>('.reveal .slides > section.present')!;
      const scales = [...s.querySelectorAll<SVGSVGElement>('figure.argmap svg')].map((svg) => {
        const box = svg.viewBox.baseVal;
        return box && box.height ? Math.min(svg.clientHeight / box.height, svg.clientWidth / box.width) : 1;
      });
      return {
        title: s.querySelector('h1,h2')?.textContent ?? '',
        height: Math.max(s.scrollHeight, s.offsetHeight),
        errors: s.querySelectorAll('.argmap-error').length,
        scale: scales.length ? Math.min(...scales) : 1,
      };
    });
    const flags: string[] = [];
    if (info.errors) flags.push('ERROR (a diagram or passage failed to build)');
    if (info.height > SLIDE_HEIGHT + 1) flags.push(`OVERFLOW by ${Math.round(info.height - SLIDE_HEIGHT)}px`);
    if (info.scale < MIN_MAP_SCALE) flags.push(`SMALL MAP (drawn at ${Math.round(info.scale * 100)}% size: cut text from the slide or simplify the map)`);
    if (verbose && info.scale !== 1) lines.push(`  slide ${i + 1}: map drawn at ${Math.round(info.scale * 100)}%, height ${Math.round(info.height)}`);
    if (flags.length) lines.push(`  slide ${i + 1} “${info.title}”: ${flags.join('; ')}`);
  }
  problems += lines.filter((l) => /OVERFLOW|SMALL MAP|ERROR/.test(l)).length;
  console.log(`${id}  (${total} slides)\n${lines.length ? lines.join('\n') : '  no problems'}\n`);
  await page.close();
}

await browser.close();
await server.close();
console.log(`${problems} slide${problems === 1 ? '' : 's'} with problems`);
process.exit(problems ? 1 : 0);
