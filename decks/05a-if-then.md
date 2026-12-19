# 5A · If… then

<!-- outcome: none -->

Unit 5: If, only if, either-or

Note: 75 minutes. Opening: Semmelweis's test and the outcomes 4 · letters for statements, the two parts of an "if", what an "if" says, hidden "ifs", Try-it 12 · the two patterns that guarantee, an "if" that hides an argument, checking the "if" premise, Try-it 12 · the two look-alikes, Semmelweis answered, the Bear Patrol, Try-it 12 · the table of cases: one rule, three steps, four worked tables, two methods compared, Try-it 15 · sufficient and necessary, "only if", Try-it 10 · the chart, mixed practice, close 10. The deck doubles as the textbook chapter, so it is longer than you will show: slides marked "Reference" in their notes can be left for the reading. Students arrive from unit 4 with: the test (imagine the premises true: could the conclusion be false?); the verdicts valid, invalid, strong, weak and sound; the **counterexample** (every premise true, conclusion false), which shows invalid and never shows valid; **finding the form** (keep the logical words, put a letter for each piece of content, named one way); the **method of counterexample** in five steps, including Bessie the cow ("if Bessie is a whale, Bessie is a mammal"), which 4B already used on one "if" argument; the Venn diagram as the check that looks at every case at once; one slide of a "world table" promised as a bridge to this unit; and Hume's point that confirming cases never add up to a guarantee while one counterexample can refute an "all". The one big idea of 5A: **"If P then Q" rules out exactly one case, P true and Q false.** Everything else follows: the two valid patterns (affirming the if-part, denying the then-part), the two look-alikes that run the "if" backwards (affirming the then-part, denying the if-part), the table of cases, and the difference between a sufficient condition (the if-part) and a necessary one (the then-part). Plain names throughout; each standard name (modus ponens, modus tollens, affirming the consequent, denying the antecedent, antecedent, consequent, truth table) appears once in brackets where the thing is introduced, and in the key terms. No symbols anywhere: no arrows, no T/F, words only. Letters P and Q stand for whole statements and appear only in forms. The made-up everyday arguments are written for the course and shown with no speaker and no scene; slides refer to them by subject (the grant argument, the lost-bag argument, the water-bill argument, the law-degree argument, the theory-test argument, the school-trip argument). Voices: Ignaz Semmelweis and Carl Hempel (callback from 1B), Lewis Carroll (callback from 4B), Paul of Tarsus as quoted by Merrilee Salmon, Johnnie Cochran, Steven Cahn, and *The Simpsons* (described, not quoted; callback from 2B). Practice items are set in the unit's world, worlds with rules (*Avatar: The Last Airbender*, *Percy Jackson*, *Encanto*, *Frozen*), described, never quoted, each fact recorded in `course/worlds.yaml`.

---

## Semmelweis's test

<!-- outcome: none -->

<img class="sticker" src="deck-images/u01/semmelweis.png" alt="Cartoon of Ignaz Semmelweis">

Vienna, 1847. Semmelweis's idea from lecture 1B: the fever is carried on the students' hands, from the autopsy room to the ward.

| | |
|---|---|
| **His reasoning** | If the fever is carried on the students' hands, then washing them in chlorinated lime will cut the deaths. |
| **What happened** | They washed. By 1848 deaths in the First Clinic fell to about the Second Clinic's level. |

Q: Did the fall in deaths prove that Semmelweis was right? Write yes or no, and one reason.

When someone argues with an "if", when does the conclusion really follow?

Reading:
You met Ignaz Semmelweis in lecture 1B. In the 1840s, mothers in the First Clinic of Vienna's great maternity hospital were dying of childbed fever far more often than mothers in the Second Clinic next door. Semmelweis worked through one explanation after another. In 1847 a colleague died after a cut from a student's scalpel during an autopsy, with the same symptoms as the mothers, and Semmelweis guessed the cause: the doctors and students came to the ward straight from dissecting corpses and carried something deadly on their hands.

His idea made a prediction, and the prediction is an "if": if the fever really is carried on the students' hands, then washing their hands in a solution of chlorinated lime (a chlorine bleach) will cut the deaths. He ordered everyone to wash before examining a patient. The deaths fell. For the year 1848, the philosopher Carl Hempel reports, the death rate in the First Clinic was 1.27 percent, against 1.33 percent in the Second [@hempel-1966, ch. 2].

So was he right? Did the fall in deaths prove it? Write down your answer and one reason before reading on. Most people say yes, and most people are about half right.

This lecture is about the little word "if". People argue with it all the time: in science, as here, in courtrooms, in contracts and promises, and whenever a rule says what happens on some condition. Some arguments with an "if" guarantee their conclusions and some only look as if they do. By the end you will be able to tell which is which, and to say exactly what the fall in deaths did and did not show.

Note: Two minutes of writing. Collect a few answers and keep them: "Semmelweis answered" returns to them. Facts are those told in 1B (same sticker); the washing in "a solution of chlorinated lime" and the 1848 figures (1.27 percent against 1.33) are checked against Hempel's chapter as reprinted in Cahn, *Exploring Philosophy*, 6th ed., p. 63 (the course copy; pool u05-hempel-modus-tollens gives the passage). That the washing order came in May 1847 is from 1B. Do not say yet whether the answer is yes or no; the honest answer comes on the Semmelweis slide (not proof, but real support). The lecture's question is asked in everyday words on purpose: no "valid", no "pattern" yet.

---

## What you will be able to do

<!-- outcomes -->
<!-- outcome: none -->

1. **Find** the if-part and the then-part of an "if" statement, including "only if", "unless" and a hidden "all".
2. **Name** the four patterns with "if", and say which two are valid.
3. **Show** that a pattern is invalid, by a counterexample with new content or by a table of cases.
4. **Tell** a necessary condition from a sufficient one.

```flow dir=right
p1: The two parts of an "if"
p2: Two patterns that guarantee
p3: Two look-alikes
p4: The table of cases
p5: Necessary and sufficient
p1 -> p2 -> p3 -> p4 -> p5
```

Reading:
These four outcomes are what the lecture is for. First you learn to find the two parts of an "if" statement, the if-part and the then-part, even when the sentence hides them: when the then-part comes first, when the "if" is said as "all" or "whenever", and when it is said as "unless" or "only if". Then come the four patterns that arguments with an "if" most often have. Two of them guarantee their conclusions. The other two look almost the same and guarantee nothing, and Semmelweis's argument has one of them. You will show that a pattern is invalid in two ways: with the method of counterexample from lecture 4B (new content, same form), and with a new tool, the **table of cases**, which checks every possibility at once, as the Venn diagram did for arguments about groups. Last, the difference between a condition that is **sufficient** (enough) and one that is **necessary** (required), and why "only if" is not the same as "if". As always, you see each idea first, then worked examples, and only then a question to try alone. The "Check yourself" slide at the end has one question for each outcome.

Note: Thirty seconds. Point at the road map. The outcome locator at the foot of each slide shows which outcome it serves.

---

## Letters for whole statements

<!-- outcome: 1 teach -->

| | Unit 4 | Unit 5 |
|---|---|---|
| **Logical words** | all, no, not, is | if… then, or, not |
| **A letter stands for** | a group, or one thing | a whole statement |

Take one sentence apart:

<div class="fragment" data-fragment-index="1">

| "If it rained last night, then the street is wet." | |
|---|---|
| **Logical words** | **if** … **then** … |
| **Content** | P: it rained last night · Q: the street is wet |
| **The form** | **If** P **then** Q |

</div>

<p class="fragment" data-fragment-index="2">P and Q each stand for a <strong>whole statement</strong>: something that can be true or false.</p>

Reading:
In lecture 4B you found the form of an argument about groups. You kept the **logical words** (all, no, not, is, so), which carry the structure, and put a letter in place of each piece of **content**, the words that say what the argument is about. This unit does exactly the same, with one change. The logical words are now the ones that join whole statements: *if… then*, *or*, *not*. So a letter now stands for a **whole statement**, a sentence that can be true or false, such as "it rained last night", and not for a group such as "whales".

Take the sentence "If it rained last night, then the street is wet." Its logical words are *if* and *then*. Everything else is content, and the content is two whole statements: "it rained last night" and "the street is wet". Give each a letter: P for the first, Q for the second. Keep the logical words, put in the letters, and you have the form: **if P then Q**. (Click 1 shows the steps; click 2 the rule.)

Two habits from unit 4 carry over unchanged. First, the letters are only labels for blanks; any statement could fill them. Second, the same content always gets the same letter, so name each statement one way: if a later sentence says "the street's wet", that is Q again. One small difference: a statement letter can have "not" put in front of it. "The street is not wet" is **not Q**, the denial of Q, not a new letter.

A sentence of the form "if P then Q" is called a **conditional**, because it states a condition. This lecture is about conditionals and the arguments built from them. Unit 4 checked arguments about groups with Venn diagrams; this unit's check, later in the lecture, is a table that lists the ways the statements could be true or false.

Note: Click 1 shows the breakdown, click 2 the rule. The single sentence is set out as a table rather than a `form` grid, because a form grid needs a whole argument (premises and a conclusion); the grids begin with the grant argument. The wet street is 4B's "if" example (from "What the method can and cannot show"), now taken slowly. Say aloud: "a letter is a whole sentence now, not a group." If a student asks about "and": unit 5 uses if, or and not; "and" needs no special treatment in this course.

---

## The two parts of an "if"

<!-- outcome: 1 teach -->
<!-- outcome: 1 model -->

- The **if-part** (the *antecedent*) is the condition: the words after "if".
- The **then-part** (the *consequent*) is what holds when the condition does.
- The if-part does not always come first.

| Sentence | If-part | Then-part |
|---|---|---|
| "If you leave the milk out, it goes sour." | you leave the milk out | the milk goes sour |
| "The game is canceled if it snows." | it snows | the game is canceled |
| "You get a refund if the train is over an hour late." | the train is over an hour late | you get a refund |

Reading:
The last slide gave a conditional its form, if P then Q. This slide names its two parts, which you will use for the rest of the unit. The **if-part** is the condition: the statement that comes straight after the word "if". The **then-part** is the statement that is said to hold whenever the condition holds. (Logic books call them the *antecedent*, which means "the one that goes before", and the *consequent*, "the one that follows". You will see those names again in the key terms; in this course we use the plain ones.)

The one thing to watch is order. In English the if-part often comes first, as in "If you leave the milk out, it goes sour". But it does not have to. "The game is canceled if it snows" puts the then-part first. Ask which statement comes straight after the word "if": "it snows". That is the if-part, wherever it sits in the sentence. The same goes for "You get a refund if the train is over an hour late": the condition is the train's lateness, and the refund is what follows.

Notice too that the word "then" is often left out. "If you leave the milk out, it goes sour" has no "then", but the comma does its job. When you write the parts down, write each as a whole statement that could stand alone: "the milk goes sour", not "it goes sour". That is the habit from 4B of naming each piece of content one way, so it can be given a letter.

Note: Read each row aloud and ask "what comes straight after 'if'?" before revealing nothing: the table is all there from the start. The standard names appear here once, in brackets, and again in key terms. Common slip: taking the first clause as the if-part. All three sentences written for the course.

---

## What an "if" says, and what it does not

<!-- outcome: 1 teach -->

"If it snows, the game is canceled."

| | |
|---|---|
| **It says** | whenever it snows, the game is canceled. |
| **It does not say** | that it will snow. |
| **It does not say** | that the game will be canceled. |
| **It does not say** | that if the game is canceled, it snowed. |

An "if" does **not run backwards**.

Reading:
You can now find the two parts. This slide says what a conditional claims about them, because every pattern later in the lecture depends on it. Take "If it snows, the game is canceled." It is a claim about a link between two statements: whenever the if-part is true, the then-part is true too.

