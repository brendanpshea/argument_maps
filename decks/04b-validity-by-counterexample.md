# 4B · Validity by Counterexample

<!-- outcome: none -->

Unit 4: Guarantee and Likelihood

Note: 75 minutes. Opening: the jury room and the roadmap 5 · Part 1, the counterexample and the Venn diagram as a test ("no" premises, three circles) 14 · Part 2, break it with a swap 10 · Part 3, break it with a story 9 · Part 4, repair: "all" or "most" 7 · Part 5, where does "all" come from? (Mill, the Nyāya five steps, Hume, Popper) 13 · Part 6, "every study shows…" 9 · Close 8. The deck doubles as the textbook chapter, so it is longer than you will show: slides marked "Reference" in their notes can be left for the reading. Students arrive from 4A with the test (imagine the premises true: could the conclusion be false?), the verdicts valid, strong, weak and sound, the two-circle Venn procedure for "all" and "x is an A", count pictures for "most", the six inductive families, and indicator words as a one-way guide. The shape names are 4A's: **Edith's shape** (All A are B; x is an A; so x is a B: valid) and **the Pigeon's shape** (All A are B; x is a B; so x is an A: invalid). This lecture picks up where 4A ended: Wells's point that one clear case defeats "always". Its key term is **counterexample**: a case in which every premise is true and the conclusion false. One shows that a step is not a guarantee; it never shows that the conclusion is false, and failing to find one never proves validity (the Venn diagram is the test that can). Three ways to find one: read it off a Venn diagram, swap the groups, tell a story. Then repair (writing in the general premise, "all" or "most", as charity), Hume, and current studies. Voices: the jurors of *12 Angry Men* (described, not quoted: the film is in copyright), Ida B. Wells (callback), Lewis Carroll, John Stuart Mill, the classical Indian Nyāya school as set out by Surendranath Dasgupta, David Hume, Karl Popper, Bertrand Russell (callback), and the authors of three medical studies (named in the references only). Names in the made-up everyday examples come from the lecture's sources: Harriet (Harriet Taylor Mill, Mill's wife and co-author), Helen (Helen Taylor, his stepdaughter), Katherine (Hume's sister), Surama (Surama Dasgupta, the philosopher, Surendranath's wife), Henry (Henry Fonda, who played Juror 8), Reginald (Reginald Rose, who wrote the play), James (James Mill, John Stuart's father) and Ferdinand (Ferdinand Barnett, Wells's husband): four women and four men, none of them 4A's. Practice items are set in the unit's world (*Alice*, *Looking-Glass*, *Oz*, *Peter Pan*), each in a new situation; facts are recorded in `course/worlds.yaml`.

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

You already have the tool for this. In lecture 4A, the journalist Ida B. Wells answered the claim that every lynching punished one crime by pointing to a single case that did not fit: one clear case defeats "always". This lecture is about that kind of case. Before reading on, write down what Juror 8 would have to find. By the end of Part 1 you will have the word for it.

