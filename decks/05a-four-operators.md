# 5A · Four operators and a first tree

<!-- outcome: none -->

Unit 5: NOT, AND, OR, IF

Note: 75 minutes. Opening puzzle and the "suppose" move 6 · statements, letters, NOT, AND, OR, each through a puzzle and then its table, Try-it 13 · IF…THEN: the promise, the table, the four cards, the Hatter 12 · other ways to say IF, parentheses, Try-it, the card of four tables 9 · from puzzle to tree, the three rules, closing, Try-it 11 · the three-step test and three worked trees, reading the open path, the blanks tree 13 · four names, Semmelweis, three mistakes, Try-it 8 · close 3. The deck doubles as the textbook chapter, so it is longer than you will show: slides marked "Reference" in their notes can be left for the reading. Students arrive from unit 4 with: valid and invalid; the **counterexample** (every premise true, conclusion false), which shows invalid and never valid; **finding the form** (keep the logical words, put a letter for each piece of content, named one way); the Venn diagram as a check that looks at every case at once; Bessie the cow ("if Bessie is a whale, Bessie is a mammal"), which 4B already used on one "if" argument. The unit's notation (decided by the instructor): operators in capitals (NOT, AND, OR, IF…THEN), letters for whole statements with a key every time, parentheses, T and F in tables, no other symbols. **Truth tables define the operators and are never used to test an argument; trees test.** The organizing idea, said early and repeated: a truth tree is the "suppose… follow… contradiction" move from the island puzzles, written down. Every operator arrives through a puzzle (or, for IF, a promise and the four cards) before its table; every tree rule is read off its table on the slide (how many rows make it true: one way, stack; more than one, branch). Standard names (antecedent, consequent, modus ponens, modus tollens, affirming the consequent, denying the antecedent) are given after the thing is understood. Support fades: a full worked tree (three of them), then a tree with blanks, then the students' own. Practice is set on **Candor Island**, written for the course in an old genre made famous by Raymond Smullyan (none of his puzzles or wording is used; bank and checked answers in `course/outlines/u05-island.md`). The island's names work (who said what); everyday arguments have no speaker and are referred to by subject (the grant argument, the lost-bag argument, the water-bill argument, the law-degree argument). The island's facts are kept consistent across the lecture: Amara, Goro and Hana are Fibbers; Bo, Chidi, Dalia, Emeka and Farah are Candids (recorded in `course/worlds.yaml`). Voices: the island cast (four women, four men, names from several traditions), Lewis Carroll, Peter Wason, Carl Hempel and Ignaz Semmelweis (callback from 1B), Christine Ladd-Franklin (in a Reading). Carroll's "What the Tortoise Said to Achilles" was planned as a reference slide; to keep the deck at 40 it is a paragraph in the Reading of "Four forms, four names" (the outline names it as the slide to cut).

---

## Welcome to Candor Island

<!-- outcome: none -->

IMAGE: An island seen from the sea: a lighthouse on a point, a small harbor with a ferry, a market square and a bakery with a big bun on its sign, flat cartoon style, bright colors | generate (u05 picture sheet): island.png

Everyone on Candor Island is a **Candid** or a **Fibber**.

| | |
|---|---|
| **A Candid** | says only true things. |
| **A Fibber** | says only false things. |

You can't tell them apart by looking. A stranger on the dock says:

> "I am a Fibber."

Q: Is the stranger a Candid or a Fibber? Write down your answer and one reason.

How can you work out what must be true from what people say?

Reading:
Welcome to Candor Island, the place where this unit's practice happens. The island has one rule. Every islander is one of two kinds. A **Candid** says only true things, every time. A **Fibber** says only false things, every time. Fibbers are not villains; it is just how they talk, the way some people always say "fine, thanks". The trouble is that you cannot tell the two kinds apart by looking: same clothes, same smiles, same accent.

A stranger on the ferry dock says to you: "I am a Fibber." Is the stranger a Candid or a Fibber? Write down your answer, and one reason, before reading on. Most people answer quickly, and most people's first answer turns out to be wrong. The slide after next works it out.

Puzzles like this one are old. Logicians have told stories about truth-tellers and liars for a long time, and the American logician and magician Raymond Smullyan made them famous in a series of puzzle books. The island and every puzzle on it are written for this course. But the skill the puzzles train is not just for puzzles. Whenever you read a contract, a rule, a set of instructions or a news story, you are working out what must be true, given what you have been told. This lecture gives you four small words with exact meanings, and a way of writing down your reasoning so that you can check it, step by step.

Note: Three minutes. Let students write before anything is said. Collect a few answers ("Fibber, because he says so"; "Candid, because he's being honest") and keep them for slide 3. The island, its rule and the opening puzzle (bank puzzle 1) are written for the course; "Candor Island", "Candid" and "Fibber" are working names awaiting the instructor's approval (outline, open point 1). The genre credit is to Smullyan [@smullyan-1978], inspiration only: no puzzle or wording of his is used. That Smullyan was a magician as well as a logician: from memory: check (the pool entry gives his dates and "logician and puzzle writer" from Wikipedia). The lecture's question is in everyday words on purpose: no "valid", no "operator" yet.

---

## What you will be able to do

<!-- outcomes -->
<!-- outcome: none -->

1. **Read** the four truth tables: when is a NOT, AND, OR or IF…THEN statement true?
2. **Translate** English into operators: letters, a key, NOT, AND, OR, IF…THEN, parentheses.
3. **Grow** a truth tree with the four basic rules.
4. **Test** an argument with a tree and name the four forms with IF.

```flow dir=right
p1: Puzzles and four tables
p2: English into operators
p3: Tree rules
p4: Testing arguments
p1 -> p2 -> p3 -> p4
```

Reading:
These four outcomes are what the lecture is for. First come four small words, **NOT**, **AND**, **OR** and **IF…THEN**, which logicians call **operators**. Each one arrives through a puzzle, and then a small table gives its exact meaning: when a statement made with it is true and when it is false. Next you learn to put an English sentence into these operators, using letters for the plain statements inside it, including sentences that say "if" without the word "if". Then comes the method of this unit, the **truth tree**. You will see that a tree is nothing more than the way you solve a puzzle on the island, written down, and that each of its rules can be read straight off one of the tables. Last, you use trees to test arguments: to find out whether a counterexample, in unit 4's sense, can exist. Four common forms of argument with IF get their standard names, two valid and two invalid. As always, you see each idea first, then worked examples, and only then a question to try alone. The "Check yourself" slide at the end has one question for each outcome.

Note: Thirty seconds. Point at the road map. There are no part numbers in the headings; the outcome locator at the foot of each slide shows which outcome it serves.

---

## "Suppose…": how the puzzle is solved

<!-- outcome: 3 teach -->

IMAGE: Two islanders who look exactly alike, side by side on a dock, same straw hat, same striped shirt, same smile, flat cartoon style | generate (u05 picture sheet): look-alikes.png

> **The stranger:** "I am a Fibber."

<div class="fragment" data-fragment-index="1">

| Suppose the stranger is… | then the sentence is… | so the stranger is… |
|---|---|---|
| a **Candid** | true | a Fibber. **Contradiction.** |
| a **Fibber** | false | a Candid. **Contradiction.** |

</div>

<p class="fragment" data-fragment-index="2"><strong>The move:</strong> suppose; follow what it forces; look for a contradiction.</p>

<p class="fragment" data-fragment-index="3"><strong>What this shows:</strong> both cases end in a contradiction, so no islander can say "I am a Fibber." The stranger is not from the island.</p>

Reading:
This slide solves the opening puzzle, and in doing so it names the one move this whole unit is built on. The move works because of one useful fact about the island: **an islander is a Candid exactly when what they said is true.** So if you suppose someone is a Candid, you may treat their sentence as true; if you suppose they are a Fibber, you may treat it as false.

Try both (click 1). **Suppose the stranger is a Candid.** Then the sentence "I am a Fibber" is true, so the stranger is a Fibber. But we supposed a Candid. That is a **contradiction**: something and its opposite, both at once. So that supposition cannot be right. **Suppose instead the stranger is a Fibber.** Then the sentence is false, so the stranger is not a Fibber: a Candid. A contradiction again.

Both suppositions fail, and there is no third kind of islander. So nobody on Candor Island can say "I am a Fibber": a Candid would be saying something false, and a Fibber something true. Whoever said it must be a visitor, who can say anything. If you wrote "Fibber, because he says so", notice what went wrong: you believed a Fibber.

The move itself is the important thing (click 2): **suppose** something, **follow** what it forces, and **look for a contradiction**. When a supposition leads to a contradiction, it cannot be true. You will use this move on every puzzle in the lecture, and then, written as a column of numbered lines, it becomes the unit's method for testing arguments. That written-down version is called a **truth tree**.

What this shows: supposing either kind leads to a contradiction, so no islander can say "I am a Fibber"; the stranger must be a visitor. The way to the answer was to suppose, follow, and look for a contradiction.

Note: Three clicks: the two suppositions, the move named, the takeaway. Go back to the answers collected on the first slide. Board: "SUPPOSE. FOLLOW. CONTRADICTION?" Leave it up all lecture: slides 20 onward turn it into trees. Bank puzzle 1 (checked by trying both cases). The answer "a visitor" is ours: the bank says only that no islander can say it. Tagged as teaching outcome 3 because the move is the idea behind every tree.

---

## Statements and letters

<!-- outcome: 2 teach -->

- A **statement** is a sentence that is true or false.
- A **letter** stands for a whole statement. A **key** says which.
- Four **operators** build new statements: **NOT**, **AND**, **OR**, **IF…THEN**.

| Key | |
|---|---|
| **A** | Amara is a Candid. |
| **B** | Bo is a Candid. |

| In English | In operators |
|---|---|
| Amara is a Fibber. | NOT A |
| Amara and Bo are both Candids. | A AND B |

Reading:
Before the next puzzle, this slide sets up the notation the rest of the unit uses. It is the same idea as finding the form in unit 4, with one change. In lecture 4B you kept the **logical words** of an argument (all, no, not, is, so) and put a letter in place of each piece of **content**, such as "whales" or "mammals". In this unit the logical words are ones that join whole statements, so a letter now stands for a **whole statement**.

A **statement** is a sentence that is either true or false: "Amara is a Candid", "the ferry is late", "it is market day". Questions ("Is the ferry late?") and commands ("Catch the ferry!") are not statements. A **letter** stands for a statement, and a **key** says which one, every time, so that nobody has to guess. Any capital letter will do. On the island we choose one that reminds us of the person: A for "Amara is a Candid", B for "Bo is a Candid". For general rules we use P and Q, which stand for any statements at all. As in 4B, the same statement always gets the same letter.

