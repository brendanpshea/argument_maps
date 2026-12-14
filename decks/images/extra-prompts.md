# Extra picture sheet for units 1 to 3

One 3×3 sheet that fills the gaps left by the unit sheets:

- **Portraits that are not of white men.** Until now the only women drawn were Ada Lovelace and
  Julian of Norwich, and nobody drawn was Black. This sheet adds six people who speak in
  lectures 1A to 3B.
- **A modern android.** The boxy toy robot on 3B's opening slide is wrong for an android officer
  on trial. Two cells replace it.
- **One object** for a slide in 1B that has no picture.

Rules (the same as every sheet):

- **Only the long dead are drawn.** The most recent is Martin Luther King Jr., who died in 1968.
- **No character from a film or television show.** The android is an invented design. It must
  not look like Data from *Star Trek* (no pale gold skin, yellow eyes, slicked-back black hair or
  Starfleet uniform) or like any other screen character.
- **No text** anywhere: no letters, numbers, logos or labels.
- **No magenta, pink or purple in the artwork**, or the key will eat it.

Paste the whole block into the image generator as it stands. Ask for a square image at the
largest size offered.

```
A 3x3 grid of nine separate sticker-style illustrations on a perfectly flat, solid magenta background (#FF00FF). Three equal rows and three equal columns, each illustration centered in its own cell with a wide empty magenta margin around it, nothing touching or overlapping a neighboring cell. No grid lines, no borders, no frames.

Style for every cell: clean flat cartoon illustration, bold dark-navy outline of even thickness, simple flat colors with one tone of shading, friendly and dignified, like a modern textbook spot illustration. Warm palette of cream, ochre, terracotta, teal and navy. Portraits are respectful likenesses, not caricatures, with natural skin tones. No magenta, pink or purple anywhere in the illustrations. No drop shadows, no glow, no gradients on the background. No text, letters, numbers, logos or labels anywhere.

Row 1, left to right:
1. Cartoon head and shoulders of Sojourner Truth, the nineteenth-century Black American abolitionist and speaker, in her sixties: dark brown skin, a strong calm face, small oval wire-rimmed glasses, a white cotton cap covering her hair, a white shawl over a plain dark dress.
2. Cartoon head and shoulders of Frederick Douglass, the nineteenth-century Black American writer and speaker, in his fifties: brown skin, a full mane of swept-back graying hair, a graying beard and moustache, a serious direct gaze, a dark frock coat, waistcoat and white shirt with a dark bow tie.
3. Cartoon head and shoulders of Martin Luther King Jr., the American civil rights leader, in his thirties: brown skin, short black hair, a neat thin moustache, a thoughtful expression, a dark suit, white shirt and narrow dark tie.

Row 2, left to right:
4. Cartoon head and shoulders of Susan B. Anthony, the nineteenth-century American campaigner for women's right to vote, in her sixties: gray hair parted in the middle and drawn back into a bun, small wire-rimmed glasses, a firm kindly expression, a dark high-necked dress with a white lace collar and a small brooch.
5. Cartoon head and shoulders of Mary Wollstonecraft, the eighteenth-century English writer, in her thirties: loose auburn-brown curls under a soft dark hat, a direct thoughtful gaze, a plain dark gown with a white muslin kerchief crossed at the neck, in the style of a 1790s portrait.
6. Cartoon head and shoulders of Princess Elisabeth of Bohemia, the seventeenth-century philosopher, in her twenties: dark brown hair in loose ringlets at the sides of her face, a thoughtful, slightly amused expression, a single-strand pearl necklace, a dark teal satin gown with a wide neckline and a white lace collar, in the style of a 1640s Dutch court portrait.

Row 3, left to right:
7. A modern humanoid android of an original, invented design, not resembling any film or television character, sitting upright and composed in a plain wooden witness chair with its hands folded in its lap: realistic adult human proportions, a smooth, hairless head, a calm human-like face in pale silver-gray synthetic skin with fine seam lines along the jaw and neck, a plain dark teal jumpsuit with no badge or insignia.
8. Close head-and-shoulders portrait of the same kind of modern humanoid android, of an original, invented design, in three-quarter view: smooth pale silver-gray synthetic skin, a calm, thoughtful, human-like face, fine seam lines along the jaw, and one small open panel at the temple showing neat circuitry inside. Plain dark teal collar, no badge or insignia.
9. An orange basketball resting beside a tall gold championship trophy cup on a small wooden base. No lettering or logos on either.
```

| Cell | File name | Goes on |
|---|---|---|
| 1 | `truth.png` | 2B · Sojourner Truth, 1851 |
| 2 | `douglass.png` | 2A · Try it: find the intermediate conclusion |
| 3 | `king.png` | 1A · Worked example: no indicator words |
| 4 | `anthony.png` | 2A · Worked example: Susan B. Anthony on citizens (shown in the chapter and PDF; on the slide the map takes the room) |
| 5 | `wollstonecraft.png` | 3B · Mary Wollstonecraft, 1792 |
| 6 | `elisabeth.png` | 3A · Try it: objections from philosophers |
| 7 | `android-witness.png` | 3B · The hearing on Data (replaces `u03/robot-witness.png`) |
| 8 | `android-face.png` | 3B · Your activity: Where does the objection land? |
| 9 | `basketball-trophy.png` | 1B · Worked example: one player, two jobs |

Save the sheet as `decks/images/extra-sheet.jpg`, then cut it with

```
python3 scripts/slice-sheet.py decks/images/extra-sheet.jpg public/deck-images/extra 3 3 \
    truth douglass king anthony wollstonecraft elisabeth android-witness android-face basketball-trophy
```

Each slide named above already holds an `IMAGE:` placeholder for its picture (cell 7 replaces
an existing sticker). Replace the placeholder with
`<img class="sticker" src="deck-images/extra/NAME.png" alt="…">`.

## One picture at a time

To redo a single picture, paste this and put that picture's sentence from the list above in
place of the last line:

```
One single sticker-style illustration, centered, on a perfectly flat, solid magenta background (#FF00FF), with a wide empty magenta margin all round. No border, no frame.

Style: clean flat cartoon illustration, bold dark-navy outline of even thickness, simple flat colors with one tone of shading, friendly and dignified, like a modern textbook spot illustration. Warm palette of cream, ochre, terracotta, teal and navy. Portraits are respectful likenesses, not caricatures, with natural skin tones. No magenta, pink or purple anywhere in the illustration. No drop shadows, no glow, no gradients on the background. No text, letters, numbers, logos or labels anywhere.

The illustration: Cartoon head and shoulders of Sojourner Truth, the nineteenth-century Black American abolitionist and speaker, in her sixties: dark brown skin, a strong calm face, small oval wire-rimmed glasses, a white cotton cap covering her hair, a white shawl over a plain dark dress.
```
