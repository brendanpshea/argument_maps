import { createServer } from 'vite';
import { createRequire } from 'node:module';
const { chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright');
const server = await createServer({ root: '/home/user/argument_maps', server: { port: 5311 } });
await server.listen();
const b = await chromium.launch();
const page = await b.newPage({ viewport: { width: 1280, height: 800 } });
await page.goto('http://localhost:5311/slides.html?deck=04b-counterexamples');
await page.waitForSelector('.reveal .slides > section');
await page.waitForTimeout(1500);
const n = await page.evaluate(() => document.querySelectorAll('.reveal .slides > section').length);
for (let i = 0; i < n; i++) {
  await page.evaluate((k) => { location.hash = `#/${k}`; }, i);
  await page.waitForTimeout(150);
  const has = await page.evaluate(() => !!document.querySelector('.present figure.form-grid'));
  if (!has) continue;
  await page.evaluate(() => document.querySelectorAll('.present .fragment').forEach((f) => f.classList.add('visible')));
  await page.waitForTimeout(400);
  const m = await page.evaluate(() => {
    const t = document.querySelector('.present figure.form-grid table')!.getBoundingClientRect();
    const last = [...document.querySelectorAll('.present figure.form-grid tr')].pop()!;
    const cells = [...last.querySelectorAll('td')].map((c) => c.getBoundingClientRect().bottom);
    const f = document.querySelector('.present figure.form-grid')!.getBoundingClientRect();
    const sec = document.querySelector('.present')!.getBoundingClientRect();
    return { tableBottom: t.bottom, cells, figBottom: f.bottom, secBottom: sec.bottom, h: window.innerHeight };
  });
  console.log(i + 1, JSON.stringify(m));
  await page.screenshot({ path: `/tmp/claude-0/s/367444088462/scratchpad/cx-step/slide-form-${i + 1}.png` });
}
await b.close(); await server.close();