An **operator** is a word that builds a new statement out of one or two others. There are four in this unit: **NOT**, **AND**, **OR** and **IF…THEN**. They are written in capitals so that you can see them at a glance. Look at the second table. "Amara is a Fibber" needs no new letter. On the island every person is exactly one kind, so being a Fibber is just not being a Candid: NOT A. "Amara and Bo are both Candids" is A AND B. Each operator has an exact meaning, given by a small table. The next four slides give them, one at a time, starting with NOT.

Note: A rule slide: three bullets, then the key and two translations. Say aloud: "a letter is a whole sentence now, not a group." "Fibber is NOT Candid" is the island convention used in every puzzle: the bank's key writes Fibber as NOT A. If a student asks about other letters: any capital is allowed; P, Q, R, S for general rules, initials on the island.

---

## NOT

<!-- outcome: 1 teach -->

**NOT** flips a statement. **NOT A** is true when A is false, and false when A is true.

```truthtable
A: Amara is a Candid
columns: NOT A @1
```

On the island, NOT (*is a Candid*) means *is a Fibber*.

Reading:
The first operator is the simplest, and this slide gives its rule and its table. **NOT** flips a statement from true to false or from false to true. If A is "Amara is a Candid", then NOT A says the opposite, "Amara is not a Candid", which on the island means "Amara is a Fibber". Logicians call NOT A the **negation** of A.

This is your first **truth table**, the tool that defines each operator. Read it row by row. Each row is one way things could be. There are only two ways for A: it is true (**T**) or it is false (**F**). The column under NOT A says what NOT A is in each row (click 1). In the first row A is T, so NOT A is F. In the second row A is F, so NOT A is T. That is all NOT does.

You have already used NOT. The stranger's sentence "I am a Fibber" was NOT S, where S stands for "the stranger is a Candid". Supposing S is true made NOT S false, and supposing S is false made NOT S true: both rows of this table, and both led to a contradiction.

Note: The table is the whole slide. The column appears on click 1: ask "if A is true, what is NOT A?" first. The term "negation" is in the Reading and the key terms only. Point out that F is drawn bold in a ring, so T and F differ by more than color.

---

## AND: a puzzle

<!-- outcome: 1 model -->

> **Amara:** "Bo and I are both Fibbers."

Same move: suppose, follow, look for a contradiction. New: a sentence with two parts.

<div class="fragment" data-fragment-index="1">

| Suppose Amara is… | then her sentence is… | so… |
|---|---|---|
| a **Candid** | true: both are Fibbers | Amara is a Fibber. **Contradiction.** |
| a **Fibber** | false: not both are Fibbers | she is one, so **Bo is not**: a Candid. |

</div>

<p class="fragment" data-fragment-index="2"><strong>What this shows:</strong> Amara is a Fibber and Bo is a Candid. Her AND sentence was false because one part was false.</p>

Reading:
This slide uses the "suppose" move on a sentence with two parts joined by AND, and the answer shows what AND means. The move is the same as on the stranger's puzzle; what is new is that Amara's sentence makes two claims at once: Amara is a Fibber, and Bo is a Fibber.

**Suppose Amara is a Candid** (click 1, first row). Then what she said is true: both she and Bo are Fibbers. So she is a Fibber, which contradicts the supposition. So Amara is not a Candid.

**So Amara is a Fibber** (second row). Then what she said is false: it is not the case that both are Fibbers. Now think about when "both are Fibbers" is false. It is false if Amara is not a Fibber, or if Bo is not a Fibber, or both. We already know Amara *is* a Fibber. So the part that fails must be the other one: Bo is not a Fibber. Bo is a Candid.

Notice why that worked. An AND sentence is true only when both of its parts are true. If even one part is false, the whole sentence is false. Amara's sentence had one true part (she is a Fibber) and one false part (Bo is a Fibber), so it was false, which is just what a Fibber says. The next slide puts this in a table.

What this shows: Amara is a Fibber and Bo is a Candid. Her AND sentence was false because one of its two parts was false, and one false part is enough to make an AND false.

Note: Two clicks: the two suppositions, then the takeaway. Bank puzzle 2 (checked by trying all four cases: only "Amara a Fibber, Bo a Candid" fits). Ask students to try it before click 1; give a minute. This puzzle returns on "From puzzle to tree" as the first tree. Amara and Bo stay this way for the rest of the lecture (see `course/worlds.yaml`).

---

## AND: the table

<!-- outcome: 1 teach -->

**P AND Q** is true in **one** row: when both parts are true.

```truthtable
P: Amara is a Fibber
Q: Bo is a Fibber
columns: P AND Q @1
mark: P AND Q: 1
```

"But", "although" and "and yet" are all AND.

Reading:
This slide gives the table for AND, the second operator, and it is the puzzle you just solved, laid out. With two statements there are four ways things could be, so a table with two letters has four rows, always in the same order: both true; P true and Q false; P false and Q true; both false.

The column for **P AND Q** (click 1) is T in one row only, the first, where both parts are true. In the other three rows at least one part is false, and that is enough to make the AND false. So: **an AND is true in exactly one row.** Logicians call an AND statement a **conjunction**.

Find Amara's puzzle in the table. P is "Amara is a Fibber" and Q is "Bo is a Fibber". The answer was that Amara is a Fibber and Bo is not: P is T and Q is F. That is row 2, where P AND Q is F. A false sentence, from a Fibber, as it should be.

One more thing about AND in English: it hides behind other words. "Bo is a Candid, but Amara is a Fibber" makes two claims, and it is true only if both are true, so it is an AND. "But", "although", "and yet" and "while" add a note of surprise or contrast, but logically they all do the work of AND.

Note: The column appears on click 1; the marked row is the one true row. Say the slogan aloud: "AND is true in one row." Ask "which row is Amara's answer?" (row 2). The "but" point is a common one in logic books; students may object that "but" means more: agree, and say the extra is about tone, not about when the sentence is true.

---

## OR: a puzzle

<!-- outcome: 1 model -->

> **Chidi:** "I am a Fibber OR Dalia is a Candid."

Same move. New: an OR sentence is false in only one way, when both parts are false.

<div class="fragment" data-fragment-index="1">

| Suppose Chidi is… | then his sentence is… | so… |
|---|---|---|
| a **Fibber** | false: both parts false | "I am a Fibber" is false: a Candid. **Contradiction.** |
| a **Candid** | true: a part is true | "I am a Fibber" is false, so **Dalia is a Candid**. |

</div>

<p class="fragment" data-fragment-index="2"><strong>What this shows:</strong> Chidi and Dalia are both Candids.</p>

Reading:
This slide solves a puzzle with OR, by the same move, and the new thing it shows is that an OR sentence can be false in only one way. "I am a Fibber OR Dalia is a Candid" claims that at least one of its two parts is true. So it is false only when both parts are false.

**Suppose Chidi is a Fibber** (click 1, first row). Then his sentence is false, so both parts are false. The first part, "I am a Fibber", is false: Chidi is not a Fibber. That contradicts the supposition. So Chidi is not a Fibber.

**So Chidi is a Candid** (second row). Then his sentence is true: at least one part is true. The first part, "I am a Fibber", is false, since he is a Candid. So the second part must be the true one: Dalia is a Candid.

Compare the AND puzzle. There, one false part was enough to make the sentence false. Here, one true part is enough to make the sentence true, and it takes two false parts to make it false. AND and OR are mirror images of each other, and the tables on the next slide show it.

What this shows: Chidi and Dalia are both Candids. Supposing Chidi a Fibber made both parts of his OR false, which contradicted itself; as a Candid, his OR had to have a true part, and only Dalia's could be.

Note: Two clicks: the two suppositions, then the takeaway. Bank puzzle 3 (checked by trying all four cases: only "both Candids" fits). The tree for this puzzle needs a 5B rule (NOT in front of an OR), so 5A solves it in words only.

---

## OR: the table

<!-- outcome: 1 teach -->

**P OR Q** is false in **one** row: when both parts are false.

```truthtable
P: Chidi is a Fibber
Q: Dalia is a Candid
columns: P OR Q @1
mark: P OR Q: 4
```

OR allows both. "Soup or salad, not both" is (P OR Q) AND NOT (P AND Q).

Reading:
This slide gives the table for OR, the third operator. The column for **P OR Q** (click 1) is F in one row only, the last, where both parts are false. In every other row at least one part is true, and that is enough. So: **an OR is false in exactly one row.** Logicians call an OR statement a **disjunction**. Compare AND, which was *true* in exactly one row.

Chidi's puzzle is in the table too. P is "Chidi is a Fibber" and Q is "Dalia is a Candid". The answer was that Chidi is not a Fibber and Dalia is a Candid: P is F, Q is T. That is row 3, where P OR Q is T: a true sentence, from a Candid.

Look at row 1. When both parts are true, P OR Q is still true. In this course, **OR allows both**. "You can pay by card or by cash" is not made false by a shop that takes both. Logicians call this the **inclusive** OR. Sometimes English means "one or the other, but not both", as when a lunch deal offers soup or salad. You do not need a new operator for that: it is P OR Q, AND NOT (P AND Q), "at least one, and not both". When you meet an OR in an argument, ask which the speaker means; when the course writes OR, it means the inclusive one.

Note: The column appears on click 1; the marked row is the one false row. Slogan: "OR is false in one row." The exclusive "or" gets this one sentence only, as the outline asks; it is not drilled. The parentheses in "NOT (P AND Q)" are explained on the parentheses slide; here it is enough to read it as "not both".

---

## Try it: three island puzzles

<!-- outcome: 1 practice -->

Do: Suppose each kind in turn, and follow what it forces. What can you tell about each islander? "Can't tell" is allowed.

Q: **Farah:** "Goro is a Fibber."

Q: **Hana:** "I am a Fibber AND Goro is a Candid."

Q: **Emeka:** "I am a Fibber OR Goro is a Fibber."

Reading:
This practice uses the "suppose" move and the three operators so far: NOT, AND and OR. Each puzzle stands on its own, as on the last few slides. Do all three before reading on.

(1) **They are different kinds, and you can't tell which is which.** Suppose Farah is a Candid: then Goro is a Fibber. Suppose Farah is a Fibber: then her sentence is false, so Goro is not a Fibber, and he is a Candid. Neither supposition leads to a contradiction, so both are still possible. A puzzle can leave something open, and that is worth noticing: later, an **open** path in a tree will mean exactly this.

