/**
 * Is any argument, story or topic used in more than one unit? Reads course/topics.yaml (the
 * register of who owns what) and every numbered deck and unit activity, then reports each topic
 * found in a unit that neither owns it nor is allowed a callback. A topic with a `home` (a file
 * prefix such as 02a or u02) is also a repeat anywhere else inside its own unit.
 *
 * It also compares every practice item (a deck's questions and passages, an activity's passages
 * and prompts) with those in every other file, and reports pairs that share several distinctive
 * words: two questions about the same thing. This needs no register entry. Exits 1 on a problem unless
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

// --- Practice items: no two questions or passages in different files should be about the same thing.
type Item = { file: string; line: number; text: string; words: Set<string> };
const STOP = new Set(('about above after again against also although always among another because been before being below between both cannot could does doing down during each either else ever every from further have having here hers himself however into itself just least less like many might more most much must neither never none nothing only other others ourselves over same should since some such than that their theirs them themselves then there these they this those through thus under until upon very were what when where which while whom whose will with within without would your yours yourself argument arguments explanation premise premises conclusion reason reasons claim claims unstated passage question answer write draw find which sentence says said tell think true false people person thing things make makes made take takes give gives given going want wants need needs know knows year years time times first second third three four five still back good best better right wrong cover covered test arrow arrows separate shared share step steps intermediate main lecture slide').split(' '));
const stem = (w: string) => w.replace(/(ies)$/, 'y').replace(/(ing|ed|es|s)$/, '');
const wordsOf = (t: string) =>
  new Set(
    t.toLowerCase().replace(/\{\{\w+\|/g, ' ').replace(/[^a-z' -]/g, ' ').split(/[\s-]+/)
      .map((w) => w.replace(/^'+|'+$/g, '')).filter((w) => w.length >= 4 && !STOP.has(w)).map(stem),
  );
const items: Item[] = [];
for (const s of sources) {
  const lines = s.text.split('\n');
  const push = (line: number, text: string) => {
    const words = wordsOf(text);
    if (words.size >= 4) items.push({ file: s.file, line, text: text.replace(/\s+/g, ' ').trim(), words });
  };
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (s.file.endsWith('.md')) {
      if (/^Q:/.test(l)) push(i + 1, l.slice(2));
      else if (/^```passage/.test(l)) {
        let j = i + 1;
        while (j < lines.length && !/^```/.test(lines[j])) j++;
        push(i + 1, lines.slice(i + 1, j).join(' ').replace(/\[\w*(@\d+)?:\s*/g, ' ').replace(/[\]{}]|@\d+/g, ' '));
        i = j;
      }
    } else if (/^\s*(passage|prompt):/.test(l)) {
      const indent = l.search(/\S/);
      let j = i + 1;
      while (j < lines.length && (lines[j].trim() === '' || lines[j].search(/\S/) > indent)) j++;
      push(i + 1, [l.replace(/^\s*\w+:\s*[|>]?-?/, ''), ...lines.slice(i + 1, j)].join(' '));
      i = j - 1;
    }
  }
}
const inFiles = new Map<string, Set<string>>();
for (const it of items) for (const w of it.words) inFiles.set(w, (inFiles.get(w) ?? new Set()).add(it.file));
const seen = new Set<string>();
for (let a = 0; a < items.length; a++) {
  for (let b = a + 1; b < items.length; b++) {
    const x = items[a];
    const y = items[b];
    if (x.file === y.file) continue;
    const shared = [...x.words].filter((w) => y.words.has(w));
    const rare = shared.filter((w) => (inFiles.get(w)?.size ?? 0) <= 2);
    const overlap = shared.length / Math.min(x.words.size, y.words.size);
    if (rare.length >= 3 || overlap >= 0.6) {
      const key = `${x.file}|${y.file}|${rare.slice(0, 3).join(',')}`;
      if (seen.has(key)) continue;
      seen.add(key);
      problems++;
      console.log(`SIMILAR ${x.file}:${x.line} and ${y.file}:${y.line} share: ${(rare.length ? rare : shared).slice(0, 6).join(', ')}`);
      console.log(`        “${x.text.slice(0, 90)}…”\n        “${y.text.slice(0, 90)}…”`);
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
