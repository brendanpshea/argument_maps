# Unit 5 image sheet

One 3×3 sheet of nine small illustrations for lectures 5A and 5B, drawn on solid magenta so
the background can be keyed out and each picture dropped on a white slide. The decks show a
dashed placeholder box wherever one of these pictures will go.

Rules for this sheet (the same as units 1 to 4):

- **No portraits on this sheet.** The unit's quoted voices are either living (Cahn, Snowden,
  Schmidt, Bush) or recently dead (Thatcher, Cochran), so none is drawn. The two figures in
  cell 8 are generic ancient Greeks; Socrates already has a sticker from unit 1.
- **No characters from films or books in copyright.** Unit 5's practice arguments are set in
  *Avatar: The Last Airbender*, *Percy Jackson*, *Encanto* and *Frozen*. Nothing may be drawn
  from any of them.
- **No text** anywhere: no letters, numbers or labels.
- **No magenta, pink or purple in the artwork**, or the key will eat it.

## The sheet

Paste the whole block into the image generator as it stands. Ask for a square
image at the largest size offered.

```
A 3x3 grid of nine separate sticker-style illustrations on a perfectly flat, solid magenta background (#FF00FF). Three equal rows and three equal columns, each illustration centered in its own cell with a wide empty magenta margin around it, nothing touching or overlapping a neighboring cell. No grid lines, no borders, no frames.

Style for every cell: clean flat cartoon illustration, bold dark-navy outline of even thickness, simple flat colors with one tone of shading, friendly and slightly humorous, like a modern textbook spot illustration. Warm palette of cream, ochre, terracotta, teal and navy. No magenta, pink or purple anywhere in the illustrations. No drop shadows, no glow, no gradients on the background. No text, letters, numbers or labels anywhere.

Row 1, left to right:
1. A single dark brown leather glove lying palm-down on a plain wooden table.
2. Two hands shaking in a friendly handshake above a dinner plate with a knife and fork, a yellow pencil lying beside the plate.
3. A set of car keys on a ring, lying on a kitchen table beside a sheet of paper with one large check mark on it (no writing on the paper).

Row 2, left to right:
4. A wooden ballot box with a folded paper ballot dropping into the slot on its top.
5. A friendly brown-and-white dairy cow standing in a small patch of grass, looking at the viewer, with a bell on a collar.
6. A country road that forks into two wide paths, each with a blank wooden signpost, and a third, narrower footpath running off between them with no signpost.

Row 3, left to right:
7. A long curving row of cream-colored dominoes standing on end, the first one tipping over onto the second. The dominoes are blank, with no dots.
8. Two men in ancient Greek robes talking on the stone steps of a building with tall columns: one older, bald and snub-nosed with a short beard, listening; one younger and confident, gesturing as he speaks.
9. The head of a bull seen from the front, with two long curved horns and a clear open space between them, a calm expression.
```

## Where each picture goes

Cells are numbered left to right, top to bottom. Save each cut-out under
`public/deck-images/u05/` with the file name given, then replace the slide's
`IMAGE:` line with
`<img class="sticker" src="deck-images/u05/NAME.png" alt="…">` (the alt text is the
first half of the `IMAGE:` line).

| Cell | File name | Used on |
|---|---|---|
| 1 | `glove.png` | 5A · An "if" can hide a whole argument |
| 2 | `promise-handshake.png` | 5A · List the cases |
| 3 | `car-keys.png` | 5A · Worked example: necessary is not sufficient |
| 4 | `ballot-box.png` | 5A · Cahn on voting |
| 5 | `bessie-cow.png` | 5A · Two methods, one counterexample (no placeholder yet: to be placed) |
| 6 | `fork-third-path.png` | 5B · A false dilemma |
| 7 | `dominoes.png` | 5B · Eisenhower's dominoes |
| 8 | `euthyphro-steps.png` | 5B · The Euthyphro: the setting |
| 9 | `bull-horns.png` | 5B · Two ways to answer a dilemma |

Cut it with

```
python3 scripts/slice-sheet.py decks/images/u05-sheet.jpg public/deck-images/u05 3 3 \
    glove promise-handshake car-keys ballot-box bessie-cow fork-third-path dominoes euthyphro-steps bull-horns
```
