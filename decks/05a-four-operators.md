# 5A · Four operators and a first tree

<!-- outcome: none -->

Unit 5: NOT, AND, OR, IF

Note: 75 minutes. Knights and knaves, the harder puzzle, outcomes, why four words 6 · statements, letters, possible worlds 8 · NOT, AND and the "suppose" move, OR and Chidi, Try-it 14 · the promise, the IF table, reading IFs, the converse, other ways to say IF, parentheses and the main operator, Try-it 15 · validity, what a tree is, how to grow a tree, the four rules, closing and open paths, a whole tree, Amara's tree 15 · the three-step test, forms, the four named forms each with its tree, the table of names, Try-it 15 · close 2. The deck doubles as the textbook chapter, so it is longer than you will show: slides marked "Reference" can be left for the reading. Students arrive from unit 4 with valid, invalid, counterexample, finding the form, and Bessie the cow. Notation (the instructor's): operators in capitals; letters for whole statements with a key every time; parentheses; T and F; no other symbols and no arrows. Truth tables define the operators; trees test arguments. Practice is set on Candor Island, where knights say only true things and knaves only false ones, an old genre made famous by Raymond Smullyan; no puzzle or wording of his is used. The island's facts are fixed: Amara, Goro and Hana are knaves; Bo, Chidi, Dalia, Emeka and Farah are knights (`course/worlds.yaml`). Everyday examples are nameless and are referred to by subject (the rain argument, the lost-bag argument, the water-bill argument, the law-degree argument).

---

## Knights and knaves

<!-- outcome: none -->

<!-- .slide: class="compact" -->

<img class="sticker" src="deck-images/u05/island.png" alt="A cartoon island with a lighthouse on a point, a harbor with a ferry, a market and a bakery with a bun on its sign">

Everyone on Candor Island is a **knight**, who says only true things, or a **knave**, who says only false things.

You step off the ferry beside the lighthouse.

> **Goro:** "This island has no lighthouse."
>
> **Farah:** "Goro is a knave."

Q: Which kind of islander is each speaker?

<p class="fragment">You can see the lighthouse, so Goro's sentence is false: <strong>Goro is a knave</strong>. So Farah's sentence is true: <strong>Farah is a knight</strong>.</p>

<p class="fragment"><strong>What this shows:</strong> once you know whether a sentence is true, you know what kind of islander said it.</p>

Reading:
Welcome to Candor Island, where this unit's practice happens. The island has one rule. Every islander is one of two kinds. A **knight** says only true things, every time. A **knave** says only false things, every time. Knaves are not villains; it is just how they talk. The trouble is that you cannot tell the two kinds apart by looking.

You step off the ferry right beside the lighthouse. Goro tells you, "This island has no lighthouse." You can see the lighthouse with your own eyes, so his sentence is false. Only a knave says false things, so **Goro is a knave**. Then Farah says, "Goro is a knave." You have just worked out that this is true. Only a knight says true things, so **Farah is a knight**.

Both answers came the same way: first decide whether the sentence is true, then the rule of the island tells you who said it. Here you could check the first sentence by looking at the lighthouse, and the second by using the first answer. The next slide takes that help away.

What this shows: once you know whether a sentence is true, you know what kind of islander said it.

Note: Three minutes. Let students answer before each click. The island, its rule and both puzzles are written for the course (the genre credit is to Smullyan [@smullyan-1978]: inspiration only). Goro and Farah are fixed this way for the rest of the unit.

---

## A harder puzzle

<!-- outcome: none -->

<img class="sticker" src="deck-images/u05/look-alikes.png" alt="Two knights in identical armor on a dock, waving: there is no telling them apart">

Now there is nothing to check by looking. Amara and Bo look exactly alike, as knights and knaves always do.

> **Amara:** "Bo and I are both knaves."

Q: Which kind is each of them? Write down your answers and your reasons.

Guessing is easy. Being **sure** is harder.

**How can you work out, step by step and for certain, what must be true, given what people have told you?**

Reading:
This slide gives a puzzle you probably cannot settle in your head, and it ends with the question the whole lecture answers. In the lighthouse puzzle you could check a sentence against the world: you could see the lighthouse. Here you cannot. Amara says, "Bo and I are both knaves." Nothing you can see tells you whether that is true, and Amara and Bo look exactly alike, as knights and knaves always do.

Write down what you think Amara and Bo are, and why, before going on. Many people answer quickly ("she says she's a knave, so she is one"), and then find they cannot say whether Bo is a knight or a knave, or why. The puzzle is solved a few slides from now, once we have the exact meaning of the word "and".

The lecture's question is broader than the island. Whenever you read a contract, a rule, a set of instructions or an argument in the news, you are working out what must be true given what you have been told. This lecture gives four small words exact meanings, and then a way of writing your reasoning down so that every step can be checked.

Note: Two minutes. Collect a few answers and keep them for the slide "Suppose, follow, look for a contradiction". The lecture's question uses no term the lecture has yet to teach. Amara's puzzle is bank puzzle 2 (`course/outlines/u05-island.md`), checked by trying all four cases: only "Amara a knave, Bo a knight" fits.

---

## What you will be able to do

<!-- outcomes -->
<!-- outcome: none -->

1. **Read** the four truth tables: say when a NOT, AND, OR or IF…THEN statement is true.
2. **Translate** English into operators: letters, a key, NOT, AND, OR, IF…THEN and parentheses.
3. **Grow** a truth tree with the four basic rules.
4. **Test** an argument with a tree, and name the four forms with IF.

Reading:
These four outcomes are what the lecture is for. First come four small words, **NOT**, **AND**, **OR** and **IF…THEN**, which logicians call **operators**. Each gets an exact meaning from a small table. Next you learn to put English sentences into these operators, with letters, a key and parentheses. Then comes the method of this unit, the **truth tree**, which is the way you will solve Amara's puzzle, written down. Last, you use trees to test arguments, and four common kinds of argument with IF get their standard names. As always, you see each idea first, then worked examples, and only then a question to try alone. The "Check yourself" slide at the end has one question for each outcome.

Note: Thirty seconds.

---

## Why four small words

<!-- outcome: 1 teach -->

<!-- .slide: class="compact" -->

Many arguments stand or fall on four small words: **not**, **and**, **or**, **if**.

| An argument | The small words it turns on |
|---|---|
| "If the milk smells sour, it has gone bad. It smells sour. So it has gone bad." | if |
| "The package is at the front desk or still on the truck. It isn't at the desk. So it's on the truck." | or, not |
| "This blender isn't both cheap and good. It's cheap. So it isn't good." | not, and |

Unit 4 tested words about groups (all, some, no) with circles. These four join **whole statements**.

**The plan:** define each word exactly, with a table; then test arguments with a tree. This lecture tests the milk argument; the other two need rules from the next lecture.

Reading:
This slide says why the lecture spends so long on four little words. Look at the three arguments. Whether each conclusion follows has nothing to do with milk, packages or blenders. It depends on how the small words join the statements: "if… then", "or", "not", "and". Swap in different content and keep those words, and the conclusion follows just as well, or just as badly.

In unit 4 you studied arguments about groups, built with **all**, **some** and **no**, and you tested them with circles. The four words here work differently: they join whole statements ("the milk smells sour", "it has gone bad") into bigger statements. They need their own tools.

The plan has two halves. In the first half, each word gets an exact meaning, given by a small table that shows when a statement made with it is true and when it is false. In the second half, you use those meanings to test arguments with a **truth tree**. By the end of this lecture you will be able to test the milk argument and name its form (on the slide "Modus ponens"). The other two arguments need three more tree rules, which come in the next lecture.

Note: One minute. Do not settle the three arguments now: the first is the form named modus ponens later in the lecture; the second is lecture 5B's disjunctive syllogism; the third is valid too (5B's NOT AND rule). All written for the course.

---

## Statements

<!-- outcome: 2 teach -->

A **statement** is a sentence that is either true or false, even if nobody knows which.

| Statements | Not statements |
|---|---|
| The bus is late. | Is the pizza here yet? *(a question)* |
| Rent is due on the first of the month. | Feed the cat. *(a command)* |
| My phone is at 5 percent. | What a game! *(an exclamation)* |
| There was once life on Mars. | |
| Goro is a knave. | |

The four operators work on true and false, so only statements can go into them.

Reading:
Before the four words, we need to be clear about what they join. They join **statements**. A statement is a sentence that is either true or false. It does not matter whether anyone knows which: "There was once life on Mars" is a statement: it is either true or false, though nobody yet knows which. "The bus is late", "Rent is due on the first of the month", "My phone is at 5 percent" and "Goro is a knave" are statements too. On the island, every sentence anyone says is a statement, which is why knights and knaves make sense at all.

Some sentences are not statements. A question ("Is the pizza here yet?") asks for information; it is not true or false. A command ("Feed the cat") tells someone what to do; you can obey it or not, but it is not true or false. An exclamation ("What a game!") expresses a feeling.

Why it matters: each operator is defined by what it does to true and false. "NOT feed the cat" makes no sense, because "feed the cat" was never true or false in the first place. So everything that goes into an operator must be a statement.

Note: A rule slide: the definition, examples, non-examples, the reason. If asked about opinions ("Pizza is the best food"): treat them as statements for this unit; whether they are true is someone else's argument.

---

## Letters and a key

<!-- outcome: 2 teach -->

<!-- .slide: class="compact" -->

A **letter** stands for a whole statement. A **key** says which statement each letter stands for.

**Why:** a long sentence becomes one letter, and with the content out of the way you can see the pattern of the small words that join statements (as with groups in unit 4).

| Key | English | With letters |
|---|---|---|
| **M**: the milk has gone bad | "The milk has gone bad." | M |
| **G**: Goro is a knight | "Goro is a knight." | G |
| **B**: the bus is late | "The bus is late." | B |

- The key gives the **plain** statement, with no "not" in it. (How to write "not" comes in two slides.)
- The same statement always gets the same letter. **P** and **Q** stand for any statements at all.
- T and F are never used as letters: they will mean **true** and **false**.

Reading:
This slide sets up the notation for the rest of the unit. In lecture 4B you found the form of an argument by keeping its logical words and putting a letter in place of each piece of content. Here the content is a whole statement, so a **letter** now stands for a **whole statement**, and a **key** says which one, every time, so that nobody has to guess.

There are two reasons to do this. The first is length: "the milk has gone bad" is five words, and M is one. The second matters more. Once the content is out of the way, you can see the pattern of small words that holds a sentence together, and that pattern is what decides whether an argument works.

The table gives three examples. "The milk has gone bad" is just M. On the island we choose a letter that reminds us of the person: G for "Goro is a knight". "The bus is late" is B. Three habits. The key always gives the plain statement, with no "not" in it; when a sentence says "not", the NOT is written as an operator, as the slide after next shows. The same statement always gets the same letter. And T and F are never used as letters, because in a moment they will stand for "true" and "false". When we state a general rule we use **P** and **Q**, which stand for any statements at all.

Note: Any capital letter except T and F is allowed; initials on the island, P and Q for rules. Operators are always in capitals so they stand out from the letters.

---

## Possible worlds

<!-- outcome: 1 teach -->

<!-- .slide: class="compact" -->

Before you know whether a statement is true, both are possible. A **possible world** is one complete way things could be, as far as the statements in question go. We list every one so that later we can ask: could the premises all be true while the conclusion is false?

- One statement gives **2** possible worlds: it is true (**T**) or false (**F**).
- Two statements give **4**: each of the 2 ways for the first goes with each of the 2 ways for the second.

**R**: it rains today. **C**: the game is canceled.

| Row | R | C | This possible world, in words |
|:---:|:---:|:---:|---|
| 1 | T | T | it rains, and the game is canceled |
| 2 | T | F | it rains, and the game is not canceled |
| 3 | F | T | it does not rain, and the game is canceled |
| 4 | F | F | it does not rain, and the game is not canceled |

Each **row** is one possible world. The rows always come in this order: TT, TF, FT, FF.

