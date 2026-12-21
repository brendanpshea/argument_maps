# 5A · Four operators and a first tree

<!-- outcome: none -->

Unit 5: NOT, AND, OR, IF

Note: 75 minutes. Knights and knaves, the harder puzzle, outcomes, why four words 6 · statements, letters, possible worlds 8 · NOT, AND and the "suppose" move, OR and Chidi, Try-it 14 · the promise, the IF table (reading IFs, "Q if P"), the converse, "only if", parentheses and the main operator, Try-it 15 · validity, what a tree is, how to grow a tree, the four rules, closing and open paths, a whole tree 15 · the three-step test, forms, the four named forms each with its tree, the table of names, Try-it 15 · close 2. The deck doubles as the textbook chapter, so it is longer than you will show: slides marked "Reference" can be left for the reading. Students arrive from unit 4 with valid, invalid, counterexample, finding the form, and Bessie the cow. Notation (the instructor's): operators in capitals; letters for whole statements with a key every time; parentheses; T and F; no other symbols and no arrows. Truth tables define the operators; trees test arguments. Practice is set on Candor Island, where knights say only true things and knaves only false ones, an old genre made famous by Raymond Smullyan; no puzzle or wording of his is used. The island's facts are fixed: Amara, Goro and Hana are knaves; Bo, Chidi, Dalia, Emeka and Farah are knights (`course/worlds.yaml`). Everyday examples are nameless and are referred to by subject (the rain argument, the lost-bag argument, the water-bill argument, the law-degree argument).

---

## Knights and knaves

<!-- outcome: none -->

<!-- .slide: class="compact" -->

<img class="sticker" src="deck-images/u05/island.png" alt="A cartoon island with a lighthouse on a point, a harbor with a ferry, a market and a bakery with a bun on its sign">

Everyone on Candor Island is a **knight**, who says only true things, or a **knave**, who says only false things.

<div class="q-item">

```passage marks=off
**Goro:** "This island has no lighthouse."

**Farah:** "Goro is a knave."
```

Q: You step off the ferry beside the lighthouse. Which kind of islander is each speaker?

</div>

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

<div class="q-item">

```passage marks=off
Amara says, "Bo **and** I are **both** knaves."
```

Q: The two of them look exactly alike, as knights and knaves always do, so looking will not help. Which kind is each of them? Write down your answers and your reasons.

</div>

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
These four outcomes are what the lecture is for. First come four small words, **NOT**, **AND**, **OR** and **IF…THEN**, which logicians call **operators**. Each gets an exact meaning from a small table. Next you learn to put English sentences into these operators, with letters, a key and parentheses. Then comes the method of this unit, the **truth tree**, which is the puzzle move from the island written down. Last, you use trees to test arguments, and four common kinds of argument with IF get their standard names. As always, you see each idea first, then worked examples, and only then a question to try alone. The "Check yourself" slide at the end has one question for each outcome.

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

The plan is to define each word exactly, with a table, and then test arguments with a tree. This lecture tests the milk argument; the other two need rules from the next lecture.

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

A long sentence becomes one letter, and with the content out of the way you can see the pattern of the small words that join statements (as with groups in unit 4).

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

Let **R** be "it rains today" and **C** be "the game is canceled."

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

A **truth table** is the list of possible worlds from the last slide, with one more column: whether a new statement is true or false in each world. NOT S has one letter, so two rows. In row 1, S is T: the store is open, so "the store is not open" is F. In row 2, S is F, so NOT S is T. That is all NOT does.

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

Let **R** be "the rent is paid" and **L** be "the lights are on."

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

Now the table, with R for "the rent is paid" and L for "the lights are on". There are two letters, so four rows, in the usual order. Read each row across. Row 1: rent paid, lights on: the AND is true. Row 2: rent paid, lights off: false, because one part fails. Row 3: rent not paid, lights on: false. Row 4: neither: false. So **an AND is true in exactly one row**, row 1.

Note: Say the slogan aloud: "AND is true in one row." If students object that "but" means more than "and": agree, and say the extra is tone, not truth.

---

## Suppose, follow, look for a contradiction

<!-- outcome: 1 teach -->

```passage marks=off
Amara says, "Bo **and** I are **both** knaves."
```

Nothing can be checked by looking. But one fact helps: a knight's sentence is true, and a knave's is false. So **an islander is a knight exactly when what they said is true.**

**The move:**

1. **Suppose** an answer (say, "Amara is a knight").
2. **Follow** what it forces (then her sentence is true).
3. **Look for a contradiction**, a statement and its NOT, both true at once. That cannot happen, so the supposition that led to it is false.

Reading:
This slide names the move that the whole unit is built on, and the next slide uses it to solve Amara's puzzle. The puzzle was hard because nothing could be checked by looking. But one fact about the island helps. A knight's sentences are all true and a knave's are all false, so an islander is a knight exactly when what they said is true. That lets us reason without looking: if we suppose Amara is a knight, we may treat her sentence as true; if we suppose she is a knave, we may treat it as false.

The move has three steps. **Suppose** an answer. **Follow** what it forces, using the meanings of the small words. **Look for a contradiction**, which is a statement and its NOT, both true at once, such as "Amara is a knight" and "Amara is a knave". Nothing can be both, so if a supposition leads to a contradiction, the supposition is false, and the other answer must be right.

Note: Go back to the answers collected on "A harder puzzle". Board: "SUPPOSE. FOLLOW. CONTRADICTION?" Leave it up all lecture: a tree is this move written down.

---

## AND at work: Amara's puzzle

<!-- outcome: 1 model -->

```passage marks=off
Amara says, "Bo **and** I are **both** knaves."
```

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

Suppose Amara is a knight. Then her sentence is true. It is an AND, so both parts are true: she is a knave, and Bo is a knave. But we supposed she is a knight. Contradiction. So she is not a knight: **Amara is a knave**.

In the second row, Amara is a knave. Then her sentence is false. An AND is false when at least one part is false. Her own part, "I am a knave", is true: we just found that out. So the false part must be the other one, "Bo is a knave". Bo is not a knave: **Bo is a knight**. In the AND table, with P for "Amara is a knave" and Q for "Bo is a knave", this is row 2: P true, Q false, so the AND is false, as a knave's sentence must be.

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

Let **L** be "the bus is late" and **M** be "I missed it."

| Row | L | M | L OR M |
|:---:|:---:|:---:|:---:|
| 1 | T | T | <span class="fragment" data-fragment-index="1">T</span> |
| 2 | T | F | <span class="fragment" data-fragment-index="1">T</span> |
| 3 | F | T | <span class="fragment" data-fragment-index="1">T</span> |
| 4 | F | F | <span class="fragment" data-fragment-index="1">**F**</span> |

<p class="fragment"><strong>OR is false in exactly one row:</strong> row 4. Row 1 is true: in this course, OR allows both.</p>

Reading:
The third operator is **OR**. An OR statement claims that at least one of its parts is true. "The soup has onions or garlic" is true if it has onions, or garlic, or both. "The bus is late or I missed it" is true if at least one of those happened. On the island, "Chidi is a knight or Dalia is a knight" is C OR D, with C and D for "Chidi is a knight" and "Dalia is a knight".

The table, with L for "the bus is late" and M for "I missed it". Row 1: the bus is late and I missed it anyway: the OR is true. Row 2: late, and I did not miss it: true. Row 3: not late, and I missed it: true. Row 4: not late, and I did not miss it, so I should be on it: the OR is false. So **an OR is false in exactly one row**, when both parts are false. Compare AND, which was *true* in exactly one row.

Look again at row 1. When both parts are true, the OR is still true. A soup with onions *and* garlic has not made "onions or garlic" false. This "at least one, maybe both" OR is the one the course always means. Sometimes English means "one or the other, but not both", as when a sandwich comes with soup or salad. Then say it in full: "at least one, and not both". A later slide shows how to write that with parentheses.

Note: Slogan: "OR is false in one row." The exclusive "or" is said in words here and written with parentheses on "The main operator, and how to translate".

---

## OR at work: Chidi's puzzle

<!-- outcome: 1 model -->

```passage marks=off
Chidi says, "I am a knave **OR** Dalia is a knight."
```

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

Suppose Chidi is a knave. Then his sentence is false, so both of its parts are false. The first part, "I am a knave", is false, which means Chidi is not a knave: he is a knight. That contradicts the supposition. So **Chidi is a knight**.

In the second row, Chidi is a knight. Then his sentence is true, so at least one part is true. The first part, "I am a knave", is false, because he is a knight. So the true part must be the second one: **Dalia is a knight**.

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

In the first puzzle, **Hana is a knave, and Goro is a knave**. Suppose Hana is a knight: then her AND is true, so both parts are true, and the first part says she is a knave. Contradiction. So Hana is a knave, and her sentence is false: at least one part is false. The first part, "I am a knave", is true. So the second part is the false one: Goro is not a knight. He is a knave, which agrees with the lighthouse puzzle.

In the second, **Emeka is a knight, and Goro is a knave**. Suppose Emeka is a knave: then his OR is false, so both parts are false, including "I am a knave". Contradiction. So Emeka is a knight, and his OR is true. Its first part is false, so its second part is true: Goro is a knave. This is Chidi's puzzle with new names.

In the third, **Bo is a knight**. From puzzle 1, Hana is a knave, so Bo's sentence is true, and only a knight says true things. (On its own, without puzzle 1, Bo's sentence would leave both possibilities open: suppose he is a knight, and Hana is a knave; suppose he is a knave, and Hana is a knight. Neither supposition contradicts itself. A puzzle can leave something open, and that is worth noticing.)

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

