/**
 * Builds one SCORM 1.2 package per lesson: dist/scorm/<lesson-id>-scorm12.zip.
 *
 * Each package is a separate Vite build (SCORM_LESSON=<id>) that bundles only that
 * lesson's file and the single-lesson page scorm.html, so other lessons' answers and
 * the slide decks are not in it. Zip writer and manifest are dependency-free.
 *
 *   npx tsx scripts/build-scorm.ts [lesson-id ...]     (default: every lesson)
 */
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative, sep } from 'node:path';
import { deflateRawSync } from 'node:zlib';
import { build } from 'vite';
import { compileLesson } from '../src/lesson/compile';

const root = join(import.meta.dirname, '..');
const outDir = join(root, 'dist', 'scorm');

/** The page the manifest launches (built from scorm.html). */
export const LAUNCH_PAGE = 'scorm.html';

const xml = (s: string) => s.replace(/[<>&"']/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' })[c]!);
const slug = (s: string) => s.replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-+|-+$/g, '');

/** imsmanifest.xml for a single-SCO SCORM 1.2 package. No masteryscore, and no .xsd files shipped (as in the PhilMates packages that run in Brightspace). */
export function manifest(opts: { id: string; title: string; files: string[] }): string {
  const { id, title, files } = opts;
  const fileTags = files.map((f) => `        <file href="${xml(f)}"/>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="${xml(id)}" version="1.2"
  xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2"
  xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd
                      http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd">
  <metadata>
    <schema>ADL SCORM</schema>
    <schemaversion>1.2</schemaversion>
  </metadata>
  <organizations default="ORG-${xml(id)}">
    <organization identifier="ORG-${xml(id)}">
      <title>${xml(title)}</title>
      <item identifier="ITEM-${xml(id)}" identifierref="RES-${xml(id)}" isvisible="true">
        <title>${xml(title)}</title>
      </item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="RES-${xml(id)}" type="webcontent" adlcp:scormtype="sco" href="${LAUNCH_PAGE}">
${fileTags}
    </resource>
  </resources>
</manifest>
`;
}

/* ---- minimal zip writer (deflate) ---- */
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();
function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function dosDateTime(d = new Date()) {
  const time = ((d.getHours() & 31) << 11) | ((d.getMinutes() & 63) << 5) | ((d.getSeconds() / 2) & 31);
  const date = (((d.getFullYear() - 1980) & 127) << 9) | (((d.getMonth() + 1) & 15) << 5) | (d.getDate() & 31);
  return { time: time & 0xffff, date: date & 0xffff };
}

export interface ZipEntry {
  name: string;
  data: Buffer;
}

export function zip(entries: ZipEntry[]): Buffer {
  const { time, date } = dosDateTime();
  const chunks: Buffer[] = [];
  const central: Buffer[] = [];
  let offset = 0;
  for (const { name, data } of entries) {
    const nameBuf = Buffer.from(name, 'utf8');
    const crc = crc32(data);
    const deflated = deflateRawSync(data);
    const store = deflated.length >= data.length; // never grow tiny files
    const method = store ? 0 : 8;
    const body = store ? data : deflated;

    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6); // UTF-8 names
    local.writeUInt16LE(method, 8);
    local.writeUInt16LE(time, 10);
    local.writeUInt16LE(date, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(body.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);
    chunks.push(local, nameBuf, body);

    const cen = Buffer.alloc(46);
    cen.writeUInt32LE(0x02014b50, 0);
    cen.writeUInt16LE(20, 4);
    cen.writeUInt16LE(20, 6);
    cen.writeUInt16LE(0x0800, 8);
    cen.writeUInt16LE(method, 10);
    cen.writeUInt16LE(time, 12);
    cen.writeUInt16LE(date, 14);
    cen.writeUInt32LE(crc, 16);
    cen.writeUInt32LE(body.length, 20);
    cen.writeUInt32LE(data.length, 24);
    cen.writeUInt16LE(nameBuf.length, 28);
    cen.writeUInt32LE(offset, 42);
    central.push(Buffer.concat([cen, nameBuf]));

    offset += local.length + nameBuf.length + body.length;
  }
  const cd = Buffer.concat(central);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(cd.length, 12);
  eocd.writeUInt32LE(offset, 16);
  return Buffer.concat([...chunks, cd, eocd]);
}

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const abs = join(dir, name);
    return statSync(abs).isDirectory() ? walk(abs) : [abs];
  });
}

async function buildPackage(id: string, title: string): Promise<{ file: string; count: number; bytes: number }> {
  const tmp = mkdtempSync(join(tmpdir(), `scorm-${slug(id)}-`));
  try {
    // vite.config.ts reads these when it is loaded, so each build sees its own lesson.
    process.env.SCORM_LESSON = id;
    process.env.SCORM_OUT = tmp;
    await build({ root, logLevel: 'warn' });
    delete process.env.SCORM_LESSON;
    delete process.env.SCORM_OUT;

    const files = walk(tmp).map((abs) => ({ name: relative(tmp, abs).split(sep).join('/'), abs }));
    if (!files.some((f) => f.name === LAUNCH_PAGE)) throw new Error(`${id}: the build produced no ${LAUNCH_PAGE}`);
    const entries: ZipEntry[] = files.map((f) => ({ name: f.name, data: readFileSync(f.abs) }));
    const ident = `ARGMAPS-${slug(id)}`;
    entries.unshift({ name: 'imsmanifest.xml', data: Buffer.from(manifest({ id: ident, title, files: files.map((f) => f.name) }), 'utf8') });
    const buffer = zip(entries);
    const file = join(outDir, `${slug(id)}-scorm12.zip`);
    writeFileSync(file, buffer);
    return { file, count: entries.length, bytes: buffer.length };
  } finally {
    delete process.env.SCORM_LESSON;
    delete process.env.SCORM_OUT;
    rmSync(tmp, { recursive: true, force: true });
  }
}

async function main() {
  const lessonsDir = join(root, 'lessons');
  const all = readdirSync(lessonsDir)
    .filter((f) => /\.ya?ml$/.test(f))
    .map((f) => compileLesson(readFileSync(join(lessonsDir, f), 'utf8'), f, { images: readdirSync(join(lessonsDir, 'images')) }));
  const wanted = process.argv.slice(2);
  const targets = wanted.length ? wanted.map((id) => all.find((l) => l.id === id) ?? Object.assign(new Error(`No lesson "${id}"`), { fatal: true })) : all;
  for (const t of targets) if (t instanceof Error) throw t;
  mkdirSync(outDir, { recursive: true });
  for (const lesson of targets as typeof all) {
    const { file, count, bytes } = await buildPackage(lesson.id, lesson.title);
    console.log(`${lesson.title}: ${relative(root, file)} (${count} files, ${(bytes / 1024).toFixed(0)} KB)`);
  }
  console.log(`${targets.length} SCORM 1.2 package(s) in ${relative(root, outDir)}/`);
}

await main();
