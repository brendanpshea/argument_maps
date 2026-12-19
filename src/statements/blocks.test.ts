import { describe, expect, it } from 'vitest';
import { buildDeck } from '../diagram/deck';
import { casesInvalid, casesRows, parseCases, renderCasesFigure } from './cases';
import { isStatementForm, parseStatementForm, renderStatementFormFigure } from './formBlock';

const FORM = `P: it rained | it did not rain
Q: the street is wet | the street is not wet
form: If P then Q | Q | so: P
tidy: If [P: it rained], then [Q: the street is wet] | [Q: The street is wet] | So [P: it rained]
new: P: Bessie is a whale / Bessie is not a whale | Q: Bessie is a mammal / Bessie is not a mammal
truth: true | true | false`;
const CASES = `P: you pass the theory test | you do not pass
Q: you can book the road test | you cannot book
premises: If P then Q "If you pass the theory test, you can book the road test" @1 | Q @2
so: P @3`;
const cases = (src: string) => {
  const r = parseCases(src);
  expect(r.errors).toEqual([]);
  return r.block!;
};

describe('statement form grid', () => {
  it('is chosen by its letter lines, has three columns revealed one per click, and flags the counterexample', () => {
    expect(isStatementForm(FORM)).toBe(true);
    expect(isStatementForm('A: cats | cat')).toBe(false);
    const { block, errors } = parseStatementForm(FORM);
    expect(errors).toEqual([]);
    const html = renderStatementFormFigure(block!);
    for (const h of ['Logical words marked', 'The form', 'A counterexample']) expect(html).toContain(h);
    expect(html).toContain('<strong class="form-logic">If</strong>');
    expect(html).toContain('<strong class="form-logic">then</strong>');
    expect(html).toContain('<b class="chip-letter">P</b><span class="chip-text">it rained</span>');
    expect(html).toContain('<b class="chip-letter">P</b><span class="chip-text">Bessie is a whale</span>');
    expect(html).toContain('form-truth form-false');
    expect(html).toContain('True premises, false conclusion: a counterexample to the form');
    expect(html).toContain('<th scope="col" class="form-head fragment" data-fragment-index="1">Logical words marked</th>');
    expect(html).toContain('class="form-counter fragment" data-fragment-index="3"');
    expect(html).not.toMatch(/[→∨¬∧]|>[TF]</);
  });
  it('puts "not" on a letter and needs its denial', () => {
    const src = 'P: the butler did it\nQ: the gardener did it\nform: P or Q | Not P | so: Q';
    expect(parseStatementForm(src).errors.join('\n')).toMatch(/needs its denial/);
    const ok = parseStatementForm('P: the butler did it | the butler did not do it\nQ: the gardener did it\nform: P or Q | Not P | so: Q');
    expect(ok.errors).toEqual([]);
    expect(renderStatementFormFigure(ok.block!)).toContain('<b class="chip-letter">not P</b><span class="chip-text">The butler did not do it</span>');
  });
  it('rejects mixing with group letters, a missing or extra letter, and bad new/truth lines', () => {
    expect(parseStatementForm(`A: cats | cat\n${FORM}`).errors.join('\n')).toMatch(/cannot mix/);
    expect(parseStatementForm(FORM.replace('Q: the street is wet | the street is not wet\n', '')).errors.join('\n')).toMatch(/uses Q/);
    expect(parseStatementForm(`${FORM}\nR: extra | not extra`).errors.join('\n')).toMatch(/R is named/);
    expect(parseStatementForm(FORM.replace('true | true | false', 'true | false')).errors.join('\n')).toMatch(/"truth:" has 2/);
    expect(parseStatementForm(`${FORM}\nwords: x`).errors.join('\n')).toMatch(/"words:" was removed/);
    expect(parseStatementForm('P: a | b\nform: If P then Q | so: P').errors.join('\n')).toMatch(/uses Q/);
  });
});