In row 1, you help, and you get pizza. The promise is kept. In row 2, you help, and there is no pizza. The promise is broken: you did your part and your friend did not. In row 3, you do not help, and your friend buys you pizza anyway. Broken? No: your friend said what would happen *if* you helped, and said nothing about what would happen if you did not. Buying pizza anyway is generous, not dishonest. In row 4, you do not help, and there is no pizza. Not broken either; nobody expected pizza.

So the promise is broken in exactly one row: when the IF-part happens and the THEN-part does not. **This is the rule we use for every IF…THEN in this course:** it is false only in that one row. In the other three rows nobody can call your friend a liar, so the statement counts as true. Rows 3 and 4 feel strange to some people at first, because nothing much happened in them. But "not broken" is the only sensible verdict there, and "not false" means true.

Note: Take a show of hands on each row before the click. Row 3 is where students hesitate: ask "would you call your friend a liar?" Written for the course. Say plainly that this is the rule the course uses; do not open the debate about everyday conditionals.

---

## IF…THEN: the table

<!-- outcome: 1 teach -->
<!-- outcome: 1 model -->

<!-- .slide: class="compact" -->

**IF P THEN Q** is false in exactly one row: P true and Q false. In the other three rows it is true.

An IF, read row by row:

- "If it rains, the game is canceled."

Let **P** be "it rains" and **Q** be "the game is canceled."

| Row | P | Q | IF P THEN Q | In words |
|:---:|:---:|:---:|:---:|---|
| 1 | T | T | <span class="fragment" data-fragment-index="1">T</span> | rain, canceled: as said |
| 2 | T | F | <span class="fragment" data-fragment-index="1">**F**</span> | rain, game played: **broken** |
| 3 | F | T | <span class="fragment" data-fragment-index="1">T</span> | no rain, canceled: not broken |
| 4 | F | F | <span class="fragment" data-fragment-index="1">T</span> | no rain, game played: not broken |

<div class="fragment">

- The **antecedent** is the IF-part (here P); the **consequent** is the THEN-part (here Q).
- Find an IF's one false row: "If the meter flashes red, the parking time is up" is false only if it flashes red and time is left. Likewise "If the rent is late, there's a $50 fee."
- **"Q if P"** is IF P THEN Q in the other word order: "The alarm sounds if the door opens" is IF the door opens THEN the alarm sounds.

</div>

Reading:
This slide turns the promise into the table for IF…THEN, reads other IFs against it, and gives the two parts of an IF their standard names. The promise was broken in one row only, and every IF works the same way: **an IF…THEN is false in exactly one row, the IF-part true and the THEN-part false.**

The example on the slide is not a promise: "If it rains, the game is canceled", with P for "it rains" and Q for "the game is canceled". Row 1: it rains and the game is canceled: just what the sentence said, so it is true. Row 2: it rains and the game is played anyway: the sentence is broken, so it is false. Row 3: it does not rain, and the game is canceled anyway (perhaps the other team could not come). The sentence only said what happens when it rains; it made no claim about dry days, so it has not been broken, and it counts as true. Row 4: no rain, and the game is played: again nothing it said has been broken, so it is true. Rows 3 and 4 are true for the same reason as in the promise: when the IF-part does not happen, the sentence cannot have been broken.

Now the names. The part after IF, here "it rains", is the **antecedent**, which means "the one that goes before". The part after THEN, here "the game is canceled", is the **consequent**, "the one that follows". Say them aloud once: an-te-SEE-dent, CON-se-quent.

Checking any IF works the same way: look for its one false row, the antecedent true and the consequent false. "If the meter flashes red, the parking time is up" is false only if the meter flashes red while time is left. "If the rent is late, there's a $50 fee" is false only if the rent is late and no fee is charged. When the antecedent is false (a meter not flashing, rent on time), the sentence has not been broken, so it counts as true.

English often puts the IF-part second. "The alarm sounds if the door opens" is "Q if P": it means exactly the same as IF the door opens THEN the alarm sounds, and only the word order differs. The antecedent is whatever comes right after "if", wherever it sits. A check that always works: ask what would break the sentence. The alarm breaks its word only if the door opens and it stays silent: antecedent true, consequent false.

Three tables now share a pattern worth remembering: AND is true in one row; OR is false in one row; IF…THEN is false in one row.

Note: The names come after the promise has made the idea clear. Ask "what one world would make this false?" for each extra IF before reading the answer, and "what comes right after 'if'?" for the alarm sentence.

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

Let **P** be "it rains" and **Q** be "the street gets wet."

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

## Another way to say IF: "P only if Q"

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

A check settles any doubt: ask what would break the sentence. An IF is broken in one world only, the antecedent true and the consequent false. "The car starts only if there is gas" is broken by exactly one world: the car starting with an empty tank. The antecedent is the part that is true in that world (the car starts), and the consequent is the part that is false (there is gas). Some books put this as two words: the antecedent is **sufficient** for the consequent (enough to guarantee it), and the consequent is **necessary** for the antecedent (required for it).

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

