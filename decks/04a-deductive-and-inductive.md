# 4A · Deductive and Inductive

<!-- outcome: none -->

Unit 4: Guarantee and Likelihood

Note: 75 minutes. Opening: Russell's chicken, why this matters, the roadmap 6 · The test 10 · Guarantee: arguments about groups, the Venn diagram, valid, invalid, sound 14 · Likelihood: "most", strong and weak, new information 10 · Arguments that are almost always inductive 16 · Which standard? 10 · A real case: Ida B. Wells 6 · Close 3. The deck doubles as the textbook chapter, so it is longer than you will show: slides marked "Reference" in their notes can be left for the reading. The outcomes slide shows the roadmap. Students arrive from unit 3 able to map an argument, supply an unstated premise (2B) and say where an objection lands (3A). This lecture makes 1A's first question exact. Its one big idea is a single test: imagine the premises true; could the conclusion still be false? Three answers give three verdicts: no, never (a guarantee: valid); yes, but it would be surprising (likely: strong); yes, easily (weak). Vocabulary taught: valid and invalid, strong and weak, sound, deductive and inductive (the standard an argument aims at), general premise. Not taught: cogent, figures, moods, rules, symbols; "counterexample" is named once, in passing, and lecture 4B teaches it. Students DRAW Venn diagrams here, as a paper procedure (two circles; "all" and "x is an A" premises; shading means empty; the mark on the line when the premises leave it open), and READ count pictures (dots) for "most" arguments, which are not a test of validity. 4B extends the procedure ("no" premises, three circles) and teaches the counterexample. Hume and "where does 'all' come from?" are 4B: one forward sentence only. **The Ida B. Wells case is about lynching** (the killing of Black Americans by white mobs, 1880s–1890s). The slides keep to Wells's figures and her reasoning, with no graphic detail; read the notes on the Wells slides before class, and give students a sentence of warning when you reach it. Voices: Bertrand Russell, Juvenal, Lewis Carroll, Arthur Conan Doyle (Holmes), Irving Fisher, Ida B. Wells; in the practice sets, characters from *Alice in Wonderland*, *Through the Looking-Glass*, *The Wonderful Wizard of Oz* and *Peter Pan* (all public domain as books; the films are not, and nothing is drawn from them). Made-up arguments have no speakers, and forms are named by subject (the Pier 2 form) or written out, never after a person. The names inside arguments come from the lecture's sources: Charles (Carroll's real first name) and Dora (Russell's second wife). "Irving" is kept for Fisher, and the practice-world characters (Alice, Dorothy, Wendy) appear only in the practice sets and the two Carroll worked examples.

---

## Russell's chicken

<!-- outcome: none -->

<img class="sticker" src="deck-images/u04/chicken.png" alt="A brown hen pecking at grain in a wooden feed trough">

> The man who has fed the chicken every day throughout its life at last wrings its neck instead…

<p class="credit">Bertrand Russell [@russell-1912, ch. 6]</p>

Q: Every day of its life, the chicken was fed, and it expected to be fed the next day. Was its reasoning bad? Write down your answer and one reason.

Reading:
In 1912 the British philosopher Bertrand Russell wrote a short book called *The Problems of Philosophy*, and in its chapter on how we learn from experience he told the story of a chicken. Every morning the farmer comes with food. The chicken comes to expect him, and it is right, day after day. Then one morning the farmer comes and kills it.

Russell's sentence goes on, drily, to say that the chicken would have done well to have "more refined views as to the uniformity of nature": a better idea of how far the future is like the past. He was making fun of the chicken, but gently, because we all reason the way it did. You expect the bus to come, the store to be open and the floor to hold you, because they always have.

So: was the chicken's reasoning bad? It was wrong in the end. But was it bad reasoning, or good reasoning that happened to fail? Write your answer down and keep it. Later in this lecture you will have the words to answer it exactly.

Note: Two minutes of writing, then a few answers; do not resolve it here. It is answered on "New information: the chicken again", and the chicken returns as the example of prediction among the inductive families. Good first answers split: "bad, it died" and "fine, it had every reason". Both contain half the answer. Quotation checked against Project Gutenberg ebook 5827, ch. 6 "On Induction" (pool u04-russell-chicken, checked: page). The slide trims the sentence after "instead" (marked with "…"), because "more refined views as to the uniformity of nature" cannot be read cold; the Reading quotes that clause and glosses it. Russell (1872–1970): Wikipedia-level fact.

---

## Why this matters

<!-- outcome: none -->

| What you hear | Grant the reasons. Could the conclusion still be false? |
|---|---|
| "Everyone on the night shift gets the overtime rate. You're on the night shift. So you'll get it." | **No.** If the reasons are true, so is the conclusion. |
| "The team has won its last eight home games, so it'll win on Saturday." | **Yes,** but it would be a surprise. |
| "The new coach wears lucky socks, so we'll win on Saturday." | **Yes,** easily. |

Three kinds of step: each needs a different kind of checking.

Reading:
Every day you hear reasons offered for conclusions: at work, in sport, in the news, in your group chats. Some of those reasons settle the matter. Some make the conclusion likely. Some barely touch it. This lecture gives you one question that tells them apart, and the words to say which is which.

Look at the three rows. In the first, if the reasons are true, the conclusion cannot be false: the only way to escape it is to doubt a reason (perhaps you are not really on the night shift). In the second, the reasons could all be true and the team still lose, but that would be a surprise. In the third, the reasons could be true and the conclusion false without anyone being surprised at all.

Knowing which kind you face tells you what to do. With the first, check the reasons and you are done. With the second, take the conclusion seriously but stay ready for a surprise, and ask what else you know. With the third, look for better reasons. And when someone says "this proves it", you will be able to tell whether it does. The next slide sets out the plan.

Note: One minute. Ask which row the students would bet money on, and why not the first. The first row's rule is invented for the course.

---

## What you will be able to do

<!-- outcomes -->
<!-- outcome: none -->

1. **Apply** the test: imagine the premises true; could the conclusion still be false? Give the step one of three verdicts: valid, strong or weak.
2. **Draw** a Venn diagram to test an argument about groups, and **read** a count picture for a "most" argument.
3. **Name** the family of an inductive argument, and say how its conclusion goes beyond its premises.
4. **Decide** which standard an argument aims at, guarantee or likelihood, and judge it fairly by that standard.

```flow dir=right
p1: The test
p2: Guarantee
p3: Likelihood
p4: The families
p5: Which standard?
p6: A real case
p1 -> p2 -> p3 -> p4 -> p5 -> p6
```

Reading:
These four outcomes are what the lecture is for, and the chart shows the route. First comes the test and its three verdicts. Then guarantees: you will learn to draw a Venn diagram, a picture of overlapping circles that you can make on paper to test whether an argument about groups is airtight, and the words *valid*, *invalid* and *sound*. Then likelihood: "all" becomes "most", which a Venn diagram cannot draw, so you will use a different picture on the same circles, a count picture, with the words *strong* and *weak*. Next come six families of argument that almost never give a guarantee, however certain they sound: they are the map for the rest of the course. Then the question of what an argument is *trying* to do, and how far its wording tells you. Last, a real case: a journalist who answered a claim everyone "knew" by counting. As always, you see each idea first, then worked examples, and only then a question to try alone. The "Check yourself" slide at the end has one question for each outcome. First, the test.

Note: Thirty seconds. Point at the roadmap.

---

## The test

<!-- outcome: 1 teach -->

> **Imagine the premises true. Could the conclusion still be false?**

Grant the premises, whatever you really think. The test asks only about the connection between premises and conclusion.

| Answer | The premises… | The step is… |
|---|---|---|
| No, never | **guarantee** the conclusion | **valid** |
| Yes, but it would be surprising | make it **likely** | **strong** |
| Yes, easily | give it little support | **weak** |

Reading:
In lecture 1A you learned to judge an argument with two questions, in order. First: if the premises were true, would they support the conclusion? Second: are the premises true? This lecture is about the first question, and it turns it into a test you can run on any argument.

**Imagine the premises true. Could the conclusion still be false?** Notice what the test does *not* ask. It does not ask whether the premises are true; you grant them, for the moment, whatever you really think. It does not ask whether the conclusion is true either. It asks only about the connection: given the premises, is there any room left for the conclusion to fail?

There are three answers, and each gives the step a name. *No, never*: the premises **guarantee** the conclusion, and the step is called **valid**. *Yes, but it would be surprising*: the premises make the conclusion **likely**, and the step is called **strong**. *Yes, easily*: the premises give the conclusion little support, and the step is **weak**.

A useful way to run the test is to look for a story: a way the world could be in which every premise is true and the conclusion is false. If no such story can be told, the argument is valid. If one can be told but it is far-fetched, the argument is strong. If one comes to mind at once, it is weak. The next slide runs the test on three arguments about one ferry.

Note: Board: "IMAGINE THE PREMISES TRUE. COULD THE CONCLUSION BE FALSE?" and the three verdicts; leave them up all lecture. The story is the informal version of a counterexample; do not name it yet (4B teaches it). "Strong" and "weak" come in degrees; "valid" does not. Say so if asked, and come back to it with the "most" arguments.

---

## Worked example: three ferry arguments

<!-- outcome: 1 model -->

<img class="sticker" src="deck-images/u04/ferry.png" alt="A small car ferry pitching in rough waves under dark clouds">

One argument for each verdict, all about one ferry. Same subject, so only the step makes them differ.

| | The argument |
|---|---|
| **Pier 2** | "Every ferry on the winter timetable leaves from Pier 2. The 7:10 is on the winter timetable. So the 7:10 leaves from Pier 2." |
| **The gale** | "A gale from the west is forecast for Friday, and on most westerly-gale mornings the ferry stays in port. So it will probably stay in port on Friday." |
| **The fares** | "The ferry company raised its fares this month. So Friday's ferry will stay in port." |

<p class="fragment">Pier 2: <strong>no, never</strong>. The gale: <strong>yes, but it would be surprising</strong>. The fares: <strong>yes, easily</strong>.</p>

Reading:
The last slide gave the test and its three verdicts. This slide shows one argument for each verdict, so that you can see what each kind of step looks like. All three arguments are about the same small island ferry, so the subject does not decide anything. The step does. Run the test on each before you click.

Pier 2: imagine that every ferry on the winter timetable leaves from Pier 2, and that the 7:10 is on the winter timetable. Could the 7:10 leave from somewhere else? Try to tell the story. If it left from Pier 5, then not every winter ferry would leave from Pier 2, and the first premise would be false. If it were not on the winter timetable, the second would be false. There is no story with both premises true and the conclusion false. The premises **guarantee** the conclusion: the step is **valid**.

The gale: imagine the forecast is right and most westerly-gale mornings keep the ferry in port. Could it sail on Friday anyway? Yes: Friday could be one of the few gale mornings when it sails. That story is possible, but it would be a surprise. The premises make the conclusion **likely**: the step is **strong**. Notice the "probably": the argument claims no more than its premises give.

The fares: imagine the fares really did go up. Could the ferry still sail on Friday? Of course; a fare rise says almost nothing about the weather or the boat. The step is **weak**. The next slide slows the test down, one step at a time.

Note: One click (the verdicts). All three are written for the course; the gale argument is adapted from pool u04-cw-ferry-wind (course-written). Ask students to vote on each before the click. The Pier 2 argument returns as the first Venn diagram and the gale argument as the first count picture, so let them settle in.

---

## Worked example: looking for a story, step by step

<!-- outcome: 1 model -->

The gale argument again, tested in three steps you can use on any argument.

```passage
[p1: A gale from the west is forecast for Friday], and [p2: on most westerly-gale mornings the ferry stays in port]. {So} [c: it will probably stay in port on Friday].
```