describe('cases table', () => {
  it('has a row per case, struck rows, a computed verdict and click numbers', () => {
    const b = cases(CASES);
    expect(casesRows(b).map((r) => r.kind)).toEqual(['fine', 'out', 'counter', 'out']);
    expect(casesInvalid(b)).toBe(true);
    const html = renderCasesFigure(b);
    expect(html).toContain('1 ·</span> you pass the theory test, and you can book the road test');
    expect(html).toContain('If <span class="chip chip-P">');
    expect(html).toContain('“If you pass the theory test, you can book the road test”');
    expect(html).toContain('Still possible?');
    expect(html).toContain('false: a counterexample');
    expect(html).toContain('The conclusion is false in a case the premises leave open: invalid');
    expect(html).toContain('ruled out');
    expect(html).toContain('fits');
    expect(html).toContain('data-fragment-index="3"');
    expect(html).not.toContain('cases-many');
  });
  it('says valid for elimination and for a chain of three letters (eight cases)', () => {
    expect(casesInvalid(cases('P: a | not a\nQ: b | not b\npremises: P or Q @1 | Not P @2\nso: Q @3'))).toBe(false);
    const chain = cases('P: a | not a\nQ: b | not b\nR: c | not c\npremises: If P then Q | If Q then R\nso: If P then R');
    expect(casesRows(chain)).toHaveLength(8);
    expect(casesInvalid(chain)).toBe(false);
    const html = renderCasesFigure(chain);
    expect(html).toContain('cases-many');
    expect(html).toContain('valid');
    expect(html).not.toContain('data-fragment-index');
  });
  it('verdict: off hides the counterexample wording and verdict; rule: on shows one premise column only', () => {
    const off = renderCasesFigure(cases(`${CASES}\nverdict: off`));
    expect(off).not.toContain('counterexample');
    expect(off).not.toContain('world-verdict');
    const rule = renderCasesFigure(cases('P: a | not a\nQ: b | not b\npremises: P or Q "Either a or b" @1\nrule: on'));
    expect(rule.match(/<th scope="col"/g)).toHaveLength(2);
    expect(rule).not.toContain('Still possible?');
    expect(rule).not.toContain('world-verdict');
    expect(rule.match(/ruled out/g)).toHaveLength(1);
  });
  it('reports errors: unreadable statement, unnamed letter, missing denial, four letters, group letters, rule with more', () => {
    const err = (src: string) => parseCases(src).errors.join('\n');
    expect(err('P: a | not a\npremises: P and Q')).toMatch(/cannot read the statement "P and Q"/);
    expect(err('P: a | not a\npremises: If P then Q')).toMatch(/Q, which has no/);
    expect(err('P: a\nQ: b | not b\npremises: If P then Q')).toMatch(/needs its denial/);
    expect(err('P: a | n\nQ: b | n\nR: c | n\nS: d | n\npremises: If P then Q | R or S')).toMatch(/argument map/);
    expect(err('A: a | n\npremises: P')).toMatch(/world block/);
    expect(err(`${CASES}\nrule: on`)).toMatch(/one premise/);
    expect(err('P: a | n\nQ: b | n\npremises: P\nso: Q\nso: P')).toMatch(/only one "so:"/);
  });
});

describe('in a deck', () => {
  it('renders both blocks and reports their errors with the slide', () => {
    const deck = buildDeck('t', `# T\n\n---\n\n## A\n\n\`\`\`form\n${FORM}\n\`\`\`\n\n---\n\n## B\n\n\`\`\`cases\n${CASES}\n\`\`\`\n\n---\n\n## C\n\n\`\`\`cases\nP: a | n\npremises: If P then Q\n\`\`\`\n`, () => undefined);
    expect(deck.markdown).toContain('class="argmap form-grid"');
    expect(deck.markdown).toContain('class="argmap world cases"');
    expect(deck.errors.map((e) => e.message).join('\n')).toMatch(/cases table 2: .*Q, which has no/);
    expect(deck.errors.length).toBe(1);
  });
});