Reading:
This slide introduces the idea every table in the unit is built on: the **possible world**. This morning you do not know whether it will rain today. Both are possible. Each complete way things could turn out is called a possible world. With one statement, R ("it rains today"), there are two possible worlds: one where R is true, written **T**, and one where R is false, written **F**.

Add a second statement, C ("the game is canceled"). Now there are four possible worlds, because each of the two ways for R can go with each of the two ways for C: rain and canceled, rain and not canceled, no rain and canceled, no rain and not canceled. Those four are every combination there is. Nothing else could happen, as far as these two statements go. We list them all for a reason that comes later in the lecture: to test an argument, we will ask whether any possible world makes its premises true and its conclusion false.

The table lists the four worlds, one per **row**. Read a row across, in English: row 2 says "R is T and C is F": in this world it rains, and the game is not canceled. Row 3 says it does not rain, and the game is canceled anyway (perhaps the other team could not come). The rows always come in the same order, TT, TF, FT, FF, so that "row 2" means the same world in every table in this course. Every table in this unit has one letter (two rows) or two letters (four rows).

Note: Read rows 2 and 3 aloud in English; then ask a student to read row 4. "Possible world" is the philosophers' phrase; "case" (unit 4) means the same.

---

## NOT, and the first truth table

<!-- outcome: 1 teach -->

**NOT** flips a statement. **NOT P** is true exactly when P is false.

| English | Key | With letters |
|---|---|---|
| "The store is not open." | **S**: the store is open | NOT S |
| "I didn't lock the door." | **D**: I locked the door | NOT D |
| "Goro is a knave." | **G**: Goro is a knight | NOT G |

A **truth table** lists the possible worlds and adds a column: is the new statement T or F in each one?

| Row | S | NOT S |
|:---:|:---:|:---:|
| 1 | T | <span class="fragment" data-fragment-index="1">F</span> |
| 2 | F | <span class="fragment" data-fragment-index="1">T</span> |

Reading:
The first operator is the simplest, and it comes with the first truth table. **NOT** flips a statement from true to false, or from false to true. If S is "the store is open", then NOT S says the opposite: "the store is not open". If D is "I locked the door", then "I didn't lock the door" is NOT D. Notice that the key always gives the plain statement, without the "not"; the NOT is written with the operator.

On the island, NOT does a special job. (G is the letter for "Goro is a knight" from the last slide.) Every islander is exactly one kind, so being a knave is the same as not being a knight. With G for "Goro is a knight", "Goro is a knave" is NOT G. We never need a separate letter for "knave".

A **truth table** is the list of possible worlds from the last slide, with one more column: whether a new statement is true or false in each world. NOT S has one letter, so two rows (click 1). In row 1, S is T: the store is open, so "the store is not open" is F. In row 2, S is F, so NOT S is T. That is all NOT does.

Note: Ask "if the store is open, is 'the store is not open' true?" before the click.

---

## AND

<!-- outcome: 1 teach -->

<!-- .slide: class="compact" -->

**P AND Q** is true when **both** parts are true. If either part is false, it is false.

| English | Its two parts (both claimed) |
|---|---|
| "The rent is paid and the lights are on." | the rent is paid; the lights are on |
| "It's sunny but cold." *("but" works as AND)* | it's sunny; it's cold |
| "Bo is a knight and Farah is a knight." | Bo is a knight; Farah is a knight |

**R**: the rent is paid. **L**: the lights are on.

| Row | R | L | R AND L |
|:---:|:---:|:---:|:---:|
| 1 | T | T | <span class="fragment" data-fragment-index="1">**T**</span> |
| 2 | T | F | <span class="fragment" data-fragment-index="1">F</span> |
| 3 | F | T | <span class="fragment" data-fragment-index="1">F</span> |
| 4 | F | F | <span class="fragment" data-fragment-index="1">F</span> |

<p class="fragment"><strong>AND is true in exactly one row:</strong> row 1, where both parts are true.</p>

Reading:
The second operator is **AND**, and this slide gives its meaning in words, three examples, and its table. An AND statement makes two claims at once, so it is true only when both claims are true. "The rent is paid and the lights are on" is true if the rent is paid and the lights are on, and false if either one fails.

English often says AND with other words. "It's sunny but cold" makes two claims, it is sunny and it is cold, and it is true exactly when both are true. "But", "although" and "yet" add a note of contrast, but as far as true and false go they work like AND. On the island, "Bo is a knight and Farah is a knight" is B AND R, with B for "Bo is a knight" and R for "Farah is a knight" (not F, which means false).

Now the table, with R for "the rent is paid" and L for "the lights are on". There are two letters, so four rows, in the usual order. Read each row across (click 1). Row 1: rent paid, lights on: the AND is true. Row 2: rent paid, lights off: false, because one part fails. Row 3: rent not paid, lights on: false. Row 4: neither: false. So **an AND is true in exactly one row**, row 1.

Note: Say the slogan aloud: "AND is true in one row." If students object that "but" means more than "and": agree, and say the extra is tone, not truth.

---

## Suppose, follow, look for a contradiction

<!-- outcome: 1 teach -->

> **Amara:** "Bo and I are both knaves."

Nothing can be checked by looking. But one fact helps: a knight's sentence is true, and a knave's is false. So **an islander is a knight exactly when what they said is true.**

**The move:**

1. **Suppose** an answer (say, "Amara is a knight").
2. **Follow** what it forces (then her sentence is true).
3. **Look for a contradiction.** A **contradiction** is a statement and its NOT, both true at once. That cannot happen, so the supposition that led to it is false.

Reading:
This slide names the move that the whole unit is built on, and the next slide uses it to solve Amara's puzzle. The puzzle was hard because nothing could be checked by looking. But one fact about the island helps. A knight's sentences are all true and a knave's are all false, so an islander is a knight exactly when what they said is true. That lets us reason without looking: if we suppose Amara is a knight, we may treat her sentence as true; if we suppose she is a knave, we may treat it as false.

The move has three steps. **Suppose** an answer. **Follow** what it forces, using the meanings of the small words. **Look for a contradiction**: a statement and its NOT, both true at once, such as "Amara is a knight" and "Amara is a knave". Nothing can be both, so if a supposition leads to a contradiction, the supposition is false, and the other answer must be right.

Note: Go back to the answers collected on "A harder puzzle". Board: "SUPPOSE. FOLLOW. CONTRADICTION?" Leave it up all lecture: a tree is this move written down.

---

## AND at work: Amara's puzzle

<!-- outcome: 1 model -->

> **Amara:** "Bo and I are both knaves."

Her sentence is an **AND** of two parts: "Amara is a knave" AND "Bo is a knave".

<div class="fragment">

| Suppose Amara is… | then her AND is… | so… |
|---|---|---|
| a **knight** | true: both parts true | she is a knave. **Contradiction.** |
| a **knave** | false: at least one part false | "I am a knave" is true, so the false part must be "Bo is a knave": **Bo is a knight**. |

</div>

<p class="fragment"><strong>What this shows:</strong> Amara is a knave and Bo is a knight. One false part was enough to make her AND false.</p>

Reading:
This slide solves the harder puzzle from the start of the lecture with the move from the last slide and the meaning of AND. Amara's sentence makes two claims joined by AND: "Amara is a knave" and "Bo is a knave".

**Suppose Amara is a knight** (click 1, first row). Then her sentence is true. It is an AND, so both parts are true: she is a knave, and Bo is a knave. But we supposed she is a knight. Contradiction. So she is not a knight: **Amara is a knave**.

**So Amara is a knave** (second row). Then her sentence is false. An AND is false when at least one part is false. Her own part, "I am a knave", is true: we just found that out. So the false part must be the other one, "Bo is a knave". Bo is not a knave: **Bo is a knight**. In the AND table, with P for "Amara is a knave" and Q for "Bo is a knave", this is row 2: P true, Q false, so the AND is false, as a knave's sentence must be.

What this shows: Amara is a knave and Bo is a knight. Her AND was false because one of its parts was false, and one false part is enough to make an AND false.

Note: Bank puzzle 2, checked by trying all four cases. Amara and Bo stay this way for the rest of the unit.

---

## OR

<!-- outcome: 1 teach -->

<!-- .slide: class="compact" -->

**P OR Q** is true when **at least one** part is true, maybe both. It is false only when both parts are false.

| English | Its two parts (at least one claimed) |
|---|---|
| "The soup has onions or garlic." | the soup has onions; the soup has garlic |
| "The bus is late or I missed it." | the bus is late; I missed it |
| "Chidi is a knight or Dalia is a knight." | Chidi is a knight; Dalia is a knight |

**L**: the bus is late. **M**: I missed it.

| Row | L | M | L OR M |
|:---:|:---:|:---:|:---:|
| 1 | T | T | <span class="fragment" data-fragment-index="1">T</span> |
| 2 | T | F | <span class="fragment" data-fragment-index="1">T</span> |
| 3 | F | T | <span class="fragment" data-fragment-index="1">T</span> |
| 4 | F | F | <span class="fragment" data-fragment-index="1">**F**</span> |

<p class="fragment"><strong>OR is false in exactly one row:</strong> row 4. Row 1 is true: in this course, OR allows both.</p>

Reading:
The third operator is **OR**. An OR statement claims that at least one of its parts is true. "The soup has onions or garlic" is true if it has onions, or garlic, or both. "The bus is late or I missed it" is true if at least one of those happened. On the island, "Chidi is a knight or Dalia is a knight" is C OR D, with C and D for "Chidi is a knight" and "Dalia is a knight".

The table, with L for "the bus is late" and M for "I missed it" (click 1). Row 1: the bus is late and I missed it anyway: the OR is true. Row 2: late, and I did not miss it: true. Row 3: not late, and I missed it: true. Row 4: not late, and I did not miss it, so I should be on it: the OR is false. So **an OR is false in exactly one row**, when both parts are false. Compare AND, which was *true* in exactly one row.

Look again at row 1. When both parts are true, the OR is still true. A soup with onions *and* garlic has not made "onions or garlic" false. This "at least one, maybe both" OR is the one the course always means. Sometimes English means "one or the other, but not both", as when a sandwich comes with soup or salad. Then say it in full: "at least one, and not both". A later slide shows how to write that with parentheses.

Note: Slogan: "OR is false in one row." The exclusive "or" is said in words here and written with parentheses on "The main operator, and how to translate".

---

## OR at work: Chidi's puzzle

<!-- outcome: 1 model -->

> **Chidi:** "I am a knave OR Dalia is a knight."

Same move. New: an OR is false only when **both** parts are false.

<div class="fragment">

| Suppose Chidi is… | then his OR sentence is… | so… |
|---|---|---|
| a **knave** | false: both parts false | "I am a knave" is false, so he is a knight. **Contradiction.** |
| a **knight** | true: at least one part true | "I am a knave" is false, so the other part is true: **Dalia is a knight**. |

</div>

<p class="fragment"><strong>What this shows:</strong> Chidi and Dalia are both knights.</p>

Reading:
This slide uses the same move on a puzzle with OR. What is new is the meaning of OR: it is false only when both parts are false, and true when at least one part is true.

**Suppose Chidi is a knave** (click 1, first row). Then his sentence is false, so both of its parts are false. The first part, "I am a knave", is false, which means Chidi is not a knave: he is a knight. That contradicts the supposition. So **Chidi is a knight**.

**So Chidi is a knight** (second row). Then his sentence is true, so at least one part is true. The first part, "I am a knave", is false, because he is a knight. So the true part must be the second one: **Dalia is a knight**.

Compare Amara's puzzle. There, one false part was enough to make her AND false. Here, one true part is enough to make Chidi's OR true, and it takes two false parts to make it false. AND and OR are mirror images.

What this shows: Chidi and Dalia are both knights. Supposing Chidi a knave made both parts of his OR false, which contradicted itself; as a knight, his OR needed a true part, and only Dalia's could be.

Note: Bank puzzle 3, checked by trying all four cases (only "both knights" fits).