It does not say that the if-part is true. Someone can tell you "if it snows, the game is canceled" on a warm day in June; it is still a sensible thing to say, and it tells you nothing about whether it will snow. It does not say that the then-part is true either: the game may go ahead. All it says is that the two go together in one direction. Snow, and the game is off.

And that direction matters. "If it snows, the game is canceled" does not say "if the game is canceled, it snowed". The game could be canceled for a dozen other reasons: a storm, a flooded field, a team that cannot travel. The first sentence is about what follows from snow. The second, called its **converse**, would be about what follows from a cancellation, and it is a different claim, which can be false while the first is true. An "if" does not run backwards.

This is the most common mistake people make with "if", and you will meet it several times in this lecture, under different names. The next slide shows it in a famous scene from a children's book.

Note: Text and a small table. Board: "AN 'IF' DOES NOT RUN BACKWARDS." Leave it up. The word "converse" is mentioned in the Reading only, not tested. Written for the course.

---

## The Hatter's lesson

<!-- outcome: 1 model -->

<!-- .slide: class="compact" -->

<img class="sticker" src="deck-images/u04/tea-table.png" alt="A long table laid for tea under a tree, with teacups, teapots and a top hat on one chair">

> 'I do,' Alice hastily replied; 'at least … I mean what I say—that's the same thing, you know.' 'Not the same thing a bit!' said the Hatter. 'You might just as well say that "I see what I eat" is the same thing as "I eat what I see"!'

<p class="credit">[@carroll-1865, ch. 7]</p>

<div class="fragment" data-fragment-index="1">

| Said | As an "if" |
|---|---|
| "I mean what I say" | If I say it, I mean it. |
| "I say what I mean" | If I mean it, I say it. |
| "I see what I eat" | If I eat it, I see it. (true) |
| "I eat what I see" | If I see it, I eat it. (false) |

</div>

<p class="fragment" data-fragment-index="2"><strong>What this shows:</strong> swapping the parts makes a new claim, which can be false.</p>

Reading:
The last slide said that an "if" does not run backwards. This slide shows the point being made by Lewis Carroll in *Alice in Wonderland*, in a scene you met in lecture 4B. There you wrote it with "all". Here you see it as an "if", which is what this unit adds. At the Mad Tea-Party, the March Hare tells Alice she should say what she means. Alice answers that she does: at least, she means what she says, and "that's the same thing". The Hatter disagrees.

Turn each saying into an "if" (click 1). "I mean what I say" says: if I say something, I mean it. "I say what I mean" says: if I mean something, I say it. The two have the same parts, the if-part and the then-part swapped. Alice treats them as the same claim. The Hatter shows they are not, with a pair everyone can judge. "I see what I eat" (if I eat something, I see it) is true of anyone eating with their eyes open. "I eat what I see" (if I see something, I eat it) is false of everyone, unless they eat chairs. Same two parts, swapped, and one is true while the other is false. So swapping the parts of an "if" gives a new claim, not the same one said differently.

That is the method of counterexample from 4B, used in a conversation: keep the logical form, change the content, and show that the form can carry truth to falsehood. In 4B it was "all A are B, so all B are A"; here it is "if P then Q, so if Q then P". It is the same mistake, written two ways.

What this shows: swapping the if-part and the then-part makes a different claim, which can be false while the first is true. Alice's "that's the same thing" was wrong. It does not show that Alice fails to mean what she says.

