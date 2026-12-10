# Flipville pixel-art asset library (v1)

Style locked to `style-test/street-pixel.jpg` (the chosen street, recovered from the street mock-up generated earlier today) and `style-test/4-pixel.jpg`, both passed as `reference_image_paths` on every generation call (house retries added the earlier stage of the same house as a third reference).

- Assets: **43** sprites/tiles in `px/` (15 houses, 8 portraits, 9 props, 3 backdrop/tiles, 8 icons)
- **Total size of `px/`: 591,806 bytes (577.9 KB)**
- `preview/` (4x NEAREST previews): 794,130 bytes; `raw/` (unprocessed generations, JPG as saved by the generator): 10,468,745 bytes
- All px PNGs are RGBA, 1-bit alpha, at most 32 colours each (no dithering)
- Proofs: `contact-sheet.png`, `mock-town.png` (390x844 phone mock), `mock-street-all15.png` (all 15 houses on one street)

## Exact style prompt prefix (paste before every new sprite subject)

```
Retro 16-bit isometric pixel art game sprite, 3/4 isometric view, sun from upper left with soft shading on the right sides, crisp visible chunky pixels with no anti-aliasing or blur, limited warm desert palette (terracotta red roof tiles, sand beige stucco, dusty brown dirt, muted cactus green, sunset orange and violet accents), dark outlines on shapes, centered with generous margin, on a flat solid pure #FF00FF magenta background with no shadow on the background, no text, no border. SUBJECT: <subject>
```

Variants used:
- Houses: `SUBJECT: <house type> on its own small isometric diamond-shaped <dirt|gravel> lot tile, <TRASHED|REHAB|DONE> stage: <stage details>`. Stage details: trashed = boarded windows, dead weeds, junk, broken fence; rehab = scaffolding on one wall, green dumpster full of debris, tiny worker in orange vest and yellow hard hat, half-painted; done = fresh paint, landscaping. For consistency add "the SAME house as in the third reference image" and pass the trashed sprite as a third reference.
- Portraits: replace the first sentence with `Retro 16-bit pixel art character bust portrait, front-facing, head and shoulders, same crisp chunky pixel style, sun from upper left, limited warm desert palette with dark outlines, centered with margin, on a flat solid pure #FF00FF magenta background, no text, no border.` (say "plain cap with NO logo and NO writing" for Hal).
- Props: `Retro 16-bit isometric pixel art game prop sprite, 3/4 isometric view, sun from upper left, crisp visible chunky pixels with no anti-aliasing, limited warm desert palette, dark outlines, centered with generous margin, on a flat solid pure #FF00FF magenta background, no text.`
- Icons: `Retro 16-bit pixel art UI icon, small and bold, crisp chunky pixels with no anti-aliasing, thick dark outline, limited warm palette, sun from upper left, centered filling about 70 percent of the frame, on a flat solid pure #FF00FF magenta background, no text, no letters, no numbers, no brand logos.`
- Tiles: `straight flat top-down orthographic view ... seamless tileable ...` (no magenta; skew into iso in code).

Reference images on every call: `/workspace/games/flipville/style-test/street-pixel.jpg`, `/workspace/games/flipville/style-test/4-pixel.jpg`.

## Processing (tools/process.py, Pillow + numpy + scipy)