---

## Try it: three island puzzles

<!-- outcome: 1 practice -->

Do: Suppose each kind in turn, follow what it forces, and look for a contradiction. What kind is each islander?

Q: **Hana:** "I am a knave AND Goro is a knight."

Q: **Emeka:** "I am a knave OR Goro is a knave."

Q: **Bo:** "Hana is a knave." (Use your answer to the first puzzle.)

Reading:
This practice uses the "suppose" move with NOT, AND and OR, as on the last few slides. Do all three before reading on.

(1) **Hana is a knave, and Goro is a knave.** Suppose Hana is a knight: then her AND is true, so both parts are true, and the first part says she is a knave. Contradiction. So Hana is a knave, and her sentence is false: at least one part is false. The first part, "I am a knave", is true. So the second part is the false one: Goro is not a knight. He is a knave, which agrees with the lighthouse puzzle.

(2) **Emeka is a knight, and Goro is a knave.** Suppose Emeka is a knave: then his OR is false, so both parts are false, including "I am a knave". Contradiction. So Emeka is a knight, and his OR is true. Its first part is false, so its second part is true: Goro is a knave. This is Chidi's puzzle with new names.

(3) **Bo is a knight.** From puzzle 1, Hana is a knave, so Bo's sentence is true, and only a knight says true things. (On its own, without puzzle 1, Bo's sentence would leave both possibilities open: suppose he is a knight, and Hana is a knave; suppose he is a knave, and Hana is a knight. Neither supposition contradicts itself. A puzzle can leave something open, and that is worth noticing.)

Note: Five minutes. Puzzles 1 and 2 carried over from the first 5A with the new names; puzzle 3 new. All checked by trying the four cases; all fit the island's fixed facts. Watch puzzle 1: students stop at "Hana is a knave" and forget to use the false AND.

---

## IF…THEN: a promise

<!-- outcome: 1 teach -->

<!-- .slide: class="compact" -->

<img class="sticker" src="deck-images/u05/promise.png" alt="Two hands shaking over a stack of moving boxes, with a pizza box on top">

> A friend: "IF you help me move on Saturday, THEN I'll buy you pizza."

| Row | You help? | Pizza? | Promise broken? |
|:---:|:---:|:---:|:---:|
| 1 | yes | yes | <span class="fragment" data-fragment-index="1">no</span> |
| 2 | yes | no | <span class="fragment" data-fragment-index="1">**yes**</span> |
| 3 | no | yes | <span class="fragment" data-fragment-index="1">no</span> |
| 4 | no | no | <span class="fragment" data-fragment-index="1">no</span> |

Q: In which rows is the promise broken? Decide before you go on.

<p class="fragment"><strong>The rule logic uses:</strong> an IF…THEN is false only when the IF-part happens and the THEN-part does not. It only claims "never the IF-part without the THEN-part", and in the other rows that claim has not been broken, so it counts as <strong>true</strong>.</p>

Reading:
The fourth operator, IF…THEN, is the one people find hardest, so this slide comes at it through something everyone understands: a promise. A friend says, "IF you help me move on Saturday, THEN I'll buy you pizza." There are four possible worlds, the same four as in every two-letter table. For each, decide whether your friend broke the promise.

(Click 1.) **Row 1:** you help, and you get pizza. The promise is kept. **Row 2:** you help, and there is no pizza. The promise is broken: you did your part and your friend did not. **Row 3:** you do not help, and your friend buys you pizza anyway. Broken? No: your friend said what would happen *if* you helped, and said nothing about what would happen if you did not. Buying pizza anyway is generous, not dishonest. **Row 4:** you do not help, and there is no pizza. Not broken either; nobody expected pizza.

So the promise is broken in exactly one row: when the IF-part happens and the THEN-part does not. **This is the rule we use for every IF…THEN in this course:** it is false only in that one row. In the other three rows nobody can call your friend a liar, so the statement counts as true. Rows 3 and 4 feel strange to some people at first, because nothing much happened in them. But "not broken" is the only sensible verdict there, and "not false" means true.

Note: Take a show of hands on each row before the click. Row 3 is where students hesitate: ask "would you call your friend a liar?" Written for the course. Say plainly that this is the rule the course uses; do not open the debate about everyday conditionals.

---

## IF…THEN: the table

<!-- outcome: 1 teach -->

<!-- .slide: class="compact" -->

**IF P THEN Q** is false in exactly one row: P true and Q false. In the other three rows it is true.

Another IF, read row by row: "If it rains, the game is canceled." **P**: it rains. **Q**: the game is canceled.

| Row | P | Q | IF P THEN Q | In words |
|:---:|:---:|:---:|:---:|---|
| 1 | T | T | <span class="fragment" data-fragment-index="1">T</span> | rain, game canceled: what it said happened |
| 2 | T | F | <span class="fragment" data-fragment-index="1">**F**</span> | rain, game played anyway: **broken** |
| 3 | F | T | <span class="fragment" data-fragment-index="1">T</span> | no rain, canceled anyway: not broken (it said nothing about dry days) |
| 4 | F | F | <span class="fragment" data-fragment-index="1">T</span> | no rain, game played: not broken |

<div class="fragment">

- The **antecedent** is the IF-part (here P): "what goes before".
- The **consequent** is the THEN-part (here Q): "what follows".

</div>

Reading:
This slide turns the promise into the table for IF…THEN, reads a second IF against it, and gives the two parts of an IF their standard names. The promise was broken in one row only, and every IF works the same way: **an IF…THEN is false in exactly one row, the IF-part true and the THEN-part false.**

The example on the slide is not a promise: "If it rains, the game is canceled", with P for "it rains" and Q for "the game is canceled" (click 1). Row 1: it rains and the game is canceled: just what the sentence said, so it is true. Row 2: it rains and the game is played anyway: the sentence is broken, so it is false. Row 3: it does not rain, and the game is canceled anyway (perhaps the other team could not come). The sentence only said what happens when it rains; it made no claim about dry days, so it has not been broken, and it counts as true. Row 4: no rain, and the game is played: again nothing it said has been broken, so it is true. Rows 3 and 4 are true for the same reason as in the promise: when the IF-part does not happen, the sentence cannot have been broken.

Now the names (click 2). The part after IF, here "it rains", is the **antecedent**, which means "the one that goes before". The part after THEN, here "the game is canceled", is the **consequent**, "the one that follows". Say them aloud once: an-te-SEE-dent, CON-se-quent.

Three tables now share a pattern worth remembering: AND is true in one row; OR is false in one row; IF…THEN is false in one row.

Note: The names come after the promise has made the idea clear.

---

## Reading an IF against its rows

<!-- outcome: 1 model -->

<!-- .slide: class="compact" -->

To check an IF…THEN, look for its one false row: the antecedent true and the consequent false.

| Sentence | Antecedent | Consequent | False only in the world where… |
|---|---|---|---|
| "If the meter flashes red, the parking time is up." | the meter flashes red | the parking time is up | it flashes red, and time is left |
| "If the rent is late, there's a $50 fee." | the rent is late | there's a $50 fee | the rent is late, and there is no fee |
| "If the light is red, the cars stop." | the light is red | the cars stop | the light is red, and the cars keep going |

<p class="fragment">When the antecedent is false (a meter not flashing, rent on time, a green light: rows 3 and 4 of the IF table), the IF has not been broken, so it is true.</p>

Reading:
This slide reads three more IF sentences against the table, so that the one false row becomes a habit. For each, find the antecedent (the part after "if") and the consequent (the part after "then", or the rest of the sentence). The sentence is false in one world only: the antecedent true and the consequent false.

"If the meter flashes red, the parking time is up" is false only if the meter flashes red while time is left: that is row 2. "If the rent is late, there's a $50 fee" is false only if the rent is late and no fee is charged. "If the light is red, the cars stop" is false only if the light is red and the cars keep going.

In rows 3 and 4 the antecedent is false (click 1): the meter is not flashing, the rent is on time, the light is green. Each sentence said what happens when its antecedent is true, and said nothing about the other worlds. So in those rows the sentence has not been broken, and by the rule from the promise it counts as true.

Note: Ask, for each row, "what one world would make this false?" before reading the last column.

---

## IF does not run backwards

<!-- outcome: 1 model -->

<!-- .slide: class="compact" -->

Swapping the two parts of an IF gives its **converse**. The converse of IF P THEN Q is IF Q THEN P.

| An IF (true) | Its converse | Is the converse true? |
|---|---|---|
| "If it rains, the street gets wet." | "If the street is wet, it rained." | No: a street cleaner went by. |
| "If you got an A, you passed." | "If you passed, you got an A." | No: you got a B. |
| "If you live in Chicago, you live in Illinois." | "If you live in Illinois, you live in Chicago." | No: you live in Springfield, Illinois. |

**P**: it rains. **Q**: the street gets wet.

| Row | P | Q | IF P THEN Q | IF Q THEN P |
|:---:|:---:|:---:|:---:|:---:|
| 1 | T | T | T | T |
| 2 | T | F | **F** | T |
| 3 | F | T | T | **F** |
| 4 | F | F | T | T |

<p class="fragment"><strong>What this shows:</strong> an IF and its converse are false in different rows (2 and 3), so they say different things. The street cleaner is row 3: it fits the IF and breaks the converse.</p>

Reading:
This slide shows the most common mistake with IF: treating "IF P THEN Q" as if it also said "IF Q THEN P". Swapping the antecedent and the consequent of an IF gives a new statement, called its **converse**.

The examples show that an IF and its converse can come apart. "If it rains, the street gets wet" is true, but its converse, "If the street is wet, it rained", is not: a street cleaner may have just gone by on a dry day. "If you got an A, you passed" is true; "If you passed, you got an A" is not, because a B also passes. "If you live in Chicago, you live in Illinois" is true; its converse is false, because people in Springfield, Illinois, live in Illinois and not in Chicago.

The table shows why, with P for "it rains" and Q for "the street gets wet". IF P THEN Q is false in row 2: rain, and a dry street. IF Q THEN P is false in row 3: no rain, and a wet street (the cleaner). The two statements are false in *different* rows, so they say different things, and one can be true while the other is false. Remember the converse: it comes back when we meet arguments that run an IF backwards.

What this shows: an IF and its converse are false in different rows, so knowing IF P THEN Q does not give you IF Q THEN P.

Note: Ask for a fourth pair from the class. The Hatter and the March Hare, used here in the first 5A, are left to 4B.

---

## Other ways to say IF: "Q if P"

<!-- outcome: 2 teach -->
<!-- outcome: 2 model -->

English often puts the IF-part second. The part right after **if** is the antecedent, wherever it sits in the sentence.

| You hear | As IF…THEN |
|---|---|
| "The alarm sounds if the door opens." | IF the door opens THEN the alarm sounds |
| "You get a refund if the flight is canceled." | IF the flight is canceled THEN you get a refund |
| "The plant wilts if it gets no water." | IF the plant gets no water THEN it wilts |

<p class="fragment"><strong>A check:</strong> ask what would break the sentence. The alarm breaks its word only if the door opens and it stays silent: antecedent true, consequent false.</p>

Reading:
People rarely say "IF… THEN" in that order, and this slide and the next give the two other ways of saying it that cause the most trouble. The habit for both: rewrite the sentence as IF…THEN before doing anything else with it.

**"Q if P."** "The alarm sounds if the door opens" puts the consequent first. The antecedent is whatever comes right after "if", wherever it sits: IF the door opens THEN the alarm sounds. "You get a refund if the flight is canceled" is IF the flight is canceled THEN you get a refund. "The plant wilts if it gets no water" is IF the plant gets no water THEN it wilts.

A check that always works (click 1): ask what would break the sentence. An IF is broken in one world only, the antecedent true and the consequent false. "The alarm sounds if the door opens" is broken if the door opens and the alarm stays silent. So "the door opens" is the antecedent.

Note: Ask "what comes right after 'if'?" for each row before revealing. All sentences written for the course.

---

## Other ways to say IF: "P only if Q"