Note: Quotation as given in pool u05-alice-tea-party (checked: page, against Wikiquote's text of ch. 7 and Project Gutenberg ebook 11; "at least — at least" shortened to "at least …" as in the pool). The "she says / as an 'if'" table is ours. A callback from 4B ("Alice at the tea party"), registered with `also: ['05a']`; the sticker is 4B's. Keep it short if 4B is fresh: the new thing is only that "what I say" is read as an "if". It reads cold, so there is no "in plain words" line ("hastily" means quickly).

---

## Hidden "ifs"

<!-- outcome: 1 teach -->
<!-- outcome: 1 model -->

Many "ifs" are said without the word "if".

| You hear | As an "if" |
|---|---|
| "**All** whales are mammals." | If something is a whale, it is a mammal. |
| "**Anyone** with a ticket can board." | If someone has a ticket, they can board. |
| "**Whenever** the bell rings, class is over." | If the bell rings, class is over. |
| "**No one** gets in **without** a ticket." | If someone gets in, they have a ticket. |
| "The match is off **unless** the rain stops." | If the rain does **not** stop, the match is off. |

"Unless" means "if not".

Reading:
So far every conditional has said "if". This slide shows the other ways English says the same thing, so that you can find the two parts even when the word "if" never appears.

**"All", "every", "anyone who".** "All whales are mammals" is a claim about groups, the kind you drew in unit 4. But it can be said as an "if" about any single thing: if something is a whale, it is a mammal. The group named after "all" becomes the if-part. "Anyone with a ticket can board" works the same way: if someone has a ticket, they can board.

**"Whenever", "when".** "Whenever the bell rings, class is over" is if the bell rings, class is over. "Whenever" just adds "every time".

**"No one… without…".** This one turns around. "No one gets in without a ticket" does not say that a ticket gets you in. It says that getting in requires a ticket: if someone gets in, they have a ticket. Getting in is the if-part. Check it by asking what the sentence rules out: someone who got in and has no ticket. That is the if-part true and the then-part false.

**"Unless".** "The match is off unless the rain stops" means: if the rain does not stop, the match is off. "Unless" means "if not", and the "not" goes on the statement that follows "unless". That statement, with its "not", is the if-part.

Two more ways of saying "if" are still to come: "only if", near the end of the lecture, and "not until", on the theory-test slide. Each will be turned into a plain "if… then" before anything else is done with it. That is the first step with every conditional: say it as "if… then", then name the two parts.

Note: One row at a time if you like; the table is there from the start. The tricky rows are "no one… without" and "unless": ask "what does the sentence rule out?" (the if-part true and the then-part false) as a check. Whales are 4B's example; the others are written for the course. "Only if" is left for its own slide, because it needs necessary and sufficient.

---

## Try it: find the two parts

<!-- outcome: 1 practice -->

<!-- .slide: class="compact" -->

Do: Say each one as "if… then". Then write its if-part and its then-part, each as a short statement of its own.

Q: *Encanto.* "Whenever Pepa is upset, a rain cloud forms over her head."

Q: *Avatar: The Last Airbender.* "Zuko can't bend fire if the sun is in eclipse."

Q: *Percy Jackson.* "Anyone who is a satyr has the legs of a goat."

Q: *Frozen.* "Arendelle will stay frozen unless Elsa ends the winter."

Reading:
This practice uses the last three slides: the two parts, the then-part that comes first, and the hidden "ifs". The four sentences come from this unit's practice world, stories whose magic follows clear rules. In the film *Encanto*, each member of the Madrigal family has a magic gift, and Pepa's mood controls the weather around her. In the cartoon series *Avatar: The Last Airbender*, some people can "bend" (control) one of the four elements; Zuko is a firebender, and firebenders lose their power while the sun is in eclipse. In the *Percy Jackson* books, the creatures of Greek myth are real; a satyr is half man, half goat. In the film *Frozen*, Queen Elsa's ice magic accidentally traps her kingdom, Arendelle, in winter. Do all four before reading on.

(1) If Pepa is upset, a rain cloud forms over her head. **If-part:** Pepa is upset. **Then-part:** a rain cloud forms over her head. "Whenever" is an "if" with "every time" added.

(2) If the sun is in eclipse, Zuko can't bend fire. **If-part:** the sun is in eclipse. **Then-part:** Zuko can't bend fire. The then-part comes first in the sentence; the if-part is what comes straight after "if". The "not" in "can't" belongs to the then-part.

(3) If someone is a satyr, they have the legs of a goat. **If-part:** someone is a satyr. **Then-part:** they have the legs of a goat. "Anyone who" works like "all".

(4) If Elsa does not end the winter, Arendelle will stay frozen. **If-part:** Elsa does not end the winter. **Then-part:** Arendelle stays frozen. "Unless" means "if not", and the "not" goes on what follows "unless".

Note: Four minutes. All four written for the course; facts recorded in `course/worlds.yaml` (Pepa's weather, Zuko and the eclipse, satyrs, the eternal winter). Nobody needs to have seen any of them: the Reading gives the set-up. Watch item 2 (the then-part first) and item 4 (where the "not" goes).

---

## Two patterns that guarantee

<!-- outcome: 2 teach -->

| | **Affirming the if-part** *(modus ponens)* | **Denying the then-part** *(modus tollens)* |
|---|---|---|
| **Premise 1** | If P then Q. | If P then Q. |
| **Premise 2** | P. *(yes to the if-part)* | Not Q. *(no to the then-part)* |
| **So** | Q. | Not P. |

Each pattern is named for what its **second premise** does. Both are **valid**: whatever P and Q are, true premises give a true conclusion.

Reading:
You can now find the two parts of any "if". This slide starts the second outcome: the patterns that arguments with an "if" have. Most such arguments have two premises: the conditional itself, and a second premise that says something about one of its parts. The pattern is named for what that second premise does. To **affirm** a statement is to say yes to it, that it is true; to **deny** it is to say no, that it is false.

**Affirming the if-part.** The second premise says the if-part is true: if P then Q; P; so Q. If snow means the game is off, and it is snowing, the game is off. (Logic books call this pattern *modus ponens*, Latin for "the way of putting forward".)

**Denying the then-part.** The second premise says the then-part is false: if P then Q; not Q; so not P. If snow means the game is off, and the game is not off, it did not snow. Think about why. If it had snowed, the game would be off. It isn't off. So it can't have snowed. (Logic books call this *modus tollens*, "the way of taking away".)

Both patterns are **valid**: their form guarantees the conclusion, whatever the content. Remember from 4B that validity belongs to the form. Put any statements you like in place of P and Q; if the premises come out true, so does the conclusion, every time. Later in the lecture the table of cases will show why, by checking every possibility. For now, the next two slides show each pattern at work on an everyday argument, with the form pulled out step by step as in 4B.

Note: Text-only in effect: a table of two forms. Read each column top to bottom, with the snow example aloud. The standard names appear here once, in brackets; say them once and move on. Board: "YES TO THE IF-PART: VALID. NO TO THE THEN-PART: VALID." The two invalid ones come later, beside these, on "Four patterns, two look-alikes".

---

## Worked example: affirming the if-part

<!-- outcome: 2 model -->

<!-- .slide: class="compact" -->

> "If the grant covers at least half the cost of a heat pump, we'll replace our old boiler this summer. The grant covers at least half the cost. So we'll replace the boiler this summer."

```form
P: the grant covers at least half the cost | the grant does not cover at least half the cost
Q: we replace the boiler this summer | we do not replace the boiler this summer
form: If P then Q | P | so: Q
tidy: If [P: the grant covers at least half the cost], then [Q: we'll replace the boiler this summer] | [P: The grant covers at least half the cost] | So [Q: we'll replace the boiler this summer]
```

<p class="fragment" data-fragment-index="3"><strong>What this shows:</strong> the second premise says yes to the if-part, so the step is valid. To doubt the conclusion, you would have to doubt a premise.</p>

Reading:
The last slide gave the two valid patterns. This slide shows the first one in an ordinary argument, with its form found by the steps you learned in 4B. A household has had a home-energy survey and is deciding whether to replace its old gas boiler with a heat pump, which heats a house with electricity. They have agreed on a plan, and they reason from it.

**Read it plainly.** Two premises and a conclusion. The first premise is a conditional; the second says something about one of its parts.

**Find the content** (click 1). The content is two whole statements: "the grant covers at least half the cost" (P) and "we replace the boiler this summer" (Q). Each is named one way: "we'll replace our old boiler this summer" and "we'll replace the boiler this summer" are the same statement, Q. The logical words, highlighted, are *if*, *then* and *so*.

**Keep the logical words and put in the letters** (click 2). If P then Q; P; so Q. The second premise says yes to the if-part. That is **affirming the if-part**.

The pattern is valid, so if both premises are true, the conclusion is true: there is no possible case in which they are true and it is false. That moves any doubt onto the premises. Is the second premise true? That is a question for the installer's figures. Is the first? It is a plan they agreed on, so it is true if they stick to it. The step itself is beyond question.

What this shows: the grant argument says yes to its if-part, so its step is valid. If both premises are true, they will replace the boiler this summer; anyone who doubts that has to doubt a premise, not the step.

Note: The argument is on the slide plain first; the grid's clicks reveal "Logical words marked", then "The form", then the takeaway. No third column: for a valid form, no new content can give true premises and a false conclusion, and showing one filling with a true conclusion would prove nothing (4B, "What the method can and cannot show"). Adapted from pool u05-cw-heat-pump-grant (course-written; the couple and the installer's sixty percent are left out so the first worked example has the pattern's difficulty and no other). Nobody is quoted.

---

## Worked example: denying the then-part

<!-- outcome: 2 model -->

<!-- .slide: class="compact" -->

> "If my suitcase had been loaded onto my flight, the app would show it scanned at the gate. The app shows no gate scan. So my suitcase was not loaded onto my flight."

Same two steps. New: the second premise is a "not".

```form
P: my suitcase was loaded onto my flight | my suitcase was not loaded onto my flight
Q: the app shows a gate scan | the app shows no gate scan
form: If P then Q | Not Q | so: Not P
tidy: If [P: my suitcase had been loaded onto my flight], then [Q: the app would show a gate scan] | [Q: The app shows no gate scan] | So [P: my suitcase was not loaded onto my flight]
```

<p class="fragment" data-fragment-index="3"><strong>What this shows:</strong> the second premise says no to the then-part, so the step is valid: if both premises are true, the bag never left.</p>

Reading:
The grant argument said yes to its if-part. This one says no to its then-part, the second valid pattern. The steps for finding the form are the same; what is new is that the second premise and the conclusion each carry a "not". A traveler has landed without a suitcase, and the airline's app says it is "on its way". The traveler reasons from the app's own records.

**Find the content** (click 1). Two statements: "my suitcase was loaded onto my flight" (P) and "the app shows a gate scan" (Q). Name each one way. "The app shows no gate scan" is not a new statement: it is Q with a "not", the denial of Q. "My suitcase was not loaded" is the denial of P. In the grid, a statement with a "not" shows as "not Q" or "not P".

**Keep the logical words and put in the letters** (click 2). If P then Q; not Q; so not P. The second premise says no to the then-part. That is **denying the then-part**.

Why does it guarantee the conclusion? Suppose the suitcase had been loaded. Then, by the first premise, the app would show a gate scan. But it shows none. So the suitcase cannot have been loaded. There is no case left in which both premises are true and the conclusion false.

Notice what the traveler can do with this. The airline says the bag is on its way; the traveler's argument, if its premises are true, shows that it never left the departure airport, so the search should start there.

What this shows: the lost-bag argument says no to its then-part, so its step is valid. If both premises are true, the suitcase was not loaded onto the flight, and anyone who disagrees has to question a premise.

Note: The argument is on the slide plain first; the grid's clicks reveal its columns, then the takeaway. Adapted from pool u05-cw-lost-luggage (course-written; set in no named city). The "Same two steps. New:" line is the slide's link to the grant argument. The premises are questioned on "Checking the 'if' premise itself".

---

## An "if" can hide a whole argument

<!-- outcome: 1 model -->
<!-- outcome: 2 model -->

<!-- .slide: class="compact" -->

IMAGE: A single dark leather glove lying on a table, flat cartoon style like the unit 4 stickers | generate (u05 picture sheet): glove.png

> If Christ has not risen, vain then is our preaching, vain too is your faith

<p class="credit">Paul, 1 Corinthians 15:14, quoted in Salmon [@salmon-2013, ch. 8]</p>

**In plain words:** if Christ did not rise, our preaching and faith are empty.

> If it doesn't fit, you must acquit.

<p class="credit">On a glove: defense lawyer Johnnie Cochran [@cochran-1995]</p>

<div class="fragment" data-fragment-index="1">

| | Unstated premise | Unstated conclusion | Pattern |
|---|---|---|---|
| **Paul** | They are not empty. | Christ has risen. | denying the then-part |
| **Cochran** | The glove doesn't fit. | You must acquit. | affirming the if-part |

</div>

<p class="fragment" data-fragment-index="2"><strong>What this shows:</strong> a single "if" can carry a whole argument.</p>

Reading:
The last two slides gave arguments with both premises and the conclusion stated. In real speech a conditional often stands alone, and the rest of the argument is left for the listener to supply. This is the skill from lecture 2B, unstated premises, applied to an "if". The philosopher Merrilee Salmon, in her logic textbook, gives an example from a letter of Paul, one of the first Christian writers, to the church at Corinth. Its old wording means: if Christ did not rise from the dead, our preaching is empty and so is your faith.

Paul states only the conditional. But he is plainly arguing, and Salmon says the argument is meant to be read as denying the then-part. Supply what is unstated (click 1, first row). The second premise: our preaching and your faith are *not* empty. So the if-part must be false: it is not the case that Christ has not risen. Two "nots" cancel: Christ has risen. Paul's readers believed the second premise, so he did not need to say it, and the conclusion was the very thing he wanted them to hold on to.

The second example is a courtroom slogan. In the 1995 murder trial of O. J. Simpson, a bloody glove had been found, and when the accused tried it on in court it appeared not to fit. His lawyer, Johnnie Cochran, summed up for the jury in a rhyme. Supplied (second row): the glove doesn't fit; so you must acquit. That is affirming the if-part. The rhyme makes the conditional memorable and leaves the jury to supply the second premise, which is the very thing the prosecution disputed.

Whichever pattern it is, the unstated premise is where to look first. Paul's skeptics deny that the faith is not empty; the prosecution denied that the glove did not fit.

What this shows: a single "if" can carry a whole argument. Paul's is denying the then-part, with its second premise and conclusion unstated; Cochran's is affirming the if-part, with the same two parts unstated. Supplying them shows what a critic would have to deny.

Note: Two clicks: the table of what is unstated, then the takeaway. A table rather than two standard forms keeps the slide readable; written out, Paul's is: (1) If Christ has not risen, our preaching and faith are empty. (2, unstated) They are not empty. So, (unstated) Christ has risen. Paul's words as given in pool u05-paul-resurrection, checked: text, against Salmon, *Introduction to Logic and Critical Thinking*, 6th ed. (2013), ch. 8, p. 312, where Salmon gives the reference as I Corinthians 15:14 and says Paul "intends the argument to be interpreted in the form of denying the consequent"; Salmon's translation, not the King James. The date of the letter (about AD 55) is from memory: check. Cochran's line as given in pool u05-cochran-glove, checked: page, against Wikiquote ("Johnnie Cochran", listed as said during the trial); the trial year, the glove and its not seeming to fit are from memory and the pool's context: check before adding detail. Do not take a side on the verdict. "Two nots cancel" is the only new move: if-part "Christ has not risen"; its denial "Christ has risen". The glove sticker is an object (a wanted picture). Living people are never drawn; Cochran died in 2005.

---

## Checking the "if" premise itself

<!-- outcome: 2 teach -->

- A valid pattern guarantees its conclusion **only if the premises are true**.
- To doubt an "if", look for a case with the **if-part true and the then-part false**.

| The "if" premise | A case that would break it | How likely? |
|---|---|---|
| The lost-bag argument: if the suitcase was loaded, the app shows a gate scan. | Loaded, but the scanner missed its tag. | Unlikely: every other bag on that flight shows the scan. |
| The grant argument: if the grant covers half, we replace the boiler. | It covers half, and they change their minds. | Up to them: the premise is their plan. |

Reading:
The patterns on the last slides are valid, but valid is not the same as true. A valid step guarantees its conclusion only if its premises are true (lecture 1A's second question; 4A's word for valid with true premises is **sound**). So once you know an argument with an "if" is valid, the next question is whether its premises are true, and the premise most worth checking is usually the conditional itself.

Here is how to check it. A conditional says that whenever the if-part is true, the then-part is true. So it is broken by one kind of case only: **the if-part true and the then-part false**. To doubt an "if", look for such a case, and ask how likely it is.

Try it on the lost-bag argument. Its conditional: if the suitcase was loaded onto the flight, the app would show a gate scan. A case that would break it: the suitcase was loaded, but the scanner missed its tag. Is that likely? The traveler has an answer ready: every other bag on that flight shows the scan, so the scanners were working. That makes the conditional well supported, though not certain.

Now the grant argument. Its conditional, "if the grant covers half, we'll replace the boiler", is not a claim about how the world works but a plan. A case that would break it: the grant covers half, and they change their minds. Whether that happens is up to them. If they keep to their plan, the premise is true.

This one rule, that an "if" is broken only by the if-part true and the then-part false, is the most important idea in the lecture. It will return as the first rule of the table of cases.

Note: The rule is in two bullets, then the table applies it to the two worked arguments by subject. The lost-bag support (every other bag shows the scan) is from pool u05-cw-lost-luggage. Unit 5B uses the same move to test an either-or premise ("look for a case where neither option holds"), so say the rule slowly. If a student asks about an "if" with a false if-part ("if pigs fly…"): this course does not treat those; say that such a conditional is not broken by any case where pigs do not fly.

---

## Try it: name the pattern, supply what is unstated

<!-- outcome: 2 practice -->

<!-- .slide: class="compact" -->

Do: Name the pattern: affirming the if-part or denying the then-part. Then write the whole argument in standard form, marking what is unstated.

Q: *Encanto.* "If anyone in the house had whispered about the cracks, Dolores would have heard it. And Dolores heard nothing."

Q: *Percy Jackson.* "If that boy is a mortal, the Mist will hide the monster from him. And he is a mortal."

Q: *Frozen.* "If Elsa meant to harm Arendelle, she would have stayed and fought."

Reading:
This practice uses the two valid patterns and the skill from the Paul slide: supplying what is unstated. In *Encanto*, cracks are appearing in the Madrigals' magic house, and Mirabel is trying to find out why; her cousin Dolores has the gift of hearing everything, even a whisper across town. In the *Percy Jackson* books, a magic called the Mist hides monsters from ordinary mortals, who see something harmless instead. In *Frozen*, when her powers are revealed, Elsa runs away to the mountains alone instead of staying to fight. Do all three before reading on.

(1) **Denying the then-part.** If anyone in the house had whispered about the cracks, Dolores would have heard it. Dolores did not hear anyone whisper about the cracks. So, (unstated) nobody in the house whispered about the cracks. Only the conclusion is unstated. "Heard nothing" is the denial of the then-part.

(2) **Affirming the if-part.** If that boy is a mortal, the Mist will hide the monster from him. He is a mortal. So, (unstated) the Mist will hide the monster from him. Again only the conclusion is unstated.

(3) **Denying the then-part,** with both the second premise and the conclusion unstated, like Paul's. If Elsa meant to harm Arendelle, she would have stayed and fought. (Unstated) She did not stay and fight: she ran to the mountains. So, (unstated) she did not mean to harm Arendelle. The step is valid. Whether the first premise is true is another matter: could someone mean harm and still run? That is the check from the last slide.

Note: Five minutes. All three written for the course; facts recorded in `course/worlds.yaml` (Dolores's hearing and the cracks, the Mist, Elsa's flight). Item 3 is the hard one: two parts unstated, as in Paul's argument. Any reasonable wording of the supplied parts earns credit.

---

## Four patterns, two look-alikes

<!-- outcome: 2 teach -->
<!-- outcome: 3 teach -->

<!-- .slide: class="compact" -->

Premise 1 is always "If P then Q". What does premise 2 do?

| Premise 2 says… | to the **if-part** | to the **then-part** |
|---|---|---|
| **yes** | **Affirming the if-part.** P. So Q. **Valid.** | Affirming the then-part *(affirming the consequent)*. Q. So P. **Invalid.** |
| **no** | Denying the if-part *(denying the antecedent)*. Not P. So not Q. **Invalid.** | **Denying the then-part.** Not Q. So not P. **Valid.** |

The two look-alikes run the "if" **backwards**.

Reading:
You have seen the two valid patterns and practiced them. This slide adds the two that imitate them, so that all four sit side by side. Every one starts from the same first premise, "if P then Q". The second premise can say yes or no, and it can be about the if-part or about the then-part. That makes four patterns, one in each cell.

On the diagonal from top left to bottom right are the two you know: yes to the if-part, no to the then-part. Both valid. In the other two cells are the **look-alikes**. **Affirming the then-part** says yes to the then-part: if P then Q; Q; so P. **Denying the if-part** says no to the if-part: if P then Q; not P; so not Q. (Their standard names, *affirming the consequent* and *denying the antecedent*, are in brackets.) Both are **invalid**: their premises can be true while their conclusion is false.

Why? Both treat the "if" as if it ran backwards. Affirming the then-part reasons from the then-part to the if-part, as though "if P then Q" also said "if Q then P". Denying the if-part reasons that without P there is no Q, as though P were the only way to get Q. But you know from the snow slide that an "if" says neither. "If it snows, the game is canceled. The game is canceled. So it snowed": invalid, because a storm could have canceled it. "If it snows, the game is canceled. It didn't snow. So the game is on": invalid, for the same reason.

To show that each is invalid, you need a counterexample, and you already have a method for finding one: 4B's method of counterexample. The next two slides use it.

Note: The 2×2 table is the slide; say the rule as "yes to the if-part, no to the then-part: valid; the other two: invalid". Standard names in brackets once. The snow examples are said in the Reading only. Common slip: students memorize "affirming is good, denying is bad". The table shows why that fails: one of each is valid.

---

## Worked example: affirming the then-part

<!-- outcome: 2 model -->
<!-- outcome: 3 model -->

<!-- .slide: class="compact" -->

> "If there were a leak under our road, all our water bills would go up. All our water bills have gone up. So there's a leak under our road."

4B's method: find the form, then **new content** that makes the premises plainly true.

```form
P: there is a leak under our road | there is no leak under our road
Q: all our water bills go up | not all our water bills go up
form: If P then Q | Q | so: P
tidy: If [P: there were a leak under our road], then [Q: all our water bills would go up] | [Q: All our water bills have gone up] | So [P: there's a leak under our road]
new: P: Bessie is a whale / Bessie is not a whale | Q: Bessie is a mammal / Bessie is not a mammal
truth: true | true | false
```

<p class="fragment" data-fragment-index="4"><strong>What this shows:</strong> the premises could be true with no leak (the water company raised its prices), so the step is invalid. It does not show there is no leak.</p>

Reading:
The last slide said the look-alikes are invalid. This slide shows it for the first of them, affirming the then-part, with the method of counterexample you learned in 4B: find the form, then fill it with new content that makes the premises plainly true and the conclusion plainly false. A neighbor has posted a warning on a community app.

**Find the form** (clicks 1 and 2). The content is two statements: "there is a leak under our road" (P) and "all our water bills go up" (Q). Keep the logical words: if P then Q; Q; so P. The second premise says yes to the then-part: **affirming the then-part**.

**Fill in new content** (click 3). Use content everyone can judge, with no exceptions, the filling 4B used: P is "Bessie is a whale" and Q is "Bessie is a mammal", where Bessie is a cow. "If Bessie is a whale, Bessie is a mammal": true, because every whale is a mammal. "Bessie is a mammal": true; she is a cow. "So Bessie is a whale": plainly false. True premises, false conclusion: a **counterexample to the form**. So the form gives no guarantee, and neither does the water-bill argument.

What went wrong is easy to see once the form is out. The then-part can come true in other ways. Being a mammal is not only for whales, and rising bills are not only caused by leaks: the water company may have raised its prices for everyone, or a hot summer may have had everyone watering gardens. The argument reasons backwards from an effect to one possible cause.

What this shows: the water-bill argument's premises could both be true with no leak at all (say, the water company raised its prices), so they do not guarantee a leak: the step is invalid. It does not show that there is no leak. There may be one, and calling the water company is a sensible next step.

Note: The argument is on the slide plain first; the grid's clicks: logical words marked, the form, the counterexample with its true/false tags, then the takeaway. Adapted from pool u05-cw-water-bills-leak (course-written, set on an American street; "quarter" dropped). Bessie is 4B's filling, unregistered. Ask "what else could make every bill go up?" before click 3; the story and the new content are two ways to the same point.

---

## Worked example: denying the if-part

<!-- outcome: 2 model -->
<!-- outcome: 3 model -->

<!-- .slide: class="compact" -->

> "If I study law, I'll get a well-paid job. I'm not going to study law. So I won't get a well-paid job."

Same method. New: the second premise says no to the **if-part**, and the same counterexample works.

```form
P: I study law | I do not study law
Q: I get a well-paid job | I do not get a well-paid job
form: If P then Q | Not P | so: Not Q
tidy: If [P: I study law], then [Q: I'll get a well-paid job] | [P: I'm not going to study law] | So [Q: I won't get a well-paid job]
new: P: Bessie is a whale / Bessie is not a whale | Q: Bessie is a mammal / Bessie is not a mammal
truth: true | true | false
```

<p class="fragment" data-fragment-index="4"><strong>What this shows:</strong> a history graduate could still get a well-paid job, so the step is invalid. It does not show that studying history pays well.</p>

Reading:
The water-bill argument said yes to its then-part. This one says no to its if-part, the second look-alike. The method is the same; what is new is where the "not" goes, and the surprise that Bessie the cow breaks this form too. A student has been told by their parents that law leads to a well-paid job, but wants to study history, and draws a gloomy conclusion.

**Find the form** (clicks 1 and 2). The content is "I study law" (P) and "I get a well-paid job" (Q). "I'm not going to study law" is the denial of P; "I won't get a well-paid job" is the denial of Q. With letters: if P then Q; not P; so not Q. The second premise says no to the if-part: **denying the if-part**.

**Fill in new content** (click 3). The same filling as before. "If Bessie is a whale, Bessie is a mammal": true. "Bessie is not a whale": true. "So Bessie is not a mammal": false. A counterexample to the form.

Why does one filling break both look-alikes? Because Bessie is the case that both of them overlook: the if-part false and the then-part true. She is not a whale, and she is a mammal anyway. Affirming the then-part forgets that you can have the then-part without the if-part; denying the if-part forgets the very same thing. The law degree is one road to a well-paid job, not the only one. The table of cases, later, will show this case as one row of a table.

What this shows: the law-degree argument's premises could both be true while the student, with a history degree, gets a well-paid job, so its step is invalid. It does not show that a history degree pays well; it shows only that the parents' "if" says nothing about history graduates.

Note: The argument is on the slide plain first; the grid's clicks reveal its columns, then the takeaway. Adapted from pool u05-cw-law-degree-antecedent (course-written; the careers adviser and the parents' voices are reduced to the argument). Point out that the third column's content is the same as on the last slide: the case "not a whale, still a mammal" breaks both look-alikes. That case returns as case 3 of every table.

---

## Semmelweis answered

<!-- outcome: 2 model -->

<!-- .slide: class="compact" -->

<img class="sticker" src="deck-images/u01/wash-basin.png" alt="A wash basin, jug and towel">

```passage marks=off
Semmelweis's test, set out: If the fever is carried on the students' hands, washing will cut the deaths. The deaths fell. So the fever is carried on their hands.
```

<div class="fragment" data-fragment-index="1">

| | Pattern | What it shows |
|---|---|---|
| **The deaths fell** | affirming the then-part | not proof; but real **support** |
| **Had they not fallen** | denying the then-part | **valid**: a refutation |

</div>

<div class="fragment" data-fragment-index="2">

> …the favorable outcome of a test … does not prove the hypothesis to be true.

<p class="credit">Carl Hempel [@hempel-1966, ch. 2]</p>

**In plain words:** a test that comes out as predicted does not prove the idea.

</div>

<p class="fragment" data-fragment-index="3"><strong>What this shows:</strong> the fall in deaths supported Semmelweis's idea but could not prove it; a failed prediction would have refuted it.</p>

Reading:
Now you can answer the question from the start of the lecture. You have the four patterns, and Semmelweis's reasoning has one of them. Set out, it runs: if the fever is carried on the students' hands, then washing will cut the deaths; the deaths fell; so the fever is carried on their hands. The second premise says yes to the then-part. That is **affirming the then-part**, the pattern you just showed invalid.

So the fall in deaths did not *prove* Semmelweis right (click 1, first row). The philosopher of science Carl Hempel, who told Semmelweis's story to show how scientists test ideas, puts it this way (click 2): "the favorable outcome of a test … does not prove the hypothesis to be true". A **hypothesis** is an idea put forward to be tested. In plain words: a test that comes out as predicted does not prove the idea behind it. And Hempel points out that Semmelweis's first idea was in fact incomplete. He had said the cause was matter from corpses alone; later cases showed that "putrid matter" from living patients could cause the fever too. His premises were true, and his conclusion, as he first stated it, was not quite right. That is exactly what an invalid pattern allows.

But do not conclude that the test was worthless. Hempel says the opposite: a test that could have failed and did not gives a hypothesis real support, though not proof. In unit 4's words, affirming the then-part is no guarantee, but it can be good **inductive** evidence, the more so when no rival idea predicts the same result. Unit 10 shows how to weigh such rivals.

Now the second row. Suppose the deaths had *not* fallen. Then the reasoning would run: if the idea is right, washing will cut the deaths; the deaths did not fall; so the idea is wrong. That is **denying the then-part**, which is valid. This is how Semmelweis rejected his rivals in 1B: he moved the priest, the deaths did not change, so the priest was not the cause. Hempel sets out that pattern too, and adds that "any argument of this form, called modus tollens in logic, is deductively valid". This is the point from 4B about the swans, now explained by form: confirming results cannot prove a hypothesis, while one failed prediction can refute it.

What this shows: the fall in deaths was affirming the then-part, so it supported Semmelweis's idea without proving it; a failed prediction would have been denying the then-part, a valid refutation.

Note: Three clicks: the table, Hempel's sentence, the takeaway. The argument is on the slide plain first (our setting-out of 1B's reasoning, not a quotation). Hempel's sentence as given in pool u05-hempel-affirming-consequent (checked: text, against Hempel's chapter reprinted in Cahn, *Exploring Philosophy*, 6th ed., p. 65, where the full sentence is "Thus, the favorable outcome of a test, that is, the fact that a test implication inferred from a hypothesis is found to be true, does not prove the hypothesis to be true"; the slide shortens it with ellipses). The "modus tollens" sentence in the Reading is pool u05-hempel-modus-tollens (checked: text, Cahn p. 64). That Semmelweis later widened his idea to "putrid matter derived from living organisms", and that a set of favorable tests gives "some support", are both in the same reprint (pp. 63 and 65); Hempel's chapter is ch. 2, sect. 2 of *Philosophy of Natural Science* (chapter number from the reprint's heading and memory: check against the book). Hempel (1905–1997), German-born American philosopher: from memory, check. Go back to the answers collected at the start: "yes" was half right (it was good evidence), "no" was half right (it was not proof). Popper's swans are a 4B callback, said here without the name.

