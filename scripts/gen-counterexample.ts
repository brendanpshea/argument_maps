/**
 * Prints the catalog of argument forms and counterexamples to the invalid ones (see src/groups/catalog.ts).
 *
 *   npx tsx scripts/gen-counterexample.ts                  list the forms, and one counterexample to each invalid one
 *   npx tsx scripts/gen-counterexample.ts converse         counterexamples to one form (seeds 1, 2, 3)
 *   npx tsx scripts/gen-counterexample.ts converse 7 5     five of them, from seed 7 (7, 8, 9, 10, 11)
 */
import { FORMS, formById, generateCounterexample } from '../src/groups/catalog';

const [formId, seedArg, countArg] = process.argv.slice(2);

const show = (id: string, seed: number) => {
  const ce = generateCounterexample(id, seed);
  if (!ce) return console.log(`  (seed ${seed}) no counterexample`);
  console.log(`  seed ${seed}:`);
  ce.premises.forEach((p) => console.log(`    ${p}.`));
  console.log(`    Conclusion: ${ce.conclusion}.   <- false`);
};

if (!formId) {
  console.log('Argument forms (V = valid, I = invalid):\n');
  for (const f of FORMS) console.log(`  ${f.valid ? 'V' : 'I'}  ${f.id.padEnd(24)} ${f.name}`);
  console.log('\nOne counterexample to each invalid form:');
  for (const f of FORMS.filter((x) => !x.valid)) {
    console.log(`\n${f.id}: ${f.name}`);
    show(f.id, 1);
  }
} else {
  const form = formById(formId);
  if (!form) {
    console.error(`no form "${formId}"; known: ${FORMS.map((f) => f.id).join(', ')}`);
    process.exit(1);
  }
  console.log(`${form.id}: ${form.name} (${form.valid ? 'valid: no counterexample exists' : 'invalid'})`);
  const first = seedArg ? Number(seedArg) : 1;
  const count = countArg ? Number(countArg) : seedArg ? 1 : 3;
  for (let i = 0; i < count; i++) show(form.id, first + i);
}