<!-- outcome: 2 teach -->
<!-- outcome: 2 model -->

"Only if" works the other way: the part right after **only if** is the **consequent**. It names something required, not something that guarantees.

| You hear | As IF…THEN |
|---|---|
| "The car starts only if there is gas in the tank." | IF the car starts THEN there is gas in the tank |
| "You can sign the lease only if you pass the credit check." | IF you sign the lease THEN you passed the credit check |
| "You can vote only if you are registered." | IF you vote THEN you are registered |

<p class="fragment"><strong>The method:</strong> ask what would break it. "The car starts only if there is gas" is broken only by the car starting with an empty tank: so "the car starts" is the antecedent.</p>

Reading:
**"P only if Q"** is the one that fools nearly everybody. "The car starts only if there is gas in the tank" does not say that gas makes the car start; the battery might be dead. It says the car never starts without gas. So: IF the car starts THEN there is gas in the tank. **The part right after "only if" is the consequent.** "You can sign the lease only if you pass the credit check" is IF you sign the lease THEN you passed the credit check: passing does not guarantee a lease (the landlord may pick someone else), but it is required. "You can vote only if you are registered" is IF you vote THEN you are registered.

The method from the last slide settles any doubt (click 1): ask what would break the sentence. "The car starts only if there is gas" is broken by exactly one world: the car starting with an empty tank. The antecedent is the part that is true in that world (the car starts), and the consequent is the part that is false (there is gas). Some books put this as two words: the antecedent is **sufficient** for the consequent (enough to guarantee it), and the consequent is **necessary** for the antecedent (required for it).

Note: Board: "ONLY IF: WHAT FOLLOWS IS THE CONSEQUENT." "Unless" is left out of this lecture on purpose. All sentences written for the course.

---

## Parentheses: what NOT covers

<!-- outcome: 2 teach -->
<!-- outcome: 2 model -->

With more than one operator, you need to know what goes with what.

- **NOT** applies only to what comes right after it.
- **Parentheses** group: a NOT in front of parentheses applies to everything inside them; with AND, OR and IF, parentheses show which parts are joined. Work out the inside first.

| English | With letters |
|---|---|
| "The pizza didn't arrive, but the wings did." | NOT P AND W |
| "The pizza and the wings did not both arrive." | NOT (P AND W) |
| "It's not true that the bus is late or the train is late." | NOT (B OR R) |

Key: **P** the pizza arrived; **W** the wings arrived; **B** the bus is late; **R** the train is late.

Reading:
When a sentence has more than one operator, you need to know which operator applies to what. This slide gives the two rules that settle it.

**NOT applies only to what comes right after it.** In NOT P AND W, the NOT goes with P alone: "the pizza didn't arrive, but the wings did". **Parentheses group.** To put a NOT in front of a bigger piece, put the piece in parentheses: NOT (P AND W) says "not both arrived", which leaves open which one is missing. Same letters, same operators, different grouping, different statement: if the pizza came and the wings did not, the second sentence is true and the first is false.

The third row puts a NOT in front of an OR: "It's not true that the bus is late or the train is late" denies the whole OR, so it says neither is late: NOT (B OR R).

Note: The deck writes NOT A AND B (NOT on A alone) without parentheses, as the tree block prints it.

---

## The main operator, and how to translate

<!-- outcome: 2 teach -->
<!-- outcome: 2 model -->

<!-- .slide: class="compact" -->

The **main operator** joins the whole statement. To find it, look for the operator that is not inside any parentheses (a NOT counts only if it stands in front of everything).

| English | With letters | Main operator |
|---|---|---|
| "Neither the gym nor the pool is open." *(not even one is open)* | NOT (G OR O) | NOT |
| "Soup or salad, but not both." *(at least one, and not both)* | (S OR L) AND NOT (S AND L) | AND |

Key: **G** the gym is open; **O** the pool is open; **S** you get soup; **L** you get salad.

**To translate a sentence:**

1. Find the operator words: not, and, but, or, if, only if, neither… nor.
2. Split the sentence into the plain statements they join.
3. Give each plain statement a letter, with a key (no "not" in the key).
4. Join the letters with operators, with parentheses around any piece an operator covers as a whole.

Reading:
This slide names the operator that holds a whole statement together, uses it on two common phrases, and gives a recipe for translating any sentence.

The **main operator** is the operator that joins the whole statement. It is the one not inside any parentheses; a NOT is the main operator only if it stands in front of everything. In NOT (P AND W) from the last slide, the main operator is the NOT; in NOT P AND W, it is the AND. You will need the main operator when you grow trees: a tree always breaks a line down by its main operator.

Two English phrases need parentheses so often that they get rows here. "**Neither** the gym **nor** the pool is open" says that not even one of them is open: it is not the case that the gym is open or the pool is open, NOT (G OR O). The main operator is the NOT. "**Soup or salad, but not both**" is the "one or the other, but not both" from the OR slide: at least one (S OR L), and not both (NOT (S AND L)), joined by AND. The main operator is that AND in the middle.

The recipe, in four steps. Find the operator words. Split the sentence into the plain statements they join. Give each plain statement a letter, with a key that has no "not" in it. Then join the letters with the operators, putting parentheses around any piece that an operator covers as a whole. Whenever an AND and an OR meet, use parentheses to show which goes first.

Note: Read each row aloud and ask "which operator holds the whole thing together?" De Morgan's laws are not named.

---

## Try it: put it into operators

<!-- outcome: 2 practice -->

<!-- .slide: class="compact" -->

Do: Write a key, a letter for each plain statement. Then write the sentence with NOT, AND, OR, IF…THEN and parentheses. The items get harder as you go.

Q: "The library isn't open today."

Q: "The dog has been fed, but the cat hasn't."

Q: "The oven is hot if the light is on."

Q: "You can board only if you have a ticket."

Q: *Candor Island.* "Neither Hana nor Amara is a knight."

Q: "The meeting is on Monday or on Tuesday, but not both."

Reading:
This practice uses the last few slides: the four operators, "if" and "only if", parentheses, and the four-step recipe. Write a key first, then the sentence. Other letters are fine, as long as your key says what they stand for. Do all six before reading on.

(1) Key: L, the library is open today. **NOT L.** The key gives the plain statement; the NOT is written as an operator.

(2) Key: D, the dog has been fed; C, the cat has been fed. **D AND NOT C.** "But" works as AND, and the NOT goes on C alone.

(3) Key: H, the oven is hot; L, the light is on. **IF L THEN H.** The part right after "if" is the antecedent, even though it comes second.

(4) Key: B, you board; K, you have a ticket. **IF B THEN K.** The part right after "only if" is the consequent. A ticket is required for boarding, not enough for it (you might still miss the flight).

(5) Key: H, Hana is a knight; A, Amara is a knight. **NOT (H OR A).** "Neither… nor" is NOT in front of an OR. (It is also true: both are knaves.)

(6) Key: M, the meeting is on Monday; U, the meeting is on Tuesday. **(M OR U) AND NOT (M AND U).** "At least one, and not both." The main operator is the AND.

Note: Five minutes. All written for the course. Items 4 and 6 are the ones to watch.

---

## What validity requires

<!-- outcome: 4 teach -->

<!-- .slide: class="compact" -->

- **Valid** (unit 4): there is **no** possible world where every premise is true and the conclusion false.
- A **counterexample** is such a world. One is enough to make an argument invalid.

> "If it rains, the game is canceled. It rains. So the game is canceled."

| Row | R | C | Premise: IF R THEN C | Premise: R | Conclusion: C |
|:---:|:---:|:---:|:---:|:---:|:---:|
| 1 | T | T | T | T | T |
| 2 | T | F | F | T | F |
| 3 | F | T | T | F | T |
| 4 | F | F | T | F | F |

<p class="fragment">Only row 1 makes both premises true, and there the conclusion is true. No counterexample: <strong>valid</strong>.</p>

<p class="fragment"><strong>What this shows:</strong> testing an argument means looking for a world with true premises and a false conclusion. A truth tree searches for one.</p>

Reading:
Before trees, a reminder of what we are testing for. In unit 4 an argument was **valid** when it is impossible for every premise to be true and the conclusion false. Now that we have possible worlds, we can say it exactly: **an argument is valid when there is no possible world (no row) in which every premise is true and the conclusion is false.** A **counterexample** is such a world. One counterexample is enough to make an argument invalid.

Take the rain argument: "If it rains, the game is canceled. It rains. So the game is canceled." With R for "it rains" and C for "the game is canceled", the premises are IF R THEN C and R, and the conclusion is C. The table shows the four possible worlds, with a column for each premise and one for the conclusion. Look for a row where both premises are T and the conclusion is F (click 1). Row 1 is the only row where both premises are true, and the conclusion is true there too. So there is no counterexample: the argument is valid.

Change the argument, and a counterexample can appear. "If it rains, the game is canceled. The game is canceled. So it rains." Now row 3 (no rain, game canceled anyway) makes both premises true and the conclusion false. That argument is invalid.

A table looks at every row, and with two letters that is easy. But each new letter doubles the rows: three letters make 8, four make 16. So the course uses tables only to define the operators, and uses a different method to test arguments: the **truth tree**, which goes looking for a counterexample directly (click 2). This table is here only to show what "no counterexample" looks like; from here on, trees do the testing.

Note: This is the one table the brief allows for showing "no such row". Do not drill tables as a test; move on to trees.

---

## What a truth tree is

<!-- outcome: 3 teach -->

<!-- .slide: class="compact" -->

A **truth tree** starts from **starting lines**, statements we suppose true, and searches step by step for a possible world where they are all true: the puzzle move, written down.

<div class="map-pair">
<div>

| Part | What it is |
|---|---|
| **Starting lines** | what we suppose true (here lines 1, 2) |
| **Line** | one numbered statement; "from 1" says where it came from |
| **Check mark** | this line has been broken down |
| **Branch; stack** | a split, one way or the other; lines one under another, all true |
| **Path** | top to bottom of one branch: one way its lines could all be true |
| **CLOSED** | a statement and its NOT on one path: impossible |
| **OPEN** | not closed, nothing left to break down: a possible world |

</div>
<div>

Example: "The cat is inside or in the yard. It isn't inside." **C**: the cat is inside. **Y**: the cat is in the yard.

```tree
lines: C OR Y | NOT C
```

</div>
</div>

Reading:
This slide defines the truth tree and names its parts beside a small finished tree, so that each part can be pointed at. (How the tree was grown is the subject of the next five slides; here, just look.) A **truth tree** begins with some **starting lines**: statements we suppose are all true. Here they are line 1, "the cat is inside or in the yard" (C OR Y), and line 2, "the cat isn't inside" (NOT C). The tree then searches, in an organized way, for a possible world in which they could all be true together. It is the puzzle move from the island written down: **suppose** the lines are true, **follow** what they force, and **look for a contradiction**.

Each statement on the tree is a **line**, numbered down the page. Line 1 has been broken down: it carries a **check mark**, and the new lines it produced, 3 and 4, carry the note "from 1". Line 1 was an OR, so it made a **branch**: the tree split into two sides, C and Y, one for each way the OR could be true. (Some rules instead make a **stack**: new lines written one under another on the same path, all of them true. You will see one on the AND slide.) A **path** runs from the top of the tree to the bottom of one branch; this tree has two paths, and each is one way all the lines on it could be true together.

The left path holds C (line 3) and NOT C (line 2): a statement and its NOT. That world is impossible, so the path is **CLOSED**. The right path holds Y and NOT C, with no contradiction and nothing left to break down, so it is **OPEN**: a possible world in which the cat is not inside and is in the yard.

Note: Reference table; point at each part on the tree. The OR rule itself is taught three slides on.

---

## How to grow a tree

<!-- outcome: 3 teach -->

<!-- .slide: class="compact" -->