---

## The same mistake in a cartoon

<!-- outcome: 2 model -->
<!-- outcome: 3 model -->

<!-- .slide: class="compact" -->

In *The Simpsons*, one bear wanders into town. The town pays for a Bear Patrol, and no bears come back. Homer is sure it works; Lisa answers with a rock she says keeps tigers away.

```form
P: the Bear Patrol works | the Bear Patrol does not work
Q: we see no bears | we see bears
form: If P then Q | Q | so: P
tidy: If [P: the patrol works], then [Q: we see no bears] | [Q: We see no bears] | So [P: the patrol works]
new: P: this rock keeps tigers away / this rock does not keep tigers away | Q: we see no tigers / we see tigers
truth: true | true | false
```

<p class="fragment" data-fragment-index="4"><strong>What this shows:</strong> Lisa's rock is new content in the same form, so Homer's step is invalid. It does not show the patrol is useless.</p>

Reading:
Semmelweis's reasoning was serious science. This slide shows the same pattern in a joke, from an example you met in lecture 2B, so you can see how the pattern can be answered in plain talk. In the cartoon *The Simpsons*, a single bear wanders into the town of Springfield. Nobody is hurt, but the town panics and pays for an expensive Bear Patrol. No more bears appear, and Homer Simpson takes this as proof that the patrol works. His daughter Lisa picks up a rock and says it keeps tigers away: after all, there are no tigers around. The words here are our paraphrase; nothing is quoted.