A **NOT** applies only to what comes right after it. In NOT P AND W, the NOT goes with P alone: "the pizza didn't arrive, but the wings did". **Parentheses** group. To put a NOT in front of a bigger piece, put the piece in parentheses: NOT (P AND W) says "not both arrived", which leaves open which one is missing. Same letters, same operators, different grouping, different statement: if the pizza came and the wings did not, the second sentence is true and the first is false.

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

Q: "Neither Hana nor Amara is a knight."

Q: "The meeting is on Monday or on Tuesday, but not both."

Reading:
This practice uses the last few slides: the four operators, "if" and "only if", parentheses, and the four-step recipe. Write a key first, then the sentence. Other letters are fine, as long as your key says what they stand for. Do all six before reading on.

For the first sentence, use the key L, the library is open today. The translation is **NOT L**. The key gives the plain statement; the NOT is written as an operator.

For the second, use the keys D, the dog has been fed, and C, the cat has been fed. The translation is **D AND NOT C**. "But" works as AND, and the NOT goes on C alone.

For the third, use the keys H, the oven is hot, and L, the light is on. The translation is **IF L THEN H**. The part right after "if" is the antecedent, even though it comes second.

For the fourth, use the keys B, you board, and K, you have a ticket. The translation is **IF B THEN K**. The part right after "only if" is the consequent. A ticket is required for boarding, not enough for it (you might still miss the flight).

For the fifth, use the keys H, Hana is a knight, and A, Amara is a knight. The translation is **NOT (H OR A)**. "Neither… nor" is NOT in front of an OR. (It is also true: both are knaves.)

For the sixth, use the keys M, the meeting is on Monday, and U, the meeting is on Tuesday. The translation is **(M OR U) AND NOT (M AND U)**. "At least one, and not both." The main operator is the AND.

Note: Five minutes. All written for the course. Items 4 and 6 are the ones to watch.

---

## What validity requires

<!-- outcome: 4 teach -->

<!-- .slide: class="compact" -->

**Valid** means no possible world has true premises and a false conclusion (a **counterexample**).

```standard
**If** it rains, the game is canceled.
It rains.
So, the game is canceled.
```

Let **R** be "it rains" and **C** be "the game is canceled."

| Row | R | C | Premise: IF R THEN C | Premise: R | Conclusion: C |
|:---:|:---:|:---:|:---:|:---:|:---:|
| 1 | T | T | T | T | T |
| 2 | T | F | F | T | F |
| 3 | F | T | T | F | T |
| 4 | F | F | T | F | F |

<p class="fragment"><strong>What this shows:</strong> only row 1 makes both premises true, and the conclusion is true there: no counterexample, so <strong>valid</strong>. A truth tree searches for such a row.</p>

Reading:
Before trees, a reminder of what we are testing for. In unit 4 an argument was **valid** when it is impossible for every premise to be true and the conclusion false. Now that we have possible worlds, we can say it exactly: **an argument is valid when there is no possible world (no row) in which every premise is true and the conclusion is false.** A **counterexample** is such a world. One counterexample is enough to make an argument invalid.

Take the rain argument: "If it rains, the game is canceled. It rains. So the game is canceled." With R for "it rains" and C for "the game is canceled", the premises are IF R THEN C and R, and the conclusion is C. The table shows the four possible worlds, with a column for each premise and one for the conclusion. Look for a row where both premises are T and the conclusion is F. Row 1 is the only row where both premises are true, and the conclusion is true there too. So there is no counterexample: the argument is valid.

Change the argument, and a counterexample can appear. "If it rains, the game is canceled. The game is canceled. So it rains." Now row 3 (no rain, game canceled anyway) makes both premises true and the conclusion false. That argument is invalid.

A table looks at every row, and with two letters that is easy. But each new letter doubles the rows: three letters make 8, four make 16. So the course uses tables only to define the operators, and uses a different method to test arguments: the **truth tree**, which goes looking for a counterexample directly. This table is here only to show what "no counterexample" looks like; from here on, trees do the testing.

Note: This is the one table the brief allows for showing "no such row". Do not drill tables as a test; move on to trees.

---

## What a truth tree is

<!-- outcome: 3 teach -->

<!-- .slide: class="compact" -->

A **truth tree** starts from statements we suppose true and searches, step by step, for a possible world where they are all true.

```passage marks=off
"The cat is inside **or** in the yard. It **isn't** inside."
```

<div class="map-pair">
<div>

| Part | What it is |
|---|---|
| **Starting lines** | what we suppose true (lines 1, 2) |
| **Line** | a numbered statement ("from 1": its source) |
| **Check** | this line has been broken down |
| **Branch** | a split: one way or the other |
| **Path** | top to bottom along one branch |
| **CLOSED** | holds a statement and its NOT |
| **OPEN** | not closed: a possible world |

</div>
<div>