(2) **Both are Fibbers.** Suppose Hana is a Candid: then her AND is true, so both parts are true, and the first part says she is a Fibber. Contradiction. So Hana is a Fibber, and her sentence is false. An AND is false when at least one part is false. The first part, "I am a Fibber", is true. So the second part must be false: Goro is not a Candid. He is a Fibber.

(3) **Emeka is a Candid and Goro is a Fibber.** Suppose Emeka is a Fibber: then his OR is false, so both parts are false, including "I am a Fibber". Contradiction. So Emeka is a Candid, and his OR is true. Its first part is false, so its second part must be true: Goro is a Fibber. This is Chidi's puzzle again, with new names.

A bonus, if you like. Puzzles 2 and 3 both found that Goro is a Fibber. Put that into puzzle 1: Farah said "Goro is a Fibber", which is true, so Farah is a Candid.

Note: Five minutes. Puzzle 1 is bank puzzle 6 with the names changed (Farah and Goro for Hana and Goro); puzzles 2 and 3 are new, written for this slide and checked by trying all four cases of each (2: only "both Fibbers" fits; 3: only "Emeka a Candid, Goro a Fibber" fits), and the three together leave one case: Farah and Emeka Candids, Goro and Hana Fibbers, consistent with the rest of the lecture. Watch puzzle 2: students often stop at "Hana is a Fibber" and forget to use the false AND.

---

## IF…THEN: a promise

<!-- outcome: 1 teach -->

IMAGE: Two hands shaking over a stack of cardboard moving boxes, with a pizza box on top, flat cartoon style | generate (u05 picture sheet): promise.png

> "IF you help me move on Saturday, THEN I'll buy you pizza."

| Case | You help? | Pizza? |
|---|---|---|
| **1** | yes | yes |
| **2** | yes | no |
| **3** | no | yes |
| **4** | no | no |

Q: In which of the four cases is the promise broken?

<p class="fragment" data-fragment-index="1"><strong>What this shows:</strong> the promise is broken only in case 2, when the IF-part happens and the THEN-part does not.</p>

Reading:
The fourth operator, IF…THEN, is the one people find hardest, so this slide comes at it through something everyone already understands: a promise. A friend says: "IF you help me move on Saturday, THEN I'll buy you pizza." There are four cases, the same four as in every two-letter table. Decide, for each case, whether your friend broke the promise.

**Case 1:** you help, and you get pizza. The promise is kept. **Case 2:** you help, and there is no pizza. The promise is broken: you did your part and your friend did not. **Case 3:** you do not help, and your friend buys you pizza anyway. Has the promise been broken? No: your friend promised pizza *if* you helped, and said nothing about what would happen if you did not. Buying it anyway is generous, not dishonest. **Case 4:** you do not help, and there is no pizza. Not broken either; nobody expected pizza.

So the promise is broken in exactly one case: when the IF-part happens and the THEN-part does not. In every other case your friend has kept their word, or at least has not broken it. That single case is the key to everything this lecture does with IF.

What this shows: an IF…THEN promise is broken in only one case, when the IF-part comes true and the THEN-part does not. Whenever the IF-part does not happen, the promise cannot be broken.

Note: Ask the question and take a quick show of hands for each case before the click, which reveals the answer as the takeaway. Case 3 is where students hesitate: ask "would you call your friend a liar?" Written for the course; the outline asks for a promise rather than an island puzzle here because the rows where the antecedent is false are the hard part, and a promise makes them natural. Moving and pizza vary the course's everyday props (not exams).

---

## IF…THEN: the table

<!-- outcome: 1 teach -->

**IF P THEN Q** is false in **one** row: P true and Q false.

```truthtable
P: you help me move
Q: I buy you pizza
columns: IF P THEN Q @1
mark: IF P THEN Q: 2
```

P is the **antecedent** (the IF-part). Q is the **consequent** (the THEN-part).

Reading:
This slide turns the promise into the table for IF…THEN, and gives the two parts of an IF their standard names. Write P for "you help me move" and Q for "I buy you pizza". The promise is IF P THEN Q. Its column (click 1) is F in exactly the row where the promise was broken: row 2, P true and Q false. In the other three rows it is T. So: **an IF…THEN is false in exactly one row: the IF-part true and the THEN-part false.** A statement of this kind is called a **conditional**.

Now the names. The part after IF, here "you help me move", is the **antecedent**, which means "the one that goes before". The part after THEN, here "I buy you pizza", is the **consequent**, "the one that follows". You will meet these two words for the rest of the unit, so it is worth saying them aloud once: an-te-SEE-dent, CON-se-quent.

An honest word about rows 3 and 4. Many people find it odd that "IF you help THEN pizza" counts as *true* when you did not help. The table says so because the conditional is false only when it is broken, and with the antecedent false it cannot be broken. Logicians have argued for a long time about whether every everyday "if" works this way; some do not, quite. But this is the meaning that makes the tests in this unit work, and it is the one the course uses.

Three tables now share a pattern worth remembering: AND is true in one row; OR is false in one row; IF…THEN is false in one row.

Note: The column appears on click 1; the marked row is the one false row. The names are given here, after the promise has made the idea clear, as the instructor asked. The "honest sentence" on rows 3 and 4 is the only treatment of the paradoxes of material implication (the outline leaves them out on purpose); do not go further unless asked.

---

## Four cards

<!-- outcome: 1 practice -->

IMAGE: Four blank cards lying in a row on a wooden table, a hand about to turn one over, flat cartoon style | generate (u05 picture sheet): four-cards.png

Each card has a letter on one side and a number on the other. The rule:

> IF a card has a vowel on one side, THEN it has an even number on the other side.

| **A** | **K** | **4** | **7** |
|:---:|:---:|:---:|:---:|

Q: Which cards must you turn over to find out whether the rule is broken? Turn only the ones you need. Write down your answer before going on.

Reading:
This slide is a test of the IF table you have just learned, in the form of a famous puzzle. A version of it was published in 1966 by the English psychologist Peter Wason [@wason-1966], and it has become one of the best-known experiments on reasoning. Four cards lie on a table. Each has a letter on one side and a number on the other. You can see one side of each: A, K, 4 and 7. Here is a rule about the cards: IF a card has a vowel on one side, THEN it has an even number on the other side.

Your job is to find out whether the rule is broken, by turning over as few cards as you can. Which cards must you turn? Think about it, and write your answer down before going to the next slide. Do commit: the point of the next slide is to compare your answer with the table.

Here is a warning, so that you are not discouraged. In Wason's studies most people chose wrongly, and that includes plenty of people who are good at math. The usual answer is not the right one. A hint, if you want one: which row of the IF table is the only one that breaks a rule?

Note: Two minutes. Have every student write an answer; a show of hands for each card is quick. The task is Wason's, from 1966 [@wason-1966; @wason-1968]; the vowel-and-even-number wording with the cards A, K, 4, 7 is the usual textbook version: from memory: check (Wikipedia's article, the source seen for the pool, gives an example with 3, 8, blue and red, and says the original used letters and numbers). "Most people chose wrongly": Wikipedia says fewer than 10 percent found the right answer in Wason's study (pool `u05-wason-four-cards`, checked at summary level); a precise figure is not put on the slide until the primary source is checked. Wason (1924–2003), English psychologist: from memory: check.

---

## Four cards, answered

<!-- outcome: 1 model -->

The rule is broken only by row 2: a **vowel** with an **odd** number.

| Card | Could it be row 2? | Turn it? |
|---|---|---|
| **A** | yes, if an odd number is on the back | **yes** |
| **K** | no: not a vowel | no |
| **4** | no: an even number | no |
| **7** | yes, if a vowel is on the back | **yes** |

<div class="fragment" data-fragment-index="1">

At a bar: **IF someone drinks beer, THEN they are 21 or older.** Cards: *beer · soda · 25 · 16*. Easy: check the beer and the 16.

</div>

<p class="fragment" data-fragment-index="2"><strong>What this shows:</strong> to test an IF, look for its one false row, antecedent true and consequent false. Turn the A and the 7.</p>

Reading:
This slide answers the four-card puzzle with the IF table, and then shows the same puzzle in a setting where it suddenly feels easy. The rule is IF P THEN Q, with P "the card has a vowel" and Q "the card has an even number". The table says the rule is broken by one kind of card only: row 2, P true and Q false, a vowel with an odd number. So the question is: which cards could be a vowel-with-odd card?

**A** could be: it is a vowel, and if its back is odd, the rule is broken. Turn it. **K** could not be: it is not a vowel, and the rule says nothing about consonants (rows 3 and 4: the antecedent is false, so the rule cannot be broken). **4** could not be: it is even, and the rule never said that only vowels have even numbers. Whatever is on its back, the rule survives. **7** could be: it is odd, and if its back is a vowel, the rule is broken. Turn it. **Answer: the A and the 7.**

The most common answer is the A and the 4. Turning the 4 is a natural mistake: it looks for a card that *agrees* with the rule instead of one that could *break* it, and it treats "IF vowel THEN even" as if it also said "IF even THEN vowel". Remember that, because it comes back on the next slide and again later in the lecture.

Now the same logic in a bar (click 1). You are checking IDs, and the rule is: IF someone is drinking beer, THEN they are 21 or older. Four people: one drinking beer, one drinking soda, one aged 25, one aged 16. Whom do you check? Almost everyone sees it at once: the beer drinker (are they old enough?) and the 16-year-old (what are they drinking?). Nobody bothers about the soda drinker or the 25-year-old. That is exactly A and 7. Psychologists who tried versions like this found that people do much better when the rule is about something familiar. You already know how IF works; the table lets you use that knowledge on rules that are not familiar.

What this shows: to test an IF…THEN rule, look only for its one false row: the antecedent true and the consequent false. Here that means turning the A and the 7, the cards that could hide a vowel with an odd number.

Note: The table is there from the start; the bar version is click 1, the takeaway click 2. Compare with the answers students wrote. The bar version is described in our own words, set in the United States (age 21), with no authors and no success rate on the slide, as the pool requires: the drinking-age version is usually credited to Griggs and Cox (1982) and later discussed by Cosmides and Tooby, but the pool has this only at memory level (`u05-griggs-cox-drinking-age`): from memory: check before naming anyone. "People do much better with a familiar rule" is at summary level (Wikipedia: most people have no difficulty with the drinking-age version).

---

## IF does not run backwards

<!-- outcome: 1 model -->

<!-- .slide: class="compact" -->

<img class="sticker" src="deck-images/u04/tea-table.png" alt="A long table laid for tea under a tree, with teacups, teapots and a top hat on one chair">

