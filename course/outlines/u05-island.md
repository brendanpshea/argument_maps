# Candor Island: the unit 5 puzzle bank

The practice world of unit 5. Written for the course; the genre (truth-tellers and liars, signs
on doors, inscribed chests) is old and common, but **no puzzle or wording here is taken from
Raymond Smullyan's books or anyone else's**. Writers of the unit's decks and activity take
puzzles from this bank, or write new ones in the same style and check them the same way (every
answer below was checked by trying all the cases).

## The island's rules

- Every islander is a **knight** or a **knave**. Whatever a knight says is true. Whatever a
  knave says is false. You cannot tell them apart by looking.
- The cast, to be used evenly: **Amara**, **Bo**, **Chidi**, **Dalia**, **Emeka**, **Farah**,
  **Goro**, **Hana** (four women, four men). Here names do real work: a puzzle is about who said
  what. Outside puzzles, the course's rule against unneeded names still holds.
- The useful fact behind every puzzle: **an islander is a knight exactly when what they said is
  true.** So "suppose Amara is a knight" lets you write her sentence as true, and "suppose she is
  a knave" lets you write NOT in front of it.
- Tone: light and a little absurd (the island has a ferry, a market, a lighthouse, a bakery that
  is famous for one bun). Never cruel: knaves are not villains, it is just how they talk.

## One speaker, one sentence

"Can't tell" answers are deliberate: students should learn that a puzzle sometimes leaves
something open, as an open branch does.

| # | Operator | Who says what | Answer |
|---|---|---|---|
| 1 | NOT | An islander: "I am a knave." | Impossible. No islander can say it: a knight would be saying something false, a knave something true. |
| 2 | AND | Amara: "Bo and I are both knaves." | Amara is a knave; Bo is a knight. |
| 3 | OR | Chidi: "I am a knave OR Dalia is a knight." | Both are knights. |
| 4 | IF | Emeka: "IF I am a knight THEN Farah is a knight." | Both are knights. (Hard: needs the two rows of the IF table where the antecedent is false. Use only after the table is secure.) |
| 5 | (same kind) | Goro: "Hana and I are the same kind." | Hana is a knight. Goro: can't tell. |
| 6 | NOT | Hana: "Goro is a knave." | They are different kinds. Which is which: can't tell. |
| 7 | NOT, AND | Dalia: "At least one of us two is a knave" (to Bo). That is NOT (both are knights). | Dalia is a knight; Bo is a knave. |
| 8 | AND | Farah: "I am a knight AND Emeka is a knave." | Can't tell much: only "both knights" is ruled out. |
| 9 | IF | Bo: "IF Dalia is a knight THEN I am a knave." | Bo is a knight; Dalia is a knave. |
| 10 | OR | Goro: "Amara is a knight OR I am." | Only "Goro a knave, Amara a knight" is ruled out. |
| 11 | neither… nor | Amara: "Neither Bo nor I is a knight." | The same as puzzle 2 in other words: NOT (P OR Q). |

## Two speakers

| # | Who says what | Answer |
|---|---|---|
| 12 | Chidi: "Dalia is a knave." Dalia: "Chidi and I are both knights." | Chidi is a knight; Dalia is a knave. |

## Signs and chests

- **Two doors (13).** One door hides the island's treasure. A sign on door 1 says: "Both of these
  signs are false." A sign on door 2 says: "The treasure is behind door 1." Answer: sign 1 cannot
  be true (it would call itself false), so it is false; so not both are false; so sign 2 is true:
  door 1.
- **Two storerooms (14).** Each storeroom may hold buns or be empty. The baker says the two signs
  are both true or both false. Sign 1: "At least one of these rooms holds buns." Sign 2: "Room 1
  is empty." Answer: if both were false there would be no buns anywhere and yet room 1 would not
  be empty, which is impossible; so both are true: room 1 is empty and room 2 holds the buns.
- **Three chests (15)**, after the caskets in *The Merchant of Venice* (the inscriptions are
  ours). One chest holds the ring, and exactly one inscription is true. Gold: "The ring is in the
  silver chest." Silver: "The ring is not in this chest." Lead: "The ring is not in this chest."
  Answer: the lead chest.

## From puzzle to tree

The bridge slide in 5A uses puzzle 2, because it needs only the AND rule.

Key: A stands for "Amara is a knight"; B for "Bo is a knight". Her sentence, "Bo and I are both
knaves", is (NOT A) AND (NOT B).

- Suppose Amara is a knight. Then her sentence is true:
  1. A (the supposition)
  2. (NOT A) AND (NOT B) (what she said)
  3. NOT A (from 2)
  4. NOT B (from 2)
  Lines 1 and 3 clash: CLOSED. So Amara is not a knight.
- So Amara is a knave, and her sentence is false: NOT ((NOT A) AND (NOT B)), together with
  NOT A. That branches to NOT NOT A (closes against NOT A) and NOT NOT B, which gives B: Bo is a
  knight. (This half needs a 5B rule, so 5A says it in words and 5B can grow it.)

Puzzle 3 (Chidi) needs NOT (P OR Q) and puzzle 4 needs NOT (IF P THEN Q): both belong to 5B as
trees, though 5A may solve them in words.

## Everyday island arguments for trees

Arguments (not puzzles) set on the island, for worked trees and practice. Writers may add more;
the tree engine checks them.

- IF the red flag is up THEN the ferry stays in port. The red flag is up. So the ferry stays in
  port. (modus ponens)
- IF the bakery has buns left THEN there is a line outside. There is no line outside. So the
  bakery has no buns left. (modus tollens)
- IF the lighthouse lamp is broken THEN the harbor is dark. The harbor is dark. So the lamp is
  broken. (affirming the consequent: a power cut also darkens the harbor)
- IF it is market day THEN the square is crowded. It is not market day. So the square is not
  crowded. (denying the antecedent: a wedding also fills the square)
- The treasure map is in the lighthouse OR in the bakery. It is not in the lighthouse. So it is in
  the bakery. (disjunctive syllogism)
- IF the tide is high THEN the causeway is under water. IF the causeway is under water THEN the
  mail is late. So IF the tide is high THEN the mail is late. (hypothetical syllogism)
- Goro takes the cliff path OR the beach path. IF he takes the cliff path THEN he meets the
  goats. IF he takes the beach path THEN he gets wet feet. So he meets the goats OR gets wet feet.
  (dilemma; answer between the horns: he stays home; by a horn: the tide is out)