In 2B you supplied Homer's unstated premise. Now find his form (clicks 1 and 2). Homer's reasoning, set out: if the patrol works, we will see no bears; we see no bears; so the patrol works. With letters: if P then Q; Q; so P. **Affirming the then-part**, the water-bill pattern.

Lisa's rock is the third column (click 3). It is the method of counterexample, done by a child in a cartoon: keep the form, change the content. If this rock keeps tigers away, we will see no tigers: fair enough. We see no tigers: true. So this rock keeps tigers away: plainly false. Homer does not get the point, which is the joke. But the rock shows that the pattern can carry true premises to a false conclusion. No bears would be seen whether or not the patrol worked, because bears hardly ever come to town in the first place. That is the case the pattern overlooks again: the if-part false and the then-part true.

What this shows: Lisa's rock fills Homer's form with new content and gets true premises and a false conclusion, so Homer's step is invalid. It does not show that the Bear Patrol is useless, only that "no bears" is no proof that it works.

Note: The set-up is on the slide in plain words before the grid; the grid's clicks reveal its columns (the third is Lisa's rock), then the takeaway. Described from *The Simpsons*, "Much Apu About Nothing" (1996) [@simpsons-1996], pool u05-simpsons-bear-patrol (checked: page against the Wikipedia plot summary); nothing is quoted, and no character is drawn. A callback from 2B, where the same episode taught unstated premises; registered with `also: ['05a']`. The tiger rock's "if" is our wording. Say once that the cartoon gives a counterexample by new content in ordinary talk, exactly 4B's "that's like saying a cow is a whale".

---

## Try it: name the pattern

<!-- outcome: 2 practice -->
<!-- outcome: 3 practice -->

<!-- .slide: class="compact" -->

Do: Name the pattern; valid or invalid? For an invalid one, give a counterexample with new content.

Q: *Avatar.* "If someone is the Avatar, they can bend more than one element. Aang can. So he's the Avatar."

Q: *Encanto.* "If Mirabel had received a gift, she would have her own magic door. She has no magic door. So she did not receive a gift."

Q: *Percy Jackson.* "If a monster is struck with celestial bronze, it crumbles to dust. That one wasn't. So it won't crumble."

Q: *Frozen.* "If Elsa takes off her gloves, her powers will show. She has taken off her gloves. So her powers will show."

Reading:
This practice mixes all four patterns, as on "Four patterns, two look-alikes". In *Avatar: The Last Airbender*, most benders control one element, but the Avatar can learn all four; Aang is the Avatar, and Sokka is a friend who cannot bend at all. In *Encanto*, each Madrigal who receives a gift also gets a magic door with their picture on it; Abuela is the grandmother, and her granddaughter Mirabel received no gift. In the *Percy Jackson* books, celestial bronze is a metal that kills monsters, which crumble to dust; Grover is a satyr. In *Frozen*, Elsa wears gloves to keep her ice powers hidden; Anna is her sister. Decide on all four before reading on.

(1) **Affirming the then-part: invalid,** even though its conclusion is true: Aang is the Avatar. A counterexample: if Bessie is a whale, Bessie is a mammal; Bessie is a mammal; so Bessie is a whale. An invalid step with a true conclusion is still invalid: the premises did not guarantee it. Sokka could know it some other way.

(2) **Denying the then-part: valid.** If she had a gift, she would have a door; no door; so no gift.

(3) **Denying the if-part: invalid.** Bessie works again: if Bessie is a whale, Bessie is a mammal; Bessie is not a whale; so Bessie is not a mammal. Grover's "if" says what celestial bronze does, not that it is the only thing that destroys a monster.

(4) **Affirming the if-part: valid.** Whether the first premise is true (do her powers always show without gloves?) is a separate question.

