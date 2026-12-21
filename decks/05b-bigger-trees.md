# 5B · Bigger trees, dilemmas, and the Euthyphro

<!-- outcome: none -->

Unit 5: NOT, AND, OR, IF

Note: 75 minutes. Holmes, outcomes, where we are 4 · a conclusion with an operator in it, the three NOT rules, the card of seven and which line first, Try-it 14 · disjunctive syllogism and its tree, the look-alike and its tree 8 · hypothetical syllogism and its tree, slippery slopes, three chains, Try-it 12 · valid versus sound, Holmes answered 5 · the dilemma and its tree, the horns, false dilemmas, "with us or with the terrorists", Try-it 12 · the Euthyphro, ten slides 15 · chart, mixed practice, close 5. The deck doubles as the textbook chapter, so it is longer than you will show: slides marked "Reference" in their notes can be left for the reading. Students arrive from 5A with: statements, letters and a key; truth-table rows as the possible worlds (two letters, four numbered rows, TT, TF, FT, FF); the tables for NOT, AND, OR, IF…THEN; antecedent, consequent; parentheses and main operator; valid = no possible world where every premise is true and the conclusion false; a truth tree as an organized search for such a world (lines, "from n", check marks, path, branch, stack, CLOSED, OPEN); four rules; the three-step test; "stack before you branch"; what an argument form is; modus ponens, modus tollens, affirming the consequent, denying the antecedent, each as form + three examples, then its tree. The island: knights say only true things, knaves only false things; Amara, Goro and Hana are knaves; Bo, Chidi, Dalia, Emeka and Farah are knights (`course/worlds.yaml`). New in 5B: the three NOT rules (each with English, then its table, then the rule); which line to break down first; disjunctive syllogism, its invalid look-alike, hypothetical syllogism and the dilemma (each as form + reason + three examples, THEN its tree); slippery slopes and false dilemmas (definition, a test, three examples each); valid versus sound, which answers the Holmes opener; the Euthyphro step by step. The hinge: **a closed tree shows the form is valid; whether the premises are true is a separate question no tree answers.** Everyday arguments have no speaker and are referred to by subject. Voices: Arthur Conan Doyle (Holmes, callback from 2A), Merrilee Salmon, George W. Bush, Dwight Eisenhower, Plato's Socrates and Euthyphro, Steven Cahn, al-Ash'ari and William of Ockham, the island cast. Living people are quoted, never drawn. The deck takes no side on any policy or on whether God exists.

---

## Holmes's method

<!-- outcome: none -->

<img class="sticker" src="deck-images/u02/magnifying-glass.png" alt="A magnifying glass beside a muddy boot print">

> How often have I said to you that when you have eliminated the impossible, whatever remains, however improbable, must be the truth?

<p class="credit">Sherlock Holmes [@doyle-sign-four, ch. 6]</p>

**In plain words:** list every possibility; rule out all but one; the one left must be true.

People reason this way every day: a mechanic checks the battery, then the starter; you check your coat, then the car.

Q: When can you trust the one possibility left standing?

Reading:
You met Sherlock Holmes in lecture 2A, the detective who solved a case from a dog that did nothing in the night. In *The Sign of the Four* (1890), Holmes says this sentence to his friend Dr. Watson while they work out how a crime was committed. He is proud of the method, and it is a good one. It has three moves: **list** the possibilities, **rule out** the ones that cannot be true, and **accept** whatever is left, however strange it looks.

People reason this way all the time. A doctor rules out one cause of a fever after another. A mechanic tests the battery, then the starter. Someone hunting for their keys checks the coat, then the car. Each is saying: it is this one or that one; it is not this one; so it is that one.

Before reading on, answer the question on the slide in a sentence. When can you trust the one possibility left standing? Most people's first answer is about being careful when ruling things out, and that matters. But there is a second condition, easier to miss. About halfway through this lecture you will be able to say exactly what both conditions are, and why no amount of care in the ruling out can make up for missing the second. Along the way you will learn three more tree rules, meet four new argument forms, and test one of the most famous arguments in philosophy.

