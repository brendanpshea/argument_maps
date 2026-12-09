/**
 * Saves each lecture's chapter (chapter.html?deck=<id>&print) as dist/handouts/<id>.pdf,
 * US Letter, using headless Chromium via Playwright. Run after `vite build`:
 *
 *   npx tsx scripts/build-handouts.ts
 *
 * Playwright is not a dependency of this project (CI installs it with `npm install --no-save`).
 * Set PLAYWRIGHT_CHROMIUM_PATH to use an existing Chromium.
 */
import { createReadStream, existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { extname, join, normalize } from 'node:path';

const root = join(import.meta.dirname, '..');
const dist = join(root, 'dist');
const outDir = join(dist, 'handouts');

function fail(message: string): never {
  console.error(`build-handouts: ${message}`);
  process.exit(1);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let chromium: any;
try {
  const name = 'playwright'; // a variable, so the type checker doesn't need the package
  ({ chromium } = await import(name));
} catch {
  try {
    // require() also honours NODE_PATH, which import does not.
    ({ chromium } = createRequire(import.meta.url)('playwright'));
  } catch {
    fail('Playwright not found; run `npm install --no-save playwright@1` and `npx playwright install chromium`.');
  }
}
if (!existsSync(join(dist, 'slides.html'))) fail('dist/slides.html not found; run `npm run build` (or `vite build`) first.');

const types: Record<string, string> = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf',
};
const server = createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  const file = join(dist, path);
  if (!file.startsWith(dist) || !existsSync(file) || !statSync(file).isFile()) {
    res.writeHead(404).end('not found');
    return;
  }
  res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).pipe(res);
});
await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
const port = (server.address() as { port: number }).port;

mkdirSync(outDir, { recursive: true });
const ids = readdirSync(join(root, 'decks')).filter((f) => f.endsWith('.md') && f !== 'README.md').map((f) => f.replace(/\.md$/, ''));
const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined });
let failed = false;
try {
  for (const id of ids) {
    const page = await browser.newPage();
    try {
      const errors: string[] = [];
      page.on('pageerror', (e: Error) => errors.push(e.message));
      await page.goto(`http://127.0.0.1:${port}/chapter.html?deck=${encodeURIComponent(id)}&print`);
      // src/chapter/main.ts sets this once the chapter is built and web fonts have loaded.
      await page.waitForFunction('window.chapterReady === true', undefined, { timeout: 30000 });
      if (errors.length) throw new Error(errors.join('; '));
      const file = join(outDir, `${id}.pdf`);
      await page.pdf({ path: file, format: 'Letter', printBackground: true, preferCSSPageSize: true });
      console.log(`handout: ${file}`);
    } catch (e) {
      failed = true;
      console.error(`build-handouts: ${id}: ${(e as Error).message}`);
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
  server.close();
}
if (failed) process.exit(1);