Note: Six minutes. All four written for the course; facts recorded in `course/worlds.yaml` (the Avatar and the four elements, Sokka a non-bender; the Madrigal doors and Mirabel; celestial bronze; Elsa's gloves). Item 1 is there on purpose: students say "valid, because it's true". Point to the table on the next slides: the conclusion of an invalid step can be true.

---

## List the cases

<!-- outcome: 3 teach -->

<!-- .slide: class="compact" -->

IMAGE: Two hands shaking over a dinner plate and a pencil, flat cartoon style | generate (u05 picture sheet): promise-handshake.png

> "If you pass, I'll buy you dinner."

```cases
P: you pass | you do not pass
Q: I buy you dinner | I do not buy you dinner
premises: If P then Q "If you pass, I'll buy you dinner" @1
rule: on
```

<p class="fragment" data-fragment-index="2"><strong>What this shows:</strong> the promise is broken in one case only, you pass and no dinner. An "if" rules out exactly one case: if-part true, then-part false.</p>

Reading:
You can now show a pattern invalid with new content. But that method has a limit you met in 4B: it can show that a form is invalid, never that it is valid, because failing to find a counterexample proves nothing. For arguments about groups, the Venn diagram fixed that by looking at every possibility at once. This slide starts the tool that does the same for arguments with "if": the **table of cases**. It begins with one idea, and a promise makes it easy to see.

Someone says to a friend, "If you pass, I'll buy you dinner." Two statements: "you pass" (P) and "I buy you dinner" (Q). Each can be true or false, so there are four ways things could turn out, four **cases**: 1, you pass and I buy dinner; 2, you pass and I don't; 3, you don't pass and I buy dinner anyway; 4, you don't pass and I don't.

In which case is the promise broken (click 1)? Not case 1: promise kept. Not case 4: you didn't pass, so I owed you nothing. Not case 3 either: buying dinner for someone who didn't pass is kind, and it breaks no promise. The only way to break the promise is case 2: you pass, and I don't buy you dinner. So the promise **rules out** case 2, and only case 2.

That is true of every "if". A conditional "if P then Q" rules out exactly one case: **the if-part true and the then-part false**. It is the rule from "Checking the 'if' premise itself", now written as a row of a table. Everything else in this part of the lecture follows from it.

What this shows: the promise "if you pass, I'll buy you dinner" is broken in one case only: you pass and I don't buy dinner. In general, "if P then Q" rules out exactly one case, P true and Q false, and leaves the other three open.

Note: One click strikes out case 2; the next shows the takeaway. The table is computed by the `cases` block (`rule: on`). Ask for a show of hands on each row before the click: "is the promise broken here?" Case 3 always gets debate. The answer that settles it: did I break my word? No. A promise is the outline's example (written for the course; the handshake is a wanted picture). This rule is the unit's one big idea: write it on the board and leave it.

---

## The table of cases in three steps

<!-- outcome: 3 teach -->

1. **List the cases.** Two statements give four: both true; only the first; only the second; neither.
2. **Cross out.** Each premise crosses out the cases it rules out.
3. **Look.** Is the conclusion true in every case left? Then **valid**. A case left with the conclusion false is a **counterexample**: **invalid**.

| Venn diagram (unit 4) | Table of cases (unit 5) |
|---|---|
| a region for each kind of thing | a row for each case |
| shade what a premise rules out | cross out what a premise rules out |
| is the conclusion in the picture? | is the conclusion true in every case left? |

Reading:
The last slide showed what one premise does: it rules out some cases. This slide turns that into a procedure for a whole argument, in three steps. A table that lists every case is called a **table of cases** (logic books call it a *truth table*).

**Step 1: list the cases.** With two statements, P and Q, there are four: both true; P true and Q false; P false and Q true; both false. The tables in this course always list them in that order, numbered 1 to 4, and say each case in words.

**Step 2: cross out.** Take each premise in turn and cross out the cases it rules out. You know the rule for an "if": it rules out the one case with the if-part true and the then-part false. A plain statement, such as "P", rules out the cases where P is false. A denial, "not P", rules out the cases where P is true. Once a case is crossed out it stays out: the premises together leave only the cases none of them rules out.

**Step 3: look.** Look at the cases left and ask whether the conclusion is true in every one. If it is, there is no possible case with all the premises true and the conclusion false, and the argument is **valid**. If a case is left in which the conclusion is false, that case is a **counterexample**, and the argument is **invalid**.

This is the job the Venn diagram did in unit 4, and the table at the bottom of the slide matches them step for step. You met a table like this once in 4B, written for the bake-sale argument, as a bridge to this unit. Its great advantage is the same as the diagram's: it checks every case, so it can show that an argument is valid, which the method of counterexample never could. The next four slides use it on the four patterns.

Note: A rule slide: the three steps, then the comparison with the Venn diagram. Say the three verbs aloud: list, cross out, look. "Truth table" appears once in brackets and in key terms; the course says "table of cases". In class, have students copy the three steps beside the promise rule.

---

## Worked table: affirming the if-part

<!-- outcome: 3 model -->

<!-- .slide: class="compact" -->

> The grant argument: "If the grant covers half, we'll replace the boiler. It covers half. So we will."

```cases
P: the grant covers half | the grant covers less than half
Q: we replace the boiler | we keep the old boiler
premises: If P then Q "If the grant covers half, we'll replace the boiler" @1 | P "It covers half" @2
so: Q "So we'll replace the boiler" @3
```

<p class="fragment" data-fragment-index="4"><strong>What this shows:</strong> only case 1 is left, and the conclusion is true in it, so the grant argument is valid.</p>

Reading:
This slide runs the three steps on an argument you have already met, so you can see the table confirm what the form grid told you: the grant argument, which affirms its if-part. Its content is "the grant covers half" (P) and "we replace the boiler" (Q). (Here "half" is short for "at least half the cost".)

**List the cases.** Four rows: 1, the grant covers half and we replace the boiler; 2, it covers half and we keep the old boiler; 3, it covers less than half and we replace the boiler anyway; 4, it covers less and we keep the old one.

**Cross out** (clicks 1 and 2). Premise 1, the "if", rules out its one case: case 2, the grant covers half and we keep the old boiler. Premise 2, "the grant covers half", rules out the cases where the grant covers less than half: cases 3 and 4. Only case 1 is still possible.

**Look** (click 3). In case 1 the conclusion, "we replace the boiler", is true. It is true in every case left, because only one is left. So the argument is **valid**: there is no way for both premises to be true and the conclusion false.

Notice what the table adds. On the form-grid slide you were told that this pattern is valid. Here you can see why: between them, the two premises rule out every case except the one where the conclusion is true. That reasoning does not depend on grants or boilers. Put any statements in for P and Q and the same rows are crossed out, which is what it means for validity to belong to the form.

What this shows: the premises leave only case 1, and the conclusion is true in it, so the grant argument is valid. Affirming the if-part is valid for any content, because the same rows are crossed out every time.

Note: Three clicks fill the premise and conclusion columns; the fourth shows the takeaway. The argument is on the slide plain first (shortened from the worked example). The verdict line under the table is computed. Point at each crossed-out row and say which premise crossed it out.

---

## Worked table: denying the then-part

<!-- outcome: 3 model -->

<!-- .slide: class="compact" -->

> The lost-bag argument: "If my suitcase was loaded, the app shows a gate scan. It shows none. So it wasn't loaded."

Same three steps. New: "not Q" crosses out the cases where Q is true.

```cases
P: the bag was loaded | the bag was not loaded
Q: the app shows a scan | the app shows no scan
premises: If P then Q "If it was loaded, the app shows a gate scan" @1 | Not Q "It shows none" @2
so: Not P "So it wasn't loaded" @3
```

<p class="fragment" data-fragment-index="4"><strong>What this shows:</strong> only case 4 is left, and the conclusion is true in it, so the lost-bag argument is valid.</p>

Reading:
The grant table showed one valid pattern; this one checks the other, the lost-bag argument, which denies its then-part. The three steps are the same. What is new is a premise with a "not": it crosses out the cases where the statement without the "not" is true.

**List the cases.** P is "the bag was loaded"; Q is "the app shows a scan" (at the gate). The four cases: 1, loaded and scanned; 2, loaded and no scan; 3, not loaded and scanned; 4, not loaded and no scan.

**Cross out** (clicks 1 and 2). The "if" rules out case 2: loaded and no scan. "The app shows no gate scan" is "not Q", so it rules out the cases where Q is true: cases 1 and 3. Only case 4 is left.

**Look** (click 3). In case 4 the suitcase was not loaded, and the conclusion says exactly that. True in every case left: **valid**.

Compare the two valid tables. In each, the "if" crosses out case 2, and the second premise crosses out two more, leaving one case in which the conclusion is true. Affirming the if-part keeps case 1; denying the then-part keeps case 4. In both, the "if" is doing the real work: without it, case 2 would still be open, and in the lost-bag argument case 2 would be a counterexample (loaded, and no scan). That is why the "if" premise is the one worth checking, as you did on "Checking the 'if' premise itself".

What this shows: the premises leave only case 4, and the conclusion is true in it, so the lost-bag argument is valid. Denying the then-part is valid for any content, because the "if" and the "not" between them leave only the case where the if-part is false.

Note: Three clicks, then the takeaway. The argument is on the slide plain first. Say: "the 'not Q' premise crosses out every case where Q is true." If time is short, this slide can be left for the reading (Reference): the next two, with the invalid patterns, matter more.

---

## Worked table: affirming the then-part

<!-- outcome: 3 model -->

<!-- .slide: class="compact" -->

> The water-bill argument: "If there were a leak, all our bills would go up. They've all gone up. So there's a leak."

Same three steps. New: **two** cases are left.

```cases
P: there is a leak | there is no leak
Q: our bills go up | our bills do not go up
premises: If P then Q "If there were a leak, all our bills would go up" @1 | Q "They've all gone up" @2
so: P "So there's a leak" @3
```

<p class="fragment" data-fragment-index="4"><strong>What this shows:</strong> case 3 (no leak, bills up anyway) is left open, so the step is invalid. It does not show there is no leak.</p>

Reading:
The last two tables were valid. This one checks a look-alike, the water-bill argument, which affirms its then-part. The steps are the same; what is new is that the premises leave more than one case, and the conclusion is false in one of them.

**List the cases.** P is "there is a leak" (under the road); Q is "our bills go up" (all of them). Case 1, a leak and the bills up; case 2, a leak and the bills not all up; case 3, no leak and the bills up anyway; case 4, no leak and the bills not all up.

**Cross out** (clicks 1 and 2). The "if" rules out case 2. "All our bills have gone up" is "Q", so it rules out the cases where Q is false: cases 2 (already out) and 4. Two cases are left: 1 and 3.

**Look** (click 3). In case 1 there is a leak, so the conclusion is true. In case 3 there is no leak, so the conclusion is false. Case 3 is still possible, and in it both premises are true and the conclusion false: it is a **counterexample**. The argument is **invalid**.

Case 3 is the case you met on the law-degree slide, the one the look-alikes overlook: the if-part false and the then-part true. Here it is the bills going up for some other reason, such as a price rise for every customer. The table did not need anyone to think of that story. It found the open case by listing them all.

What this shows: case 3, no leak and the bills up anyway, is left open by both premises, and the conclusion is false in it, so the water-bill argument is invalid. It does not show that there is no leak; case 1 is still open too.

Note: Three clicks, then the takeaway; the counterexample row is outlined and the verdict line is computed. The argument is on the slide plain first. Ask "which cases are left?" after click 2 and "is the conclusion true in both?" before click 3. Point out that case 1 is still open too: invalid does not mean the conclusion is false.

---

## Worked table: denying the if-part

<!-- outcome: 3 model -->

<!-- .slide: class="compact" -->

> The law-degree argument: "If I study law, I'll get a well-paid job. I won't study law. So I won't get one."

Same three steps. Same failure: case 3 again.

```cases
P: I study law | I do not study law
Q: I get a well-paid job | I do not get a well-paid job
premises: If P then Q "If I study law, I'll get a well-paid job" @1 | Not P "I won't study law" @2
so: Not Q "So I won't get a well-paid job" @3
```

<p class="fragment" data-fragment-index="4"><strong>What this shows:</strong> case 3 (no law degree, a well-paid job anyway) is left open, so the step is invalid.</p>

Reading:
The last table broke one look-alike; this one checks the other, the law-degree argument, which denies its if-part. The steps are the same, and so, you will see, is the case that breaks it.

**List the cases.** P is "I study law"; Q is "I get a well-paid job". Case 1, law and a well-paid job; case 2, law and no well-paid job; case 3, no law and a well-paid job anyway; case 4, no law and no well-paid job.

**Cross out** (clicks 1 and 2). The "if" rules out case 2. "I won't study law" is "not P", so it rules out the cases where P is true: 1 and 2. Left: cases 3 and 4.

**Look** (click 3). The conclusion is "I won't get a well-paid job". In case 4 that is true. In case 3, no law degree and a well-paid job anyway, it is false. Case 3 is open, so it is a **counterexample**: the argument is **invalid**.

Put the four tables side by side and a pattern appears. The "if" always rules out case 2. The two valid patterns rule out case 3 with their second premise: "P" and "not Q" are both false in case 3. The two look-alikes do not: "Q" and "not P" are both true in case 3, so they leave it open, and their conclusions are false there. That is the whole difference between the valid patterns and their look-alikes, in one row: **case 3, the if-part false and the then-part true**.

What this shows: case 3, a student with no law degree who gets a well-paid job anyway, is left open by both premises, and the conclusion is false in it, so the law-degree argument is invalid. It does not show that the student will get a well-paid job.

Note: Three clicks, then the takeaway. The argument is on the slide plain first. The last paragraph of the Reading is the payoff of the four tables: if time allows, put the four tables' crossings on the board in a row and point at case 3.

---

## Two methods, one counterexample

<!-- outcome: 3 teach -->

> The water-bill argument: "If there were a leak, all our bills would go up. They've all gone up. So there's a leak."

<div class="fragment" data-fragment-index="1">

| | Table of cases | New content |
|---|---|---|
| **The counterexample** | case 3: no leak, bills up anyway | Bessie: not a whale, but a mammal |
| **If-part** | false | false |
| **Then-part** | true | true |
| **Best for** | checking every case; showing **valid** | a quick case anyone can picture |

</div>

<p class="fragment" data-fragment-index="2"><strong>What this shows:</strong> the open case in the table and Bessie the cow are the same case: if-part false, then-part true.</p>

Reading:
You now have two ways to show that an argument with an "if" is invalid: the method of counterexample, with new content, and the table of cases. This slide puts them side by side on the water-bill argument, which you checked both ways, and shows that they find the same thing.

The table left case 3 open: no leak, and the bills up anyway. Bessie the cow, the new content, is "not a whale, but a mammal". Look at what each says about the two parts (click 1). In case 3 the if-part ("there is a leak") is false and the then-part ("the bills go up") is true. For Bessie the if-part ("Bessie is a whale") is false and the then-part ("Bessie is a mammal") is true. It is the same case. The method of counterexample finds real content that fits case 3; the table finds case 3 by listing every case.

So when should you use which? The **table** checks every case, so it can show that an argument is **valid**, which new content never can; and it finds the counterexample without luck. Use it when you want to be sure. **New content** is quicker to say and easier to believe: "that's like saying a cow is a whale because they're both mammals" persuades people who would never sit through a table. Use it when you need to convince someone. Either way, for the look-alikes the counterexample is always the same case: the if-part false and the then-part true. And telling a story about the original argument, such as a price rise for everyone, is just describing case 3 in the argument's own content.

What this shows: the case the table leaves open, no leak and the bills up anyway, and Bessie the cow are the same case, the if-part false and the then-part true. The table finds it by checking every case; new content shows it in a way anyone can picture.

Note: One click for the table, one for the takeaway. The argument is on the slide plain first. This slide makes explicit the link the outline asks for: a counterexample by new content is a filling of the open case. If students ask which to use in the activity: both appear there, and either earns credit where the task allows.

---

## Try it: fill in a table

<!-- outcome: 3 practice -->

<!-- .slide: class="compact" -->

Do: List the four cases. Cross out what each premise rules out. Is the conclusion true in every case left? If not, which case is the counterexample?

Q: *Avatar.* "If the moon is full, Katara's waterbending is stronger. Tonight the moon isn't full. So her waterbending won't be stronger tonight."

```cases
P: the moon is full | the moon is not full
Q: my waterbending is stronger | my waterbending is not stronger
premises: If P then Q @1 | Not P @2
so: Not Q @3
verdict: off
```

Reading:
This practice uses the three steps from the four worked tables. In *Avatar: The Last Airbender*, waterbenders draw their strength from the moon, and their bending is strongest when the moon is full; Katara is a young waterbender. Work it on paper before revealing the columns.

**List the cases.** P is "the moon is full"; Q is "my waterbending is stronger". Case 1, full moon and stronger; case 2, full moon and not stronger; case 3, no full moon and stronger anyway; case 4, no full moon and not stronger.

**Cross out.** The "if" rules out case 2. "Tonight the moon isn't full" is "not P", so it rules out the cases where P is true, 1 and 2. Left: cases 3 and 4.

**Look.** The conclusion, "my waterbending won't be stronger tonight", is true in case 4 and false in case 3. **Invalid**, and case 3 is the counterexample: no full moon, and her waterbending is stronger anyway (because she has trained hard, say, or is standing beside the ocean). It is the law-degree pattern, denying the if-part. The "if" says what a full moon does; it does not say that nothing else can make her stronger.

Note: Five minutes; students copy the four case rows and cross out on paper, then reveal the columns one click at a time. The verdict is off: students judge it. Written for the course; fact recorded in `course/worlds.yaml` (waterbenders and the full moon). If a student says "but nothing else makes a waterbender stronger in the show": then the first premise would need to be "only if", the subject of the next block.

---

## Sufficient and necessary

<!-- outcome: 4 teach -->

- **Sufficient** means **enough**: if you have it, you get the other.
- **Necessary** means **required**: without it, you can't have the other.
- In "if P then Q", **P is sufficient** for Q, and **Q is necessary** for P.

| "If it's a whale, it's a mammal." | |
|---|---|
| Being a whale is **sufficient** for being a mammal. | Being a whale is enough. |
| Being a mammal is **necessary** for being a whale. | No mammal, no whale. |

Reading:
The table of cases showed that the two look-alikes fail on the same case: the if-part false and the then-part true. This slide gives that point the two words most people use for it, in law, science and everyday rules: **sufficient** and **necessary**.

A condition is **sufficient** for something if it is enough to guarantee it: whenever you have the condition, you have the thing. A condition is **necessary** for something if it is required: you cannot have the thing without it.

Every conditional states both at once. "If it's a whale, it's a mammal" says that being a whale is **sufficient** for being a mammal: being a whale is enough to make something a mammal. It also says that being a mammal is **necessary** for being a whale: nothing that fails to be a mammal can be a whale. So in "if P then Q", the if-part is sufficient for the then-part, and the then-part is necessary for the if-part.

What a conditional does not say is the other way round. Being a whale is not necessary for being a mammal: Bessie the cow is a mammal and not a whale. Being a mammal is not sufficient for being a whale: Bessie again. That is the case the look-alikes overlook. **Affirming the then-part treats a necessary condition as if it were sufficient**: Bessie is a mammal, which whales must be, so she must be a whale. **Denying the if-part treats a sufficient condition as if it were necessary**: Bessie isn't a whale, which is one way to be a mammal, so she can't be a mammal.

A test you can use anywhere: to check whether A is sufficient for B, look for a case with A and without B; to check whether A is necessary for B, look for a case with B and without A. Either case, if it exists, settles the question.

Note: A rule slide: definitions in three bullets, then one example. The whale is 4B's and this lecture's running example. Students mix up the two directions constantly; the phrases "enough" and "required" help, and so does "no mammal, no whale". Board: "IF-PART: SUFFICIENT. THEN-PART: NECESSARY."

---

## Worked example: necessary is not sufficient

<!-- outcome: 4 model -->

<!-- .slide: class="compact" -->

IMAGE: A set of car keys on a kitchen table beside a printed test certificate with a check mark, flat cartoon style | generate (u05 picture sheet): car-keys.png

> "You said I couldn't drive on my own until I passed the theory test. I passed it this morning. So I can take the car out on my own tonight."

"Not until I passed" makes passing **necessary**: if I drive on my own, I have passed.

```form
P: I can drive on my own | I cannot drive on my own
Q: I have passed the theory test | I have not passed the theory test
form: If P then Q | Q | so: P
tidy: If [P: I can drive on my own], then [Q: I have passed the theory test] | [Q: I passed the theory test] | So [P: I can drive on my own]
new: P: Bessie is a whale / Bessie is not a whale | Q: Bessie is a mammal / Bessie is not a mammal
truth: true | true | false
```

<p class="fragment" data-fragment-index="4"><strong>What this shows:</strong> passing is required, not enough (there is still a road test), so the step is affirming the then-part: invalid.</p>

Reading:
The last slide defined the two conditions and said that treating a necessary condition as sufficient is affirming the then-part in disguise. This slide shows it happening, in an argument where the "if" is hidden in the words "not until". A teenager learning to drive has been told the rule by a parent and has just passed one test.

First, turn the rule into an "if". "You can't drive on your own until you pass the theory test" says that passing is **required**: if you drive on your own, you have passed. Check it the way you checked "no one gets in without a ticket": what does the rule rule out? Driving on your own without having passed. So the if-part is "I can drive on my own", and passing the theory test is the then-part, the **necessary** condition.

Now find the form (clicks 1 and 2). If P then Q; Q; so P. The second premise says yes to the then-part: **affirming the then-part**. The new content shows it invalid (click 3): Bessie again.

In the argument's own content, the open case is having passed the theory test and still not being allowed to drive alone, which is exactly how it is: a learner usually needs a road test and a license as well. Passing the theory test is necessary, not sufficient. The parent's rule never promised that passing would be enough.

What this shows: the theory-test argument treats a necessary condition (passing is required) as if it were sufficient (passing is enough). That is affirming the then-part, so the step is invalid. It does not show that the teenager may not drive tonight, only that passing one test does not settle it.

Note: The argument is on the slide plain first, with the rewriting of "not until" as one line; the grid's clicks reveal its columns, then the takeaway. Adapted from pool u05-cw-theory-test-sufficient (course-written; the friend's name is dropped, and the second test is called a road test). The rewriting is the hard part: ask "what does the rule rule out?" before click 1. The car keys are a wanted picture.