Note: Two minutes of writing; collect a few answers and keep them for "Holmes, answered". Good answers: "every possibility has to be on the list" (the OR premise must be true: the point of the lecture) and "each one ruled out really has to be impossible" (the NOT premise must be true). Quotation as given in pool `u05-holmes-eliminate` (checked: page, against Wikiquote's "Sherlock Holmes" page, which gives *The Sign of the Four*, chap. 6, p. 111; Project Gutenberg ebook 2097 holds the text). Holmes is a callback from 2A, registered with `also: ['05b']`; the magnifying glass is the unit 2 sticker. The lecture's question is in everyday words on purpose.

---

## What you will be able to do

<!-- outcomes -->
<!-- outcome: none -->

1. **Grow** bigger trees, with three new rules for NOT in front of AND, OR and IF.
2. **Test** four common argument patterns with OR and chains of IF, and know their names.
3. **Judge** whether the premises are true, as well as whether the step is good, and spot two common mistakes in premises.
4. **Analyze** a famous argument by Plato, step by step, and say where each reply to it lands.

Reading:
These four outcomes are what the lecture is for. Lecture 5A gave you four tree rules and tested arguments whose conclusions were a single letter, or NOT a letter. This lecture first adds **three more rules**, for a NOT in front of an AND, an OR or an IF, and a way to decide which line of a big tree to break down first. With all seven rules you can test four more argument forms, three of them valid and common enough to have standard names: **disjunctive syllogism**, **hypothetical syllogism** and the **dilemma**.

Then comes the most important idea of the lecture. A tree that closes tells you an argument is **valid**: if the premises are true, the conclusion must be. It does not tell you whether the premises *are* true. Two common faults, the **false dilemma** and the **slippery slope fallacy**, are both faults in premises, not in the step, and you will learn a test for each. Last, you put everything together on an argument from Plato's dialogue the *Euthyphro*: you set it out step by step, grow its tree, and see where each reply to it lands. As always, each idea comes first, then worked examples, and only then a question to try alone.

Note: Thirty seconds. The outcome locator at the foot of each slide shows which outcome it serves.

---

## Where we are

<!-- outcome: 1 teach -->

**Valid** means: there is no possible world where every premise is true and the conclusion is false. A **truth tree** searches for such a world.

| A line on a path | What it becomes |
|---|---|
| **P AND Q** | stack: P, then Q |
| **P OR Q** | branch: P on one side, Q on the other |
| **IF P THEN Q** | branch: NOT P on one side, Q on the other |
| **NOT NOT P** | P |

The **test** has three steps: (1) premises; (2) NOT the conclusion; (3) break down. All paths CLOSED: valid. A path OPEN: invalid, and it is a counterexample.

Reading:
This slide gathers what you need from lecture 5A, so that you can check yourself before going on. Nothing on it is new.

An argument is **valid** when there is no possible world (no row of a truth table, no way things could be) in which every premise is true and the conclusion is false. A tree is an organized search for such a world. **Step 1** writes the premises, one per line. **Step 2** writes NOT in front of the conclusion. Together these lines describe the world we are looking for: premises true, conclusion false. **Step 3** breaks the lines down with the rules. A path that holds a statement and its NOT is impossible, so it is marked **CLOSED**. If every path closes, there is no such world, and the argument is **valid**. If a path is finished and still **OPEN**, it describes such a world, a counterexample: the letters standing alone on it are T, and the letters with NOT in front are F.

The **four rules** each come from a truth table, by asking: in how many rows is this line true? **P AND Q** is true in one row only, so there is one way for it to be true: write both parts on the path, one under the other (a **stack**). **P OR Q** is true in three rows, so the path splits (a **branch**). **IF P THEN Q** is false only when P is true and Q is false, so it is true when P is false or when Q is true: a branch, NOT P on one side and Q on the other. **NOT NOT P** is just P. And one habit: **stack before you branch**.

Note: The one review slide. Ask "stack or branch?" for each rule before pointing at it. Board: "1 PREMISES. 2 NOT THE CONCLUSION. 3 BREAK DOWN." as in 5A.

---

## A conclusion with an operator in it

<!-- outcome: 1 teach -->

```passage marks=off
"**If** rents rise, families move away. **If** families move away, the school loses students. So **if** rents rise, the school loses students."
```

Let **P** be "rents rise", **Q** "families move away", and **R** "the school loses students".

Step 2 writes **NOT (IF P THEN R)**. None of the four rules fits that line.

| Conclusion | Step 2 writes | A rule is needed for |
|---|---|---|
| P AND Q | NOT (P AND Q) | "not both" |
| P OR Q | NOT (P OR Q) | "neither… nor" |
| IF P THEN Q | NOT (IF P THEN Q) | "the IF is false" |

Each new rule comes from a table: **in how many rows is the line true?**

Reading:
Every argument you tested in 5A had a conclusion that was a single letter, like Q, or NOT a letter, like NOT P. Step 2 then gave NOT Q or NOT NOT P, and the four rules were enough. This slide shows an ordinary argument for which they are not enough, and says how the lecture will fix that.

Read the rent argument plainly first. A town's rents are climbing, and someone worries about the local school. The conclusion is itself an IF statement: if rents rise, the school loses students. With the key on the slide, the conclusion is IF P THEN R. Step 2 puts NOT in front of the **whole** conclusion, in parentheses: **NOT (IF P THEN R)**, "it is false that if rents rise, the school loses students". Look at the four rules. The NOT NOT rule needs two NOTs. The IF rule is for an IF statement, but this line is not an IF statement: its main operator, the one outside the parentheses, is NOT. So no rule applies, and the tree is stuck.

The same happens whenever a conclusion has AND, OR or IF as its main operator, and also whenever a premise says "not both", "neither… nor", or that an IF is false. So there are three new kinds of line, shown in the table. Each needs a rule, and each rule comes from a table you already know, asked the same question as in 5A: **in how many rows is this line true?** One row: there is one way for it to be true, so **stack**. More than one row: **branch**. The next three slides take the three lines in turn. The rent argument comes back once all seven rules are in hand.

Note: A motivating slide: an ordinary argument, then the line with no rule. Ask "which rule from 5A applies to NOT (IF P THEN R)?" and let students find that none does. The rent chain is carried over from the first 5B (written for the course; registered as `rents-school-chain`); it returns as the first example of hypothetical syllogism.

---

## NOT (P AND Q): "not both"

<!-- outcome: 1 teach -->
<!-- outcome: 1 model -->

<!-- .slide: class="compact" -->

- "The bank and the library are not both open today."
- "You can't get both the student discount and the senior discount."
- "Amara and Bo are not both knights."

It says that at least one part is false, and we are not told which.

It **branches**, because it is true in more than one row (2, 3, 4), so there is more than one way for it to be true: NOT P on one side, NOT Q on the other.

<div class="map-pair">
<div>

| Row | P | Q | P AND Q | NOT (P AND Q) |
|---|---|---|---|---|
| 1 | T | T | T | F |
| 2 | T | F | F | **T** |
| 3 | F | T | F | **T** |
| 4 | F | F | F | **T** |

</div>
<div>

```tree
lines: NOT (P AND Q)
stop: 1
```

</div>
</div>

Reading:
This is the first new rule. Start with the English. Each sentence on the slide denies that two things are **both** true. "The bank and the library are not both open today": in the first sentence, P is "the bank is open" and Q is "the library is open", and the sentence is NOT (P AND Q). It does not say that both are closed. It says that at least one of them is closed, and it does not tell you which. Perhaps the bank is closed and the library open; perhaps the other way round; perhaps both are closed. The discount rule is the same: you may get one, or neither, but not both. And "Amara and Bo are not both knights" leaves open which of them is the knave, or whether both are.

Now the table, which says the same thing exactly. NOT flips the AND column. P AND Q is true only in row 1, where both parts are true. So NOT (P AND Q) is false in row 1 and **true in rows 2, 3 and 4** (in bold). In each of those rows, at least one part is false: Q in row 2, P in row 3, both in row 4.

More than one row means more than one way for the line to be true, so the path **branches**. On the left, NOT P: that side covers every world where P is false (rows 3 and 4). On the right, NOT Q: every world where Q is false (rows 2 and 4). Between them they cover all three true rows, and nothing else.

The rule: **NOT (P AND Q) branches: NOT P on one side, NOT Q on the other.** Compare the AND rule from 5A. A true AND stacks, because there is only one way for both to be true. A false AND branches, because there are several ways for "both" to fail.

Note: English first, then what it says, then the table, then the tree on click 1. The common slip is to stack NOT P and NOT Q ("not both" read as "neither"): send students back to row 2, where only one part is false. The bank-and-library and discount sentences are written for the course; Amara and Bo are 5A's (registered there with `also: ['05b']`).

---

## NOT (P OR Q): "neither… nor"

<!-- outcome: 1 teach -->
<!-- outcome: 1 model -->

<!-- .slide: class="compact" -->

- "Neither the bus nor the train is running this morning."
- "I have neither cash nor a card on me."
- "Neither Goro nor Hana is a knight."

It says that both parts are false.

It **stacks**, because it is true in only one row (row 4), so there is one way for it to be true: NOT P, then NOT Q.

<div class="map-pair">
<div>

| Row | P | Q | P OR Q | NOT (P OR Q) |
|---|---|---|---|---|
| 1 | T | T | T | F |
| 2 | T | F | T | F |
| 3 | F | T | T | F |
| 4 | F | F | F | **T** |

</div>
<div>

```tree
lines: NOT (P OR Q)
stop: 1
```

</div>
</div>

Reading:
The second new rule is for a NOT in front of an OR. Again, start with the English. "Neither the bus nor the train is running this morning" says that it is not the case that at least one of them is running. With P for "the bus is running" and Q for "the train is running", that is NOT (P OR Q). There is only one way for it to be true: the bus is not running, **and** the train is not running. "I have neither cash nor a card" says you have no cash and no card. "Neither Goro nor Hana is a knight" says both of them are knaves. (You met "neither… nor" as NOT (P OR Q) on 5A's parentheses slide.)

The table agrees. P OR Q is false in one row only, row 4, where both parts are false. NOT flips it, so NOT (P OR Q) is **true in row 4 only** (in bold).

One row means one way to be true: P false and Q false. So write both on the same path, one under the other: NOT P, then NOT Q. That is a **stack**.

The rule: **NOT (P OR Q) stacks: NOT P, then NOT Q.** Notice the mirror image of the last slide. NOT in front of an AND branches; NOT in front of an OR stacks. The tables explain it: AND was true in one row, so NOT AND is true in three; OR was false in one row, so NOT OR is true in only one.

Note: English first, then the table, then the tree on click 1. Say the pair aloud: "NOT AND branches; NOT OR stacks." The bus-and-train and cash-and-card sentences are written for the course. Goro and Hana are knaves as 5A fixed them, so the island sentence is true. De Morgan's laws are not named (the outline leaves them out).

---

## NOT (IF P THEN Q): "the IF is false"

<!-- outcome: 1 teach -->
<!-- outcome: 1 model -->

<!-- .slide: class="compact" -->

- The sign said, "If you pay, you get in." It was false: you paid, and you didn't get in.
- "If you order by noon, it ships today." It was false: you ordered at ten; it shipped Friday.
- Emeka's "IF I am a knight THEN Farah is a knight", if it were false.

It says the promise is broken: P true **and** Q false.

It **stacks**, with no NOT on P, because an IF is false in only one row (row 2), where P is true and Q is false. One way, so stack: P, then NOT Q.

<div class="map-pair">
<div>

| Row | P | Q | IF P THEN Q | NOT (IF P THEN Q) |
|---|---|---|---|---|
| 1 | T | T | T | F |
| 2 | T | F | F | **T** |
| 3 | F | T | T | F |
| 4 | F | F | T | F |

</div>
<div>

```tree
lines: NOT (IF P THEN Q)
stop: 1
```

</div>
</div>

Reading:
The last new rule is for a NOT in front of an IF. In 5A you met IF…THEN through a promise, and the question "when is the promise broken?" That question is this rule. A sign at a gate says "If you pay, you get in." When is the sign's IF false? Only when you **paid** (the antecedent is true) and **did not get in** (the consequent is false). If you never paid, the sign has not been broken, whatever happened. The online store's promise, "if you order by noon, it ships today", is broken only if you ordered by noon and it did not ship that day. And if Emeka's sentence were false, Emeka would have to be a knight while Farah was not.

The table says the same. IF P THEN Q is false in one row only: **row 2**, P true and Q false. So NOT (IF P THEN Q) is **true in row 2 only** (in bold).

One row, one way: P is true and Q is false. Stack them: P, then NOT Q. Notice that P comes out **without** a NOT. That surprises people, because the IF rule from 5A puts NOT in front of P. But think of the broken promise again: to break it, the antecedent must happen.

The rule: **NOT (IF P THEN Q) stacks: P, then NOT Q.** You will use it every time an argument's conclusion is an IF, as in the rent argument.

One caution about English. People sometimes say "It's not true that if you water this plant, it will flower" to mean only "watering does not guarantee flowers". In this course, NOT (IF P THEN Q) always means the stronger thing: in this world, P is true and Q is false.

Note: English first, then the table, then the tree on click 1. The common slip is to write NOT P (by analogy with the IF rule) or to branch: send students back to the gate ("what has to happen for the sign to be false?"). The gate sign and the shipping promise are written for the course. Emeka is a knight in 5A; the slide says "if it were false", and the Emeka item on mixed practice uses exactly this supposition.

---

## All seven rules, and which line first

<!-- outcome: 1 teach -->

<!-- .slide: class="compact" -->

| **Stack** (one way to be true) | **Branch** (more than one way; · splits the path) |
|---|---|
| **P AND Q**: P, Q | **P OR Q**: P · Q |
| **NOT (P OR Q)**: NOT P, NOT Q | **IF P THEN Q**: NOT P · Q |
| **NOT (IF P THEN Q)**: P, NOT Q | **NOT (P AND Q)**: NOT P · NOT Q |
| **NOT NOT P**: P | |

**Which line first?**

1. Break down every line that **stacks** first.
2. Then **branch**. Choose a line with a side that **clashes** at once: the new line is the NOT of a line already on that path, or the reverse. That side closes.
3. Any order gives the same verdict. A good order gives a smaller tree.

For example, the path holds NOT R. Branch IF P THEN R first: its side R clashes with NOT R and closes.

Reading:
This slide gathers all seven rules into one card, and gives a short procedure for choosing the order in which to use them. The card is the reference for the rest of the unit; you do not need to memorize it, because each line can be rebuilt from its table by asking in how many rows it is true. The left column **stacks**: the new lines go one under the other on the same path. The right column **branches**: the path splits (the dot, ·, separates the two sides). Notice the pairs. AND stacks and NOT AND branches; OR branches and NOT OR stacks; IF branches and NOT IF stacks. A NOT in front of a compound moves it to the other column.

Big trees have several lines that could be broken down, and the order matters for the size of the tree, though never for the verdict.

First, **stack**. A stack adds lines without splitting the path. Anything written high up on a path is shared by every branch made below it, so a stack written early is written once. A stack written after a branch has to be written again on every path.

Then **branch**, choosing well. Among the lines that branch, look for one where one side will **close at once**: where one of the two new lines is the NOT of a line already on the path (or a line whose NOT is already there). Breaking that line down ends one path immediately, so only one path goes on. For example, if a path already holds NOT R, the line IF P THEN R is a good choice: its right side, R, closes at once.

The verdict never depends on the order. If one order closes every path, every order does. The habit only keeps the tree small and easy to read. You will see it used on the four biggest trees in this lecture.

Note: Reference card: students should copy it or keep the slide open; the activity has it one tap away. Ask two quick questions: "NOT (A OR B): stack or branch?" (stack) and "NOT (A AND B)?" (branch). Then the order: "a path holds NOT R; which is the better branch, IF P THEN R or P OR Q?" (the IF: one side closes at once). This replaces the first 5B's two-tree comparison.

---

## Try it: stack or branch?

<!-- outcome: 1 practice -->

<!-- .slide: class="compact" -->

Do: For items 1 to 3, say which rule applies, whether it stacks or branches, and what goes underneath.

Q: NOT (C OR D)

Q: NOT (IF R THEN S)

Q: NOT (NOT P AND Q)

Q: A path holds line 1, IF A THEN B; line 2, A OR C; line 3, NOT (B OR C). Which line do you break down first? Which next, and why? Does every path close?

Reading:
This practice uses the three new rules one line at a time, then the "which line first" procedure. If you are unsure, read the rule off the card. Do all four before reading on.

(1) A NOT OR stacks: write NOT C, and under it NOT D. "Neither C nor D."

(2) A NOT IF stacks: write R, and under it NOT S. The antecedent comes out without a NOT: a false IF has its antecedent true and its consequent false.

(3) A NOT AND branches: on one side, NOT in front of the first part: NOT NOT P. On the other, NOT Q. The first part already had a NOT, so the new line is a double NOT, which you would then turn into P.

(4) Break down line 3 first, because it stacks: NOT B, then NOT C. Now both other lines branch, and each has a side that closes at once. Line 1 branches into NOT A and B, and B clashes with NOT B. Line 2 branches into A and C, and C clashes with NOT C. Say you take line 1: the B side closes. On the NOT A side, break down line 2: A closes against NOT A, and C closes against NOT C. Every path closes. (Taking line 2 first works just as well, and gives a tree of the same size.)

Note: Five minutes. All written for the course (item 4 checked by hand: seven lines after the stack, every path closed). Item 3 is the one to watch: students may drop the inner NOT and write P instead of NOT NOT P, which is harmless, or write NOT P, which is wrong. Amara's puzzle, which used to be item 5 here, is now on "Try it: two chains", so that each Try-it has at most two kinds of task.

---

## Disjunctive syllogism

<!-- outcome: 2 teach -->

<!-- .slide: class="compact" -->

**The form**, then three examples, line by line:

<div class="standard-pair">

```standard
P OR Q
NOT P
So, Q
```

```standard
My keys are in my coat **or** in the car.
They're **not** in my coat.
So, they're in the car.
```

</div>

<div class="standard-pair">

```standard
The flight leaves from Terminal A **or** Terminal B.
The board says **not** Terminal A.
So, it's Terminal B.
```

```standard
The final is on Saturday **or** Sunday.
The league says **not** Saturday.
So, it's Sunday.
```

</div>

It is valid because P OR Q says at least one of the two is true. NOT P removes one. The only one left is Q.

Reading:
This slide names the first new form. **Disjunctive syllogism** has two premises. The first is an OR statement, which logicians call a **disjunction** (that is where "disjunctive" comes from); "syllogism" is an old word for an argument with two premises. The second premise says one of the two options is false. The conclusion says the other one is true. In letters: **P OR Q; NOT P; so Q.**

It is valid for this reason. Think of the possible worlds. P OR Q rules out only the world where both P and Q are false. NOT P rules out the worlds where P is true. The only world left has P false and Q true, and in it the conclusion, Q, is true. There is no world where both premises are true and Q is false. That is exactly what valid means.

Look at the three examples. Someone late for work is sure the keys are in one of two places, checks the coat, and concludes they are in the car. A traveler knows the flight leaves from one of two terminals, reads on the board that it is not A, and heads for B. A fan knows the final is on one of the two weekend days, reads that it is not Saturday, and plans for Sunday. The content changes; the form, OR, then NOT one option, then the other option, stays the same. (The order of the options does not matter: "P OR Q; NOT Q; so P" is the same form with the letters swapped.)

This is also Holmes's method at its smallest: a list of two possibilities, one ruled out, and the one left accepted. The next slide checks the form with a tree, on the keys argument.

Note: A teach slide: the form, the reason, three examples. All three examples written for the course (the keys argument is registered as `keys-coat-car`). Ask before the next slide: "Can you think of a fourth example from your own week?" The name is given with the form, as the instructor asked; the tree comes next as the check.

---

## Disjunctive syllogism: the tree

<!-- outcome: 2 model -->
<!-- outcome: 1 model -->

<!-- .slide: class="compact" -->

```passage marks=off
"My keys are in my coat **or** in the car. They're **not** in my coat. So they're in the car."
```

```tree
P: my keys are in my coat | my keys are not in my coat
Q: my keys are in the car | my keys are not in the car
premises: P OR Q | NOT P
so: Q
start: click
key: show
step: Premises: the keys are in the coat or the car, and not in the coat.
step: Suppose the conclusion is false: NOT Q, the keys are not in the car.
step: Line 1 branches: P on the left, Q on the right. Both sides clash: CLOSED.
step: Every path is closed, so no such world exists.
```

<p class="fragment" data-fragment-index="5"><strong>What this shows:</strong> every path closes, so the keys argument, and every disjunctive syllogism, is valid.</p>

Reading:
The last slide gave the reason disjunctive syllogism is valid. This slide checks it with the three steps from 5A, on the keys argument.

P stands for "my keys are in my coat" and Q for "my keys are in the car". The first premise is P OR Q; "they're not in my coat" is NOT P; the conclusion is Q.

Step 1 writes line 1, P OR Q, and line 2, NOT P. Step 2 writes line 3, NOT Q. These lines describe the world we are looking for: the keys are in the coat or the car, they are not in the coat, and they are not in the car.

In step 3, only line 1 can be broken down. It is an OR, true in more than one way, so it branches: P on the left, Q on the right. The left path holds P and, on line 2, NOT P: CLOSED. The right path holds Q and, on line 3, NOT Q: CLOSED. **Every path is closed**, so there is no such world.

What this shows: every path closes, so the keys argument is valid: if both premises are true, the keys are in the car. The tree never used anything about keys, coats or cars, only the form, so every argument of this form is valid too.

Note: Five clicks: premises, NOT the conclusion, the OR branch, the verdict, the takeaway. Ask before click 3: "which line can be broken down, and does it stack or branch?"

---

## A look-alike that fails

<!-- outcome: 2 teach -->

<!-- .slide: class="compact" -->

**The form**, then three examples, line by line:

<div class="standard-pair">

```standard
P OR Q
P
So, NOT Q
```

```standard
The printer is out of paper **or** it's jammed.
It's out of paper.
So, it **isn't** jammed.
```

</div>

<div class="standard-pair">

```standard
She has a degree **or** two years' experience.
She has a degree.
So, she **doesn't** have the experience.
```

```standard
The soup needs more salt **or** more pepper.
It needs salt.
So, it **doesn't** need pepper.
```

</div>

It is invalid because **OR allows both**: the printer can be out of paper **and** jammed, and then both premises are true and the conclusion is false. This form has no standard name.

Reading:
Disjunctive syllogism says **no** to one option. This slide shows the argument that imitates it by saying **yes** to one option, and explains why that fails. In letters: **P OR Q; P; so NOT Q.**

It is invalid for this reason. Go back to the OR table from 5A. P OR Q is true in rows 1, 2 and 3, and row 1 is the world where **both** P and Q are true. In this course, as in most English, **OR allows both**. So the premises, P OR Q and P, are both true in row 1, and in row 1 the conclusion, NOT Q, is false. That world is a counterexample, and the argument is invalid.

Three tempting cases follow. The office printer has stopped; someone finds the tray empty and decides that at least it isn't jammed. But a printer can be out of paper and jammed at once; a jam is often why someone opens the tray in the first place. An applicant got past the first round, so she has a degree or two years' experience; she has a degree, and someone concludes she doesn't have the experience. But many people have both. A cook tastes the soup and decides it needs salt, so it must not need pepper. It might need both. Each argument sounds reasonable because we often hear "or" as "one or the other, but not both". The words do not say that.

The form would be valid in one case. If a speaker really means "not both", that is an extra premise: NOT (P AND Q). With it written in, the argument is valid. Without it, the form is invalid. This form has **no standard name**; remember it by what goes wrong: it treats OR as if it ruled out both.

Note: A teach slide: the form, the reason, three examples, all written for the course (the printer is registered as `printer-paper-jam`). The outline asks that the look-alike get no invented name; say plainly that it has none. Put the keys and printer arguments side by side on the board: "no to one option" closes, "yes to one option" does not.

---

## The look-alike: the tree

<!-- outcome: 2 model -->
<!-- outcome: 1 model -->

<!-- .slide: class="compact" -->

```passage marks=off
"The printer is out of paper **or** it's jammed. It's out of paper. So it **isn't** jammed."
```

```tree
P: the printer is out of paper | the printer is not out of paper
Q: the printer is jammed | the printer is not jammed
premises: P OR Q | P
so: NOT Q
start: click
key: show
step: Premises: out of paper or jammed, and out of paper.
step: Suppose the conclusion is false: NOT NOT Q.
step: Line 3 stacks first: NOT NOT Q gives Q.
step: Line 1 branches: P on the left, Q on the right. No clash.
step: Both paths stay OPEN: the printer can be out of paper and jammed.
```

<p class="fragment" data-fragment-index="6"><strong>What this shows:</strong> a path stays open: invalid. The open path is the world where the printer is out of paper <em>and</em> jammed.</p>

Reading:
This slide checks the look-alike with a tree, on the printer argument, and shows the counterexample the last slide described.

P stands for "the printer is out of paper" and Q for "the printer is jammed". The premises are P OR Q and P; the conclusion is NOT Q.

Step 1 writes lines 1 and 2. Step 2 puts NOT in front of the conclusion. The conclusion is NOT Q, so line 3 is **NOT NOT Q**. In step 3, stack before you branch. First the double NOT: line 4, Q. Then the OR: P on the left, Q on the right. Now look for a statement and its NOT on one path. The left path holds P OR Q, P, NOT NOT Q, Q and P: no clash. The right path holds the same, with Q again: no clash either. Nothing is left to break down, so both paths are **OPEN**, and the argument is **invalid**.

**Read the counterexample** off an open path: P and Q both stand alone, so both are T. The printer is out of paper, **and** it is jammed. That is row 1 of the OR table, the row where OR allows both.

What this shows: a path stays open, so the printer argument is invalid: the tray can be empty and the paper jammed at once. It does not show that the printer is jammed, only that an empty tray cannot rule a jam out.

Note: Six clicks: premises, NOT the conclusion (a double NOT), NOT NOT Q to Q, the OR branch, both paths OPEN with the counterexample, then the takeaway.

---

## Hypothetical syllogism

<!-- outcome: 2 teach -->

<!-- .slide: class="compact" -->

**The form**, then three examples, line by line:

<div class="standard-pair">

```standard
IF P THEN Q
IF Q THEN R
So, IF P THEN R
```

```standard
**If** rents rise, families move away.
**If** families move away, the school loses students.
So, **if** rents rise, the school loses students.
```

</div>

<div class="standard-pair">

```standard
**If** I miss the 7:40 bus, I'm late for my shift.
**If** I'm late, I lose my bonus.
So, **if** I miss the bus, I lose my bonus.
```

```standard
**If** you water a cactus daily, its roots rot.
**If** its roots rot, it dies.
So, **if** you water it daily, it dies.
```

</div>

It is valid because the links hook together: if P is true, the first IF gives Q, and the second gives R.

Reading:
This slide names the second new form. **Hypothetical syllogism** has two IF premises and an IF conclusion. ("Hypothetical" is an old word for an IF statement, so the name means "a two-premise argument made of IFs".) In letters: **IF P THEN Q; IF Q THEN R; so IF P THEN R.**

The two premises form a **chain**: the consequent of the first IF (Q) is the antecedent of the second. The conclusion joins the first antecedent (P) to the last consequent (R), skipping the middle link.

It is valid for this reason. Take any world where both premises are true and P is true. The first premise then gives Q, and the second premise then gives R. So in every world where the premises are true, P never comes without R, and that is just what IF P THEN R says. There is no world where the premises are true and the conclusion is false.

Look at the three examples. The rent argument from earlier in the lecture: rising rents push families out, and families leaving empties the school, so rising rents empty the school. A worker who catches an early bus: missing it means being late, and being late costs the week's bonus, so missing the bus costs the bonus. A gardener's warning: daily watering rots a cactus's roots, and rotten roots kill it, so daily watering kills it. In each, the middle statement (families move away; I'm late; its roots rot) appears twice and disappears from the conclusion.

Chains can be longer than two links, with the same idea: each consequent hooks onto the next antecedent. The next slide checks the form with a tree, which needs the new NOT IF rule.

Note: A teach slide: the form, the reason, three examples. The rent argument is carried over (registered as `rents-school-chain`); the bus-and-bonus and cactus chains are written for the course. Point at the repeated middle statement in each row.

---

## Hypothetical syllogism: the tree

<!-- outcome: 2 model -->
<!-- outcome: 1 model -->

<!-- .slide: class="compact" -->

```passage marks=off
"**If** rents rise, families move away. **If** families move away, the school loses students. So **if** rents rise, the school loses students."
```

```tree
P: rents rise | rents do not rise
Q: families move away | families do not move away
R: the school loses students | the school does not lose students
premises: IF P THEN Q | IF Q THEN R
so: IF P THEN R
start: click
key: show
step: Premises: the two IF lines.
step: Suppose the conclusion is false: NOT (IF P THEN R).
step: Line 3 stacks first: P, then NOT R.
step: Line 1 branches: NOT P clashes with P and closes; Q goes on.
step: Line 2 branches: NOT Q and R both clash. All CLOSED.
step: Every path is closed, so the argument is valid.
```

<p class="fragment" data-fragment-index="7"><strong>What this shows:</strong> every path closes: the rent argument, and every hypothetical syllogism, is valid.</p>

Reading:
This slide grows the tree that was stuck at the start of the lecture, now that the NOT IF rule is in hand.

Step 1 writes lines 1 and 2, the premises. Step 2 puts NOT in front of the whole conclusion, line 3, **NOT (IF P THEN R)**. In words, the world we are looking for: both links hold, rents rise, and yet the school does *not* lose students.

In step 3, three lines can be broken down. Follow the procedure. Stack first: line 3 is a NOT IF, which stacks: P, then NOT R, lines 4 and 5. Then branch, choosing a line with a side that closes at once. Line 1, IF P THEN Q, branches into NOT P and Q, and NOT P clashes with P on line 4. So line 1: the left path closes; Q stays open. Then line 2, on the open path only: NOT Q closes against Q, and R closes against NOT R on line 5. **Every path is closed**, so the argument is valid.

Had you branched on line 1 before stacking line 3, the tree would still close, but P and NOT R would have to be written twice, once on each path: eleven lines instead of nine. The order changes the size, never the verdict.

What this shows: every path closes, so the rent argument is valid: if both links are true, rising rents mean the school loses students. Whether the links *are* true is another question, and the next slide takes it up.

Note: Seven clicks: premises, NOT the conclusion, the NOT IF stack, two branches, the verdict, the takeaway. The engine's own order (stack first, then line 1, then line 2) gives nine lines; branching first gives eleven (checked with the tree engine for the first 5B). The one-sentence comparison replaces the first 5B's two-tree slide.

---

## Slippery slopes

<!-- outcome: 3 teach -->

<img class="sticker" src="deck-images/u05/dominoes.png" alt="A long row of dominoes, the first one tipping onto the next">

A **slippery slope argument** says: one step will lead to the next, and the next, to something bad; so don't take the first step. It is a chain of IFs.

A chain is valid, so it is only as good as **each** IF.

A **fallacy** is a common pattern of bad reasoning. It is a **slippery slope fallacy** when the IF premises are **asserted**: stated with no reason given.

To test a chain, ask of each IF, **"Why would that follow?"** If there is no good answer, the chain breaks there.

Not every chain is a mistake: a chain whose links are each argued can be a good argument.

Reading:
The rent tree closed, so the rent argument is valid. This slide says what that does and does not buy you, and names the most common way a chain of IFs goes wrong in real arguments.

A **slippery slope argument** warns against a first step by claiming it leads, link by link, to something bad: if we do A, then B will follow; if B, then C; if C, then D; D is terrible; so we must not do A. Its core is a chain of IF premises, a long hypothetical syllogism. Like the dominoes in the picture, each step is supposed to knock over the next.

The chain is valid. So if every link is true, the conclusion follows. But that also means the argument is **only as good as its weakest link**: if a single IF is false, the chain breaks there and the conclusion is left unsupported. Each IF is a premise, and each needs its own reason.

A slippery slope becomes a **slippery slope fallacy** when the links are asserted, not argued: they are said as if they were obvious, and no reason is given why one step would really lead to the next. That is a fault in the premises, not in the step, so no tree will find it.

Go through the chain one IF at a time and ask: **why would that follow?** If the answer is a real reason (evidence, a rule, a mechanism, what has happened before), the link holds. If the only answer is "it just would", the chain breaks there.

Not every chain is a mistake. Some first steps really do make the next ones likely, and an argument that shows why, link by link, is a good argument. The next slide puts three chains side by side.

One more thing makes long chains risky even when every link is fairly likely: likelihood shrinks along a chain. Four links that each hold four times in five all hold together only about two times in five.

Note: A teach slide: the definition, the test, and the warning that not every chain is a fallacy. "Slippery slope argument" names the form; "slippery slope fallacy" names the fault; the deck keeps the two apart everywhere. The arithmetic: 0.8 to the fourth is 0.41; say "four in five, four times over" rather than using a symbol, and note the independence assumption if asked.

---

## Three chains

<!-- outcome: 3 model -->

<!-- .slide: class="compact" -->

Do: For each IF, ask "Why would that follow?"

| The chain | The links | Verdict |
|---|---|---|
| "If they ban energy drinks, soft drinks are next;<br>then chips;<br>then they'll search our lunchboxes." | No reasons. Energy drinks are banned for caffeine; chips have none. | **fallacy** |
| "If you skip oil changes for a year, the oil breaks down.<br>If it breaks down, the engine wears out faster." | Each link has a reason: oil lasts months, not years; it is there to stop wear. | **good chain** |
| Eisenhower, 1954, on Southeast Asia: with dominoes, the last one goes over with "the certainty that it will go over very quickly" [@eisenhower-1954] | No reason is given for any link in this passage: each is a claim about a different country, and the dominoes picture stands in for evidence. | **as stated, a slippery slope fallacy** |

Reading:
This slide runs the test on three chains, one a clear fallacy, one a good argument of the same form, and one from public life.

The first chain is about energy drinks. A student speaking against a school's plan to ban energy drinks says: if they ban energy drinks, soft drinks will be next; if soft drinks, then chips; if chips, they will search our lunchboxes. Ask of the first link: why would banning energy drinks lead to banning soft drinks? No reason is given, and there is a reason against it: energy drinks are singled out for their high caffeine, which chips do not share, so the reason for the first ban gives no reason for the later ones. The links are asserted, not argued: a **slippery slope fallacy**.

The second chain is about oil changes. If you skip oil changes for a year, the oil breaks down; if the oil breaks down, the engine wears out faster; so if you skip oil changes for a year, the engine wears out faster. Ask "why would that follow?" of each link and there is an answer: engine oil is made to last a few months of driving, not a year, and its job is to keep the moving parts from grinding on each other. The chain has the same form as the energy-drink chain, and it is a **good argument**: not every slippery slope argument is a fallacy.

The third chain is from public life. In April 1954, asked why Indochina (today Vietnam, Laos and Cambodia) mattered to the United States, President Dwight D. Eisenhower described a row of dominoes: "You knock over the first one, and what will happen to the last one is the certainty that it will go over very quickly." As an argument it is a chain: if one country comes under communist rule, its neighbor will; if that one does, the next will; and so on. The picture makes every link look certain, because dominoes always knock each other over. But countries are not dominoes, and each link was a separate claim about a separate country, needing its own evidence. In 1975 Vietnam, Laos and Cambodia came under communist rule; the countries beyond them did not [@wiki-domino-theory]. Historians still argue about why, and about whether the policy the theory supported helped. The skill here is not to settle that. As stated in this passage, the links are asserted, with no reason given for any of them, so the passage commits the slippery slope fallacy. Whether better reasons existed for some links is a separate historical question; an argument that gave them would be a different, stronger argument.

What this shows: the same valid form can carry a fallacy or a good argument. What decides it is whether each IF has a reason behind it.

Note: Read the table a row at a time; ask the test question aloud for each link before revealing the verdict in words. The energy-drink passage is pool `u05-cw-energy-drinks-slope` (course-written). The oil-change chain is written for the course. Eisenhower's words as given in pool `u05-eisenhower-domino` (checked: page, against Wikiquote's "Dwight D. Eisenhower", which cites the press conference of April 7, 1954); the slide quotes the end of the sentence, the Reading the whole. "What happened" was verified for the first 5B against Wikipedia, "Domino theory" (2026-12-19). "The countries beyond them did not" (Thailand, Indonesia): from memory: check. No side is taken on the Vietnam War.