<p class="fragment" data-fragment-index="2"><strong>1. Grant the premises.</strong> The gale comes; most gale mornings keep the ferry in port.</p>
<p class="fragment" data-fragment-index="3"><strong>2. Look for a story.</strong> The wind drops at dawn, and the ferry sails.</p>
<p class="fragment" data-fragment-index="4"><strong>3. Is it possible? Surprising?</strong> Possible, and surprising: <strong>strong</strong>.</p>

Reading:
The last slide ran the test quickly on three arguments. This slide breaks it into three steps you can follow every time: grant the premises, look for a story in which they are true and the conclusion false, then ask whether that story is possible and whether it is surprising. Here is the test done slowly, on the gale argument. Read the passage plainly, then mark it: two premises, a conclusion after "so", and the word "probably" saying how sure the conclusion is.

Step 1: grant the premises. Whatever you think of the forecast, suppose a westerly gale really does blow on Friday, and suppose it is true that on most mornings like that the ferry stays in port. Step 2: look for a story in which those premises are true and the conclusion is false. Here is one: the gale blows all night, the wind drops at dawn, and the 7:10 sails on time. Nothing in the story contradicts either premise. "Most" gale mornings is not "every" gale morning, and Friday could be one of the rest. Step 3: ask two things about the story. Is it possible? Yes, so the argument is not valid: there is room for the conclusion to fail. Is it surprising? Yes, given the premises, so the argument is **strong**.

Now try the same steps on the Pier 2 argument. Step 1: every ferry on the winter timetable leaves from Pier 2, and the 7:10 is on it. Step 2: any story in which the 7:10 leaves from another pier makes one of those premises false. Step 3: there is no story to judge. That is what a guarantee is. Now try three arguments yourself.