---

## Cahn on voting; four combinations

<!-- outcome: 4 teach -->
<!-- outcome: 4 model -->

<!-- .slide: class="compact" -->

IMAGE: A ballot box with a paper ballot going into its slot, flat cartoon style | generate (u05 picture sheet): ballot-box.png

> …even if you need to be eighteen to vote, you also need to be a citizen of the United States. Thus being eighteen is necessary but not sufficient for voting.

<p class="credit">Steven M. Cahn [@cahn-necessary, p. 59]</p>

<div class="fragment" data-fragment-index="1">

| | Example |
|---|---|
| **Necessary, not sufficient** | being eighteen, for voting (Cahn) |
| **Sufficient, not necessary** | getting 300 electoral votes, for winning the presidency |
| **Both** | today being Saturday, for tomorrow being Sunday |
| **Neither** | owning a cookbook, for being a good cook |

</div>

Reading:
The theory test was necessary but not sufficient. This slide shows that a condition can be any of four things, starting with an example from the philosopher Steven Cahn, who wrote a short guide to these two words for students.

Cahn's example is voting in the United States. You must be at least eighteen to vote, so being eighteen is **necessary**. But it is not **sufficient**: you must also be a citizen (and registered, in most states). So being eighteen is necessary but not sufficient. His sentence reads cold; the one word to note is "thus", which means "so".

Cahn's second example goes the other way. In an American presidential election, a candidate with 300 electoral votes is elected: that is **sufficient**. It is not **necessary**, because 270 are enough, so a candidate with 299 is elected too.

A condition can also be **both**. Today being Saturday is enough for tomorrow to be Sunday, and tomorrow cannot be Sunday unless today is Saturday. When a condition is both, people say "if and only if": tomorrow is Sunday if and only if today is Saturday. And a condition can be **neither**. Owning a cookbook does not make you a good cook (plenty of cookbooks sit unopened), and it is not required (many good cooks never use one).

Cahn adds a warning: confusing the two "is a common mistake in reasoning". When someone claims that something is necessary, pointing to cases where it was not enough does not answer them. To refute "A is necessary for B", you need a case of B without A.