```tree
C: the cat is inside | the cat is not inside
Y: the cat is in the yard | the cat is not in the yard
lines: C OR Y | NOT C
key: show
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

Each path is one way the lines on it could all be true. A stack says "all of these". A branch says "one way or the other": each side is a separate possibility, never both at once.

Reading:
This slide gives the whole procedure in six steps, so that every tree in the unit is grown the same way. The next four slides give the rules used in step 3, one for each kind of line.

First, write the starting lines, numbered. Second, pick a line to break down. A single letter (such as P) or a **NOT-letter** (the word NOT in front of a single letter, such as NOT P) cannot be broken down any further. In this lecture every other line has a rule; lines with NOT in front of a parenthesis, such as NOT (P AND Q), get their rules in the next lecture. If there is a choice, take a line that stacks before one that branches, because stacked lines are written once and then sit above every later branch, instead of being copied onto each side. The verdict comes out the same either way; the tree is just smaller.

Third, apply the rule for the line's **main operator**, the one outside every parenthesis (never pick an operator out of the middle of a line). Write the result at the bottom of every open path that runs through that line, because the line is true on each of those paths. Fourth, check the line off. Fifth, look along each path for a statement and its NOT; if you find one, mark the path CLOSED and stop working on it. Sixth, repeat until every path is closed or there is nothing left to break down. Every path that is left is OPEN.

Each path is one way that all the lines on it could be true together. A stack says that every line in it is true at once. A branch says there is more than one way for a line to be true, so the tree follows each way separately, one per side. It never claims both sides are true together. If every path closes, every way has failed: the starting lines cannot all be true. If a path stays open, it is a way they can all be true.

Note: Board the six steps in short form.

---

## Rule: AND stacks

<!-- outcome: 3 teach -->

<!-- .slide: class="compact" -->

**P AND Q** is true in **one** row only: both parts true. One way to be true, so write both parts on the same path: a **stack**. Never branch an AND.

- "The rent is paid and the lights are on."

```tree
R: the rent is paid
L: the lights are on
lines: R AND L
stop: 1
key: show
step: Line 1 is an AND, true only when both parts are true.
step: So it stacks: R and L go under it, on one path.
```

<p class="fragment"><strong>What this shows:</strong> AND has one way to be true, so it stacks. Never branch an AND.</p>

Reading:
This is the first tree rule, and like every rule in this unit it is read off a table, so there is nothing to memorize that you cannot rebuild. The question to ask of the table is: **in which rows is this line true?**

P AND Q is true in one row only, row 1, where both parts are true. So if a line on a path says P AND Q, there is exactly one way for it to be true: P is true and Q is true. Write both underneath, on the same path, one under the other, and check off the AND line. That is a **stack**. In English: if "the rent is paid and the lights are on" is true, then "the rent is paid" is true and "the lights are on" is true. Nothing else is possible, so the path does not split.

Never branch an AND. If you wrote R on one side and L on the other, each path would claim only one part is true, and the tree could come out open when it should close. **The rule: AND stacks, both parts, one under the other.**

Note: Ask "how many rows make R AND L true?" before the click. A rule slide: the tree stops after one step, with no verdict.

---

## Rule: OR branches

<!-- outcome: 3 teach -->

<!-- .slide: class="compact" -->

**P OR Q** is true in **three** rows. More than one way, so the path splits: a **branch**, P on one side and Q on the other.

- "The bus is late or I missed it."

```tree
L: the bus is late
M: I missed it
lines: L OR M
stop: 1
key: show
step: Line 1 is an OR, true when at least one part is true.
step: There is more than one way, so it branches: L on one side, M on the other.
```

| Row | L | M | L OR M | Left: L | Right: M |
|:---:|:---:|:---:|:---:|:---:|:---:|
| 1 | T | T | **T** | ✓ | ✓ |
| 2 | T | F | **T** | ✓ |  |
| 3 | F | T | **T** |  | ✓ |
| 4 | F | F | F |  |  |

<p class="fragment"><strong>What this shows:</strong> a ✓ marks a row that side allows. Together the two sides allow rows 1, 2 and 3, never row 4.</p>

Reading:
Same question, new table: **in which rows is P OR Q true?** Three rows: 1, 2 and 3. In each of them, P is true or Q is true (or both). So if a line says P OR Q, there is more than one way for it to be true, and the tree cannot tell which. Instead the path **splits**: P goes on one side and Q on the other. That is a **branch**, and each side is one possibility, followed on its own.

In English: "the bus is late or I missed it" could be true because the bus is late, or because I missed it. The left side follows the first possibility, the right side the second. The branch does not say both are true; it says "one way or the other", and the tree checks each way.

The last two columns of the table show which possible worlds each side allows. The left side says only that L is true; it says nothing about M, so it allows every row where L is true: rows 1 and 2. The right side allows every row where M is true: rows 1 and 3. Row 1 appears on both sides because in row 1 both parts are true, and that is fine: the sides are possibilities, and a world may fit more than one. Between them they allow exactly the three rows where the OR is true, and leave out row 4, the one false row. **The rule: OR branches, P on one side, Q on the other.** Compare AND: one way to be true, stack; more than one way, branch.

Note: Point at the three rows, then at the two sides of the tree.

---

## Rule: IF…THEN branches

<!-- outcome: 3 teach -->

<!-- .slide: class="compact" -->

**IF P THEN Q** is true in rows 1, 3, 4. In rows 3 and 4, P is false; in rows 1 and 3, Q is true. So "P false or Q true" covers exactly the true rows: branch, **NOT P** on one side, **Q** on the other.

- "If it rains, the game is canceled."

```tree
R: it rains
C: the game is canceled
lines: IF R THEN C
stop: 1
key: show
step: Line 1 is an IF, false only when R is true and C is false.
step: It branches: NOT R on the left, C on the right. Only the antecedent gets a NOT.
```

| Row | R | C | IF R THEN C | Left: NOT R | Right: C |
|:---:|:---:|:---:|:---:|:---:|:---:|
| 1 | T | T | **T** |  | ✓ |
| 2 | T | F | F |  |  |
| 3 | F | T | **T** | ✓ | ✓ |
| 4 | F | F | **T** | ✓ |  |

<p class="fragment"><strong>What this shows:</strong> NOT R allows rows 3 and 4; C allows rows 1 and 3. Row 2, the one false row, is on neither side.</p>

Reading:
This is the hardest rule, so take it slowly. In which rows is IF P THEN Q true? Rows 1, 3 and 4: every row except row 2. More than one way, so it branches. But what goes on each side?

Look at what the true rows have in common. In rows 3 and 4, the antecedent P is false. In rows 1 and 3, the consequent Q is true. Every true row has at least one of those: P false, or Q true. The only row with neither is row 2, the one false row. So a true IF P THEN Q means: **NOT P, or Q.** The tree branches with NOT P on one side and Q on the other.

Check it against the table, with R for "it rains" and C for "the game is canceled". The left side, NOT R, allows the worlds where it does not rain: rows 3 and 4. The right side, C, allows the worlds where the game is canceled: rows 1 and 3. Row 3 is allowed by both, since there it does not rain and the game is canceled anyway. Together they allow rows 1, 3 and 4, exactly where the IF is true, and leave out row 2, where it rains and the game goes ahead. In plain English: "If it rains, the game is canceled" is true exactly when it does not rain, or the game is canceled.

**The rule: IF…THEN branches, NOT P on one side, Q on the other.** The common slips are branching P and Q (forgetting the NOT) or putting NOT on both sides. Only the antecedent gets a NOT; the consequent is copied exactly as it is.

Note: Send students who slip back to the one false row: "what is the one way an IF is false? A true IF is any other way."

---

## Rule: NOT NOT gives the plain letter

<!-- outcome: 3 teach -->

**NOT NOT P gives P.** NOT flips a statement; flipping twice puts it back.

- "It is not true that the store is not open" says the store is open.

| Row | S | NOT S | NOT NOT S |
|:---:|:---:|:---:|:---:|
| 1 | T | F | **T** |
| 2 | F | T | **F** |

```tree
S: the store is open
lines: NOT NOT S
stop: 1
key: show
step: Line 1 says NOT NOT S: flipped twice.
step: It stacks: S is written under it.
```

<p class="fragment"><strong>What this shows:</strong> NOT NOT S is true in one row, the row where S is true, so the rule stacks.</p>

Reading:
This slide gives the fourth and last rule of this lecture. **NOT NOT P gives P.** NOT flips a statement, and flipping twice puts it back where it started. The table shows it: in row 1, S is T, NOT S is F, and NOT NOT S is T again; in row 2 everything is the other way round. So NOT NOT S is true exactly when S is true. In English, "It is not true that the store is not open" is a roundabout way of saying the store is open.

On a tree, NOT NOT S becomes S on the line below, and NOT NOT S is checked off. Since NOT NOT S is true in only one row, this rule stacks, like AND, so it goes before any branching. You will need it as soon as an argument's conclusion has a NOT in it, because testing an argument puts another NOT in front of the conclusion.

Note: One rule, one click.

---

## Closing a path, and reading an open one

<!-- outcome: 3 teach -->

<!-- .slide: class="compact" -->

```passage marks=off
"The store **or** the bakery is open. The store is **not** open."
```

- A path is **CLOSED** when it holds a statement and its NOT (S and NOT S, or NOT S and NOT NOT S): that is impossible. Two different statements ("the store is open", "the bakery is not open") never close a path.
- On an **OPEN** path, a letter alone is **T**; a NOT-letter is **F**; a letter not on the path could be either. That is one possible world (one row).

```tree
S: the store is open | the store is not open
B: the bakery is open | the bakery is not open
lines: S OR B | NOT S
key: show
step: Line 1 is an OR; line 2 says the store is not open.
step: Line 1 branches: S, or B. The S side clashes with NOT S: CLOSED.
step: The B side stays OPEN. Read it: B is T, S is F.
```

<p class="fragment"><strong>What this shows:</strong> a closed path is impossible; an open path is a possible world.</p>

Reading:
This slide says exactly when a path closes, and how to read a path that stays open.

A path closes when it holds a statement and its NOT: S and NOT S, or NOT S and NOT NOT S (the second is the NOT of the first). Those two lines cannot both be true in any possible world, so the path describes something impossible. Be careful about what counts: "the store is open" and "the bakery is not open" are about different things (S and NOT B), and both could be true. Two letters that are simply different never close a path. Only the same statement, once with a NOT and once without, does.

An open path is a possible world in which every line on it is true. To say which world, look only at the single letters and NOT-letters on the path. A letter on its own is true (T); a letter with NOT in front is false (F). If some letter does not appear on the path at all, the path says nothing about it: it could be either, and both choices give a world where the lines are true. Together those values are one possible world, which is one row of a table.

The tree on the slide shows both. Its starting lines are "The store or the bakery is open" (S OR B) and "The store is not open" (NOT S). Line 1 branches: S on the left, B on the right. The left path holds S and NOT S: CLOSED. The right path holds B and NOT S, with no contradiction and nothing left to break down: OPEN. Reading it: B is T and S is F. In words: the store is shut and the bakery is open. That is the one world where both starting lines are true.

Note: The verdict line on the slide prints the same reading ("S is F, B is T").

---

## A whole tree, start to finish

<!-- outcome: 3 model -->

<!-- .slide: class="compact" -->

```passage marks=off
"**If** we order pizza, we use the coupon. We **won't** use it, **and** we order pizza **or** noodles."
```

```tree
P: we order pizza | we do not order pizza
N: we order noodles | we do not order noodles
C: we use the coupon | we do not use the coupon
lines: IF P THEN C | NOT C AND (P OR N)
key: show
step 0: Can both lines be true? A tree is "suppose, follow, look for a contradiction", written down.
step 1: Line 2 stacks first: NOT C, then P OR N.
step: Line 1 branches: NOT P, or C. C clashes: CLOSED.
step: Line 4 branches: P, or N. P clashes: CLOSED.
step: One path is OPEN: N is T, P is F, C is F.
```

<p class="fragment"><strong>What this shows:</strong> both lines can be true, one way only: noodles, and no coupon.</p>

Reading:
This slide grows a whole tree from start to finish, using the procedure and all three kinds of step: a stack, a branch, and closing. It asks whether some lines can all be true, which is a different question from testing an argument (that comes on the next slides, and needs one extra step). The question is whether two plans can both be true together: "If we order pizza, we'll use the coupon", and "We won't use the coupon, and we'll order pizza or noodles". With the key on the slide, line 1 is IF P THEN C. Line 2 is NOT C AND (P OR N): its main operator is the AND, which joins "we won't use the coupon" to "we'll order pizza or noodles".

Stack before you branch. Line 2 is an AND, so it goes first. It stacks its two parts, NOT C (line 3) and P OR N (line 4), and is checked off. Next comes the IF. Line 1 branches: NOT P on the left, C on the right. The right path now holds C and, on line 3, NOT C: CLOSED. The left path is still open. Next comes the OR. Line 4 is broken down at the bottom of every *open* path through it, which is only the left one (nothing more is ever written under a closed path). It branches: P and N. The P side holds P and, just above, NOT P: CLOSED. The N side holds N, NOT P, NOT C: no statement with its NOT.

One path is OPEN, so the two lines can both be true. Read the single letters and NOT-letters on the open path: NOT C, NOT P and N. In words: we do not use the coupon, we do not order pizza, and we order noodles. The tree has found the only way both plans fit together.

What this shows: one path stays open, so both lines can be true, and the open path says how: noodles, and no coupon.

Note: Four clicks of the tree, then the takeaway. Ask before each click: "which line next, and does it stack or branch?" Written for the course; checked with the tree engine.

---

## Testing an argument in three steps

<!-- outcome: 4 teach -->

1. Write the **premises**, one per line.
2. Write **NOT the conclusion**.
3. **Break down** the lines, as on "How to grow a tree".

Writing NOT the conclusion matters: together, these lines say that every premise is true and the conclusion is false. That is a counterexample. The tree searches for a world where it happens.

| When the tree is finished | It means | Verdict |
|---|---|---|
| Every path is CLOSED | there is no such world: no counterexample | **valid** |
| A path is OPEN | that path is a counterexample | **invalid** |

Reading:
You can now grow a tree. This slide turns the tree into a test for arguments, in three steps that you will use, in the same words, for the rest of the unit.

The idea comes straight from "What validity requires". An argument is invalid if there is a counterexample, a possible world in which every premise is true and the conclusion is false; it is valid if there is none. So to test an argument, **suppose there is a counterexample**, and follow what that forces. That is the "suppose" move again. First, write the premises, one per line: we suppose they are true. Next, write NOT in front of the conclusion: we suppose the conclusion is false. Together, these lines describe a counterexample. Last, break the lines down with the rules until every path is closed or nothing is left.

Then read the result. If **every path is CLOSED**, the supposed counterexample has failed every way it could go: there is no possible world where the premises are true and the conclusion false, so the argument is **valid**. If **a path is left OPEN**, that path describes a possible world where every premise is true and the conclusion is false: a counterexample, so the argument is **invalid**. You can read the counterexample straight off the open path, as you will see.

Forgetting step 2 is the commonest mistake. If you write the conclusion as it stands, you are looking for a world where everything is true, which proves nothing.

Note: Board: "1 PREMISES. 2 NOT THE CONCLUSION. 3 BREAK DOWN. ALL CLOSED: VALID. ONE OPEN: INVALID." Say it the same way every time.

---

## What an argument form is

<!-- outcome: 4 teach -->

<!-- .slide: class="compact" -->

An argument's **form** is the pattern left when each statement is replaced by a letter and the operators are kept.

<div class="standard-pair">

```standard
P AND Q
So, Q
```

```standard
It's cold **and** it's windy.
So, it's windy.
```

```standard
Bo is a knight **and** Farah is a knight.
So, Farah is a knight.
```

</div>

Different content, same form (left). **The same letter always stands for the same statement.** A tree looks only at the form, so every argument with the same form gets the same verdict. The named forms next all use IF.

Reading:
Before the named forms, this slide says what a form is. An argument's **form** is the pattern left when each statement in it is replaced by a letter and the operators are kept. It is the same idea as in unit 4, where a form kept "all", "some" and "no" and put letters for groups.

The two arguments on the slide are about different things: one about the weather, one about the island. But put a letter for each statement, and they come out the same: P AND Q, so Q. (In the first, P is "it's cold" and Q is "it's windy"; in the second, P is "Bo is a knight" and Q is "Farah is a knight".) Same pattern, different content.

That matters because a tree never looks at the content. It looks only at the operators and at which letters repeat. So any two arguments with the same form get the same tree, and the same verdict. That is why some forms are worth a name: once you recognize the form, you know the verdict for every argument that has it. The next seven slides give four forms with IF, each defined with examples and tested with a tree.

Note: The AND form is valid (the tree is one stack and closes), but it is not tested here; the point is "same pattern, same verdict".

---

## Modus ponens

<!-- outcome: 4 teach -->

<!-- .slide: class="compact" -->

<div class="standard-pair">

```standard
IF P THEN Q
P
So, Q
```

```standard
**If** it rains, the game is canceled.
It rains.
So, the game is canceled.
```

</div>

<div class="standard-pair">

```standard
**If** the milk smells sour, it has gone bad.
It smells sour.
So, it has gone bad.
```

```standard
**If** Farah is a knight, what she says is true.
Farah is a knight.
So, what she says is true.
```

</div>

In **modus ponens** you affirm (say true) the antecedent, and the consequent follows. Valid.

Reading:
This is the first of four named forms of argument with IF, and the simplest. **Modus ponens** has two premises, IF P THEN Q and P, and the conclusion Q. The second premise affirms (says true) the antecedent of the first, and the conclusion is its consequent. The first card is the form; the other three are arguments with that form.

Read the cards. "If it rains, the game is canceled. It rains. So the game is canceled." "If the milk smells sour, it has gone bad. It smells sour. So it has gone bad." (That is the milk argument from the start of the lecture, which this lecture promised to test.) On the island: "If Farah is a knight, what she says is true. Farah is a knight. So what she says is true." Different content, the same pattern: an IF, then its antecedent, then its consequent.

Why it feels right: the IF premise says the antecedent never comes without the consequent; it rules out only the world where the antecedent is true and the consequent false. The second premise says the antecedent has come. So the consequent must have come too. You reason this way many times a day. The name is Latin, roughly "the way of affirming": you affirm the antecedent, and the consequent follows. The next slide tests it with a tree.

Note: The rain argument is the one checked by table on "What validity requires"; the tree on the next slide gets the same verdict by a search. Farah is a knight (the lighthouse puzzle).

---

## Modus ponens: the tree

<!-- outcome: 4 model -->
<!-- outcome: 3 model -->

<!-- .slide: class="compact" -->

```passage marks=off
"**If** it rains, the game is canceled. It rains. So the game is canceled."
```

```tree
R: it rains | it does not rain
C: the game is canceled | the game is not canceled
premises: IF R THEN C | R
so: C
start: click
key: show
step: Suppose both premises are true.
step: Line 3 supposes the conclusion false: NOT C.
step: Line 1 branches: NOT R, or C. Each side clashes with a line above.
step: Every path is CLOSED: no counterexample, so valid.
```

<p class="fragment"><strong>What this shows:</strong> every path closes, so the rain argument is valid, like every argument of this form.</p>

Reading:
This is the first worked example of the three-step test, on the rain argument, one rule at a time. The key: R stands for "it rains" and C for "the game is canceled". The premises are IF R THEN C and R; the conclusion is C.

First, the premises: line 1, IF R THEN C; line 2, R. Next, NOT the conclusion: line 3, NOT C. These three lines suppose a counterexample: the IF holds, it rains, and the game is not canceled.

Last, break lines down. Lines 2 and 3 are a letter and a NOT-letter, so only line 1 can be broken down. It is an IF…THEN, so it branches: NOT R on the left, C on the right. The left path holds NOT R and, on line 2, R: CLOSED. The right path holds C and, on line 3, NOT C: CLOSED. Every path is closed, so the supposed counterexample is impossible and the argument is **valid**.

This matches the table on "What validity requires", which found no counterexample to the same argument by looking at every row. The tree found the same answer by following the supposition. And since the tree looked only at the form, every argument of the form modus ponens, including the milk and Farah arguments on the last slide, is valid too.

What this shows: every path closes, so the rain argument is valid; anyone who doubts the conclusion has to doubt a premise, not the step.

Note: Clicks: premises, NOT the conclusion, the IF branch, the verdict, the takeaway. Ask before click 3: "which line can be broken down, and does it stack or branch?"

---

## Modus tollens

<!-- outcome: 4 teach -->

<!-- .slide: class="compact" -->

<img class="sticker" src="deck-images/u05/famous-bun.png" alt="A large glazed bun on a plate">

<div class="standard-pair">

```standard
IF P THEN Q
NOT Q
So, NOT P
```

```standard
**If** my suitcase was loaded onto my flight, the app shows a gate scan.
The app shows no gate scan.
So, my suitcase **wasn't** loaded.
```

</div>

<div class="standard-pair">

```standard
**If** the dog got into the trash, there is garbage on the floor.
There is no garbage on the floor.
So, the dog **didn't** get into the trash.
```

```standard
**If** the bakery's famous bun is sold out, there is a sign in the window.
There is no sign in the window.
So, the bun **isn't** sold out.
```

</div>

In **modus tollens** you deny (say false) the consequent, and the antecedent goes too. Valid.

Reading:
The second form also starts from IF P THEN Q, but its second premise denies the consequent: NOT Q. Its conclusion denies the antecedent: NOT P. This is **modus tollens**, Latin for roughly "the way of taking away": take away the consequent, and the antecedent goes with it.

Read the cards. A traveler has landed without a suitcase: "If my suitcase was loaded onto my flight, the app shows a gate scan. The app shows no gate scan. So my suitcase wasn't loaded." A pet owner comes home: "If the dog got into the trash, there's garbage on the floor. There's none. So the dog didn't get into the trash." On the island, at the bakery famous for one bun: "If the famous bun is sold out, there's a sign in the window. There's no sign. So the bun isn't sold out."

Why it feels right: the IF rules out the world where the antecedent happens and the consequent does not. So if the antecedent had happened, the consequent would have too. The second premise says the consequent did not happen. So the antecedent cannot have happened. This is how a failed prediction counts against an idea: if the idea were right, we would see the result; we do not; so the idea is wrong.

Note: The suitcase argument carried over from the first 5A (pool `u05-cw-lost-luggage`). The other two written for the course.

---

## Modus tollens: the tree

<!-- outcome: 4 model -->
<!-- outcome: 3 model -->

<!-- .slide: class="compact" -->

```passage marks=off
"**If** my suitcase was loaded onto my flight, the app shows a gate scan. It shows none. So it **wasn't** loaded."
```

```tree
P: my suitcase was loaded onto my flight | my suitcase was not loaded
Q: the app shows a gate scan | the app shows no gate scan
premises: IF P THEN Q | NOT Q
so: NOT P
start: click
key: show
step: Suppose both premises are true.
step: The conclusion is NOT P, so line 3 is NOT NOT P.
step: Line 3 stacks first: NOT NOT P gives P.
step: Line 1 branches: NOT P, or Q. Each side clashes with a line above.
step: Every path is CLOSED: valid.
```

<p class="fragment"><strong>What this shows:</strong> every path closes, so the lost-bag argument is valid.</p>

Reading:
The steps are the same as for modus ponens; what is new is that the conclusion already has a NOT in it, so step 2 makes a double NOT, and the NOT NOT rule gets used. The key: P stands for "my suitcase was loaded onto my flight" and Q for "the app shows a gate scan". The premises are IF P THEN Q and NOT Q; the conclusion is NOT P.

First, line 1, IF P THEN Q; line 2, NOT Q. Next, NOT in front of the conclusion. The conclusion is NOT P, so line 3 is **NOT NOT P**.

Last, two lines can be broken down. **Stack before you branch**, so the double NOT goes first. NOT NOT P gives P, line 4. Then the IF…THEN: NOT P on the left, Q on the right. The left path holds NOT P, which clashes with P on line 4 (and with NOT NOT P on line 3): CLOSED. The right path holds Q, which clashes with NOT Q on line 2: CLOSED. Every path is closed, so the argument is **valid**.

What this shows: every path closes, so the lost-bag argument is valid. If both premises are true, the suitcase was not on this flight, so the search should start where it was last scanned.

Note: Clicks: premises, NOT the conclusion (a double NOT), NOT NOT P to P, the IF branch, the verdict, the takeaway. Point at the order: "stack before you branch".

---

## Affirming the consequent

<!-- outcome: 4 teach -->

<!-- .slide: class="compact" -->

<div class="standard-pair">

```standard
IF P THEN Q
Q
So, P
```

```standard
**If** there is a leak under our road, all our water bills go up.
All our water bills have gone up.
So, there is a leak.
```

</div>

<div class="standard-pair">

```standard
**If** the power is out, the fridge is quiet.
The fridge is quiet.
So, the power is out.
```

```standard
**If** Bo won the bun-eating contest, there are crumbs on his shirt.
There are crumbs on his shirt.
So, Bo won.
```

</div>

In **affirming the consequent** you affirm the consequent and conclude the antecedent. Invalid (the next slide shows why).

Reading:
The third form starts from IF P THEN Q again, but its second premise affirms the consequent, Q, and it concludes the antecedent, P. It is called **affirming the consequent**, because that is what its second premise does. Unlike the first two forms, it is **invalid**.

Read the cards, and look for another way the consequent could have come true. All the water bills on a street could go up because the water company raised its prices, with no leak at all. A fridge can be quiet because it is between cooling cycles, with the power on. Bo could have crumbs on his shirt because he simply ate a bun, without winning anything. In each case the premises can be true and the conclusion false.

Why it tempts: it looks like modus ponens run backwards, and it quietly treats the IF as if it also said its converse. "If there's a leak, the bills go up" does not say "if the bills go up, there's a leak", just as "if it rains, the street gets wet" does not say "if the street gets wet, it rained" (the street cleaner, on "IF does not run backwards"). You met the same pattern in lecture 1B: a successful prediction ("if the fever is carried on hands, washing will cut the deaths; the deaths fell") supports an idea but cannot prove it, because "so the idea is right" affirms the consequent.

Note: The water-bill argument carried over from the first 5A (pool `u05-cw-water-bills-leak`). The Semmelweis callback is one sentence in this Reading, as the brief allows (registered with `also: ['05a']`).

---

## Affirming the consequent: the tree

<!-- outcome: 4 model -->
<!-- outcome: 3 model -->

<!-- .slide: class="compact" -->

```passage marks=off
"**If** there's a leak under our road, all our water bills go up. They have gone up. So there's a leak."
```

```tree
P: there is a leak under our road | there is no leak under our road
Q: all our water bills go up | our water bills do not all go up
premises: IF P THEN Q | Q
so: P
start: click
key: show
step: Suppose both premises are true.
step: Line 3 supposes the conclusion false: NOT P.
step: Line 1 branches: NOT P, or Q. Neither side clashes.
step: Both paths are OPEN: invalid. No leak, and the bills rise anyway.
```

<p class="fragment"><strong>What this shows:</strong> invalid: both premises can be true with no leak (row 3: P is F, Q is T).</p>

Reading:
The first two forms were valid. This one is not, and the tree shows it in a new way: a path that stays **open**. The key: P stands for "there is a leak under our road" and Q for "all our water bills go up".

First, line 1, IF P THEN Q; line 2, Q. Next, line 3, NOT P. Last, the IF…THEN branches, NOT P on the left, Q on the right. Now look for contradictions. The left path holds Q, NOT P and NOT P: no statement with its NOT. The right path holds Q, NOT P and Q: none either. Nothing is left to break down. So both paths are **OPEN**: the supposed counterexample is possible, and the argument is **invalid**.

Read the open path as on "Closing a path, and reading an open one". An open path is a possible world in which every line on it is true. Read only the single letters and NOT-letters on it: a letter on its own is T, a NOT-letter is F. Here the path holds NOT P and Q, so P is F and Q is T. In words: there is no leak, and all the water bills go up anyway. That is row 3 of the table. In row 3 the first premise, IF P THEN Q, is T (its antecedent is false); the second premise, Q, is T; and the conclusion, P, is F. Every premise true and the conclusion false: a counterexample, found by the tree without listing the rows.

What this shows: a path stays open, so the water-bill argument is invalid: the premises could both be true with no leak at all. That does not show there is no leak. Calling the water company is still sensible; the bills alone cannot prove it.

Note: Clicks: premises, NOT the conclusion, the IF branch, the verdict (both paths OPEN, with the counterexample in words), then the row, then the takeaway. Both open paths give the same counterexample.

---

## Denying the antecedent

<!-- outcome: 3, 4 model -->

<!-- .slide: class="compact" -->

<div class="standard-pair">

```standard
IF P THEN Q
NOT P
So, NOT Q
```

```standard
**If** I study law, I'll get a well-paid job.
I'm **not** studying law.
So, I won't get a well-paid job.
```

</div>

```tree
P: I study law | I do not study law
Q: I get a well-paid job | I do not get a well-paid job
premises: IF P THEN Q | NOT P
so: NOT Q
start: click
key: show
step: Suppose both premises are true.
step: The conclusion is NOT Q, so line 3 is NOT NOT Q.
step: Line 3 stacks first: NOT NOT Q gives Q.
step: Line 1 branches: NOT P, or Q. Neither side clashes.
step: Both paths are OPEN: invalid. No law degree, and a good job anyway.
```

<p class="fragment"><strong>What this shows:</strong> this form is invalid: you can skip law and still land a good job.</p>

Reading:
The fourth form starts from IF P THEN Q, denies the antecedent (NOT P), and concludes that the consequent is false (NOT Q). It is called **denying the antecedent**, because that is what its second premise does. Like affirming the consequent, it is **invalid**.

Read the cards, and look for another road to the consequent: a history graduate may still get a well-paid job. The premises can be true and the conclusion false. The same argument is then tested with a tree. The key: P stands for "I study law" and Q for "I get a well-paid job". The premises are IF P THEN Q and NOT P; the conclusion is NOT Q.

First, line 1, IF P THEN Q; line 2, NOT P. Next, the conclusion is NOT Q, so line 3 is NOT NOT Q. Last, stack before you branch: NOT NOT Q gives Q, line 4. Then the IF…THEN branches: NOT P on the left, Q on the right. The left path holds NOT P, Q and NOT P: no contradiction. The right path holds NOT P, Q and Q: none either. Both paths are **OPEN**, so the argument is **invalid**.

The counterexample, read off either open path: NOT P and Q, so P is F and Q is T. In words: I do not study law, and I get a well-paid job anyway, as a history graduate who goes into teaching, publishing or business might. That is row 3 again, the same kind of world that broke affirming the consequent.

What this shows: both paths stay open, so the argument is invalid. It tempts because it treats the antecedent as the only way to get the consequent, as if the converse, IF Q THEN P, were true as well (the same mistake as affirming the consequent). But the IF says only what happens when P is true; it says nothing about the worlds where P is false, and in row 3 the consequent is true anyway.

Note: Clicks: premises, NOT the conclusion, NOT NOT Q to Q, the IF branch, the verdict with the counterexample, the takeaway. The law-degree argument carried over from the first 5A (pool `u05-cw-law-degree-antecedent`). The other two written for the course.

---

## Four forms, four names

<!-- outcome: 4 teach -->

| Form | Name | The tree | Verdict |
|---|---|---|---|
| IF P THEN Q. P. So, Q. | **modus ponens** | every path closes | **valid** |
| IF P THEN Q. NOT Q. So, NOT P. | **modus tollens** | every path closes | **valid** |
| IF P THEN Q. Q. So, P. | **affirming the consequent** | a path stays open | **invalid** |
| IF P THEN Q. NOT P. So, NOT Q. | **denying the antecedent** | a path stays open | **invalid** |

Both invalid forms are broken by the same world: the antecedent false and the consequent true (row 3).

Reading:
You have now seen each of the four commonest forms of argument with IF, defined with examples and tested with a tree. This slide puts them side by side, each in standard form, so you can see the pattern. All four start from the same premise, IF P THEN Q. What differs is the second premise and the conclusion.

**Modus ponens** affirms the antecedent (P) and concludes the consequent (Q): valid. **Modus tollens** denies the consequent (NOT Q) and concludes NOT P: valid. **Affirming the consequent** affirms the consequent (Q) and concludes the antecedent (P): invalid. **Denying the antecedent** denies the antecedent (NOT P) and concludes NOT Q: invalid.

Do not learn this as "affirming is good, denying is bad": one of each is valid. Learn it this way instead. The valid forms use the IF the way it runs: from the antecedent forward to the consequent, or from a missing consequent back to a missing antecedent. The invalid forms would work only if the converse, IF Q THEN P, were true as well. Both are broken by the same possible world, the antecedent false and the consequent true: row 3. And if you ever forget which name goes with which verdict, you do not need to remember: grow the tree.

Note: Board: "TWO VALID, TWO INVALID; ROW 3 BREAKS BOTH INVALID ONES." Carroll's Tortoise and Achilles, a Reading paragraph in the first 5A, is cut.

---

## Try it: name the form, then grow the tree

<!-- outcome: 3, 4 practice -->

<!-- .slide: class="compact" -->

Do: Write a key. Name the form. Then grow the tree, say valid or invalid, and if invalid give the counterexample in words.

Q: "If the ferry horn sounds twice, the ferry is leaving early. It isn't leaving early. So the horn didn't sound twice."

Q: "If the goats got into the market, the cabbages are gone. The cabbages are gone. So the goats got into the market."

<div class="q-item">

```passage marks=off
Emeka says, "IF I am a knight THEN Farah is a knight."
```

Q: As an optional challenge, let **E** be "Emeka is a knight" and **R** be "Farah is a knight", and work out what each of them is. (Hint: when is an IF…THEN false?)

</div>

Reading:
This practice is your own trees, with nothing filled in: name the form, then use the three steps. The last item is a puzzle that uses the IF table. Do all three before reading on.

The first is **modus tollens**, so it is valid. Key: H, the ferry horn sounds twice; E, the ferry is leaving early. Premises IF H THEN E and NOT E; NOT the conclusion: NOT NOT H. Stack before you branch: NOT NOT H gives H. Then IF H THEN E branches: NOT H (closes against H) and E (closes against NOT E). Every path is closed.

The second is **affirming the consequent**, so it is invalid. Key: G, the goats got into the market; C, the cabbages are gone. Premises IF G THEN C and C; NOT the conclusion: NOT G. IF G THEN C branches: NOT G and C. Neither path holds a statement and its NOT, so both are open. The counterexample: G is F and C is T. The goats did not get in, and the cabbages are gone anyway (a cook bought them all, perhaps).

In the optional challenge, **both are knights** (E is T, R is T). Suppose Emeka is a knave. Then his sentence is false. An IF…THEN is false in one row only: the antecedent true and the consequent false. So "I am a knight" would be true: Emeka is a knight. Contradiction. So Emeka is a knight, and his sentence is true. Its antecedent, "I am a knight", is true, so by modus ponens its consequent is true too: Farah is a knight. That agrees with the lighthouse puzzle. (Lecture 5B grows the "knave" half as a tree, with a rule for a NOT in front of an IF.)

Note: Eight minutes. Items 1 and 2 carried over from the first 5A. Item 3 is bank puzzle 4, checked by trying all four cases (only "both knights" fits). Students who say "Emeka is a knight because the sentence starts with that" have guessed, not shown.

---

## What to take away

<!-- outcome: none -->

- Each **row** of a truth table is one possible world. **NOT** flips; **AND** is true in one row; **OR** and **IF…THEN** are false in one row.
- **IF P THEN Q** is not its converse, IF Q THEN P.
- A **truth tree** is "suppose, follow, look for a contradiction", written down.
- To test an argument, write the premises, then NOT the conclusion, and break down. All closed: **valid**. One open: **invalid**, and the open path is a counterexample.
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

Q: Goro is a knave and Chidi is a knight. True or false? (a) Goro is a knight OR Chidi is a knight. (b) Goro is a knight AND Chidi is a knight. (c) IF Goro is a knight THEN Chidi is a knave.

Q: Write a key, then put it into operators: "The bakery sells its famous bun only if the oven isn't broken."

Q: Grow a tree for these two lines. Can they both be true? **IF P THEN Q** and **P AND NOT Q**.

Q: Which named pattern is this, and is it valid? Check it by supposing a counterexample. "If Farah won the kite contest, there's a party at the lighthouse. Farah didn't win. So there's no party."

Reading:
Answers. One question for each outcome, in order.

For the first question, let G be "Goro is a knight" (F) and C be "Chidi is a knight" (T). Part (a) is **true**: an OR needs only one true part, and C is true (row 3). Part (b) is **false**: an AND needs both parts true, and G is false (row 3). Part (c) is **true**: an IF…THEN is false only when its antecedent is true and its consequent false, and here the antecedent, "Goro is a knight", is false. (The consequent, "Chidi is a knave", is NOT C, which is false too, so this is row 4 of the IF table.) This is the row people find odd, so check it against the IF table.

For the second, use the keys S, the bakery sells its famous bun, and O, the oven is broken. The translation is **IF S THEN NOT O**. The part after "only if" is the consequent, and "isn't broken" is NOT O.

For the third, the answer is **no, they cannot both be true**. Stack before you branch: P AND NOT Q gives P and NOT Q. Then IF P THEN Q branches: NOT P (closes against P) and Q (closes against NOT Q). Every path is closed. (P AND NOT Q describes the one row that makes the IF false: the promise broken.)

The fourth is **denying the antecedent**, so it is invalid. Key: W, Farah won the kite contest; L, there is a party at the lighthouse. Premises IF W THEN L and NOT W; NOT the conclusion: NOT NOT L, which gives L. IF W THEN L branches: NOT W and L. Both paths are open. The counterexample: W is F and L is T. Farah did not win, and there is a party at the lighthouse anyway (for the keeper's birthday, say).

Then the unit activity, "NOT, AND, OR, IF", described on "What to take away".

Note: Five minutes at the end of class, or leave for the reading. Items 2-4 carried over from the first 5A with the new island words; item 1 uses Goro and Chidi as the lecture fixed them. The activity is mentioned in the Readings of this slide and the takeaways (no separate slide, to keep the deck under 47).