Note: Two minutes of writing. Do not show or describe any scene in detail; the film is in copyright and is described, not quoted (pool u04-12-angry-men; the quotation there is not used). Plot facts (1957, Reginald Rose, a New York jury, a teenager accused of killing his father, unanimous verdict, mandatory death sentence, the first vote eleven to one, Juror 8's reasons) are Wikipedia-level, from the film's article as remembered: check before adding any detail. The film also appears in activity 1 (a different scene, the shouted threat), so this is a planned callback, registered in `course/topics.yaml`. Good answers: "a way it could all be true and he still didn't do it". That is the counterexample, named on the Part 1 slide. Nuance if asked: the legal standard is "beyond reasonable doubt", not "beyond any doubt"; a far-fetched story is not a reasonable doubt. Part 3 makes the same distinction ("how surprising is the story?").

---

## What you will be able to do

<!-- outcomes -->
<!-- outcome: none -->

1. **Test** an argument about groups with a Venn diagram ("all", "no", up to three groups), and read off the counterexample when the conclusion is not shown.
2. **Break** an invalid step with a counterexample: a swap that keeps its shape, or a story.
3. **Repair** an argument by writing in its general premise, and choose "all" or "most" charitably.
4. **Explain** why general claims about the world rest on cases and can only be likely, and say what a strong study does and does not show.

```flow dir=right
p1: 1. Diagrams
p2: 2. Swaps
p3: 3. Stories
p4: 4. Repair
p5: 5. Where "all" comes from
p6: 6. Every study shows…
p1 -> p2 -> p3 -> p4 -> p5 -> p6
```

Reading:
These four outcomes are what the lecture is for, and it comes in six parts. Part 1 names the case Juror 8 was looking for, the **counterexample**, and extends the Venn diagram from lecture 4A to "no" premises and to three groups, so that it can show you a counterexample when there is one. Parts 2 and 3 give two more ways to find one: swap the groups in an argument's shape, or tell a story. Part 4 shows how to repair an argument that a counterexample has broken, and what the repair costs. Part 5 asks where general premises ("all…") come from in the first place, and meets the Scottish philosopher David Hume's famous puzzle about the future. Part 6 applies all of it to the headline "every study shows…". As always, you see each idea first, then worked examples, and only then a question to try alone. The "Check yourself" slide at the end has one question for each outcome.

Note: Thirty seconds. Point at the roadmap; each part's first slide says "Part N" in its heading.

---

## Part 1 · The counterexample

<!-- outcome: 1 teach -->
<!-- outcome: 2 teach -->

> A **counterexample** to a step is a case in which **every premise is true** and **the conclusion is false**.

| One counterexample… | |
|---|---|
| **shows** | the step is not a guarantee: it is **invalid** |
| **does not show** | that the conclusion is false |
| **Finding none** | does not show the step is valid |

Reading:
This is Part 1. Here is the word for what Juror 8 was looking for. A **counterexample** to a step is a case, real or imagined, in which every premise is true and the conclusion is false. It is the answer "yes" to 4A's test: imagine the premises true; could the conclusion still be false? A counterexample is that "could", made definite.

One counterexample is enough to show that a step is not a guarantee. If there is even one possible case with true premises and a false conclusion, the premises do not force the conclusion. That is all "invalid" means. You saw this in 4A: the open side of the line in the Pigeon's diagram was a case in which both of the Pigeon's premises are true and Alice is not what the Pigeon feared. Wells's one case did the same to "every lynching punishes rape".

Two warnings, and they matter as much as the definition. First, a counterexample to a *step* does not show that the *conclusion* is false. Juror 8's doubt does not show that the boy is innocent; it shows that the evidence does not settle it. Second, failing to find a counterexample does not show that the step is valid. Maybe you did not look hard enough. For arguments about groups, there is a test that can show validity: the Venn diagram from 4A, which shows whether the premises force the conclusion. The next slides add two things it can draw.

Note: Board: "COUNTEREXAMPLE: EVERY PREMISE TRUE, CONCLUSION FALSE." Leave it up all lecture. The callback to the Pigeon names the 4A topic only in the Reading. Stress the two warnings: students readily take "I found a counterexample" to mean "the conclusion is false", and "I couldn't think of one" to mean "valid". A counterexample to a general *claim* (Wells's case against "every lynching punishes rape") and a counterexample to a *step* are the same idea: a claim "all A are B" has the case "an A that is not a B" as its counterexample. Part 5 returns to this with Popper's swans.

---

## Worked example: a "no" premise

<!-- outcome: 1 teach -->
<!-- outcome: 1 model -->

```venn
A: clearance items | clearance item
B: returnable items | returnable item
x: the lamp
premises: No A are B @1 | x is an A @2
so: x is not a B @3
```

<p class="fragment" data-fragment-index="1"><strong>"No…":</strong> shade the overlap. Nothing is in both groups.</p>
<p class="fragment" data-fragment-index="2"><strong>"…is a…":</strong> the mark goes inside that group, where it isn't shaded.</p>
<p class="fragment" data-fragment-index="3"><strong>Look.</strong> The conclusion is in the picture: <strong>valid</strong>.</p>

Reading:
Helen works the customer-service desk at a home-goods store, and a customer wants to return a lamp. Helen's argument: "No clearance item can be returned. This lamp was a clearance item. So it can't be returned." Run the three steps from 4A.

**Step 1: draw a circle for each group, overlapping.** Clearance items, and items that can be returned.

**Step 2: draw each premise.** The first premise is a new kind: a "no" premise. "No clearance items are returnable items" says that nothing is in *both* groups. Where in the picture would a clearance item that can be returned go? In the overlap. So the overlap is **shaded**: empty (click 1). Compare 4A's "all" premise, which shaded the part of the first circle *outside* the second. "No" shades the part they *share*. The second premise puts the lamp's mark inside the clearance circle, in a part that is not shaded. There is only one such part: the clearance circle alone, outside the returnable circle (click 2).

**Step 3: look.** The conclusion is "the lamp is not a returnable item". Is it in the picture? Yes: the mark is wholly outside the returnable circle (click 3). Helen's premises force her conclusion, so the step is **valid**. If you want to argue with Helen, you have to argue with a premise: perhaps the store's rule has an exception. The next slide changes one premise, and the mark ends up on a line.

Note: Three clicks: the "no" premise and its shading, the mark, the conclusion with its computed verdict. Written for the course. The only new idea is "no: shade the overlap"; say it aloud and contrast it with 4A's "all". Ask "where would a returnable clearance item go?" before the first click.

---

## Worked example: the conclusion not shown

<!-- outcome: 1 model -->

```venn
A: clearance items | clearance item
B: returnable items | returnable item
x: the jacket
premises: No A are B @1 | x is not an A @2
so: x is a B @3
```

The premises leave the jacket on the line. The far side, a jacket that is **neither**, is the counterexample.

Reading:
A second customer has a jacket. Henry, who works beside Helen, reasons: "No clearance item can be returned. This jacket wasn't a clearance item. So it can be returned." It sounds like the mirror image of Helen's argument. Run the steps.

**Step 1:** the same two circles. **Step 2:** "no clearance items are returnable items" shades the overlap, as before (click 1). "The jacket is not a clearance item" puts its mark *outside* the clearance circle. But that leaves two places it could be: inside the returnable circle, or outside both circles. The premises do not say which. So the mark goes **on the line** of the returnable circle, outside the clearance circle (click 2). As in 4A, a mark on the line means the premises leave this open.

**Step 3: look** (click 3). The conclusion is "the jacket is a returnable item". For that, the mark would have to be wholly inside the returnable circle. It is on the line, so the conclusion is not shown: the step is **invalid**.

Now read the diagram for the counterexample. Look at the far side of the line: outside both circles. A jacket there is not a clearance item and cannot be returned. Can you picture one? Easily: a jacket sold "final sale" because it was hemmed to fit, or one returned after the store's time limit. In that case both of Henry's premises are true and his conclusion is false. That is the counterexample, and the diagram pointed straight at it. Whenever the conclusion is not shown, the open place the premises leave is where to look for one. The next slide adds a third circle.

Note: Three clicks. Written for the course. Same circles as the previous slide on purpose: only the second premise changes, and the mark moves to a line. Ask "which side of the line is the jacket on?" and let students say "we don't know". The counterexample is the open region outside both circles; a Venn diagram has no mark for "something is there", so we describe the case in words. Students sometimes think the invalid argument's conclusion must be false: say that this jacket may well be returnable; the point is only that the premises don't settle it.

---

## Worked example: three circles, a chain

<!-- outcome: 1 model -->

```venn
A: apprentices | apprentice
B: union members | union member
C: insured workers | insured worker
premises: All A are B @1 | All B are C @2
so: All A are C @3
```

<p class="fragment" data-fragment-index="1">"All A are B": shade <strong>every</strong> part of A outside B.</p>
<p class="fragment" data-fragment-index="2">"All B are C": shade every part of B outside C.</p>
<p class="fragment" data-fragment-index="3">Is all of A outside C shaded? Yes: <strong>valid</strong>.</p>

Reading:
Some arguments link three groups in a chain. Surama manages a building site, and a new apprentice asks whether she is covered if she is hurt. Surama: "Every apprentice on this site is a union member. Every union member is covered by the accident insurance. So every apprentice is covered."

**Step 1:** three circles, overlapping so that every combination has a place: apprentices, union members, insured workers. Three circles make seven areas, which is why you draw them carefully, in the triangle shown.

**Step 2:** "All apprentices are union members" says that no apprentice is outside the union circle. With three circles, the apprentice circle has *two* parts outside the union circle: one inside the insured circle and one outside it. Shade both (click 1). That is the one new habit: shade *every* part the premise says is empty. "All union members are insured workers" shades every part of the union circle outside the insured circle, again two parts (click 2).

**Step 3: look.** The conclusion is "all apprentices are insured workers". For that to be in the picture, every part of the apprentice circle outside the insured circle must be shaded. There are two such parts, and both are shaded, one by each premise (click 3). So the conclusion is in the picture, and the step is **valid**. Notice that neither premise alone was enough: each shaded half of what the conclusion needs. Chains like this one, all A are B and all B are C, are always valid, whatever the groups are. The next slide uses three circles with a "no".

Note: Three clicks. Written for the course. Go slowly: the three-circle picture is new, and the new habit is "shade every part the premise empties" (two areas for each premise here). Point at the lone unshaded part of the apprentice circle: apprentices who are union members and insured. Nothing says anyone is there; blank never means "something is here". This is the unit's only all-all chain; the Try-it asks for one drawn on paper.

---

## Valid, and false: Carroll's children

<!-- outcome: 1 model -->

> No children are patient; No impatient person can sit still. … i.e. No children can sit still.

<p class="credit">Lewis Carroll [@carroll-1886, ch. 2–3]</p>

```venn
A: children | child
B: impatient people | impatient person
C: people who sit still | person who sits still
premises: All A are B @1 | No B are C @2
so: No A are C @3
```

Reading:
Lewis Carroll, the author of the *Alice* books, taught mathematics at Oxford and wrote logic games for children, full of practice arguments with silly premises. You met his senna argument in 4A. Here is another from the same book, *The Game of Logic* (1886). Before drawing it, put the first premise in a form the diagram can draw. "No children are patient" says that every child is impatient: all children are impatient people.

**Step 2:** "All children are impatient people" shades both parts of the children circle outside the impatient circle (click 1). "No impatient person can sit still" is a "no" premise, so it shades the overlap of the impatient circle and the sit-still circle, and with three circles that overlap has two parts (click 2). **Step 3: look.** The conclusion, "no children can sit still", needs the overlap of the children circle and the sit-still circle to be empty. It has two parts: one was shaded by the first premise, the other by the second (click 3). The conclusion is in the picture. The step is **valid**.

Is the conclusion true? Of course not: you have seen a child sit still, at least for a minute. So at least one premise must be false (probably both). A child sitting quietly is a counterexample to a *premise*, "no children are patient", not to the step. That is the lesson Carroll built his puzzles to teach: a valid argument can have false premises and a false conclusion. Valid means only that true premises would force the conclusion. Now draw two yourself.

Note: Quotation checked against Project Gutenberg ebook 4763: premises ch. 2 sect. 7 no. 15, Carroll's answer "i.e. No children can sit still." ch. 3 sect. 7 (pool u04-carroll-children-sit-still, checked: page). The restatement "all children are impatient" is ours, as in the pool's standard form; say aloud that it says the same as Carroll's first premise. Carroll's post: Wikipedia-level, as in 4A. Carroll's *Symbolic Logic* also has a puzzle with babies who cannot march (pool u04-carroll-babies-march), but it uses "some", which this unit does not draw: mention it only in words, if at all.

---

## Try it: draw the premises, then look

<!-- outcome: 1 practice -->

<!-- .slide: class="compact" -->

```venn
A: pirates | pirate
B: creatures that fly | creature that flies
x: the crocodile
premises: No A are B | x is not an A
so: x is a B
verdict: off
```

Q: *Peter Pan.* **John:** "No pirate can fly. The crocodile is not a pirate. So the crocodile can fly." Read the diagram. Is the conclusion shown? If not, describe the counterexample.

Q: *Wonderland.* **Five:** "Every gardener here is a card from the royal pack. Every card in the royal pack is afraid of Her Majesty. So every gardener here is afraid of Her Majesty." Draw three circles on paper. Valid or invalid?

Reading:
In J. M. Barrie's *Peter Pan*, John is one of the three Darling children whom Peter teaches to fly; Captain Hook's pirates cannot fly, and a crocodile hunts Hook around the island. In Lewis Carroll's *Alice in Wonderland*, the Queen of Hearts's gardeners are playing cards, and Five is one of them; they are terrified of her, because she orders heads cut off for the smallest mistake. Decide on both before reading on.

(1) **Not shown: invalid.** It has Henry's shape from the jacket slide. The "no" premise shades the overlap of the pirate circle and the flying circle. "The crocodile is not a pirate" puts its mark outside the pirate circle, and since the premises do not say whether it can fly, the mark sits on the line of the flying circle. The conclusion would need the mark wholly inside the flying circle. The counterexample is on the far side of that line: a creature that is not a pirate and cannot fly. The crocodile itself is one.

(2) **Valid.** Your drawing: three circles, gardeners, cards in the royal pack, creatures afraid of the Queen ("Her Majesty"). The first premise shades both parts of the gardener circle outside the card circle; the second shades both parts of the card circle outside the afraid circle. Every part of the gardener circle outside the afraid circle is now shaded, so the conclusion is in the picture. It is Surama's chain.

That ends Part 1. Part 2 finds counterexamples without drawing anything.

Note: Five minutes. Both written for the course; facts recorded in `course/worlds.yaml` (pirates cannot fly, the crocodile, Peter Pan; the card gardeners and their fear of the Queen, Wonderland ch. 8). The diagram's verdict tag is off on purpose. Item 2 is drawn on paper: check that each premise shades two areas, not one.

---

## Part 2 · Break it with a swap

<!-- outcome: 2 teach -->

| | Premises | Conclusion |
|---|---|---|
| **The shape** | All A are B. x is a B. | So x is an A. |
| **The pitch** | Every company that made it big had a charismatic founder. Ours has one. | So we'll make it big. |
| **The swap** | Every whale is a mammal. This cow is a mammal. | So this cow is a whale. |

Same shape. True premises, plainly false conclusion. So the shape is **no guarantee**.

Reading:
This is Part 2. Not every argument comes with a diagram, but many come with a *shape*, and there is a fast way to break a bad one. Here is a pitch of a kind investors hear every day: every company that has made it big had a founder with vision and charisma; our founder has both; so our company is going to make it big.

Write its shape with letters. "Companies that made it big" are A, "companies with a charismatic founder" are B, and our company is x: all A are B; x is a B; so x is an A. It is the Pigeon's shape from 4A. Now keep the shape and **swap** in new groups, chosen so that the premises are plainly true and the conclusion plainly false. A: whales. B: mammals. x: this cow. Every whale is a mammal; this cow is a mammal; so this cow is a whale. (Choose premises with no exceptions. "Every dog has four legs" would not do: a three-legged dog is a counterexample to it.)

Nobody believes that conclusion, and nobody doubts those premises. So this shape can carry true premises to a false conclusion. The swap is a counterexample to the *shape*, and since the pitch has the same shape, its premises cannot guarantee its conclusion either. In ordinary talk the move sounds like this: "that's like saying a cow is a whale because they're both mammals". It is one of the oldest moves in argument, and one of the most useful, because it needs no diagram and no special words, only a parallel case anyone can see is wrong.

Note: The pitch is adapted from pool u04-cw-charismatic-founder (course-written); nobody is quoted. Note the slide is the teach slide: the step-by-step model comes two slides later. If students object that the pitch was not meant as a guarantee: fair, and Part 3 handles arguments meant as likely. Read as likely, it is weak (many start-ups with charismatic founders fail).

---

## Alice at the tea party

<!-- outcome: 2 model -->

<img class="sticker" src="deck-images/u04/tea-table.png" alt="A long table laid for tea under a tree, with teacups, teapots and a top hat on one chair">

> 'I do,' Alice hastily replied; 'at least—at least I mean what I say—that's the same thing, you know.' 'Not the same thing a bit!' said the Hatter. 'You might just as well say that "I see what I eat" is the same thing as "I eat what I see"!'

<p class="credit">[@carroll-1865, ch. 7]</p>

| Alice's step | The Hatter's swap |
|---|---|
| I mean what I say. So I say what I mean. | I see what I eat. So I eat what I see. |

Reading:
At the Mad Hatter's tea party in *Alice in Wonderland*, the March Hare tells Alice that she should say what she means. Alice answers that she does: at least, she means what she says, and "that's the same thing". The Hatter pounces.

Put Alice's step with letters. "I mean what I say" says that everything I say is something I mean: all A (things I say) are B (things I mean). "I say what I mean" says that everything I mean is something I say: all B are A. Alice has turned the premise around. Does that ever go wrong? The Hatter answers with a swap. Keep the shape, change the groups: "I see what I eat" (everything I eat is something I see) is true of anyone with their eyes open. "I eat what I see" (everything I see is something I eat) is false of everyone, unless they eat chairs and clouds. Same shape, true premise, false conclusion. So turning an "all" around is no guarantee.

The March Hare and the Dormouse join in with two more swaps of their own. The Dormouse's is the best: "I breathe when I sleep" is true, and "I sleep when I breathe" is not. Carroll, who taught mathematics and wrote books on logic, wrote a lesson into a tea party: an "all" statement does not run backwards. The next slide does a swap step by step.

Note: Quotation checked against Project Gutenberg ebook 11, ch. 7 "A Mad Tea-Party" (pool u04-alice-say-what-you-mean, checked: page; curly quotes straightened, inner quotes double inside single as in the pool). The Dormouse's pair is quoted from the next lines of the same page as recorded in the pool entry's checked_against note. The tea party is in the public domain as a book, and the picture is after Tenniel; nothing from any film. The table's two lines are our restatements of what Alice and the Hatter say.

---

## Worked example: a swap, step by step

<!-- outcome: 2 model -->

```passage
**Katherine:** [p1: Everything with peanuts in it is banned from the bake sale]. [p2: James's oat bars have no peanuts in them]. {So} [c: they're allowed].
```

<p class="fragment" data-fragment-index="2"><strong>1. The shape:</strong> All A are B. x is not an A. So x is not a B.</p>
<p class="fragment" data-fragment-index="3"><strong>2. Swap in plain groups:</strong> All cats are animals. This dog is not a cat.</p>
<p class="fragment" data-fragment-index="4"><strong>3. Conclusion false?</strong> "So this dog is not an animal." Plainly false: <strong>invalid</strong>.</p>

Reading:
Katherine is running the bake sale at her daughter's school, where children with peanut allergies make peanuts off-limits. James arrives with a tray of oat bars. Read Katherine's argument plainly, then mark it: two premises and a conclusion after "so".

**Step 1: write the shape with letters.** A is "things with peanuts", B is "things banned from the sale", and x is James's oat bars. "Everything with peanuts is banned" is all A are B. "The oat bars have no peanuts" is x is not an A. "So they're allowed" is x is not a B. (Being allowed is not being banned.)

**Step 2: swap in groups you know well,** so that both premises are plainly true. A: cats. B: animals. x: this dog. All cats are animals: true. This dog is not a cat: true.

**Step 3: is the conclusion plainly false?** "So this dog is not an animal." Yes. The shape carried true premises to a false conclusion, so the shape is no guarantee, and Katherine's step is **invalid**. Say it the ordinary way: "that's like saying a dog isn't an animal because it isn't a cat."

Now go back to the bake sale and tell the story the swap points to. The oat bars could be banned for some other reason: a nut other than peanuts, or no ingredient label. A swap shows *that* a step can fail; it does not show *how* this one does, and it does not show that the oat bars are banned. They may be fine. The next slide sets out what a swap can and cannot do.

Note: Four clicks: the marks, then the three steps. Written for the course. This is the step-by-step model for the part: say the three steps aloud and have students copy them. The shape is the one the outline lists as "All A are B; no C are A; so no C are B" in its one-individual form. If a student says "but you could draw a Venn diagram": yes, and it would put the oat bars on a line, the jacket's shape turned around.

---

## What a swap can and cannot show

<!-- outcome: 2 teach -->

| If… | then… |
|---|---|
| **you find a swap** (same shape, true premises, false conclusion) | the original step is **invalid**. |
| **you can't find one** | nothing is shown yet. **Draw the Venn diagram**: it can show valid. |
| **either way** | the swap says nothing about whether the conclusion is true. |

A swap shows invalid, never valid.

Reading:
A swap is powerful, but it has limits, and you should state them as clearly as its strength.

**A swap can show that a step is invalid.** If the same shape, with other groups, carries plainly true premises to a plainly false conclusion, the shape does not guarantee its conclusion, and neither does any argument with that shape.

**A swap cannot show that a step is valid.** If you try ten swaps and every one has a true conclusion, perhaps the shape is valid, or perhaps you have not found the right swap yet. Try swapping Edith's shape from 4A (all A are B; x is an A; so x is a B) as long as you like: you will never get true premises and a false conclusion, but your failure is not a proof. To show that a step about groups is valid, draw its Venn diagram and see that the conclusion is in the picture.

**A swap says nothing about the conclusion.** It shows that the premises fail to guarantee it, not that it is false. James's oat bars may well be allowed. And a swap only works on an argument with a shape you can write with letters. Many arguments have none, and Part 3 deals with them. First, try a few swaps yourself.

Note: The board summary: "SWAP → INVALID. NO SWAP → DRAW IT." A common confusion: students think a swap with a true conclusion "proves" the original. Point out that "all cats are animals; Tom is a cat; so Tom is an animal" has a true conclusion and so does its invalid cousin with the right groups.

---

## Try it: break it with a swap

<!-- outcome: 2 practice -->

<!-- .slide: class="compact" -->

Do: Write the shape with letters. Swap in groups that make the premises plainly true and the conclusion plainly false. If no swap works, say what that shows.

Q: *Oz.* **The Scarecrow:** "Everyone who breathes the scent of these poppies falls asleep. The Lion has fallen asleep. So he has breathed their scent."

Q: *Looking-Glass.* **Humpty Dumpty:** "Every birthday present comes with a card. This cravat was not a birthday present. So it came without a card."

Q: *Peter Pan.* **Wendy:** "Every grown-up has forgotten how to fly. Mother is a grown-up. So Mother has forgotten how to fly."

Reading:
In L. Frank Baum's *The Wonderful Wizard of Oz*, Dorothy and her friends cross a field of red poppies whose scent sends people to sleep; the Scarecrow, stuffed with straw, does not breathe and stays awake. In *Through the Looking-Glass*, Humpty Dumpty boasts of his cravat, a present from the White King and Queen that was not for his birthday. In *Peter Pan*, children can fly to Neverland, and Wendy is the oldest of the Darling children. Decide on all three before reading on.

(1) **Invalid.** The shape: all A are B; x is a B; so x is an A, the Pigeon's shape. A swap: all dogs are animals; my cat is an animal; so my cat is a dog. Notice that the Scarecrow's conclusion may well be true (the Lion was in the poppy field). The swap shows only that his premises do not guarantee it: the Lion could have fallen asleep because he was tired.

(2) **Invalid.** The shape: all A are B; x is not an A; so x is not a B, Katherine's shape. A swap: all cats are animals; my goldfish is not a cat; so my goldfish is not an animal.

(3) **No swap works.** The shape: all A are B; x is an A; so x is a B, Edith's shape from 4A. Every swap with true premises has a true conclusion. That alone proves nothing, but the Venn diagram does: shade the grown-ups outside the forgetters, and Mother's mark is forced into the overlap. **Valid.** (Whether the first premise is true is another question.)

That ends Part 2. Part 3 is for arguments with no shape to swap.

Note: Five minutes. All three written for the course; facts recorded in `course/worlds.yaml` (the poppy field, Oz ch. 8; Humpty Dumpty's cravat as an un-birthday present, Looking-Glass ch. 6; grown-ups forget how to fly, Peter Pan ch. 17). Item 3 is there to make students say "a failed swap shows nothing; draw it".

---

## Part 3 · Break it with a story

<!-- outcome: 2 teach -->

| The argument | A story |
|---|---|
| "Harriet's car is gone from the lot. So she must have left work." | Her brother borrowed the car at lunch. Harriet is still at her desk. |

**Possible?** Then the step is not valid. **Surprising?** Then it may still be strong.

Reading:
This is Part 3. Most arguments do not come with a shape you can write as "all A are B". "Harriet's car is gone from the lot, so she must have left work" is about a car and a person, not about groups. You cannot draw it as circles or swap its letters. But you can still look for a counterexample, the way 4A's test first suggested: **tell a story** in which every premise is true and the conclusion is false.

Here is one. Her brother borrowed the car at lunch, and Harriet is still at her desk. The premise is true in that story (the car is gone), and the conclusion is false (she has not left). A story needs only three things: every premise true, the conclusion false, and nothing impossible. If you can tell one, the step is not a guarantee, whatever words it uses. Notice the "must": as you learned in 4A, certainty words are not reliable guides. The story shows that this "must" claims too much.

But a story does not end the matter. The next question is the one from 4A: **would that story be surprising?** If Harriet always drives herself and nobody else uses her car, the borrowed-car story is a surprise, and the argument, read as aiming at likelihood, is strong. If her brother borrows the car every Tuesday, it is weak. The next slides do this step by step, and then put the story on a map.

Note: Written for the course. The point of the slide: stories work on arguments that fit no form, and the verdict depends on how surprising the story is. 4A's Part 1 introduced "look for a story" informally; this is the same idea with its name.

---

## Worked example: a story, step by step

<!-- outcome: 2 model -->

<img class="sticker" src="deck-images/u04/wrong-mailbox.png" alt="Two metal mailboxes side by side on a wooden wall, an envelope sticking out of one">

```passage
**Ferdinand:** [p: I mailed the rent check across town on Monday, and today is Thursday]. {So} [c: the landlord must have it by now].
```

<p class="fragment" data-fragment-index="2"><strong>1. Grant the premises.</strong> Mailed Monday; it's Thursday.</p>
<p class="fragment" data-fragment-index="3"><strong>2. Tell a story.</strong> The carrier puts it through the door of number 14, not 41.</p>
<p class="fragment" data-fragment-index="4"><strong>3. Possible? Surprising?</strong> Possible: <strong>not valid</strong>. Fairly surprising: <strong>fairly strong</strong>.</p>

Reading:
Ferdinand's landlord has phoned to ask where the rent is. Read Ferdinand's answer plainly, then mark it: one premise (two facts that work as one: the day he mailed it, and today), "so", and a conclusion with a "must".

**Step 1: grant the premises.** Suppose he really did mail the check across town on Monday, and it really is Thursday.

**Step 2: tell a story** in which both are true and the conclusion is false. Here is one: the letter carrier misreads the address and puts the envelope through the door of number 14 instead of 41, where it sits under a pile of flyers. Check it: mailed Monday, true; today is Thursday, true; the landlord has the check, false.

**Step 3: ask two questions about the story.** Is it possible? Yes: nothing in it contradicts either premise. So the step is **not valid**, and Ferdinand's "must" claims more than his premises give. Is the story surprising? Fairly: most cross-town letters arrive within three days, though not all. So, read as aiming at likelihood (which, for a prediction about the mail, it should be), the argument is **fairly strong**.

You could tell other stories: the post office is closed for a holiday, the check fell behind a sorting machine. You need only one to show that the step is not a guarantee. The next slide puts the story on a map.

Note: Four clicks: the marks, then the three steps. Written for the course. This is the step-by-step model for the part. Students will want to say "but it probably arrived": exactly, and that is step 3's second question. The premise box joins two facts because they work as one (cover test: neither alone says anything about Thursday).

---

## Building a map: where the story lands

<!-- outcome: 2 model -->

```argmap
C*: The landlord must have the rent check by now                  @1
P: Ferdinand mailed it across town on Monday, and today is Thursday   @1
U (unstated): Every letter mailed across town arrives within three days   @2
O: It could go through the wrong door, to number 14 instead of 41     @3
P + U -> C   @2
O -x U       @3
```

<p class="fragment" data-fragment-index="3">The story is an objection to the step. It lands on the dashed box.</p>

Reading:
Here is Ferdinand's argument mapped, using the habit from lecture 3A for any objection to the step: ask what would have to be true for the conclusion to follow, and write it in.

The stated premise and the conclusion go in first, in his words. What would make the conclusion follow? His "must" claims a guarantee, so the missing premise has to be strong enough to give one: every letter mailed across town arrives within three days (click 2). It goes in a dashed box, because Ferdinand assumed it without saying it, and it shares the arrow with his stated premise.

Now the story (click 3). It does not deny either fact in the solid box: Ferdinand did mail the check, and it is Thursday. It says that a letter *could* go astray, and that is a case in which the dashed box is false. So the story is an objection to the step, and on a map it lands where every objection to the step lands: on the dashed box, the step written out as a claim. A counterexample told as a story and an objection to the step are the same thing seen from two sides.

Notice what happens to the box: it is marked challenged. "Every letter arrives within three days" is a bold claim, and one misdelivered letter makes it false. Part 4 asks what Ferdinand should do about that. First, one more thing a story can and cannot do.

Note: Three clicks: the argument, the dashed box and arrow, the story as objection with the caption. Written for the course. The dashed box is written as "every…" because Ferdinand's "must" claims a guarantee; Part 4 shows the charitable alternative. Point out that P is untouched: this is 3A's objection to the step, not to a premise.

---

## Inductive arguments: there is always a story

<!-- outcome: 2 teach -->

| The argument | A story | Surprising? | The step |
|---|---|---|---|
| The farmer has fed me every morning, so he'll feed me tomorrow. | This morning he brings an ax. | **Very**, on the chicken's evidence | **strong** |
| Ferdinand's check | It goes to number 14. | **Fairly** | **fairly strong** |
| The start-up pitch, read as "likely" | The company folds, like most start-ups. | **Not at all** | **weak** |

For an inductive argument, ask not "is there a story?" but "**how surprising is it?**"

Reading:
In lecture 4A you met six families of argument that are almost always inductive: generalization, prediction, authority and testimony, analogy, cause, and best explanation. Each one's conclusion goes beyond its premises. That has a consequence for this lecture: **for an inductive argument, there is always a story.** If the conclusion says more than the premises, a story in which the extra part is false contradicts nothing.

So for these arguments, finding a story settles very little. It shows that the step is not valid, which you knew already from the family. It does *not* refute the argument. Russell's chicken is the clearest case: a morning when the farmer brings an ax is a perfectly possible story, and it is what happened, but on the evidence the chicken had, it would have been a great surprise, so the chicken's argument was strong. Do not let a story make you think a strong inductive argument has been beaten.

For inductive arguments the question changes from "is there a story?" to "**how surprising is it?**" A surprising story leaves the step strong; a story that would surprise nobody shows it is weak. Read charitably as a prediction, the start-up pitch is weak: plenty of companies with charismatic founders fold, so the story is no surprise at all. Now tell some stories yourself.

Note: The chicken is a callback from 4A (registered with `also: ['04b']`). The point to drive home: a story "refutes" a claimed guarantee, not a strong inductive argument. "Very surprising, on the chicken's evidence": the ax is our addition, as in 4A. If students ask how surprising is surprising enough: units 6–10 give each family its own questions; here a rough judgment is enough.

---

## Try it: tell a story

<!-- outcome: 2 practice -->

<!-- .slide: class="compact" -->

Do: Tell a story in which the premises are true and the conclusion false. Is it possible? Would it be surprising? So: valid, strong or weak?

Q: *Wonderland.* **The White Rabbit:** "I'm late, and the Duchess can't bear to be kept waiting. So she'll be savage with me."

Q: *Oz.* **Dorothy:** "The Wizard promised to send me home once I'd done what he asked, and I've done it. So I'll be home in Kansas soon."

Reading:
In *Alice in Wonderland*, the White Rabbit hurries past Alice, worried that the Duchess will be savage if he has kept her waiting. In *The Wizard of Oz*, the Wizard promises to send Dorothy home to Kansas if she kills the Wicked Witch of the West, and she does. Decide on both before reading on.

(1) **Not valid; fairly strong.** A story: the Duchess is late herself, busy with her baby, and never notices. Possible, so the step is not a guarantee. Surprising? Somewhat: the Rabbit knows the Duchess. Read as a prediction, the step is fairly strong. (It is the prediction family: from her past temper to her next one.)

(2) **Not valid; weak.** A story: the Wizard has no magic at all, or his way home fails. Possible, and in fact it is roughly what happens: the Wizard turns out to be an ordinary man, and his balloon floats away before Dorothy can climb in. Is the story surprising? Not very. The argument leans on an unstated premise, that the Wizard can and will keep his promise, and nothing in the premises supports it. It is the authority family. Weak.

That ends Part 3. Part 4 repairs a broken argument.

Note: Four minutes. Both written for the course; facts recorded in `course/worlds.yaml` (the Rabbit and the Duchess, Wonderland ch. 2; the Wizard's promise and the balloon, Oz chs. 11 and 17). Any reasonable story earns credit; the point is to judge how surprising it is.

---

## Part 4 · Repair: write in the general premise

<!-- outcome: 3 teach -->

<!-- .slide: class="compact" -->

<img class="sticker" src="deck-images/u04/repair-tools.png" alt="A screwdriver and a wrench crossed over a stitched patch on a canvas bag">

<div class="standard-pair">

```standard
Mailed on Monday; today is Thursday.
So, the landlord has the check.
```

```standard
Mailed on Monday; today is Thursday.
(unstated) Every letter mailed across town arrives within three days.
So, the landlord has the check.
```

</div>

Now **valid**. The price: is the new premise true?

Reading:
This is Part 4. When a story or a swap breaks a step, the arguer has a way to fix it: write in the missing **general premise**, the claim about a whole group that would make the conclusion follow. You learned to find these in lecture 2B; here is what they do to validity.

On the left is Ferdinand's argument as he said it. A story breaks it, so it is not valid. On the right is the same argument with the general premise written in: every letter mailed across town arrives within three days. Now try to tell a story. If every such letter arrives within three days, and his was mailed on Monday, then by Thursday the landlord has it. The story about number 14 is no longer a story with all the premises true: it makes the new premise false. The argument on the right is **valid**: it has Edith's shape.

So writing in the right "all" premise always makes an argument valid. But it never makes the conclusion any safer, because it has a price: **is the new premise true?** "Every letter arrives within three days" is false (letters do go astray), so the repaired argument is valid but not sound. The doubt has not gone away. It has moved, from the step into a premise, where it is easier to see. That is the trade a repair always makes, and the next slide shows the other way to make it.

Note: Written for the course. This is 4A's "all or most in the dashed box" slide made into a repair: 4A used the electrician; this lecture keeps to Ferdinand so the before-and-after can be compared with the map in Part 3. "Every letter mailed across town arrives within three days" is our wording. Say aloud: a valid argument with a false premise is not sound (4A).

---

## Building maps: before and after the repair

<!-- outcome: 3 model -->

<!-- .slide: class="compact" -->

<div class="map-pair">
<div>

```argmap
C*: The landlord has the rent check by now
P: Mailed across town on Monday; today is Thursday
U (unstated): Every letter mailed across town arrives within three days
O: It could go through the wrong door
P + U -> C [deductive, valid]
O -x U
```

</div>
<div>

```argmap
C*: The landlord probably has the rent check by now
P: Mailed across town on Monday; today is Thursday
U (unstated): Most letters mailed across town arrive within three days
P + U -> C [inductive, strong]
```

</div>
</div>

Right: "most" claims less, so the story no longer contradicts it. The box is no longer challenged.

Reading:
Here are two repairs of Ferdinand's argument. On the left is the "all" repair: valid, with the story from Part 3 landing on its dashed box, which is marked challenged. One misdelivered letter makes "every letter arrives within three days" false.

On the right, the general premise is written with "most": most letters mailed across town arrive within three days. That is very probably true. The conclusion has to change to match: the landlord *probably* has the check. The step is now inductive and **strong**: it has Willem's shape from 4A, most A are B, x is an A, so x is probably a B. And look at what changed on the map. The story about number 14 is no longer an objection to anything. "Most" allows for a few letters that go astray, so a misdelivered letter does not make the premise false. The challenged mark is gone.

Which repair is better? The one Ferdinand would accept that makes his argument best *overall*, which is the principle of charity from lecture 2B. He has no grounds for claiming that *every* letter arrives in three days, and he would not defend that if asked. He has excellent grounds for "most". So the charitable reading is the one on the right: a strong argument from a true premise, with his "must" softened to "probably". When he phones the landlord, that is what he should say, and he might offer to cancel the check and write a new one if it hasn't arrived by Monday.

Note: Two maps side by side; no arrows between them. Written for the course. The slide says what changed: the "most" box carries no objection, so it is not challenged. Point at the badges: left solid with "∴ deductive", right dashed with "≈ inductive". A repair is a new argument, as in 3B; it is not drawn as a reply.

---

## Worked example: "all" or "most"?

<!-- outcome: 3 model -->

| Argument | Its general premise, with "all" | True? | Charity says |
|---|---|---|---|
| **Reginald:** "Katherine's library book is four days late. So she owes a late fee." | Every book returned late owes a late fee. | **Yes:** it's the library's rule | **"all"**: valid and sound |
| **Surama:** "Our flight is with Northline. So it'll leave on time." | Every Northline flight leaves on time. | **No:** no airline manages that | **"most"**: strong |

Reading:
Two more arguments with a gap, and the same choice. Reginald's: Katherine's library book is four days late, so she owes a late fee. What would make it follow? Every book returned late owes a late fee. Is that true? Here, yes: it is the library's rule, made true by the library deciding it, and Reginald means exactly that. So charity says write "all". The argument is valid, and with a true premise it is sound.

Surama's: our flight is with Northline, so it will leave on time. What would make it follow? Every Northline flight leaves on time. Is that true? No airline in the world can claim that; one late flight makes it false. Surama does not mean it either. She means that Northline is reliable, and she would agree at once if you said "most of its flights leave on time". So charity says write "most", soften her conclusion to "probably", and judge the step strong (if Northline really is that reliable).

The rule of thumb: **"all" when the speaker means a rule or a definition and the premise can bear it; "most" for habits, records and tendencies,** which is to say for nearly every claim about how the world goes. That difference is the subject of Part 5. First, try the choice yourself.

Note: Both written for the course; Northline is a made-up airline. The library rule is a stipulation, and so can be an honest "all"; Part 5 picks this up ("where does 'all' come from?"). If a student says the library might waive the fee: then the rule has an exception and the premise needs it ("every late book owes a fee unless waived"), which is a nice instance of a counterexample to a premise.

---

## Try it: "all" or "most"?

<!-- outcome: 3 practice -->

Do: Write the missing general premise twice, once with "all" and once with "most". Which would the speaker accept? Which makes the better argument overall?

Q: *Peter Pan.* **John:** "That ship is flying the skull and crossbones. So it's a pirate ship."

Q: *Wonderland.* **Alice:** "This bottle isn't marked 'poison'. So it's safe to drink."

Reading:
In *Peter Pan*, the Darling children meet Captain Hook's pirates, whose ship is the *Jolly Roger*; in stories, pirates fly the skull and crossbones. In *Alice in Wonderland*, Alice finds a little bottle labeled "Drink me", and before drinking she checks whether it is marked "poison", because she has read that a bottle marked "poison" is almost certain to disagree with you. Decide on both before reading on.

(1) **"All":** every ship flying the skull and crossbones is a pirate ship. That makes the step valid, but is it true? A ship could fly the flag as a disguise, or in a play. **"Most":** most ships flying the skull and crossbones are pirate ships. Very likely true, and the step is strong. John means "most" (he would not stake his life on a flag), so charity gives the "most" version: it's probably a pirate ship.

(2) **"All":** every bottle not marked "poison" is safe to drink. That makes the step valid, but it is plainly false: plenty of unmarked bottles are dangerous. **"Most":** most bottles not marked "poison" are safe to drink. More plausible, but the step is still weak: an unlabeled bottle in a strange hall is not a typical bottle. Charity cannot rescue it, and Wonderland agrees: the bottle shrinks her.

That ends Part 4. Part 5 asks the question underneath all of these: where does an "all" come from?

Note: Four minutes. Both written for the course; facts recorded in `course/worlds.yaml` (the Jolly Roger, Peter Pan; Alice checks the bottle for "poison", Wonderland ch. 1). The phrase "almost certain to disagree with you" is close to Carroll's wording but is not presented as a quotation; do not put it in quotation marks.

---

## Part 5 · Where does "all" come from?

<!-- outcome: 4 teach -->

| General premises from this lecture | Where it comes from |
|---|---|
| No clearance item can be returned. | A **rule**: the store decided it. |
| Every book returned late owes a fee. | A **rule**: the library decided it. |
| Every apprentice on this site is a union member. | A **count**: the whole crew can be checked. |
| Where there's smoke, there's fire. | **Cases seen**, and the rule reaches beyond them. |

Reading:
This is Part 5. Every valid argument in this unit has rested on a general premise: "all…" or "no…". A Venn diagram shows what follows *if* the premise is true. So where do these premises come from, and how do we know them?

Some are made true by a decision. The store decided that clearance items cannot be returned; the library decided that late books owe a fee. You know such a premise by knowing the rule. Some are made true by counting a closed group: Surama can check every apprentice on her site against the union list. But many general premises are about open groups, groups whose members are not all in front of us: every letter ever mailed, every fire, every tomorrow. "Where there's smoke, there's fire" is a claim about every fire that has been or will be. Nobody has checked them all. Such a premise comes from cases seen, and it reaches beyond them.

And that means something important. If an "all" premise about the world rests on cases seen, then the step that gave us the "all" was a generalization, one of 4A's inductive families. The valid argument built on it can be no more certain than that generalization. The next slides follow this thought through three thinkers: an English philosopher, a school of Indian logicians, and a Scottish skeptic.

Note: Intro slide for the part: no map or diagram until this framing has been given. The smoke proverb is the bridge to the Nyāya slide. Students may ask whether a rule can be false: a rule can be broken or have exceptions, which is a counterexample to the premise as a description of what happens, not to the rule as a rule. Keep it short.

---

## Mill: the "all" was cases all along

<!-- outcome: 4 model -->

> It must be granted that in every syllogism, considered as an argument to prove the conclusion, there is a petitio principii.

<p class="credit">John Stuart Mill [@mill-1843, bk. 2, ch. 3, sect. 2]</p>

| The argument | Where its "all" came from |
|---|---|
| All ice melts in a warm room. This ice cube is in a warm room. So it will melt. | Every piece of ice anyone has watched in a warm room has melted. |

Reading:
John Stuart Mill (1806–1873) was an English philosopher and economist, now best known for *On Liberty*. In 1843 he wrote a big book on reasoning, *A System of Logic*, and in it he raised an awkward point about arguments like the ones we have been drawing.

A **syllogism** is an argument of exactly the kind in Part 1: two premises about groups, and a conclusion. A *petitio principii* (Latin; in English, "begging the question") is an argument that assumes what it sets out to prove. Mill's claim is that every syllogism, if you use it to *prove* its conclusion, begs the question. Take the example on the slide: all ice melts in a warm room; this ice cube is in a warm room; so it will melt. How do you know the first premise? Not by checking every piece of ice, past and future. You know it from the cases seen: every piece of ice anyone has watched in a warm room has melted. But then you can only be sure that *all* ice melts if you are already sure that this cube will. The "all" contains the very conclusion it was supposed to prove.

Mill did not conclude that syllogisms are useless. His point was about where their force comes from. The real inference, he said, runs from the cases seen to the new case, and the general premise is a kind of record of those cases, a note we keep so that we do not have to reason them through again each time. The diagram is still a perfect test of what follows from what. But for an "all" about the world, the knowledge was inductive all along. Mill was not the first to tie a general premise to its cases. The next slide is about a much older tradition that wrote the cases into the argument itself.

Note: Quotation checked against Project Gutenberg ebook 27942, bk. 2, ch. 3, sect. 2 (pool u04-mill-syllogism, checked: page). The quotation stops before Mill's own example, which is the stock "mortal" syllogism on the course's list of tired examples: the slide uses an example of ours (ice) instead; say that Mill used the textbook example, without giving it. Mill's dates and *On Liberty*: Wikipedia-level. "A kind of record of those cases" summarizes his answer on the following page of the *System* (pool: "Mill's own answer is on the page after the quotation"); it is not quoted, and the phrase sometimes attributed to him ("a register of inferences") is not in the pool, so do not quote it.

---

## The Nyāya five steps: smoke on the hill

<!-- outcome: 4 model -->

<img class="sticker" src="deck-images/u04/smoking-hill.png" alt="A green hill with smoke rising from its top, and a small clay hearth with a fire in front">

| Step | In Dasgupta's words |
|---|---|
| **Claim** | "the hill is fiery" |
| **Reason** | "since it has smoke" |
| **Rule, with an example** | "where there is smoke there is fire, as in the kitchen" |
| **Applying it** | "this hill has smoke" |
| **Conclusion** | "therefore it has got fire" |

<p class="credit">[@dasgupta-1922, ch. 8]</p>

Reading:
For some two thousand years, philosophers of the Nyāya school in India (the name means roughly "reasoning" or "method") taught a standard way to lay out an inference when you want to convince someone else. Their stock example is a traveler who sees smoke rising from a distant hill. The Indian historian of philosophy Surendranath Dasgupta (1887–1952), who taught at Calcutta and Cambridge, set out the five steps in English in 1922, and the table gives them in his words.

Look at the middle line: the rule, "where there is smoke there is fire", given *with an example*, "as in the kitchen". The Nyāya logicians did not treat the rule as a bare "all" that fell from the sky. Dasgupta explains that the rule (they called it *vyāpti*, the "pervasion" of smoke by fire) is learned from "a large number of instances" of smoke with fire, and of no fire with no smoke [@dasgupta-1922, ch. 8]. The example in the third step is there to remind the listener where the rule comes from: you have seen it at every hearth.

Set out as we would, the argument has Edith's shape: all places with smoke are places with fire; this hill is a place with smoke; so this hill is a place with fire. The step is valid. But the "all" rests on cases, which is close to Mill's point, made in a tradition that owed nothing to Mill. And you can ask the question this lecture has trained you to ask: is it really "all", or "most"? Morning mist, dust, a smoke machine at a concert: each is a story worth telling. Next, the philosopher who asked how cases could ever be enough.

Note: Quotations checked against Wikisource, *A History of Indian Philosophy* vol. 1, ch. 8 (Cambridge University Press, 1922), passage beginning "In the new school of Nyaya" (pool u04-nyaya-smoke-fire, checked: page). These are Dasgupta's English glosses, not translations of a sutra; the Sanskrit names of the five steps (pratijña, hetu, udāharaṇa, upanaya, nigamana) are in the pool entry if students ask. "A large number of instances" is from the same passage. "Some two thousand years" (the school's founding text is variously dated between the 6th century BCE and the 2nd century CE) and Dasgupta's dates and posts are Wikipedia-level (pool context). The table's step names in bold are ours. Do not claim the Nyāya logicians anticipated Hume's skepticism: they held that a rule rests on observed cases, not that cases cannot justify it.

---

## Hume and the sunrise

<!-- outcome: 4 teach -->

<img class="sticker" src="deck-images/u04/sunrise.png" alt="An orange sun rising over low green hills">

> That the sun will not rise to-morrow is no less intelligible a proposition, and implies no more contradiction than the affirmation, that it will rise.

<p class="credit">David Hume [@hume-1748, sect. 4, pt. 1]</p>

```standard
The sun has risen every morning so far.
(unstated) The future will be like the past.
So, the sun will rise tomorrow.
```

Reading:
David Hume (1711–1776) was a Scottish philosopher and historian, a central figure of the Enlightenment in Edinburgh. In 1748, in *An Enquiry Concerning Human Understanding*, he made a point that philosophers have argued about ever since.

His sentence says: "the sun will not rise tomorrow" makes perfect sense ("is no less intelligible") and contradicts nothing ("implies no more contradiction") than "the sun will rise tomorrow". In this lecture's words: there is a story. However many mornings the sun has risen, a morning when it does not contradicts none of them. So the step from "every morning so far" to "tomorrow" is not a guarantee. It is a prediction, one of 4A's families, and Russell's chicken was making the same step.

Hume then asks what the step leans on. Written out as in the standard form, it leans on an unstated premise: the future will be like the past (Russell's "uniformity of nature"). With that premise, the argument is valid. So everything hangs on it. How do we know the future will be like the past? Not by seeing the future. Not by a guarantee, since denying it is no contradiction. Hume challenged anyone who thought the inference rests on reasoning to "produce that reasoning" [@hume-1748, sect. 4, pt. 2]. The obvious answer is on the next slide, and so is what is wrong with it.

Note: Quotations checked against Project Gutenberg ebook 9662: the sunrise sentence, sect. 4, pt. 1, paragraph 21 (pool u04-hume-sun, checked: page; "to-morrow" as printed); "produce that reasoning", sect. 4, pt. 2 (pool u04-hume-challenge, checked: page). The standard form is ours: Hume's example is the sun; the unstated premise is the pool's reconstruction, and "uniformity of nature" is Russell's phrase from 4A. Hume's dates and description: Wikipedia-level. Hume's portrait is not drawn: the unit's picture rule asks for half the portraits to be women or people who are not white, so the sunrise stands for him.

---

## Defending induction with induction

<!-- outcome: 4 model -->

```flow dir=right
q: Why trust a step from past cases to the next case?   [question]
a: Such steps have worked well in the past              [fact] @2
c: So they will work next time                          [key] @3
q -> a : because @2
a -> c @3
c --> q : but that is a step from past cases to the next case @4
```

The defense uses the very step it was meant to defend.

Reading:
Here is the obvious answer to Hume. Why trust the step from past cases to the next case? Because it has worked (click 2). Predictions from experience have served us well: the bread nourished, the floor held, the sun rose. So they will keep working (click 3).

Now look at that last arrow (click 4). "They have worked in the past, so they will work next time" is itself a step from past cases to the next case. It is a prediction from a track record, exactly the kind of step that was in question. So the defense assumes what it was supposed to show. In lecture 3B's terms, the debate goes in a circle: no new reason has been given. Hume put the challenge in plain words: "I have found that such an object has always been attended with such an effect, and I foresee, that other objects, which are, in appearance, similar, will be attended with similar effects", and if you think a chain of reasoning takes you from the first to the second, "I desire you to produce that reasoning" [@hume-1748, sect. 4, pt. 2].

Hume's own view was that we cannot help making the step: custom or habit carries us from the past to the future, and we could not live otherwise. Philosophers since have offered many answers: that the step needs no further justification, that probability theory can do the work, that the question itself is confused. None has won general agreement, and this lecture will not pretend to settle it. What matters for us is what it does and does not show, on the next slide.

Note: Four clicks: the question, the answer, the conclusion, the dashed arrow back. Quotation checked against Project Gutenberg ebook 9662, sect. 4, pt. 2 (pool u04-hume-challenge, checked: page; the cut joins two sentences about three lines apart). The bread is Hume's own example in that passage (pool context). "Custom or habit" summarizes Hume's sect. 5 and is not quoted: Wikipedia-level. The list of later answers is deliberately general; do not name a winner, because there is none.

---

## What Hume shows, and what he doesn't

<!-- outcome: 4 teach -->

| Hume does **not** show… | Hume **does** show… |
|---|---|
| that inductive arguments are worthless | that no number of past cases **guarantees** the next |
| that all inductive arguments are equally good | that **likelihood**, not guarantee, is the standard for claims about the world |
| that we should stop expecting the sun to rise | that the real question is **what makes an inductive step strong** |

Reading:
It is easy to take the wrong lesson from Hume, in either direction. So set it out.

Hume does **not** show that inductive arguments are worthless. You would not step off a roof to test whether gravity still works, and you would be right not to. Nor does he show that all inductive arguments are equally good. The chicken's hundreds of mornings and a single coin toss are both inductive evidence, and they are nothing like equally strong. If Hume's point made every inductive argument as good as every other, it would make Ida B. Wells's careful count of the Tribune's records no better than the rumors she refuted, and that is plainly wrong.

What Hume does show is that no number of past cases *guarantees* the next one. So for claims about the world (what will happen, what caused what, what is true of cases nobody has checked) a guarantee is the wrong thing to ask for. The right standard is **likelihood**, which is what 4A called strength. "Science hasn't proven it" (4A's second mistake) asks for something no evidence about the world can give.

And that leaves the question for the rest of this course. If we cannot have guarantees about the world, what makes one inductive step strong and another weak? Units 6 to 10 take the families one at a time: when a sample is like the rest (unit 6), when a source is reliable (unit 7), when two cases are alike in the ways that matter (unit 8), when nothing else explains the link (unit 9), when no rival explains the facts better (unit 10). Each answer is a way of judging how surprising a story would be.

Note: Reference if short of time, but the course author wants this slide shown: it stops students concluding that "it's all just induction, so anything goes". Wells is a callback from 4A (registered with `also: ['04b']`). The unit list follows `course/PLAN.md`.

---

## Popper's swans, and the chicken again

<!-- outcome: 4 model -->

<img class="sticker" src="deck-images/u04/swans.png" alt="One black swan swimming among five white swans">

> …no matter how many instances of white swans we may have observed, this does not justify the conclusion that all swans are white.

<p class="credit">Karl Popper [@popper-1959, ch. 1, sect. 1]</p>

| | The step | A guarantee? |
|---|---|---|
| **Many white swans** | so all swans are white | **No:** there is always a story |
| **One black swan** | so not all swans are white | **Yes:** it is a counterexample |

Reading:
Karl Popper (1902–1994) was an Austrian-born philosopher of science who worked in New Zealand and then in London. In *The Logic of Scientific Discovery* (first published in German in 1934), he took Hume's point and turned it into a picture of how science works.

His sentence is about the black swans you met in 4A. However many white swans you have seen, you cannot conclude that all swans are white: that step is a generalization, and there is always a story (a black swan on a river nobody has visited). But look at the other direction. One black swan, if it really is a swan and really is black, shows that "all swans are white" is false. That step *is* a guarantee: it is a counterexample, the idea this lecture began with. Confirming cases can pile up forever without proving an "all"; one counterexample sinks it.

Popper built a view of science on this: a good scientific theory sticks its neck out, saying what would count against it, and scientists should look hard for that counterexample. You do not have to accept his whole view (many philosophers of science do not) to use the asymmetry. And it explains the chicken one last time. Its hundreds of mornings never proved "the farmer always feeds me". One morning was enough to refute it. The chicken's reasoning was strong, and it was never a guarantee, and those two facts were never in conflict.

Note: Quotation checked against Wikiquote, "Karl Popper", which gives *The Logic of Scientific Discovery*, ch. 1, sect. 1, p. 4 (pool u04-popper-swans, checked: page; the book itself was not opened, and the refs entry says so). Popper's dates and career: Wikipedia-level. The black swans and Russell's chicken are 4A callbacks (registered with `also: ['04b']`). "Sticks its neck out" is our gloss, not Popper's.

---

## Part 6 · "Every study shows…"

<!-- outcome: 4 teach -->

<img class="sticker" src="deck-images/u04/journal-stack.png" alt="A stack of printed papers held by a binder clip, with a pair of round glasses on top">

| You read… | It means… | It does not mean… |
|---|---|---|
| "A large study found no link" | **strong** evidence of no link, for cases like those studied | proof, for every case |
| "No clear evidence of benefit" | the studies could not **show** a benefit | the studies showed **no** benefit |
| "It worked in the trial" | it worked **for the cases tried** | it works for cases unlike them |

Reading:
This is Part 6, and it brings the whole unit to bear on one kind of headline: "a study shows…", "every study shows…", "there is no evidence that…". Studies are the most careful inductive arguments most of us ever meet. They are still inductive. Three lessons follow from this lecture, one for each row.

**Strong is not guaranteed.** A big, careful study can make its conclusion very likely, and that is the best that evidence about the world can do (Hume). Calling it "proof" claims too much; dismissing it because it is "not proof" asks for too little.

**Absence of proof is not proof of absence.** "We could not show a benefit" and "we showed there is no benefit" are different claims. The first is the story "maybe there is a benefit the studies missed" left open; the second says that story would be surprising. Headlines often turn the first into the second.

**A study's conclusion reaches only as far as its cases.** A trial shows what happened to the people, places and conditions it tested. Going beyond them is a generalization, and it needs the generalization's leaning premise: the cases studied are like the ones you care about. One medical researcher, John Ioannidis, has gone further and argued that "for most study designs and settings, it is more likely for a research claim to be false than true" [@ioannidis-2005], which is a reason to wait for a finding to be repeated. The next three slides take a real study for each row.

Note: Intro slide for the part. The table rows are ours. Ioannidis's sentence is checked against PMC1182327, abstract, "Results" (pool u04-ioannidis, checked: page); his claim rests on simulations with stated assumptions, not on a count of failed studies, so present it as one researcher's argument, as here. Keep the part sober and non-partisan: the lesson is what each finding does and does not support, not policy on vaccines or masks.

---

## A large study: vaccines and autism in Denmark

<!-- outcome: 4 model -->

```passage
[p1: Researchers followed more than 650,000 children born in Denmark for years]. [p2: Children who got the measles, mumps and rubella vaccine were not diagnosed with autism more often than children who did not]. {So} [c: the vaccine does not raise the risk of autism].
```

| Supports | Does not give |
|---|---|
| a **strong** conclusion, for children like these | a guarantee: there is always a story, but here it would be very surprising |

Reading:
In 2019 a team of Danish researchers [@hviid-2019] published one of the largest studies ever made of a question many parents have worried about: does the MMR vaccine (against measles, mumps and rubella) raise a child's risk of autism? Denmark keeps national health records, so the team could follow more than 650,000 children born there over several years and compare the children who had the vaccine with those who had not. The passage gives their argument in plain words (ours, not theirs).

Run this lecture's tools. It is a generalization: from the children studied to children in general. So it is inductive, and there is a story in which the premises are true and the conclusion false: perhaps the vaccine raises the risk in some small group the study could not pick out. But how surprising would that be, given a study this size? Very. The step is **strong**, and the researchers themselves described their result as strong support, not proof. That is exactly the right word.

Two mistakes to avoid. Calling the study "proof" claims a guarantee no study can give. But dismissing it because it is "not proof" is 4A's second mistake: demanding a guarantee where only likelihood is possible. Strong evidence is what the question allows, and this is strong evidence.

Note: Facts at **summary level only** (pool u04-mmr-denmark, checked: summary: a web-search report of the abstract; the page was not opened): Hviid, Hansen, Frisch and Melbye, *Annals of Internal Medicine* 2019; 657,461 children; no increased risk. The pool's quotation ("strongly supports…") is summary level and is NOT shown; the Reading paraphrases it ("described their result as strong support"). "Followed … for years": the study period (births 1999–2010, followed to 2013) is from memory, so the slide says "for years". The passage is written for the course. Keep the discussion on what the study supports; do not debate vaccine policy.

---

## A review misread: "no clear evidence" of masks

<!-- outcome: 4 model -->

> The pooled results of RCTs did not show a clear reduction in respiratory viral infection with the use of medical/surgical masks.

<p class="credit">Cochrane review [@jefferson-2023]</p>

| What it said | How it was widely read |
|---|---|
| The trials did not **show** a clear benefit. | The trials showed **no** benefit: masks don't work. |

Reading:
In January 2023, the Cochrane Collaboration, an international group that pools the results of medical studies, published an updated review of trials of physical measures against respiratory viruses such as flu and COVID-19, including masks. "RCTs" are randomized controlled trials: studies in which people are assigned by chance to one treatment or another, so that the groups start out alike. The review's sentence about medical and surgical masks is on the slide.

Read it carefully. It says that the pooled trials "did not show a clear reduction" in infection. That is a statement about what the trials could show. It is *not* the statement that masks do nothing. The same review reported reasons the trials might have missed a benefit: in many of them, people did not wear their masks consistently, and many had a high or unclear risk of bias. In this lecture's words, the review left the story "masks help, and the trials missed it" open. It did not show that story would be surprising.

Yet the review was widely reported as proof that masks don't work. That is the second row of the last slide's table: absence of proof read as proof of absence. Cochrane's editor-in-chief later replied publicly that the review had found the evidence inconclusive, not that masks do nothing. Notice what the lesson is *not*. It is not that masks work, or that they don't. It is that "no clear evidence of benefit" and "clear evidence of no benefit" are different claims, and only careful reading tells them apart.

Note: The quotation is checked against PMC9885521 (*Cochrane Database of Systematic Reviews*, 30 January 2023, CD006207.pub6), authors' conclusions (pool u04-cochrane-masks, checked: page); the same page confirms low adherence and mostly high or unclear risk of bias. **NOT verified:** the editor-in-chief's statement of March 2023 (Karla Soares-Weiser) is known only from web-search summaries; cochrane.org could not be opened. The Reading's sentence about it is a summary-level description and is not a quotation: check the statement at cochrane.org before class, and cut that sentence if its wording does not match. "Including masks" and the list of viruses are general descriptions of the review's scope. Stay non-partisan: if students want to argue mask policy, say that this unit is about what the review's sentence supports.

---

## The parachute trial: how far do the cases reach?

<!-- outcome: 4 model -->

<img class="sticker" src="deck-images/u04/parachute.png" alt="A red-and-white parachute coming down with a tiny figure beneath it">

> Parachute use did not reduce death or major traumatic injury when jumping from aircraft in the first randomized evaluation of this intervention. However, the trial was only able to enroll participants on small stationary aircraft on the ground, suggesting cautious extrapolation to high altitude jumps.

<p class="credit">[@yeh-2018]</p>

<p class="fragment" data-fragment-index="1"><strong>Cases:</strong> parked planes. <strong>Claim:</strong> parachutes don't help. <strong>How far?</strong> Not to real jumps.</p>

Reading:
In 2018 a group of doctors published, in the *BMJ*, a British medical journal, a real randomized trial of parachutes. Volunteers jumped from an aircraft, some with a parachute and some without one. Nobody in either group died or was badly hurt. The result: parachutes made no difference. The authors' conclusion is on the slide, and its second sentence gives the joke away. The aircraft were parked on the ground. The jumps were from an average height of about two feet.

Use three questions on any study's conclusion (the click shows them). **What were the cases?** Jumps of about two feet from parked planes. **What does the conclusion claim?** Read carelessly, that parachutes do not prevent death when you jump from aircraft. **How far do the cases reach?** That is a generalization from the cases studied to jumps in general, and it leans on the premise that the cases studied are like the ones you care about. Here that premise is wildly false: a two-foot hop is nothing like a jump from a plane in flight. The story in which the trial's findings are all true and parachutes save your life is not surprising at all. It is obvious.

The authors wrote the trial to make a serious point with a joke. Real studies rarely announce their limits so plainly, and headlines often drop them. Every study is a set of cases, and its conclusion reaches only as far as those cases are like the ones you care about. "Cautious extrapolation" (going beyond the cases with care) is the authors' own dry way of saying so. Now try two yourself.

Note: One click: the three questions. This is the step-by-step model for Part 6; ask each question aloud before the click. Quotation checked against PMC6298200, abstract, "Conclusions", both sentences exact (pool u04-parachute-trial, checked: page). The same page gives 0% death or major injury in both groups and a mean aircraft height of 0.6 m (about two feet), against a mean of 9146 m for people screened but not enrolled. The *BMJ* (British Medical Journal): Wikipedia-level. Students enjoy this one; let them, then press the point about headlines.

---

## Try it: what does it show?

<!-- outcome: 4 practice -->

Do: What do the premises support, and what don't they? Does the conclusion go beyond them? How?

Q: *Oz.* **The Scarecrow:** "Expecting things to go the way they always have has never let me down. So it never will."

Q: *Peter Pan.* **John:** "We've searched half the lagoon and found no sign of the Never bird's nest. So there is no nest on the lagoon."

Reading:
In *The Wizard of Oz*, the Scarecrow spent his first days on a pole in a field of corn, and he tells Dorothy that the crows were afraid of him there, until an old crow saw that he was only stuffed with straw. In *Peter Pan*, the Never bird is a large bird that builds her nest on the water of the Mermaids' Lagoon. Decide on both before reading on.

(1) **It defends induction with induction.** The premise is a track record: expecting the usual has worked so far. The conclusion is a prediction that it will keep working. That is the very step the argument is about, so it gives no reason that does not already assume what it claims: Hume's circle. It is still evidence of a sort (a long record), but the "never" claims a guarantee no record can give. And the Scarecrow, of all people, should know better: his crows stopped behaving the way they always had.

(2) **Absence of proof, read as proof of absence.** Searching half the lagoon and finding nothing supports "the nest is not in the half we searched". It says little about the other half. The conclusion goes beyond the cases checked, and the story "the nest is in the half we haven't searched" is not surprising at all. Weak.

That ends Part 6. The next slide puts the whole unit in one chart.

Note: Four minutes. Both written for the course; facts recorded in `course/worlds.yaml` (the Scarecrow and the crows, Oz ch. 3; the Never bird's nest on the lagoon, Peter Pan ch. 8). Item 1 is the unit's philosophy-themed practice item; the activity will have another.

---

## The unit in one chart

<!-- outcome: 1, 2, 3, 4 teach -->

```flow dir=down
q1: About groups, with "all" or "no"?                                [question]
venn: Draw the Venn diagram. Shown: VALID. Not shown: read off the counterexample   [key]
q2: Does it have a shape you can write with letters?                 [question] @2
swap: Try a swap. True premises, false conclusion: INVALID           @2
story: Tell a story. Possible: not valid. Surprising? STRONG. Not? WEAK   [key] @3
repair: A gap? Write in the general premise: "all" or "most"?        @4
truth: Then ask: are the premises true?                              [fact] @5
q1 -> venn : yes
q1 -> q2 : no @2
q2 -> swap : yes @2
q2 -> story : no @3
venn -> repair @4
swap -> repair @4
story -> repair @4
repair -> truth @5
```

Reading:
Here is the whole unit as one procedure. Start with 4A's test in mind: imagine the premises true; could the conclusion still be false?

If the argument is about groups, with "all" or "no" premises, **draw the Venn diagram**. If the conclusion is in the picture, the step is valid. If not, the open place the premises leave points to the counterexample. If it is not about groups but has a shape you can write with letters, **try a swap**: the same shape with true premises and a false conclusion shows it is invalid (and a failed swap shows nothing). Otherwise, **tell a story**. If a story is possible, the step is not valid; then ask how surprising it is. Surprising: strong. Not: weak. For the six inductive families from 4A, there is always a story, so go straight to "how surprising?".

Then look for the gap, and **repair** charitably: write in the general premise the speaker would accept, with "all" if it is a rule they mean, with "most" if it is a habit or a record. And last, as always, 1A's second question: are the premises true? A valid argument with true premises is sound; a strong argument with true premises is as good as an argument about the world gets.

Note: Five clicks. Leave the chart up for the mixed practice and the Check yourself. Run one argument from the lecture through it aloud (Ferdinand's rent check works well: no groups, no shape, a story, then the repair).

---

## Try it: mixed practice

<!-- outcome: 1, 2, 3 practice -->

<!-- .slide: class="compact" -->

Do: Use the chart: draw it, swap it or tell a story. Then judge the step, and if it has a gap, write in the general premise.

Q: *Looking-Glass.* **Alice:** "Every book in the Looking-Glass House is printed backwards. This book is printed backwards. So it comes from the Looking-Glass House."

Q: *Oz.* **The Lion:** "No one protected by the Good Witch's kiss can be harmed by the Winged Monkeys. Dorothy is protected by it. So they cannot harm her."

Q: *Peter Pan.* **Michael:** "The mermaids splashed us the last two times we swam in the lagoon. So they'll splash us tomorrow."

Reading:
In *Through the Looking-Glass*, Alice climbs through the mirror into the Looking-Glass House, where she finds a book whose poem is printed backwards, so that she must hold it up to a mirror to read it. In *The Wizard of Oz*, the Good Witch of the North kisses Dorothy on the forehead, leaving a mark that protects her, and the Winged Monkeys, sent to attack, dare not hurt her. In *Peter Pan*, the mermaids of the lagoon are unfriendly to the Darling children. Decide on all three before reading on.

(1) **Invalid.** About groups: draw it. "All books in the house are backwards books" shades the part of the house circle outside the backwards circle; the book's mark goes in the backwards circle, on the line of the house circle. The conclusion is not shown. It is the Pigeon's shape. The counterexample: a backwards book from somewhere else, printed that way as a joke. (A swap works too: every whale is a mammal; this cow is a mammal…)

(2) **Valid.** About groups, with a "no" premise: Helen's shape. The overlap of "protected by the kiss" and "can be harmed by the Monkeys" is shaded, so Dorothy's mark is forced outside the harmed circle. The conclusion is in the picture.

(3) **Not valid; weak.** No groups, no shape: tell a story. The mermaids are busy elsewhere tomorrow. Possible, and not very surprising after only two swims: a prediction from a short record. The gap: "the mermaids always (or usually) do what they did the last two times". Charity gives "usually", and even that premise is shaky.

Note: Six minutes. All three written for the course; facts recorded in `course/worlds.yaml` (the backwards book, Looking-Glass ch. 1; the Good Witch's kiss and the Winged Monkeys, Oz chs. 2 and 12; the unfriendly mermaids, Peter Pan ch. 8). One item for each tool on the chart.

---

## What to take away

<!-- outcome: none -->

- A **counterexample**: every premise true, the conclusion false.
- One shows a step fails. It never shows the conclusion false; finding none never shows "valid".
- Find one three ways: **Venn diagram**, **swap**, **story**.
- Inductive arguments always have a story: ask **how surprising**.
- "All" about the world rests on cases: the standard is **likelihood**.

Reading:
If you remember one thing, remember the counterexample: a case in which every premise is true and the conclusion is false. Juror 8 needed only one, Wells needed only one, and one black swan was enough to sink "all swans are white". But keep its limits in mind. A counterexample to a step shows that the step is not a guarantee; it does not show that the conclusion is false. And failing to find one proves nothing: for arguments about groups, the Venn diagram is the test that can show validity.

When a step breaks, you can repair it by writing in the general premise, and the repair always has a price: the doubt moves into the premise. Write "all" when the speaker means a rule; write "most" for habits and records. And for "all" claims about the world, remember Mill and the Nyāya logicians: the "all" came from cases seen. Hume showed that no number of cases guarantees the next one. That does not make inductive arguments worthless. It makes likelihood the right standard, and it leaves the question the rest of this course answers, family by family: what makes an inductive step strong?

Note: One minute.

---

## Review: key terms

<!-- outcome: none -->

<!-- .slide: class="compact" -->

| Term | Meaning |
|---|---|
| **Counterexample** | A case, real or imagined, in which every premise is true and the conclusion is false. One shows a step is not a guarantee. |
| **"No" premise** | "No A are B": in a Venn diagram, shade the overlap. |
| **Chain** | All A are B; all B are C; so all A are C. Valid. With three circles, each premise shades two areas. |
| **Swap** | Keep an argument's shape, change its groups. True premises and a false conclusion show the shape invalid. A failed swap shows nothing. |
| **Story** | A possible situation with the premises true and the conclusion false. For an inductive argument, ask how surprising it is. |
| **Repair** | Writing in the general premise that makes the step follow. "All" makes it valid; the price is whether the premise is true. |
| **Hume's problem** | No number of past cases guarantees the next; the defense "it has always worked" uses the step it defends. |
| **Absence of proof** | "No clear evidence of benefit" is not "evidence of no benefit". |

Reading:
This is your glossary for the lecture, alongside the terms from 4A (valid, invalid, strong, weak, sound, deductive, inductive, Venn diagram, count picture, general premise, the six families). If you can explain each term and give an example of your own, you are ready for the unit activity.

Note: Reference.

---

## Check yourself

<!-- outcome: 1, 2, 3, 4 check -->

<!-- .slide: class="compact" -->

Do: First, draw it and judge the step; if it fails, describe the counterexample. Second, break it with a swap, or say why you can't. Third, write in the missing premise with "all" and with "most": which is more charitable? Fourth, what does the evidence support, and what not?

Q: *Oz.* **The Tin Woodman:** "No Hammer-Head has arms. The Scarecrow is not a Hammer-Head. So he has arms."

Q: *Wonderland.* **The Cheshire Cat:** "Everyone who is mad grins. You are grinning, Alice. So you are mad."

Q: *Looking-Glass.* **Alice:** "The White Knight made this gadget himself. So it won't work."

Q: *Oz.* **The Lion:** "I drank the Wizard's courage in his throne room and felt brave all afternoon. So it will make me brave in a real fight."

Reading:
Answers. All four are written for the course. In *The Wizard of Oz*, the Hammer-Heads are short, flat-headed creatures with no arms who guard a hill on the way south, and the Wizard gives the Lion a green liquid to drink, calling it courage. In *Alice in Wonderland*, the Cheshire Cat grins and fades away. In *Through the Looking-Glass*, the White Knight is a kindly, clumsy inventor who keeps falling off his horse.

(1) **Invalid,** though its conclusion happens to be true. The "no" premise shades the overlap of the Hammer-Head circle and the circle of things with arms. "The Scarecrow is not a Hammer-Head" puts his mark outside the Hammer-Head circle, on the line of the arms circle, because the premises do not say whether he has arms. The conclusion is not shown. The counterexample is on the far side of the line: something that is not a Hammer-Head and has no arms, such as a snake.

(2) **Invalid.** The shape: all A are B; x is a B; so x is an A, the Pigeon's shape. A swap: every dog is an animal; my cat is an animal; so my cat is a dog. True premises, false conclusion. (Alice might be grinning because the Cat is funny.)

(3) **"All":** everything the White Knight makes fails. Valid, but the premise is a bold claim about every gadget. **"Most":** most of what he makes fails. Alice would accept this, and the step is fairly strong on what she has seen. Charity gives "most", with "probably won't work".

(4) **It goes beyond its cases.** The evidence supports "after drinking it, I felt brave that afternoon, in the throne room". It does not reach a real fight: the cases tried (one afternoon, no danger) are unlike the case he cares about, like the parachute trial's parked planes. It is also a cause argument (he felt brave after drinking, so the drink caused it), and something else might explain it: believing in the drink. Weak.

Note: Five minutes at the end of class, or leave for the reading. One question per outcome, in order. Facts recorded in `course/worlds.yaml` (the Hammer-Heads, Oz ch. 23; the Lion's courage, Oz ch. 15; the Cheshire Cat's grin, Wonderland ch. 6; the White Knight's inventions and falls, Looking-Glass ch. 8). The Cat's line is ours: Carroll's Cat argues differently ("you must be, or you wouldn't have come here"), which is not quoted.

---

## Your activity: Guarantee and likelihood

<!-- outcome: none -->

In the unit activity you will:

- sort steps: **guarantee, likely or neither**; name the **family**;
- **draw** Venn diagrams; read **count pictures**; **pick the swap**;
- judge steps on maps, and choose **"all" or "most"** for the dashed box;
- say what would **weaken** an argument; weigh one about **induction**.

Reading:
The unit's graded activity is called "Guarantee and likelihood", and it uses both lectures. From 4A you need the test (imagine the premises true: could the conclusion be false?), the three verdicts, the two pictures (the Venn diagram, which tests validity, and the count picture, which gives the count that strength rests on), the six inductive families, and indicator words as a one-way guide. From this lecture you need the counterexample, the Venn diagram with "no" premises and three circles, the swap, the story with its question "how surprising?", the repair with "all" or "most", and Hume's point about what no number of cases can do. Keep this lecture's chart in front of you as you work. As always, read each argument charitably before you judge it: an argument "broken" only in a version its author would not accept has not been broken at all.

Note: Thirty seconds. Point students to the chart "The unit in one chart" and to 4A's "Guarantee or likelihood?".
