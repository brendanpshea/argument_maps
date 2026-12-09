#!/usr/bin/env python3
"""Cut a grid of pictures drawn on solid magenta into separate transparent PNGs.

    python3 scripts/slice-sheet.py decks/images/u01-sheet.jpg public/deck-images/u01 4 4 \
        socrates hemlock-cup ballots megaphone ...

Names go left to right, top to bottom. Each picture is cropped to its own
content and scaled to fit 512 px. Needs Pillow and numpy.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

sheet, out, rows, cols, *names = sys.argv[1:]
rows, cols = int(rows), int(cols)
if len(names) != rows * cols:
    sys.exit(f"expected {rows * cols} names, got {len(names)}")

rgb = np.asarray(Image.open(sheet).convert("RGB")).astype(np.float32)
r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
# How magenta a pixel is: red and blue both well above green.
magenta = np.clip((np.minimum(r, b) - g - 40) / 110, 0, 1)
alpha = 1 - magenta
# Take the magenta cast out of the soft edge pixels that remain.
spill = np.clip(np.minimum(r, b) - g, 0, None) * (alpha < 1)
rgba = np.dstack([r - spill * 0.8, g, b - spill * 0.8, alpha * 255]).clip(0, 255).astype(np.uint8)

h, w = alpha.shape
Path(out).mkdir(parents=True, exist_ok=True)
for i, name in enumerate(names):
    y0, y1 = (i // cols) * h // rows, (i // cols + 1) * h // rows
    x0, x1 = (i % cols) * w // cols, (i % cols + 1) * w // cols
    cell = rgba[y0:y1, x0:x1]
    solid = np.argwhere(cell[..., 3] > 40)
    if not len(solid):
        sys.exit(f"cell {i + 1} ({name}) is empty")
    (top, left), (bottom, right) = solid.min(0), solid.max(0)
    touching = top == 0 or left == 0 or bottom == cell.shape[0] - 1 or right == cell.shape[1] - 1
    img = Image.fromarray(cell[top : bottom + 1, left : right + 1], "RGBA")
    img.thumbnail((512, 512), Image.LANCZOS)
    # 256 colours keep the files small; flat cartoon art loses nothing visible.
    img.quantize(256, method=Image.Quantize.FASTOCTREE).save(Path(out) / f"{name}.png", optimize=True)
    print(f"{name}.png {img.size[0]}x{img.size[1]}" + ("  WARNING: touches the cell edge" if touching else ""))
