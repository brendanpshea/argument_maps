# Unit 4 image sheet

Two sheets of small illustrations, one per lecture: a 3×3 sheet of nine for lecture 4A
(sheet 1, below) and a sheet for lecture 4B (sheet 2, to be added when 4B is written). Both
are drawn on solid magenta so the background can be keyed out and each picture dropped on a
white slide. The decks show a dashed placeholder box wherever one of these pictures will go.

Rules for this sheet (the same as units 1 to 3):

- **Cartoon heads only for people long dead** (sheet 1: Bertrand Russell, died 1970; Ida B.
  Wells, died 1931). No living people. Everything else is an object, an animal or a scene.
- **Portraits:** sheet 1 has two, one of them a woman (Wells). Sheet 2 should keep the unit's
  portraits at least half women or people who are not white: if 4B draws David Hume, either
  add a woman's portrait from 4B's own sources or draw an object (a sunrise) instead of his head.
- **No characters from films or books in copyright.** Unit 4's practice arguments are set in
  *Alice in Wonderland*, *Through the Looking-Glass*, *The Wizard of Oz* and *Peter Pan*. The
  books are in the public domain, and so are John Tenniel's 1865 drawings for *Alice*, so the
  Pigeon and the White Rabbit may be drawn after Tenniel. Nothing may be drawn from any film
  (no ruby slippers, no film costumes, no Disney designs).
- **No text** anywhere: no letters, numbers or labels.
- **No magenta, pink or purple in the artwork**, or the key will eat it.

## Sheet 1: lecture 4A (deductive and inductive)

Paste the whole block into the image generator as it stands. Ask for a square
image at the largest size offered.

```
A 3x3 grid of nine separate sticker-style illustrations on a perfectly flat, solid magenta background (#FF00FF). Three equal rows and three equal columns, each illustration centered in its own cell with a wide empty magenta margin around it, nothing touching or overlapping a neighboring cell. No grid lines, no borders, no frames.

Style for every cell: clean flat cartoon illustration, bold dark-navy outline of even thickness, simple flat colors with one tone of shading, friendly and slightly humorous, like a modern textbook spot illustration. Warm palette of cream, ochre, terracotta, teal and navy. No magenta, pink or purple anywhere in the illustrations. No drop shadows, no glow, no gradients on the background. No text, letters, numbers or labels anywhere.

Row 1, left to right:
1. A plump, contented brown hen pecking at grain in a long wooden feed trough on a patch of farmyard straw.
2. Cartoon head and shoulders of Bertrand Russell, the British philosopher, in old age: thin face, a shock of white hair, bright amused eyes, a tobacco pipe in the corner of his mouth, a dark jacket with a high white collar and a dark tie.
3. A black swan with a bright red bill and a white band on its bill, gliding on a calm teal river at dawn, a few reeds at the water's edge.

Row 2, left to right:
4. Cartoon head and shoulders of Ida B. Wells, the American journalist, as a young Black woman in the 1890s: dark hair pinned up neatly on top of her head, a calm, determined expression, a high-collared dark dress with a small round brooch at the throat.
5. After John Tenniel's 1865 illustration for Alice in Wonderland: a startled gray pigeon flapping its wings above the tops of some trees, beside a girl's extremely long, thin neck that rises up out of the leaves (only the neck and the bottom of a small chin are visible).
6. A brass magnifying glass lying on a sheet of cream paper beside a muddy footprint.

Row 3, left to right:
7. A small island car ferry with a white hull and a teal stripe, pitching in rough gray waves under a dark stormy sky, spray flying from its bow.
8. After John Tenniel's 1865 illustration for Alice in Wonderland: the White Rabbit, standing upright in a checked waistcoat and jacket, anxiously looking at a large pocket watch held in one paw, an umbrella under his arm.
9. A sheet of paper with a single bold line graph on it: the line climbs steeply, runs flat along the top for a while, then drops straight down off the bottom edge of the paper. No numbers, axes labels or grid text.
```

## Where each picture goes

Cells are numbered left to right, top to bottom. Save each cut-out under
`public/deck-images/u04/` with the file name given, then replace the slide's
`IMAGE:` line with
`<img class="sticker" src="deck-images/u04/NAME.png" alt="…">` (the alt text is the
first half of the `IMAGE:` line).

| Cell | File name | Used on |
|---|---|---|
| 1 | `chicken.png` | 4A · Russell's chicken |
| 2 | `russell.png` | 4A · Prediction: the chicken |
| 3 | `black-swan.png` | 4A · Generalization: the black swans |
| 4 | `wells.png` | 4A · Part 6 · A real case: Ida B. Wells |
| 5 | `pigeon.png` | 4A · The Pigeon's argument |
| 6 | `magnifying-glass.png` | 4A · Best explanation: Holmes's "deductions" |
| 7 | `ferry.png` | 4A · Worked example: three ferry arguments |
| 8 | `white-rabbit.png` | 4A · Valid is not the same as true: Carroll's senna |
| 9 | `plateau-graph.png` | 4A · Worked example: two mistakes about the standard |

Cut it with

```
python3 scripts/slice-sheet.py decks/images/u04-sheet.jpg public/deck-images/u04 3 3 \
    chicken russell black-swan wells pigeon magnifying-glass ferry white-rabbit plateau-graph
```

Save the sheet as `decks/images/u04-sheet.jpg` before cutting.

## One picture at a time

To redo a single picture, paste this and put that picture's sentence from the
list above in place of the last line:

```
One single sticker-style illustration, centered, on a perfectly flat, solid magenta background (#FF00FF), with a wide empty magenta margin all round. No border, no frame.

Style: clean flat cartoon illustration, bold dark-navy outline of even thickness, simple flat colors with one tone of shading, friendly and slightly humorous, like a modern textbook spot illustration. Warm palette of cream, ochre, terracotta, teal and navy. No magenta, pink or purple anywhere in the illustrations. No drop shadows, no glow, no gradients on the background. No text, letters, numbers or labels anywhere.

The illustration: A black swan with a bright red bill and a white band on its bill, gliding on a calm teal river at dawn, a few reeds at the water's edge.
```

## Sheet 2: lecture 4B

To be added when lecture 4B is written. The outline's wanted list for 4B: David Hume (or an
object standing for him), a sunrise, a jury room. Keep the portrait rule above in mind.
