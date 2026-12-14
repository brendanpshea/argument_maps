# Unit 3 image sheet

Two sheets of small illustrations, one per lecture: a 3×3 sheet of nine for lecture 3A
(sheet 1, below) and a sheet for lecture 3B (sheet 2). Both are drawn
on solid magenta so the background can be keyed out and each picture dropped on a white
slide. The decks show a dashed placeholder box wherever one of these pictures will go.

Lecture 3A also reuses four pictures already cut from unit 2's sheet 2, for its Lisbon
slides: `u02/lisbon-ruins.png`, `u02/whirlwind.png`, `u02/julian.png` and
`u02/voltaire.png`. They are not redrawn here.

Rules for this sheet (the same as units 1 and 2):

- **Cartoon heads only for people long dead** (sheet 1: Alan Turing, died 1954; Ada
  Lovelace, died 1852). No living people, and nobody who died recently (Mandy
  Rice-Davies, who died in 2014, is not drawn). Everything else is an object or a scene.
- **No characters from films, television or books in copyright.** Unit 3's practice
  arguments are set in *Star Trek*, *Star Wars*, *The Martian* and *Dune*; none of their
  characters, ships, droids or creatures is drawn. Use generic objects instead.
- **No text** anywhere: no letters, numbers or labels.
- **No magenta, pink or purple in the artwork**, or the key will eat it.

## Sheet 1: lecture 3A (objecting to a premise or to the step)

Paste the whole block into the image generator as it stands. Ask for a square
image at the largest size offered.

```
A 3x3 grid of nine separate sticker-style illustrations on a perfectly flat, solid magenta background (#FF00FF). Three equal rows and three equal columns, each illustration centered in its own cell with a wide empty magenta margin around it, nothing touching or overlapping a neighboring cell. No grid lines, no borders, no frames.

Style for every cell: clean flat cartoon illustration, bold dark-navy outline of even thickness, simple flat colors with one tone of shading, friendly and slightly humorous, like a modern textbook spot illustration. Warm palette of cream, ochre, terracotta, teal and navy. No magenta, pink or purple anywhere in the illustrations. No drop shadows, no glow, no gradients on the background. No text, letters, numbers or labels anywhere.

Row 1, left to right:
1. Cartoon head and shoulders of Ada Lovelace, the nineteenth-century English mathematician, as a young woman in her twenties: dark hair parted in the middle and gathered in smooth loops over her ears, a calm, clever expression, a dark satin dress with a wide white lace collar.
2. Cartoon head and shoulders of Alan Turing, the twentieth-century English mathematician, in his late thirties: dark hair neatly parted at the side, a long face, a slight shy smile, a tweed jacket over a white shirt and plain dark tie.
3. A Victorian calculating machine: several tall columns of stacked brass gear wheels on a dark wooden base, with a crank handle at one side and a small stack of punched cards beside it. No numbers or markings on the wheels.

Row 2, left to right:
4. A shiny gold coin with a small bite taken out of its edge, showing dull gray metal inside, lying on a plain wooden table (no face, letters or numbers on the coin).
5. A cardboard moving box taped shut, with a house key on a ring resting on top and a small potted plant beside it.
6. A small rounded car seen from the side, beside a short row of orange traffic cones on gray pavement.

Row 3, left to right:
7. Three raised wooden vegetable beds on a small empty city lot, with young green seedlings, a teal watering can and a low wire fence behind.
8. An ostrich standing on sand with its head buried in the sand up to its neck, its tail feathers in the air.
9. A round car brake disc with a curved brake pad beside it and a steel wrench lying across the front.
```

## Where each picture goes

Cells are numbered left to right, top to bottom. Save each cut-out under
`public/deck-images/u03/` with the file name given, then replace the slide's
`IMAGE:` line with
`<img class="sticker" src="deck-images/u03/NAME.png" alt="…">` (the alt text is the
first half of the `IMAGE:` line).