1. Write the starting lines, numbered.
2. Pick an unchecked line that can be broken down. A single letter (P) and a **NOT-letter** (NOT in front of a single letter, like NOT P) cannot. Take a line that **stacks** before one that **branches**: stacked lines then appear on every later path, so the tree stays smaller.
3. Apply the rule for its **main operator**. Write the result at the bottom of **every open path** through that line.
4. Check the line off.
5. Look along each path. A statement and its NOT on the same path? Mark it **CLOSED** and stop work on it.
6. Repeat until every path is CLOSED or nothing is left to break down. Paths left are **OPEN**.

**Why it works:** each path is one way the lines on it could all be true. A stack says "all of these". A branch says "one way or the other": each side is a separate possibility, never both at once.

Reading:
This slide gives the whole procedure in six steps, so that every tree in the unit is grown the same way. The next five slides give the rules used in step 3, one for each kind of line.

**Step 1:** write the starting lines, numbered. **Step 2:** pick a line to break down. A single letter (such as P) or a **NOT-letter** (the word NOT in front of a single letter, such as NOT P) cannot be broken down any further. In this lecture every other line has a rule; lines with NOT in front of a parenthesis, such as NOT (P AND Q), get their rules in the next lecture. If there is a choice, take a line that stacks before one that branches, because stacked lines are written once and then sit above every later branch, instead of being copied onto each side. The verdict comes out the same either way; the tree is just smaller.

**Step 3:** apply the rule for the line's **main operator**, the one outside every parenthesis (never pick an operator out of the middle of a line). Write the result at the bottom of every open path that runs through that line, because the line is true on each of those paths. **Step 4:** check the line off. **Step 5:** look along each path for a statement and its NOT; if you find one, mark the path CLOSED and stop working on it. **Step 6:** repeat until every path is closed or there is nothing left to break down. Every path that is left is OPEN.

**Why it works.** Each path is one way that all the lines on it could be true together. A stack says that every line in it is true at once. A branch says there is more than one way for a line to be true, so the tree follows each way separately, one per side. It never claims both sides are true together. If every path closes, every way has failed: the starting lines cannot all be true. If a path stays open, it is a way they can all be true.

Note: Board the six steps in short form.

---

## Rule: AND stacks

<!-- outcome: 3 teach -->

<!-- .slide: class="compact" -->

**P AND Q** is true in **one** row only: both parts true. One way to be true, so write both parts on the same path: a **stack**. Never branch an AND.

"The rent is paid and the lights are on." **R**: the rent is paid. **L**: the lights are on.

<div class="map-pair">
<div>

| Row | R | L | R AND L |
|:---:|:---:|:---:|:---:|
| 1 | T | T | **T** |
| 2 | T | F | F |
| 3 | F | T | F |
| 4 | F | F | F |

</div>
<div>

```tree
lines: R AND L
stop: 1
```

</div>
</div>

<p class="fragment"><strong>On the click:</strong> line 1 gets a check mark; R and L are written under it, one under the other, each marked "from 1". The path does not split, because there is only one way (row 1) for line 1 to be true.</p>

Reading:
This is the first tree rule, and like every rule in this unit it is read off a table, so there is nothing to memorize that you cannot rebuild. The question to ask of the table is: **in which rows is this line true?**

P AND Q is true in one row only, row 1, where both parts are true. So if a line on a path says P AND Q, there is exactly one way for it to be true: P is true and Q is true. Write both underneath, on the same path, one under the other, and check off the AND line (click 1). That is a **stack**. In English: if "the rent is paid and the lights are on" is true, then "the rent is paid" is true and "the lights are on" is true. Nothing else is possible, so the path does not split.

Never branch an AND. If you wrote R on one side and L on the other, each path would claim only one part is true, and the tree could come out open when it should close. **The rule: AND stacks, both parts, one under the other.**

Note: Ask "how many rows make R AND L true?" before the click. A rule slide: the tree stops after one step, with no verdict.

---

## Rule: OR branches

<!-- outcome: 3 teach -->

<!-- .slide: class="compact" -->

**P OR Q** is true in **three** rows. More than one way, so the path splits: a **branch**, P on one side and Q on the other.

"The bus is late or I missed it."<br>**L**: the bus is late. **M**: I missed it.

<div class="map-pair">
<div>

| Row | L | M | L OR M | Left: L | Right: M |
|:---:|:---:|:---:|:---:|:---:|:---:|
| 1 | T | T | T | yes | yes |
| 2 | T | F | T | yes | |
| 3 | F | T | T | | yes |
| 4 | F | F | **F** | | |

</div>
<div>

```tree
lines: L OR M
stop: 1
```

</div>
</div>

<p class="fragment">The <strong>Left</strong> column marks the rows the left side (L true) allows; <strong>Right</strong>, the rows the right side (M true) allows. Row 1 is on both, since both parts are true there. Together: rows 1, 2, 3, never row 4. On the click, line 1 is checked and splits into L and M.</p>

Reading:
Same question, new table: **in which rows is P OR Q true?** Three rows: 1, 2 and 3. In each of them, P is true or Q is true (or both). So if a line says P OR Q, there is more than one way for it to be true, and the tree cannot tell which. Instead the path **splits** (click 1): P goes on one side and Q on the other. That is a **branch**, and each side is one possibility, followed on its own.

In English: "the bus is late or I missed it" could be true because the bus is late, or because I missed it. The left side follows the first possibility, the right side the second. The branch does not say both are true; it says "one way or the other", and the tree checks each way.

The two extra columns show which possible worlds each side allows. The left side says only that L is true; it says nothing about M, so it allows every row where L is true: rows 1 and 2. The right side allows every row where M is true: rows 1 and 3. Row 1 appears on both sides because in row 1 both parts are true, and that is fine: the sides are possibilities, and a world may fit more than one. Between them they allow exactly the three rows where the OR is true, and leave out row 4, the one false row. **The rule: OR branches, P on one side, Q on the other.** Compare AND: one way to be true, stack; more than one way, branch.

Note: Point at the three rows, then at the two sides of the tree.

---

## Rule: IF…THEN branches

<!-- outcome: 3 teach -->

<!-- .slide: class="compact" -->

**IF P THEN Q** is true in rows 1, 3, 4. In rows 3 and 4, P is false; in rows 1 and 3, Q is true. So "P false or Q true" covers exactly the true rows: branch, **NOT P** on one side, **Q** on the other.

"If it rains, the game is canceled."<br>**R**: it rains. **C**: the game is canceled.

<div class="map-pair">
<div>

| Row | R | C | IF R THEN C | Left: NOT R | Right: C |
|:---:|:---:|:---:|:---:|:---:|:---:|
| 1 | T | T | T | | yes |
| 2 | T | F | **F** | | |
| 3 | F | T | T | yes | yes |
| 4 | F | F | T | yes | |

</div>
<div>

```tree
lines: IF R THEN C
stop: 1
```

</div>
</div>

<p class="fragment">Left (NOT R) allows rows 3, 4; Right (C) allows rows 1, 3; row 3 is on both. Row 2 is on neither. On the click, line 1 is checked and splits into NOT R and C. Only the antecedent gets a NOT.</p>

Reading:
This is the hardest rule, so take it slowly. **In which rows is IF P THEN Q true?** Rows 1, 3 and 4: every row except row 2. More than one way, so it branches. But what goes on each side?

Look at what the true rows have in common. In rows 3 and 4, the antecedent P is false. In rows 1 and 3, the consequent Q is true. Every true row has at least one of those: P false, or Q true. The only row with neither is row 2, the one false row. So a true IF P THEN Q means: **NOT P, or Q.** The tree branches (click 1) with NOT P on one side and Q on the other.

Check it against the table, with R for "it rains" and C for "the game is canceled". The left side, NOT R, allows the worlds where it does not rain: rows 3 and 4. The right side, C, allows the worlds where the game is canceled: rows 1 and 3. Row 3 is allowed by both, since there it does not rain and the game is canceled anyway. Together they allow rows 1, 3 and 4, exactly where the IF is true, and leave out row 2, where it rains and the game goes ahead. In plain English: "If it rains, the game is canceled" is true exactly when it does not rain, or the game is canceled.

**The rule: IF…THEN branches, NOT P on one side, Q on the other.** The common slips are branching P and Q (forgetting the NOT) or putting NOT on both sides. Only the antecedent gets a NOT; the consequent is copied exactly as it is.

Note: Send students who slip back to the one false row: "what is the one way an IF is false? A true IF is any other way."

---

## Rule: NOT NOT gives the plain letter

<!-- outcome: 3 teach -->

**NOT NOT P gives P.** NOT flips a statement; flipping twice puts it back. "It is not true that the store is not open" says the store is open.

| Row | S | NOT S | NOT NOT S |
|:---:|:---:|:---:|:---:|
| 1 | T | F | **T** |
| 2 | F | T | **F** |

**S**: the store is open.

```tree
lines: NOT NOT S
stop: 1
```

<p class="fragment"><strong>On the click:</strong> line 1 gets a check mark, and S is written under it, "from 1". It stacks: NOT NOT S is true in one row, the row where S is true.</p>

Reading:
This slide gives the fourth and last rule of this lecture. **NOT NOT P gives P.** NOT flips a statement, and flipping twice puts it back where it started. The table shows it: in row 1, S is T, NOT S is F, and NOT NOT S is T again; in row 2 everything is the other way round. So NOT NOT S is true exactly when S is true. In English, "It is not true that the store is not open" is a roundabout way of saying the store is open.

On a tree (click 1), NOT NOT S becomes S on the line below, and NOT NOT S is checked off. Since NOT NOT S is true in only one row, this rule stacks, like AND, so it goes before any branching. You will need it as soon as an argument's conclusion has a NOT in it, because testing an argument puts another NOT in front of the conclusion.

Note: One rule, one click.

---

## Closing a path, and reading an open one

<!-- outcome: 3 teach -->

<!-- .slide: class="compact" -->

<div class="map-pair">
<div>

- **CLOSED:** a path holding a statement and its NOT (S and NOT S, or NOT S and NOT NOT S): impossible.
- **Not a contradiction:** "the store is open" and "the bakery is not open" (two different statements).
- **Reading an OPEN path:** a letter alone on it is **T**; a NOT-letter is **F**; a letter not on the path could be either. That is one possible world (one row).

<p class="fragment"><strong>Step by step:</strong> (1) line 1 branches, S and B. (2) The S side holds S and NOT S: CLOSED. The B side has no statement with its NOT: OPEN. (3) Read it: B is T, S is F: the bakery is open, the store is not.</p>

</div>
<div>

"The store or the bakery is open. The store is not open."<br>**S**: the store is open. **B**: the bakery is open.

```tree
lines: S OR B | NOT S
```



</div>
</div>

Reading:
This slide says exactly when a path closes, and how to read a path that stays open.

**Closing.** A path closes when it holds a statement and its NOT: S and NOT S, or NOT S and NOT NOT S (the second is the NOT of the first). Those two lines cannot both be true in any possible world, so the path describes something impossible. Be careful about what counts: "the store is open" and "the bakery is not open" are about different things (S and NOT B), and both could be true. Two letters that are simply different never close a path. Only the same statement, once with a NOT and once without, does.

**Reading an open path.** An open path is a possible world in which every line on it is true. To say which world, look only at the single letters and NOT-letters on the path. A letter on its own is true (T); a letter with NOT in front is false (F). If some letter does not appear on the path at all, the path says nothing about it: it could be either, and both choices give a world where the lines are true. Together those values are one possible world, which is one row of a table.

The tree on the slide shows both. Its starting lines are "The store or the bakery is open" (S OR B) and "The store is not open" (NOT S). Line 1 branches (click 1): S on the left, B on the right. The left path holds S and NOT S: CLOSED. The right path holds B and NOT S, with no contradiction and nothing left to break down: OPEN. Reading it: B is T and S is F. In words: the store is shut and the bakery is open. That is the one world where both starting lines are true.

Note: The verdict line on the slide prints the same reading ("S is F, B is T").

---

## A whole tree, start to finish

<!-- outcome: 3 model -->

<!-- .slide: class="compact" -->