> 'I do,' Alice hastily replied; 'at least … I mean what I say—that's the same thing, you know.' 'Not the same thing a bit!' said the Hatter. 'You might just as well say that "I see what I eat" is the same thing as "I eat what I see"!'

<p class="credit">[@carroll-1865, ch. 7]</p>

**In plain words:** "IF I eat it THEN I see it" is true; "IF I see it THEN I eat it" is false.

```truthtable
P: I eat it
Q: I see it
columns: IF P THEN Q @1 | IF Q THEN P @2
```

<p class="fragment" data-fragment-index="3"><strong>What this shows:</strong> swapping the antecedent and the consequent makes a new statement, false in a different row.</p>

Reading:
The four cards showed the most common mistake with IF: treating "IF P THEN Q" as if it also said "IF Q THEN P". This slide shows the same point being made by Lewis Carroll in *Alice's Adventures in Wonderland*, in a scene you met in lecture 4B, and then shows it in the tables. At the Mad Hatter's tea party, the March Hare tells Alice that she should say what she means. Alice answers that she does: at least, she means what she says, and "that's the same thing". The Hatter disagrees. ("Hastily" means quickly, without stopping to think.)

In plain words, the Hatter's reply is this. "I see what I eat" says: IF I eat something, THEN I see it. That is true of anyone eating with their eyes open. "I eat what I see" says: IF I see something, THEN I eat it. That is false of everyone, unless they eat chairs and clouds. Same two parts, swapped round, and one is true while the other is false. So they are not the same thing, and neither are Alice's two sayings.

The table shows why (clicks 1 and 2). Let P be "I eat it" and Q be "I see it". IF P THEN Q is false in row 2: I eat it and do not see it. IF Q THEN P is false in row 3: I see it and do not eat it. The two statements are false in *different* rows, so they say different things. Something can fit one and break the other: the teapot on the table is in row 3, seen and not eaten, and it breaks only the second. Swapping the two parts of an IF gives its **converse**, and a statement and its converse can differ.

What this shows: swapping the antecedent and the consequent of an IF…THEN makes a new statement, false in a different row; "IF P THEN Q" does not give "IF Q THEN P". Alice's "that's the same thing" was wrong.