| Cell | File name | Used on |
|---|---|---|
| 1 | `lovelace.png` | 3A · Lady Lovelace's objection, 1843 |
| 2 | `turing.png` | 3A · Turing, 1950: "Can machines think?" |
| 3 | `analytical-engine.png` | 3A · Turing finds the step |
| 4 | `bitten-coin.png` | 3A · Counterfeit objections |
| 5 | `moving-box.png` | 3A · Worked example: a job in Denver |
| 6 | `traffic-cones.png` | 3A · Worked example: the written test, step by step |
| 7 | `garden-plot.png` | 3A · Worked example: the empty lot |
| 8 | `ostrich.png` | 3A · Worked example: "too dreadful" |
| 9 | `brake-disc.png` | 3A · Worked example: the mechanic |

Cut it with

```
python3 scripts/slice-sheet.py decks/images/u03-sheet.jpg public/deck-images/u03 3 3 \
    lovelace turing analytical-engine bitten-coin moving-box traffic-cones garden-plot ostrich brake-disc
```

Save the sheet as `decks/images/u03-sheet.jpg` before cutting.

## One picture at a time

To redo a single picture, paste this and put that picture's sentence from the
list above in place of the last line:

```
One single sticker-style illustration, centered, on a perfectly flat, solid magenta background (#FF00FF), with a wide empty magenta margin all round. No border, no frame.

Style: clean flat cartoon illustration, bold dark-navy outline of even thickness, simple flat colors with one tone of shading, friendly and slightly humorous, like a modern textbook spot illustration. Warm palette of cream, ochre, terracotta, teal and navy. No magenta, pink or purple anywhere in the illustrations. No drop shadows, no glow, no gradients on the background. No text, letters, numbers or labels anywhere.

The illustration: An ostrich standing on sand with its head buried in the sand up to its neck, its tail feathers in the air.
```

## One more for 3A: Elisabeth of Bohemia

Added after sheet 1 was drawn, so that the unit's portraits are not mostly men. It goes on
"Try it: objections from philosophers". Paste this as it stands, save the result as
`public/deck-images/u03/elisabeth.png` (cut out from the magenta the same way as a sheet,
with `python3 scripts/slice-sheet.py FILE public/deck-images/u03 1 1 elisabeth`), then replace
the `IMAGE:` line on that slide with
`<img class="sticker" src="deck-images/u03/elisabeth.png" alt="Cartoon of Elisabeth of Bohemia, a seventeenth-century princess and philosopher">`.

```
One single sticker-style illustration, centered, on a perfectly flat, solid magenta background (#FF00FF), with a wide empty magenta margin all round. No border, no frame.

Style: clean flat cartoon illustration, bold dark-navy outline of even thickness, simple flat colors with one tone of shading, friendly and slightly humorous, like a modern textbook spot illustration. Warm palette of cream, ochre, terracotta, teal and navy. No magenta, pink or purple anywhere in the illustration. No drop shadows, no glow, no gradients on the background. No text, letters, numbers or labels anywhere.

The illustration: Cartoon head and shoulders of Princess Elisabeth of Bohemia, the seventeenth-century philosopher, as a young woman in her twenties: dark brown hair in loose ringlets at the sides of her face, a thoughtful, slightly amused expression, a single-strand pearl necklace, and a dark teal satin gown with a wide neckline and a white lace collar, in the style of a 1640s Dutch court portrait.
```

## Sheet 2: lecture 3B

This sheet was drawn from the plan for lecture 3B (replies; one full exchange about whether
an android is a person; a settled debate, smoking and lung cancer; an open one, whether a
chatbot understands), before the deck was written. The table below names the slides each
picture now sits on. No character from a film or television show is drawn: the robot and
the courtroom are generic.

