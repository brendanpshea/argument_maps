# Unit 5 image sheet

One 3×3 sheet of nine small illustrations for lectures 5A and 5B, drawn on solid magenta so
the background can be keyed out and each picture dropped on a white slide. The decks show a
dashed placeholder box wherever one of these pictures will go. Seven are placed in the decks;
cells 8 and 9 are spares for the island (the two doors, the famous bun).

Rules for this sheet (the same as units 1 to 4):

- **No portraits on this sheet.** The unit reuses the cartoon heads of Socrates and Semmelweis
  from unit 1. The living people the lectures mention (George W. Bush, Eric Schmidt, Edward
  Snowden, Barack Obama) are never drawn.
- **The islanders are ours.** Candor Island was written for the course, so its people and places
  may be drawn freely. Nothing is drawn from Raymond Smullyan's books or any other puzzle book.
- **No text** anywhere: no letters, numbers or labels (the four cards are blank for this reason;
  the slide prints what is on them).
- **No magenta, pink or purple in the artwork**, or the key will eat it.

## The sheet

Paste the whole block into the image generator as it stands. Ask for a square
image at the largest size offered.

```
A 3x3 grid of nine separate sticker-style illustrations on a perfectly flat, solid magenta background (#FF00FF). Three equal rows and three equal columns, each illustration centered in its own cell with a wide empty magenta margin around it, nothing touching or overlapping a neighboring cell. No grid lines, no borders, no frames.

Style for every cell: clean flat cartoon illustration, bold dark-navy outline of even thickness, simple flat colors with one tone of shading, friendly and slightly humorous, like a modern textbook spot illustration. Warm palette of cream, ochre, terracotta, teal and navy. No magenta, pink or purple anywhere in the illustrations. No drop shadows, no glow, no gradients on the background. No text, letters, numbers or labels anywhere.

Row 1, left to right:
1. A small round island seen from the sea: a striped lighthouse on a rocky point, a little harbor with a ferry at the dock, a market square with a few stalls, and a bakery whose hanging sign is shaped like a big round bun.
2. Two islanders who look exactly alike, standing side by side on a wooden dock: the same straw hat, the same striped shirt, the same friendly smile, each with one hand raised in greeting.
3. Two hands shaking over a stack of cardboard moving boxes, with a flat square pizza box resting on top of the stack.

Row 2, left to right:
4. Four blank cream-colored cards lying in a neat row on a wooden table, seen from above, with a hand reaching in to turn over the card at one end.
5. A long curving row of upright dominoes with blank faces, the first one tipping over onto the second.
6. The head of a bull seen from the front, calm and a little comical, with two long curved horns and a clear open space between them.

Row 3, left to right:
7. Two men in ancient Greek robes talking on the stone steps of a columned court building: one older, bald and snub-nosed with a short beard, listening with a raised eyebrow; one younger, with a neat beard, speaking confidently with one hand raised.
8. Two plain wooden doors side by side in a stone wall, each with a blank wooden sign nailed to it, and a small goat peering around the edge of the right-hand door.
9. A large, glossy round bun on a blue-and-white plate, with a curl of steam rising from it.
```

## Cutting the sheet

Save the sheet as `decks/images/u05-sheet.jpg`, then cut it:

```
python3 scripts/slice-sheet.py decks/images/u05-sheet.jpg public/deck-images/u05 3 3 \
    island look-alikes promise four-cards dominoes bull-horns euthyphro-steps two-doors famous-bun
```

Then, in each deck, replace the `IMAGE:` line with a sticker line (the alt text is the
first half of the `IMAGE:` line).

| Cell | File name | Used on |
|---|---|---|
| 1 | `island.png` | 5A · Welcome to Candor Island |
| 2 | `look-alikes.png` | 5A · "Suppose…": how the puzzle is solved |
| 3 | `promise.png` | 5A · IF…THEN: a promise |
| 4 | `four-cards.png` | 5A · Four cards |
| 5 | `dominoes.png` | 5B · A chain is only as good as its links |
| 6 | `bull-horns.png` | 5B · Two ways to answer a dilemma |
| 7 | `euthyphro-steps.png` | 5B · The Euthyphro: the setting |
| 8 | `two-doors.png` | spare (5B · Two doors) |
| 9 | `famous-bun.png` | spare |

## One picture at a time

To redo a single picture, paste this and put that picture's sentence from the
list above in place of the last line:

```
One single sticker-style illustration, centered, on a perfectly flat, solid magenta background (#FF00FF), with a wide empty magenta margin all round. No border, no frame.

Style: clean flat cartoon illustration, bold dark-navy outline of even thickness, simple flat colors with one tone of shading, friendly and slightly humorous, like a modern textbook spot illustration. Warm palette of cream, ochre, terracotta, teal and navy. No magenta, pink or purple anywhere in the illustrations. No drop shadows, no glow, no gradients on the background. No text, letters, numbers or labels anywhere.

The illustration: A small round island seen from the sea: a striped lighthouse on a rocky point, a little harbor with a ferry at the dock, a market square with a few stalls, and a bakery whose hanging sign is shaped like a big round bun.
```