---

## Try it: grow the trees

<!-- outcome: 2 practice -->
<!-- outcome: 1 practice -->

<!-- .slide: class="compact" -->

Do: Write a key, grow the tree, say valid or invalid, and name the form. If invalid, give a counterexample.

<div class="q-item">

```passage marks=off
"**If** the lighthouse keeper falls asleep, the lamp goes out. **If** the lamp goes out, the fishing boats stay in harbor. So **if** the keeper falls asleep, the boats stay in harbor."
```

Q: On the island: test it with a tree and name its form.

</div>

<div class="q-item">

```passage marks=off
"**If** the café runs out of coffee, it closes early. **If** it closes early, the harbor square is quiet by noon. So **if** the square is quiet by noon, the café ran out of coffee."
```

Q: On the island: test it with a tree and name its form.

</div>

<div class="q-item">

```passage marks=off
Amara says, "Bo and I are **both** knaves."
```

Q: Amara is a knave, so her sentence is false. Key: **A**, Amara is a knight; **B**, Bo is a knight. Tree for **NOT A** and **NOT (NOT A AND NOT B)**: what kind is Bo?

</div>

Reading:
This practice uses the new rules and the "which line first" procedure on two chains set on the island, one valid and one not, and then on one of 5A's puzzles. Grow each tree before reading on.

