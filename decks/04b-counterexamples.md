# 4B · Counterexamples

<!-- outcome: none -->

Unit 4: Guarantee and Likelihood

Note: 75 minutes. Opening: the jury room and the roadmap 5 · the counterexample, and why validity belongs to the form 5 · finding the form and the method of counterexample 17 · the Venn diagram, and the same check as a table 14 · stories 6 · one counterexample does not sink an inductive argument; same form, different strength 6 · repair 5 · where "all" comes from, and Hume 12 · close 5. The deck doubles as the textbook chapter, so it is longer than you will show: slides marked "Reference" in their notes can be left for the reading. Students arrive from 4A with the test (imagine the premises true: could the conclusion be false?), the verdicts valid, strong, weak and sound, the two-circle Venn procedure for "all" and "x is an A", count pictures for "most", the six inductive families, and indicator words as a one-way guide. Forms are written out each time (all A are B; x is an A; so x is a B), never named after a speaker from 4A. The lecture's key term is the **counterexample**: a case in which every premise is true and the conclusion false. It shows **invalidity**, never validity. Its spine is the **method of counterexample**, always said as the same five steps: (1) read the argument plainly; (2) find the content, the groups and things it is about, each named the same way each time ("allowed" is "not banned"); (3) keep the logical words and put a letter for each piece of content: that is the form; (4) fill in new content that makes the premises plainly true; (5) is the conclusion plainly false? Then it is a counterexample to the form. The idea behind steps 1–3: an argument's sentences are made of **logical words** (all, every, no, not, is, are, so; next unit if, or, and), which carry the structure, and **content**, which says what it is about. The same logical word can be said several ways ("every", "any", "whoever" do the job of "all"), so the form writes each one way. This is deliberately not "rewrite with all or no": the method has to generalize, and one slide ("What the method can and cannot show") shows it on an "if" argument. Steps 1–3 are "finding the form", taught on their own slide and practiced on their own Try-it before any counterexample is built; step 2 is where the work is. The argument is quoted plain above each `form` grid, once; the grid then shows three columns, one per click (logical words marked, the form, a counterexample), each piece of content a coloured chip in the same place in every column and the logical words highlighted in an outlined box. Every slide that analyzes an argument with a visual shows the argument plain first and ends on a "What this shows" line (course/PLAN.md, "English first, takeaway last"). The method shows a form invalid but can never show one valid, so the next block gives the check that can, for arguments about groups: the **Venn diagram** from 4A (find the form, then draw the form's diagram), now with "no" premises (shade the overlap), with the counterexample read off the open side of the line, and with three circles. One slide then shows the same check written as a table (each case a row; each premise crosses out the cases it forbids; crossing out a case is shading its region), only as a bridge to the truth tables of unit 5: it is not practiced or tested here. Then stories, for arguments with no form; the headline contrast with inductive arguments (one counterexample settles a claimed guarantee, but an inductive argument always has some, so ask how surprising and how many); repair with "all" or "most"; and Hume, slowly, with what his argument shows at the very least: there is no purely formal test of strength. The "every study shows" block that the outline planned has been parked for units 6 and 9 (`course/outlines/parked-u04-studies.md`). Voices: the jurors of *12 Angry Men* (described, not quoted: the film is in copyright), Ida B. Wells (callback), Lewis Carroll, John Stuart Mill (one sentence), the classical Indian Nyāya school as set out by Surendranath Dasgupta, David Hume, Karl Popper, Bertrand Russell (callback). The made-up everyday examples are written for the course and shown on their own, with no speaker's name and no scene unless the situation matters to the verdict; later slides refer to them by subject (the swim-team argument, the start-up pitch, the bake-sale argument, the rent-check argument). Practice items are set in the unit's world (*Alice*, *Looking-Glass*, *Oz*, *Peter Pan*), each in a new situation; facts are recorded in `course/worlds.yaml`.

---

## Twelve jurors, one doubt

<!-- outcome: none -->

<img class="sticker" src="deck-images/u04/jury-room.png" alt="A long wooden jury-room table with twelve empty chairs, a water jug and some papers, under a tall window">

| | What they claim |
|---|---|
| **Eleven jurors, first vote** | The evidence **guarantees** that the boy is guilty. |
| **Juror 8** | The evidence leaves room for a reasonable doubt. |

Q: Juror 8 does not claim that the boy is innocent. What would he have to find to show that the evidence does not guarantee guilt? Write down your answer.

Reading:
In the film *12 Angry Men* (1957, written by Reginald Rose [@rose-1957]), twelve jurors in New York must decide whether a teenage boy killed his father. The verdict has to be unanimous, and a guilty verdict means death. On the first vote, eleven say guilty. One, known only as Juror 8, votes not guilty. He does not say he is sure the boy is innocent. He says he is not sure the boy is guilty, and that a decision about a life deserves some discussion first.

Look at what the two sides are claiming. The eleven think the evidence settles it: a witness, a knife, a motive. If all of that is true, they say, the boy must be guilty. Juror 8 only needs to show that the boy *could* be innocent with all of that evidence true. "He could be guilty" is not "he must be".

You already have the tool for this. In lecture 4A, the journalist Ida B. Wells answered the claim that every lynching punished one crime by pointing to a single case that did not fit: one clear case defeats "always". This lecture is about that kind of case. Before reading on, write down what Juror 8 would have to find. The slide after next gives you the word for it.

Note: Two minutes of writing. Do not show or describe any scene in detail; the film is in copyright and is described, not quoted (pool u04-12-angry-men; the quotation there is not used). Plot facts (1957, Reginald Rose, a New York jury, a teenager accused of killing his father, unanimous verdict, mandatory death sentence, the first vote eleven to one, Juror 8's reasons) are Wikipedia-level, from the film's article as remembered: check before adding any detail. The film also appears in activity 1 (a different scene, the shouted threat), so this is a planned callback, registered in `course/topics.yaml`. Good answers: "a way it could all be true and he still didn't do it". That is the counterexample, named two slides on. Nuance if asked: the legal standard is "beyond reasonable doubt", not "beyond any doubt"; a far-fetched story is not a reasonable doubt. The section on inductive arguments makes the same distinction ("how surprising is the story?").

---

## What you will be able to do

<!-- outcomes -->
<!-- outcome: none -->

1. **Show** that a step is invalid: find its form, then new content that makes the premises plainly true and the conclusion plainly false.
2. **Use** a Venn diagram to tell whether an argument about groups has any counterexample, and read it off.
3. **Tell** a story for an argument with no form; **explain** why one counterexample does not make an inductive argument weak; **repair** a step with "all" or "most".
4. **Explain** Hume's problem about the future, and what it does and does not show.

```flow dir=right
p1: Forms and counterexamples
p2: Venn diagrams
p3: Stories, and inductive arguments
p4: Hume
p1 -> p2 -> p3 -> p4
```

Reading:
These four outcomes are what the lecture is for. First comes the case Juror 8 was looking for, the **counterexample**, and the main method for finding one. You first **find the argument's form**: you keep its **logical words** (all, no, not, so and the like) and put letters in place of its content, the words that say what it is about. Then you fill in new content until the premises are plainly true and the conclusion plainly false. That method can show that a step is invalid, but it can never show that a step is valid. So the next part gives you a check that can, for arguments about groups: the **Venn diagram** from 4A, now with more kinds of premise. It shows whether any counterexample exists at all, and when one does, it shows you where. Then come arguments that have no form you can write with letters, where you tell a story instead, and the big difference with inductive arguments: for them, one counterexample settles nothing. Last, the Scottish philosopher David Hume's famous puzzle about the future, and what it does and does not show. As always, you see each idea first, then worked examples, and only then a question to try alone. The "Check yourself" slide at the end has one question for each outcome.

Note: Thirty seconds. Point at the roadmap. There are no part numbers in the headings; each slide's outcome is shown by the tool from its tag.

---

## The counterexample

<!-- outcome: 1 teach -->

> A **counterexample** to a step is a case in which **every premise is true** and **the conclusion is false**.

| One counterexample… | |
|---|---|
| **shows** | the step is not a guarantee: it is **invalid** |
| **does not show** | that the conclusion is false |
| **Finding none** | does not show the step is valid |

Reading:
Here is the word for what Juror 8 was looking for. A **counterexample** to a step is a case, real or imagined, in which every premise is true and the conclusion is false. It is the answer "yes" to 4A's test: imagine the premises true; could the conclusion still be false? A counterexample is that "could", made definite.

One counterexample is enough to show that a step is not a guarantee. If there is even one possible case with true premises and a false conclusion, the premises do not force the conclusion. That is all "invalid" means. You saw this in 4A: where a Venn diagram left the mark on a line, the open side of the line was a case in which both premises are true and the conclusion is false. Wells's one case did the same to "every lynching punishes rape".

Two warnings, and they matter as much as the definition. First, a counterexample to a *step* does not show that the *conclusion* is false. Juror 8's doubt does not show that the boy is innocent; it shows that the evidence does not settle it. Second, failing to find a counterexample does not show that the step is valid. Maybe you did not look hard enough. Later in this lecture you will meet a check that looks everywhere at once, for arguments about groups: the Venn diagram.

Note: Board: "COUNTEREXAMPLE: EVERY PREMISE TRUE, CONCLUSION FALSE. IT SHOWS INVALID. IT NEVER SHOWS VALID." Leave it up all lecture. Stress the two warnings: students readily take "I found a counterexample" to mean "the conclusion is false", and "I couldn't think of one" to mean "valid". A counterexample to a general *claim* (Wells's case against "every lynching punishes rape") and a counterexample to a *step* are the same idea: a claim "all A are B" has the case "an A that is not a B" as its counterexample. Popper's swans, near the end, return to this.

---

## Finding the form

<!-- outcome: 1 teach -->
<!-- outcome: 1 model -->

<!-- .slide: class="compact" -->

> "Every member of the swim team has a locker key. Helen is on the swim team. So she has a locker key."

**Logical words** (all, no, not, is, so) carry the structure; **content** says what it is about. To find the **form**: **1** read it plainly; **2** find the content, named one way; **3** keep the logical words; put a letter for each piece of content.

```form
A: members of the swim team | member of the swim team
B: people with a locker key | person with a locker key
x: Helen
form: All A are B | x is an A | so: x is a B
tidy: Every [A: swim-team member] is [B: someone with a locker key] | [x: Helen] is [A: a swim-team member] | So [x: Helen] is [B: someone with a locker key]
blanks: on
```

<div class="fragment" data-fragment-index="5">

| A second argument | The form |
|---|---|
| "I got the lunch special, and soup comes free with it. So my soup is free." | x is an A. All A are B. So x is a B. |

</div>

<p class="fragment" data-fragment-index="6"><strong>What this shows:</strong> the swim-team and lunch-special arguments sound nothing alike, but they have the same form.</p>

Reading:
The last slide defined a counterexample. To find one, you first need to see an argument's **form**, and this slide teaches how, in three steps that are printed on the slide. An argument's sentences are made of two kinds of words. **Logical words** carry the structure: words such as *all*, *every*, *no*, *not*, *is*, *are* and *so* (and, in the next unit, *if*, *or* and *and*). **Content** words say what the argument is about. The form is what you get when you keep the logical words and put a letter in place of each piece of content. In everyday speech the form is often hidden, and finding it takes three steps, which you will use all through this lecture. Take this one: "Every member of the swim team has a locker key. Helen is on the swim team. So she has a locker key."

**Step 1: read the argument plainly.** Say what it claims, in order: a premise about the whole swim team, a premise about Helen, and a conclusion about Helen.

**Step 2: find the content**: the groups and the things the argument is about, here two groups (swim-team members, and people with a locker key) and one individual (Helen). This is where the work is, because the speaker may name the same content in different ways. "On the swim team" and "member of the swim team" are the same group; "has a locker key" and "someone with a locker key" are the same group too. Choose one name for each, and use it every time. In the grid's first column, each piece of content is a coloured chip, named one way.

**Step 3: keep the logical words, and put a letter for each piece of content.** In that same column, "Logical words marked", the logical words are highlighted: *every*, *is*, *so*. In the next column they stay exactly where they are, and each piece of content becomes a letter: A for swim-team members, B for people with a locker key, x for Helen. What is left is the form: all A are B; x is an A; so x is a B. The letters are only labels for the blanks where content used to be; the one rule is that the same content gets the same letter wherever it appears. One more thing: the same logical word can be said several ways. "Every", "any", "whoever" and "everything that" all do the job of "all"; "none" and "nothing that" do the job of "no". So in the form we write each one a single way: "every swim-team member" becomes "all A".

Now look at the table under the grid: "I got the lunch special, and soup comes free with it. So my soup is free." It sounds nothing like the swim team. But take the steps. The content is two groups, people who order the lunch special (A) and people who get free soup (B), and one individual, the speaker (x). "My soup is free" is "I get free soup", named the same way as in the premise. Keep the logical words, put in the letters: I am one who ordered the special; everyone who orders the special gets free soup; so I get free soup. That is x is an A; all A are B; so x is a B: the **same form**, with the premises in the other order. (The order of the premises never matters.) Arguments that sound quite different can share a form. The next slide says why that matters.

What this shows: the swim-team argument has the form all A are B; x is an A; so x is a B. The lunch-special argument, in quite different words and with its premises the other way round, has the same form.

Note: The argument is shown plain first; the grid's clicks: the "Logical words marked" column (logical words highlighted, content as chips named one way), the form as empty boxes, the letters in them, then the second argument's table, then the takeaway. Written for the course. Point at the bold words staying put from column to column: that is what "keep the logical words" means. Do step 2 aloud and slowly: it is where students stall. The common slip is naming one piece of content two ways ("has a key" here, "someone with a key" there), which breaks the one rule about letters. Say once that "every" is written "all" in the form. Before pointing at the table, ask "what is this argument's form?" and give a minute. Say once that the order of the premises does not matter.

---

## Validity belongs to the form

<!-- outcome: 1 teach -->

<!-- .slide: class="compact" -->

| Three arguments, three subjects |
|---|
| "Every member of the swim team has a locker key. Helen is on the swim team. So she has a locker key." |
| "All whales are mammals. This blue whale is a whale. So it is a mammal." |
| "Every square is a rectangle. This tile is a square. So it is a rectangle." |

<p class="fragment" data-fragment-index="1">Keep the logical words, take out the content. <strong>One form</strong> is left:<br><strong>All</strong> A <strong>are</strong> B. &nbsp; x <strong>is</strong> an A. &nbsp; <strong>So</strong> x <strong>is</strong> a B.</p>

<p class="fragment" data-fragment-index="2">Put in any content you like. If the premises come out true, so does the conclusion. <strong>Every time.</strong></p>

<p class="fragment" data-fragment-index="3"><strong>What this shows:</strong> these arguments are valid because of their <strong>form</strong>, not their subject.</p>

Reading:
The last slide showed that two arguments can sound nothing alike and still share a form. This slide says why that matters: whether a step is valid depends on its form, not on its subject. Here are three arguments about three different things. The one from the last slide: every member of the swim team has a locker key; Helen is on the swim team; so she has a locker key. One about animals: all whales are mammals; this blue whale is a whale; so it is a mammal. One about shapes: every square is a rectangle; this tile is a square; so it is a rectangle. Run 4A's test on each (imagine the premises true: could the conclusion still be false?) and the answer is no each time. All three are valid.

Now do to each what you did on the last slide: take out the content and keep the logical words (click 1). Swim-team members, whales and squares each become A. People with a locker key, mammals and rectangles each become B. Helen, this blue whale and this tile each become x. All three arguments leave exactly the same form: all A are B; x is an A; so x is a B.

That is no accident, and it is the reason the three arguments are valid (click 2). Look at the form alone. If every A is a B, and x is an A, there is nowhere for x to be except among the Bs. Nothing in that reasoning mentions whales, squares or swimming. So you can put any content you like into this form, and if the premises come out true, the conclusion comes out true, every time. This is what it means to say that **validity belongs to the form**: a valid argument is valid because of its form, whatever its subject.

Be careful about what the form promises. It does not promise true premises. "All birds can fly; this penguin is a bird; so it can fly" has this same valid form, and its conclusion is false, because its first premise is false. The form only promises that *if* the premises are true, the conclusion is too.

What this shows: the three arguments are valid because of their form, not because of what they are about. That gives us a way to test any argument: find its form, and ask whether that form can ever take true premises to a false conclusion. If it can, the form is no guarantee, and neither is any argument that has it. A filling that does this is called a **counterexample to the form**, and the next slide shows how to find one.

Note: Three clicks: the shared form, the "every time" claim, the takeaway. This is the idea the whole method rests on, so do not rush it: read the three arguments aloud, then ask "what do these have in common?" before the first click. Ask for a fourth filling from the room and check it together. The arguments and fillings are ours. The penguin example (a valid form with a false premise and a false conclusion) is in the Reading only; raise it if a student says "so the conclusion is always true". Strictly, a counterexample to the form shows that an argument is not valid *by its form*; for this unit's arguments about groups that is all the validity there is. Arguments valid because of what their words mean ("he is a bachelor, so he is unmarried") are not raised: if a student asks, say that later units meet such cases. Whales are 1A's example too (a different job there), and are not registered as a topic. 4A named two forms after its speakers; this lecture does not use those names and writes the form out each time.

---

## The method of counterexample, step by step

<!-- outcome: 1 teach -->
<!-- outcome: 1 model -->

<!-- .slide: class="compact" -->

> "Every company that made it big had a charismatic founder. Our founder is charismatic. So we're going to make it big."

**1** Read it plainly. **2** Find the content. **3** Keep the logical words; a letter for each piece. **4** Fill in new content that makes the premises plainly true. **5** Is the conclusion plainly false?

```form
A: companies that made it big | company that made it big
B: companies with a charismatic founder | company with a charismatic founder
x: the start-up
form: All A are B | x is a B | so: x is an A
tidy: Every [A: big success] is [B: a company with a charismatic founder] | [x: Our company] is [B: a company with a charismatic founder] | So [x: our company] is [A: a big success]
new: A: whales / whale | B: mammals / mammal | x: Bessie the cow
truth: true | true | false
```

<p class="fragment" data-fragment-index="5"><strong>What this shows:</strong> the pitch's premises could both be true and its conclusion false, so they do not guarantee it. It does not show the start-up will fail.</p>

Reading:
This slide puts the last three slides together into one method. Finding the form gave you steps 1 to 3; "validity belongs to the form" told you why a form can be tested on its own. Steps 4 and 5 are new: they test the form by filling it with new content. The five steps are printed on the slide, and you will use them, in the same words, for the rest of the lecture.

Here is a start-up's pitch to investors: "Every company that made it big had a charismatic founder. Our founder is charismatic. So we're going to make it big." (A **charismatic** person has a personality that draws people to them.) Investors hear pitches like this every day. Here is the whole **method of counterexample**, five steps, on the pitch.

**Steps 1–3: find the form.** Read it plainly (step 1). The content (step 2) is two groups, companies that made it big (A) and companies with a charismatic founder (B), and one individual, the start-up (x); "our founder is charismatic" says that the start-up is one with a charismatic founder, the same group as in the first premise. Keep the logical words, every, is and so, and put in the letters (step 3): all A are B; x is a B; so x is an A.

**Step 4: fill in new content that makes the premises plainly true.** Keep the logical words; change the content. Choose groups everyone knows, and a premise with no exceptions. A: whales. B: mammals. x: Bessie the cow. All whales are mammals: true. Bessie the cow is a mammal: true. (Avoid premises with exceptions. "Every dog has four legs" would not do: a three-legged dog makes it false.)

**Step 5: is the conclusion plainly false?** "So Bessie the cow is a whale." Nobody believes that. Then the filling is a **counterexample to the form**: the form has carried true premises to a false conclusion, so it gives no guarantee, and the pitch's step, which has the same form, is **invalid**. In ordinary talk the method sounds like this: "That's like saying a cow is a whale because they're both mammals." It is one of the oldest moves in argument, and it needs no diagram, only a parallel case anyone can see is wrong.

What this shows: the pitch's premises could both be true and its conclusion false, so they do not guarantee that the start-up will make it big: the step is invalid. It does not show that the start-up will fail. Plenty of companies with charismatic founders do make it big; the premises just cannot promise it.

Note: The pitch is on the slide plain before anything else. The grid's clicks reveal its columns left to right: logical words marked, the form, then the counterexample with its true/false tags and the computed line; the last click is the takeaway. Say the five steps aloud and have students copy them; they are the procedure for the lecture's first outcome, and every later slide says them the same way. The pitch is adapted from pool u04-cw-charismatic-founder (course-written); nobody is quoted. If students object that the pitch was not meant as a guarantee: fair; the section on inductive arguments handles that, and read as likely it is weak (many start-ups with charismatic founders fail). "Bessie the cow" is our filling.

---

## Alice at the tea party

<!-- outcome: 1 model -->

<!-- .slide: class="compact" -->

<img class="sticker" src="deck-images/u04/tea-table.png" alt="A long table laid for tea under a tree, with teacups, teapots and a top hat on one chair">

The March Hare tells Alice she should say what she means. Same five steps; new: the "all" is hidden.

> 'I do,' Alice hastily replied; 'at least—at least I mean what I say—that's the same thing, you know.' 'Not the same thing a bit!' said the Hatter. 'You might just as well say that "I see what I eat" is the same thing as "I eat what I see"!'

<p class="credit">[@carroll-1865, ch. 7]</p>

```form
A: things I say | thing I say
B: things I mean | thing I mean
form: All A are B | so: All B are A
tidy: Everything [A: I say] is something [B: I mean] | So everything [B: I mean] is something [A: I say]
new: A: things I eat / thing I eat | B: things I see / thing I see
truth: true | false
```

<p class="fragment" data-fragment-index="5"><strong>What this shows:</strong> "I mean what I say" can be true while "I say what I mean" is false, so Alice's step is invalid. It does not show that she fails to say what she means.</p>

Reading:
This slide runs the same five steps on a real argument, from a book. What is new is that the logical word "all" is not said out loud, so finding the form means bringing it out. At the Mad Hatter's tea party in *Alice in Wonderland*, the March Hare tells Alice that she should say what she means. Alice answers that she does: at least, she means what she says, and "that's the same thing". The Hatter pounces.

Find the form of Alice's step. The content is two groups: things I say and things I mean. Here the logical words are hidden. "I mean what I say" says that everything I say is something I mean; "I say what I mean" says that everything I mean is something I say. The hidden logical word is "everything", which does the job of "all". With letters (A for things I say, B for things I mean): all A are B; so all B are A. Alice has turned the premise around. The Hatter answers with the method of counterexample: keep the logical words, fill in new content (A for things I eat, B for things I see). "I see what I eat" (everything I eat is something I see) is true of anyone with their eyes open. "I eat what I see" (everything I see is something I eat) is false of everyone, unless they eat chairs and clouds. Same form, true premise, false conclusion: a counterexample to the form. So turning an "all" around is no guarantee.

The March Hare and the Dormouse join in with counterexamples of their own. The Dormouse's is the best: "I breathe when I sleep" is true, and "I sleep when I breathe" is not. Carroll, who taught mathematics and wrote books on logic, wrote a lesson into a tea party: an "all" statement does not run backwards.

What this shows: "I mean what I say" can be true while "I say what I mean" is false, so Alice's premise does not guarantee her conclusion, and her step is invalid. It does not show that Alice fails to say what she means; it shows only that "the same thing" was wrong.

Note: Quotation checked against Project Gutenberg ebook 11, ch. 7 "A Mad Tea-Party" (pool u04-alice-say-what-you-mean, checked: page; curly quotes straightened, inner quotes double inside single as in the pool). It reads cold, so it stays on the slide without an "in plain words" line. The Dormouse's pair is quoted from the next lines of the same page as recorded in the pool entry's checked_against note. The tea party is in the public domain as a book, and the picture is after Tenniel; nothing from any film. The grid comes on clicks after the quotation has been read: logical words marked (the hidden "everything" made visible, our restatement), the form, then the Hatter's counterexample; the last click is the takeaway. ("Hastily" means quickly, without stopping to think.)

---

## Worked example: the bake sale

<!-- outcome: 1 model -->

<!-- .slide: class="compact" -->

> "Everything with peanuts in it is banned from the bake sale. This tray of oat bars has no peanuts in it. So it's allowed."

Same five steps. New: a hidden *not*. "Allowed" is "not banned", so name the content one way.

```form
A: things with peanuts | thing with peanuts
B: things banned from the sale | thing banned from the sale
x: the tray of oat bars
form: All A are B | x is not an A | so: x is not a B
tidy: Every [A: thing with peanuts] is [B: banned] | [x: This tray] is not [A: a thing with peanuts] | So [x: it] is not [B: banned]
new: A: cats / cat | B: animals / animal | x: this dog
truth: true | true | false
```

<p class="fragment" data-fragment-index="5"><strong>What this shows:</strong> the premises could both be true and the oat bars still be banned (for walnuts, say), so the step is invalid. It does not show that the oat bars are banned.</p>

Reading:
Same five steps again, on an everyday argument. What is new is step 2: the argument names one piece of content two ways ("banned" and "allowed"), and a *not* is hidden inside one of them. At this school bake sale, children with peanut allergies make peanuts off-limits: "Everything with peanuts in it is banned from the bake sale. This tray of oat bars has no peanuts in it. So it's allowed."

**Steps 1–3: find the form.** The content is two groups, things with peanuts (A) and things banned from the sale (B), and one individual, the tray of oat bars (x). Step 2 does the work: each piece of content must be named the same way each time. "Has no peanuts in it" is "is not a thing with peanuts": the "no" is a logical word, *not*, and the content is the peanut group again. "Is allowed" is "is not banned": being allowed is just not being banned, so the content is the banned group again, with a *not* in front. Keep the logical words (every, is, not, so) and put in the letters: all A are B; x is not an A; so x is not a B.

**Step 4: fill in new content** that makes both premises plainly true. A: cats. B: animals. x: this dog. All cats are animals: true. This dog is not a cat: true.

**Step 5: is the conclusion plainly false?** "So this dog is not an animal." Yes. The form has carried true premises to a false conclusion: a counterexample to the form, so the step is **invalid**. Said the ordinary way: "that's like saying a dog isn't an animal because it isn't a cat."

Now go back to the bake sale. The counterexample to the form points to a story about the oat bars themselves: they could be banned for some other reason, such as a nut other than peanuts, or no ingredient label. But the method shows only *that* the step can fail. It does not show that the oat bars are banned. They may be fine. This argument comes back as a Venn diagram.

What this shows: the premises could both be true and the oat bars still be banned, so they do not guarantee that the tray is allowed: the step is invalid. It does not show that the oat bars are banned. They are probably fine; it just takes a better reason than "no peanuts" to be sure.

Note: The argument is on the slide plain first; the grid's clicks reveal its columns left to right (logical words marked, the form, the counterexample), then the takeaway. Written for the course. Point at step 2: "is allowed" is "is not banned", the banned group with a "not" in front; it is the one students miss. If a student says "you could draw a Venn diagram": yes, and that comes in the next block, with this very argument.

---

## Worked example: three groups

<!-- outcome: 1 model -->

<!-- .slide: class="compact" -->

> "Every cook at this diner tastes the food while cooking. Every good chef tastes the food while cooking. So every cook at this diner is a good chef."

Same five steps. New: three groups, so three letters, and no individual.

```form
A: cooks at this diner | cook at this diner
B: people who taste the food while cooking | person who tastes the food while cooking
C: good chefs | good chef
form: All A are B | All C are B | so: All A are C
tidy: Every [A: cook here] is [B: a taster] | Every [C: good chef] is [B: a taster] | So every [A: cook here] is [C: a good chef]
new: A: cows / cow | B: mammals / mammal | C: whales / whale
truth: true | true | false
```

<p class="fragment" data-fragment-index="5"><strong>What this shows:</strong> the premises could both be true and the diner's cooks still be mediocre, so the step is invalid. It does not show that the cooks are bad.</p>

Reading:
The last worked example for the method. The steps are the same; what is new is that the argument links three groups and mentions no individual, so its form needs three letters (A, B, C) and no x. Here it is: "Every cook at this diner tastes the food while cooking. Every good chef tastes the food while cooking. So every cook at this diner is a good chef."

**Steps 1–3: find the form.** The content is three groups: cooks at this diner (A), people who taste the food while cooking (B; "tasters", for short) and good chefs (C); there is no individual. Keep the logical words, every, is and so, and put in the letters: all A are B; all C are B; so all A are C. Both premises put a group inside B, and the conclusion says one of those groups is inside the other.

**Step 4: fill in new content** that makes both premises plainly true. A: cows. B: mammals. C: whales. All cows are mammals; all whales are mammals. Both true, no exceptions.

**Step 5: is the conclusion plainly false?** "So all cows are whales." Yes. So the form is no guarantee, and the step is **invalid**. Being in the same big group (mammals; people who taste as they cook) does not put two groups inside each other. Plenty of mediocre cooks taste their food too.

The same filling worked for the start-up pitch, with small changes. That is normal: a handful of well-known groups (whales, cows, mammals; squares, rectangles; cats, dogs, animals) will make a counterexample to almost any invalid form. Keep them in your pocket.

What this shows: the premises could both be true and the cooks at the diner still be mediocre, so they do not guarantee that the cooks are good chefs: the step is invalid. It does not show that the cooks are bad. Lunch there may still be good; there is just no guarantee.

Note: Three letters, so the form needs C as well as A and B. The argument is on the slide plain first; the grid's clicks reveal its columns left to right, then the takeaway. Written for the course. The form is the one logic books call the "undistributed middle"; do not teach the name. If students ask how to find terms quickly: start from the conclusion you want to be false ("all cows are whales"), then check that the premises come out true.

---

## What the method can and cannot show

<!-- outcome: 1 teach -->

<!-- .slide: class="compact" -->

| If… | then… |
|---|---|
| **a counterexample to the form** | the step is **invalid**. |
| **none found** | nothing is shown yet. |
| **either way** | nothing about whether the conclusion is true. |

Not only "all": "If it rained last night, the street is wet. The street is wet. So it rained last night."

<div class="fragment" data-fragment-index="1">

| **Logical words kept** | If P, then Q. | Q. | So P. |
|---|---|---|---|
| **New content** | If Bessie is a whale, she is a mammal. **true** | Bessie is a mammal. **true** | So she is a whale. **false** |

</div>

<p class="fragment" data-fragment-index="2"><strong>What this shows:</strong> the premises could both be true and the conclusion false (a street sweeper came by), so the step is invalid. The method works on "if" too.</p>

Reading:
You have now run the method on four arguments, and it found a counterexample every time. This slide steps back and says, as rules, what a result of the method shows and what it does not, and then shows that the method is not tied to "all". The method of counterexample is powerful, but it has limits, and you should state them as clearly as its strength.

**It can show that a step is invalid.** If the same form, with other terms, carries plainly true premises to a plainly false conclusion, the form does not guarantee its conclusion, and neither does any argument with that form.

**It cannot show that a step is valid.** If you try ten fillings and every one with true premises has a true conclusion, perhaps the form is valid, or perhaps you have not found the right terms yet. Try filling the form all A are B; x is an A; so x is a B as long as you like: you will never get true premises and a false conclusion, but your failure is not a proof. To show that a form is valid, you need a check that looks at *every* possibility, not just the ones you thought of. For arguments about groups there is one, and it comes after the practice: the Venn diagram.

**It says nothing about the conclusion.** A counterexample to the form shows that the premises fail to guarantee the conclusion, not that the conclusion is false. The oat bars may well be allowed; the start-up may make it big. And the method only works on an argument with a form you can write with letters. Many arguments have none; stories deal with them, later.

**It is not only for "all".** The method never needed "all" or "no" in particular: it keeps whatever logical words the argument has. Take this one: "If it rained last night, the street is wet. The street is wet. So it rained last night." The logical words are *if*, *then* and *so*; the content is two whole sentences, "it rained last night" (P) and "the street is wet" (Q). Keep the logical words: if P, then Q; Q; so P. Now fill in new content that makes the premises plainly true: if Bessie is a whale, Bessie is a mammal (true: every whale is a mammal); Bessie is a mammal (true: she is a cow). The conclusion, so Bessie is a whale, is plainly false. A counterexample to the form. Forms with "if" are the next unit's subject; the method is the same.

What this shows: the wet-street argument's premises could both be true and its conclusion false (a street sweeper went by in the night), so they do not guarantee that it rained: the step is invalid. It does not show that it did not rain. And the method that showed it is the one you used on the start-up pitch, with "if" as the logical word instead of "all". First, try it yourself.

Note: The "if" example is shown plain first; then its form and new content (one click), then the takeaway. It is there only to show that the method generalizes: do not drill "if" forms (unit 5). The letters P and Q stand for whole sentences, not groups; say so in one breath. Board summary: "COUNTEREXAMPLE TO THE FORM → INVALID. NONE FOUND → NOTHING YET." A common confusion: students think a filling with a true conclusion "proves" the original. Point out that an invalid form has plenty of fillings with true premises and a true conclusion (all whales are mammals; this blue whale is a mammal; so it is a whale): only one filling with a false conclusion counts.

---

## Try it: find the form

<!-- outcome: 1 practice -->

<!-- .slide: class="compact" -->

Do: Find the content, named the same way each time. Keep the logical words; write a letter for each piece of content. Then say which two arguments share a form.

Q: *Wonderland.* **Alice:** "Everything the Duchess's cook makes is full of pepper. This soup was made by the cook. So it's full of pepper."

Q: *Oz.* **The Lion:** "Every Kalidah has long, sharp claws. That beast has long, sharp claws. So it's a Kalidah."

Q: *Peter Pan.* **Peter:** "No fairy is bigger than my hand. Tink is a fairy. So she isn't bigger than my hand."

Q: *Looking-Glass.* **The Gnat:** "That's a Bread-and-butter-fly, and every Bread-and-butter-fly lives on weak tea with cream in it. So that one lives on weak tea with cream."

Reading:
This practice is steps 1 to 3 alone: finding the form, as on the swim-team slide. In *Alice in Wonderland*, the Duchess's cook puts so much pepper in the soup that everyone in the kitchen sneezes. In *The Wizard of Oz*, the Lion warns his friends about the Kalidahs, monstrous beasts with bodies like bears, heads like tigers and long, sharp claws. In *Peter Pan*, Tinker Bell ("Tink") is a fairy no longer than your hand. In *Through the Looking-Glass*, a Gnat tells Alice about the insects of the Looking-Glass country, among them the Bread-and-butter-fly, whose wings are thin slices of bread-and-butter and which lives on weak tea with cream in it. Do all four before reading on. No counterexamples yet: only the form.

(1) The content: things the cook makes (A), things full of pepper (B), and the soup (x). With the content named one way: all things the cook makes are things full of pepper; this soup is a thing the cook made; so this soup is a thing full of pepper. **Form:** all A are B; x is an A; so x is a B (the swim-team form).

(2) The content: Kalidahs (A), beasts with long, sharp claws (B), and that beast (x). With the content named one way: all Kalidahs are beasts with long, sharp claws; that beast is a beast with long, sharp claws; so that beast is a Kalidah. **Form:** all A are B; x is a B; so x is an A.

(3) The content: fairies (A), things bigger than Peter's hand (B), and Tink (x). The logical words are *no*, *is*, *not* and *so*: "isn't bigger than my hand" is "is not a thing bigger than my hand", with the *not* kept. With the content named one way: no fairies are things bigger than Peter's hand; Tink is a fairy; so Tink is not a thing bigger than Peter's hand. **Form:** no A are B; x is an A; so x is not a B.

(4) The content: Bread-and-butter-flies (A), things that live on weak tea with cream (B), and that insect (x). With the content named one way: that insect is a Bread-and-butter-fly; all Bread-and-butter-flies are things that live on weak tea with cream; so that insect is a thing that lives on weak tea with cream. **Form:** x is an A; all A are B; so x is a B.

**Items 1 and 4 share a form** (all A are B; x is an A; so x is a B), even though item 4 gives its premises in the other order (the order never matters). Notice that items 2 and 4 are both about creatures and sound alike, yet their forms differ: the form is in the logical words that link the content, not in what the argument is about. The next slide asks you to break invalid forms like item 2's.

Note: Five minutes. All four written for the course; facts recorded in `course/worlds.yaml` (the pepper, Wonderland ch. 6; the Kalidahs, Oz ch. 7; Tink's size, Peter Pan ch. 3; the Bread-and-butter-fly, Looking-Glass ch. 3). No counterexample building on this slide: the point is steps 1–3 alone. Watch the logical words in item 3 ("no" and "isn't": both kept, as *no* and *not*) and the order in item 4. "Everything", "every" and "no" are said several ways; in the form each is written one way.

---

## Try it: a counterexample to the form

<!-- outcome: 1 practice -->

<!-- .slide: class="compact" -->

Do: Use the five steps. Read it plainly; find the content; keep the logical words and write the form with letters; fill in new content that makes the premises plainly true; is the conclusion plainly false? If nothing works, say what that shows.

Q: *Oz.* **The Scarecrow:** "Everyone who breathes the scent of these poppies falls asleep. The Lion has fallen asleep. So he has breathed their scent."

Q: *Looking-Glass.* **Humpty Dumpty:** "Every birthday present comes with a card. This cravat was not a birthday present. So it came without a card."

Q: *Peter Pan.* **Wendy:** "Every grown-up has forgotten how to fly. Mother is a grown-up. So Mother has forgotten how to fly."

Reading:
This practice adds steps 4 and 5: all five steps, as on the start-up, bake-sale and diner slides. In L. Frank Baum's *The Wonderful Wizard of Oz*, Dorothy and her friends cross a field of red poppies whose scent sends people to sleep; the Scarecrow, stuffed with straw, does not breathe and stays awake. In *Through the Looking-Glass*, Humpty Dumpty boasts of his cravat (a kind of necktie), a present from the White King and Queen that was not for his birthday. In *Peter Pan*, children can fly to Neverland, and Wendy is the oldest of the Darling children. Decide on all three before reading on.

(1) **Invalid.** With the content named one way: all those who breathe the scent of the poppies are those who fall asleep; the Lion is one who fell asleep; so the Lion is one who breathed the scent. The form: all A are B; x is a B; so x is an A, the same form as the start-up pitch. New content: all whales are mammals; Bessie the cow is a mammal; so Bessie is a whale. Notice that the Scarecrow's conclusion may well be true (the Lion was in the poppy field). The counterexample shows only that his premises do not guarantee it: the Lion could have fallen asleep because he was tired.

(2) **Invalid.** With the content named one way ("came without a card" is "is not a thing that comes with a card"): all birthday presents are things that come with a card; the cravat is not a birthday present; so the cravat is not a thing that comes with a card. The form: all A are B; x is not an A; so x is not a B, the bake-sale form. New content: all cats are animals; my goldfish is not a cat; so my goldfish is not an animal.

(3) **No new content works.** The form: all A are B; x is an A; so x is a B. Every filling with true premises has a true conclusion. That alone proves nothing, but the Venn diagram, next, does: once the part of the grown-up circle outside the forgetters' circle is shaded, Mother's mark is forced into the overlap, and there is no line for it to sit on. **Valid.** (Whether the first premise is true is another question.)

Note: Five minutes. All three written for the course; facts recorded in `course/worlds.yaml` (the poppy field, Oz ch. 8; Humpty Dumpty's cravat as an un-birthday present, Looking-Glass ch. 6; grown-ups forget how to fly, Peter Pan ch. 17). Item 3 is there to make students say "no counterexample found shows nothing yet"; the Venn diagram on the next slides is the check that settles it.

---

## Is there any counterexample? Draw the diagram

<!-- outcome: 2 teach -->
<!-- outcome: 2 model -->

<!-- .slide: class="compact" -->

```passage marks=off
The bake-sale argument again: "Everything with peanuts is banned. The oat bars have no peanuts. So they're allowed."
```

- **Draw** a circle per group. "All A are B": shade the part of A outside B.
- **Place** x's mark; if the premises leave two places open, put it **on the line**.
- **Look.** Conclusion shown: **valid**. Not shown: **invalid**, and the open side of the line is a counterexample.

<p class="fragment" data-fragment-index="1"><strong>The form:</strong> all A are B; x is not an A; so x is not a B.</p>

```venn
A: things with peanuts | thing with peanuts
B: things banned from the sale | thing banned from the sale
x: the tray of oat bars
premises: All A are B @3 | x is not an A @4
so: x is not a B @5
```

<p class="fragment" data-fragment-index="6"><strong>What this shows:</strong> the open side of the line, a tray with no peanuts that is banned anyway, is a counterexample: invalid. It does not show the tray is banned.</p>

Reading:
The method of counterexample can show that a step is invalid, but never that it is valid: if you cannot think of the right new content, nothing is shown. This slide starts a new tool that fixes that, for arguments about groups, and it uses an argument you have already met, the bake-sale argument, so you can compare the two tools. The three rules for drawing and reading the diagram are on the slide: draw, place, look. For arguments about groups there is a check that does not depend on luck: the **Venn diagram** from 4A. It looks at every possibility at once, so it can show that a step is valid; and when a step is invalid, it shows you where the counterexample is.

Use it after finding the form. The bake-sale argument has the form all A are B; x is not an A; so x is not a B, with A for things with peanuts, B for things banned from the sale, and x for the tray of oat bars. Now draw the form's diagram, the 4A way.

**Draw a circle for each group,** overlapping, inside a frame that stands for everything else. **Draw each premise.** "All things with peanuts are banned" says there is nothing in the peanut circle outside the banned circle, so that part is shaded: empty (click 3). "The tray has no peanuts" puts the tray's mark outside the peanut circle (click 4). That leaves two places it could be: inside the banned circle (banned without peanuts) or outside both circles (neither). The premises do not say which, so the mark sits **on the line** between them, as in 4A.

**Look.** The conclusion is "the tray is not banned". For it to be shown, the mark would have to be wholly outside the banned circle (click 5). It is on the line, so the conclusion is not shown: **invalid**. And the diagram tells you more. The far side of the line, inside the banned circle, is a place the premises leave open where the conclusion is false: a tray with no peanuts that is banned anyway. That is a **counterexample**, read straight off the picture. Turn it into a story: the oat bars have walnuts in them, or no ingredient label. **Whenever the mark ends up on a line and the conclusion is not shown, the open side of the line is a counterexample.**

What this shows: the far side of the line is a place the premises leave open, a tray with no peanuts that is banned anyway, so the premises do not guarantee that the tray is allowed. The diagram has found the same verdict as the cats and dogs, invalid, without anyone having to think of new content. It does not show that the tray is banned.

Note: Six clicks: the form, the two circles, the shading, the mark on the line, the conclusion with its computed verdict, the takeaway. The argument is on the slide plain first. Written for the course. This is the block's main slide; say the order aloud: find the form, draw it, look. The key sentence: "the open side of the line is a counterexample." A Venn diagram has no mark for "something is here", so the counterexample is said in words. Shading is only for statements about whole groups; a statement about x places the mark and shades nothing.

---

## Worked example: reading off the counterexample

<!-- outcome: 2 model -->

<!-- .slide: class="compact" -->

```passage marks=off
The start-up pitch again: "Every company that made it big had a charismatic founder. Our founder is charismatic. So we're going to make it big."
```

Same three moves: draw, place, look. New: the second premise puts the mark inside a circle, not outside one.

<p class="fragment" data-fragment-index="1"><strong>The form:</strong> all A are B; x is a B; so x is an A.</p>

```venn
A: companies that made it big | company that made it big
B: companies with a charismatic founder | company with a charismatic founder
x: the start-up
premises: All A are B @3 | x is a B @4
so: x is an A @5
```

<p class="fragment" data-fragment-index="6"><strong>What this shows:</strong> a company with a charismatic founder can fail to make it big, so the pitch gives investors no guarantee. It does not show that the start-up will fail.</p>

Reading:
This slide practices the three moves from the last slide (draw, place, look) on a second argument you have met, the start-up pitch. The moves are the same; what changes is where the second premise puts x: inside B this time, not outside A. The method of counterexample showed the pitch invalid with whales and a cow; now the diagram reaches the same verdict and points to the counterexample. Here is the start-up pitch from earlier: every company that made it big had a charismatic founder; our founder is charismatic; so we're going to make it big. Its form, found on the method slide, is all A are B; x is a B; so x is an A. Draw it.

"All companies that made it big are companies with a charismatic founder" shades the part of the made-it-big circle outside the charismatic circle (click 3). "The start-up has a charismatic founder" puts its mark inside the charismatic circle (click 4). But where inside it? Two parts are open: the overlap (made it big) and the charismatic circle alone (did not). Nothing says which, so the mark sits on the line between them.

The conclusion, "the start-up made it big", needs the mark wholly inside the made-it-big circle (click 5). It is on the line, so the conclusion is not shown: **invalid**. Now read the counterexample off the open side of the line: a company with a charismatic founder that did not make it big. That is a real possibility, and a common one. The diagram has found by drawing what the method of counterexample found with whales and Bessie the cow: the premises leave room for the conclusion to be false. It is a form you drew in 4A, and its diagram has the same open side of the line.

What this shows: the open side of the line is a company with a charismatic founder that did not make it big, so the pitch's premises leave room for its conclusion to be false, and investors get no guarantee. It does not show that the start-up will fail; it shows that a charismatic founder is not enough to promise success.

Note: Six clicks: the form, the circles, the shading, the mark on the line, the conclusion with its verdict, the takeaway. Written for the course; the pitch is the one from the method slide. Ask "where can the mark go?" before click 2, and "what is on the far side of the line?" after click 3. Students should say the counterexample in words, not just "invalid".

---

## A "no" premise: shade the overlap

<!-- outcome: 2 teach -->
<!-- outcome: 2 model -->

<!-- .slide: class="compact" -->

```passage marks=off
"No clearance item can be returned. This lamp was a clearance item. So it can't be returned."
```

Same three moves. New: a "no" premise, and a diagram that shows the step valid.

<p class="fragment" data-fragment-index="1"><strong>The form:</strong> no A are B; x is an A; so x is not a B.</p>

```venn
A: clearance items | clearance item
B: returnable items | returnable item
x: the lamp
premises: No A are B @3 | x is an A @4
so: x is not a B @5
```

<p class="fragment" data-fragment-index="3"><strong>"No A are B":</strong> shade the overlap. Nothing is in both groups.</p>
<p class="fragment" data-fragment-index="4"><strong>"x is an A":</strong> A has one unshaded part, so the mark goes there.</p>
<p class="fragment" data-fragment-index="5"><strong>Look.</strong> The conclusion is in the picture. <strong>Valid.</strong></p>
<p class="fragment" data-fragment-index="6"><strong>What this shows:</strong> if both premises are true, the lamp cannot be returned, so anyone who disagrees has to question a premise, not the step.</p>

Reading:
The last two slides drew "all" premises and found invalid steps. This slide adds two things: a new kind of premise, "no", with its own drawing rule, and the case the method of counterexample could never handle, a diagram that shows a step **valid**. The moves are the same: draw, place, look. The lamp argument is on the slide. First find the form. The groups are clearance items (A) and returnable items (B); the lamp is x. Keeping the logical words: no clearance items are returnable items; the lamp is a clearance item; so the lamp is not a returnable item. With letters: no A are B; x is an A; so x is not a B. The first premise is a new kind: a **"no" premise**, which says that nothing is in *both* groups.

**Draw a circle for each group,** clearance items and returnable items. **Draw each premise.** Where would a returnable clearance item go? In the overlap. "No clearance items are returnable" says there are none, so the **overlap is shaded**: empty (click 3). This is the one new drawing rule. 4A's "all" premise shaded the part of the first circle *outside* the second; "no" shades the part they *share*. The second premise puts the lamp's mark inside the clearance circle, in a part that is not shaded. There is only one such part, the clearance circle alone, so the mark goes there, not on a line (click 4).

**Look.** The conclusion is "the lamp is not a returnable item". The mark is wholly outside the returnable circle, so the conclusion is in the picture (click 5): **valid**. There is no open side of a line, so there is nowhere for a counterexample to be. Since the diagram checks every possibility at once, there is **no counterexample to find**. This is what the method of counterexample could never show. If you want to argue with the conclusion, you have to argue with a premise: perhaps the store's rule has an exception.

What this shows: if both premises are true, the lamp cannot be returned; there is no counterexample anywhere to find. That does not make the conclusion true. It means that the only way to argue is with a premise: is the store's rule really without exceptions, and was the lamp really a clearance item?

Note: Six clicks: the form, the circles, the "no" premise and its shading, the mark, the conclusion with its computed verdict, the takeaway. The lamp argument is on the slide plain first. Written for the course. The only new idea is "no: shade the overlap"; say it aloud and contrast it with 4A's "all". Ask "where would a returnable clearance item go?" before the first click. This is the slide that shows the diagram proving validity: say aloud "it checks every possibility, so there is nothing left to find."

---

## Three groups: a chain

<!-- outcome: 2 model -->

<!-- .slide: class="compact" -->

```passage marks=off
"Every apprentice on this site is a union member. Every union member is covered by the accident insurance. So every apprentice is covered."
```

Same three moves. New: three groups, so three circles.

<p class="fragment" data-fragment-index="1"><strong>The form:</strong> all A are B; all B are C; so all A are C.</p>

```venn
A: apprentices | apprentice
B: union members | union member
C: insured workers | insured worker
premises: All A are B @3 | All B are C @4
so: All A are C @5
```

<p class="fragment" data-fragment-index="3">"All A are B": shade <strong>every</strong> part of A outside B.</p>
<p class="fragment" data-fragment-index="4">"All B are C": shade every part of B outside C.</p>
<p class="fragment" data-fragment-index="5">Is all of A outside C shaded? Yes: <strong>valid</strong>.</p>
<p class="fragment" data-fragment-index="6"><strong>What this shows:</strong> if both premises are true, every apprentice is covered. Any doubt has to be about a premise: is every apprentice really in the union?</p>

Reading:
The diner argument needed three letters; this slide shows how the diagram handles three groups. The moves are the same (draw, place, look); what is new is a third circle, so each "all" premise now shades two parts instead of one. Some arguments link three groups in a chain: "Every apprentice on this site is a union member. Every union member is covered by the accident insurance. So every apprentice is covered." The groups are apprentices (A), union members (B) and insured workers (C). Keeping the logical words (every, is, so), the form is: all A are B; all B are C; so all A are C.

With three groups, one thing could be in all three groups, in any two, in any one, or in none: eight possibilities. The diagram has a place for each (seven regions inside the circles, plus the space outside), so it still checks every possibility at once.

**Draw three circles,** overlapping so that every combination has a place: apprentices, union members, insured workers. **Draw each premise.** "All apprentices are union members" says that no apprentice is outside the union circle. With three circles, the apprentice circle has *two* parts outside the union circle: one inside the insured circle and one outside it. Shade both (click 3). That is the one new habit: shade *every* part the premise says is empty. "All union members are insured workers" shades every part of the union circle outside the insured circle, again two parts (click 4).

**Look.** The conclusion needs every part of the apprentice circle outside the insured circle to be shaded. There are two such parts, and both are shaded, one by each premise (click 5). So the conclusion is in the picture: **valid**. Neither premise alone was enough: each shaded half of what the conclusion needs. Compare the diner argument, where both premises pointed *into* the same group: that form was invalid. Here the groups are linked end to end.

What this shows: if both premises are true, every apprentice is covered; there is no counterexample to find. So an apprentice who wants to be sure should check the premises, not the step: is every apprentice on the site really a union member, and does the insurance really cover every member?

Note: Six clicks: the form, the three circles, each premise, the conclusion, the takeaway. The argument is on the slide plain first. Written for the course. Go slowly: the three-circle picture is new, and the new habit is "shade every part the premise empties" (two areas for each premise here). Point at the lone unshaded part of the apprentice circle: apprentices who are union members and insured. Nothing says anyone is there; blank never means "something is here". This is the unit's only three-circle diagram.

---

## The same check, written as a table

<!-- outcome: 2 teach -->

<!-- .slide: class="compact" -->

The bake-sale argument once more, as a table of cases: "Everything with peanuts is banned. The oat bars have none. So they're allowed."

<div class="world-venn">

```world
A: things with peanuts | thing with peanuts
B: things banned from the sale | thing banned from the sale
x: the tray of oat bars
cases: A: peanuts / no peanuts | B: banned / not banned
premises: All A are B "Everything with peanuts is banned" @2 | x is not an A "The tray has no peanuts" @3
so: x is not a B "So it's allowed" @4
```

```venn
A: things with peanuts | thing with peanuts
B: things banned from the sale | thing banned from the sale
x: the tray of oat bars
premises: All A are B @2 | x is not an A @3
so: x is not a B @4
numbers: on
```

</div>

<p class="fragment" data-fragment-index="5"><strong>What this shows:</strong> case 3 (no peanuts, banned anyway) is left open, so the step is invalid.</p>

Reading:
This slide does not add a new verdict: it writes the Venn check you just learned in a second way, on the bake-sale argument, whose diagram you have already seen, so you can match each part of the table to the picture. You will meet this way of writing it again in the next unit, so here it is once. Instead of drawing regions, **list every case** in a table, called a **world table** because each case is one way the world could be. For one thing and two groups there are only four: 1. peanuts, banned; 2. peanuts, not banned; 3. no peanuts, banned; 4. no peanuts, not banned. Each case is one region of the Venn diagram, and the numbers printed in the diagram show which. For example, peanut-butter cookies are case 1, peanut brittle let in by mistake would be case 2, walnut brownies are case 3, and plain oat bars are case 4.

**Each premise crosses out the cases it forbids.** "Everything with peanuts is banned" forbids case 2, peanuts and not banned (click 2). In the table, case 2 is struck through: that premise rules it out, and the other three cases fit it. In the diagram, region 2 is shaded. **Crossing out a case and shading its region are the same act**: both say "nothing is here". "The tray has no peanuts" forbids the cases in which the tray has peanuts, 1 and 2 (click 3). In the diagram that premise shades nothing, because it is only about the tray, but it moves the tray's mark out of the peanut circle, onto the line between regions 3 and 4: the two cases still possible.

**Look at the cases left** (click 4). The conclusion, "the tray is allowed", is true in case 4 and false in case 3: no peanuts, and banned anyway. A case the premises leave open in which the conclusion is false is a counterexample, and it is the same one the diagram showed on the far side of the line. If the conclusion had been true in every case left, there would be no counterexample to find, and the step would be valid.

The table is just another way to see what the diagram shows. With three groups it would need eight cases, which is why the Venn diagram is the quicker tool for this unit. In the next unit, about "if" and "or", tables like this one become the main tool.

What this shows: case 3, a tray with no peanuts that is banned anyway, is left open by both premises, and the conclusion is false in it. So the table reaches the same verdict as the diagram, by listing cases instead of drawing regions: the step is invalid. It does not show that the tray is banned.

Note: Five clicks: the empty table and diagram, each premise, the conclusion, the takeaway; the table and the diagram move together. The argument is on the slide plain first. This slide is a bridge to unit 5's truth tables only: it is not practiced, and it is not in the Check yourself or the activity. Leave it for the reading if short of time. Say "fits" and "ruled out" for premises, never "true in a row". Point from each struck-out case to its shaded region by number; the one non-match (premise 2 crosses out case 1 but shades nothing) is worth a sentence: a premise about the tray moves the mark instead.

---

## Try it: Venn diagrams

<!-- outcome: 2 practice -->

<!-- .slide: class="compact" -->

Do: Find the form, then use a Venn diagram. Is the conclusion shown? If not, read a counterexample off the open side of the line.

Q: *Peter Pan.* **John:** "No pirate can fly. The crocodile is not a pirate. So the crocodile can fly." Read the diagram.

```venn
A: pirates | pirate
B: creatures that fly | creature that flies
x: the crocodile
premises: No A are B | x is not an A
so: x is a B
verdict: off
```

Q: *Looking-Glass.* **Alice:** "Everyone who walks into this wood forgets their name. The Gnat has stayed outside it. So the Gnat remembers his name." Draw it on paper.

Q: *Oz.* **Dorothy:** "No one stuffed with straw ever gets hungry. The Scarecrow is stuffed with straw. So he never gets hungry." Draw it on paper.

Reading:
This practice uses the three Venn moves (draw, place, look) on arguments with "all" and "no" premises. In J. M. Barrie's *Peter Pan*, John is one of the three Darling children whom Peter teaches to fly; Captain Hook's pirates cannot fly, and a crocodile hunts Hook around the island. In Lewis Carroll's *Through the Looking-Glass*, Alice walks into a wood where things have no names, and inside it she cannot remember her own; a Gnat, an insect about the size of a chicken, talks with her before she goes in. In *The Wizard of Oz*, the Scarecrow, whose mouth is only painted on, tells Dorothy that he is never hungry. Decide on all three before reading on.

(1) **Invalid.** The form: no A are B; x is not an A; so x is a B. In the diagram the overlap is shaded (no pirate flies), and the crocodile's mark is outside the pirate circle, on the line between the flying circle alone and the space outside both. The conclusion needs the mark wholly inside the flying circle. It is on the line, so the conclusion is not shown. The open side of the line, outside both circles, is a counterexample: a creature that is neither a pirate nor a flier. It is the real crocodile, which swims.

(2) **Invalid.** Let A be "those who walk into the wood" and B "those who forget their names"; x is the Gnat. "Has stayed outside" is "is not one who walks into the wood", and "remembers his name" is "is not one who forgets". Keeping the logical words: all A are B; the Gnat is not an A; so the Gnat is not a B. It is the bake-sale form. Shade the part of A outside B; the Gnat's mark goes outside A, on the line of the B circle. The conclusion needs it wholly outside B, so it is not shown. The open side of the line, inside B, is a counterexample: the Gnat forgets his name without entering the wood, for some other reason.

(3) **Valid.** Let A be "those stuffed with straw" and B "those who get hungry"; x is the Scarecrow. Keeping the logical words: no A are B; the Scarecrow is an A; so the Scarecrow is not a B. It is the lamp argument's form. Shade the overlap; the mark goes in the one unshaded part of the straw circle, wholly outside the hungry circle. The conclusion is in the picture, and there is no line for it to sit on: no counterexample.

Note: Six minutes. All three written for the course; facts recorded in `course/worlds.yaml` (pirates cannot fly, the crocodile, Peter Pan; the wood where things have no names and the Gnat, Looking-Glass ch. 3; the Scarecrow is never hungry, Oz ch. 3). The diagram's verdict is off on purpose: students judge it. Items 2 and 3 are drawn on paper: check that they shade the right part (the part of A outside B for "all"; the overlap for "no") and that the Gnat's mark sits on the line.

---

## Arguments with no form: tell a story

<!-- outcome: 3 teach -->
<!-- outcome: 3 model -->

No form to write with letters, no groups to draw? Look for a counterexample directly: a **story** with every premise true and the conclusion false.

| The argument | A story |
|---|---|
| "The boss's car is gone from the lot. So she must have left work." | Her brother borrowed the car at lunch. She is still at her desk. |

**Possible?** Then the step is not valid. **Surprising?** Then it may still be strong.

Reading:
So far every argument had a form you could write with letters, and the arguments about groups could be drawn. This slide gives the tool for everything else: a story. Most arguments do not come with a form you can write as "all A are B". "The boss's car is gone from the lot, so she must have left work" is about a car and a person, not about groups. Its only logical words are "so" and "must": whatever link it relies on lies in its content, in what cars and workdays are like. So writing it with letters shows nothing useful, and there are no groups to draw as circles. But you can still look for a counterexample, the way 4A's test first suggested: **tell a story** in which every premise is true and the conclusion is false.

Here is one. Her brother borrowed the car at lunch, and she is still at her desk. The premise is true in that story (the car is gone), and the conclusion is false (she has not left). A story needs only three things: every premise true, the conclusion false, and nothing impossible. If you can tell one, the step is not a guarantee, whatever words it uses. Notice the "must": as you learned in 4A, certainty words are not reliable guides. The story shows that this "must" claims too much.

But a story does not end the matter. The next question is the one from 4A: **would that story be surprising?** If the boss always drives herself and nobody else uses her car, the borrowed-car story is a surprise, and the argument, read as aiming at likelihood, is strong. If her brother borrows the car every Tuesday, it is weak. The next slide does this step by step.

Note: Written for the course. The point of the slide: stories work on arguments that fit no form, and the verdict depends on how surprising the story is. 4A introduced "look for a story" informally; this is the same idea, now called a counterexample.

---

## Worked example: a story, step by step

<!-- outcome: 3 model -->

<img class="sticker" src="deck-images/u04/wrong-mailbox.png" alt="Two metal mailboxes side by side on a wooden wall, an envelope sticking out of one">

```passage
[p: I mailed the rent check across town on Monday, and today is Thursday]. {So} [c: the landlord must have it by now].
```

The story test as three steps, to use every time.

<p class="fragment" data-fragment-index="2"><strong>1. Grant the premises.</strong> Mailed Monday; it's Thursday.</p>
<p class="fragment" data-fragment-index="3"><strong>2. Tell a story.</strong> The carrier puts it through the door of number 14, not 41.</p>
<p class="fragment" data-fragment-index="4"><strong>3. Possible? Surprising?</strong> Possible: <strong>not valid</strong>. Fairly surprising: <strong>fairly strong</strong>.</p>

Reading:
The last slide told one story for one argument. This slide turns that move into three steps you can use on any argument with no form: grant the premises, tell a story, then ask whether it is possible and whether it is surprising. Read the argument plainly, then mark it: one premise (two facts that work as one: the day it was mailed, and today), "so", and a conclusion with a "must".

**Step 1: grant the premises.** Suppose the check really was mailed across town on Monday, and it really is Thursday.

**Step 2: tell a story** in which both are true and the conclusion is false. Here is one: the letter carrier misreads the address and puts the envelope through the door of number 14 instead of 41, where it sits under a pile of flyers. Check it: mailed Monday, true; today is Thursday, true; the landlord has the check, false.

**Step 3: ask two questions about the story.** Is it possible? Yes: nothing in it contradicts either premise. So the step is **not valid**, and the "must" claims more than the premises give. Is the story surprising? Fairly: most cross-town letters arrive within three days, though not all. So, read as aiming at likelihood (which, for a prediction about the mail, it should be), the argument is **fairly strong**.

You could tell other stories: the post office is closed for a holiday, the check fell behind a sorting machine. You need only one to show that the step is not a guarantee. The repair slides, later, put this story on a map.

Note: Four clicks: the marks, then the three steps. Written for the course. This is the step-by-step model for stories. Students will want to say "but it probably arrived": exactly, and that is step 3's second question. The premise box joins two facts because they work as one (cover test: neither alone says anything about Thursday).

---

## Try it: tell a story

<!-- outcome: 3 practice -->

<!-- .slide: class="compact" -->

Do: Tell a story in which the premises are true and the conclusion false. Is it possible? Would it be surprising? So: valid, strong or weak?

Q: *Wonderland.* **The White Rabbit:** "I'm late, and the Duchess can't bear to be kept waiting. So she'll be savage with me."

Q: *Oz.* **Dorothy:** "The Wizard promised to send me home once I'd done what he asked, and I've done it. So I'll be home in Kansas soon."

Reading:
This practice uses the three story steps from the rent-check slide. In *Alice in Wonderland*, the White Rabbit hurries past Alice, worried that the Duchess will be savage if he has kept her waiting. In *The Wizard of Oz*, the Wizard promises to send Dorothy home to Kansas if she kills the Wicked Witch of the West, and she does. Decide on both before reading on.

(1) **Not valid; fairly strong.** A story: the Duchess is late herself, busy with her baby, and never notices. Possible, so the step is not a guarantee. Surprising? Somewhat: the Rabbit knows the Duchess. Read as a prediction, the step is fairly strong. (It is the prediction family: from her past temper to her next one.)

(2) **Not valid; weak.** A story: the Wizard has no magic at all, or his way home fails. Possible, and in fact it is roughly what happens: the Wizard turns out to be an ordinary man, and his balloon floats away before Dorothy can climb in. Is the story surprising? Not very. The argument leans on an unstated premise, that the Wizard can and will keep his promise, and nothing in the premises supports it. It is the authority family. Weak.

Notice that in both cases you found a story, and yet the verdicts differ. The next slide is about why.

Note: Four minutes. Both written for the course; facts recorded in `course/worlds.yaml` (the Rabbit and the Duchess, Wonderland ch. 2; the Wizard's promise and the balloon, Oz chs. 11 and 17). Any reasonable story earns credit; the point is to judge how surprising it is.

---

## One counterexample does not sink an inductive argument

<!-- outcome: 3 teach -->

<!-- .slide: class="compact" -->

```passage marks=off
"Most weekday mornings the 6:40 bus is on time, and Thursday is a weekday. So it'll probably be on time on Thursday."
```

So far one counterexample settled the verdict. For an argument that claims only "probably", it does not.

```groups
A: weekday mornings | weekday morning
B: mornings the 6:40 bus is on time | morning the 6:40 bus is on time
x: Thursday
dots: A&B 17 @2, A 3 @3
x in: A&B @4
say: Most A are B @3 | x is an A @4 | so: x is probably a B @4
```

<div class="fragment" data-fragment-index="5">

| The argument claims… | You find one counterexample, and… |
|---|---|
| **a guarantee** (deductive) | it is settled: **invalid** |
| **likelihood** (inductive) | nothing is settled: there is always one. Ask **how surprising**, and **how many**. |

</div>

<p class="fragment" data-fragment-index="6"><strong>What this shows:</strong> the 3 late mornings are real counterexamples, and the 6:40 bus argument is still strong (17 of 20), so finding one counterexample does not make it weak.</p>

Reading:
The story slides ended on a second question, "is the story surprising?", which matters only for arguments that aim at likelihood. This slide says why. Up to now, finding one counterexample settled the verdict: invalid. Here is the biggest difference between the two kinds of argument in this unit. For an argument that claims a guarantee, **one counterexample settles it**: the step is invalid, and nothing more needs to be found. For an inductive argument, **a single counterexample, by itself, shows nothing about whether it is weak**, because an inductive argument always has one.

The count picture is in 4A's style. Over the last 20 weekday mornings, the 6:40 bus came on time on 17 and was late on 3. The argument: most weekday mornings the 6:40 is on time; Thursday is a weekday morning; so it will probably be on time on Thursday. Look at the 3 dots in the left circle only. Each of them is a weekday morning when the bus was late: a case where the premise "it was a weekday morning" was true and "the bus was on time" was false. **Those 3 mornings are counterexamples.** And the argument is still strong: 17 of 20. The argument never claimed every morning; "most" and "probably" made room for the 3.

This is true of every inductive argument. In 4A you met six families (generalization, prediction, authority and testimony, analogy, cause, best explanation), and each one's conclusion says more than its premises. So there is always a story in which the extra part is false. Russell's chicken had one: a morning when the farmer brings an ax. That story is what happened, and on the evidence the chicken had, it would have been a great surprise, so the chicken's argument was strong. So for inductive arguments the questions change. Not "is there a counterexample?" (there always is) but **how surprising would it be**, and, when there is a record, **how many** counterexamples are there, out of how many cases? A story that would surprise nobody, or a record full of exceptions, shows that a step is weak. One exception does not.

What this shows: each of the 3 late mornings is a real counterexample, a weekday morning when the bus was not on time, and the argument is still strong, because the record is 17 on time out of 20. So pointing to one late morning does not make the argument weak. It would take a story that surprises nobody, or a record full of late mornings, to do that.

Note: Six clicks: the empty circles, the 17 on-time mornings, the 3 late ones with "most", Thursday's diamond and the conclusion, the table, the takeaway. The argument is on the slide plain first. The count picture's numbers are illustrative; the bus is written for the course. "Counterexample" is used here, as in the rest of the lecture, for a case with the premises true and the conclusion false: each late morning is such a case for the step "it's a weekday morning, so the bus is on time". The chicken is a callback from 4A (registered with `also: ['04b']`); the ax is our addition, as in 4A. This slide replaces the earlier draft's "there is always a story" table. If students ask how many is too many: units 6–10 give each family its own questions; here a rough judgment is enough.

---

## Same form, different strength

<!-- outcome: 3 teach -->
<!-- outcome: 4 model -->

<!-- .slide: class="compact" -->

> "Every ice cube I've seen left in a warm room melted. So all ice left in a warm room melts."
>
> Someone who has never left an English-speaking town: "Everyone I've met speaks English. So everyone speaks English."

Validity belongs to the form. Does strength?

<div class="fragment" data-fragment-index="1">

| | The ice argument | The English argument |
|---|---|---|
| **The form** | Every A I have seen was a B. So all A are B. | the same |
| **Verdict** | **strong** | **weak** |
| **Why** | warmth melts ice everywhere | languages differ from place to place |

</div>

<p class="fragment" data-fragment-index="2"><strong>What this shows:</strong> the two arguments have exactly the same form, yet one is strong and the other weak, so no check of the form alone can tell strong from weak.</p>

Reading:
The last slide showed that one counterexample does not make an inductive argument weak. This slide shows the other half: sharing a form does not make two inductive arguments equally strong. Early in the lecture you learned that validity belongs to the form; the question now is whether strength does. Here is one more difference, and it explains why this lecture's first method works only for guarantees. Fill a valid form with any terms you like, and it stays valid: that is what "validity belongs to the form" meant. Now take an inductive form, the generalization from 4A: every A I have seen was a B; so all A are B. Here it is filled in two ways.

First: every ice cube I have seen left in a warm room has melted, so all ice left in a warm room melts. That is **strong**. Second, from someone who has never left a small English-speaking town: everyone I have met speaks English, so everyone speaks English. That is **weak**: the people they have met are nothing like a fair sample of the world. The same form, and very different strength. What makes the difference is not the form at all. It is what you know about the content: that ice melts because of warmth, which works the same everywhere, while the language people speak depends on where they live, and your sample came from one place.

So strength is not in the form, and you cannot judge an inductive step by writing it with letters and filling in new content. That is why the method of counterexample works for validity and not for strength, and why units 6 to 10 of this course give you questions about content: is the sample like the rest? is the source reliable here? are the cases alike where it matters? Hume, at the end of this lecture, gives the deeper reason.

What this shows: the ice argument and the English argument have exactly the same form, yet the first is strong and the second weak. So no check of the form alone (no letters, no new content, no picture) can tell a strong inductive argument from a weak one. To judge the English argument, you have to know something about the world: that languages differ from place to place.

Note: Two clicks: the table (the shared form, the verdicts and why), then the takeaway. The two arguments are on the slide plain first. The table and both fillings are ours; the old first row (a valid form, always valid) is now said only in the Reading. Ice is also the example used (in the earlier draft) for Mill's point; here it stands on its own. Keep "strong" honest: the ice conclusion is true as far as anyone knows; the English one is plainly false. Do not use ravens (an all-black claim with known albino exceptions muddles the point). Hume's slide "What Hume's argument shows" refers back here.

---

## Repair: "all" or "most"

<!-- outcome: 3 teach -->
<!-- outcome: 3 model -->

<!-- .slide: class="compact" -->

> "I mailed the check across town on Monday, and it's Thursday. So the landlord must have it."

Repair: **"all"** makes it valid, but is it true? **"Most"** makes it strong.

<div class="map-pair">
<div class="fragment" data-fragment-index="1">

```argmap
C*: The landlord has the rent check by now
P: Mailed across town on Monday; today is Thursday
U (unstated): Every letter mailed across town arrives within three days
O: It could go through the wrong door
P + U -> C [deductive, valid]
O -x U
```

</div>
<div class="fragment" data-fragment-index="2">

```argmap
C*: The landlord probably has the rent check by now
P: Mailed across town on Monday; today is Thursday
U (unstated): Most letters mailed across town arrive within three days
P + U -> C [inductive, strong]
```

</div>
</div>

<p class="fragment" data-fragment-index="3"><strong>What this shows:</strong> the story breaks the "all" but not the "most", so charity picks "most": strong.</p>

Reading:
You now have two ways to judge a step: look for a counterexample, and, for an inductive step, ask how surprising it is. This slide shows what to do once a story has broken a step: repair it by writing in the general premise, the rule on the slide. The example is the rent-check argument from the story slides. Start with where the wrong-door story lands on a map. It does not deny either fact in the solid box: the check was mailed, and it is Thursday. It is a case in which the unstated premise in the dashed box is false, so it is an objection to the step, and it lands on the dashed box, where every objection to the step lands (lecture 3A).

When a story or a counterexample breaks a step, the arguer can repair it by writing in the missing **general premise**, the claim about a whole group that would make the conclusion follow. You learned to find these in lecture 2B. Here are two repairs of the rent-check argument.

On the left, the general premise is written with "all": every letter mailed across town arrives within three days. Now the step is **valid**: its form is all A are B; x is an A; so x is a B. Try to tell a story with all the premises true and the conclusion false, and you cannot; the story about number 14 now makes the new premise false. That is why it lands on the dashed box, which is marked challenged. Writing in the right "all" premise always makes an argument valid, but it never makes the conclusion any safer. The doubt has moved, from the step into a premise, and "every letter arrives within three days" is false (letters do go astray). So the argument is valid but not sound.

On the right, the premise is written with "most": most letters mailed across town arrive within three days. That is very probably true. The conclusion has to change to match: the landlord *probably* has the check. The step is now inductive and **strong**, with the form most A are B; x is an A; so x is probably a B. And look at the map. The story about number 14 is no longer an objection to anything: "most" allows for a few letters that go astray, just as the bus argument's "most" allowed for 3 late buses. The challenged mark is gone.

Which repair is better? The one the arguer would accept that makes the argument best *overall*, the principle of charity from 2B. The arguer has no grounds for claiming that *every* letter arrives in three days, and excellent grounds for "most". So the charitable reading is the one on the right, with the "must" softened to "probably".

What this shows: the argument can be made valid only by adding an "all" that is false, or strong by adding a "most" that is true. Charity picks the second, so the fair verdict on what was said is: a strong argument, with "must" softened to "probably". It does not show that the landlord has the check.

Note: The argument is on the slide plain first; then the "all" map, then the "most" map, then the takeaway, which says what changed (the challenged mark is gone). Two maps side by side; no arrows between them. Written for the course. The slide says what changed: the "most" box carries no objection, so it is not challenged. Point at the badges: left solid with "∴ deductive", right dashed with "≈ inductive". A repair is a new argument, as in 3B; it is not drawn as a reply. This slide compresses the earlier draft's standard-form repair slide and the maps slide.

---

## Worked example: which repair?

<!-- outcome: 3 model -->

<img class="sticker" src="deck-images/u04/repair-tools.png" alt="A screwdriver and a wrench crossed over a stitched patch on a canvas bag">

Same choice, two new arguments. Ask: is the "all" premise true, and does the speaker mean it?

| Argument | With "all" | True? | Charity says |
|---|---|---|---|
| "My library book is four days late. So I owe a late fee." | Every book returned late owes a late fee. | **Yes:** the library's rule | **"all"**: valid and sound |
| "Our flight is with Northline. So it'll leave on time." | Every Northline flight leaves on time. | **No:** no airline manages that | **"most"**: strong |

"All" for rules the speaker means. "Most" for habits and records.

Reading:
The last slide chose "most" for the rent-check argument. This slide shows that the choice can go either way, and gives the rule for making it: ask whether the "all" premise is true and whether the speaker means it. Two more arguments with a gap, and the same choice. The first: my library book is four days late, so I owe a late fee. What would make it follow? Every book returned late owes a late fee. Is that true? Here, yes: it is the library's rule, made true by the library deciding it, and the speaker means exactly that. So charity says write "all". The argument is valid, and with a true premise it is sound.

The second: our flight is with Northline, so it will leave on time. What would make it follow? Every Northline flight leaves on time. Is that true? No airline in the world can claim that; one late flight makes it false. The speaker does not mean it either, only that Northline is reliable, and would agree at once if you said "most of its flights leave on time". So charity says write "most", soften the conclusion to "probably", and judge the step strong (if Northline really is that reliable).

The rule of thumb: **"all" when the speaker means a rule or a definition and the premise can bear it; "most" for habits, records and tendencies,** which is to say for nearly every claim about how the world goes. Why should claims about how the world goes so rarely bear an "all"? That is the question for the rest of the lecture.

Note: Both written for the course; Northline is a made-up airline. The library rule is a stipulation, and so can be an honest "all"; the next slide picks this up ("where does 'all' come from?"). If a student says the library might waive the fee: then the rule has an exception and the premise needs it ("every late book owes a fee unless waived"), which is a nice instance of a counterexample to a premise. The "all or most" Try-it of the earlier draft is folded into the mixed practice and Check yourself.

---

## Where do "all" premises come from?

<!-- outcome: 4 teach -->

| General premises from this lecture | Where it comes from |
|---|---|
| No clearance item can be returned. | A **rule**: the store decided it. |
| Every book returned late owes a fee. | A **rule**: the library decided it. |
| Every apprentice on this site is a union member. | A **count**: the whole crew can be checked. |
| All ice left in a warm room melts. | **Cases seen**, and the claim reaches beyond them. |

A rule or a full count can back an "all". Cases seen cannot guarantee one: that step is a generalization.

Reading:
The last slide said to write "all" only when the premise can bear it. This slide asks when it can, by sorting the "all" and "no" premises from this lecture by where they come from. Every valid argument in this lecture has rested on a general premise: "all…" or "no…". A Venn diagram shows what follows *if* the premise is true. So where do these premises come from, and how do we know them?

Some are made true by a decision. The store decided that clearance items cannot be returned; the library decided that late books owe a fee. You know such a premise by knowing the rule. Some are made true by counting a closed group: every apprentice on a site can be checked against the union list. But many general premises are about open groups, groups whose members are not all in front of us: every letter ever mailed, every piece of ice, every tomorrow. "All ice left in a warm room melts" is a claim about ice that nobody has seen yet. Such a premise comes from cases seen, and it reaches beyond them.

That means something important. If an "all" premise about the world rests on cases seen, then the step that gave us the "all" was a generalization, one of 4A's inductive families, and the valid argument built on it can be no more certain than that generalization. The English philosopher John Stuart Mill made this point in 1843 in *A System of Logic*: when we argue "all ice melts in a warm room; this is ice in a warm room; so it will melt", our real evidence is the cases seen, and the "all" is a summary of them. The next slides follow the thought to a much older tradition, and then to the Scottish philosopher who asked whether cases can ever be enough.

Note: Intro slide for the block: no diagram until this framing has been given. Mill is now one sentence in the Reading, with no quotation on the slide (the earlier draft quoted his "petitio principii" sentence, which students could not read cold). If you want the quotation, it is checked against Project Gutenberg ebook 27942, bk. 2, ch. 3, sect. 2 (pool u04-mill-syllogism, checked: page): "It must be granted that in every syllogism, considered as an argument to prove the conclusion, there is a petitio principii" [@mill-1843, bk. 2, ch. 3, sect. 2]; "petitio principii" means begging the question. Mill's own example is the stock "mortal" syllogism, on the course's list of tired examples: the ice example is ours. Students may ask whether a rule can be false: a rule can be broken or have exceptions, which is a counterexample to the premise as a description of what happens, not to the rule as a rule.

---

## The Nyāya five steps: smoke on the hill

<!-- outcome: 4 model -->

<img class="sticker" src="deck-images/u04/smoking-hill.png" alt="A green hill with smoke rising from its top, and a small clay hearth with a fire in front">

An older tradition also saw that a rule rests on cases seen: it states the rule with an example.

| Step | In Dasgupta's words |
|---|---|
| **Claim** | "the hill is fiery" |
| **Reason** | "since it has smoke" |
| **Rule, with an example** | "where there is smoke there is fire, as in the kitchen" |
| **Applying it** | "this hill has smoke" |
| **Conclusion** | "therefore it has got fire" |

<p class="credit">[@dasgupta-1922, ch. 8]</p>

Reading:
The last slide ended with Mill's point: an "all" about the world is a summary of cases seen. This slide shows the same point in a much older tradition, which wrote the cases into the argument itself. For some two thousand years, philosophers of the Nyāya school in India (the name means roughly "reasoning" or "method") taught a standard way to lay out an inference when you want to convince someone else. Their stock example is a traveler who sees smoke rising from a distant hill. The Indian historian of philosophy Surendranath Dasgupta (1887–1952), who taught at Calcutta and Cambridge, set out the five steps in English in 1922, and the table gives them in his words. ("Fiery" just means "on fire".)

Look at the middle line: the rule, "where there is smoke there is fire", given *with an example*, "as in the kitchen". The Nyāya logicians did not treat the rule as a bare "all" that fell from the sky. Dasgupta explains that the rule is learned from "a large number of instances" of smoke with fire, and of no fire with no smoke [@dasgupta-1922, ch. 8]. The example in the third step reminds the listener where the rule comes from: you have seen it at every hearth.

Set out as we would, the argument has a form you know (all A are B; x is an A; so x is a B): all places with smoke are places with fire; this hill is a place with smoke; so this hill is a place with fire. The step is valid. But the "all" rests on cases, which is close to Mill's point, made in a tradition that owed nothing to Mill. And you can ask the question this lecture has trained you to ask: is it really "all", or "most"? Morning mist, dust, a smoke machine at a concert: each is a story worth telling. Next, the philosopher who asked how cases could ever be enough.

Note: Quotations checked against Wikisource, *A History of Indian Philosophy* vol. 1, ch. 8 (Cambridge University Press, 1922), passage beginning "In the new school of Nyaya" (pool u04-nyaya-smoke-fire, checked: page). These are Dasgupta's English glosses, not translations of a sutra; the Sanskrit names of the five steps (pratijña, hetu, udāharaṇa, upanaya, nigamana) and of the rule (vyāpti, "pervasion") are in the pool entry if students ask. "A large number of instances" is from the same passage. "Some two thousand years" (the school's founding text is variously dated between the 6th century BCE and the 2nd century CE) and Dasgupta's dates and posts are Wikipedia-level (pool context). The table's step names in bold are ours. Do not claim the Nyāya logicians anticipated Hume's skepticism: they held that a rule rests on observed cases, not that cases cannot justify it.

---

## Hume's question

<!-- outcome: 4 teach -->

<!-- .slide: class="compact" -->

<img class="sticker" src="deck-images/u04/sunrise.png" alt="An orange sun rising over low green hills">

```standard
The sun has risen every morning so far.
So, the sun will rise tomorrow.
```

Everyone reasons like this. **Hume's question:** what makes this step reasonable?

| | Hume's argument, in three steps |
|---|---|
| **1** | The step leans on an unstated premise: *the future will be like the past*. |
| **2** | No **deductive** argument supports that premise. |
| **3** | No **inductive** argument supports it either: each one already assumes it. |

Q: Why do you expect the sun to rise tomorrow? Answer in one sentence.

Reading:
Here is an argument nobody doubts: the sun has risen every morning so far; so it will rise tomorrow. You make arguments like it all day without noticing. The bread you ate yesterday fed you, so today's will. The floor held when you got out of bed last week, so it will hold this morning. In 4A's terms these are predictions and generalizations: steps from cases seen to a case not yet seen. This lecture has just said where many "all" premises come from: the same kind of step.

David Hume (1711–1776) was a Scottish philosopher and historian, a central figure of the Enlightenment in Edinburgh. In 1748, in *An Enquiry Concerning Human Understanding*, he asked a question about these steps that philosophers have argued about ever since. He did not ask whether the sun will rise. He expected it to, like everyone else. He asked: **what makes it reasonable to step from "it has always been so" to "it will be so next time"?** What is our reason?

It helps to see first why this is a real question. You already know the step is not a guarantee: an inductive argument always has a counterexample. But "not a guarantee" was never a complaint. 4A said a step can be strong without being valid. Hume's question goes one level down. We say the sunrise argument is *strong*. He asks what entitles us to say so.

His answer is an argument in three steps, and the next four slides take them one at a time. Step 1: the sunrise argument leans on a premise nobody says out loud, that the future will be like the past. Then he asks what argument could support that premise. 4A said there are two kinds of argument: deductive ones, which aim at a guarantee, and inductive ones, which aim at likelihood. Step 2: no deductive argument supports the premise. Step 3: no inductive argument supports it either, because every inductive argument already uses it. So the conclusion is stronger than "the future cannot be proven". It is that we have no argument of either kind, not even one that makes the premise likely. After the three steps, one slide puts the whole argument in a single picture, and one more says what it shows and what it does not.

Before going on, answer the question on the slide in one sentence. Most people write something like "because it always has". Keep your answer: step 3 is about it.

Note: The slide gives the argument plainly first, then the question, then the three-step road map; read the road map aloud and say "we will come back to this list". Collect two or three written answers; they return at step 3. The standard form is ours; the sun, the bread and the idea of the argument are Hume's (*Enquiry*, sect. 4; pool u04-hume-sun and u04-hume-challenge). Hume's dates and description: Wikipedia-level. Hume's portrait is not drawn: the unit's picture rule asks for half the portraits to be women or people who are not white, so the sunrise stands for him. The three steps are a teaching reconstruction of sect. 4, pt. 2: Hume's own terms are "demonstrative" reasoning (step 2: our deductive) and "moral" or probable reasoning (step 3: our inductive); the slides use the unit's words. Do not let the argument shrink to "induction cannot be proven": Hume's claim is that neither kind of argument gives the premise any support.

---

## Step 1: the argument leans on an unstated premise

<!-- outcome: 4 model -->

```standard
The sun has risen every morning so far.
(unstated) The future will be like the past.
So, the sun will rise tomorrow.
```

<div class="fragment" data-fragment-index="1">

| | Is there a story with the premises true and the conclusion false? |
|---|---|
| **Without** the unstated premise | **Yes.** "Tomorrow, for the first time, the sun does not rise." Every past morning stays as it was. |
| **With** it | **No.** But now everything rests on that premise. |

</div>

<p class="fragment" data-fragment-index="2"><strong>What this shows:</strong> every step from past cases to a new case leans on "the future will be like the past". So Hume asks: how do we know <em>that</em>?</p>

Reading:
Start with the argument as people give it: the sun has risen every morning so far; so it will rise tomorrow. Run this lecture's test. Is there a story in which the premise is true and the conclusion false?

Yes (click 1, first row). Tomorrow, for the first time, the sun does not rise. That story says nothing about any past morning: every one of them still had its sunrise. So the premise is true in the story, and the conclusion is false. However many mornings you add to the premise, ten thousand or ten million, the story contradicts none of them, because it is about a morning the premise does not mention.

So what carries us from the premise to the conclusion? Earlier in this lecture you learned to repair a gap by writing in the unstated premise. Do that here. The premise that would close the gap is something like: **the future will be like the past**. What has held so far will go on holding. Russell, in 4A's opening, called it the "uniformity of nature". With that premise written in (second row), the story is ruled out: if the future is like the past, and the past had a sunrise every morning, tomorrow has one.

Nobody says this premise out loud, because nobody doubts it. But look at what the repair has done, as repairs always do. It has moved the question. The sunrise argument is now only as good as the premise "the future will be like the past". The same premise stands behind the bread, the floor, the ice in the warm room and every other step from cases seen to a case not seen.

What this shows: every argument from past cases to a new case leans on one unstated premise, that the future will be like the past. So Hume's question becomes sharper: how do we know that premise is true? What argument could support it? There are two kinds of argument, deductive and inductive. Steps 2 and 3 try each.

Note: Two clicks: the table, then the takeaway. The standard form with the unstated premise is the pool's reconstruction; "uniformity of nature" is Russell's phrase from 4A. If a student brings up astronomy (the sun will one day burn out; the Earth could stop turning), welcome it: it shows the conclusion is about the world, and that even our reasons for expecting the sun to burn out rest on past cases. "The future will be like the past" is loose on purpose (like in what way?): if a student presses, say that making it exact is part of the problem, and that the argument works for any version of it. That there are just two kinds of argument to try is Hume's own division (sect. 4, pt. 2: demonstrative and probable reasoning).

---

## Step 2: no deductive argument supports it

<!-- outcome: 4 model -->

<!-- .slide: class="compact" -->

> That the sun will not rise to-morrow is no less intelligible a proposition, and implies no more contradiction than the affirmation, that it will rise.

<p class="credit">David Hume [@hume-1748, sect. 4, pt. 1]</p>

**In plain words:** "the sun will not rise tomorrow" makes sense. It does not contradict itself.

<div class="fragment" data-fragment-index="1">

| A deductive argument for the premise | |
|---|---|
| **Premises** | everything anyone has observed so far |
| **Conclusion** | the future will be like the past |
| **A counterexample story** | From tomorrow, things go differently. Every observation so far stays true. |

</div>

<p class="fragment" data-fragment-index="2"><strong>What this shows:</strong> a deductive argument must guarantee its conclusion, and here there is always a counterexample. So no deductive argument supports the premise.</p>

Reading:
Try the first kind of argument. A deductive argument aims at a guarantee: if its premises are true, its conclusion cannot be false. Could there be a deductive argument for "the future will be like the past"?

Think about what its premises could be. Everything we know about the world comes from what has been observed so far: every sunrise, every loaf of bread, every experiment. So the best such argument would run: here is everything anyone has observed so far; so the future will be like the past. Now use this lecture's own test. Is there a counterexample, a story in which every premise is true and the conclusion false?

Hume's sentence gives one. Its words are old: "intelligible" means "makes sense", a "proposition" is a statement, and an "affirmation" is a statement that something is so. In plain words: "the sun will not rise tomorrow" makes just as much sense as "the sun will rise tomorrow", and it does not contradict itself. Compare "this square has five corners", which does contradict itself: a five-cornered square is no square, and you cannot even picture it. A dark morning tomorrow would be astonishing, but you can picture it easily.

So here is the story (click 1). From tomorrow, things go differently: the sun does not rise, bread stops feeding people, ice stops melting in warm rooms. Nothing in that story contradicts anything observed so far. Every premise stays true, and the conclusion is false. And it does not matter how much observation you pile into the premises, because the story is always about what has not been observed yet.

What this shows: a deductive argument has to guarantee its conclusion, and any argument from what has been observed to "the future will be like the past" has a counterexample. So no deductive argument supports the premise. That leaves the other kind. Perhaps the premise cannot be guaranteed, but an inductive argument can at least make it likely? Step 3 asks.

Note: Two clicks: the table, then the takeaway. The quotation and its plain-words line come first. Quotation checked against Project Gutenberg ebook 9662, sect. 4, pt. 1, paragraph 21 (pool u04-hume-sun, checked: page; "to-morrow" as printed). The "in plain words" line is ours, on the slide because the sentence does not read cold. Hume's own way of putting step 2 is that demonstrative reasoning can establish only what cannot be denied without contradiction, and a change in the course of nature can be denied without contradiction (sect. 4, pt. 2); the slide puts the same point as a counterexample story, the tool this lecture has taught. The square is ours. If a student says "but physics proves the sun will rise", ask what the physics rests on: observations so far. That is step 3.

---

## Step 3: no inductive argument supports it either

<!-- outcome: 4 model -->

```passage marks=off
"The future has been like the past every time so far. So it probably will be next time."
```

```flow dir=right
q: Why believe the future will be like the past?        [question] @2
a: It always has been, so far                           [fact] @3
c: So it probably will be next time                     [key] @4
q -> a : because @3
a -> c @4
c --> q : but every inductive step already assumes it @5
```

<p class="fragment" data-fragment-index="6"><strong>What this shows:</strong> the inductive argument uses the very premise it is meant to support. So it does not make that premise even likely.</p>

Reading:
Step 2 ruled out a guarantee. So try the second kind of argument. An inductive argument does not aim at a guarantee, only at likelihood, and that is all we wanted for the sunrise anyway. Is there an inductive argument that makes "the future will be like the past" likely? Here is the obvious one, on the slide. It is very likely the sentence you wrote down three slides ago: "because it always has". Every yesterday's tomorrow turned out like its yesterday. Predictions from experience have served us well: the bread fed us, the floor held, the sun rose. So the future will probably be like the past next time too.

Follow it in the diagram. Why believe the future will be like the past (click 2)? Because it always has been, so far (click 3). So it probably will be next time (click 4).

Now look at that last step (click 5). "It always has been so far; so it probably will be next time" is itself an inductive step, from past cases to a new case. And step 1 showed that every such step leans on the unstated premise that the future will be like the past. So this argument needs, as a premise, the very thing it is trying to support. It goes in a circle.

Notice that adding "probably" does not help. A track record makes the next case likely only if the future resembles the past, and that is the very thing in question. So the argument does not give the premise a little support, short of proof. It gives it none that does not already assume it. In lecture 3B's terms, no new reason has been given. Compare someone who says "you can trust me", and when asked why, answers "because I'm telling you that you can".

The circle does not depend on how much experience you have. A million mornings of the future resembling the past are still a million past cases, and the step from them to the next case is still a step from past to future. Hume challenged anyone who thought there was a chain of reasoning from past to future to "produce that reasoning" [@hume-1748, sect. 4, pt. 2].

What this shows: the inductive argument for "the future will be like the past" uses that same premise to get to its conclusion. So it gives no independent reason for it, not a guarantee and not even a likelihood. Notice what has *not* been shown: nothing here says the premise is false, or that trusting experience is foolish.

Note: Five clicks: the question, the answer, the conclusion, the dashed arrow back, the takeaway. The argument is on the slide in plain words first; it is the answer most students wrote on "Hume's question", so ask someone to read theirs out. "Produce that reasoning" is checked against Project Gutenberg ebook 9662, sect. 4, pt. 2 (pool u04-hume-challenge, checked: page); it reads cold, so it stays in the Reading without a gloss. The bread is Hume's own example in that passage (pool context). The "you can trust me" comparison is ours. Circular arguments get their own treatment in unit 11; here "goes in a circle" is used in 3B's sense only.

---

## Hume's argument in one picture

<!-- outcome: 4 teach -->

```flow dir=down
s: The sun has risen every morning so far. So it will rise tomorrow.    [fact]
p: The future will be like the past. What argument supports it?         [question] @2
e: An inductive argument? No. Every one assumes the premise.            [out] @4
t: A deductive argument? No. There is always a counterexample.          [out] @3
c: So no argument, deductive or inductive, supports the premise.        [key] @5
s -> p : leans on (step 1) @2
p -> e : step 3 @4
p -> t : step 2 @3
e, t -> c @5
row: t e
```

<p class="fragment" data-fragment-index="6"><strong>What this shows:</strong> Hume's point is not only "no guarantee". No argument of <strong>either kind</strong> supports the premise that every inductive argument leans on.</p>

Reading:
Here is the whole argument in one picture. Read it from the top.

At the top is the ordinary argument: the sun has risen every morning so far, so it will rise tomorrow. Step 1 (click 2): that argument leans on an unstated premise, that the future will be like the past. The same premise stands under every prediction and every generalization from cases. So everything depends on what argument supports it.

There are two kinds of argument, and the picture branches. Step 2 (click 3): a deductive argument? No. From everything observed so far, there is always a counterexample story in which the future is different. Step 3 (click 4): an inductive argument? No. Every inductive argument is a step from past cases to new ones, so it uses the premise it is supposed to support, and cannot make it even likely.

Both branches are closed, and so the conclusion follows (click 5): no argument, deductive or inductive, supports the premise that the future will be like the past. This is called **Hume's problem**, or the problem of induction. Notice that Hume's own argument is one you can check with this unit's tools. It has a clear form: an argument for the premise would have to be deductive or inductive; no deductive argument supports it; no inductive argument supports it; so no argument does. If you want to resist the conclusion, you have to reject one of those premises, and philosophers have tried each one. Some say there is a third kind of support. Some say probability theory gives a deductive route that Hume missed. Some say the step needs no further justification, and asking for one is a mistake. None of these answers has won general agreement, and this lecture will not pretend to settle it.

Hume's own view was that we cannot help making the step. Custom, or habit, carries us from the past to the future, and we could not live otherwise. He kept expecting the sunrise.

What this shows: Hume's conclusion is stronger than "the future cannot be proven". It is that the premise behind every inductive argument has no support from an argument of either kind: no guarantee, and no likelihood that does not assume it. The next slide says what follows from that for you, and what does not.

Note: Five clicks: the unstated premise, the two closed branches one at a time, the conclusion, the takeaway. Say the conclusion carefully: not "induction can't be proven" (true of every inductive argument, and no complaint), but "neither a deductive nor an inductive argument supports the premise induction leans on". Point back to the three-step road map from "Hume's question": this is the same list as a picture. "Custom or habit" summarizes Hume's sect. 5 and is not quoted: Wikipedia-level. The list of later answers is deliberately general; do not name a winner, because there is none. "Hume's problem" is the key term (see the review slide). The gray boxes with a cross are the diagram's "ruled out" style, as in the unit 10 preview of rival explanations.

---

## What Hume's argument shows, and what it does not

<!-- outcome: 4 teach -->

<!-- .slide: class="compact" -->

| At the very least, it shows… | It does **not** show… |
|---|---|
| No number of past cases **guarantees** the next. For claims about the world, **likelihood** is the right standard. | that inductive arguments are worthless. You would still not step off a roof to test gravity. |
| No argument, **deductive or inductive**, supports "the future will be like the past" without assuming it. | that we should stop expecting the sun to rise. Hume never did. |
| Strength cannot be read off the **form**. To tell strong from weak, ask about the **content**. | that all inductive arguments are equally good. A long record and one coin toss are not equally strong. |

Reading:
Philosophers still disagree about what exactly Hume proved. It is easy to take the wrong lesson from him, in either direction. So the slide sets out, side by side, what his argument shows at the very least, and what does not follow from it.

**No number of past cases guarantees the next.** A guarantee is the wrong thing to ask for in claims about the world: what will happen, what caused what, what is true of cases nobody has checked. The right standard is **likelihood**, which is what 4A called strength. "Science hasn't proven it" (4A's second mistake) asks for something no evidence about the world can give. But this does **not** show that inductive arguments are worthless. You would not step off a roof to test whether gravity still works, and you would be right not to.

**No argument, deductive or inductive, supports "the future will be like the past" without assuming it.** This is the heart of Hume's argument, and it says more than the first point. The first point is that there is no guarantee. This one is that we cannot even argue that the premise is *likely* without taking it for granted. That does **not** mean you should stop expecting the sun to rise. Hume never did, and he thought nobody could: habit carries us from past to future whatever philosophy says. Go back to the sentence you wrote down: "because it always has". Judged the way every inductive argument in this course is judged, taking for granted that the future will be like the past, it is as strong as evidence gets. Hume's point is about that taking-for-granted: it is something all our reasoning about the world rests on, and it cannot itself be supported by an argument.

**There is no purely formal way to tell a strong inductive step from a weak one.** This third point is a lesson later philosophers drew from Hume's argument rather than words of his own. Remember "same form, different strength": "every ice cube I have seen melted in a warm room" and "everyone I have met speaks English" have exactly the same form, and one is strong and the other weak. If the step from past to future were justified by its form, every argument of that form would be equally good. It is not. What makes the ice argument strong is what we know about ice and warmth, and what makes the English argument weak is what we know about where people live. So judging an inductive step always means asking about its content. That is why the method of counterexample, which works by changing the content and keeping the form, can test validity but not strength. It is also why units 6 to 10 give you questions about content: whether a sample is like the rest (unit 6), whether a source is reliable (unit 7), whether two cases are alike where it matters (unit 8), whether something else explains a link (unit 9), whether a rival explains the facts better (unit 10).

And that same point is why Hume does **not** show that all inductive arguments are equally good. The chicken's hundreds of mornings and a single coin toss are both inductive evidence, and they are nothing like equally strong. If Hume's point made every inductive argument as good as every other, it would make Ida B. Wells's careful count of the Tribune's records no better than the rumors she refuted, and that is plainly wrong. "It's all just induction" is never a reason to say "so anything goes". The question is always which inductive steps are strong, and why.

Note: Read the table across, a row at a time: each thing shown is paired with the wrong lesson people draw from it. The course author wants the right-hand column made, not skipped: it stops students concluding that "it's all just induction, so anything goes". Attribution care: do not put "no formal test of strength" in Hume's mouth. Hume argued that the step from past to future is supported neither by "demonstrative" (deductive) reasoning nor by probable (inductive) reasoning, the second because it would be circular; that strength is not a matter of form is what his argument shows at the very least, a lesson drawn by later philosophers (Nelson Goodman's "new riddle of induction", 1955, is the famous sharpening; do not cite it unless asked: it is not in the pool or refs). The unit list follows `course/PLAN.md`. Wells is a callback from 4A (registered with `also: ['04b']`).

---

## Popper's swans, and the chicken again

<!-- outcome: 4 model -->

<!-- .slide: class="compact" -->

<img class="sticker" src="deck-images/u04/swans.png" alt="One black swan swimming among five white swans">

> …no matter how many instances of white swans we may have observed, this does not justify the conclusion that all swans are white.

<p class="credit">Karl Popper [@popper-1959, ch. 1, sect. 1]</p>

**In plain words:** however many white swans you have seen, that does not prove all swans are white.

Hume: no number of cases guarantees an "all". Popper adds: one counterexample can refute it.

<div class="fragment" data-fragment-index="1">

| | One black swan… |
|---|---|
| **"All swans are white"** | sinks it: a counterexample |
| **"Most swans are white"** | leaves it standing |

</div>

<p class="fragment" data-fragment-index="2"><strong>What this shows:</strong> Popper's white swans can never prove "all swans are white", but one black swan can refute it; the same swan leaves "most swans are white" standing.</p>

Reading:
Hume's argument showed, at the very least, that no number of cases guarantees an "all" about the world. This slide adds the other direction, and brings the lecture back to where it began: one counterexample can refute an "all". Karl Popper (1902–1994) was an Austrian-born philosopher of science who worked in New Zealand and then in London. In *The Logic of Scientific Discovery* (first published in German in 1934), he took Hume's point and turned it into a picture of how science works. In his sentence, "instances" means cases, and "justify" means give good enough reason for.

His sentence is about the black swans you met in 4A. However many white swans you have seen, you cannot conclude with a guarantee that all swans are white: that step is a generalization, and there is always a story (a black swan on a river nobody has visited). But look at the other direction. One black swan, if it really is a swan and really is black, shows that "all swans are white" is false. That step *is* a guarantee: it is a counterexample, the idea this lecture began with. Confirming cases can pile up forever without proving an "all"; one counterexample sinks it.

Notice the table, which is this lecture's headline contrast once more. One black swan sinks the "all". It does not touch "most swans are white", or "the next swan I see will probably be white": like the three late buses of the 6:40, one exception is exactly what "most" and "probably" leave room for. Popper built a view of science on the first row: a good theory sticks its neck out, saying what would count against it, and scientists should look hard for that counterexample. You do not have to accept his whole view to use the asymmetry. And it explains the chicken one last time. Its hundreds of mornings never proved "the farmer always feeds me". One morning was enough to refute that. The chicken's reasoning was strong, it was never a guarantee, and those two facts were never in conflict.

What this shows: no number of white swans can prove "all swans are white", but one black swan refutes it, because it is a counterexample to an "all". The same black swan leaves "most swans are white" standing, because "most" leaves room for exceptions. Confirming cases never add up to a guarantee; a single counterexample can sink one.

Note: Two clicks: the table, then the takeaway; Popper's sentence and its plain-words line come first. Quotation checked against Wikiquote, "Karl Popper", which gives *The Logic of Scientific Discovery*, ch. 1, sect. 1, p. 4 (pool u04-popper-swans, checked: page; the book itself was not opened, and the refs entry says so). The "in plain words" line is ours. Popper's dates and career: Wikipedia-level. The black swans and Russell's chicken are 4A callbacks (registered with `also: ['04b']`). "Sticks its neck out" is our gloss, not Popper's.

---

## The unit in one chart

<!-- outcome: 1, 2, 3, 4 teach -->

Which tool, when: start at the top and answer each question.

```flow dir=down
q1: Does it claim a guarantee?                                        [question]
q2: Can you write its form with letters?                              [question]
method: Find the form; fill in new content. True premises, false conclusion: INVALID   [key]
table: About groups? Draw the Venn diagram. Conclusion shown: VALID. Mark on a line: INVALID   [key] @2
story: No form? Tell a story. Possible: NOT VALID                      @3
ind: Inductive: there is always a counterexample. How surprising? How many? STRONG or WEAK   [key] @4
repair: A gap? Write in the general premise: "all" or "most"?          @5
truth: Then ask: are the premises true?                                [fact] @5
q1 -> q2 : yes
q2 -> method : yes
method -> table : none found? @2
q2 -> story : no @3
q1 -> ind : no @4
story -> ind : read as likely @4
table -> repair @5
ind -> repair @5
repair -> truth @5
```

Reading:
The lecture has given you four tools: the method of counterexample, the Venn diagram, the story, and, for inductive arguments, the questions "how surprising?" and "how many?", plus the repair with "all" or "most". This chart says which to use when. Here is the whole lecture as one procedure. Start with 4A's test in mind: imagine the premises true; could the conclusion still be false?

If the argument claims a guarantee and has a form you can write with letters, try the **method of counterexample**: find the form (keep the logical words, put a letter for each piece of content), then fill in new content so the premises are plainly true and the conclusion plainly false. If you find such terms, the step is invalid. If you cannot, nothing is shown yet: for an argument about groups, draw the **Venn diagram**. If the conclusion is in the picture, there is no counterexample anywhere, and the step is valid; if the mark is on a line and the conclusion is not shown, the open side of the line is a counterexample. If the argument has no form, **tell a story**: if a story is possible, the step is not valid.

If the argument is inductive, or is better read as aiming at likelihood, remember that there is always a counterexample. So ask how surprising it would be, and how many there are in the record: surprising and few, strong; unsurprising or many, weak. Then look for the gap, and **repair** charitably with "all" if it is a rule the speaker means, "most" if it is a habit or a record. Last, as always, 1A's second question: are the premises true?

Note: Five clicks. Leave the chart up for the mixed practice and the Check yourself. Run one argument from the lecture through it aloud (the rent-check argument works well: no form, a story, read as likely, then the repair).

---

## Try it: mixed practice

<!-- outcome: 2, 3, 4 practice -->

<!-- .slide: class="compact" -->

Do: Use the chart. Judge the step, and if it has a gap, write in the general premise.

Q: *Wonderland.* **Five:** "Every gardener here is a card from the royal pack. Every card in the royal pack is afraid of Her Majesty. So every gardener here is afraid of Her Majesty."

Q: *Peter Pan.* **Michael:** "The mermaids splashed us the last two times we swam in the lagoon. So they'll splash us tomorrow."

Q: *Oz.* **The Scarecrow:** "Expecting things to go the way they always have has never let me down. So it never will."

Reading:
This practice mixes the lecture's tools: for each argument, use the chart to decide which tool fits before you use it. In Lewis Carroll's *Alice in Wonderland*, the Queen of Hearts's gardeners are playing cards, and Five is one of them; they are terrified of her ("Her Majesty"), because she orders heads cut off for the smallest mistake. In *Peter Pan*, the mermaids of the lagoon are unfriendly to the Darling children. In *The Wizard of Oz*, the Scarecrow spent his first days on a pole in a field of corn, and he tells Dorothy that the crows were afraid of him there, until an old crow saw that he was only stuffed with straw. Decide on all three before reading on.

(1) **Valid.** About groups, with three of them: draw the Venn diagram. "Every gardener is a card" shades both parts of the gardener circle outside the card circle; "every card is afraid" shades both parts of the card circle outside the afraid circle. Every part of the gardener circle outside the afraid circle is shaded, so the conclusion is in the picture. It is the apprentice argument's chain.

(2) **Not valid; weak.** No form to fill in: tell a story. The mermaids are busy elsewhere tomorrow. Possible, and not very surprising after only two swims: a prediction from a short record. The gap: "the mermaids always (or usually) do what they did the last two times". Charity gives "usually", and even that premise is shaky.

(3) **Hume's circle.** The premise is a track record: expecting the usual has worked so far. The conclusion is a prediction that it will keep working. That is the very step the argument is about, so it gives no reason that does not already assume what it claims. It is still evidence of a sort (a long record), but the "never" claims a guarantee no record can give. And the Scarecrow, of all people, should know better: his crows stopped behaving the way they always had.

Note: Six minutes. All three written for the course; facts recorded in `course/worlds.yaml` (the card gardeners, Wonderland ch. 8; the unfriendly mermaids, Peter Pan ch. 8; the Scarecrow and the crows, Oz ch. 3). Item 3 is the unit's philosophy-themed practice item; the activity will have another. The method of counterexample was practiced alone earlier; any of the Try-it items can be rerun here if time allows.

---

## What to take away

<!-- outcome: none -->

- A **counterexample** (premises true, conclusion false) shows **invalid**, never valid.
- **Method of counterexample:** keep the logical words, then fill in new content.
- **Venn diagram:** conclusion shown means **valid**; the open side of a line is a counterexample.
- Inductive arguments always have one: ask **how surprising**, **how many**.
- **Hume:** no argument, deductive or inductive, supports "the future will be like the past"; strength is not in the form.

Reading:
If you remember one thing, remember the counterexample: a case in which every premise is true and the conclusion is false. Juror 8 needed only one, Wells needed only one, and one black swan was enough to sink "all swans are white". It shows that a step is invalid. It never shows that the conclusion is false, and failing to find one never shows that a step is valid.

The main way to find one is the method of counterexample, in five steps: read the argument plainly; find its content, named the same way each time; keep the logical words and put a letter for each piece of content, which gives the form; fill in new content that makes the premises plainly true; and ask whether the conclusion is plainly false. When you cannot find one, an argument about groups can be checked another way: draw the form's Venn diagram. If the conclusion is in the picture, there is no counterexample to find, and the form is valid; if the mark sits on a line, the open side of the line is a counterexample. For arguments with no form, tell a story.

Inductive arguments are different: they always have a counterexample, so one settles nothing. Ask how surprising it would be, and how many there are. When a step breaks, repair it charitably with "all" for a rule and "most" for a record. And remember Hume: no number of past cases guarantees the next, a track record cannot vouch for itself, and, at the very least, there is no way to read an inductive step's strength off its form. That leaves the question the rest of this course answers, family by family: what makes an inductive step strong?

Note: One minute.

---

## Review: key terms

<!-- outcome: none -->

<!-- .slide: class="compact" -->

| Term | Meaning |
|---|---|
| **Counterexample** | A case, real or imagined, in which every premise is true and the conclusion is false. One shows a step is invalid; it never shows a step is valid. |
| **Logical words; content** | Logical words carry the structure (all, no, not, is, so; later if, or). Content is what it is about. |
| **Form** | The logical words kept, a letter for each piece of content: "All A are B. x is an A. So x is a B." |
| **Method of counterexample** | Find the form; fill in new content that makes the premises plainly true; is the conclusion plainly false? Then the form is invalid. Finding none shows nothing. |
| **"No" premise** | "No A are B": nothing is in both groups. In a Venn diagram, shade the overlap. |
| **World table** | The Venn check written as a table, one case per row: each premise crosses out the cases it forbids. |
| **Story** | A possible situation with the premises true and the conclusion false. For an inductive argument, ask how surprising it is. |
| **Repair** | Writing in the general premise that makes the step follow. "All" makes it valid; the price is whether the premise is true. |
| **Hume's problem** | Every step from past cases leans on "the future will be like the past". No deductive argument supports that premise, and every inductive argument already assumes it. |

Reading:
This is your glossary for the lecture, alongside the terms from 4A (valid, invalid, strong, weak, sound, deductive, inductive, Venn diagram, count picture, general premise, the six families). If you can explain each term and give an example of your own, you are ready for the unit activity.

Note: Reference.

---

## Check yourself

<!-- outcome: 1, 2, 3, 4 check -->

<!-- .slide: class="compact" -->

Q: *Wonderland.* Find its form and give a counterexample to it. **The Cheshire Cat:** "Everyone who is mad grins. You are grinning, Alice. So you are mad."

Q: *Oz.* Draw its Venn diagram on paper. Is the conclusion shown? If not, read off a counterexample. **The Tin Woodman:** "No Hammer-Head has arms. The Scarecrow is not a Hammer-Head. So he has arms."

Q: *Looking-Glass.* Tell a story. Does one story show the step is weak? Then repair it with "all" and with "most". **Alice:** "The White Knight made this gadget himself. So it won't work."

Q: *Wonderland.* Is this a guarantee? If he defends it with "my predictions about the clock have always come true", what is wrong? **The Hatter:** "Every time I've looked at the clock since March, it has said six o'clock. So it always will."

Reading:
Answers. All four are written for the course. In *Alice in Wonderland*, the Cheshire Cat grins and fades away, and the Hatter has quarreled with Time, so that it is always six o'clock, always tea-time. In *The Wizard of Oz*, the Hammer-Heads are short, flat-headed creatures with no arms who guard a hill on the way south. In *Through the Looking-Glass*, the White Knight is a kindly, clumsy inventor who keeps falling off his horse.

(1) **Invalid.** With the content named one way: all those who are mad are those who grin; Alice is one who grins; so Alice is one who is mad. The form: all A are B; x is a B; so x is an A. New content: every whale is a mammal; Bessie the cow is a mammal; so Bessie is a whale. True premises, false conclusion: a counterexample to the form. (Alice might be grinning because the Cat is funny.)

(2) **Invalid,** though its conclusion happens to be true. The form: no A are B; x is not an A; so x is a B, with A for Hammer-Heads, B for those with arms, and x for the Scarecrow. "No Hammer-Head has arms" shades the overlap. "The Scarecrow is not a Hammer-Head" puts his mark outside the Hammer-Head circle, on the line between the arms circle alone and the space outside both. The conclusion needs the mark wholly inside the arms circle, so it is not shown. The open side of the line, outside both circles, is a counterexample: something that is neither a Hammer-Head nor armed (a snake, say).

(3) **Not valid, and one story does not show it weak.** A story: this one gadget happens to work. Possible, so the step is not a guarantee. But it is an inductive argument from the White Knight's record, and it always has a story; the question is how surprising it would be, given how many of his inventions fail. **"All":** everything the White Knight makes fails. Valid, but the premise is a bold claim about every gadget. **"Most":** most of what he makes fails. Alice would accept this, and the step is fairly strong on what she has seen. Charity gives "most", with "probably won't work".

(4) **Not a guarantee, and the defense goes in a circle.** A story: tomorrow Time forgives him and the clock moves on. It contradicts no past look at the clock. Defending the prediction with "my predictions have always come true" is a step from a track record to the next case, the very kind of step in question: Hume's circle. Does Hume's point make his prediction unreasonable? No: it shows only that no record guarantees the future. Whether the Hatter's prediction is strong depends on what he knows about why the clock stopped, a question about content, not form.

Note: Five minutes at the end of class, or leave for the reading. One question per outcome, in order. Facts recorded in `course/worlds.yaml` (the Cheshire Cat's grin, Wonderland ch. 6; the Hatter's quarrel with Time, Wonderland ch. 7; the Hammer-Heads, Oz ch. 23; the White Knight's inventions and falls, Looking-Glass ch. 8). The Cat's and the Hatter's lines are ours: Carroll's Cat argues differently ("you must be, or you wouldn't have come here"), and the Hatter's quarrel is described, not quoted.

---

## Your activity: Guarantee and likelihood

<!-- outcome: none -->

In the unit activity you will:

- sort steps: **guarantee, likely or neither**; name the **family**;
- **build a counterexample** to a form by choosing terms;
- **find the form**; **read and draw** Venn diagrams; read **count pictures**;
- judge steps on maps; choose **"all" or "most"**; spot **same form, different strength**.

Reading:
The unit's graded activity is called "Guarantee and likelihood", and it uses both lectures. From 4A you need the test (imagine the premises true: could the conclusion be false?), the three verdicts, the two pictures (the Venn diagram, which tests validity, and the count picture, which gives the count that strength rests on), the six inductive families, and indicator words as a one-way guide. From this lecture you need the counterexample, finding the form, the logical words and the content, the method of counterexample (find the form, fill in new content), the Venn diagram with "no" premises, a mark on the line and three circles, the story with its question "how surprising?", the point that one counterexample does not make an inductive argument weak, the repair with "all" or "most", and Hume's point about what no number of cases can do. Keep this lecture's chart in front of you as you work. As always, read each argument charitably before you judge it: an argument "broken" only in a version its author would not accept has not been broken at all.

Note: Thirty seconds. Point students to the chart "The unit in one chart" and to 4A's "Guarantee or likelihood?".