Note: Four clicks: the marks, then the three steps. This is the step-by-step model for the test: say the three questions aloud. The passage is written for the course. Students often say "but the forecast could be wrong": yes, and that is doubting a premise, which the test sets aside for now (1A's second question).

---

## Try it: guarantee, likely or weak?

<!-- outcome: 1 practice -->

<!-- .slide: class="compact" -->

Do: Imagine the premises true. Could the conclusion still be false? Answer: no, never; yes, but it would be surprising; or yes, easily.

Q: *Through the Looking-Glass.* **Alice:** "Every flower in this garden can talk. This daisy grows in this garden. So this daisy can talk."

Q: *The Wizard of Oz.* **The Tin Woodman:** "It has rained every afternoon this week, and the sky is clouding over again. So it will rain this afternoon. I had better keep my oilcan close."

Q: *Peter Pan.* **Michael:** "Nana is a dog, and she is very good at looking after children. The crocodile is an animal too. So it would be good at looking after children."

Reading:
You have seen the test run on the three ferry arguments and done step by step on the gale argument. Now run it yourself: on each argument below, grant the premises, look for a story in which the conclusion is false, and ask whether that story is possible and whether it is surprising.

From this unit on, the practice arguments are set in four old books you may know from films: Lewis Carroll's *Alice's Adventures in Wonderland* (1865) and *Through the Looking-Glass* (1871), L. Frank Baum's *The Wonderful Wizard of Oz* (1900) and J. M. Barrie's *Peter Pan* (the play 1904, the novel 1911). You do not need to have read them. Each item gives what little set-up it needs. In these stories flowers talk and scarecrows walk, which is useful: you cannot judge the arguments by what you already believe, so you have to look at the step. The arguments are written for this course. Answer all three before reading on.

(1) **No, never: a guarantee (valid).** In the looking-glass garden, Alice meets flowers that talk. Grant that every flower in the garden can talk and that the daisy grows there. A story where this daisy cannot talk would make one of those premises false.

(2) **Yes, but it would be surprising: likely (strong).** The Tin Woodman is made of tin, and rain rusts his joints, so he carries an oilcan. A week of afternoon rain and clouds gathering make rain likely, but the clouds could blow over. A dry afternoon would be a surprise, not a contradiction. (Notice that he says "it will rain", with no "probably". The slide "Indicator words: a one-way guide" comes back to that.)

(3) **Yes, easily: weak.** Nana is the Darling family's dog, who looks after the children. That she is good with children says almost nothing about a crocodile, which is also an animal and also hungry.

Next: a closer look at the first verdict, the guarantee.

Note: Four minutes. All three are written for the course; facts used are recorded in `course/worlds.yaml` (talking flowers, Looking-Glass ch. 2; the Tin Woodman's oilcan, Oz ch. 5; Nana, Peter Pan ch. 1). This is the unit's first Try-it, so the Reading introduces the practice world.

---

## A picture for arguments about groups

<!-- outcome: 2 teach -->

First, the guarantee. Many arguments that aim at one are about groups ("every", "all"). A **Venn diagram** tests them on paper. Start by drawing one premise:

"Every ferry on the winter timetable leaves from Pier 2."

```venn
A: ferries on the winter timetable | ferry on the winter timetable
B: ferries from Pier 2 | ferry from Pier 2
premises: All A are B @2
```

Each circle is a group. They overlap, so every combination has a place. Shading means empty: nothing is there.

<p class="fragment" data-fragment-index="3"><strong>What this shows:</strong> the sentence rules out one area, winter ferries that leave from somewhere else; it says nothing about where any particular ferry is.</p>

Reading:
You have the test and its three verdicts. The next part of the lecture looks closely at the first verdict, the guarantee, and gives you a way to check for one without relying on your imagination: a picture. Start with arguments that aim at a guarantee. Many of them are about groups: "every ferry on the winter timetable", "all medicine", "every child who flies to Neverland". For arguments like these there is a picture you can draw on paper in a minute, called a **Venn diagram** (after John Venn, the English logician who made it popular in the 1880s). This slide shows how to read one; the next shows how to use it to judge an argument.

Each **circle** is a group. The left circle is the ferries on the winter timetable; the right circle is the ferries that leave from Pier 2. The rectangle around everything holds all the island's ferries. The circles always overlap, even before you know anything about the groups, so that every combination has a place. Two circles make three areas: the left circle alone (winter ferries that do *not* leave from Pier 2), the overlap (winter ferries that *do* leave from Pier 2), and the right circle alone (Pier 2 ferries that are not on the winter timetable). The space outside both circles holds the ferries in neither group.

Now draw a premise (click 1). "All ferries on the winter timetable are ferries from Pier 2." Where does that say there are no ferries? In the left circle alone: a winter ferry that did not leave from Pier 2 would make the premise false. So that area is **shaded**, with diagonal lines, and shading means **empty: nobody is there**.

This feels backwards at first. You might expect to color in the place where the ferries *are*. But the premise does not say where any ferry is. It says only where none can be, and that is what the shading records. An area left blank is not a claim that something is there. It just means the premises have not ruled it out. Keep this in mind: in a Venn diagram, *shaded means empty*.

What this shows: the sentence "every ferry on the winter timetable leaves from Pier 2" rules out one area of the picture, winter ferries that leave from somewhere else, and so that area is shaded. It does not say where any particular ferry is.

Note: The premise is on the slide first. Two clicks: the premise and its shading, then the takeaway. Go slowly: this is the first picture of its kind, and the only new idea is "shaded means empty". Ask: "Where does the premise say there are no ferries?" before the click. Venn (1834–1923): Wikipedia-level. The picture is computed from the premise by the slide software, so it can never disagree with its caption. Students draw these diagrams themselves from the next slide on; "no" premises and three circles are 4B.

---

## Worked example: drawing the Pier 2 argument

<!-- outcome: 2 model -->

<!-- .slide: class="compact" -->

Same premise as before. New: a premise about one ferry, and a conclusion to look for.

```passage marks=off
"Every ferry on the winter timetable leaves from Pier 2. The 7:10 is on the winter timetable. So the 7:10 leaves from Pier 2."
```

```venn
A: ferries on the winter timetable | ferry on the winter timetable
B: ferries from Pier 2 | ferry from Pier 2
x: the 7:10
premises: All A are B @2 | x is an A @3
so: x is a B @4
```

<p class="fragment" data-fragment-index="2"><strong>1. Draw a circle for each group,</strong> overlapping. <strong>2. Draw each premise.</strong> "All…": shade the part of the first group outside the second.</p>
<p class="fragment" data-fragment-index="3">"…is a…": a diamond inside that group, where it isn't shaded. Two areas open? On the line.</p>
<p class="fragment" data-fragment-index="4"><strong>3. Look.</strong> Conclusion already in the picture? Yes: <strong>valid</strong>. No: <strong>invalid</strong>.</p>
<p class="fragment" data-fragment-index="5"><strong>What this shows:</strong> if the premises are true, the 7:10 must leave from Pier 2: valid.</p>

Reading:
The last slide drew one premise. A whole argument needs only two more moves: draw the other premises the same way, then look to see whether the conclusion is already in the picture. If it is, the premises force it, and the argument is valid. Here is the whole procedure, run on the Pier 2 argument from earlier: every ferry on the winter timetable leaves from Pier 2; the 7:10 is on the winter timetable; so the 7:10 leaves from Pier 2. Copy the three steps down. You can run them on paper on any argument of this kind.

**Step 1: draw a circle for each group, overlapping.** Two groups: winter ferries, and ferries from Pier 2.

**Step 2: draw each premise, one at a time.** The first premise is an "all": every winter ferry leaves from Pier 2. Shade the part of the winter circle outside the Pier 2 circle, because the premise says nobody is there (click 1). The second premise is about one thing: the 7:10 is a winter ferry. One thing gets one mark, a **diamond**, with its name beside it. It goes inside the winter circle, in a part that is not shaded. There is only one such part: the overlap, which is inside the Pier 2 circle too (click 2). The premises leave the 7:10 nowhere else to go. (If they left it a choice of two areas, the mark would go on the line between them. The next argument needs that.)

**Step 3: look.** The conclusion is "the 7:10 is a ferry from Pier 2". Is that already in the picture? Yes: the diamond is inside the Pier 2 circle. You drew only the premises, and the conclusion came with them (click 3). That is what **valid** means: if the premises are true, the conclusion cannot be false. It is the lecture's test, done with a pencil. This pattern is the argument's **form** (its pattern, whatever groups it is about): all A are B; x is an A; so x is a B. Arguments with this form are always valid, whatever the groups are: the premises force the mark inside the second circle. The next argument looks very like it, and is not.

What this shows: if the two premises are true, the 7:10 must leave from Pier 2; there is no way for them to be true and the conclusion false. The argument is valid. Whether the 7:10 really leaves from Pier 2 now depends only on whether the premises are true.

Note: The argument is on the slide plain first. Four clicks: premise 1 with its shading, premise 2 with the diamond, the conclusion with its verdict, then the takeaway. Each step of the procedure appears with the click that does it. Say the steps aloud and have students copy them; they will use them in the Try-it, in 4B and in the unit activity. The verdict tag ("shown in the picture: valid") is computed from the drawing by the slide software, never typed in.

---

## The Pigeon's argument

<!-- outcome: 2 model -->

<img class="sticker" src="deck-images/u04/pigeon.png" alt="A startled pigeon flapping beside a very long neck that rises out of the treetops">

> 'I have tasted eggs, certainly,' said Alice, who was a very truthful child; 'but little girls eat eggs quite as much as serpents do, you know.' 'I don't believe it,' said the Pigeon; 'but if they do, why then they're a kind of serpent, that's all I can say.'

<p class="credit">[@carroll-1865, ch. 5]</p>

Like the Pier 2 argument: an "all" premise and a premise about one thing. New: the one thing is put in the *second* group.

```standard
(unstated) All serpents eat eggs.
Little girls eat eggs.
So, little girls are a kind of serpent.
```

Reading:
The Pier 2 argument showed a valid form. The diagram earns its keep on arguments that look almost the same, where it is hard to tell by eye whether the premises still force the conclusion. This one comes from a story.

In Lewis Carroll's *Alice's Adventures in Wonderland*, Alice nibbles something that makes her neck stretch up above the trees. A pigeon guarding her nest sees a long, twisting neck among the branches and screams "Serpent!" Alice protests that she is a little girl. The Pigeon asks whether she eats eggs, and Alice, being honest, says she does.

The Pigeon's reasoning, set out in standard form, has a premise she never says: serpents eat eggs. That is the reason she fears them, since she is guarding eggs. Her stated premise is Alice's own admission: little girls eat eggs. Her conclusion: little girls are a kind of serpent.

Compare it with the Pier 2 argument. Both have a premise about *all* of a group (winter ferries; serpents) and a premise about one thing (the 7:10; little girls). But they are not the same form. The Pier 2 argument's second premise put the 7:10 in the *first* group: it is a winter ferry. The Pigeon's puts little girls in the *second* group: they are egg-eaters. Does that matter? The conclusion here is plainly false, which is a strong hint. But a false conclusion alone does not show that the step is bad: a valid argument with a false premise can have a false conclusion too. To judge the step, draw the diagram. The next slide does.

Note: Quotation checked against Project Gutenberg ebook 11, ch. 5 "Advice from a Caterpillar" (pool u04-alice-pigeon-serpent, checked: page); curly quotes straightened, Carroll's italics on "have" dropped. The plain retelling avoids the word for what Alice ate (the topic register reserves it for 2B): she "nibbles something". The unstated premise is ours, marked unstated.

---

## Worked example: drawing the Pigeon's argument

<!-- outcome: 2 model -->

<!-- .slide: class="compact" -->

Same three steps as the Pier 2 argument. Watch where Alice's mark goes.

```passage marks=off
**The Pigeon's argument to Alice, in plain words:** serpents eat eggs; you eat eggs; so you are a kind of serpent.
```

```venn
A: serpents | serpent
B: creatures that eat eggs | creature that eats eggs
x: Alice
premises: All A are B @2 | x is a B @3
so: x is an A @4
```

<p class="fragment" data-fragment-index="4">The premises don't say which side of the serpent line Alice is on, so the mark sits on the line. The conclusion is not shown: <strong>invalid</strong>.</p>
<p class="fragment" data-fragment-index="5"><strong>What this shows:</strong> Alice can eat eggs without being a serpent, so the Pigeon's premises do not guarantee her conclusion, even if both are true.</p>

Reading:
This slide settles the question the last slide left open: does the Pigeon's argument have the Pier 2 argument's guarantee? The steps are exactly the ones you used on the Pier 2 argument. The only difference is where the premise about one thing puts its mark, and that difference decides the verdict. Here is the Pigeon's argument as a Venn diagram, with Alice standing in for "little girls". Run the same three steps.

**Step 1:** two circles, overlapping: serpents, and creatures that eat eggs. **Step 2:** the first premise, "all serpents eat eggs", says that no serpent is outside the egg-eater circle, so shade that part of the serpent circle (click 1). The second premise, "Alice eats eggs", puts her mark inside the egg-eater circle, in a part that is not shaded (click 2). But now there are *two* such parts: the overlap (egg-eaters that are serpents) and the egg-eater circle alone (egg-eaters that are not serpents: foxes, crows, people). The premises do not say which one Alice is in. So the mark goes **on the line** between them. A mark on the line means: *the premises leave this open*. Alice is on one side or the other, and nothing we have been told decides which.

**Step 3: look** (click 3). The conclusion is "Alice is a serpent". Is it in the picture? For that, the mark would have to be wholly inside the serpent circle. It is not: it is on the line. The conclusion is not shown, so the step is **invalid**: the argument aimed at a guarantee and does not give one.

Look at the far side of that line, the egg-eaters that are not serpents. That open possibility is the kind of story the test looks for: a world in which all serpents eat eggs, Alice eats eggs, and Alice is not a serpent. Both premises true, the conclusion false. The Pier 2 premises forced the 7:10's mark inside the second circle; the Pigeon's leave Alice's mark on the line. That is the whole difference between the two forms. Carroll, who taught mathematics at Oxford and wrote books on logic, knew exactly what he was doing: in one of them he calls a closely related form a trick that "looks uncommonly LIKE" good reasoning [@carroll-1886, ch. 1]. You will meet it in newspapers and arguments every week ("all thieves wear gloves, and he wears gloves…").

What this shows: Alice can eat eggs without being a serpent, so the Pigeon's premises, even if both are true, do not guarantee her conclusion: her step is invalid. It does not show that her premises are false; serpents may well all eat eggs.

Note: The Pigeon's argument is on the slide plain first. Four clicks, then the takeaway: the shading, the mark on the line, the conclusion with its verdict. The mark on the line is the new idea: ask "which side is Alice on?" and let students say "we don't know". Carroll's "looks uncommonly LIKE a Syllogism" is from *The Game of Logic*, ch. 1 sect. 3 "Fallacies", Project Gutenberg ebook 4763 (pool u04-carroll-englishmen-fallacy, checked: page); his word for such pairs is "Fallacious premisses", which we call invalid. The picture gives Alice for "little girls" so the diagram can use one mark. 4B names the open possibility a counterexample.

---

## Valid is not the same as true: Carroll's senna

<!-- outcome: 2 teach -->
<!-- outcome: 2 model -->

<img class="sticker" src="deck-images/u04/white-rabbit.png" alt="A white rabbit in a checked jacket looking at a pocket watch">

> All medicine is nasty; Senna is a medicine. … Senna is nasty.

<p class="credit">Lewis Carroll [@carroll-1886, ch. 2–3]</p>

**In plain words:** All medicine tastes nasty. Senna (an old medicine for constipation) is a medicine. So senna tastes nasty.

Same form as the Pier 2 argument, so it is valid. New question: are the premises true? An argument is **sound** when it is valid *and* all its premises are true.

| Valid? | All premises true? | Sound? (both yes) |
|---|---|---|
| **Yes**: the 7:10's shape | **No**: plenty of medicine tastes fine | **No** |

Reading:
The diagram tells you whether the premises force the conclusion. It cannot tell you whether the premises are true, and this slide shows why that matters. It brings back 1A's second question, and gives a name to an argument that passes both: **sound**.

Lewis Carroll was the pen name of Charles Dodgson (1832–1898), who taught mathematics at Christ Church, Oxford. Besides the Alice books he wrote logic games for children, full of practice arguments like this one, from *The Game of Logic* (1886). Senna was a common laxative (a medicine for constipation) in the 1800s, with a famously foul taste. Carroll gives the two premises and asks what follows. His answer: senna is nasty.

Run the test. Imagine that all medicine is nasty and that senna is a medicine. Could senna still not be nasty? No. The argument has the same form as the Pier 2 argument. Draw it and you get the same diagram: the part of the medicine circle outside the nasty-things circle is shaded, so senna's mark is forced into the overlap, and the conclusion is in the picture. But is the first premise true? Not at all: plenty of medicine tastes of nothing, or of cherries. Carroll chose silly premises on purpose, so that his players would attend to what follows and not to whether it is true. The diagram cannot help with that: it shows what the premises force, not whether they are true.

That gives us one more word. An argument is **sound** when it is valid *and* all its premises are true. A sound argument's conclusion has to be true, because true premises plus a guarantee leave no room for anything else. Carroll's argument is valid but not sound. Its conclusion happens to be true anyway (senna really was nasty), which shows that an unsound argument can still have a true conclusion. Being valid, having true premises and having a true conclusion are three different things. "Valid" answers 1A's first question; "sound" answers both. Now try two yourself.

Note: Quotation checked against Project Gutenberg ebook 4763: premises ch. 2 sect. 7 no. 20, Carroll's answer "i.e. Senna is nasty." ch. 3 sect. 7 (pool u04-carroll-senna, checked: page). The slide drops his "i.e." inside the ellipsis and adds a plain-words line (senna glossed; "nasty" read as "tastes nasty", as in the Reading). Carroll's dates and post: Wikipedia-level. If time allows, Carroll's "No children are patient; No impatient person can sit still" (pool u04-carroll-children-sit-still) is another valid argument from false premises. The Monty Python witch scene from the outline is left out: it would have to be described from memory (the pool holds only the "newt" lines, and the scene is in copyright); mention it only if students raise it.

---

## Try it: valid or invalid?

<!-- outcome: 2 practice -->

<!-- .slide: class="compact" -->

Q: *The Wizard of Oz.* **The Tin Woodman:** "Everyone who lives in the Emerald City wears green spectacles. The Guardian of the Gates wears green spectacles. So he lives in the Emerald City." Read the diagram. Is the conclusion shown? Is the step valid?

```venn
A: people who live in the Emerald City | person who lives in the Emerald City
B: people who wear green spectacles | person who wears green spectacles
x: the Guardian
premises: All A are B | x is a B
so: x is an A
verdict: off
```

Q: *Peter Pan.* **Wendy:** "Every child who flies to Neverland has been sprinkled with fairy dust. John is flying to Neverland. So John has been sprinkled with fairy dust." Draw the diagram on paper. Valid or invalid?

Reading:
You have seen the diagram drawn twice: once where the premises force the mark inside the second circle (the Pier 2 argument), and once where they leave it on the line (the Pigeon's). Both items below have one of those two forms. For each, draw or read the diagram, and look for the conclusion in the picture.

In Baum's book, everyone in the Emerald City wears green spectacles, locked on by the Guardian of the Gates, and visitors wear them too. In Barrie's, Peter Pan teaches the Darling children (Wendy and her brothers John and Michael) to fly to Neverland, an island far away, and they cannot fly until he blows fairy dust on them. Decide on both before reading on.

(1) **Invalid.** Read the diagram the way you would draw it. The first premise shaded the part of the Emerald City circle outside the spectacles circle: no one lives in the city without green spectacles. The second premise put the Guardian's mark in the spectacles circle, and since the premises do not say whether he lives in the city, the mark sits on the line of the city circle. The conclusion, "he lives in the Emerald City", would need the mark wholly inside the city circle. It is not shown: the step is invalid. Same form as the Pigeon's argument. The far side of the line is the open possibility: a spectacle-wearer who does not live in the city, as visitors such as Dorothy and the Scarecrow do.

(2) **Valid.** Your drawing: two overlapping circles, children who fly to Neverland and children sprinkled with fairy dust. The first premise shades the part of the Neverland circle outside the fairy-dust circle. The second premise puts John's mark in the Neverland circle, and the only part of it not shaded is the overlap, so the mark goes there, inside the fairy-dust circle too. Look: the conclusion, "John has been sprinkled with fairy dust", is already in the picture. Same form as the Pier 2 argument.

Next: change one word, "all", and you need a different kind of picture.

Note: Four minutes. Both written for the course. Facts recorded in `course/worlds.yaml` (green spectacles, Oz ch. 10–11; fairy dust, Peter Pan ch. 3). The diagram's verdict tag is turned off on purpose: students read the drawing and judge. Item 2 is the first diagram students draw themselves; check that the mark is in the overlap, not on a line. If time is short, item 2 can be homework.

---

## From "all" to "most"

<!-- outcome: 1 teach -->
<!-- outcome: 2 teach -->

Now likelihood. "Most" empties no area, so it can't be shaded. A different picture counts cases: one dot per past gale morning. It is not a test of validity.

```passage marks=off
"A gale from the west is forecast for Friday, and on most westerly-gale mornings the ferry stays in port. So it will probably stay in port on Friday."
```

```groups
A: westerly-gale mornings | westerly-gale morning
B: mornings the ferry stays in port | morning the ferry stays in port
x: Friday
dots: A&B 17, A 3, B 2, out 4
x in: A&B @2
say: Most A are B | x is an A @2 | so: x is probably a B @2
```

<p class="fragment" data-fragment-index="3"><strong>What this shows:</strong> 17 of the last 20 gale mornings kept the ferry in port, so the "probably" rests on a count, not a guarantee.</p>

Reading:
The Venn diagram handled arguments with "all", which aim at a guarantee. This slide moves to arguments with "most", which aim at likelihood. The idea to take from it is that "most" needs a different picture, one that counts cases instead of shading empty areas. Here is the gale argument again: most westerly-gale mornings keep the ferry in port; Friday is a gale morning; so Friday's ferry will probably stay in port. Before we draw it, notice that we need **a different kind of picture**.

A Venn diagram cannot draw "most". Shading says that an area is *empty*, and "most gale mornings keep the ferry in port" does not empty anything: on a few gale mornings, the ferry sailed. So this picture keeps the same two circles but fills them differently. It is a **count picture**: each dot is one past case, here one gale morning from the past few winters, put where that morning fell. The two pictures do different jobs. A Venn diagram shows what the premises *force*, so it is a test of validity: draw the premises and look. A count picture shows *how past cases turned out*. It is not a test of validity. What it gives you is a count, and the count is what strength is judged by.

Here is a bridge between them. "*All* winter ferries leave from Pier 2" said that the winter circle outside Pier 2 is empty, so we shaded it. "*Most* gale mornings keep the ferry in port" says that the gale circle outside the port circle holds only a few: here, 3 dots of 20.

Count the dots in the left circle, the gale mornings. There are 20: 17 in the overlap, and 3 in the left circle only. So 17 of the last 20 gale mornings kept the ferry in port, and 3 did not. The 2 dots in the right circle only are mornings the ferry stayed in port for other reasons (fog, a repair); the 4 outside both are calm mornings it sailed.

Now the argument itself (one click). Friday is a new morning, not one of the 20 dots, so it gets the diamond. The picture puts it where the argument expects it: among the 17. Look at the mark on the conclusion. It is not a ✓, because nobody knows yet what Friday will bring. It is a ≈, for "likely", with the count the likelihood rests on: 17 of 20. But Friday does not *have* to fall there. The next slide shows the other side.

What this shows: 17 of the last 20 westerly-gale mornings kept the ferry in port, so the argument's "probably" rests on a count of past cases. That makes its conclusion likely, not guaranteed: Friday is a new morning, and it could be one of the few when the ferry sails.

Note: The argument is on the slide plain first. Two clicks: the diamond and its two statements, then the takeaway. Say plainly that this is a different kind of picture from the Venn diagram: same circles, dots instead of shading, a count instead of a verdict. Students should not try to "draw the premises and look" here; "most" cannot be shaded. A conclusion with "probably" gets ≈ and a count (dots only; the diamond is the new case and is not counted). Dot counts are illustrative, not a ferry company's records.

---

## Worked example: the surprising picture

<!-- outcome: 1 model -->
<!-- outcome: 2 model -->

Same gale argument, same 20 mornings. New: Friday's diamond moves to where the ferry sailed.

- "Most" leaves room for the rest, so an argument like this can never be valid.
- The count shows how often the rest happens. That is what strength rests on.

```groups
A: westerly-gale mornings | westerly-gale morning
B: mornings the ferry stays in port | morning the ferry stays in port
x: Friday
dots: A&B 17, A 3, B 2, out 4
x in: A&B, then A @2
say: Most A are B | x is an A | so: x is a B
```

<p class="fragment" data-fragment-index="3"><strong>What this shows:</strong> Friday could be a gale morning when the ferry sails, so the argument is not valid; but only 3 gale mornings in 20 went that way, so it is strong.</p>

Reading:
The last slide put Friday where the argument expects it. This slide shows the other place it could fall, and teaches two rules for arguments from "most" like this one: such an argument can never be valid, because "most" leaves room for the rest; and its strength rests on the count, on how seldom the rest has happened. Here is the same island, the same 20 gale mornings and the same count: 17 of them kept the ferry in port. This time the conclusion is written without "probably", so that the marks can say whether it is true of each Friday shown. Click once, and only one thing moves. Friday's diamond now sits in the left circle only: a gale blew and the ferry sailed anyway.

Remember what this picture is. It does not show what the premises force; it shows where the past cases fell. And the past cases fell on both sides of the port circle's line: 17 inside it, 3 outside. A new gale morning can fall on either side too. The click shows the other side: "Most westerly-gale mornings are mornings the ferry stays in port" is still true (17 of the 20 dots, and still most when Friday is counted with them), "Friday is a westerly-gale morning" is true, and "So, Friday is a morning the ferry stays in port" is false. That is the story from "Looking for a story, step by step", the wind drops and the ferry sails, put in the picture. It is possible, so the gale argument is **not valid**. No argument from "most" can be valid, because "most" always leaves room for the rest.

But look at how often a gale morning has fallen on that side: 3 times in 20. Friday can fall there, but it falls on the other side far more often. That is what "yes, but it would be surprising" means, and it is why the step is **strong**. The count, 17 of 20, is what the strength rests on. The argument's "probably" says exactly that much and no more.

Two things make a "most" argument stronger or weaker. One is how big "most" is: 17 of 20 makes a strong step; 11 of 20 makes a much weaker one, though it is still "most". The other is what else you know. If Friday's forecast said the gale would ease at dawn, Friday would no longer be a typical gale morning, and the 17 of 20 would tell you less about it. Strength comes in degrees; validity does not. The next slide shows a "most" argument that is weak.

What this shows: Friday could be one of the gale mornings when the ferry sails, so the premises do not guarantee the conclusion: the argument is not valid. But only 3 gale mornings in 20 have gone that way, so a sailing on Friday would be a surprise: the argument is strong.

Note: Two clicks, the second being the takeaway. First click: the diamond moves and the conclusion's ✓ becomes ✗; no dot moves. Do not present the click as "finding a picture that breaks the argument": a count picture is not a test of validity (the lecture's test is); the click only shows where Friday can fall, and the count shows how often mornings have fallen there. The point "no argument from 'most' is valid" is safe for these forms; do not go into arguments with "most" in both premises.

---

## Worked example: a weak step

<!-- outcome: 1 model -->
<!-- outcome: 2 model -->

Also "most", also "probably". New: Charles is put in the *second* group, the Pigeon's move with "most" in place of "all". "Probably" says what is claimed; only the count says how strong the step is.

```passage
[p1: Charles is six foot five]. [p2: Most NBA players are over six foot four]. {So} [c: he probably plays in the NBA].
```

```groups
A: NBA players | player in the NBA
B: men over six foot four | man over six foot four
x: Charles
dots: A&B 4, A 1, B 16
x in: B
say: Most A are B | x is a B | so: x is probably an A
```

<p class="fragment" data-fragment-index="2"><strong>What this shows:</strong> only 4 of the 20 very tall men in the picture play in the NBA, so the premises make it unlikely that Charles does: the "probably" does not make the step strong.</p>

Reading:
The gale argument showed a strong step from "most". This slide shows that the same word, and the same "probably", can come with a weak step, and teaches how to tell the difference: look at which group the one case is put in, and at what the count says about that group. This argument also uses "most", and also says "probably". Read the passage, then the picture.

The left circle is players in the NBA, the top men's professional basketball league; the right circle is men over six foot four. Most NBA players are in the right circle: 4 of the 5 dots in the left circle. Charles's diamond is in the right circle. So far it sounds like the gale argument. But look at the form. The gale argument put Friday in the *first* group (gale mornings) and concluded it was probably in the second. This one puts Charles in the *second* group (very tall men) and concludes that he is probably in the first. It is the Pigeon's move, with "most" in place of "all".

And look at the right circle. It is full of dots that are not NBA players: in the real world, there are many thousands of very tall men and only a few hundred NBA players. Picking a tall man, you would almost never pick a player. The mark on the conclusion says so: of the 20 dots in the circle Charles is in, only 4 are players. The premises could be true and the conclusion false without surprising anyone. The step is **weak**. "Probably" was the right word for the gale argument and the wrong one here: the word does not make a step strong. The next slide answers the question this lecture opened with.

What this shows: of the very tall men in the picture, only 4 in 20 play in the NBA, so the premises leave it unlikely that Charles is a player. The step is weak, whatever its "probably" says. It does not show that Charles is not a player; it shows that the reasons do not make it likely.

Note: The dot counts are illustrative; the right circle stands for thousands of men. Wikipedia-level facts: an NBA roster season has about 450 to 500 players, and the league's average height is about 6 ft 6 in; say "most", not a figure. Written for the course.

---

## New information: the chicken again

<!-- outcome: 1 teach -->

Back to the opening question. Compare what one new fact does to a valid argument and to a strong one:

| | The 7:10 (valid) | The chicken (strong) |
|---|---|---|
| **The premises** | Every winter ferry leaves from Pier 2; the 7:10 is a winter ferry | The farmer has fed me every morning of my life |
| **Add a new fact** | The 7:10 is running ten minutes late | The farmer has been sharpening his ax |
| **Now the step is…** | still valid | weak |

New information can sink a strong argument. It can never sink a valid one.

Reading:
You now have both verdicts that matter for the chicken: valid and strong. This slide uses them to teach one more difference between the two. A valid argument stays valid whatever facts you add; a strong argument is strong only on the evidence it has, and a new fact can make it weak. That difference is the answer to the question this lecture opened with. Was the chicken's reasoning bad?

Set out the chicken's argument: the farmer has fed me every morning of my life, so he will feed me tomorrow. Run the test. Could the premise be true and the conclusion false? Yes: that is exactly what happened. So the argument was never valid. But on the evidence the chicken had, it was strong. Hundreds of mornings, every one the same, and nothing to suggest a change: a hungry morning would have been a surprise. The chicken reasoned well from what it knew. What it did not know was the farmer's plans.

Now watch what new information does. Add a fact to a valid argument (the 7:10 is running ten minutes late today) and it stays valid: if every winter ferry leaves from Pier 2 and the 7:10 is a winter ferry, the 7:10 leaves from Pier 2, late or not. Nothing you add can make room for the conclusion to fail, because there was no room to begin with. But add a fact to the chicken's argument (the farmer has been sharpening his ax, and the family is coming for a holiday dinner) and the step that was strong is now weak. A strong argument is strong *on the evidence it has*.

So the honest verdict is: the chicken's reasoning was strong, not valid, and it failed in the way strong arguments sometimes do. Its mistake, if it made one, was to treat a strong argument as if it were a guarantee. That mistake comes back when we ask which standard an argument aims at. First, try two.

Note: This resolves the opening question; collect a few of the answers students wrote. The ax and the holiday dinner are ours, not Russell's. If asked: a new premise can make a valid argument's conclusion feel less safe only by giving you a reason to doubt a premise, which is 1A's second question, not the step. Lecture 4B asks what, if anything, makes the chicken's kind of argument reasonable at all (Hume).

---

## Try it: strong or weak?

<!-- outcome: 2 practice -->
<!-- outcome: 1 practice -->

Do: Imagine the premises true. Is it strong or weak? Picture the count if it helps.

Q: *The Wizard of Oz.* **Dorothy:** "Most of the people in Munchkin Country are kind to strangers. The woman in the blue house is a Munchkin. So she will probably let us rest here tonight."

Q: *Peter Pan.* **Captain Hook:** "Most of the Lost Boys dress in bearskins. That figure moving in the trees is dressed in bearskins. So it is probably a Lost Boy."

Reading:
Both items below are "most" arguments with a "probably", like the gale and NBA arguments. For each, ask which group the one case is put in, and picture the count for that group: is the conclusion's group most of it, or only a small part?

In Baum's book, the Munchkins are the small, friendly people of the blue eastern country where Dorothy's house lands. In Barrie's, the Lost Boys are the boys who live with Peter Pan on Neverland, and Captain Hook is the pirate who hunts them; the island also has its wild animals, bears among them. Decide on both before reading on.

(1) **Strong.** It has the gale argument's shape: most of a group (Munchkins) are kind to strangers; this woman is in the group; so she probably is. In a count picture, most of the dots in the Munchkin circle would sit in its overlap with the circle of people who are kind to strangers, and her diamond would be in the Munchkin circle. She could be one of the unkind few, but that would be a surprise. How strong depends on how big "most" is, and on anything else Dorothy knows about this woman.

(2) **Weak.** It has the NBA argument's shape: most of a group (Lost Boys) are in a second group (things dressed in bearskins); this figure is in the second group; so it is probably in the first. But in a count picture the bearskin circle would hold far more than Lost Boys. Every bear on the island is "dressed in bearskins", for a start. The figure could easily be something else. Hook's "probably" does not make the step strong.

You now have all three verdicts. Next: arguments that you will meet far more often than arguments about groups, and that almost never give a guarantee.

Note: Four minutes. Both written for the course; facts recorded in `course/worlds.yaml` (Munchkins friendly, dressed in blue, Oz ch. 2; the Lost Boys' bearskins, Peter Pan ch. 5, described from memory: check before quoting). Item 2 is meant to raise a smile; the point is that the converse "most" shape is weak.

---

## Arguments that are almost always inductive

<!-- outcome: 3 teach -->

<!-- .slide: class="compact" -->

Most everyday arguments are not about groups. Six common families share one feature:

> The conclusion says **more** than the premises do. So the premises cannot guarantee it.

For each, ask: which way does the conclusion go beyond? What unstated premise makes that jump look safe?

| Family | The conclusion goes beyond… |
|---|---|
| **Generalization** | the cases seen, to the cases not seen |
| **Prediction** | the past, to the future |
| **Authority and testimony** | what was said, to what is so |
| **Analogy** | one case, to a different case |
| **Cause** | what happened together, to what produced what |
| **Best explanation** | the facts, to what lies behind them |

Reading:
So far every argument has been about groups, which you can draw as circles or count as dots. This slide widens the view to the arguments you meet most often, and teaches one fact about them: their conclusions say more than their premises, so they can at best be strong. Most of the arguments you meet are not about groups you can draw as circles. They are about what will happen, whom to believe, what caused what. And almost all of them share one feature: **the conclusion says more than the premises do.** It reaches past the evidence, to cases nobody has checked, to tomorrow, to what someone's words are about, to what lies behind the facts.

That is why such arguments can never be valid. If the conclusion goes beyond the premises, there is always a story in which everything the premises say is true and the extra part of the conclusion is false. The best they can do is make the conclusion likely: be **strong**. Arguments that aim at likelihood, and are judged strong or weak, are called **inductive**; "Deductive and inductive: the standard" says more about that word.

The table names six families of argument that are almost always inductive. Each goes beyond its premises in its own direction, shown in the right-hand column. Each also leans on an unstated premise of its own, the claim that makes the jump look safe. And each has its own unit later in the course, so this table is also a map of what is coming. The next six slides take the families one at a time. For each, notice three things: how it *sounds* in ordinary speech (usually flat and certain), why it cannot be a guarantee, and the premise it leans on.

Note: Board: the six family names, and leave them up. "Almost always": the exceptions are rare in everyday speech (mathematical induction, a complete count) and are not worth raising unless asked. Each family slide follows the same table so students can compare them.

---

## Generalization: the black swans

<!-- outcome: 3 model -->

<img class="sticker" src="deck-images/u04/black-swan.png" alt="A black swan with a red bill on the water beside some reeds">

A **generalization** goes from the cases someone has seen to all the cases, seen and unseen.

| | |
|---|---|
| **Sounds like** | "Swans are white. I've seen hundreds." |
| **The step** | Every swan seen so far is white; so all swans are white. |
| **Goes beyond** | the cases seen, to the cases not seen |
| **Leans on** | (unstated) The swans seen are like the rest. |
| **Later** | Unit 6 |

Reading:
This is the first of the six family slides, and each one is built the same way: how the argument sounds, its step written out, which way it goes beyond its premises, the unstated premise it leans on, and the unit that comes back to it. Read the rows in that order. A **generalization** moves from the cases someone has seen to a claim about all of them, or most of them, including the ones nobody has seen. "Swans are white. I've seen hundreds." It sounds like a plain fact. But the conclusion is about every swan, and the premise is only about the ones this speaker has seen.

For centuries, Europeans treated this one as certain. The Roman poet Juvenal, writing around the year 115, mocked the idea of a perfect wife as "a prodigy as rare upon the earth as a black swan!" [@juvenal-satires, Satire 6, 165], and "black swan" became a byword for something that does not exist. Then, in January 1697, a Dutch expedition under Willem de Vlamingh sailed up a river in Western Australia and named it the Swan River, for the many black swans on it. They were news only to Europeans. The Noongar people of that region had always known the bird.

So the generalization failed: all those white swans were true premises, and the conclusion was false. That cannot happen to a valid argument, and it shows that this argument never was one. It goes beyond the cases seen to the cases not seen. It leans on an unstated premise: the swans seen are like the rest. That premise was false, because nobody in Europe had seen the swans of Australia. Unit 6 is about when a sample is like the rest. Next, the chicken again.

Note: Juvenal quotation checked against Ramsay's Loeb translation (1918) on Wikisource, Satire 6, English at the paragraph numbered 161, Latin "rara avis in terris nigroque simillima cycno" at line 165 (pool u04-juvenal-black-swan, checked: page). Facts about de Vlamingh, the Swan River (January 1697) and the Noongar are Wikipedia-level ("Black swan", "Willem de Vlamingh"; summary level in the pool): do not add detail. Do NOT say 1697 was the first European sighting (Wikipedia notes Dutch reports of black swans in 1636). The Noongar names for the bird (kuljak, kooldjak, gooldjak, maali) are in the pool entry if asked. The "sounds like" line is ours.

---

## Prediction: the chicken

<!-- outcome: 3 model -->

<img class="sticker" src="deck-images/u04/russell.png" alt="Cartoon of Bertrand Russell in old age, white-haired, in a dark suit, smoking a pipe">

A **prediction** goes from what has happened to what will happen. Like a generalization, it starts from a record of cases. New: the conclusion is about the next case.

| | |
|---|---|
| **Sounds like** | "He'll feed me tomorrow. He always has." |
| **The step** | It has happened every time so far; so it will happen next time. |
| **Goes beyond** | the past, to the future |
| **Leans on** | (unstated) The future will be like the past. |
| **Later** | Lecture 4B; unit 6 |

Reading:
A **prediction** moves from what has happened to what will happen. It is close kin to a generalization: both start from a record of cases, "every one so far". The difference is the direction. A generalization reaches to all the cases; a prediction reaches to the next one. "He'll feed me tomorrow. He always has." The chicken does not say "probably". Nor do we, when we say the bus will come or the sun will rise. But every prediction's conclusion is about a time that has not happened yet, and every premise is about times that have.

That is why no prediction from a track record can be a guarantee. However many mornings the farmer came, a story in which he does not come tomorrow contradicts nothing that has happened. Russell's point in telling the story was that we are all in the chicken's position. The step leans on an unstated premise: the future will be like the past. That premise is what made the chicken's argument strong, and its failure on one morning is what killed it.

Where does our confidence in that premise come from? The only evidence for "the future will be like the past" seems to be that it always has been, which is itself a prediction from a track record. The Scottish philosopher David Hume saw the puzzle in the 1700s, and lecture 4B takes it up. Next, a family that relies on other people.

Note: The "sounds like" line and the step are ours, not Russell's. One forward sentence on Hume only; do not develop it (4B). Russell's portrait: he died in 1970, so a cartoon head is allowed under the course rules; replace it with an object if you prefer.

---

## Authority and testimony

<!-- outcome: 3 model -->

An argument from **authority and testimony** goes from what a source says to what is so. New: the premise is about someone's words, not about past cases.

| | |
|---|---|
| **Sounds like** | "It's harmless. The doctor said so." |
| **The step** | The doctor says the rash is harmless; so it is harmless. |
| **Goes beyond** | what was said, to what is so |
| **Leans on** | (unstated) The doctor is reliable about this. |
| **Later** | Unit 7 |

Reading:
The first two families reasoned from a record of cases. This one reasons from what someone says, so its premise is about a person's words, and its unstated premise is about that person. Much of what you believe you believe because someone told you: a doctor, a teacher, a map, a news report, a friend who was there. An argument from **authority and testimony** moves from what a source says to what is so. "It's harmless. The doctor said so." Said like that, it settles the matter, and often it should: a doctor who has examined you is a very good source about a rash.

But it cannot be a guarantee. Doctors are sometimes wrong, and so are witnesses, encyclopedias and newspapers. There is always a story in which the source said it and it is false. The conclusion is about the rash; the premise is about the doctor's words. The step leans on an unstated premise: this source is reliable about this kind of thing. Notice "about this": a doctor is a good source on rashes and no better than anyone on which team will win on Saturday.

Lecture 3A showed one use of this family: when a premise rests on someone's word, doubting that person can be a fair objection to that premise. Unit 7 asks what makes a source reliable. Next, a family that reasons from likeness.

Note: Written for the course. Unit 7 (whom to trust) treats it in full; the link to 3A's test for ad hominem is worth one sentence if students remember it.

---

## Analogy

<!-- outcome: 3 model -->

An argument from **analogy** goes from one case to a different case that is like it. New: one case, not a record of many.

| | |
|---|---|
| **Sounds like** | "That shop fixed Dora's bike in a day, so it'll fix mine in a day." |
| **The step** | The two cases are alike; the first turned out this way; so the second will too. |
| **Goes beyond** | one case, to a different case |
| **Leans on** | (unstated) The two cases are alike in the ways that matter. |
| **Later** | Unit 8 |

Reading:
A generalization and a prediction lean on many cases. An analogy can rest on just one: a single case that went a certain way, and a second case said to be like it. An argument from **analogy** moves from one case to another case that is like it. "That shop fixed Dora's bike in a day, so it'll fix mine in a day." The speaker does not say "probably", and if the two bikes need the same small repair, the argument is a good one.

But it cannot be a guarantee, because the conclusion is about a different case from the one in the premise. Dora's bike needed a new chain; yours may need a wheel the shop has to order. There is always a story in which the first case went one way and the second goes another, because the two cases are never alike in *every* way. The step leans on an unstated premise: the two cases are alike in the ways that matter for the conclusion. Which ways matter is the whole question. You met the family in lecture 1A, in the argument that what worked for cigarettes would work for social media.

Unit 8 is about how to test an analogy: list the likenesses, look for the differences that matter. Next, a family about what makes things happen.

Note: Written for the course. The 1A example is mentioned, not shown again.

---

## Cause

<!-- outcome: 3 model -->

A **causal** argument goes from things that happened together to a claim that one produced the other. New: the conclusion is about why, not just what.

| | |
|---|---|
| **Sounds like** | "I took zinc lozenges and my cold cleared up. They work." |
| **The step** | B came after A; so A caused B. |
| **Goes beyond** | what happened together, to what produced what |
| **Leans on** | (unstated) Nothing else explains the link. |
| **Later** | Unit 9 |

Reading:
The families so far concluded *what* is so or will be so. A causal argument concludes *why*: that one thing made another happen. A **causal** argument moves from things that happened together (one after the other, or side by side) to a claim that one produced the other. "I took zinc lozenges and my cold cleared up. They work." It sounds like a report of what happened. But the premise says only that the cold cleared up after the lozenges; the conclusion says the lozenges made it clear up.

That cannot be a guarantee, because things happen together for many reasons. Colds clear up on their own in a week or so, lozenges or not. There is always a story in which A came first, B came after, and A did nothing. The step leans on an unstated premise: nothing else explains the link. Here, something else plainly might: the cold was going to end anyway.

Unit 9 gives four rival explanations to check before you accept "A causes B", and shows how experiments rule them out. It also returns to the smoking debate from lecture 3B, the most famous causal argument of the last century. Next, the last family, and the most famous detective.

Note: Written for the course; whether zinc shortens colds is a real research question, so keep the point to the shape of the argument, not the answer. Smoking returns in unit 9: one line only here.

---

## Best explanation: Holmes's "deductions"

<!-- outcome: 3 model -->

<img class="sticker" src="deck-images/u04/magnifying-glass.png" alt="A brass magnifying glass on a sheet of paper with muddy boot prints">

An argument to the **best explanation** goes from some facts to what would explain them best. Like a causal argument, it asks why. New: it weighs rival explanations.

| | |
|---|---|
| **Sounds like** | "Clearly an army doctor, then. … Clearly in Afghanistan." |
| **The step** | These are the facts; this would explain them best; so this is true. |
| **Goes beyond** | the facts, to what lies behind them |
| **Leans on** | (unstated) No rival explains the facts better. |
| **Later** | Unit 10 |

<p class="credit">Holmes, in [@doyle-scarlet, ch. 2]</p>

Reading:
The last family is close to the causal one: both look behind the facts. A causal argument asks whether one thing produced another; an argument to the best explanation starts from a set of facts and picks, from the rival explanations, the one that fits them best. An argument to the **best explanation** moves from some facts to the explanation that would account for them best. You met its most famous user in lecture 1A. When Sherlock Holmes first meets Dr. Watson, he tells him that he has been in Afghanistan, and then explains how he knew: "Here is a gentleman of a medical type, but with the air of a military man. Clearly an army doctor, then. He has just come from the tropics… Where in the tropics could an English army doctor have seen much hardship and got his arm wounded? Clearly in Afghanistan" [@doyle-scarlet, ch. 2].

Holmes calls this "deduction", and in ordinary English the word has come to mean exactly this kind of clever inference. "Clearly" twice. But by this lecture's test it is not a guarantee. Imagine all his facts true: a medical air, a military bearing, a tan, a wounded arm. Could Watson still not have been in Afghanistan? Yes: he could have served somewhere else, or been wounded in an accident. The step leans on an unstated premise: no rival explains the facts better. Holmes's reasoning is very strong, and that is what makes him a great detective. It is not valid, and his "deductions" are inductive arguments. (Many logic books make this point about Holmes.)

Unit 10 is about rival explanations and how to test them. The next slide steps back and looks at all six families together.

Note: Quotation checked against Project Gutenberg ebook 244, ch. 2 (pool u04-holmes-afghanistan, checked: page; the cut drops two sentences about his tan and wrists, which 1A quoted). Holmes is 2A's story and 1A's example: this is a brief callback, registered in `course/topics.yaml`. Cahn's comment that the argument "is obviously invalid" but strongly supports its conclusion is the logic-book point; it is not quoted on the slide.

---

## Written out, they look alike

<!-- outcome: 3 teach -->

Three of the families side by side. The shape is the same; the direction is what tells them apart.

| | Premises: the cases | Conclusion: a wider claim |
|---|---|---|
| **Generalization** | Every swan seen so far is white. | All swans are white. |
| **Prediction** | The farmer has fed me every morning so far. | He will feed me tomorrow. |
| **From a group to one member** (the gale argument) | Most westerly-gale mornings keep the ferry in port. Friday is one. | Friday's ferry will probably stay in port. |

Cases in, a wider claim out. Ask *which way* the conclusion goes beyond.

Reading:
The last six slides took the families one at a time. This one sets three of them side by side, to teach how to tell families apart when they look alike: ask in which direction the conclusion goes beyond the premises. Written out like this, several of the families look alike: some cases go in, and a wider claim comes out. A generalization and a prediction even share their premises' shape, "every one so far". What tells them apart is the direction in which the conclusion goes beyond the premises: to the swans not yet seen, or to tomorrow. And that direction tells you what question to ask. Of a generalization: were the cases seen like the rest? Of a prediction: will the future be like the past?

The third row is the gale argument from earlier. It runs the other way: from a group (most gale mornings) to one member of it (Friday). It is sometimes called a **statistical** argument, and it is inductive too: it goes beyond what we know about the group to a claim about one case we have not seen yet.

Two more things hold for every family. First, people state them flatly, with no "probably", or even add certainty words for effect ("this proves…"). The family is a better guide than the wording, and the principle of charity says to read them as aiming at likelihood: judge them strong or weak. Calling them "invalid" is true but misses the point, like complaining that a weather forecast is not a mathematical proof. Second, the unstated premise each one leans on is where objections land, as in 3A. A later slide, "'All' or 'most' in the dashed box?", shows what happens when that premise is written as an "all". Now try naming the families yourself.

Note: The table keeps to three rows on purpose; the other families have their own skeletons on their slides. "Statistical argument" is named but not drilled. If students ask whether a statistical argument is a "prediction": it can be, if Friday is in the future; the group-to-member direction is the point.

---

## Try it: name the family

<!-- outcome: 3 practice -->

<!-- .slide: class="compact" -->

Do: Name the family. Then say what the conclusion claims that the premises do not.

Q: *Alice in Wonderland.* **Alice:** "Every bottle and every cake I've tried in Wonderland has changed my size. So everything you can eat or drink here changes your size."

Q: *Peter Pan.* **Michael:** "Peter says the crocodile that follows Captain Hook once swallowed a clock. Peter knows everything about Neverland. So it swallowed a clock."

Q: *The Wizard of Oz.* **The Scarecrow:** "A bucket of water melted the Wicked Witch of the West. The Wicked Witch of the East was her sister, and just as wicked. So water would have melted her too."

Reading:
This practice set uses the family slides directly. For each argument, ask what the premises are about (cases seen, a source's words, one similar case) and which way the conclusion goes beyond them; the answer names the family.

In *Alice in Wonderland*, Alice keeps finding things labeled "Drink me" or "Eat me" that make her grow or shrink. In *Peter Pan*, a crocodile follows Hook everywhere, ticking. In *The Wizard of Oz*, Dorothy's house lands on the Wicked Witch of the East, and later Dorothy throws a bucket of water over her sister, the Wicked Witch of the West, who melts away. The arguments are written for the course. Decide on all three before reading on.

(1) **Generalization.** It goes beyond the things Alice has tried, to everything in Wonderland she has not tried. It leans on the premise that the things she has tried are like the rest.

(2) **Authority and testimony.** It goes beyond what Peter said, to what is so. It leans on the premise that Peter is reliable about this. (Peter is a boy who forgets things and tells tales, so that premise deserves a hard look.)

(3) **Analogy.** It goes beyond one case (the Witch of the West) to a different case (her sister). It leans on the premise that the two are alike in the way that matters, which wickedness and being sisters may not be. Water melted one witch; nobody tried it on the other.

Next: what an argument is *trying* to do, and how much its words tell you.

Note: Five minutes. All three written for the course; facts recorded in `course/worlds.yaml` (Alice's size changes, chs. 1–2; the crocodile and the clock, Peter Pan; the witches, Oz chs. 2 and 12). Some students will call (2) a prediction or (3) a cause: ask which way the conclusion goes beyond the premises.

---

## Deductive and inductive: the standard

<!-- outcome: 4 teach -->

So far we judged steps. Now a question about the arguer: is the argument trying to give a guarantee, or only likelihood?

| An argument that aims at… | is called… | and is judged… |
|---|---|---|
| a **guarantee** | **deductive** | **valid** or **invalid** |
| **likelihood** | **inductive** | **strong** or **weak** |

Judge an argument by the standard it aims at, not by one it never claimed.

Reading:
So far we have judged steps. Now a question about the arguer: what is the argument *trying* to do? This slide gives the two names for the two aims, **deductive** and **inductive**, and the rule that goes with them: judge each argument by the standard it aims at.

Some arguments aim at a guarantee. The person means that if you accept the premises you *must* accept the conclusion. These are called **deductive** arguments, and they are judged by whether they succeed: a deductive argument is **valid** if its premises really do guarantee its conclusion, and **invalid** if they do not. The 7:10 argument and Carroll's senna are deductive and valid; the Pigeon's argument is deductive and invalid.

Other arguments aim only at likelihood. The person means that the premises make the conclusion likely. These are called **inductive** arguments, and they are judged **strong** or **weak**. The gale argument and the six families are inductive.

The point of the distinction is fairness. It would be pointless to call the gale argument "invalid": it never claimed a guarantee, and it does what it set out to do. It would be just as wrong to praise the Pigeon's argument as "fairly strong": she claimed that it followed, and it does not. Each argument is judged by its own standard. That raises a practical question: how do you tell which standard an argument aims at? The next slide gives the first clue.

Note: "Deductive" and "inductive" here name what an argument aims at, not a verdict; some textbooks use them differently, and some students will have met "induction means from particular to general". Say that this course uses the words for the standard aimed at, because the six families do not all go from particular to general (the statistical argument goes from general to particular). "Cogent" is not taught.

---

## Indicator words: a one-way guide

<!-- outcome: 4 teach -->

How do you tell which standard an argument aims at? Its wording helps, but only in one direction.

| Inductive words | Certainty words |
|---|---|
| probably, likely, most, usually, tends to | must, certainly, always, proves, it follows that |
| **Reliable.** Someone who hedges (claims less than certainty) is aiming at likelihood. | **Not reliable.** People add them for emphasis to arguments that aim at likelihood. |

A hedge settles it. A certainty word does not: apply the test, and ask which family it is.

Reading:
The last slide said to judge an argument by the standard it aims at. This slide gives the first way to tell which standard that is: the argument's own words. In lecture 1A you learned indicator words that mark a premise or a conclusion. Some words also hint at the standard an argument aims at. But they are a one-way guide, and it matters which way.

Inductive words are **reliable**. "Probably", "likely", "most", "usually", "tends to": someone who chooses a word like that is telling you that they are claiming likelihood and no more. The gale argument's "probably" settles it: the argument is inductive, and you judge it strong or weak. (A hedge cannot make a step strong, as the NBA argument's "probably" showed. It tells you only what is being claimed.)

Certainty words are **not reliable**. "Must", "certainly", "always", "proves", "it follows that": people use these all the time on arguments that cannot be guarantees, for emphasis or to persuade. "This proves the new coach is a genius." "He must have left already." Holmes says "clearly". The chicken, had it spoken, would have said "he will certainly feed me". So when you hear a certainty word, do not take it at its word. Apply the test, and ask which family the argument belongs to. If it is a generalization, a prediction or one of the others, it is inductive whatever it says. Charity, from 1A and 2B, says to read it as aiming at the most it could sensibly claim, which is likelihood, and judge it strong or weak.

Sometimes a certainty word is exactly right: "every winter ferry leaves from Pier 2, the 7:10 is one, so it *must* leave from Pier 2". The test tells you when. The next slide shows two mistakes people make about the standard.

Note: This is the course author's standing rule: hedges are reliable indicators of an inductive argument; deductive indicator words are not, because they are so often rhetorical. Board: "HEDGE → INDUCTIVE. CERTAINTY WORD → RUN THE TEST." The coach and "must have left" lines are ours.

---

## Worked example: two mistakes about the standard

<!-- outcome: 4 model -->

<img class="sticker" src="deck-images/u04/plateau-graph.png" alt="A line graph on paper that climbs, runs flat along the top, then drops straight off the page">

An argument about the future can only be likely. Forget that, and you can go wrong in two opposite directions:

| The mistake | What it sounds like |
|---|---|
| **Claiming a guarantee from a track record** | "It has crashed loads of times before and every single time it came back higher. History says it'll recover. Put your savings in now." |
| **Demanding a guarantee where only likelihood is possible** | "Nobody has proven a helmet would save me. Some people in helmets still get badly hurt. Until it's proven, I'll ride without one." |

Reading:
The last two slides were about which standard an argument aims at. This one is about which standard it *can* meet. An argument about the future, like every argument in the six families, can at best be strong. Two opposite mistakes come from forgetting which standard an argument can meet.

The first is **claiming a guarantee from a track record**. The first row is a message in a group chat about a cryptocurrency that has just fallen in price. Its premise is a track record: every past crash was followed by a recovery. Its conclusion is a prediction, stated flatly ("it'll recover") and then bet with: "put your savings in". As a prediction, it is inductive, and not even very strong: a few recoveries in a short history, and nothing in the record explains why they would continue. The mistake is to treat it as settled. The most famous case is the Yale economist Irving Fisher, who said in October 1929 that stock prices had reached "what looks like a permanently high plateau" [@fisher-1929]. "Looks like" is a hedge, but "permanently" is a claim about all of the future, and no record of rising prices can reach that far. Within days the market crashed, beginning the worst economic collapse of the century.

The second mistake is the opposite: **demanding a guarantee where only likelihood is possible**. In the second row, a cyclist who has been asked to wear a helmet replies that nobody has *proven* one would save him. That is true, and it will always be true: whether a helmet will save him in a crash that has not happened yet is a prediction, and predictions are never guaranteed. Large studies of crashes find that riders in helmets suffer serious head injuries much less often; that is strong inductive support, and it is the best kind of support a question like this can have. "Science hasn't proven it" is often this mistake. Science gives strong arguments, not guarantees, and asking for a guarantee is asking for something no evidence about the world can give. The next slide shows a way to turn any inductive argument into a valid one, and why that does not help.

Note: The crypto message is course-written (pool u04-cw-crypto-always-recovers, checked: written); nobody is quoted. Fisher's words are checked against Wikiquote, "Irving Fisher", which cites the New York Times of October 16, 1929, headline "Fisher Sees Stocks Permanently High" (pool u04-fisher-plateau, checked: page; the Times article itself was not opened). The crash began October 24, 1929 (Wikiquote; Wikipedia-level). The helmet exchange is written for the course; the claim about crash studies is stated at Wikipedia level and kept general on purpose: no figures. Smoking, which 3B used as a debate closed on likelihood, could be a third example here: one line only (it returns in unit 9).

---

## Worked example: "all" or "most" in the dashed box?

<!-- outcome: 4 model -->

<!-- .slide: class="compact" -->

Supplying a general premise (2B), you choose "all" (a guarantee) or "most" (likelihood).

```passage
[p: The new electrician trained at the Harbor Trade School]. {So} [c: she knows how to wire a breaker panel].
```

<div class="map-pair">
<div>

```argmap
C*: She knows how to wire a breaker panel
P: She trained at the Harbor Trade School
U (unstated): Everyone who trained there knows how to wire a breaker panel
P + U -> C [deductive, valid]
```

</div>
<div>

```argmap
C*: She knows how to wire a breaker panel
P: She trained at the Harbor Trade School
U (unstated): Most people who trained there know how to wire a breaker panel
P + U -> C [inductive, strong]
```

</div>
</div>

<p class="fragment" data-fragment-index="2"><strong>What this shows:</strong> "all": a valid step on a doubtful premise. "Most": a strong step on a safe one.</p>

Reading:
The last slide showed that a prediction cannot be made into a guarantee by stating it confidently. This one shows a quieter way to seem to get a guarantee: writing "all" into the unstated premise. It teaches how to choose between "all" and "most" when you fill a gap, and why the choice is a matter of charity. The argument has a gap of the kind you learned to fill in lecture 2B: the premise is about a school, the conclusion is about a skill. The missing premise is a **general premise**, a claim about a whole group, and here there are two ways to write it.

Write it with "all" (on the left): everyone who trained at the Harbor Trade School knows how to wire a breaker panel. Now the argument has the Pier 2 form, and it is **valid**. Write it with "most" (on the right): most people who trained there know how. Now it has the gale argument's shape, and it is **strong**.

Which is better? The "all" version looks better, since it is valid. But all the doubt has moved into the dashed box. Is it really true that *everyone* who trained there can wire a panel? One student who skipped that course makes it false, and then the valid argument is not sound. The "most" version claims less, and is far more likely to be true. Making an argument valid by writing "all" into the dashed box is always possible, and it never makes the conclusion any safer. It only moves the doubt from the step into a premise.

So choosing between them is a choice about charity, from 2B: supply the premise the speaker would accept that makes the argument strongest *overall*. Usually that is "most": a modest premise that is probably true, with a strong step. The speaker would not claim that every graduate is perfect. Choose "all" only when the speaker really means all, and the premise can bear it. Lecture 4B returns to this as a way of repairing arguments. Now decide which standard some arguments aim at.

What this shows: writing "all" into the dashed box makes the argument valid, but rests it on a premise that is probably false; writing "most" gives a strong step on a premise that is probably true. Either way, the argument does not guarantee that the new electrician can wire a panel, and the charitable reading is the "most" one.

Note: Written for the course. This is the outline's "dashed box: all or most?" thread from 2B and the bridge to 4B's repair block. If students ask which map is "right": both are honest reconstructions; the right-hand one is the charitable choice for most everyday arguments. Point out the badges: the left link is drawn solid with "∴ deductive", the right one dashed with "≈ inductive".

---

## Try it: which standard?

<!-- outcome: 4 practice -->

<!-- .slide: class="compact" -->

Do: Which standard does each argument aim at, guarantee or likelihood? Does its wording settle that? Then judge it by its standard.

Q: *The Wizard of Oz.* **The Cowardly Lion:** "Every time I've roared, the other beasts have run away. So they will definitely run away this time."

Q: *Peter Pan.* **Wendy:** "The Lost Boys usually have their supper at six, and it's past seven. So they've probably eaten by now."

Q: *Through the Looking-Glass.* **Alice:** "Every pawn that reaches the eighth square becomes a queen. I'm a pawn, and I've reached the eighth square. So I must be a queen now."

Reading:
This practice set puts the last four slides together. For each argument: decide which standard it aims at (a hedge settles it; a certainty word does not, so run the test and ask which family it is), then judge it by that standard.

In *The Wizard of Oz*, the Lion says that he is a coward at heart, but learned long ago that if he roared loudly, other animals ran away. In *Peter Pan*, Wendy becomes a mother to the Lost Boys and keeps their house. In *Through the Looking-Glass*, the country is laid out like a chessboard, and Alice plays as a pawn who will become a queen when she reaches the eighth square. Decide on all three before reading on.

(1) **Likelihood, despite "definitely".** The certainty word does not settle it. Apply the test: could every past roar have worked and this one fail? Yes. It is a prediction from a track record, so it is inductive. Read charitably, it aims at likelihood, and it is fairly strong: many roars, all successful. But "definitely" claims more than it can deliver, the chicken's mistake.

(2) **Likelihood, and the wording settles it.** "Usually" and "probably" are hedges: Wendy is claiming likelihood, and no more. Judged as inductive, it is strong, though the boys may have been out on an adventure.

(3) **A guarantee, and the step delivers one.** "Must" is a certainty word, so it settles nothing alone. Apply the test: if every pawn that reaches the eighth square becomes a queen, and Alice is a pawn on the eighth square, she cannot fail to be a queen. Same form as the Pier 2 argument: deductive and valid. Here "must" is exactly right.

Next, a real case, in which a careful count overturned a claim that almost everyone repeated.

Note: Four minutes. All three written for the course; facts recorded in `course/worlds.yaml` (the Lion's roar, Oz ch. 6; Wendy as mother, Peter Pan; the chessboard and Alice as a pawn, Looking-Glass ch. 2 and ch. 9).

---

## A real case: Ida B. Wells

<!-- outcome: none -->

<img class="sticker" src="deck-images/u04/wells.png" alt="Cartoon portrait of Ida B. Wells as a young woman, hair pinned up, in a dark high-collared dress with a brooch">

A real case that uses the whole lecture: a general claim that "everyone knew", tested by counting cases.

| | |
|---|---|
| **Who** | Ida B. Wells (1862–1931): born into slavery in Mississippi; teacher, then a Memphis newspaper editor |
| **The claim** | Lynch mobs (mobs that kill without any trial) in the South were punishing Black men for one crime, the rape of white women |
| **What she did** | She counted, using the records of a leading white-owned newspaper, the *Chicago Tribune* |

Reading:
The next three slides use everything in this lecture on one real argument: the test, the families, and the question of which standard an argument aims at. The argument tests a general claim by counting cases, the way the count pictures did.

The subject of this case is lynching: the killing of a person by a mob, without any trial. In the 1880s and 1890s, mobs lynched about a hundred Black Americans a year, most of them in the South, and in the early 1890s more. The slides that follow keep to the numbers and the reasoning.

Ida B. Wells was born into slavery in Holly Springs, Mississippi, in 1862. She became a teacher and then the editor of a newspaper in Memphis, Tennessee. In 1892, after she wrote about lynching, she was threatened, her paper was shut down, and she could not safely return to Memphis. She spent the rest of the decade studying lynching, and she became one of the most important investigative journalists in American history and a founder of the NAACP.

The defenders of lynching had an explanation that almost every white newspaper repeated: mobs were punishing one crime, the rape of white women by Black men. It was a general claim about lynching, and most white Americans took it as known. Wells tested it the way this lecture would: she looked at the cases. And she chose her evidence carefully. She did not rely on her own reports, which critics could dismiss. As she put it in a later book, "Out of their own mouths shall the murderers be condemned": she used the yearly lists of lynchings compiled by the *Chicago Tribune*, "admittedly one of the leading journals of America", and reported only incidents "vouched for by the Tribune" [@wells-1895, ch. 1]. The next slide gives her argument in her own words.

Note: **Content: lynching.** Keep the set-up as sober and brief as it is here, name the subject plainly, and give students a moment before going on. Nothing on these slides describes violence; do not add detail. Wells's biography (born July 16, 1862, Holly Springs; Memphis editor; driven out in 1892; a founder of the NAACP; posthumous Pulitzer special citation, 2020) follows Wikipedia, "Ida B. Wells" (lead and infobox), as recorded in the pool: Wikipedia-level. "About a hundred a year, and in the early 1890s more" follows her figures from the Tribune: 728 in the eight years before 1892 (about 90 a year), then 160 Black victims in 1892, 159 in 1893 and 134 in 1894 (pools u04-wells-one-third, u04-wells-red-record-tally). The Tribune quotations are checked against Project Gutenberg ebook 14977, *The Red Record*, ch. 1 "The Case Stated" (pool u04-wells-tribune-source, checked: page; the cut drops one sentence).

---

## Wells's argument

<!-- outcome: 4 practice -->

```passage
To palliate this record … [c: the South is shielding itself behind the plausible screen of defending the honor of its women]. This, too, in the face of the fact that [p: only one-third of the 728 victims to mobs have been charged with rape], to say nothing of those of that one-third who were innocent of the charge.
```

<p class="credit">Ida B. Wells, 1892 [@wells-1892, ch. 3]</p>

**In plain words:** The South's excuse: it is defending its women. But only a third of the 728 killed by mobs were even accused of rape.

Q: Grant her figures. Could the defenders' claim, that lynching was the South's punishment for rape, still be true? Is her argument deductive or inductive? Write down your answer.

Reading:
The last slide set out the claim Wells tested and where her evidence came from. This slide gives her argument, and asks you to use the lecture on it before the next slide does. This passage comes from *Southern Horrors*, the pamphlet Wells published in 1892. Two paragraphs earlier she gives the *Chicago Tribune*'s count: 728 Black people lynched in the previous eight years. "To palliate this record" means "to excuse it". A "plausible screen" is something that looks convincing and hides what is behind it.

Read it plainly first, then mark it. Her conclusion is that the explanation the South gives, defending the honor of its women, is a screen. Her premise is a count: only about a third of the 728 victims had even been *charged* with rape. And she adds that some of those were innocent of the charge.

Now use the lecture. Grant her figure. Could the defenders' claim still be true? Which family is her argument, and does it aim at a guarantee or at likelihood? Write down your answer before the next slide maps it.

Note: Three minutes. Quotation checked against Project Gutenberg ebook 14975, *Southern Horrors*, ch. 3 "The New Cry", paragraph beginning "To palliate this record" (pool u04-wells-one-third, checked: page); the cut drops a parenthesis and a clause about "heinous crimes", and her italics on "one-third" and "charged" are dropped. The "In plain words" line under the passage is ours ("palliate", "plausible screen" and "to say nothing of" are too hard to read cold). The 728 is the Tribune's count for the eight years before 1892, given two paragraphs earlier. **Say "about a third":** her yearly tables in *The Red Record* (1895) give between 29% and 36% depending on the year and on whether "attempted rape" and her printed totals are counted (1892: 46 or 57 of 160; 1893: 52 of 159; 1894: 41 of 134), and her twelve-year total is 348 of 1,115 (31%) (pool u04-wells-red-record-tally, u04-wells-1115). The conclusion does not depend on the exact fraction.

---

## Building a map: Wells's count

<!-- outcome: 3 model -->
<!-- outcome: 4 model -->

The answer to the last slide's question, as a map: a generalization from the Tribune's cases.

**Wells's argument, in plain words:** only a third of the 728 people killed by mobs were even accused of rape, so lynching is not mostly a punishment for rape.

```argmap
C*: Lynching is not mostly a punishment for rape
P: Of the 728 victims the Tribune counted, only about a third were even charged with rape
U (unstated): The Tribune's count is accurate, and its cases are like lynchings in general
D: Lynching is the South's punishment for rape        @2
P + U -> C [inductive, strong]
C -x D   @2
```

<p class="fragment" data-fragment-index="3">A count defeats "mostly". One clear case defeats "always".</p>
<p class="fragment" data-fragment-index="4"><strong>What this shows:</strong> if the Tribune's count is accurate, the defenders' claim is very probably false: Wells's argument is not a guarantee, but it is strong.</p>

Reading:
This slide answers the question on the last one, and it uses each part of the lecture in turn: the family (a generalization), the test (could the premises be true and the conclusion false?), and the standard (likelihood, judged strong or weak). It ends with a difference between two kinds of evidence that leads into lecture 4B. Here is Wells's argument mapped. Her premise is the count, in her words: of the 728 victims, only about a third were even charged with rape. Her conclusion, stated plainly: lynching is not mostly a punishment for rape. The step is a **generalization**: from the cases the Tribune recorded to lynching in general. It leans on an unstated premise, in a dashed box: the Tribune's count is accurate, and its cases are like lynchings in general. That premise is about as safe as such a premise gets: the count came from a leading white-owned newspaper, not from Wells, so her critics could not wave it away as hers.

So the argument is **inductive**, and it is **strong**. Imagine her premises true. Could lynching still be mostly a punishment for rape? Only if the Tribune had somehow missed or mislabeled hundreds of cases, all in one direction. That would be very surprising. On the second click her conclusion appears where it belongs: as an objection to the defenders' general claim, which it contradicts.

Notice the two kinds of evidence. Against the claim that lynching is *mostly* a punishment for rape, one case proves nothing; you have to count, as Wells did. But against the claim that *every* lynching punishes rape, one clear case is enough, and Wells gives one: "the case of the boy Will Lewis who was hanged at Tullahoma, Tenn., last year for being drunk and 'sassy' to white folks" [@wells-1892, ch. 3]. If that case is as she reports it, "every lynching punishes rape" cannot be true. That step is a guarantee. A count defeats "mostly"; one case defeats "always". Lecture 4B is about that second kind of evidence: breaking a claim, or an argument, with a single case.

What this shows: if the Tribune's count is accurate, the defenders' claim that lynching was mostly a punishment for rape is very probably false. Wells's argument is not a guarantee, but it is strong, and it was built so that her critics could not dismiss her evidence.

Note: Her argument is on the slide in plain words first. Four clicks, the last being the takeaway: the argument, the defenders' claim with the objection, the caption. The map's boxes are our plain-words restatements of her passage; the premise box keeps her figure and "about a third". The Will Lewis quotation is checked against Project Gutenberg ebook 14975, ch. 3, end of the paragraph beginning "But the sacrifice did not remove the trouble" (pool u04-wells-will-lewis, checked: page; inner double quotes changed to single). It mentions a hanging and nothing more; do not add detail. If asked why the step is not valid: the count is of reported cases over eight years, and the conclusion is about lynching as a practice. This is also the slide's answer to the question on "Wells's argument".

---

## Guarantee or likelihood?

<!-- outcome: 1, 2, 3, 4 teach -->

The whole lecture as one procedure. Beside it, two questions:

- Which standard does it aim at? A hedge means likelihood; a certainty word settles nothing.
- Which family is it? Look hardest at the premise it leans on.

```flow dir=down
q1: Imagine the premises true. Could the conclusion still be false?   [question]
valid: No, never: VALID                                     [key]
q2: Would that be surprising?                               [question] @2
strong: Yes: STRONG                                         [key] @2
weak: No, it could easily be false: WEAK                    [out] @2
q3: Then ask: are the premises true?                        [fact] @3
q1 -> valid : no
q1 -> q2 : yes   @2
q2 -> strong : yes   @2
q2 -> weak : no   @2
valid -> q3   @3
strong -> q3   @3
```

Reading:
This slide gathers the lecture's separate pieces (the test, the three verdicts, the standards and the families) into one order of work you can use on any argument. Here is the whole lecture as one procedure. Start with the test: imagine the premises true; could the conclusion still be false? If not, the step is valid. If so, ask whether that would be surprising: if it would, the step is strong; if the conclusion could easily be false, it is weak. Only then turn to 1A's second question: are the premises true? A valid argument with true premises is sound; a strong argument with true premises is the best that most arguments about the world can be.

Two more questions sit beside the chart. Which standard does the argument aim at? A hedge ("probably", "most") tells you: likelihood. A certainty word tells you nothing on its own: run the test and ask which family the argument belongs to. And which family is it? Generalization, prediction, authority, analogy, cause, best explanation: each goes beyond its premises in its own way, and each leans on its own unstated premise, which is where to look hardest.

Note: Three clicks. Leave the chart up for the review and the Check yourself. If time allows, run one argument from the lecture through it aloud (Holmes's Afghanistan works well).

---

## What to take away

<!-- outcome: none -->

- **Imagine the premises true.** Could the conclusion still be false?
- Never: **valid**. Surprising: **strong**. Easily: **weak**. Valid, premises true: **sound**.
- "All" can guarantee; "most" leaves room for the rest.
- Six families **go beyond** their premises: inductive, however certain they sound.
- A hedge settles the standard; a certainty word does not.

Next, 4B: breaking an argument with one case.

Reading:
If you remember one thing, remember the test: imagine the premises true, and ask whether the conclusion could still be false. It needs no facts, only the argument in front of you, and it answers 1A's first question exactly. Most of the arguments you will meet in your life (about the future, about causes, about whom to believe) cannot pass it with a "no, never", and that is not a defect: likelihood is the right standard for them. The chicken reasoned well and died anyway; the defenders of lynching repeated a "known" fact that a careful count showed to be false. The difference between those two is the difference between a strong argument that failed and a weak claim that was never tested.

Coming next. Wells's last point, that one clear case defeats "always", is where lecture 4B begins. There you will learn to break an argument with a single case: a story in which every premise is true and the conclusion is false, like the open side of the line in the Pigeon's diagram, or a parallel argument. That case has a name, a **counterexample**. And 4B asks the question this lecture has left hanging: if the "all" in a general premise comes from cases we have seen, how can it ever be more than likely? That question goes back to the chicken, and to David Hume.

Note: One minute. The coming-next line stands in for a separate slide.

---

## Review: key terms

<!-- outcome: none -->

<!-- .slide: class="compact" -->

| Term | Meaning |
|---|---|
| **Valid** | The premises guarantee the conclusion: if they are true, it cannot be false. |
| **Invalid** | Aimed at a guarantee, and does not give one. |
| **Strong** | The premises make the conclusion likely: it could be false, but that would be surprising. |
| **Weak** | The premises give the conclusion little support. |
| **Sound** | Valid, with all its premises true. |
| **Deductive / inductive** | Aims at a guarantee (judged valid or invalid) / at likelihood (judged strong or weak). |
| **Venn diagram** | Overlapping circles for groups; shading means empty. Draw the premises: if the conclusion is in the picture, valid. |
| **Count picture** | One dot per past case. Not a test of validity: it gives the count ("17 of 20") that strength rests on. |
| **General premise** | A premise about a whole group ("all…", "most…", "no…"). Often the unstated one. |
| **The families** | Generalization, prediction, authority and testimony, analogy, cause, best explanation. |

Reading:
This is your glossary for the lecture, alongside the terms from earlier units (premise, conclusion, unstated premise, the principle of charity, objection). If you can explain each term and give an example of your own, you are ready for lecture 4B.

Note: Reference. "Counterexample" is named in the takeaways' reading but taught in 4B, so it is not in this glossary.

---

## Check yourself

<!-- outcome: 1, 2, 3, 4 check -->

<!-- .slide: class="compact" -->

Q: *Alice in Wonderland.* Imagine the premises true: could the conclusion be false? Give the verdict. **The Duchess:** "Everyone who plays croquet with the Queen is in danger of losing their head. You are playing croquet with the Queen. So you are in danger of losing your head."

Q: *Peter Pan.* Valid or invalid? Draw its Venn diagram to check. **Smee:** "All of Captain Hook's crew carry cutlasses. Starkey carries a cutlass. So Starkey is one of Hook's crew."

Q: *The Wizard of Oz.* Name the family, and say what the conclusion claims that the premises do not. **The Scarecrow:** "Everyone in the Emerald City says Oz is the greatest wizard in the world. So he is."

Q: *Alice in Wonderland.* Which standard does it aim at? Does "proves" settle that? Judge it by its standard. **The King of Hearts:** "The letter isn't in the Knave's handwriting. That proves he disguised it. He is certainly guilty."

Reading:
Answers. All four are written for the course. In *Alice in Wonderland* the Queen of Hearts orders heads cut off at the slightest offense, and at the end the Knave of Hearts is tried for stealing her tarts. In *Peter Pan*, Starkey is one of Hook's pirates. In *The Wizard of Oz*, the great Oz turns out to be an ordinary man from Omaha, hiding behind a screen.

(1) **No, never: valid.** If everyone who plays croquet with the Queen is in danger, and you are playing, you are in danger. Same form as the Pier 2 argument: the part of the croquet circle outside the danger circle is shaded, so your mark is forced into the overlap, and the conclusion is in the picture. The only way out is to doubt a premise.

(2) **Invalid,** though its conclusion happens to be true. Same form as the Pigeon's argument. Your diagram: the part of the Hook's-crew circle outside the cutlass circle is shaded; Starkey's mark goes in the cutlass circle, on the line of the crew circle, because the premises do not say which side he is on. The conclusion is not shown. The open side of the line is a cutlass-carrier who is not one of Hook's crew.

(3) **Authority and testimony.** It goes beyond what everyone says to what is so, and leans on the premise that the people of the Emerald City are reliable about this. They were not: none of them had seen behind the screen. Being widely repeated is not the same as being reliable, a point unit 7 develops.

(4) **Likelihood, whatever the King says.** "Proves" and "certainly" are certainty words, so they settle nothing. Apply the test: could the letter be in someone else's hand and the Knave be innocent? Easily: the obvious explanation is that someone else wrote it. It is an argument to the best explanation, so it is inductive, and read charitably as aiming at likelihood, it is **weak**: "he disguised it" is one explanation among many, and not the best.

Note: Five minutes at the end of class, or leave for the reading. One question per outcome, in order. Facts recorded in `course/worlds.yaml` (the Queen's croquet and her orders, Wonderland ch. 8; the trial and the letter, chs. 11–12; Starkey, Peter Pan; the Wizard as a humbug from Omaha, Oz ch. 15). Carroll's King really does argue that the letter's strange hand shows the Knave disguised it; the line here is our paraphrase, not a quotation.