```
A 3x3 grid of nine separate sticker-style illustrations on a perfectly flat, solid magenta background (#FF00FF). Three equal rows and three equal columns, each illustration centered in its own cell with a wide empty magenta margin around it, nothing touching or overlapping a neighboring cell. No grid lines, no borders, no frames.

Style for every cell: clean flat cartoon illustration, bold dark-navy outline of even thickness, simple flat colors with one tone of shading, friendly and slightly humorous, like a modern textbook spot illustration. Warm palette of cream, ochre, terracotta, teal and navy. No magenta, pink or purple anywhere in the illustrations. No drop shadows, no glow, no gradients on the background. No text, letters, numbers, logos or labels anywhere.

Row 1, left to right:
1. A simple, boxy, friendly humanoid robot of an invented design, sitting upright in a wooden witness chair with its hands folded in its lap.
2. A judge's wooden gavel resting on its block on a desk, with a round porthole window behind it showing stars.
3. A cracked teacup that has been mended, the cracks filled with bright gold seams.

Row 2, left to right:
4. Cartoon head and shoulders of Ronald Fisher, the English statistician, in old age: round wire glasses, white pointed beard and moustache, balding, tweed jacket, a tobacco pipe in his mouth.
5. A plain unbranded 1950s cigarette pack beside a glass ashtray holding one smoking cigarette.
6. An old-fashioned balance scale with two brass pans, one pan clearly lower than the other.

Row 3, left to right:
7. A small closed wooden room like a booth, with a letter slot in its door and a slip of paper covered in abstract squiggles sliding out of the slot.
8. A smartphone showing a chat screen with one speech bubble containing three dots.
9. A hand holding an open umbrella under a sky with one dark cloud, before any rain has started to fall.
```

| Cell | File name | Meant for |
|---|---|---|
| 1 | `robot-witness.png` | 3B · The hearing on Data |
| 2 | `gavel-stars.png` | 3B · The ruling |
| 3 | `mended-cup.png` | 3B · Worked example: concede and repair |
| 4 | `fisher.png` | 3B · A settled debate: Fisher's objection |
| 5 | `cigarettes.png` | 3B · What closing it took |
| 6 | `balance-scale.png` | 3A · Coming next: answering an objection; 3B · Try it: where does it stand? |
| 7 | `closed-room.png` | 3B · An open debate: Searle's room |
| 8 | `chat-phone.png` | 3B · Can a chatbot understand? |
| 9 | `umbrella.png` | 3B · Answering before you're asked |

Cut it with

```
python3 scripts/slice-sheet.py decks/images/u03-sheet-2.jpg public/deck-images/u03 3 3 \
    robot-witness gavel-stars mended-cup fisher cigarettes balance-scale closed-room chat-phone umbrella
```

Save the sheet as `decks/images/u03-sheet-2.jpg` before cutting.

## One more for 3B: Mary Wollstonecraft

Added after sheet 2 was drawn, so that the unit's portraits are not mostly men. It goes on
"Mary Wollstonecraft, 1792". Paste this as it stands, save the result as
`public/deck-images/u03/wollstonecraft.png` (cut out from the magenta the same way as a sheet,
with `python3 scripts/slice-sheet.py FILE public/deck-images/u03 1 1 wollstonecraft`), then replace
the `IMAGE:` line on that slide with
`<img class="sticker" src="deck-images/u03/wollstonecraft.png" alt="Cartoon of Mary Wollstonecraft, an eighteenth-century English writer, with loose auburn curls and a white kerchief">`.

```
One single sticker-style illustration, centered, on a perfectly flat, solid magenta background (#FF00FF), with a wide empty magenta margin all round. No border, no frame.

Style: clean flat cartoon illustration, bold dark-navy outline of even thickness, simple flat colors with one tone of shading, friendly and slightly humorous, like a modern textbook spot illustration. Warm palette of cream, ochre, terracotta, teal and navy. No magenta, pink or purple anywhere in the illustration. No drop shadows, no glow, no gradients on the background. No text, letters, numbers or labels anywhere.

The illustration: Cartoon head and shoulders of Mary Wollstonecraft, the English writer, as a woman in her early thirties in about 1790: loose, unpowdered auburn-brown curls falling to her shoulders, a calm, direct, confident gaze, a white muslin kerchief crossed at the neck over a simple dark navy dress, no jewelry, in the style of a late-eighteenth-century English portrait.
```