This tree asks: **can these lines all be true?** (Testing an argument comes next.) "If we order pizza, we'll use the coupon. We won't use the coupon, and we'll order pizza or noodles."

<div class="map-pair">
<div>

**P**: we order pizza. **N**: we order noodles. **C**: we use the coupon.

1. Line 2 is an AND: stack it first. It gives NOT C, then (P OR N).
2. Line 1, the IF, branches: NOT P on the left, C on the right. The C side clashes with NOT C: CLOSED.
3. Line 4, the OR, branches under the one open path: P on the left, N on the right. P clashes with NOT P: CLOSED.
4. The N path is OPEN: N is T, P is F, C is F.

</div>
<div>

```tree
lines: IF P THEN C | NOT C AND (P OR N)
```

</div>
</div>

<p class="fragment"><strong>What this shows:</strong> both lines can be true, one way only: noodles, and no coupon.</p>

Reading:
This slide grows a whole tree from start to finish, using the procedure and all three kinds of step: a stack, a branch, and closing. It asks whether some lines can all be true, which is a different question from testing an argument (that comes on the next slides, and needs one extra step). The question is whether two plans can both be true together: "If we order pizza, we'll use the coupon", and "We won't use the coupon, and we'll order pizza or noodles". With the key on the slide, line 1 is IF P THEN C. Line 2 is NOT C AND (P OR N): its main operator is the AND, which joins "we won't use the coupon" to "we'll order pizza or noodles".

**Stack before you branch** (click 1). Line 2 is an AND, so it goes first. It stacks its two parts, NOT C (line 3) and P OR N (line 4), and is checked off. **Then the IF** (click 2). Line 1 branches: NOT P on the left, C on the right. The right path now holds C and, on line 3, NOT C: CLOSED. The left path is still open. **Then the OR** (click 3). Line 4 is broken down at the bottom of every *open* path through it, which is only the left one (nothing more is ever written under a closed path). It branches: P and N. The P side holds P and, just above, NOT P: CLOSED. The N side holds N, NOT P, NOT C: no statement with its NOT.

**The verdict** (click 4). One path is OPEN, so the two lines can both be true. Read the single letters and NOT-letters on the open path: NOT C, NOT P and N. In words: we do not use the coupon, we do not order pizza, and we order noodles. The tree has found the only way both plans fit together.

What this shows: one path stays open, so both lines can be true, and the open path says how: noodles, and no coupon.

Note: Four clicks of the tree, then the takeaway. Ask before each click: "which line next, and does it stack or branch?" Written for the course; checked with the tree engine.

---

## Amara's puzzle as a tree

<!-- outcome: 3 model -->

<!-- .slide: class="compact" -->

> **Amara:** "Bo and I are both knaves."

**A**: Amara is a knight. **B**: Bo is a knight. Her sentence: **NOT A AND NOT B**.

<div class="map-pair">
<div>

1. Suppose Amara is a knight: line 1, A. A knight's sentence is true, so her sentence is line 2.
2. Line 2 is an AND: stack NOT A and NOT B.
3. A (line 1) and NOT A (line 3) are on one path: CLOSED.

</div>
<div>

```tree
lines: A "Suppose Amara is a knight" | NOT A AND NOT B "Then what she said is true"
start: click
```

</div>
</div>

<p class="fragment"><strong>What this shows:</strong> supposing Amara is a knight leads to a contradiction, so she is a knave. The tree is our reasoning in words, one checkable line at a time.</p>

Reading:
This slide takes Amara's puzzle, which you solved in words, and writes the first half of the "suppose" move as a tree, using the AND rule and the closing rule. The key: A stands for "Amara is a knight" and B for "Bo is a knight". "Amara is a knave" is NOT A, and "Bo is a knave" is NOT B, so her sentence, "Bo and I are both knaves", is NOT A AND NOT B.

**The starting lines** (click 1). Line 1 is the supposition: A, Amara is a knight. A knight's sentence is true, so if she is a knight, what she said is true: line 2 is her sentence, NOT A AND NOT B. That is the bridge from the puzzle to the tree: supposing what kind someone is lets us write their sentence down as a true line.

**Break a line down** (click 2). Line 2 is an AND. An AND is true only when both parts are true, so if line 2 is true, NOT A and NOT B are both true. They are written underneath as lines 3 and 4, one under the other: a **stack**. Each carries "from 2", and line 2 gets a **check mark**.

**Look for a contradiction** (click 3). There is one **path** here, running from line 1 to line 4. It holds A (line 1) and NOT A (line 3): a statement and its NOT. So the path is **CLOSED**, and the tree's verdict is that these lines cannot all be true: Amara cannot be a knight. That is the first row of the table on the "Suppose" slide, written down.

The other half (Amara is a knave, so her sentence is false, so Bo is a knight) was done in words on that slide, and it is complete there. Drawing that half as a tree needs a rule for a NOT in front of an AND, which comes in lecture 5B.

What this shows: the supposition that Amara is a knight leads, line by line, to a statement and its NOT on the same path, so the path closes. A tree is the "suppose" move written down.

Note: Clicks: starting lines, the AND stacked, CLOSED with the verdict, then the takeaway. The block's verdict reads "these lines cannot all be true": read it as "Amara cannot be a knight". The tree needs only the AND rule (`u05-island.md`, "From puzzle to tree").

---

## Testing an argument in three steps

<!-- outcome: 4 teach -->

1. Write the **premises**, one per line.
2. Write **NOT the conclusion**.
3. **Break down** the lines, as on "How to grow a tree".

**Why NOT the conclusion?** Together, these lines say: every premise is true, and the conclusion is false. That is a counterexample. The tree searches for a world where it happens.

| When the tree is finished | It means | Verdict |
|---|---|---|
| Every path is CLOSED | there is no such world: no counterexample | **valid** |
| A path is OPEN | that path is a counterexample | **invalid** |

Reading:
You can now grow a tree. This slide turns the tree into a test for arguments, in three steps that you will use, in the same words, for the rest of the unit.

The idea comes straight from "What validity requires". An argument is invalid if there is a counterexample, a possible world in which every premise is true and the conclusion is false; it is valid if there is none. So to test an argument, **suppose there is a counterexample**, and follow what that forces. That is the "suppose" move again. **Step 1:** write the premises, one per line: we suppose they are true. **Step 2:** write NOT in front of the conclusion: we suppose the conclusion is false. Together, these lines describe a counterexample. **Step 3:** break the lines down with the rules until every path is closed or nothing is left.

Then read the result. If **every path is CLOSED**, the supposed counterexample has failed every way it could go: there is no possible world where the premises are true and the conclusion false, so the argument is **valid**. If **a path is left OPEN**, that path describes a possible world where every premise is true and the conclusion is false: a counterexample, so the argument is **invalid**. You can read the counterexample straight off the open path, as you will see.

Forgetting step 2 is the commonest mistake. If you write the conclusion as it stands, you are looking for a world where everything is true, which proves nothing.

Note: Board: "1 PREMISES. 2 NOT THE CONCLUSION. 3 BREAK DOWN. ALL CLOSED: VALID. ONE OPEN: INVALID." Say it the same way every time.

---

## What an argument form is

<!-- outcome: 4 teach -->

An argument's **form** is the pattern left when each statement is replaced by a letter and the operators are kept.

| | First argument | Second argument |
|---|---|---|
| **Premise** | "It's cold and it's windy." | "Bo is a knight and Farah is a knight." |
| **Conclusion** | "So it's windy." | "So Farah is a knight." |
| **Form** | P AND Q. So Q. | P AND Q. So Q. |

Different content, same form. **The same letter always stands for the same statement.** This sample form is a simple AND, so the idea is easy to see; the named forms next all use IF. A tree looks only at the form, so every argument with the same form gets the same verdict.

Reading:
Before the named forms, this slide says what a form is. An argument's **form** is the pattern left when each statement in it is replaced by a letter and the operators are kept. It is the same idea as in unit 4, where a form kept "all", "some" and "no" and put letters for groups.

The two arguments in the table are about different things: one about the weather, one about the island. But put a letter for each statement, and they come out the same: P AND Q, so Q. (In the first, P is "it's cold" and Q is "it's windy"; in the second, P is "Bo is a knight" and Q is "Farah is a knight".) Same pattern, different content.

That matters because a tree never looks at the content. It looks only at the operators and at which letters repeat. So any two arguments with the same form get the same tree, and the same verdict. That is why some forms are worth a name: once you recognize the form, you know the verdict for every argument that has it. The next eight slides give four forms with IF, each defined with examples first and then tested with a tree.

Note: The AND form is valid (the tree is one stack and closes), but it is not tested here; the point is "same pattern, same verdict".

---

## Modus ponens

<!-- outcome: 4 teach -->

<!-- .slide: class="compact" -->

**Modus ponens:** from IF P THEN Q and P, conclude Q. You affirm (say true) the antecedent, and the consequent follows.

| Premise: IF P THEN Q | Premise: P | Conclusion: Q |
|---|---|---|
| If it rains, the game is canceled. | It rains. | So the game is canceled. |
| If the milk smells sour, it has gone bad. | It smells sour. | So it has gone bad. |
| If Farah is a knight, what she says is true. | Farah is a knight. | So what she says is true. |

The milk row is the argument from "Why four small words": this lecture tests it.

<p class="fragment"><strong>Why it feels right:</strong> the IF says the antecedent never comes without the consequent, and the second premise says the antecedent has come.</p>

Reading:
This is the first of four named forms of argument with IF, and the simplest. **Modus ponens** has two premises, IF P THEN Q and P, and the conclusion Q. The second premise affirms (says true) the antecedent of the first, and the conclusion is its consequent. The header of the table is the form; each row is an argument with that form.

Read the rows. "If it rains, the game is canceled. It rains. So the game is canceled." "If the milk smells sour, it has gone bad. It smells sour. So it has gone bad." (That is the milk argument from the start of the lecture, which this lecture promised to test.) On the island: "If Farah is a knight, what she says is true. Farah is a knight. So what she says is true." Different content, the same pattern: an IF, then its antecedent, then its consequent.

Why it feels right (click 1): the IF premise says the antecedent never comes without the consequent; it rules out only the world where the antecedent is true and the consequent false. The second premise says the antecedent has come. So the consequent must have come too. You reason this way many times a day. The name is Latin, roughly "the way of affirming": you affirm the antecedent, and the consequent follows. The next slide tests it with a tree.

Note: The rain argument is the one checked by table on "What validity requires"; the tree on the next slide gets the same verdict by a search. Farah is a knight (the lighthouse puzzle).

---

## Modus ponens: the tree

<!-- outcome: 4 model -->
<!-- outcome: 3 model -->

<!-- .slide: class="compact" -->

> "If it rains, the game is canceled. It rains. So the game is canceled."

**R**: it rains. **C**: the game is canceled.

<div class="map-pair">
<div>

1. Clicks 1, 2: the premises, then NOT the conclusion (line 3, NOT C). Together they suppose a counterexample.
2. Click 3: line 1 is an IF, so it branches: NOT R, or C.
3. Click 4: NOT R clashes with R (line 2); C clashes with NOT C (line 3). Both paths CLOSED: no counterexample, so valid.

</div>
<div>

```tree
premises: IF R THEN C | R
so: C
start: click
```

</div>
</div>

<p class="fragment"><strong>What this shows:</strong> every path closes, so the rain argument is valid, like every argument of this form.</p>

Reading:
This is the first worked example of the three-step test, on the rain argument, one rule a click. The key: R stands for "it rains" and C for "the game is canceled". The premises are IF R THEN C and R; the conclusion is C.

**Step 1: the premises** (click 1). Line 1, IF R THEN C; line 2, R. **Step 2: NOT the conclusion** (click 2). Line 3, NOT C. These three lines suppose a counterexample: the IF holds, it rains, and the game is not canceled.

