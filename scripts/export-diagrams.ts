/**
 * Renders every ```argmap and ```flow diagram in decks/*.md to PNG (and SVG) under
 * dist/diagrams/<deck>/<n>.png, for pasting into other slides, handouts, or an LMS.
 * Fails if any diagram, passage or citation has errors, so a broken one never deploys.
 *
 *   npx tsx scripts/export-diagrams.ts [outDir]
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import { renderDeckDiagram } from '../src/diagram/deck';
import { loadDecks, root } from './deckSources';

const outDir = process.argv[2] ?? join(root, 'dist', 'diagrams');

let failures = 0;
let count = 0;
for (const { file, deck } of loadDecks()) {
  const id = deck.id;
  // Passages and citations are HTML, not diagrams, but their errors stop the build the same way.
  for (const e of deck.errors) {
    failures++;
    console.error(`${file}, slide ${e.slide}:\n  ${e.message}`);
  }
  const dir = join(outDir, id);
  mkdirSync(dir, { recursive: true });
  for (const d of deck.diagrams) {
    if (!d.svg) {
      failures++;
      console.error(`${file}, diagram ${d.index}:\n  ${d.errors.join('\n  ')}`);
      continue;
    }
    // Fragments are for live reveals; the exported image shows the finished diagram.
    const svg = renderDeckDiagram(d, { animate: false })!;
    const png = new Resvg(svg, {
      fitTo: { mode: 'zoom', value: 2 },
      background: '#ffffff',
      font: { loadSystemFonts: true, defaultFontFamily: 'DejaVu Sans' },
    }).render();
    writeFileSync(join(dir, `${d.index}.png`), png.asPng());
    writeFileSync(join(dir, `${d.index}.svg`), svg);
    count++;
  }
}
console.log(`Exported ${count} diagram${count === 1 ? '' : 's'} to ${outDir}`);
if (failures) process.exit(1);
