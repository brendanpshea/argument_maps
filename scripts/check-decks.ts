/**
 * Does each lecture teach to its stated outcomes? Prints, for every deck in decks/, the table of
 * outcomes (slides that teach, model, practise and check each) and the problems found, with slide
 * numbers. Exits 1 if any deck has an error, unless `--report-only` is given.
 *
 *   npx tsx scripts/check-decks.ts [--report-only]
 */
import { reportDeck } from '../src/diagram/deckReport';
import { loadDecks } from './deckSources';

const reportOnly = process.argv.includes('--report-only');
let errors = 0;
let warnings = 0;

for (const { file, deck } of loadDecks()) {
  const { rows, problems } = reportDeck(deck);
  console.log(`\n${file}  (${deck.slideInfo.filter((s) => !s.generated).length} slides)`);
  if (rows.length) {
    console.log('  outcome  teach model practice check');
    for (const r of rows) {
      const cells = [r.teach, r.model, r.practice, r.check].map((n) => String(n).padStart(5)).join('  ').replace(/^ /, '');
      console.log(`  ${String(r.outcome).padStart(7)}  ${cells}   ${r.text.length > 60 ? `${r.text.slice(0, 59)}…` : r.text}`);
    }
  }
  for (const p of problems) {
    if (p.level === 'error') errors++;
    else warnings++;
    const where = p.slide ? `slide ${p.slide}${deck.slideInfo[p.slide - 1]?.heading ? ` “${deck.slideInfo[p.slide - 1].heading}”` : ''}: ` : '';
    console.log(`  ${p.level.toUpperCase().padEnd(7)} ${where}${p.message}`);
  }
  if (!problems.length) console.log('  no problems');
}
console.log(`\n${errors} error${errors === 1 ? '' : 's'}, ${warnings} warning${warnings === 1 ? '' : 's'}`);
if (errors && !reportOnly) process.exit(1);