**Step 3: break lines down** (click 3). Lines 2 and 3 are a letter and a NOT-letter, so only line 1 can be broken down. It is an IF…THEN, so it branches: NOT R on the left, C on the right. The left path holds NOT R and, on line 2, R: CLOSED. The right path holds C and, on line 3, NOT C: CLOSED. **Every path is closed** (click 4): the supposed counterexample is impossible, so the argument is **valid**.

This matches the table on "What validity requires", which found no counterexample to the same argument by looking at every row. The tree found the same answer by following the supposition. And since the tree looked only at the form, every argument of the form modus ponens, including the milk and Farah arguments on the last slide, is valid too.

What this shows: every path closes, so the rain argument is valid; anyone who doubts the conclusion has to doubt a premise, not the step.

Note: Clicks: premises, NOT the conclusion, the IF branch, the verdict, the takeaway. Ask before click 3: "which line can be broken down, and does it stack or branch?"

---

## Modus tollens

<!-- outcome: 4 teach -->

<!-- .slide: class="compact" -->

<img class="sticker" src="deck-images/u05/famous-bun.png" alt="A large glazed bun on a plate">

**Modus tollens:** from IF P THEN Q and NOT Q, conclude NOT P. You deny (say false) the consequent, and the antecedent goes too.

| Premise: IF P THEN Q | Premise: NOT Q | Conclusion: NOT P |
|---|---|---|
| If my suitcase was loaded onto my flight, the app shows a gate scan. | The app shows no gate scan. | So my suitcase wasn't loaded. |
| If the dog got into the trash, there's garbage on the floor. | There's no garbage on the floor. | So the dog didn't get into the trash. |
| If the bakery's famous bun is sold out, there's a sign in the window. | There's no sign in the window. | So the bun isn't sold out. |

<p class="fragment"><strong>Why it feels right:</strong> if P had happened, Q would have happened too. Q did not happen, so P did not either.</p>

Reading:
The second form also starts from IF P THEN Q, but its second premise denies the consequent: NOT Q. Its conclusion denies the antecedent: NOT P. This is **modus tollens**, Latin for roughly "the way of taking away": take away the consequent, and the antecedent goes with it.

Read the rows. A traveler has landed without a suitcase: "If my suitcase was loaded onto my flight, the app shows a gate scan. The app shows no gate scan. So my suitcase wasn't loaded." A pet owner comes home: "If the dog got into the trash, there's garbage on the floor. There's none. So the dog didn't get into the trash." On the island, at the bakery famous for one bun: "If the famous bun is sold out, there's a sign in the window. There's no sign. So the bun isn't sold out."

Why it feels right (click 1): the IF rules out the world where the antecedent happens and the consequent does not. So if the antecedent had happened, the consequent would have too. The second premise says the consequent did not happen. So the antecedent cannot have happened. This is how a failed prediction counts against an idea: if the idea were right, we would see the result; we do not; so the idea is wrong.

Note: The suitcase argument carried over from the first 5A (pool `u05-cw-lost-luggage`). The other two written for the course.

---

## Modus tollens: the tree

<!-- outcome: 4 model -->
<!-- outcome: 3 model -->

<!-- .slide: class="compact" -->

> "If my suitcase was loaded onto my flight, the app shows a gate scan. It shows none. So it wasn't loaded."

**P**: my suitcase was loaded. **Q**: the app shows a gate scan. New: the conclusion is NOT P, so line 3 is **NOT NOT P**.

<div class="map-pair">
<div>

1. Clicks 1, 2: the premises, then NOT the conclusion: NOT NOT P.
2. Click 3: stack first. NOT NOT P gives P.
3. Click 4: line 1 branches: NOT P, or Q.
4. Click 5: NOT P clashes with P; Q clashes with NOT Q (line 2). Both CLOSED: valid.

</div>
<div>

```tree
premises: IF P THEN Q | NOT Q
so: NOT P
start: click
```

</div>
</div>

<p class="fragment"><strong>What this shows:</strong> every path closes, so the lost-bag argument is valid.</p>

Reading:
The steps are the same as for modus ponens; what is new is that the conclusion already has a NOT in it, so step 2 makes a double NOT, and the NOT NOT rule gets used. The key: P stands for "my suitcase was loaded onto my flight" and Q for "the app shows a gate scan". The premises are IF P THEN Q and NOT Q; the conclusion is NOT P.

**Step 1** (click 1): line 1, IF P THEN Q; line 2, NOT Q. **Step 2** (click 2): NOT in front of the conclusion. The conclusion is NOT P, so line 3 is **NOT NOT P**.

**Step 3.** Two lines can be broken down. **Stack before you branch**: the double NOT first (click 3). NOT NOT P gives P, line 4. Then the IF…THEN (click 4): NOT P on the left, Q on the right. The left path holds NOT P, which clashes with P on line 4 (and with NOT NOT P on line 3): CLOSED. The right path holds Q, which clashes with NOT Q on line 2: CLOSED. **Every path is closed** (click 5): valid.

What this shows: every path closes, so the lost-bag argument is valid. If both premises are true, the suitcase was not on this flight, so the search should start where it was last scanned.

Note: Clicks: premises, NOT the conclusion (a double NOT), NOT NOT P to P, the IF branch, the verdict, the takeaway. Point at the order: "stack before you branch".

---

## Affirming the consequent

<!-- outcome: 4 teach -->

<!-- .slide: class="compact" -->

**Affirming the consequent:** from IF P THEN Q and Q, conclude P. It is **invalid** (the next slide shows why).

| Premise: IF P THEN Q | Premise: Q | Conclusion: P |
|---|---|---|
| If there's a leak under our road, all our water bills go up. | All our water bills have gone up. | So there's a leak. |
| If the power is out, the fridge is quiet. | The fridge is quiet. | So the power is out. |
| If Bo won the bun-eating contest, there are crumbs on his shirt. | There are crumbs on his shirt. | So Bo won. |

<p class="fragment"><strong>Why it tempts:</strong> it looks like modus ponens run backwards. It treats IF P THEN Q as if it also said its converse, IF Q THEN P.</p>

Reading:
The third form starts from IF P THEN Q again, but its second premise affirms the consequent, Q, and it concludes the antecedent, P. It is called **affirming the consequent**, because that is what its second premise does. Unlike the first two forms, it is **invalid**.

Read the rows, and look for another way the consequent could have come true. All the water bills on a street could go up because the water company raised its prices, with no leak at all. A fridge can be quiet because it is between cooling cycles, with the power on. Bo could have crumbs on his shirt because he simply ate a bun, without winning anything. In each case the premises can be true and the conclusion false.

Why it tempts (click 1): it looks like modus ponens run backwards, and it quietly treats the IF as if it also said its converse. "If there's a leak, the bills go up" does not say "if the bills go up, there's a leak", just as "if it rains, the street gets wet" does not say "if the street gets wet, it rained" (the street cleaner, on "IF does not run backwards"). You met the same pattern in lecture 1B: a successful prediction ("if the fever is carried on hands, washing will cut the deaths; the deaths fell") supports an idea but cannot prove it, because "so the idea is right" affirms the consequent.

Note: The water-bill argument carried over from the first 5A (pool `u05-cw-water-bills-leak`). The Semmelweis callback is one sentence in this Reading, as the brief allows (registered with `also: ['05a']`).

---

## Affirming the consequent: the tree

<!-- outcome: 4 model -->
<!-- outcome: 3 model -->

<!-- .slide: class="compact" -->

"If there's a leak under our road, all our water bills go up. They have gone up. So there's a leak."<br>**P**: there is a leak under our road. **Q**: all our water bills go up.

<div class="map-pair">
<div>

1. Clicks 1, 2: the premises, then NOT the conclusion: NOT P.
2. Click 3: line 1 branches: NOT P, or Q.
3. Click 4: neither path holds a statement and its NOT, and nothing is left to break down. Both OPEN: invalid.

<div class="fragment">

The open path as a row (a letter alone T, a NOT-letter F):

| Row | P | Q | IF P THEN Q | Q | So: P |
|:---:|:---:|:---:|:---:|:---:|:---:|
| 3 | F | T | T | T | **F** |

</div>

</div>
<div>

```tree
P: there is a leak under our road | there is no leak under our road
Q: all our water bills go up | our water bills do not all go up
premises: IF P THEN Q | Q
so: P
start: click
```

</div>
</div>

<p class="fragment"><strong>What this shows:</strong> invalid. No leak, and the bills go up anyway.</p>

Reading:
The first two forms were valid. This one is not, and the tree shows it in a new way: a path that stays **open**. The key: P stands for "there is a leak under our road" and Q for "all our water bills go up".

**Step 1** (click 1): line 1, IF P THEN Q; line 2, Q. **Step 2** (click 2): line 3, NOT P. **Step 3** (click 3): the IF…THEN branches, NOT P on the left, Q on the right. Now look for contradictions. The left path holds Q, NOT P and NOT P: no statement with its NOT. The right path holds Q, NOT P and Q: none either. Nothing is left to break down. So both paths are **OPEN** (click 4): the supposed counterexample is possible, and the argument is **invalid**.

**Reading the open path** (click 5), as on "Closing a path, and reading an open one". An open path is a possible world in which every line on it is true. Read only the single letters and NOT-letters on it: a letter on its own is T, a NOT-letter is F. Here the path holds NOT P and Q, so P is F and Q is T. In words: there is no leak, and all the water bills go up anyway. That is row 3 of the table. In row 3 the first premise, IF P THEN Q, is T (its antecedent is false); the second premise, Q, is T; and the conclusion, P, is F. Every premise true and the conclusion false: a counterexample, found by the tree without listing the rows.

What this shows: a path stays open, so the water-bill argument is invalid: the premises could both be true with no leak at all. That does not show there is no leak. Calling the water company is still sensible; the bills alone cannot prove it.

Note: Clicks: premises, NOT the conclusion, the IF branch, the verdict (both paths OPEN, with the counterexample in words), then the row, then the takeaway. Both open paths give the same counterexample.

---

## Denying the antecedent

<!-- outcome: 4 teach -->

<!-- .slide: class="compact" -->

**Denying the antecedent:** from IF P THEN Q and NOT P, conclude NOT Q. It is **invalid** (the next slide shows why).

| Premise: IF P THEN Q | Premise: NOT P | Conclusion: NOT Q |
|---|---|---|
| If I study law, I'll get a well-paid job. | I'm not studying law. | So I won't get a well-paid job. |
| If you take the express bus, you'll be on time. | You're not taking the express bus. | So you won't be on time. |
| If Emeka takes the ferry, he reaches the market by nine. | Emeka doesn't take the ferry. | So he doesn't reach the market by nine. |

<p class="fragment"><strong>Why it tempts:</strong> it treats P as the only way to get Q, as if the converse, IF Q THEN P, were true. But the IF never said that: Q can come about some other way.</p>

Reading:
The fourth form starts from IF P THEN Q, denies the antecedent (NOT P), and concludes that the consequent is false (NOT Q). It is called **denying the antecedent**, because that is what its second premise does. Like affirming the consequent, it is **invalid**.

Read the rows, and look for another road to the consequent. A student who studies history instead of law might still get a well-paid job. You might be on time without the express bus, by taking a cab. Emeka might walk to the market and get there by nine anyway. In each case the premises can be true and the conclusion false.

Why it tempts (click 1): it treats the antecedent as the only way to get the consequent, as if the converse, IF Q THEN P, were true as well (the same mistake as affirming the consequent). But the IF says only what happens when P is true; it says nothing about the worlds where P is false. Those are rows 3 and 4 of the table, and in row 3 the consequent is true anyway.

Note: The law-degree argument carried over from the first 5A (pool `u05-cw-law-degree-antecedent`). The other two written for the course.

---

## Denying the antecedent: the tree

<!-- outcome: 4 model -->
<!-- outcome: 3 model -->

<!-- .slide: class="compact" -->

> "If I study law, I'll get a well-paid job. I'm not studying law. So I won't get a well-paid job."

**P**: I study law. **Q**: I get a well-paid job.

<div class="map-pair">
<div>

