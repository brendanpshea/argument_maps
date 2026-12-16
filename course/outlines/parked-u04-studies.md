# Parked from lecture 4B: "Every study shows..."

These five slides (intro, Danish MMR study, Cochrane masks review, parachute trial, Try-it) were cut from 4B to make room for the method of counterexample. They are parked for unit 6 (generalization: parachute trial, MMR study, Ioannidis) and unit 9 (absence of evidence: Cochrane masks). Their source is kept verbatim below; their pool entries (u04-mmr-denmark, u04-cochrane-masks, u04-parachute-trial, u04-ioannidis), refs.bib keys and worlds.yaml facts (Scarecrow and the crows, the Never bird nest) are unchanged. The picture files journal-stack.png and parachute.png stay in public/deck-images/u04/.

````markdown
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

````