1. Key: background colour sampled from the image border; any pixel within 16 degrees hue of it (sat > 0.45) or close in RGB becomes transparent, including enclosed pockets (fence gaps, under arms). Tiny islands and tiny holes cleaned.
2. Fringe: alpha eroded 1px, then a despill pass removes the magenta excess (min(R,B) - G) from the 3px ring inside the edge.
3. Trim to content, then snap to the art grid by block median (the generator's pixels are not perfectly grid-aligned, so a plain NEAREST sample picked up noise; median of the block core gives clean single pixels). Block sizes: houses 6x (about 165px wide), portraits 8x, props 11-16x (so their pixel size matches props drawn inside the house lots), icons 13-16x (about 48px), backdrop 4x, tiles 8x.
4. Quantise to at most 32 colours (median cut, no dither), binary alpha, crop to the alpha box.
5. Roads are cropped to the seam-matched width; ground is blended seamless with an ordered dither.
6. A leftover-magenta scan over all px PNGs found none (the plum gown on life-kid and the pink sky in backdrop-sky are real art colours).

## Files

### Houses (5 neighborhoods x 3 stages)

| file | pixel size | bytes | retries | notes |
|---|---|---|---|---|
| px/house-rustbelt-trashed.png | 163x118 | 23,118 | 0 |  |
| px/house-rustbelt-rehab.png | 163x118 | 23,354 | 1 |  |
| px/house-rustbelt-done.png | 162x116 | 22,861 | 1 |  |
| px/house-willow-trashed.png | 166x112 | 23,294 | 1 |  |
| px/house-willow-rehab.png | 166x112 | 22,671 | 2 | retry 2 (retry 1 had a red tile roof that did not match the brown shingle roof) |
| px/house-willow-done.png | 166x112 | 21,651 | 1 |  |
| px/house-maple-trashed.png | 167x136 | 31,867 | 0 |  |
| px/house-maple-rehab.png | 159x146 | 28,292 | 0 |  |
| px/house-maple-done.png | 165x143 | 25,145 | 0 |  |
| px/house-lakeside-trashed.png | 167x125 | 24,915 | 0 |  |
| px/house-lakeside-rehab.png | 168x139 | 26,812 | 0 |  |
| px/house-lakeside-done.png | 164x140 | 21,565 | 0 |  |
| px/house-crown-trashed.png | 165x121 | 27,794 | 0 |  |
| px/house-crown-rehab.png | 165x121 | 26,935 | 1 | retry 1 used the trashed sprite as an extra reference |
| px/house-crown-done.png | 165x122 | 28,688 | 1 | REGENERATED: now the same two-level flat-roof desert-modern building, rooftop box, porch and fenced diamond lot as crown-trashed/rehab, finished (fresh stucco, clean glass, clean desert landscaping). A small dark square planter near the front is the only oddity. |

### Characters (busts)

| file | pixel size | bytes | retries | notes |
|---|---|---|---|---|
| px/hal-happy.png | 93x114 | 10,998 | 0 |  |
| px/hal-worried.png | 102x116 | 14,959 | 0 |  |
| px/hal-proud.png | 97x121 | 13,460 | 0 |  |
| px/hal-facepalm.png | 108x107 | 14,032 | 1 | retry 1 (first one had the word HAL on the cap) |
| px/life-doctor.png | 81x112 | 8,976 | 0 |  |
| px/life-contractor.png | 105x116 | 13,137 | 0 |  |
| px/life-agent.png | 99x113 | 10,733 | 0 |  |
| px/life-kid.png | 118x122 | 12,497 | 0 |  |

### Props

| file | pixel size | bytes | retries | notes |
|---|---|---|---|---|
| px/prop-palm.png | 30x73 | 2,502 | 0 |  |
| px/prop-saguaro.png | 32x56 | 2,558 | 0 |  |
| px/prop-car.png | 56x35 | 3,110 | 0 | long axis runs up-right (iso y-axis); mock-town mirrors it to follow a down-right road |
| px/prop-dumpster.png | 51x44 | 4,111 | 0 |  |
| px/prop-worker.png | 21x34 | 1,431 | 0 |  |
| px/prop-sold-sign.png | 32x58 | 2,662 | 0 | contains the word SOLD (allowed) |
| px/prop-lock-badge.png | 42x45 | 3,404 | 0 |  |
| px/prop-coin.png | 38x40 | 2,826 | 0 |  |
| px/prop-for-sale-sign.png | 30x55 | 1,628 | 0 |  |

### Backdrop and tiles

| file | pixel size | bytes | retries | notes |
|---|---|---|---|---|
| px/backdrop-sky.png | 320x180 | 20,955 | 2 | REGENERATED with 2 real Camelback photos as references (ref/Camelback_Mountain.jpg, ref/Camelback_Mountain_2.jpg). Mountain reads as a reclining camel: lower rounded ridge on the left, big hump centre-right. A first attempt this round drew a literal camel and was discarded. No ground. |
| px/tile-road.png | 137x90 | 12,814 | 0 | flat top-down strip, seam-matched crop (137 wide); mock-town shears it into the iso plane |
| px/tile-ground.png | 128x128 | 36,567 | 0 | flat top-down texture, made seamless with an ordered-dither blend |

### UI icons

| file | pixel size | bytes | retries | notes |
|---|---|---|---|---|
| px/icon-cash.png | 49x45 | 3,829 | 0 |  |
| px/icon-credit.png | 51x40 | 1,400 | 1 | retry 1 (first one had a Mastercard-style logo) |
| px/icon-star.png | 47x48 | 1,723 | 0 |  |
| px/icon-clock.png | 42x48 | 2,238 | 0 |  |
| px/icon-house.png | 48x49 | 1,787 | 1 | retry 1 (first came back as a full lot with scaffolding) |
| px/icon-bank.png | 47x45 | 3,494 | 0 |  |
| px/icon-book.png | 49x47 | 2,582 | 0 |  |
| px/icon-hammer.png | 38x49 | 2,431 | 0 |  |

## Known off-style / caveats

- **house-crown**: fixed. crown-done was regenerated to match trashed/rehab (two-level flat-roof modern, same lot).
- **Reference-house bias**: the maple and lakeside sprites (and willow rehab/done to a lesser degree) grew out of the reference house, so several lots share the same palm and saguaro baked in. They read as one family, but there is less variety between neighborhoods than the brief hoped for.
- **Props**: pixel size is about 2x chunkier than the house art (blocks of 11-16 source px vs 6), chosen so they match props inside the lots. Standalone palm/saguaro are in the library as separate sprites.
- **Tiles**: the road and ground are flat top-down textures, not isometric. The road is sheared in code; the car must be mirrored for a down-right road.
- **Backdrop**: regenerated from real Camelback photos. Silhouette is camel-like (low rounded ridge left, big hump right) but smoother/rounder than the real jagged ridgeline.
- **prop-car**: not regenerated; it faces up-right, so mirror it horizontally when the road runs down-right.
- Lighting (upper left) is baked into every sprite; do not mirror sprites except the car.

## Scripts

`tools/process.py` (key, snap, quantise, seamless), `tools/contact.py`, `tools/mock.py`, `tools/mock_full.py`. Run from the `assets` folder with `/workspace/flipville-venv/bin/python tools/<script>.py` (venv has scipy). `tools/_map.py` maps each asset name to the generator output it was made from.