(1) This is a valid hypothetical syllogism. Key: K, the lighthouse keeper falls asleep; L, the lamp goes out; B, the fishing boats stay in harbor. Premises IF K THEN L and IF L THEN B; NOT the conclusion: NOT (IF K THEN B). Stack it first: K, NOT B. Then IF K THEN L branches: NOT K (closes against K) and L. Then IF L THEN B branches under L: NOT L (closes against L) and B (closes against NOT B). Every path is closed. The rent tree again, with new content.

(2) This one is invalid. Key: C, the café runs out of coffee; E, it closes early; Q, the harbor square is quiet by noon. Premises IF C THEN E and IF E THEN Q; the conclusion runs the chain **backwards**: IF Q THEN C. NOT the conclusion stacks Q and NOT C. Then IF C THEN E branches: NOT C, which clashes with nothing, and E. Then IF E THEN Q branches on both paths. Three of the four paths stay open. One counterexample, read off the leftmost open path: Q true, C false, E false. The square is quiet by noon, the café did not run out of coffee, and it did not close early: everyone went to watch the ferry race, say. Like affirming the consequent in 5A, this argument runs IF backwards. It has no name of its own.

(3) Bo is a knight: line 1, NOT A; line 2, NOT (NOT A AND NOT B). Line 2 is a NOT in front of an AND, so it branches: NOT NOT A on the left, NOT NOT B on the right. The left path holds NOT NOT A and, on line 1, NOT A: CLOSED. The right path has NOT NOT B, which becomes B, and nothing clashes: OPEN. The open path says A is F and B is T: Amara is a knave and Bo is a knight. That is the answer 5A reached in words, now grown as a tree.

Note: Six minutes. Both written for the course and checked with the tree engine (1: nine lines, every path closed; 2: eleven lines, three open paths, one closed). In item 2 accept any open path's counterexample: one has E true (the café closed early for another reason, and the square was quiet anyway).

---

## Valid versus sound

<!-- outcome: 3 teach -->

<!-- .slide: class="compact" -->

An argument is **valid** when there is no possible world where every premise is true and the conclusion false. A closed tree shows this.

An argument is **sound** when it is valid **and** every premise is actually true. Only a sound argument proves its conclusion. No tree can show it.

| The argument | Valid? | Premises true? | Sound? |
|---|---|---|---|
| The Pacific or the Atlantic is the largest ocean.<br>The Atlantic isn't.<br>So the Pacific is. | yes | yes | **yes** |
| Australia's capital is Sydney or Melbourne.<br>It isn't Melbourne.<br>So it's Sydney. | yes | no: it's Canberra | **no** |
| If a shape is a square, it has four sides.<br>This long rectangle has four sides.<br>So it's a square. | no | yes | **no** |

Reading:
This slide is the hinge of the lecture. It separates two questions that every argument raises, and says which one a tree can answer.

**Valid** is about the step. An argument is valid when there is no possible world where every premise is true and the conclusion false. A tree checks that, and nothing else: it looks at the form, never at the world. When every path closes, the tree has shown: **IF the premises are true, THEN the conclusion is true.**

**Sound** adds a second condition. An argument is **sound** when it is valid **and** all its premises are actually true. You met the word in unit 4. Only a sound argument proves its conclusion, because only then are the premises true and the step guaranteed. No tree can show that an argument is sound, because whether a premise is true is a fact about the world: you check it with evidence, facts and judgment. That is the order from lecture 1A, support before truth: first ask whether the premises would support the conclusion, then whether they are true.

Of the three arguments, the first is a disjunctive syllogism: valid. Its premises are true (the Pacific is the largest ocean), so it is **sound**, and its conclusion is proved. The second is also a disjunctive syllogism, so it is just as valid. But its OR premise is false: Australia's capital is Canberra, which is not on the list. So it is **not sound**, and its conclusion is false. Notice what happened: a valid argument led to a false conclusion, and the fault was a premise that left out the true answer. The third has plainly true premises (every square has four sides; a long rectangle has four sides) and a false conclusion (a long rectangle is not a square). It is affirming the consequent, the invalid form from 5A, so it is **not sound** either: true premises cannot rescue a bad step.

What this shows: valid and sound are different. A closed tree shows valid, never sound; a valid argument with a false premise can have a false conclusion.