Note: Quotation as given in pool `u05-alice-tea-party` (checked: page, against Wikiquote's text of ch. 7 and Project Gutenberg ebook 11; "at least — at least" shortened as in the pool). The "In plain words" line is ours. A callback from 4B ("Alice at the tea party"), registered with `also: ['05a']`; the sticker is 4B's. Keep it short if 4B is fresh: the new thing is the two tables. "Converse" is in the Reading only.

---

## Other ways to say IF

<!-- outcome: 2 teach -->
<!-- outcome: 2 model -->

<!-- .slide: class="compact" -->

<img class="sticker" src="deck-images/u04/ferry.png" alt="A small ferry boat on the water">

Find the condition, then write IF…THEN.

| You hear | In operators |
|---|---|
| "The lamp goes on **if** it gets dark." | IF it gets dark THEN the lamp goes on |
| "The ferry sails **only if** the sea is calm." | IF the ferry sails THEN the sea is calm |
| "The market is shut **unless** it is Saturday." | IF it is NOT Saturday THEN the market is shut |

| In IF P THEN Q | |
|---|---|
| P is **sufficient** for Q | P is enough: whenever P, Q. |
| Q is **necessary** for P | Q is required: no Q, no P. |

Reading:
English says IF…THEN in many ways, and this slide gives the three that cause the most trouble, plus the two words people use for the two parts of a conditional. The rule for all of them: find the condition, then write the sentence as IF…THEN before doing anything else with it.

**"Q if P."** "The lamp goes on if it gets dark" puts the THEN-part first. The antecedent is whatever comes straight after "if", wherever it sits in the sentence: IF it gets dark THEN the lamp goes on.

**"P only if Q."** This is the one that fools nearly everybody. "The ferry sails only if the sea is calm" does not say that a calm sea makes the ferry sail; there might be no passengers. It says the ferry never sails without a calm sea. So: IF the ferry sails THEN the sea is calm. **The part after "only if" is the consequent.** Check it by asking what the sentence rules out: the ferry sailing on a rough sea, which is row 2 of IF (ferry sails) THEN (sea calm).

**"P unless Q."** "Unless" means "if not". "The market is shut unless it is Saturday" says: IF it is not Saturday THEN the market is shut. The NOT goes on the part after "unless", and that part, with its NOT, is the antecedent. 

The second table gives two words you will hear in law, science and everyday rules. In IF P THEN Q, the antecedent is **sufficient** for the consequent: having P is enough to guarantee Q. The consequent is **necessary** for the antecedent: you cannot have P without Q. A calm sea is necessary for the ferry to sail, but not sufficient. "Only if" is how English marks a necessary condition, and "if" is how it marks a sufficient one.

Note: Read each row aloud and ask "what comes straight after 'if'?" or "what does it rule out?" before pointing at the answer. Board: "ONLY IF: WHAT FOLLOWS IS THE CONSEQUENT." "Unless" can also be read as "P OR Q" (the market is shut, or it is Saturday); the two have the same table, which strong students may notice. Necessary and sufficient get this one table, as the outline allows. All three sentences written for the course; the ferry sticker is unit 4's.

---

## Parentheses

<!-- outcome: 2 teach -->
<!-- outcome: 2 model -->

<!-- .slide: class="compact" -->

**NOT** applies only to what comes straight after it. **Parentheses** group: work out what is inside them first.

| In English | In operators |
|---|---|
| "Not both of them are Candids." | NOT (A AND B) |
| "Amara is a Fibber and Bo is a Candid." | NOT A AND B |
| "**Neither** Amara **nor** Bo is a Candid." | NOT (A OR B) |

```truthtable
A: Amara is a Candid
B: Bo is a Candid
columns: NOT (A AND B) @1 | NOT A AND B @2 | NOT (A OR B) @3
```

Reading:
When a statement uses more than one operator, you need to know which operator applies to what, and this slide gives the two rules that settle it. **First: NOT applies only to what comes straight after it.** In NOT A AND B, the NOT goes with A alone. **Second: parentheses group.** To put a NOT (or anything else) in front of a bigger piece, put that piece in parentheses, and work out what is inside them first. The letters are the island ones: A for "Amara is a Candid", B for "Bo is a Candid".

**NOT (A AND B)** puts the NOT in front of the whole AND: first work out A AND B, then flip it. In English: "not both of them are Candids". Its column (click 1) is the AND column flipped: false only in row 1, when both are Candids. **NOT A AND B**, with no parentheses, puts the NOT on A alone: Amara is a Fibber, and Bo is a Candid. Its column (click 2) is true in one row only, row 3. The same letters and the same operators, grouped differently, give a different statement, false in different rows. So whenever a NOT is meant for more than one letter, the parentheses must be written in.

**"Neither… nor"** deserves its own row, because it is so common. "Neither Amara nor Bo is a Candid" says that it is not the case that at least one of them is: NOT (A OR B). Its column (click 3) is true in row 4 only, when both are Fibbers. Does that sound familiar? It is exactly what Amara said in the AND puzzle: "Bo and I are both Fibbers." Two English sentences, one meaning, and the tables prove it: NOT A AND NOT B is true in row 4 only as well.

Two habits for putting English into operators: give each plain statement a letter, with a key; then put a NOT, AND, OR or IF…THEN wherever the English has one, and parentheses around any piece that a NOT, or another operator, applies to as a whole. When an AND and an OR meet, always use parentheses to show which goes first.

Note: Three clicks, one column each. Point at the differences column by column. The convention that NOT goes with the one letter after it is the one the deck's tables and trees print (they write NOT A AND NOT B, not (NOT A) AND (NOT B)), so the slides follow it everywhere; parentheses are written wherever a NOT covers more than one letter, and wherever AND and OR are mixed. "Not both" and "neither… nor" are the two English phrases that most need parentheses; both are tested in the activity. De Morgan's laws are not named (the outline leaves them out): if a student notices that NOT (A OR B) matches NOT A AND NOT B, praise it and move on.

---

## Try it: put it into operators

<!-- outcome: 2 practice -->

Do: Write a key, a letter for each plain statement. Then write the sentence with NOT, AND, OR, IF…THEN and parentheses.

Q: "The soup is ready only if the onions are soft."

Q: *Candor Island.* "Neither the bakery nor the café is open today."

Q: "The bus doesn't stop here unless someone rings the bell."

Q: *Candor Island.* **Bo:** "Amara is a Fibber, but Chidi is a Candid."

Reading:
This practice uses the last three slides: the four operators, the other ways to say IF, and parentheses. For each sentence, write a key first, then the sentence in operators. Do all four before reading on. Other letters are fine, as long as your key says what they stand for.

(1) Key: R, the soup is ready; S, the onions are soft. **IF R THEN S.** The part after "only if" is the consequent. Soft onions are necessary for the soup to be ready, not sufficient: the soup might still need salt.

(2) Key: B, the bakery is open today; C, the café is open today. **NOT (B OR C).** "Neither… nor" is NOT in front of an OR. (NOT B AND NOT C says the same thing and is also right.)

(3) Key: S, the bus stops here; R, someone rings the bell. **IF NOT R THEN NOT S.** "Unless" means "if not", and the NOT goes on what follows "unless". The sentence's own NOT ("doesn't stop") goes on S. (IF S THEN R is false in exactly the same row, and is also right: if the bus stops, someone rang.)

(4) Key: A, Amara is a Candid; C, Chidi is a Candid. **NOT A AND C.** "But" is AND, and "Amara is a Fibber" is NOT A. Notice that this is true: the AND puzzle showed Amara is a Fibber and the OR puzzle showed Chidi is a Candid. That fits, because Bo is a Candid.

Note: Five minutes. All four written for the course. Item 3 is the hard one; accept either answer given. Item 4 is consistent with the island facts established on the AND and OR slides (checked by trying all cases of the three islanders' sentences together).

---

## The four tables on one card

<!-- outcome: 1 teach -->

```truthtable
columns: NOT P | P AND Q | P OR Q | IF P THEN Q
mark: P AND Q: 1
mark: P OR Q: 4
mark: IF P THEN Q: 2
```

**AND** is true in one row. **OR** is false in one row. **IF…THEN** is false in one row.

Reading:
This slide gathers the four tables into one card, the reference you will use for the rest of the unit; keep it in front of you. Each column is one operator, and the marked cell in each of the last three is the row that makes it special. **NOT P** flips P. **P AND Q** is true in one row only: both true. **P OR Q** is false in one row only: both false. **IF P THEN Q** is false in one row only: P true and Q false. If you remember those three sentences, you can rebuild the whole card in a few seconds.

How to use the card. To find whether a statement is true in some situation, find the row where each letter has its value, and read across. To put an English sentence into operators, ask which of the four it is, and then check your answer against the card: does your version come out false exactly when the English sentence would? To grow a truth tree, which starts in a moment, you will read the card in a new way: not "what is true in this row?" but "in which rows is this statement true?". One row means one way; more than one row means more than one way. The next slide shows why that matters.

Note: The whole card at once. Reference: students should copy it or keep the slide open. Ask two quick questions from it: "Bo is a Candid and Amara is a Fibber; is 'IF Bo is a Candid THEN Amara is a Candid' true?" (no: row 2) and "Is 'Amara is a Candid OR Bo is a Candid' true?" (yes: row 3).

---

## From puzzle to tree

<!-- outcome: 3 teach -->
<!-- outcome: 3 model -->

> **Amara:** "Bo and I are both Fibbers."

**A**: Amara is a Candid. **B**: Bo is a Candid. Her sentence: **NOT A AND NOT B**.

```tree
A: Amara is a Candid | Amara is a Fibber
B: Bo is a Candid | Bo is a Fibber
lines: A "Suppose Amara is a Candid" | NOT A AND NOT B "Then what she said is true"
start: click
```

<p class="fragment" data-fragment-index="4"><strong>What this shows:</strong> supposing Amara is a Candid closes the path, so she is a Fibber. A tree is the "suppose" move, written down.</p>

Reading:
This slide is the bridge to the unit's method. It takes Amara's puzzle, which you solved in words, and writes the "suppose" move as a column of numbered lines. That column is a **truth tree**. The key: A stands for "Amara is a Candid" and B for "Bo is a Candid". Her sentence, "Bo and I are both Fibbers", is NOT A AND NOT B.

**Write the supposition and what follows from it** (click 1). Line 1 is the supposition: A, Amara is a Candid. If she is a Candid, what she said is true, so line 2 is her sentence: NOT A AND NOT B.

**Break down what you can** (click 2). Line 2 is an AND. An AND is true only when both parts are true, so if line 2 is true, both NOT A and NOT B are true. Write them underneath, as lines 3 and 4, and put a check mark beside line 2 to show it has been used. The small "from 2" says where they came from.

**Look for a contradiction** (click 3). Line 1 says A; line 3 says NOT A. A statement and its NOT cannot both be true. So this path is impossible, and it is marked **CLOSED**. The supposition that Amara is a Candid has led to a contradiction, just as it did in words. So she is a Fibber.

That is all a truth tree is: **suppose, follow, look for a contradiction, written down so that you can check every step.** The second half of the puzzle, Amara being a Fibber and so Bo being a Candid, needs a rule for a NOT in front of an AND, which comes in lecture 5B. The next three slides give the rules this lecture needs, each read off its table.

What this shows: the supposition that Amara is a Candid leads, line by line, to a statement and its NOT on the same path, so the path closes and Amara is a Fibber. The tree did nothing that the words did not; it wrote the "suppose" move down.

Note: Clicks: the two starting lines, the AND broken down (check mark, "from 2"), CLOSED with the clashing lines outlined and the verdict, then the takeaway. Point back at the board: "SUPPOSE. FOLLOW. CONTRADICTION?" The tree is the one in `course/outlines/u05-island.md` ("From puzzle to tree"); it needs only the AND rule. The verdict line the block prints for a bare list of lines is "these lines cannot all be true": read it aloud as "Amara cannot be a Candid".

---

## Tree rule: AND stacks

<!-- outcome: 3 teach -->

**P AND Q is true in one row**, so it is true one way: both parts. Write them one under the other: a **stack**.

<div class="map-pair">
<div>

```truthtable
columns: P AND Q
mark: P AND Q: 1
```

</div>
<div>

```tree
lines: P AND Q
stop: 1
```

</div>
</div>

Reading:
The bridge slide used one rule without naming it. This slide names it, and shows where it comes from: the AND table. Every tree rule in this unit is read off a table in the same way, so there is nothing to memorize that you cannot rebuild from the card.

Ask of the table: **in which rows is P AND Q true?** Only one, row 1, where P is true and Q is true. So if a line on a path says P AND Q, there is exactly one way for it to be true: P is true and Q is true. Write both underneath it on the same path, one under the other, and check off the AND line (click 1). That is called a **stack**, because the new lines are stacked on one path.

The rule in one sentence: **AND stacks: write both parts, one under the other.** You used it on the bridge slide, where NOT A AND NOT B became NOT A and NOT B.

Note: The rule sentence is on the slide before the example; the tree grows on click 1. Ask "how many rows make P AND Q true?" before the click. The tree has no verdict: it is a rule slide (`stop: 1`).

---

## Tree rule: OR branches

<!-- outcome: 3 teach -->

**P OR Q is true in three rows**: P is true, or Q is. More than one way, so the path splits: a **branch**.

<div class="map-pair">
<div>

```truthtable
columns: P OR Q
mark: P OR Q: 1, 2, 3
```

</div>
<div>

```tree
lines: P OR Q
stop: 1
```

</div>
</div>

Reading:
Same question of a new table: in which rows is **P OR Q** true? This time the answer is three rows: 1, 2 and 3. In every one of them, P is true or Q is true (or both). So if a line says P OR Q, there is more than one way for it to be true, and the tree cannot pick one. Instead the path **splits** (click 1): P goes on one side, Q on the other. That is called a **branch**. Each side is a possibility to be followed on its own.

Why not write P and Q on both sides, to cover row 1? You do not need to: the side with P covers every way of having P true, whatever Q is, and the side with Q covers every way of having Q true. Between them they cover all three rows.

The rule in one sentence: **OR branches: P on one side, Q on the other.** Compare AND: one way, stack; more than one way, branch. That contrast is the whole secret of the tree rules.

Note: The rule sentence comes first; the tree grows on click 1. Point at the three marked rows, then at the two arms. If a student asks about row 1 (both true): each arm leaves the other letter open, so row 1 is covered by either arm.

---

## Tree rule: IF…THEN branches

<!-- outcome: 3 teach -->

**IF P THEN Q is false in one row** (P true, Q false). So it is true when **P is false** or **Q is true**: branch, **NOT P** on one side, **Q** on the other.

<div class="map-pair">
<div>

```truthtable
columns: IF P THEN Q
mark: IF P THEN Q: 2
```

</div>
<div>

```tree
lines: IF P THEN Q
stop: 1
```

</div>
</div>

Reading:
The third rule, for IF…THEN, is read off its table in the same way, with one extra step of thought. In which rows is **IF P THEN Q** true? In rows 1, 3 and 4: every row except row 2. More than one way, so it branches. But what goes on each side?

Look at what the true rows have in common. In rows 3 and 4, P is false. In rows 1 and 3, Q is true. Every true row has one or the other: P false, or Q true. The only row with neither is row 2, the one false row. So a true IF P THEN Q means: **NOT P, or Q.** The tree branches (click 1) with NOT P on one side and Q on the other. Think of the promise: either you did not help (NOT P), or you got your pizza (Q). Either way the promise stands.

The rule in one sentence: **IF…THEN branches: NOT P on one side, Q on the other.** That is the last rule this lecture needs, apart from what to do when a path contradicts itself, which comes next.

Note: The rule sentence comes first; the tree grows on click 1. The common slip is to branch "P | Q" or "NOT P | NOT Q": send students back to the marked row ("what is the one way an IF is false? Then a true IF is anything else"). The promise reading ("you didn't help, or you got pizza") helps.

---

## Closing a path

<!-- outcome: 3 teach -->
<!-- outcome: 3 model -->

- A path with a statement **and its NOT** is impossible: **CLOSED**.
- **NOT NOT P** becomes **P**: two flips cancel.
- A finished path with no contradiction is **OPEN**.

<div class="map-pair">
<div>

```tree
lines: P OR Q | NOT P
```

</div>
<div>

```tree
lines: NOT NOT P
stop: 1
```

</div>
</div>

Reading:
This slide gives the last pieces of the method: when a path ends, and what a double NOT does. You saw the first on the bridge slide. **A path that holds a statement and its NOT is impossible**: nothing can be both true and false. Mark it **CLOSED**, and stop working on it. A path that has had every line broken down, and has no contradiction, is **OPEN**: it describes a way everything on it could be true together.

The left tree shows both. Its lines are P OR Q and NOT P. The OR branches (click 1): P on the left, Q on the right. The left path now holds P and, higher up, NOT P: CLOSED. The right path holds Q and NOT P, with no contradiction and nothing left to break down: OPEN. The verdict line reads the open path: these lines can all be true when P is F and Q is T. Check it on the card: with P false and Q true, P OR Q is true and NOT P is true.

The right tree shows the double NOT. **NOT NOT Q** flips Q twice, and two flips put it back where it started (look at the NOT column on the card, and flip again). So NOT NOT Q becomes Q (click 1). The path then holds Q and NOT Q: CLOSED. You will need this rule as soon as an argument's conclusion has a NOT in it.

Note: Three rules in bullets, then two small trees, each with one rule a click and its verdict. Say aloud: "a closed path is a supposition that failed; an open path is a way it could all be true." The left tree is the same pattern as Emeka's OR puzzle; the open path is like a "can't tell".

---

## Try it: one rule at a time

<!-- outcome: 3 practice -->

Do: For each line, say which rule applies, whether it stacks or branches, and what goes underneath.

Q: NOT A AND B

Q: C OR NOT D

Q: IF R THEN NOT S

Q: NOT NOT P

Q: A path holds B, NOT A and NOT B, with nothing left to break down. Is it open or closed?

Reading:
This practice uses the four rules and the closing rule, one line at a time, as on the last four slides. If you are unsure, read the rule off the card: how many rows make the line true? Do all five before reading on.

(1) **AND: stack.** Write NOT A, and under it B. The AND is the operator that joins the two pieces, so it is the one to break down; NOT A is a single piece and stays as it is.

(2) **OR: branch.** C on one side, NOT D on the other.

(3) **IF…THEN: branch.** NOT R on one side, and the consequent, NOT S, on the other. The rule puts NOT in front of the antecedent and copies the consequent as it is, NOT and all.

(4) **Double NOT.** Write P underneath.

(5) **Closed.** B and NOT B are on the same path. NOT A clashes with nothing, but one contradiction is enough.

Note: Four minutes. All written for the course. Item 3 is the one to watch: students sometimes write "NOT NOT S" or drop the NOT on S. The main operator of each line is the one outside every parenthesis.

---

## Testing an argument in three steps

<!-- outcome: 4 teach -->

A **counterexample** (4B): every premise true, the conclusion false. A tree looks for one.

```flow dir=right
s1: 1. Write the premises
s2: 2. Write NOT the conclusion
s3: 3. Break lines down until each path is CLOSED or nothing is left
v: Every path CLOSED: no counterexample. VALID     [key] @1
i: A path OPEN: its letters are a counterexample. INVALID     [fact] @2
s1 -> s2 -> s3
s3 -> v @1
s3 -> i @2
row: v i
```

Reading:
You can now grow a tree. This slide turns the tree into a test for arguments, in three steps that you will use, in the same words, for the rest of the unit. The idea comes straight from unit 4. An argument is **invalid** if there is a **counterexample**: a possible case in which every premise is true and the conclusion is false. It is **valid** if there is none. So to test an argument, you **suppose there is a counterexample** and follow what that forces. That is the "suppose" move again.

**Step 1: write the premises**, one per line. **Step 2: write NOT in front of the conclusion.** Together, these lines say: the premises are all true, and the conclusion is false. That is exactly what a counterexample would be. **Step 3: break lines down** with the rules until every path is CLOSED or there is nothing left to break down.

Then read the result. If **every path is CLOSED**, the supposition has failed every way it could go: there is no counterexample, and the argument is **valid**. If **a path is left OPEN**, that path describes a way for the premises to be true and the conclusion false: a counterexample, so the argument is **invalid**. You can read the counterexample straight off the open path, from the single letters and NOT-letters on it.

Compare the Venn diagram in unit 4. It also looked at every possibility at once, and it also showed you where the counterexample was. A tree does the same job for arguments made with NOT, AND, OR and IF…THEN. The next three slides do the test on three everyday arguments.

Note: Board: "1 PREMISES. 2 NOT THE CONCLUSION. 3 BREAK DOWN. ALL CLOSED: VALID. ONE OPEN: INVALID." This is the outline's three-step test; say it the same way every time. Stress the link to 4B: the tree is a search for a counterexample, and step 2 is where the "suppose" happens. Ladd-Franklin's name belongs to this idea in the history of logic (testing a syllogism by the inconsistency of premises and denied conclusion), but the pool has that only from memory: do not say it in class until it is checked.

---

## Worked tree: modus ponens

<!-- outcome: 4 model -->
<!-- outcome: 3 model -->

<!-- .slide: class="compact" -->

> "If the grant covers at least half the cost of a heat pump, we'll replace our old boiler this summer. The grant covers at least half the cost. So we'll replace the boiler this summer."

**P**: the grant covers at least half the cost. **Q**: we replace the boiler this summer.

```tree
P: the grant covers at least half the cost | the grant does not cover at least half the cost
Q: we replace the boiler this summer | we do not replace the boiler this summer
premises: IF P THEN Q | P
so: Q
start: click
```

<p class="fragment" data-fragment-index="5"><strong>What this shows:</strong> every path closes, so the grant argument is valid. Its form, IF P THEN Q; P; so Q, is called <strong>modus ponens</strong>.</p>

Reading:
This is the first worked example of the three-step test, on an everyday argument, and it is shown one rule a click. A household has had a home-energy survey and is deciding whether to replace its old gas boiler with a heat pump, which heats a house with electricity. They have agreed on a plan, and they reason from it. Read it plainly first: two premises, a conditional and a statement about its antecedent, and a conclusion.

**The key.** P stands for "the grant covers at least half the cost" and Q for "we replace the boiler this summer". The first premise is IF P THEN Q; the second is P; the conclusion is Q.

**Step 1: the premises** (click 1). Line 1, IF P THEN Q; line 2, P. **Step 2: NOT the conclusion** (click 2). Line 3, NOT Q. These three lines suppose a counterexample: the plan holds, the grant covers half, and they do not replace the boiler.

**Step 3: break lines down** (click 3). Only line 1 is a compound, an IF…THEN, so it branches: NOT P on the left, Q on the right. The left path holds NOT P and, on line 2, P: CLOSED. The right path holds Q and, on line 3, NOT Q: CLOSED. **Every path is closed** (click 4): the supposed counterexample is impossible, so the argument is **valid**.

**The name** (last click). An argument of the form IF P THEN Q; P; so Q is called **modus ponens**, Latin for roughly "the way of putting forward": you put forward the antecedent, and the consequent follows. It is the simplest valid form with IF, and you use it dozens of times a day.

What this shows: every path of the tree closes, so the grant argument is valid: if both premises are true, the household will replace the boiler this summer. Anyone who doubts that has to doubt a premise, not the step.

Note: Five clicks: premises, NOT the conclusion, the IF branch, the verdict, then the takeaway with the form's name. Adapted from pool `u05-cw-heat-pump-grant` (course-written; carried over from the first 5A, where it was the grant argument). Name the form only after the verdict, as the instructor asked. Ask before click 3: "which line can be broken down, and does it stack or branch?"

---

## Worked tree: modus tollens

<!-- outcome: 4 model -->
<!-- outcome: 3 model -->

<!-- .slide: class="compact" -->

> "If my suitcase was loaded onto my flight, the app shows a gate scan. It shows none. So it wasn't loaded."

Same three steps. New: the conclusion has a NOT, so line 3 is **NOT NOT P**.

**P**: my suitcase was loaded onto my flight. **Q**: the app shows a gate scan.

```tree
P: my suitcase was loaded onto my flight | my suitcase was not loaded onto my flight
Q: the app shows a gate scan | the app shows no gate scan
premises: IF P THEN Q | NOT Q
so: NOT P
start: click
```

<p class="fragment" data-fragment-index="6"><strong>What this shows:</strong> every path closes: valid. IF P THEN Q; NOT Q; so NOT P is <strong>modus tollens</strong>.</p>

Reading:
The grant argument affirmed its antecedent. This one denies its consequent, and the steps are the same; what is new is that the conclusion already has a NOT in it, so step 2 makes a double NOT. A traveler has landed without a suitcase, and the airline's app says it is "on its way". The traveler reasons from the app's own records.

**The key.** P stands for "my suitcase was loaded onto my flight" and Q for "the app shows a gate scan". "The app shows no gate scan" is NOT Q, and "my suitcase was not loaded" is NOT P.

**Step 1** (click 1): line 1, IF P THEN Q; line 2, NOT Q. **Step 2** (click 2): NOT in front of the conclusion. The conclusion is NOT P, so line 3 is **NOT NOT P**.

**Step 3.** There are two lines to break down, and a good habit decides the order: **stack before you branch**, because stacking adds lines without splitting the path. So first the double NOT (click 3): NOT NOT P becomes P, line 4. Then the IF…THEN (click 4): NOT P on the left, Q on the right. The left path holds NOT P, which clashes with NOT NOT P on line 3 (and with P on line 4): CLOSED. The right path holds Q and, on line 2, NOT Q: CLOSED. **Every path is closed** (click 5): valid.

**The name** (last click). IF P THEN Q; NOT Q; so NOT P is called **modus tollens**, roughly "the way of taking away": you take away the consequent, and the antecedent goes with it. In plain words: if the bag had been loaded, there would be a scan; there is no scan; so it was not loaded.

What this shows: every path closes, so the lost-bag argument is valid. If both premises are true, the suitcase never left the departure airport, so the search should start there; anyone who disagrees has to question a premise.

Note: Six clicks: premises, NOT the conclusion (a double NOT), NOT NOT P to P, the IF branch, the verdict, then the takeaway with the form's name. Adapted from pool `u05-cw-lost-luggage` (course-written; carried over from the first 5A). "Stack before you branch" is the outline's one habit: say it here and point at the order. Modus tollens returns on the Semmelweis slide.

---

## Worked tree: affirming the consequent

<!-- outcome: 4 model -->
<!-- outcome: 3 model -->

<!-- .slide: class="compact" -->

> "If there's a leak under our road, all our water bills go up. They have gone up. So there's a leak."

Same three steps. New: the paths do not close.

**P**: there is a leak under our road. **Q**: all our water bills go up.

```tree
P: there is a leak under our road | there is no leak under our road
Q: all our water bills go up | our water bills do not all go up
premises: IF P THEN Q | Q
so: P
start: click
```

<p class="fragment" data-fragment-index="5"><strong>What this shows:</strong> a path stays open: invalid, though there may still be a leak. IF P THEN Q; Q; so P is <strong>affirming the consequent</strong>.</p>

Reading:
The first two arguments were valid. This one is not, and the tree shows it in a new way: a path that stays **open**. The steps are the same. A neighbor has posted a warning on a community app. Read it plainly: a conditional, a premise that says its consequent is true, and a conclusion that its antecedent is true.

**The key.** P stands for "there is a leak under our road" and Q for "all our water bills go up".

**Step 1** (click 1): line 1, IF P THEN Q; line 2, Q. **Step 2** (click 2): line 3, NOT P. **Step 3** (click 3): the IF…THEN branches, NOT P on the left, Q on the right. Now look for contradictions. The left path holds NOT P, Q, NOT P: no statement with its NOT. The right path holds Q, Q, NOT P: none either. And there is nothing left to break down. So both paths are **OPEN** (click 4): the supposed counterexample is possible, and the argument is **invalid**.

The tree also tells you what the counterexample is. Read the single letters on an open path: NOT P and Q. There is no leak, and all the bills go up anyway. That could easily happen: the water company might have raised its prices for everyone, or a hot summer might have had every household watering its garden. The next slide looks at this more closely.

**The name** (last click). IF P THEN Q; Q; so P is called **affirming the consequent**: to "affirm" a statement is to say it is true, and the second premise affirms the consequent. It is the four-card mistake and the Hatter's point again: it runs the IF backwards, as if "IF leak THEN bills up" also said "IF bills up THEN leak".

What this shows: a path stays open, so the water-bill argument is invalid: the premises could both be true with no leak at all. It does not show that there is no leak. There may be one, and calling the water company is a sensible next step; the bills alone just cannot prove it.

Note: Five clicks: premises, NOT the conclusion, the IF branch, both paths OPEN with the verdict and the counterexample in words, then the takeaway with the form's name. Adapted from pool `u05-cw-water-bills-leak` (course-written, set on an American street; carried over from the first 5A). Ask "what else could make every bill go up?" before click 4. Both open paths give the same counterexample; the block lists it once.

---

## Reading the open path

<!-- outcome: 4 teach -->

An open path is a **counterexample**: read its single letters.

```truthtable
P: there is a leak under our road
Q: all our water bills go up
columns: IF P THEN Q
mark: IF P THEN Q: 3
```

| The open path | P is F, Q is T |
|---|---|
| **In words** | no leak; the bills go up anyway (prices rose) |
| **In 4B's words** | Bessie: not a whale, and a mammal anyway |

Reading:
The last slide ended with a counterexample read off an open path. This slide says how to do that every time, and shows that the open path is something you have met twice before. **The single letters and NOT-letters on an open path are a counterexample.** On the water-bill tree, an open path holds NOT P and Q: P is F, Q is T. In words: there is no leak under our road, and all our water bills go up anyway.

**It is one row of a table.** Find P false and Q true on the card: row 3. In that row, IF P THEN Q is T (marked on the slide), so the first premise is true; Q is T, so the second premise is true; and P, the conclusion, is F. Every premise true and the conclusion false: exactly a counterexample. The tree found the row without your having to look through the table. (Tables define; trees test. The table is here only to show what the open path means.)

**It is the case Bessie was in.** In lecture 4B you broke the form "if P then Q; Q; so P" with new content: if Bessie is a whale, Bessie is a mammal; Bessie is a mammal; so Bessie is a whale. Bessie the cow is the antecedent false and the consequent true: not a whale, and a mammal anyway. The open path is that same case, found by a method instead of by a good idea. The tree will find it for you even when no Bessie comes to mind.

Note: A teach slide: the rule first, then two ways of seeing it. Bessie the cow is 4B's (registered as a callback). Say "tables define, trees test" aloud: the table is here to show what an open path means, never to test an argument. If a student asks why both open paths gave the same counterexample: on this tree they happen to; in 5B trees, different open paths can give different counterexamples, and any one is enough.

---

## Your turn, with blanks

<!-- outcome: 4 practice -->
<!-- outcome: 3 practice -->

<!-- .slide: class="compact" -->

> "If I study law, I'll get a well-paid job. I'm not going to study law. So I won't get a well-paid job."

**P**: I study law. **Q**: I get a well-paid job.

```tree
P: I study law | I do not study law
Q: I get a well-paid job | I do not get a well-paid job
premises: IF P THEN Q | NOT P
so: NOT Q
blanks: 4, 5, 6
```

Q: Fill in lines 4, 5 and 6. Does every path close? Valid or invalid? If invalid, what is the counterexample, in words?

Reading:
Your turn: the same three steps, on a new argument, with half the tree done for you. A student has been told by their parents that a law degree leads to a well-paid job, but wants to study history, and draws a gloomy conclusion. The key: P, "I study law"; Q, "I get a well-paid job". The premises are IF P THEN Q and NOT P; the conclusion is NOT Q.

Steps 1 and 2 are done: lines 1 and 2 are the premises, and line 3 is NOT in front of the conclusion, NOT NOT Q. Fill in the three blanks, decide which paths close, and give the verdict, before reading on or clicking through.

**Answer.** Stack before you branch: line 3, NOT NOT Q, becomes **Q** (line 4). Then line 1, the IF…THEN, branches: **NOT P** (line 5) on the left, **Q** (line 6) on the right. The left path holds NOT P, NOT P and Q: no contradiction. The right path holds NOT P, Q and Q: none either. Both paths are **OPEN**, so the argument is **invalid**. The counterexample, read off either open path: NOT P and Q. **I do not study law, and I get a well-paid job anyway**, as a history graduate who goes into publishing, teaching or business might.

This form, IF P THEN Q; NOT P; so NOT Q, is called **denying the antecedent**: the second premise denies (says false) the antecedent. Like affirming the consequent, it runs the IF backwards: it treats "IF law THEN good job" as though law were the only road to a good job. And notice: it is Bessie's case again, the antecedent false and the consequent true.

Note: The blanks fill on the last click, with the verdict and the counterexample. Give three minutes before clicking. Adapted from pool `u05-cw-law-degree-antecedent` (course-written; carried over from the first 5A). The form's name is kept off the slide's face until the student has grown the tree; it is in the Reading's answer and on the next slide. This is the fading step: full worked trees, then this tree with blanks, then the students' own on "Try it: grow a tree".

---

## Four forms, four names

<!-- outcome: 4 teach -->

| Form | Name | Tree | Verdict |
|---|---|---|---|
| IF P THEN Q. P. So Q. | **modus ponens** | every path closes | **valid** |
| IF P THEN Q. NOT Q. So NOT P. | **modus tollens** | every path closes | **valid** |
| IF P THEN Q. Q. So P. | **affirming the consequent** | a path stays open | **invalid** |
| IF P THEN Q. NOT P. So NOT Q. | **denying the antecedent** | a path stays open | **invalid** |

The two invalid forms run the IF **backwards**.

Reading:
You have now grown a tree for each of the four commonest forms of argument with IF, and each has its name. This slide puts them side by side, so that you can see the pattern. Every one starts from the same premise, IF P THEN Q. What differs is the second premise.

**Modus ponens** affirms the antecedent (P), and concludes the consequent (Q): valid. **Modus tollens** denies the consequent (NOT Q), and concludes the denial of the antecedent (NOT P): valid. **Affirming the consequent** says the consequent is true (Q), and concludes the antecedent (P): invalid. **Denying the antecedent** says the antecedent is false (NOT P), and concludes the consequent is false (NOT Q): invalid.

Do not learn this as "affirming is good, denying is bad": one of each is valid. Learn it this way. The valid forms go **with** the arrow of the IF: from the antecedent forward, or from a missing consequent back to a missing antecedent. The invalid forms run the IF **backwards**: they treat IF P THEN Q as if it also said IF Q THEN P. Both are broken by the same case, the antecedent false and the consequent true, which is Bessie's case and row 3 of the table. And if you ever forget which is which, you do not need the table of names at all: grow the tree.

One more thought about modus ponens, from Lewis Carroll again. In a short dialogue of 1895, "What the Tortoise Said to Achilles" [@carroll-1895], the Tortoise accepts the premises of a simple valid argument but will not accept its conclusion until Achilles writes down, as one more premise, "if the premises are true, the conclusion must be true". Achilles writes it down. Then the Tortoise wants that new argument's rule written down too, and so on without end. Carroll's point: a rule like modus ponens is not one more premise to be believed. It is a step you take. A tree works the same way: its rules are not written on the tree as lines; they are what you do to the lines.

Note: The table of forms from the outline. Board: "WITH THE IF: VALID. BACKWARDS: INVALID." The Tortoise paragraph replaces the planned reference slide (cut to keep the deck at 40, as the outline allows; instructor's open point 3). It paraphrases the dialogue, with no quotation; details checked against pool `u05-carroll-tortoise` (checked: page, Wikisource page scans of *Mind*, 1895). Carroll's own argument is about a step from Euclid, not modus ponens with letters; "a rule like modus ponens" is the standard lesson drawn from it (the pool's "why").

---

## Semmelweis, answered

<!-- outcome: 4 model -->

<img class="sticker" src="deck-images/u01/semmelweis.png" alt="Cartoon of Ignaz Semmelweis">

```passage marks=off
Vienna, 1847, from lecture 1B: IF the fever is carried on the students' hands, THEN washing them will cut the deaths. The deaths fell. So the fever is carried on their hands.
```

<div class="fragment" data-fragment-index="1">

| | Form | What it shows |
|---|---|---|
| **The deaths fell** | affirming the consequent | support, not proof |
| **Had they not fallen** | modus tollens | the idea is false |

</div>

<p class="fragment" data-fragment-index="2"><strong>What this shows:</strong> a prediction that comes true supports an idea but cannot prove it; a prediction that fails refutes it.</p>

Reading:
This slide uses the four names on a famous piece of science, and shows why the difference between them matters outside logic. You met Ignaz Semmelweis in lecture 1B. In the 1840s, mothers in one clinic of Vienna's great maternity hospital were dying of childbed fever far more often than mothers in the clinic next door. Semmelweis guessed that the doctors and students, who came to the ward straight from dissecting corpses, carried the cause on their hands. His idea made a prediction: IF the fever is carried on the students' hands, THEN washing them in a solution of chlorinated lime will cut the deaths. They washed, and the deaths fell.

**Did the fall prove him right?** Set out his reasoning: IF H THEN W; W; so H. That is **affirming the consequent**, the invalid form (click 1, first row). The philosopher Carl Hempel, who used this case to show how scientists test ideas, put it this way: "the favorable outcome of a test … does not prove the hypothesis to be true" [@hempel-1966, ch. 2]. In plain words: a test that comes out as predicted does not prove the idea behind it. And indeed Semmelweis's first idea turned out to be incomplete: later cases showed that the fever could come from living patients too, not only from corpses. His premises were true and his conclusion, as he first stated it, was not quite right, which is just what an invalid form allows. But Hempel also points out that a test that could have failed, and did not, gives an idea real support. In unit 4's words, affirming the consequent is no guarantee, but it can be good inductive evidence.

**Now suppose the deaths had not fallen** (second row): IF H THEN W; NOT W; so NOT H. That is **modus tollens**, which is valid. A failed prediction refutes the idea, as Semmelweis's failed predictions refuted the rival ideas he tested in 1B. Hempel says it plainly: any argument of this form, "called modus tollens in logic, is deductively valid". This is the asymmetry you met at the end of unit 4, now explained by form: results that agree with a prediction can pile up without proving an idea, while one result that does not can sink it.

The American logician Christine Ladd-Franklin (1847–1930), who finished the work for a doctorate at Johns Hopkins in the 1880s and was refused the degree because she was a woman (it was finally awarded in 1926), put the value of such tests in one line: "What gives significance and value to truths is that they permit of interesting predictions" [@wikiquote-ladd-franklin]. In plain words: a claim is worth having when it tells you what to expect, because then the world can check it.

What this shows: Semmelweis's successful prediction was affirming the consequent, so it supported his idea without proving it; a failed prediction would have been modus tollens, a valid refutation.

Note: Two clicks: the table, then the takeaway. The passage is our setting-out of 1B's story, not a quotation. Shortened to one slide, as the outline asks; the facts are those already verified in the first 5A's Notes: the chlorinated-lime washing and the incomplete first idea ("putrid matter derived from living organisms") are in Hempel's chapter as reprinted in Cahn, *Exploring Philosophy*, 6th ed., pp. 63 and 65. Hempel's sentence is pool `u05-hempel-affirming-consequent` (checked: text, Cahn p. 65; shortened with an ellipsis); the modus tollens sentence is pool `u05-hempel-modus-tollens` (checked: text, Cahn p. 64). Hempel's chapter as ch. 2 of *Philosophy of Natural Science*: from memory: check. Ladd-Franklin: the quotation is pool `u05-ladd-franklin` (checked: page, Wikiquote, which attributes it to her 1909 paper "Epistemology for the Logician"; the 1909 volume not seen); her dates, the Johns Hopkins degree refused and awarded in 1926 are Wikipedia-level (pool, summary). Do not credit her with the tree method: the "antilogism" claim is unverified.

---

## Three mistakes to avoid

<!-- outcome: 3 teach -->

| Mistake | Instead |
|---|---|
| **Branching an AND** | AND is true in one row: **stack**. |
| **Forgetting NOT on the conclusion** | Step 2 always writes **NOT (the conclusion)**. |
| **Breaking down part of a line** | Use the operator outside every parenthesis. In IF P THEN (Q AND R), the IF goes first. |

And one habit: **stack before you branch.**

Reading:
This slide lists the three mistakes students most often make with trees, each with its fix, so that you can check your own trees against them. None of them is a new rule; each is a rule from the earlier slides, broken.

**Branching an AND.** P AND Q is true in one row only, so there is one way for it to be true: both parts, stacked. If you branch it, P on one side and Q on the other, each path pretends that only one part is true, and the tree can come out OPEN when it should close. When unsure, ask the table: one row or more?

**Forgetting NOT on the conclusion.** The tree looks for a counterexample: premises true, conclusion false. If you write the conclusion as it stands, you are looking for a case where everything is true, which proves nothing. Step 2 always puts NOT in front of the whole conclusion, and if the conclusion already has a NOT, that makes a double NOT.

**Breaking down part of a line.** A rule applies to a whole line, by the operator that holds the line together: the one outside every parenthesis, called the **main operator**. In IF P THEN (Q AND R), the main operator is IF…THEN, so the line branches first, NOT P on one side and Q AND R on the other; only then is the AND, on its own line, stacked. Picking the AND out of the middle of the line is not allowed.

And the habit from the lost-bag tree: **stack before you branch.** Stacking adds lines to a path without splitting it, so do it first, and every branch you make later carries those lines with it. The verdict does not change if you branch first; the tree just gets bushier.

Note: Reference, if short of time. Point at each mistake on a tree students have seen: the AND rule slide, the lost-bag tree (step 2 and the habit). The term "main operator" is introduced in the Reading only.

---

## Try it: grow a tree

<!-- outcome: 3, 4 practice -->

<!-- .slide: class="compact" -->

Do: Write a key, grow the tree, and say valid or invalid. Name the form. If invalid, give the counterexample.

Q: *Candor Island.* "If the ferry horn sounds twice, the ferry is leaving early. It isn't leaving early. So the horn didn't sound twice."

Q: *Candor Island.* "If the goats got into the market, the cabbages are gone. The cabbages are gone. So the goats got into the market."

Q: *Challenge.* **Emeka:** "IF I am a Candid THEN Farah is a Candid." What kinds are Emeka and Farah? (Hint: when is an IF…THEN false?)

Reading:
This practice is your own trees, with nothing filled in: the three steps, on two arguments set on the island, and then a puzzle that uses the IF table. Do all three before reading on.

(1) **Valid: modus tollens.** Key: H, the ferry horn sounds twice; E, the ferry is leaving early. Premises IF H THEN E and NOT E; NOT the conclusion: NOT NOT H. Stack before you branch: NOT NOT H gives H. Then IF H THEN E branches: NOT H (closes against H) and E (closes against NOT E). Every path is closed.

(2) **Invalid: affirming the consequent.** Key: G, the goats got into the market; C, the cabbages are gone. Premises IF G THEN C and C; NOT the conclusion: NOT G. IF G THEN C branches: NOT G and C. Neither path holds a statement and its NOT, so both are open. The counterexample: the goats did not get in, and the cabbages are gone anyway. (The cook bought them all for the bakery's famous cabbage bun, perhaps.)

(3) **Both are Candids.** Suppose Emeka is a Fibber. Then his sentence is false. An IF…THEN is false in one row only: the antecedent true and the consequent false. So "I am a Candid" would be true: Emeka is a Candid. Contradiction. So Emeka is a Candid, and his sentence is true. Its antecedent, "I am a Candid", is true, so by modus ponens its consequent is true too: Farah is a Candid. (As a tree, the Fibber half needs the rule for NOT in front of an IF, which comes in lecture 5B.)

Note: Eight minutes. Items 1 and 2 written for the course (new island arguments, not the bank's, so they do not repeat the activity). Item 3 is bank puzzle 4, held back until the IF table is secure, as the outline asks (checked by trying all four cases: only "both Candids" fits). Item 3 needs row 2 of the IF table in the "suppose" step; students who say "Emeka is a Candid because the sentence starts with that" have guessed, not shown.

---

## What to take away

<!-- outcome: none -->

- **NOT** flips. **AND** is true in one row; **OR** and **IF…THEN** are false in one row.
- **IF P THEN Q** does not run backwards.
- A **truth tree** is "suppose, follow, look for a contradiction", written down.
- **Test:** premises; NOT the conclusion; break down. All closed: **valid**. One open: **invalid**.
- **Modus ponens**, **modus tollens**: valid. **Affirming the consequent**, **denying the antecedent**: invalid.

Reading:
If you remember one thing, remember the move from the first puzzle: suppose, follow what it forces, and look for a contradiction. Everything in this lecture was that move. You solved the island puzzles with it, and a truth tree is that same move written down, so that every step can be checked.

The four operators each have an exact meaning, given by a table: NOT flips true and false; AND is true in one row only, when both parts are true; OR is false in one row only, when both parts are false; IF…THEN is false in one row only, when its antecedent is true and its consequent false. The tables define the operators, and each tree rule is read off its table: one way to be true, stack; more than one way, branch.

To test an argument, write the premises, write NOT in front of the conclusion, and break the lines down. If every path closes, there is no counterexample, and the argument is valid. If a path stays open, its letters are a counterexample, and the argument is invalid. Of the four forms with IF, modus ponens and modus tollens are valid; affirming the consequent and denying the antecedent are not, because they run the IF backwards. Next time: three more rules, longer trees, arguments with OR, and one of the most famous arguments in philosophy.

Note: One minute.

---

## Review: key terms

<!-- outcome: none -->

<!-- .slide: class="compact" -->

| Term | Meaning |
|---|---|
| **Statement; key** | A sentence that is true or false. A key says which statement each letter stands for. |
| **NOT, AND, OR, IF…THEN** | The four operators: negation, conjunction, disjunction (inclusive) and the conditional. |
| **Antecedent; consequent** | In IF P THEN Q, P is the antecedent and Q the consequent. |
| **Sufficient; necessary** | In IF P THEN Q, P is sufficient (enough) for Q, and Q is necessary (required) for P. |
| **Truth table** | The rows of T and F that define an operator. |
| **Truth tree** | Lines broken down by rules: AND stacks; OR and IF…THEN branch; NOT NOT P gives P. |
| **Closed; open path** | Closed: it holds a statement and its NOT. Open: finished, with no contradiction. |
| **The four forms** | Modus ponens and modus tollens (valid); affirming the consequent and denying the antecedent (invalid). |

Reading:
This is your glossary for the lecture, alongside the terms from unit 4 (valid, invalid, counterexample, form, sound). If you can explain each term and give an example of your own, you are ready for the unit activity. Two reminders. "Only if" introduces the consequent: "P only if Q" is IF P THEN Q. And OR in this course is inclusive: P OR Q is true when both are true.

Note: Reference.

---

## Check yourself

<!-- outcome: 1, 2, 3, 4 check -->

<!-- .slide: class="compact" -->

Q: *Candor Island.* Amara is a Fibber and Bo is a Candid. True or false? (a) Amara is a Candid OR Bo is a Candid. (b) Amara is a Candid AND Bo is a Candid. (c) IF Amara is a Candid THEN Bo is a Fibber.

Q: Write a key, then put it into operators: "The bakery sells its famous bun only if the oven isn't broken."

Q: Grow a tree for these two lines. Can they both be true? **IF P THEN Q** and **P AND NOT Q**.

Q: *Candor Island.* Test it with a tree and name its form: "If Farah won the kite contest, there's a party at the lighthouse. Farah didn't win. So there's no party."

Reading:
Answers. One question for each outcome, in order.

(1) Let A be "Amara is a Candid" (F) and B be "Bo is a Candid" (T). (a) **True**: an OR needs only one true part, and B is true (row 3). (b) **False**: an AND needs both parts true, and A is false. (c) **True**: an IF…THEN is false only when its antecedent is true and its consequent false, and here the antecedent, "Amara is a Candid", is false (rows 3 and 4). This is the row people find odd, so check it on the card.

(2) Key: S, the bakery sells its famous bun; O, the oven is broken. **IF S THEN NOT O.** The part after "only if" is the consequent, and "isn't broken" is NOT O. (With O for "the oven works", IF S THEN O is also right.)

(3) **No, they cannot both be true.** Stack before you branch: P AND NOT Q gives P and NOT Q. Then IF P THEN Q branches: NOT P (closes against P) and Q (closes against NOT Q). Every path is closed. (These two lines are the premise of the promise and its one broken case: the IF, and "P but not Q".)

(4) **Invalid: denying the antecedent.** Key: F, Farah won the kite contest; L, there is a party at the lighthouse. Premises IF F THEN L and NOT F; NOT the conclusion: NOT NOT L, which gives L. IF F THEN L branches: NOT F and L. Both paths are open. The counterexample: Farah did not win, and there is a party at the lighthouse anyway (for the keeper's birthday, say).

Note: Five minutes at the end of class, or leave for the reading. All four written for the course; item 1 uses the island facts established on the AND slide.

---

## Your activity

<!-- outcome: none -->

In the unit activity you will:

- solve **island puzzles** by supposing, and **fill in truth tables**;
- turn the **promise** and the **four cards** into the IF table;
- put sentences into **operators** ("only if", "unless", "neither… nor");
- grow **trees**, guided at first and then your own, and **name the forms**.

Reading:
The unit's graded activity, "NOT, AND, OR, IF", uses both lectures of this unit. From this lecture you need the "suppose" move, the four tables (NOT flips; AND true in one row; OR false in one row; IF…THEN false in one row), putting English into operators with a key and parentheses, the four tree rules and the closing rule, the three-step test, reading a counterexample off an open path, and the four named forms with IF. The rule card is one tap away in the activity, so you do not need to memorize the tables; you do need to know how to use them. As always, read each argument charitably before you judge it: put it into operators in the way its author would accept.

Note: Thirty seconds. The activity's contents follow the outline's plan for activity 5 (steps 1–13 use this lecture; the rest use 5B).
