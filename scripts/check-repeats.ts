/**
 * Is any argument, story or topic used in more than one unit? Reads course/topics.yaml (the
 * register of who owns what) and every numbered deck and unit activity, then reports each topic
 * found in a unit that neither owns it nor is allowed a callback. A topic with a `home` (a file
 * prefix such as 02a or u02) is also a repeat anywhere else inside its own unit. Exits 1 on a problem unless
 * `--report-only` is given.
 *
 *   npx tsx scripts/check-repeats.ts [--report-only] [--ledger]
 *
 * `--ledger` also prints what each lecture and activity already uses (main conclusions, cited
 * sources, activity parts): the list to hand to whoever writes the next one.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

type Topic = { id: string; unit?: number; home?: string; also?: (number | string)[]; match: string[] };
const root = join(import.meta.dirname, '..');
const reg = parse(readFileSync(join(root, 'course/topics.yaml'), 'utf8')) as { topics: Topic[]; tired: Topic[] };
const reportOnly = process.argv.includes('--report-only');
const ledger = process.argv.includes('--ledger');

type Source = { file: string; unit: number; text: string };
const sources: Source[] = [];
for (const f of readdirSync(join(root, 'decks')).sort()) {
  const m = /^(\d\d)[ab]-.*\.md$/.exec(f);
  if (m) sources.push({ file: `decks/${f}`, unit: Number(m[1]), text: readFileSync(join(root, 'decks', f), 'utf8') });
}
for (const f of readdirSync(join(root, 'lessons')).sort()) {
  const m = /^u(\d\d)-.*\.yaml$/.exec(f);
  if (m) sources.push({ file: `lessons/${f}`, unit: Number(m[1]), text: readFileSync(join(root, 'lessons', f), 'utf8') });
}

/** Teacher notes may mention other lectures freely; only what students see counts. */
const visible = (text: string) => text.split('\n').filter((l) => !/^Note:/.test(l) && !/^\s*#/.test(l));
const hits = (t: Topic, lines: string[]) => {
  const res = t.match.map((p) => new RegExp(p, 'i'));
  return lines.filter((l) => res.some((r) => r.test(l))).length;
};

let problems = 0;
const used = new Map<string, string[]>();
for (const s of sources) {
  const lines = visible(s.text);
  for (const t of reg.topics) {
    const n = hits(t, lines);
    if (!n) continue;
    used.set(t.id, [...(used.get(t.id) ?? []), `${s.file} (${n})`]);
    const base = s.file.split('/')[1];
    const atHome = t.home ? base.startsWith(t.home) : t.unit === s.unit;
    const callback = (t.also ?? []).some((a) => (typeof a === 'number' ? a === s.unit : base.startsWith(a)));
    if (!atHome && !callback) {
      problems++;
      console.log(`REPEAT  ${s.file}: “${t.id}” belongs to ${t.home ?? `unit ${t.unit}`} (${n} line${n > 1 ? 's' : ''})`);
    }
  }
  for (const t of reg.tired) {
    const n = hits(t, lines);
    if (n) {
      problems++;
      console.log(`TIRED   ${s.file}: stock example “${t.id}” (${n} line${n > 1 ? 's' : ''})`);
    }
  }
}

if (ledger) {
  console.log('\n# Already used: do not use these arguments, sources or topics again\n');
  console.log('## Topics on the register\n');
  for (const t of reg.topics) console.log(`- ${t.id} (${t.home ?? `unit ${t.unit}`}): ${(used.get(t.id) ?? ['not yet used']).join(', ')}`);
  console.log('\n## Stock examples never to use\n');
  for (const t of reg.tired) console.log(`- ${t.id}`);
  for (const s of sources) {
    console.log(`\n## ${s.file}\n`);
    const items = new Set<string>();
    for (const l of s.text.split('\n')) {
      let m: RegExpExecArray | null;
      if ((m = /^C\*?:\s*(.+?)(\s+@\d+)?$/.exec(l))) items.add(`conclusion: ${m[1]}`);
      else if ((m = /^\s{2}- title:\s*"?(.+?)"?$/.exec(l))) items.add(`part: ${m[1]}`);
      for (const c of l.matchAll(/\[@([a-z0-9-]+)/g)) items.add(`source: ${c[1]}`);
    }
    for (const i of items) console.log(`- ${i}`);
  }
}

console.log(`\n${problems} repeated or stock example${problems === 1 ? '' : 's'}`);
if (problems && !reportOnly) process.exit(1);