Note: Say the definition of sound twice. Then read the three rows; ask for each "valid? premises true?" before pointing at the answers. All three arguments written for the course; check the facts aloud (the Pacific is the largest ocean; Canberra is Australia's capital).

---

## Holmes, answered

<!-- outcome: 3 model -->

<img class="sticker" src="deck-images/u02/magnifying-glass.png" alt="A magnifying glass beside a muddy boot print">

Holmes's method is **disjunctive syllogism** with a longer list: it's this one, or that one, or another; not this one; not that one; so it's the one left. It is **valid**.

| For the answer to be true | which premise |
|---|---|
| Every thing ruled out really is impossible. | each NOT premise |
| **The true answer was on the list.** | the OR premise |

<p class="fragment" data-fragment-index="1"><strong>What this shows:</strong> ruling out works only if the true answer was on the list. If it was missing, careful ruling out still leaves a wrong answer standing.</p>

Reading:
Go back to the question at the start of the lecture: when can you trust the one possibility left standing? You can now answer it exactly.

Holmes's method is disjunctive syllogism with a longer list: it is this one, or that one, or another; it is not this one; it is not that one; so it is the one left. The form is valid, as the keys tree showed. So if the premises are true, the conclusion is true. The question is therefore not about the step at all. It is about the premises, and there are two kinds.

The first kind is the NOT premises. Each possibility Holmes rules out must really be impossible. If he wrongly rules out the true answer, his conclusion will be false. This is the condition most people name first: be careful when ruling out.

The second kind is the OR premise. The list must contain the true answer. Holmes rarely says this premise aloud, which is why it is easy to miss. If the real explanation was never on the list, ruling out everything else will still leave something standing, and it will be wrong, however careful the ruling out was. That is the Australia argument on the last slide: Canberra was not on the list, so ruling out Melbourne "proved" Sydney.

What this shows: Holmes's method finds the truth only when the true answer was on the list and each ruled-out option really is impossible. The step is never the problem; the premises are.

Note: Go back to the answers collected at the start: whoever wrote "every possibility has to be on the list" has stated the click. A longer OR (P OR Q OR R) is not drawn as a tree in this course; the slide only says the method is the same form with a longer list. Next: the dilemma, and the false dilemma, which is this same fault with two options.

---

## The dilemma

<!-- outcome: 2 teach -->

<!-- .slide: class="compact" -->

**The form**, then three examples, line by line:

<div class="standard-pair">

```standard
P OR Q
IF P THEN R
IF Q THEN S
So, R OR S
```

```standard
I must marry A **or** B.
**If** I marry A, then I'll be poor.
**If** I marry B, then I'll be bored.
So, I'll be poor **or** bored.
```

</div>

<div class="standard-pair">

```standard
I'll take the camp job **or** the café job.
**If** the camp job, I learn to sail.
**If** the café job, I save money.
So, I'll learn to sail **or** save money.
```

```standard
We take the highway **or** the back road.
**If** the highway, we're late (roadwork).
**If** the back road, we're late (tractors).
So, we're late.
```

</div>

It is valid because whichever option is true, its IF carries you to its result.

<p class="credit">Example 1: Merrilee Salmon [@salmon-2013, ch. 8], premises reordered</p>

Reading:
This slide names the third new form, which puts IF together with OR. A **dilemma** has an OR premise, an IF for each option, and a conclusion that one of the results will come. In letters: **P OR Q; IF P THEN R; IF Q THEN S; so R OR S.** (Its full name is **constructive dilemma**; this course says "dilemma" for short.) In everyday speech "dilemma" means a hard choice; in logic it names this form, whether the results are good or bad.

It is valid for this reason. Take any world where all three premises are true. By the OR premise, P is true or Q is true. If P is true, the first IF gives R. If Q is true, the second IF gives S. Either way, at least one of R and S is true, which is what R OR S says. Notice that the conclusion is **R OR S**, not "R and S": you end up with one of the results, and the argument does not say which.

Look at the three examples. The philosopher Merrilee Salmon, in her logic textbook, makes up a gloomy one. A young woman has two proposals of marriage, one from a charming suitor with no money and one from a rich suitor who is dull. She reasons: if I marry A, I'll be poor; if I marry B, I'll be bored; I must marry A or B; so I'll be poor or bored. (Salmon puts the OR premise third; in letters it goes first.) The second example is cheerful, which shows the form is not only for bad news: a student choosing a summer job will learn to sail or save money. The third has **both IFs leading to the same result**: whichever road the family takes, they will be late. When R and S are the same statement, the conclusion "late OR late" is simply "late". In letters: P OR Q; IF P THEN R; IF Q THEN R; so R.

The next slide checks the form with the biggest tree so far.

Note: A teach slide: the form, the reason, three examples. Salmon's words as given in pool `u05-salmon-suitors` (checked: text, against Salmon, 6th ed., ch. 8, section on false dilemmas). It is first person because it is Salmon's made-up example, quoted. The summer-job and highway examples are written for the course. Salmon is a living philosopher: quoted, not drawn.

---

## The dilemma: the tree

<!-- outcome: 2 model -->
<!-- outcome: 1 model -->

<!-- .slide: class="compact" -->

```passage marks=off
I must marry A **or** B. **If** A, I'll be poor. **If** B, I'll be bored. So I'll be poor **or** bored.
```

```tree
P: I marry A | I do not marry A
Q: I marry B | I do not marry B
R: I'll be poor | I won't be poor
S: I'll be bored | I won't be bored
premises: P OR Q | IF P THEN R | IF Q THEN S
so: R OR S
order: 4, 2, 1, 3
start: click
key: show
step: Premises: the OR and the two IF lines.
step: Suppose the conclusion is false: NOT (R OR S).
step: Line 4 stacks first: NOT R, then NOT S.
step: Line 2 branches: R clashes with NOT R; NOT P goes on.
step: Line 1 branches: P clashes with NOT P; Q goes on.
step: Line 3 branches: NOT Q and S both clash. All CLOSED.
step: Every path is closed, so the argument is valid.
```

<p class="fragment" data-fragment-index="8"><strong>What this shows:</strong> every path closes: valid.</p>

Reading:
This slide tests the suitors argument with the longest tree so far, one rule at a time. The steps are the ones you know; what matters here is the order, because three lines branch.

Step 1 writes lines 1 to 3, the premises. Step 2 writes line 4, NOT (R OR S), "neither poor nor bored". That is the world we are looking for: she marries one of them, and is neither poor nor bored.

In step 3, stack first: line 4 is a NOT OR, which stacks: NOT R and NOT S, lines 5 and 6. Then branch, choosing a line with a side that closes at once. Line 2, IF P THEN R, branches into NOT P and R, and R clashes with NOT R on line 5. So line 2: the right path closes. On the left, NOT P is still open. Next, line 1: P closes against NOT P; Q stays open. Last, line 3: NOT Q closes against Q, and S closes against NOT S on line 6. **Every path is closed**, so the argument is valid.

Had you broken down line 1 first, the tree would still close, but the two IF lines would then have to be broken down under both branches, and the tree would be larger. The order changes the size, never the verdict.

What this shows: every path closes, so the suitors argument is valid: if its three premises are true, she will be poor or bored. That leaves the question no tree can answer: are the premises true?

Note: Eight clicks: premises, NOT the conclusion, the stack, three branches, the verdict, the takeaway. The `order:` (4, then 2, 1, 3) gives the smallest tree, twelve lines and four paths (checked against every order with the tree engine for the first 5B). Point at each closing as it happens.

---

## Two ways to answer a dilemma

<!-- outcome: 3 teach -->
<!-- outcome: 3 model -->

<img class="sticker" src="deck-images/u05/bull-horns.png" alt="A bull's head seen from the front, with two long curved horns">

A dilemma is pictured as a bull: each option is a **horn**, and either one gores you.

The tree closed, so **if every premise is true, the conclusion is true**. To reject the conclusion, you must deny a premise.

| Way | What you deny | The suitors |
|---|---|---|
| **Go between the horns** | the OR: name a third option | marry neither; wait for a third |
| **Take it by a horn** | one IF | A won't stay poor; B is quiet, not dull |

<p class="fragment" data-fragment-index="1"><strong>What this shows:</strong> "marry neither" is a third option, so the OR premise "I must marry A or B" is false: the argument is valid but not sound.</p>

Reading:
The suitors tree closed, so the suitors argument is valid. This slide says how anyone can still answer it, and why there are only two ways.

An old picture treats a dilemma as a charging bull. The two options are its two horns: grab either one, and you are gored (poor, or bored). The names for the answers come from that picture.

The tree has shown that there is no possible world where all the premises are true and the conclusion is false. So complaining that the conclusion "doesn't follow" is no answer at all: it does follow. If you want to reject the conclusion, you must say that at least one premise is false. In a dilemma, the premises are the OR and the two IFs, so there are exactly two kinds of answer.

To **go between the horns**, deny the OR premise: name an option that is neither of the two, so that you need not take either horn. Salmon's own comment on her example is exactly this: the young woman can choose not to marry either suitor. She could also wait for a third.

To **take it by a horn**, grant the OR, and deny one of the IFs: show that one option does not lead where the dilemma says. If she marries A, will she really be poor? Perhaps A has a career ahead of him. If she marries B, will she really be bored? Perhaps B is quiet, not dull.

If the OR premise is true and both IFs are true, the conclusion follows, and you must accept it. That is why a good dilemma, one whose OR lists every option and whose IFs are true, is such a strong argument.

What this shows: the suitors argument is valid but not sound. Its OR premise, "I must marry A or B", is false, because she can marry neither, and its IFs are open to doubt too.

Note: The table is the slide; the takeaway on one click. Salmon's comment that "She can choose not to marry either suitor" is in pool `u05-salmon-suitors` (checked: text); "A has a career ahead" and "B is quiet" are ours. The horn names are traditional ("the horns of a dilemma").

---

## False dilemmas

<!-- outcome: 3 teach -->
<!-- outcome: 3 model -->

<!-- .slide: class="compact" -->

A **false dilemma** is an argument resting on an OR premise that **leaves out a real option**.

To test an OR premise, ask whether both options could be false, and name the case. Then ask whether that case is a **real option** here: one that is true, or that nobody has ruled out. Not every either-or fails: some lists are complete.

| The OR premise | Is a real option left out? | Verdict |
|---|---|---|
| "Either we buy the priciest car seat, or we don't care about our baby's safety." | Yes: a cheaper seat that passes the same tests. | **false dilemma** |
| "The building leaves every package at the front door or in the mailroom." | No: by the building's rule, there is nowhere else. | **a real either-or** |
| "Either you are with us, or you are with the terrorists." | The next slide asks. | ? |

Reading:
"Valid versus sound" showed that a valid argument goes wrong only through a false premise. When the faulty premise is an OR, the argument has a name. A **false dilemma** is an argument that rests on an OR premise that leaves out a real option. An OR is false in only one row of its table, the row where **both** parts are false. So the danger is always the same: a case that is on neither side of the OR.

**The test** follows from that. Ask: **could both options be false? Try to name the case.** Then ask whether that case is a real option here. If the left-out case is the true one, the OR premise is false. If it might well be the true one, and nobody has ruled it out, you have no good reason to accept the OR. Either way the argument has not shown its conclusion, and it is a false dilemma.

Being able to **imagine** a left-out case is not enough. "My keys are in my coat or in the car" leaves out the kitchen table, and keys *could* be on a table. But if you have already searched the kitchen, that case is ruled out, and the OR is a good premise. If you have not looked, it is a real option, and the OR needs more support.

Look at the three examples. A salesperson in a baby store says: either you buy the most expensive car seat, or you don't care about your baby's safety. The argument it invites is disjunctive syllogism: you care about safety, so buy the expensive seat. Name the case where both options are false: a parent who buys a cheaper seat that passes the same safety tests, and cares a great deal. That is something any parent in the store can do, so it is a real option: a **false dilemma**. Second, a building that has a rule for deliveries: every package is left at the front door or in the mailroom. It isn't at the door, so it's in the mailroom. Could both be false? Not if the rule is followed: those are the only two places. That is **a real either-or**, and the disjunctive syllogism built on it is sound (if the rule really is followed). Third, a famous sentence from public life, which the next slide examines.

Not every either-or is false. Sometimes there really are only two options: a coin lands heads or tails; a light is on or off. The test is not "is there an OR?" but "does it leave out a real option?"

Note: A teach slide: the definition, the test, two examples, and the third as a lead-in. The car-seat and package examples are written for the course. Bush's sentence is shown here once, worked on the next slide.

---

## "With us, or with the terrorists"

<!-- outcome: 3 model -->

<!-- .slide: class="compact" -->

President George W. Bush to Congress, September 20, 2001, nine days after the attacks:

> Every nation, in every region, now has a decision to make: Either you are with us, or you are with the terrorists.

<p class="credit">[@bush-2001]</p>

Let **P** be "a nation is with us" and **Q** "a nation is with the terrorists". The argument it invites: P OR Q; NOT P; so Q.

<p class="fragment" data-fragment-index="1"><strong>Could both be false?</strong> A neutral nation. A nation against the terrorists that rejects some of the methods used against them.</p>

<p class="fragment" data-fragment-index="2"><strong>What this shows:</strong> read literally, the OR premise is false, so the argument is a false dilemma. Read as a statement of policy, it is a narrower claim.</p>

Reading:
This slide runs the false-dilemma test on one of the most famous OR sentences of recent times. On September 20, 2001, nine days after the attacks on New York and Washington, President George W. Bush spoke to Congress and the nation, and turned to the rest of the world: every nation had a decision to make. "Either you are with us, or you are with the terrorists."

A sentence like this is meant to be used in a disjunctive syllogism. Either a nation is with us or it is with the terrorists (P OR Q); this nation is not with us (NOT P); so it is with the terrorists (Q). The second premise and the conclusion are unstated: the listener is meant to apply the OR to any nation that holds back. The form is valid, as the keys tree showed. So everything rests on the OR premise.

Apply the **test**: could both be false? Name the case. A nation could be **neutral**, as some countries have been for centuries. Or it could be firmly against the terrorists and still disagree with some of the methods used against them. In either case the nation is neither "with us", in the sense of joining in, nor "with the terrorists". So, read literally, the OR premise is false, and the argument does not show that a nation holding back is on the terrorists' side.

Now apply **charity** (lecture 1A). The very next sentence of the speech narrows the claim: "From this day forward, any nation that continues to harbor or support terrorism will be regarded by the United States as a hostile regime." Read with that sentence, the OR may be a statement of policy (the United States will treat harboring terrorists as taking a side) rather than a claim that no middle position exists. That narrower claim is not a false dilemma. Which reading is fairer is a judgment about the speech; the skill is to see that the two readings make different claims.

What this shows: the argument from "with us or with the terrorists" is valid, but its OR premise, read literally, is false: both options can be false. Naming such a nation answers the argument. It does not show that the policy was right or wrong.

Note: Two clicks: the case named, then the takeaway. Quotation checked for the first 5B against the American Presidency Project transcript (2026-12-19), which has the comma after "us", the lead-in "Every nation, in every region, now has a decision to make" and the following sentence about any nation that "continues to harbor or support terrorism"; Wikiquote (pool `u05-bush-with-us`, checked: page) has the same words without the comma. No side is taken on the policy; say so if asked. "Some countries neutral for centuries" (Switzerland) is general knowledge. President Bush is living: quoted, not drawn. The first 5B's "nothing to hide" slide (Schmidt, Snowden) was cut: it needed an IF-to-OR step the course does not teach.

---

## Try it: valid, but is it sound?

<!-- outcome: 3 practice -->

<!-- .slide: class="compact" -->

Do: Grow the tree and say whether it is valid. Then say which premise you would doubt, and run the test: "could both be false?" or "why would that follow?"

<div class="q-item">

```passage marks=off
"The treasure map is in the lighthouse **or** in the café. It isn't in the lighthouse. So it's in the café."
```

Q: On the island (in fact, Goro hid the map under the ferry dock). Valid? Which premise would you doubt?

</div>

<div class="q-item">

```passage marks=off
"**If** the ferry lets one dog aboard, soon every passenger will bring a pet. **If** every passenger brings a pet, the ferry will turn into a floating zoo. So **if** the ferry lets one dog aboard, it will turn into a floating zoo."
```

Q: On the island. Valid? Which premise would you doubt?

</div>

Reading:
This practice asks both of the lecture's questions, in order: first the tree (is it valid?), then the premises (is it sound?). Do both items before reading on.

(1) This is valid but not sound: a false dilemma. Key: L, the treasure map is in the lighthouse; C, it is in the café. Premises L OR C and NOT L; NOT the conclusion: NOT C. L OR C branches: L (closes against NOT L) and C (closes against NOT C). Valid: it is disjunctive syllogism. But run the test on the OR premise: could both be false? Yes, and the case is named on the slide: the map is under the ferry dock, in neither place. So the OR premise is false, the argument is not sound, and its conclusion is false. Holmes's method, with the true answer missing from the list.

(2) This is valid, but it commits a slippery slope fallacy. Key: D, the ferry lets one dog aboard; P, every passenger brings a pet; Z, the ferry turns into a floating zoo. The tree is the rent tree with new letters: NOT (IF D THEN Z) stacks D and NOT Z, and the two IFs branch and close. Hypothetical syllogism, valid. Now ask of the first link: why would one dog lead every passenger to bring a pet? Nothing is said, and there is no obvious reason. The first link is asserted, not argued, and the second is an exaggeration ("a floating zoo"). A slippery slope fallacy.

Note: Five minutes. Both written for the course and checked with the tree engine. Item 1 is the bank's disjunctive syllogism (`u05-island.md`), with the café for the bakery and a fact added so that its OR premise is false (recorded in `course/worlds.yaml`). Item 2: accept doubts about either link, with a reason.

---

## The Euthyphro: the setting

<!-- outcome: 4 teach -->

<img class="sticker" src="deck-images/u05/euthyphro-steps.png" alt="An older bald bearded man and a younger bearded man in Greek robes talking in front of a columned building">

Athens, 399 BC, outside the court. In a dialogue by Plato, the philosopher Socrates meets Euthyphro, a man who claims to know all about the gods. (To **prosecute** someone is to bring a case against them in court.)

| | |
|---|---|
| **Socrates** | is there to answer a charge of not honoring the city's gods. |
| **Euthyphro** | is there to prosecute his own father, and is sure it is the **holy** thing to do. |
| **Holy** | what is right in the eyes of the gods (some translations say "pious"). |
| **Socrates asks** | What is holiness? |
| **Euthyphro answers** | **The holy is what the gods love.** |

Reading:
The rest of the lecture uses everything you have learned on one of the most famous arguments in philosophy, from a short dialogue by Plato called the *Euthyphro*. You met Socrates in lecture 1A: the Athenian philosopher who was tried and put to death in 399 BC. This dialogue is set just before his trial.

Socrates meets a man named Euthyphro outside the court. Socrates is there because he has been charged with **impiety**, that is, with not honoring the city's gods (and with corrupting the young). Euthyphro is there on astonishing business: he is prosecuting his own father. A farm worker of theirs had killed a servant in a drunken quarrel; Euthyphro's father tied the man up, threw him into a ditch, and sent to Athens to ask what to do, and the man died of cold and hunger before the answer came. Euthyphro's family is furious with him. But he is sure that he knows what holiness is, and that prosecuting his father is the holy thing to do.

**Holy**, in this dialogue, means what is right in the eyes of the gods: the kind of action the gods approve of. Some translations say "pious". Socrates, who is about to be tried for a crime against the gods, says he would very much like to learn what holiness is, then. Euthyphro tries several answers. The one that matters here comes after Socrates points out that the gods disagree among themselves: **the holy is what the gods love**, meaning what all of them love.

It sounds like a reasonable answer. Many people today, in many religions, would say something close to it: what is good is what God approves. The next slide says what kind of answer Socrates wants, because the whole argument turns on it.

Note: The scene does work here: a man prosecuting his father in the name of holiness, talking to a man about to be tried for impiety, is what drives the dialogue. Facts checked for the first 5B against Project Gutenberg ebook 1642 (Jowett's translation, 2026-12-19): the scene is "the Porch of the King Archon"; the dead man "worked for us as a field labourer on our farm in Naxos", killed a servant "in a fit of drunken passion", was bound and thrown into a ditch, and died "before the messenger returned from the diviner"; Euthyphro's revised definition "what all the gods love is pious and holy". The date and the charges are from 1A. Registered with `also: ['05b']` on the Socrates topic.

---

## What a definition is

<!-- outcome: 4 teach -->

<!-- .slide: class="compact" -->

A **definition** says what **makes** a thing that kind of thing, not just something true of it.

| | Definition | True of it, but not a definition |
|---|---|---|
| **Triangle** | a shape with three straight sides | often found on road signs |
| **Grandmother** | a mother of one of your parents | often over fifty |

In a **pie contest**, a pie wins first prize. Two questions:

- Did the judges give it the prize **because it was the best pie**?
- Or is it the best pie **because the judges gave it the prize**?

Reading:
Socrates asked Euthyphro what holiness **is**. He wanted a **definition**, and the argument turns on what that means. A definition says what **makes** a thing the kind of thing it is. "A triangle is a shape with three straight sides" is a definition: having three straight sides is what makes a shape a triangle. "Triangles are often found on road signs" is true, but it is not a definition: being on a road sign is not what makes something a triangle, and plenty of triangles are on no sign at all. In the same way, a grandmother is a mother of one of your parents; that she is often over fifty is true of many grandmothers, but it is not what makes her one.

So a statement can be **true of** every holy thing without saying what **makes** a thing holy. Socrates will argue that "what the gods love" is at best that kind of statement.

**The pie contest** makes his question concrete. At a county fair, one pie wins first prize. Ask: did the judges give it the prize **because it was the best pie**? Then something about the pie itself (the crust, the filling, the balance of sweet and sharp) made it best, and the judges were responding to that. "The pie the judges chose" picks out the best pie, if the judges are good, but it does not say what makes a pie good. Or is it the best pie **because the judges gave it the prize**? Then there is nothing about the pie that makes it best; it is "best" just because they chose it, and if they had chosen a burnt one, the burnt one would have been "best".

Most people answer the pie question at once: the judges chose it because it was best. Keep the pie in mind. The next slide asks Euthyphro the same question about the gods and holiness.

Note: A teach slide: what a definition is, two contrasts, then the pie contest on the slide (it was in a Reading in the first 5B). Ask the class the pie question and take a show of hands before moving on. The triangle and grandmother are written for the course; the pie judges are carried over (registered as `pie-judges`).

---

## Socrates' question

<!-- outcome: 4 teach -->

<img class="sticker" src="deck-images/u01/socrates.png" alt="Cartoon of Socrates">

> Is the holy loved by the gods because it is holy? Or is it holy because it is loved by the gods?

<p class="credit">Plato, <em>Euthyphro</em> [@plato-euthyphro, 10a, Jowett's translation, put in modern English]</p>

| Option one | Option two |
|---|---|
| The gods love holy things **because they are holy already**. Something about the actions makes them holy, and the gods see it. | Things are holy **because the gods love them**. The gods' love is what makes them holy; nothing else does. |
| Like judges who pick the best pie. | Like a pie that is "best" because it was picked. |

Reading:
The last slide asked a question about a pie contest. Socrates asks the same question about holiness, and it is one of the most famous questions in philosophy: is the holy loved by the gods because it is holy, or is it holy because it is loved by the gods?

Option one is that the gods love holy things **because they are holy**. Being holy comes first. Something about a holy action, its fairness or its kindness, say, makes it holy, and the gods, being wise, see that and love it. That is like judges who give the prize to the best pie because it is the best.

Option two is that things are holy **because the gods love them**. The gods' love comes first, and it is what makes things holy. There is nothing about the action itself that makes it holy; it is holy simply because the gods love it, and if they loved something else, that would be holy instead. That is like a pie that is "best" only because the judges picked it.

Socrates' question is an OR: one option or the other. Before reading on, decide which you would choose. Do the gods (or does God) love what is good because it is good? Or is it good because they love it? The next two slides take the options one at a time and show where each leads.

Note: The quotation first, then the two options in plain words side by side, each tied to the pie. Translation ours, in plain modern English, from Jowett's ("whether the pious or holy is beloved by the gods because it is holy, or holy because it is beloved of the gods", Project Gutenberg ebook 1642, checked: page, pool `u05-plato-euthyphro`). The Stephanus number 10a: from memory and Wikipedia's "Euthyphro dilemma" (fetched 2026-12-19 for the first 5B): check against a Stephanus edition. Socrates' sticker is unit 1's.

---

## Option one: loved because it is holy

<!-- outcome: 4 model -->

<!-- .slide: class="compact" -->

1. Suppose the gods love holy things **because they are holy**.
2. Then something about the actions makes them holy **first**, and the gods' love comes **after**, as a response.
3. So being loved cannot be what makes them holy, just as the judges' choice is not what makes the best pie good. "What the gods love" is only true **of** holy things.

> When I asked you what holiness is, you told me something that happens to it, that the gods love it, and not what it is.

<p class="credit">Socrates to Euthyphro [@plato-euthyphro, 11a, Jowett's translation, put in modern English]</p>

**In plain words:** being loved by the gods is something holy things have, not what holiness is.

<p class="fragment" data-fragment-index="1"><strong>What this shows:</strong> on option one, "what the gods love" is not the definition of holy, just as "the pie the judges picked" is not what makes a pie good.</p>

Reading:
This slide follows option one to where it leads. Suppose the gods love holy things **because they are holy**. Then being holy comes first, and the gods' love comes after, as a response to it.

What follows for Euthyphro's answer? Recall what a definition is: it says what **makes** a thing the kind of thing it is. If the gods love holy things because they are holy, then something else makes them holy: something the gods see in them and love them for. "What the gods love" does not say what that is. It tells you something **true of** holy things (the gods love them), but not what makes them holy. It is like "the pie the judges picked": it picks out the best pie, if the judges are good, without telling you what makes a pie good.

In Plato's dialogue, Euthyphro chooses this option at once: of course the gods love the holy because it is holy. And Socrates draws exactly this conclusion. In plain words, he says: you told me something that happens to holiness, that the gods love it, and not what holiness is. So Euthyphro's answer fails as a definition, and he has to start again.

What this shows: on option one, "what the gods love" names something that happens to holy things, and not what holiness is. So if option one is true, "what the gods love" is not the definition of holy.

Note: The statement first, then Plato's words and the plain-words line, then the takeaway on one click. Translation ours, from Jowett's "when I ask you what is the essence of holiness, to offer an attribute only, and not the essence--the attribute of being loved by all the gods" (Project Gutenberg ebook 1642, fetched 2026-12-19 for the first 5B); the passage number 11a: from memory and Wikipedia ("11ab"): check. That Euthyphro chooses this option is in the text (Jowett: "It is loved because it is holy, not holy because it is loved?" "Yes."). This step is Plato's own.

---

## Option two: holy because the gods love it

<!-- outcome: 4 model -->

<!-- .slide: class="compact" -->

If things are holy **because the gods love them**, anything the gods loved would be holy, even cruelty. A modern version says "right" and "God" where Plato says "holy" and "the gods":

> If actions are right because of God's command, then anything God commands would be right. Had God commanded adultery, stealing, and murder, then adultery, stealing, and murder would be right …

<p class="credit">Steven M. Cahn [@cahn-2018]</p>

**In plain words:** if God's command makes things right, then whatever God commanded would be right, even murder.

Euthyphro cannot accept this: he has already said the gods love holy things **because** they are holy, and he would not call cruelty holy.

<p class="fragment" data-fragment-index="1"><strong>What this shows:</strong> on option two, anything the gods loved would be holy; but not just anything would be holy, so most people, Euthyphro included, reject option two.</p>

Reading:
This slide follows option two. Suppose things are holy **because the gods love them**. Then the gods' love is not a response to anything in the action; it is what makes the action holy. So whatever they loved would be holy, just because they loved it, even cruelty for its own sake. That is like the pie that is "best" only because it was picked: if the judges had picked a burnt pie, the burnt pie would be "best".

The modern philosopher Steven Cahn puts the point for readers who believe in one God. His version talks of what is **right** and of **God's** commands, where Plato talks of what is **holy** and what **the gods** love; the question is the same. In plain words: if God's command is what makes an action right, then whatever God commanded would be right. Had God commanded murder, murder would be right. He goes on: "surely an unsettling and to many an unacceptable conclusion".

So option two leads to a result most people reject: **not just anything would be holy**, whoever loved it. Cruelty for its own sake would not become holy because someone powerful loved it. Someone who wants to keep option two must accept the result instead, and say that whatever the gods (or God) loved really would be holy. A later slide shows who has said that.

Some of this is Plato's and some is modern. In the dialogue, Socrates sets option two aside a little differently. Euthyphro has already agreed that the gods love the holy *because it is holy*, so option two contradicts what he has just said. The "anything at all, even cruelty" version is how later thinkers, such as Cahn, press option two, and it is the version this lecture uses.

What this shows: on option two, anything the gods loved would be holy, even cruelty. Most people, Euthyphro included, reject that.

Note: The statement first, then Cahn's quotation and the plain-words line, then the takeaway on one click. Cahn's sentences as given in pool `u05-cahn-divine-command` (checked: text, against the course copy of Cahn, *Exploring Philosophy*, 6th ed.; the pool gives a line number, not a page: add the page before release). Accuracy: in Plato the second option is rejected because Euthyphro has already granted the first and because "dear to the gods is dear because loved" (Jowett, ebook 1642, checked 2026-12-19 for the first 5B); the "anything God commanded" form is the modern development (Wikipedia, "Euthyphro dilemma", fetched 2026-12-19). Say so in class.

---

## The argument, step by step

<!-- outcome: 4 model -->

<!-- .slide: class="compact" -->

```standard
Either the gods love the holy because it is holy, or things are holy because the gods love them.
If the gods love the holy because it is holy, then "what the gods love" is not the definition of holy.
If things are holy because the gods love them, then anything the gods loved would be holy, even cruelty.
Not just anything the gods loved would be holy.
So, "what the gods love" is not the definition of holy.
```

Premise 1 is Socrates' question; premise 2 is Plato's step; premises 3 and 4 are the modern version of option two.

Reading:
The last three slides took Socrates' argument one piece at a time. This slide puts the whole argument in standard form, one premise to a line, so that it can be tested.

**Premise 1** is Socrates' question, turned into a claim: one option or the other is true. **Premise 2** is option one and where it leads: if the gods love the holy because it is holy, then "what the gods love" is not the definition of holy. **Premise 3** is option two and where it leads: if things are holy because the gods love them, then anything the gods loved would be holy, even cruelty. **Premise 4** rejects that result: not just anything the gods loved would be holy. The **conclusion** is that Euthyphro's answer fails: "what the gods love" is not the definition of holy.

Notice that option two needs two premises, not one: premise 3 says where it leads, and premise 4 says that place is unacceptable. Keeping them apart matters, because a reply can accept one and deny the other.

Which parts are Plato's? Premise 1 is Socrates' question in the dialogue, and premise 2 is the step Socrates takes there (option one slide). Premises 3 and 4 are the modern way of pressing option two (option two slide), which this course uses because it is clearer than Plato's own route. So the argument on this slide is a **reconstruction**: Plato's argument in its main lines, with one step put in the modern way.

Look at the shape: an OR, and an IF for each option, like a dilemma. But premise 4 then denies where option two leads, so instead of ending "one result or the other", the argument shuts one road and walks down the other. The next slide puts it in letters.

Note: The standard block: four premises and the conclusion, each premise separate (the first 5B hid premises 3 and 4 in one step). Read it aloud, pointing back at the option slides. Say plainly which parts are Plato's and which the modern reconstruction.

---

## The argument in letters

<!-- outcome: 4 model -->

<!-- .slide: class="compact" -->

| Key | |
|---|---|
| **H** | The gods love the holy **because it is holy**. |
| **L** | Things are holy **because the gods love them**. |
| **D** | "What the gods love" is the **definition** of holy. |
| **A** | **Anything** the gods loved would be holy, even cruelty. |

| Premise | In letters |
|---|---|
| **1** | H OR L |
| **2** | IF H THEN NOT D |
| **3** | IF L THEN A |
| **4** | NOT A |
| **So** | NOT D |

Reading:
This slide does to the Euthyphro argument what you have done to every argument in this unit: a key, then the lines with operators. It needs four letters. **H** stands for "the gods love the holy because it is holy" (option one). **L** stands for "things are holy because the gods love them" (option two). **D** stands for "'what the gods love' is the definition of holy": Euthyphro's answer, the claim under attack. **A** stands for "anything the gods loved would be holy, even cruelty".

Now the premises, in the same order as the last slide. Premise 1 is the OR: H OR L. Premise 2 is IF H THEN NOT D. Premise 3 is IF L THEN A. Premise 4 is NOT A. And the conclusion is **NOT D**.

You might already see how it goes, using forms you know. Premises 3 and 4 rule out L (modus tollens, from 5A). Premise 1 then leaves H (disjunctive syllogism). And premise 2 turns H into NOT D (modus ponens). A tree checks all of that at once.

Note: Two tables: the key and the five lines. Read the key aloud, then the lines, pointing back at the standard form ("the same list, in letters"). The letters and lines are the outline's (checked there: the tree closes with the four 5A rules).

---

## The Euthyphro: the tree

<!-- outcome: 4 model -->
<!-- outcome: 1 model -->

<!-- .slide: class="compact" -->

```tree
H: the gods love the holy because it is holy | the gods do not love the holy because it is holy
L: things are holy because the gods love them | things are not holy because the gods love them
D: "what the gods love" defines holy | "what the gods love" is not the definition of holy
A: anything the gods loved would be holy | not just anything the gods loved would be holy
premises: H OR L | IF H THEN NOT D | IF L THEN A | NOT A
so: NOT D
order: 5, 2, 1, 3
start: click
key: show
step: Premises: lines 1 to 4.
step: Suppose the conclusion is false: NOT NOT D.
step: Line 5 stacks first: two NOTs cancel, giving D.
step: Line 2 branches: NOT D clashes with D; NOT H goes on.
step: Line 1 branches: H clashes with NOT H; L goes on.
step: Line 3 branches: NOT L and A both clash. All CLOSED.
step: Every path is closed, so the argument is valid.
```

<p class="fragment" data-fragment-index="8"><strong>What this shows:</strong> valid. To keep Euthyphro's answer, deny a premise.</p>

Reading:
This slide tests the whole Euthyphro argument with a tree, one rule at a time, using the five lines from the last slide.

Step 1 writes lines 1 to 4, the premises. Step 2 puts NOT in front of the conclusion, line 5. The conclusion is NOT D, so line 5 is **NOT NOT D**. The world we are looking for: all four premises are true, and yet "what the gods love" *is* the definition of holy.

In step 3, stack first: the double NOT, line 6, D. Then branch, choosing a line with a side that closes at once. Line 2, IF H THEN NOT D, branches into NOT H and NOT D, and NOT D clashes at once with D. So line 2: the right path closes. Then line 1, H OR L: H closes against NOT H; L stays open. Last, line 3, IF L THEN A: NOT L closes against L, and A closes against NOT A on line 4. **Every path is closed**.

Look at what each path says. The path that closed at once is option one leading where premise 2 says: H gives NOT D, but we supposed D. The path through L is option two, closed off by premises 3 and 4. Every way the supposed world could go ends in a contradiction. Notice too that this tree has the same shape as the suitors tree: an OR, two IFs, and a line that closes the last branch.

What this shows: every path closes, so the Euthyphro argument is **valid**. If all four premises are true, "what the gods love" is not the definition of holy. So anyone who wants to keep Euthyphro's answer cannot fault the step; they must deny a premise.

Note: Eight clicks: premises, NOT the conclusion, NOT NOT D to D, three branches, the verdict, the takeaway. The `order:` (5, then 2, 1, 3) was chosen by trying every order with the tree engine for the first 5B: stacking first and then branching the line that closes soonest gives twelve lines and four paths. The short key on the slide is for reading the tree; the full key is on the last slide.

---

## What the tree shows, and what it does not

<!-- outcome: 4 teach -->

<!-- .slide: class="compact" -->

| It shows | It does **not** show |
|---|---|
| The argument is **valid**: if all four premises are true, "what the gods love" is not the definition of holy. | that the premises **are** true: that is for you to judge. |
| To keep Euthyphro's answer, you must **deny a premise** (or accept the conclusion). | that there are no gods: the argument is about a definition. |
| | that believers have no account of goodness: only that this one, put this simply, will not do. |

Reading:
The last slide showed that the Euthyphro argument is valid. This slide says what that verdict shows, and what it does not, in the way you met for Hume's argument in lecture 4B.

The step is valid: if premises 1 to 4 are true, the conclusion is true, and "what the gods love" is not the definition of holy. So the argument cannot be answered by saying the conclusion "doesn't follow". As with any dilemma, there are only two honest responses: deny a premise, or accept the conclusion.

The verdict does not show everything. First, a closed tree never shows that the premises are true; that is the lesson of "Valid versus sound". Whether there really are only the two options (premise 1), or whether not just anything would be holy (premise 4), are questions for you, not for the tree. Second, the argument is about a definition, not about whether gods exist. Socrates was on trial for impiety, but nothing in this argument says there are no gods. Third, it does not show that believers have no account of goodness. It shows only that this one account, "the holy is what the gods love", put this simply, will not do as a definition.

That leaves a clear question for anyone who likes Euthyphro's answer: which premise will you deny, or will you accept the conclusion? The next slide shows the answers people have actually given.

Note: Read the table across. This is the "shows / does not show" slide of the 4B Hume model, recast around the tree. The deck takes no side; every position in the room is welcome.

---

## Answering Socrates

<!-- outcome: 4 model -->

<!-- .slide: class="compact" -->

Two replies deny a premise. A third accepts the conclusion. Later thinkers ask Socrates' question about **God** and what is **right**.

| The reply | What it does |
|---|---|
| Goodness is God's own **nature**: not a standard outside God, and not an arbitrary choice. | denies **premise 1**: a third option (goes between the horns) |
| Whatever God commanded **would** be right. (al-Ash'ari, a Muslim theologian, about 900; William of Ockham, an English Christian philosopher, 1300s) | denies **premise 4** (takes option two by the horn) |
| Right does not depend on any command; God commands it **because** it is right. | denies nothing: **accepts the conclusion** and looks for a definition elsewhere |

<p class="fragment" data-fragment-index="1"><strong>What this shows:</strong> serious thinkers answer Socrates in different ways, and the numbered premises show exactly where each answer lands.</p>

Reading:
The last slide ended with a question: to keep Euthyphro's answer, which premise will you deny? This slide gives three answers that have actually been defended, and places each one. Most of them come from later thinkers who believe in one God, so, like Cahn, they ask Socrates' question about **God** and what is **right**: is it right because God commands it, or does God command it because it is right? The structure is the same.

Many religious thinkers deny premise 1, the OR, and so go between the horns. They say God's commands are good because they come from God's own nature, which is goodness itself. Then goodness is not a standard outside God, which God must follow (option one), and not an arbitrary choice either (option two). That is a third option, so premise 1 is false. Critics answer that the question comes back one level down: is God's nature good because of what it is like, or is it called good just because it is God's?

Some deny premise 4 and take option two by the horn: they accept that anything God commanded would be right. Al-Ash'ari, a Muslim theologian of the tenth century, and later the Christian philosopher William of Ockham are known for this view: there is no standard of right and wrong apart from God's will, so if God commanded cruelty, cruelty would be right. They deny premise 4 and keep the definition, accepting the cost that Cahn called "unsettling".

Others deny nothing and accept the conclusion: they accept option one and its result. Right and wrong do not depend on anyone's commands, God's included; God commands what is right because it is right. These thinkers grant every premise, and so they accept the conclusion: "what God commands" is not the definition of right. They are not refuting Socrates; they agree with him, and look for the definition somewhere else.

This lecture takes no side. What it gives you is a way to see where each answer lands: on the OR, on a premise about a result, or nowhere, by accepting the conclusion.

What this shows: the replies to the Euthyphro differ in where they land. One denies premise 1, one denies premise 4, and one denies nothing and accepts the conclusion.

Note: Read the table a row at a time; the takeaway on one click. The deck takes no side. The replies follow Wikipedia, "Euthyphro dilemma" (fetched 2026-12-19 for the first 5B): the "God's nature" response (after Robert Adams and others) and the objection that the dilemma resurfaces (Wes Morriston); al-Ash'ari's denial of objective values (Hourani, as quoted there); Ockham's voluntarism; modern philosophers who take the first horn. Al-Ash'ari's dates (874–936) are from Wikipedia's article on him (fetched 2026-12-19). The first 5B said "each reply denies a numbered line" while its third reply denied none; this version calls the third reply what it is. The mixed practice asks about a reply that denies premise 2.

---

## The method in one chart

<!-- outcome: 1, 2, 3, 4 teach -->

<!-- .slide: class="compact" -->

| Step | What you do |
|---|---|
| **1. Read** | Put the argument in plain English, charitably: in its strongest sensible version. |
| **2. Key** | A letter for each plain statement; write the lines with NOT, AND, OR, IF…THEN. |
| **3. Tree** | Premises; NOT the conclusion; break down, stacking first. |
| **4. Verdict** | All paths CLOSED: valid. A path OPEN: invalid; read off the counterexample. |
| **5. Premises** | If valid, are the premises true? An OR: could both be false? An IF: why would that follow? |
| **6. Answer** | To reject a valid argument's conclusion, deny a premise. |

A tree **cannot** see inside "all" and "some" (unit 4's Venn diagram), say whether a premise is true, or weigh "probably" (unit 4's strength).

Reading:
This chart puts the unit's method in order, so that you can take any argument made with NOT, AND, OR and IF from start to finish.

First, read the argument charitably: the best version its author would accept. Next, write a key, a letter for each plain statement, and put the argument into operators, with parentheses wherever a NOT or another operator covers more than one letter. Then grow the tree: premises; NOT the conclusion; break lines down, stacking before you branch and then branching first on a line with a side that closes at once. Last, read the verdict. Every path closed: valid. A path open: invalid, and the open path is a counterexample you can say in words. If you like, name the form: modus ponens, modus tollens, disjunctive syllogism, hypothetical syllogism, dilemma, or one of the invalid look-alikes.

If it is valid, the tree's work is done, and yours begins. Are the premises true? For any OR, ask: could both options be false? Name the case; if it is a real option, one that is true or that nobody has ruled out, it is a false dilemma. For any IF, especially in a chain, ask: why would that follow? If there is no reason, it may be a slippery slope fallacy. **To answer a valid argument**, you must deny a premise: for a dilemma, go between the horns (deny the OR) or take it by a horn (deny an IF).

A tree also has limits. A letter stands for a whole statement, so a tree cannot see the words "all", "no" or "some" inside it: "All whales are mammals; this animal is a whale; so it is a mammal" is valid, but in letters it is P; Q; so R, and the tree stays open. For arguments about groups, unit 4's Venn diagram is the tool. A tree tests the step, never the premises: "I must marry A or B" is false, and no tree will tell you so. And every operator has a table of T and F, but "probably" does not, so inductive arguments are judged by strength, as in unit 4.

Note: Leave the chart up for the mixed practice and Check yourself. Run one argument through it aloud (the suitors argument works well: key, tree, closed, then the OR premise is false). The first 5B's "What trees cannot do" slide is folded into the last line and the Reading.

---

## Try it: mixed practice

<!-- outcome: 1, 2, 3 practice -->

<!-- .slide: class="compact" -->

Do: Use the chart. For each one, grow a tree and give a verdict.

<div class="q-item">

```passage marks=off
Emeka says, "**If** I am a knight **then** Farah is a knight."
```

Q: Is Emeka a knight or a knave? Suppose he is a knave. With **E** for "Emeka is a knight" and **F** for "Farah is a knight", that gives two starting lines: NOT E and NOT (IF E THEN F).

</div>

<div class="q-item">

```passage marks=off
"Goro takes the cliff path **or** the beach path. **If** he takes the cliff path, he meets the goats. **If** he takes the beach path, he gets wet feet. So he meets the goats **or** gets wet feet."
```

Q: Is this valid? Then answer it both ways: between the horns, and by a horn.

</div>

Reading:
This practice mixes the lecture's tools: a puzzle tree with a new rule, and a dilemma. Use the chart to decide what to do before you do it. Do both before reading on.

(1) Emeka is a knight: line 2 is a NOT IF, which stacks: E, then NOT F. Now the path holds E and, on line 1, NOT E: CLOSED. So the supposition that Emeka is a knave fails, and he is a knight. Then his sentence is true, and its antecedent is true, so by modus ponens Farah is a knight too. This is 5A's challenge puzzle, finished with this lecture's NOT IF rule.

(2) This is a valid dilemma. Key: C, Goro takes the cliff path; B, he takes the beach path; G, he meets the goats; W, he gets wet feet. The tree is the suitors tree with new letters: NOT (G OR W) stacks NOT G and NOT W; the IFs and the OR branch; every path closes. Now answer it. To go **between the horns**, deny the OR. Could both be false? He could stay home, or take the road. To take it **by a horn**, deny an IF. If the tide is out, the beach path is dry, so the beach path does not mean wet feet.

Note: Six minutes. Item 1 is bank puzzle 4 (Emeka), checked with the tree engine (the stack closes at once). Item 2 is the bank's dilemma (`u05-island.md`, "Everyday island arguments"), with the bank's answers between the horns (he stays home) and by a horn (the tide is out). Split from the Euthyphro item so that each Try-it has at most two kinds of task.

---

## Try it: answering Socrates

<!-- outcome: 4 practice -->

<!-- .slide: class="compact" -->

<img class="sticker" src="deck-images/u01/socrates.png" alt="Cartoon of Socrates">

Do: Use the four numbered premises of the Euthyphro argument.

<div class="q-item">

```passage marks=off
A defender of Euthyphro says, "The gods love what is holy because it is holy. That is exactly why their love is a perfect guide: whatever they love is holy. So 'what the gods love' still tells us what holiness is."
```

Q: Which numbered premise does this deny? How might Socrates answer?

</div>

Reading:
This practice places one more reply to Socrates on a numbered premise. Decide before reading on.

It denies premise 2, IF H THEN NOT D. The defender grants option one (H) but says that "what the gods love" can still be the definition. Socrates' answer is the pie contest: a perfect guide to something is not the same as what makes it that thing. "The pie the judges picked" may always point to the best pie without saying what makes a pie good. If the defender only means that the gods' love is a reliable sign of holiness, Socrates can agree, and still say Euthyphro has not told him what makes a thing holy.

Note: Three minutes. Written for the course; it is the one reply not on "Answering Socrates", so that every premise of the Euthyphro is placed somewhere in the lecture.

---

## What to take away

<!-- outcome: none -->

- **Seven rules**, read off the tables. Stack first; then branch.
- **Disjunctive syllogism**, **hypothetical syllogism** and the **dilemma** are valid. "P OR Q; P; so NOT Q" is not: OR allows both.
- A closed tree shows **valid**, never **sound**.
- For a **false dilemma**, ask: is a real option left out? For a **slippery slope**, ask: why would that follow?
- The **Euthyphro** is valid: to keep Euthyphro's answer, deny a premise.

Reading:
If you remember one thing, remember the hinge of the lecture: a tree tells you whether an argument is valid, and nothing about whether its premises are true. Holmes's method, disjunctive syllogism, is valid; it gives the right answer only when the true answer was on the list.

The seven tree rules are all read off the four tables in the same way: in how many rows is the line true? One row, stack; more than one, branch. The three new ones are for a NOT in front of a compound: NOT (P AND Q) branches, NOT (P OR Q) stacks, NOT (IF P THEN Q) stacks P and NOT Q. Stack first, then branch where one side closes at once: the verdict is the same in any order, but the tree is smaller.

Three forms got their names: disjunctive syllogism (P OR Q; NOT P; so Q), hypothetical syllogism (IF P THEN Q; IF Q THEN R; so IF P THEN R) and the dilemma (P OR Q; IF P THEN R; IF Q THEN S; so R OR S). All are valid; the look-alike that says yes to one option is not, because OR allows both. Real arguments with valid forms go wrong at a premise: an OR that leaves out a real option (a false dilemma), or a chain of IFs asserted without reasons (a slippery slope fallacy). A dilemma is answered between the horns or by a horn. And the Euthyphro, set out in four premises, closes: so whoever wants to keep "the holy is what the gods love" must say which premise to deny.

Note: One minute.

---

## Review: key terms

<!-- outcome: none -->

<!-- .slide: class="compact" -->

| Term | Meaning |
|---|---|
| **The three NOT rules** | NOT (P AND Q) branches NOT P · NOT Q; NOT (P OR Q) stacks NOT P, NOT Q; NOT (IF P THEN Q) stacks P, NOT Q. |
| **Disjunctive syllogism** | P OR Q. NOT P. So Q. Valid. |
| **Hypothetical syllogism** | IF P THEN Q. IF Q THEN R. So IF P THEN R. Valid. |
| **Dilemma** | P OR Q. IF P THEN R. IF Q THEN S. So R OR S. Valid. |
| **Sound** | Valid, and every premise actually true. A tree shows valid, never sound. |
| **False dilemma** | An argument resting on an OR premise that leaves out a real option: a case that is true, or that nobody has ruled out, where both parts are false. |
| **Slippery slope fallacy** | A chain of IFs whose links are asserted with no reasons. |
| **Between the horns; by a horn** | Answering a dilemma by denying its OR; or by denying one of its IFs. |
| **Definition** | What makes a thing that kind of thing, not just something true of it. |

This lecture's terms only; 5A's tree words are in 5A's glossary.

Reading:
This is your glossary for the lecture, alongside the terms from lecture 5A (the four operators and their tables, antecedent and consequent, truth tree, stack, branch, CLOSED and OPEN, the three-step test, and the four forms with IF) and unit 4 (valid, invalid, counterexample). If you can explain each term and give an example of your own, you are ready for the unit activity. Notice that every form on this list is valid: in this lecture, the mistakes were almost all in the premises.

Note: Reference.

---

## Check yourself

<!-- outcome: 1, 2, 3, 4 check -->

<!-- .slide: class="compact" -->

Q: Grow a tree. Can these two lines both be true? **NOT (IF P THEN Q)** and **NOT (P AND NOT Q)**.

<div class="q-item">

```passage marks=off
"**If** the kites are flying, the wind is up. **If** the wind is up, the ferry leaves late. So **if** the kites are flying, the ferry leaves late."
```

Q: On the island. Test it with a tree and name its form.

</div>

<div class="q-item">

```passage marks=off
"You **either** join a gym **or** you'll never get fit. You **won't** join a gym. So you'll never get fit."
```

Q: Its tree closes. Is it sound? Name the fault, and the case that shows it.

</div>

<div class="q-item">

```passage marks=off
"**If** the gods had loved cruelty, cruelty would have been holy. That is hard to accept, but it is true."
```

Q: A reply to Socrates. Which numbered premise of the Euthyphro argument does it deny?

</div>

Reading:
Answers. One question for each outcome, in order.

(1) No, they cannot both be true. Stack first: NOT (IF P THEN Q) stacks P and NOT Q. Then NOT (P AND NOT Q) branches: NOT P, which closes against P, and NOT NOT Q, which closes against NOT Q. Every path is closed.

(2) This is a valid hypothetical syllogism. Key: K, the kites are flying; W, the wind is up; F, the ferry leaves late. NOT (IF K THEN F) stacks K and NOT F; IF K THEN W branches NOT K (closes) and W; IF W THEN F branches NOT W (closes) and F (closes). Every path is closed.

(3) This is valid, but it is a false dilemma. Key: G, you join a gym; F, you get fit. The form is G OR NOT F; NOT G; so NOT F, a disjunctive syllogism, and the tree closes. But could both options be false? Yes: you don't join a gym, and you get fit anyway, by running, cycling, swimming or walking to work. Plenty of people do, so it is a real option, and the OR premise leaves it out.

(4) It denies premise 4, NOT A. The reply accepts A, that anything the gods loved would be holy, even cruelty. That is taking option two by the horn, the view of al-Ash'ari and Ockham.

Note: Five minutes at the end of class, or leave for the reading. All four written for the course and checked with the tree engine (item 3's form, G OR NOT F, closes: the branch NOT F clashes with NOT NOT F). One question per outcome, in order.

---

## Your activity

<!-- outcome: none -->

In the unit activity you will:

- break down lines with the **three NOT rules**, and solve an island puzzle with a tree;
- grow your own trees for **disjunctive syllogism**, its look-alike, **hypothetical syllogism** and a **dilemma**;
- find the link with no reason in a **slippery slope**, and the missing case in a **false dilemma**;
- finish the **Euthyphro's tree**, and say which premise each reply denies.

Reading:
The unit's graded activity, "NOT, AND, OR, IF", uses both lectures of this unit. From this lecture you need the three NOT rules (each read off its table), the procedure for choosing which line to break down first, the three named forms and the look-alike that fails, the difference between valid and sound, the two tests (for an OR premise: could both be false?; for a chain: why would that follow?), the two ways to answer a dilemma, and the Euthyphro set out in four premises. The rule card is one tap away in the activity, so you do not need to memorize the rules; you do need to know how to use them. As always, read each argument charitably before you judge it: if an OR premise is better read as a narrower claim, as with "with us or with the terrorists", give the argument its best version first.

Note: Thirty seconds. The activity's contents follow the outline's plan for activity 5 (steps 14–22 use this lecture).