Note: The table appears on one click, after the quotation has been read. Quotation as given in pool u05-cahn-necessary-sufficient (checked: text, against Cahn, "Necessary and Sufficient Conditions", in *Exploring Philosophy*, 6th ed., p. 59, the course copy; the pool's opening "even if" begins mid-sentence after "For instance,"). "A common mistake in reasoning" and the 300 electoral votes are from the same page; the table's other rows are ours. "Registered, in most states" is from memory: check, or drop it. Cahn is living and is quoted, not drawn: the picture is a ballot box (wanted). Unit 1's `ballots.png` was not reused: it shows ancient voting tokens, not a modern ballot. "If and only if" is mentioned once here and on the next slide, and not drilled.

---

## "Only if"

<!-- outcome: 1 teach -->
<!-- outcome: 4 teach -->
<!-- outcome: 4 model -->

<!-- .slide: class="compact" -->

> "The trip will go ahead only if at least twenty families pay the deposit by Friday. Twenty-three have paid. So the trip is definitely on."

**"If"** marks the sufficient side; **"only if"** marks the necessary side. "P only if Q" is "if P then Q".

```form
P: the trip goes ahead | the trip does not go ahead
Q: at least twenty families pay the deposit | fewer than twenty families pay the deposit
form: P only if Q | Q | so: P
tidy: [P: The trip will go ahead] only if [Q: at least twenty families pay the deposit] | [Q: Twenty-three have paid] | So [P: the trip is definitely on]
new: P: Bessie is a whale / Bessie is not a whale | Q: Bessie is a mammal / Bessie is not a mammal
truth: true | true | false
```

<p class="fragment" data-fragment-index="4"><strong>What this shows:</strong> the deposits were necessary, not enough, so the step affirms the then-part: invalid. The trip is not yet certain.</p>

Reading:
Cahn's voting example could be said with two little words: you can vote only if you are eighteen. This slide is about those words, "only if", which turn an "if" around and which most people misread at least once, and then about an argument that misreads them.

Compare two things a school might say about a trip. "The trip goes ahead **if** twenty families pay" makes twenty payments **sufficient**: if twenty families pay, the trip goes ahead. "The trip goes ahead **only if** twenty families pay" says something quite different. It makes twenty payments **necessary**: the trip cannot go ahead without them. As an "if… then": if the trip goes ahead, twenty families have paid. So "P only if Q" means "if P then Q", and the statement after "only if" is the **then-part**. That is the reverse of what the words seem to say, so use the rule on the slide: **"if" marks the sufficient side; "only if" marks the necessary side.** Check it by asking what the sentence rules out: the trip going ahead with fewer than twenty paid. When someone means both directions at once, they say "**if and only if**", which makes the payments both necessary and sufficient.

Now the argument, a message a parent might post in a class group chat. **Find the content** (click 1): "the trip goes ahead" (P) and "at least twenty families pay the deposit" (Q); "twenty-three have paid" is Q, since twenty-three is at least twenty, and "the trip is definitely on" is P. **The form** (click 2): P only if Q; Q; so P. Turned into "if… then": if P then Q; Q; so P. That is **affirming the then-part**. The parent heard "only if" as "if", treating a necessary condition as sufficient, the theory-test mistake again. **New content** (click 3): "Bessie is a whale only if Bessie is a mammal" is true; "Bessie is a mammal" is true; "so Bessie is a whale" is false. In the argument's own content, the open case is twenty-three deposits paid and the trip canceled anyway, because the bus company pulls out or not enough teachers can go. The school promised only that there would be no trip without twenty deposits.

With "only if" you now have every way of saying "if" this lecture teaches: "if", "all" and "whenever", "no one… without", "unless", "not until", and "only if". Turn each into "if… then" first; then everything you know about the four patterns applies.

What this shows: the school-trip argument treats "only if" as "if", so it affirms the then-part, and its step is invalid. The deposits were necessary, not sufficient. It does not show that the trip is off; it may well go ahead, but booking time off is premature.

Note: The argument is on the slide plain first, then the rule in one line; the grid's clicks reveal its columns (the form column shows "P only if Q"), then the takeaway. Adapted from pool u05-cw-school-trip-only-if (course-written; "the head" and the parent who counted are left out, and it is set in an American school). The pair "if twenty pay" / "only if twenty pay" is in the Reading only: say both aloud and ask "which one makes the trip certain once twenty have paid?" (the first). "If and only if" is mentioned once, as both directions, and not drilled.

---

## Try it: necessary, sufficient, both, neither

<!-- outcome: 4 practice -->

<!-- .slide: class="compact" -->

Do: Is the first thing necessary for the second, sufficient, both, or neither? Give a case that shows it.

Q: *Encanto.* Being born a Madrigal, for receiving a magic gift.

Q: *Percy Jackson.* Having one parent who is a god and one who is mortal, for being a demigod.

Q: *Avatar.* Being one of Aang's friends, for being able to bend an element.

Q: *Frozen.* Elsa being frightened, for ice bursting out around her.

Reading:
This practice uses the test from "Sufficient and necessary": to check sufficient, look for a case with the first thing and without the second; to check necessary, look for a case with the second and without the first. In *Encanto*, the children of the Madrigal family receive magic gifts, but the people who married into the family have none, and Mirabel, a Madrigal by birth, received none either. In the *Percy Jackson* books, a demigod is the child of a Greek god and a mortal. In *Avatar*, Aang's closest friends include Katara, a waterbender, and her brother Sokka, who cannot bend. In *Frozen*, when Elsa is frightened her powers burst out of her control; she also makes ice on purpose when she is calm and happy, as when she builds her ice palace. Decide on all four before reading on.

(1) **Necessary, not sufficient.** Necessary: in the film nobody outside the Madrigal blood family has a gift (those who married in have none). Not sufficient: Mirabel was born a Madrigal and received no gift.

(2) **Both.** That is what a demigod is, so neither can be had without the other: "if and only if".

(3) **Neither.** Not sufficient: Sokka is Aang's friend and cannot bend. Not necessary: plenty of benders, such as the soldiers of the Fire Nation, are not Aang's friends.

(4) **Sufficient, not necessary.** Sufficient: in the film, when she is frightened, ice bursts out. Not necessary: she also makes ice when she is calm and means to, as when she builds her palace.

Note: Five minutes. All four written for the course; facts recorded in `course/worlds.yaml`. Item 4 rests on the film's main scenes; accept "sufficient" or a careful "nearly always", and praise anyone who asks what "frightened" covers. Item 2 is a definition, the clearest kind of "both".

---

## The lecture in one chart

<!-- outcome: 1, 2, 3, 4 teach -->

Start at the top with any argument that uses an "if".

```flow dir=down
q1: Say it as "if… then". Which is the if-part, which the then-part?   [question]
q2: What does the second premise do?                                    [question]
v: Yes to the if-part, or no to the then-part: VALID                   [key] @2
iv: Yes to the then-part, or no to the if-part: INVALID                 @3
show: Show it: new content (Bessie), or a table of cases (case 3 is open)   @4
check: Then check the "if" premise: a case with the if-part true and the then-part false?   [fact] @5
q1 -> q2
q2 -> v : valid pattern @2
q2 -> iv : look-alike @3
iv -> show @4
v -> check @5
show -> check : then too @5
```

Reading:
The lecture has given you one rule and a handful of tools. This chart puts them in order, so that you can take any argument with an "if" from start to finish.

**First, say it as "if… then", and name the two parts.** "All", "whenever", "unless", "no one… without", "not until" and "only if" all hide an "if", and some of them put the if-part last. Remember the two rules: "unless" means "if not", and "only if" marks the necessary side, the then-part. If you are unsure, ask what the sentence rules out: the case with the if-part true and the then-part false.

**Then ask what the second premise does** (clicks 2 and 3). If it says yes to the if-part, or no to the then-part, the pattern is **valid**. If it says yes to the then-part, or no to the if-part, it is one of the look-alikes, and **invalid**. A premise or conclusion may be unstated; supply it first, as with Paul and Cochran.

**For a look-alike, show that it is invalid** (click 4): with new content (Bessie the cow fits both look-alikes), or with a table of cases, where case 3, the if-part false and the then-part true, is left open. Remember that an invalid step does not make its conclusion false, and that affirming the then-part can still be good inductive evidence, as Semmelweis's test was.

**Last, check the premises** (click 5), as always. For the "if" premise, look for a case with the if-part true and the then-part false. If there is no such case, or it is very unlikely, the "if" is well supported. A valid pattern with true premises is sound, and its conclusion is guaranteed.

Note: Five clicks. Leave the chart up for the mixed practice and the Check yourself. Run one argument from the lecture through it aloud (the school-trip argument works well: "only if" first, then the look-alike, then Bessie).

---

## Try it: mixed practice

<!-- outcome: 1, 2, 3, 4 practice -->

<!-- .slide: class="compact" -->

Do: Use the chart. Say each as "if… then", name the pattern, and say whether it is valid. Then ask whether the "if" premise is true.

Q: *Avatar.* "A firebender can make lightning only if they are calm inside. Zuko is calm inside now. So he can make lightning."

Q: *Frozen.* "If Elsa had ended the winter, the snow would have stopped falling. It's still snowing. So she hasn't ended the winter."

Q: *Percy Jackson.* "If someone is a child of Athena, they are good at planning battles. Percy isn't a child of Athena. So he's no good at planning battles."

Reading:
This practice mixes the lecture's tools: use the chart to decide what to do before you do it. In *Avatar*, Zuko, a firebender, tries to learn to make lightning, which his uncle teaches him needs a calm, untroubled mind. In *Frozen*, Elsa's magic has buried the kingdom in a winter that only she can end. In the *Percy Jackson* books, Athena is the goddess of wisdom and of battle plans, and her children at camp are known as planners. Decide on all three before reading on.

(1) **Affirming the then-part: invalid.** As "if… then": if a firebender can make lightning, they are calm inside. Being calm is necessary, and the argument treats it as sufficient (the theory-test mistake). New content: if Bessie is a whale, Bessie is a mammal; Bessie is a mammal; so Bessie is a whale. Or a table: case 3 (calm, and still no lightning, because he has not learned the skill) is open.

(2) **Denying the then-part: valid.** If she had ended the winter, the snow would have stopped; it hasn't stopped; so she hasn't ended the winter. Now check the "if": is there a case with the winter ended and snow still falling for a while, the last flakes coming down? Perhaps, so the premise is strong rather than certain, and the conclusion is no more certain than that.

(3) **Denying the if-part: invalid.** New content: if Bessie is a whale, Bessie is a mammal; Bessie is not a whale; so Bessie is not a mammal. The "if" says Athena's children plan well; it does not say nobody else does. The "if" premise itself is also doubtful: is every child of Athena good at planning battles? One who is not would break it.

Note: Six minutes. All three written for the course; facts recorded in `course/worlds.yaml` (Zuko's lightning lesson, Kristoff, Athena's children and Clarisse; mark the Athena "planners" fact as the books' reputation, not a magic rule). Item 2 is valid on purpose, so that students check the "if" premise after the verdict, as the chart says.

---

## What to take away

<!-- outcome: none -->

- "If P then Q" rules out **one case**: P true, Q false. It does not run backwards.
- **Valid:** affirming the if-part; denying the then-part.
- **Invalid:** affirming the then-part; denying the if-part. Both leave open **if-part false, then-part true**.
- Show it by **new content** or a **table of cases**. Invalid is not false.
- If-part: **sufficient**. Then-part: **necessary**. "Only if" marks the necessary side.

Reading:
If you remember one thing, remember the promise: "if you pass, I'll buy you dinner" is broken only if you pass and I don't buy dinner. Every "if P then Q" rules out exactly one case, P true and Q false, and says nothing about the other three. In particular, it does not run backwards.

From that one rule come the four patterns. Saying yes to the if-part, or no to the then-part, is **valid**: with the "if" ruling out its case, the second premise leaves only cases where the conclusion is true. Saying yes to the then-part, or no to the if-part, is **invalid**: both look-alikes leave open the case with the if-part false and the then-part true. You can show it with new content (Bessie the cow, a mammal but not a whale) or with a table of cases (list the cases; cross out what each premise rules out; is the conclusion true in every case left?). Two cautions: an invalid step does not show its conclusion false, and affirming the then-part, though no proof, can be good inductive evidence, as Semmelweis's falling death rate was.

Last, the two words: in "if P then Q", P is **sufficient** for Q and Q is **necessary** for P. "Only if" marks the necessary side. Most mistakes with "if" in real life treat a necessary condition as if it were enough. Next lecture adds "or": either-or arguments, the false dilemma, chains of "ifs", and dilemmas.

Note: One minute.

---

## Review: key terms

<!-- outcome: none -->

<!-- .slide: class="compact" -->

| Term | Meaning |
|---|---|
| **Conditional** | An "if… then" statement: "if P then Q". It rules out one case, P true and Q false. |
| **If-part; then-part** | The condition, and what holds when it does. Standard names: *antecedent*, *consequent*. |
| **Affirming the if-part** | If P then Q. P. So Q. Valid. Standard name: *modus ponens*. |
| **Denying the then-part** | If P then Q. Not Q. So not P. Valid. Standard name: *modus tollens*. |
| **Affirming the then-part** | If P then Q. Q. So P. Invalid. Standard name: *affirming the consequent*. |
| **Denying the if-part** | If P then Q. Not P. So not Q. Invalid. Standard name: *denying the antecedent*. |
| **Case; table of cases** | One way the statements could be true or false; a list of every case, each premise crossing out the cases it rules out. Standard name: *truth table*. |
| **Sufficient; necessary** | Enough; required. In "if P then Q", P is sufficient for Q and Q is necessary for P. |
| **Unless; only if** | "Q unless P" is "if not P, then Q". "P only if Q" is "if P then Q". |

Reading:
This is your glossary for the lecture, alongside the terms from unit 4 (valid, invalid, sound, counterexample, form, method of counterexample). If you can explain each term and give an example of your own, you are ready for the activity. Notice that each pattern is named for what its second premise does to which part.

Note: Reference.

---

## Check yourself

<!-- outcome: 1, 2, 3, 4 check -->

<!-- .slide: class="compact" -->

Q: *Percy Jackson.* Say it as "if… then"; name the two parts: "A camper sleeps in Cabin Three only if they are a child of Poseidon."

Q: *Encanto.* Name the pattern; is it valid? "If Bruno's vision showed good news, the family would be celebrating. Nobody is celebrating. So his vision didn't show good news."

Q: *Frozen.* Show it is invalid (new content or a table). "If Olaf stands in the summer sun without his snow cloud, he melts. He has his snow cloud. So he won't melt."

Q: *Avatar.* Necessary or sufficient? What is wrong? "Katara can't master waterbending without a master to teach her. Now she has found one. So she'll master it."

Reading:
Answers. All four are written for the course. In the *Percy Jackson* books, each cabin at Camp Half-Blood houses the children of one god, and Cabin Three is Poseidon's. In *Encanto*, Mirabel's uncle Bruno has the gift of seeing the future, and his visions often bring bad news. In *Frozen*, Olaf is a living snowman whom Elsa gives his own little snow cloud so that he can enjoy summer without melting. In *Avatar*, Katara travels to the North Pole to find a master who will teach her waterbending.

(1) "Only if" marks the necessary side, so: if a camper sleeps in Cabin Three, they are a child of Poseidon. **If-part:** a camper sleeps in Cabin Three. **Then-part:** they are a child of Poseidon.

(2) **Denying the then-part: valid.** If P (good news), then Q (celebrating); not Q; so not P. (Whether the "if" premise is true is a separate question.)

(3) **Denying the if-part: invalid.** New content: if Bessie is a whale, Bessie is a mammal; Bessie is not a whale; so Bessie is not a mammal. Or a table: the "if" rules out case 2; "he has his snow cloud" rules out cases 1 and 2; case 3, with his cloud and melting anyway, is left open, and in it the conclusion is false. Olaf could still melt by sitting too close to a fire.

(4) **A necessary condition treated as sufficient.** "Can't master it without a master" says: if Katara masters waterbending, she had a master. Having a master is necessary, not sufficient. The step is affirming the then-part, like the theory-test argument: she still has to learn.

Note: Five minutes at the end of class, or leave for the reading. One question per outcome, in order. Facts recorded in `course/worlds.yaml` (Cabin Three, Bruno's visions, Olaf's snow cloud, Katara's search for a master). Item 3 accepts either method; item 4 should name the mistake, not just the verdict.

---

## Your activity: If, only if, either-or

<!-- outcome: none -->

In the unit activity you will:

- find the **if-part and the then-part**, including "only if" and "unless";
- **name the pattern**, and show an invalid one with **new content**;
- **read and fill in** tables of cases;
- tell **necessary** from **sufficient**; and, from 5B, map either-or arguments and dilemmas.

Reading:
The unit's graded activity is called "If, only if, either-or", and it uses both lectures. From this lecture you need: how to say a sentence as "if… then" and name its two parts, including "only if", "unless" and the hidden "ifs"; the four patterns and which two are valid; the method of counterexample with new content; the table of cases, in three steps (list the cases, cross out what each premise rules out, look at what is left); and the difference between a necessary and a sufficient condition. Lecture 5B adds "or", false dilemmas, chains of "ifs" and dilemmas. Keep this lecture's chart in front of you as you work. As always, read each argument charitably before you judge it: if a speaker's "if" is better read as "only if", or a premise was left unstated, give the argument its best version first.

Note: Thirty seconds. Activity 5 is not written yet; this slide describes it only in general terms, from the outline in `course/outlines/u05.md`. Update the bullets when it is built.