1. Clicks 1, 2: the premises, then NOT the conclusion: NOT NOT Q.
2. Click 3: stack first. NOT NOT Q gives Q.
3. Click 4: line 1 branches: NOT P, or Q.
4. Click 5: no path holds a statement and its NOT. Both OPEN: invalid. The open path reads P F, Q T.

</div>
<div>

```tree
P: I study law | I do not study law
Q: I get a well-paid job | I do not get a well-paid job
premises: IF P THEN Q | NOT P
so: NOT Q
start: click
```

</div>
</div>

<p class="fragment"><strong>What this shows:</strong> both paths stay open, so the law-degree argument is invalid.</p>

Reading:
This tree uses everything so far: a double NOT, stacking before branching, and reading an open path. The key: P stands for "I study law" and Q for "I get a well-paid job". The premises are IF P THEN Q and NOT P; the conclusion is NOT Q.

**Step 1** (click 1): line 1, IF P THEN Q; line 2, NOT P. **Step 2** (click 2): the conclusion is NOT Q, so line 3 is NOT NOT Q. **Step 3.** Stack before you branch: NOT NOT Q gives Q, line 4 (click 3). Then the IF…THEN branches: NOT P on the left, Q on the right (click 4). The left path holds NOT P, Q and NOT P: no contradiction. The right path holds NOT P, Q and Q: none either. Both paths are **OPEN** (click 5), so the argument is **invalid**.

The counterexample, read off either open path: NOT P and Q, so P is F and Q is T. In words: I do not study law, and I get a well-paid job anyway, as a history graduate who goes into teaching, publishing or business might. That is row 3 again, the same kind of world that broke affirming the consequent.

What this shows: both paths stay open, so the law-degree argument is invalid: not studying law does not rule out a well-paid job.

Note: Clicks: premises, NOT the conclusion, NOT NOT Q to Q, the IF branch, the verdict with the counterexample, the takeaway.

---

## Four forms, four names

<!-- outcome: 4 teach -->

| Form | Name | The tree | Verdict |
|---|---|---|---|
| IF P THEN Q. P. So Q. | **modus ponens** | every path closes | **valid** |
| IF P THEN Q. NOT Q. So NOT P. | **modus tollens** | every path closes | **valid** |
| IF P THEN Q. Q. So P. | **affirming the consequent** | a path stays open | **invalid** |
| IF P THEN Q. NOT P. So NOT Q. | **denying the antecedent** | a path stays open | **invalid** |

Both invalid forms are broken by the same world: the antecedent false and the consequent true (row 3).

Reading:
You have now seen each of the four commonest forms of argument with IF, defined with examples and tested with a tree. This slide puts them side by side so you can see the pattern. All four start from the same premise, IF P THEN Q. What differs is the second premise and the conclusion.

**Modus ponens** affirms the antecedent (P) and concludes the consequent (Q): valid. **Modus tollens** denies the consequent (NOT Q) and concludes NOT P: valid. **Affirming the consequent** affirms the consequent (Q) and concludes the antecedent (P): invalid. **Denying the antecedent** denies the antecedent (NOT P) and concludes NOT Q: invalid.

Do not learn this as "affirming is good, denying is bad": one of each is valid. Learn it this way instead. The valid forms use the IF the way it runs: from the antecedent forward to the consequent, or from a missing consequent back to a missing antecedent. The invalid forms would work only if the converse, IF Q THEN P, were true as well. Both are broken by the same possible world, the antecedent false and the consequent true: row 3. And if you ever forget which name goes with which verdict, you do not need to remember: grow the tree.

Note: Board: "TWO VALID, TWO INVALID; ROW 3 BREAKS BOTH INVALID ONES." Carroll's Tortoise and Achilles, a Reading paragraph in the first 5A, is cut.

---

## Try it: name the form, then grow the tree

<!-- outcome: 3, 4 practice -->

<!-- .slide: class="compact" -->

Do: Write a key. Name the form. Then grow the tree, say valid or invalid, and if invalid give the counterexample in words.

Q: *Candor Island.* "If the ferry horn sounds twice, the ferry is leaving early. It isn't leaving early. So the horn didn't sound twice."

Q: *Candor Island.* "If the goats got into the market, the cabbages are gone. The cabbages are gone. So the goats got into the market."

Q: *Optional challenge.* **Emeka:** "IF I am a knight THEN Farah is a knight." Key: **E**: Emeka is a knight. **R**: Farah is a knight. Work out what each of them is. (Hint: when is an IF…THEN false?)

Reading:
This practice is your own trees, with nothing filled in: name the form, then use the three steps. The last item is a puzzle that uses the IF table. Do all three before reading on.

(1) **Modus tollens: valid.** Key: H, the ferry horn sounds twice; E, the ferry is leaving early. Premises IF H THEN E and NOT E; NOT the conclusion: NOT NOT H. Stack before you branch: NOT NOT H gives H. Then IF H THEN E branches: NOT H (closes against H) and E (closes against NOT E). Every path is closed.

(2) **Affirming the consequent: invalid.** Key: G, the goats got into the market; C, the cabbages are gone. Premises IF G THEN C and C; NOT the conclusion: NOT G. IF G THEN C branches: NOT G and C. Neither path holds a statement and its NOT, so both are open. The counterexample: G is F and C is T. The goats did not get in, and the cabbages are gone anyway (a cook bought them all, perhaps).

(3) *Optional.* **Both are knights** (E is T, R is T). Suppose Emeka is a knave. Then his sentence is false. An IF…THEN is false in one row only: the antecedent true and the consequent false. So "I am a knight" would be true: Emeka is a knight. Contradiction. So Emeka is a knight, and his sentence is true. Its antecedent, "I am a knight", is true, so by modus ponens its consequent is true too: Farah is a knight. That agrees with the lighthouse puzzle. (Lecture 5B grows the "knave" half as a tree, with a rule for a NOT in front of an IF.)

Note: Eight minutes. Items 1 and 2 carried over from the first 5A. Item 3 is bank puzzle 4, checked by trying all four cases (only "both knights" fits). Students who say "Emeka is a knight because the sentence starts with that" have guessed, not shown.

---

## What to take away

<!-- outcome: none -->

- Each **row** of a truth table is one possible world. **NOT** flips; **AND** is true in one row; **OR** and **IF…THEN** are false in one row.
- **IF P THEN Q** is not its converse, IF Q THEN P.
- A **truth tree** is "suppose, follow, look for a contradiction", written down.
- **Test:** premises; NOT the conclusion; break down. All closed: **valid**. One open: **invalid**, and the open path is a counterexample.
- **Modus ponens**, **modus tollens**: valid. **Affirming the consequent**, **denying the antecedent**: invalid.

Reading:
If you remember one thing, remember the move from Amara's puzzle: suppose, follow what it forces, and look for a contradiction. You solved the island puzzles with it, and a truth tree is that same move written down, so that every step can be checked.

A truth table lists the possible worlds, one per row, and the four operators each get an exact meaning from one: NOT flips true and false; AND is true in one row only, when both parts are true; OR is false in one row only, when both parts are false; IF…THEN is false in one row only, when its antecedent is true and its consequent false. Swapping the parts of an IF gives its converse, which says something different. Each tree rule is read off a table: one way to be true, stack; more than one way, branch.

To test an argument, write the premises, write NOT in front of the conclusion, and break the lines down. If every path closes, there is no counterexample, and the argument is valid. If a path stays open, its letters are a counterexample, and the argument is invalid. Of the four forms with IF, modus ponens and modus tollens are valid; affirming the consequent and denying the antecedent are not, because they would need the converse. Next time: three more rules, longer trees, arguments with OR, and one of the most famous arguments in philosophy.

The unit's graded activity, "NOT, AND, OR, IF", uses both lectures: island puzzles solved by supposing, truth tables to fill in, sentences to put into operators, and trees, guided at first and then your own. The rule card is one tap away in the activity, so you do not need to memorize the tables; you do need to know how to use them.

Note: One minute.

---

## Review: key terms

<!-- outcome: none -->

<!-- .slide: class="compact" -->

| Term | Meaning |
|---|---|
| **Statement; letter; key** | True or false sentence; a letter for a whole one; the key gives it plain, with no NOT. |
| **Possible world; row; truth table** | One complete way things could be; a table lists them, one per row. |
| **NOT, AND, OR, IF…THEN** | NOT flips. AND is true in one row; OR and IF…THEN are false in one row. |
| **Antecedent; consequent; converse** | In IF P THEN Q, P is the antecedent, Q the consequent. IF Q THEN P is the converse. |
| **Main operator; contradiction** | The operator outside every parenthesis. A statement and its NOT, both true: impossible. |
| **Truth tree; starting lines; line** | A search for a world where the starting lines (supposed true) all are. A line: one numbered statement. |
| **Check mark; NOT-letter** | Check: line broken down. NOT-letter: NOT before one letter; it cannot be broken down. |
| **Path; stack; branch** | One way its lines could all be true. Stack: both true. Branch: one or the other. |
| **CLOSED; OPEN** | Closed: a statement and its NOT on it. Open: not closed, nothing left: a possible world. |
| **Form; the four forms** | Pattern of letters and operators. Modus ponens, tollens: valid. Affirming the consequent, denying the antecedent: invalid. |

Reading:
This is your glossary for the lecture, alongside the terms from unit 4 (valid, invalid, counterexample, form). If you can explain each term and give an example of your own, you are ready for the unit activity. Two reminders. "Only if" introduces the consequent: "P only if Q" is IF P THEN Q. And OR in this course is inclusive: P OR Q is true when both parts are true.

Note: Reference.

---

## Check yourself

<!-- outcome: 1, 2, 3, 4 check -->

<!-- .slide: class="compact" -->

Q: *Candor Island.* Goro is a knave and Chidi is a knight. True or false? (a) Goro is a knight OR Chidi is a knight. (b) Goro is a knight AND Chidi is a knight. (c) IF Goro is a knight THEN Chidi is a knave.

Q: Write a key, then put it into operators: "The bakery sells its famous bun only if the oven isn't broken."

Q: Grow a tree for these two lines. Can they both be true? **IF P THEN Q** and **P AND NOT Q**.

Q: *Candor Island.* Name the form and test it with a tree: "If Farah won the kite contest, there's a party at the lighthouse. Farah didn't win. So there's no party."

Reading:
Answers. One question for each outcome, in order.

(1) Let G be "Goro is a knight" (F) and C be "Chidi is a knight" (T). (a) **True**: an OR needs only one true part, and C is true (row 3). (b) **False**: an AND needs both parts true, and G is false (row 3). (c) **True**: an IF…THEN is false only when its antecedent is true and its consequent false, and here the antecedent, "Goro is a knight", is false. (The consequent, "Chidi is a knave", is NOT C, which is false too, so this is row 4 of the IF table.) This is the row people find odd, so check it against the IF table.

(2) Key: S, the bakery sells its famous bun; O, the oven is broken. **IF S THEN NOT O.** The part after "only if" is the consequent, and "isn't broken" is NOT O.

(3) **No, they cannot both be true.** Stack before you branch: P AND NOT Q gives P and NOT Q. Then IF P THEN Q branches: NOT P (closes against P) and Q (closes against NOT Q). Every path is closed. (P AND NOT Q describes the one row that makes the IF false: the promise broken.)

(4) **Denying the antecedent: invalid.** Key: W, Farah won the kite contest; L, there is a party at the lighthouse. Premises IF W THEN L and NOT W; NOT the conclusion: NOT NOT L, which gives L. IF W THEN L branches: NOT W and L. Both paths are open. The counterexample: W is F and L is T. Farah did not win, and there is a party at the lighthouse anyway (for the keeper's birthday, say).

Then the unit activity, "NOT, AND, OR, IF", described on "What to take away".

Note: Five minutes at the end of class, or leave for the reading. Items 2-4 carried over from the first 5A with the new island words; item 1 uses Goro and Chidi as the lecture fixed them. The activity is mentioned in the Readings of this slide and the takeaways (no separate slide, to keep the deck under 47).
