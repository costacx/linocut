# Style reference: linocut

What makes a picture read as carved and printed, and the numbers behind it. For the gouges and their parameters, see [`MANUAL.md`](../MANUAL.md). All sizes are in scene units (the picture is 720 x 1280).

## 1. The cuts

**Width.** Each distance has its own gouge. Keep three widths in a picture, and make each one about 1.5 times the one before.

| Gouge | Width | Where |
|---|---|---|
| Fine | 2.5 to 4 | far hills, faces, water in the shade |
| Medium | 4.5 to 7 | sky, bark, fields, clothes |
| Broad | 8 to 14 | foreground, rays, splashes |

**Length.** From 8 to 20 times the width. Shorter cuts read as texture or fur; longer ones, as wind, water or hair.

**Spacing.** The ink left between two cuts is as important as the cut.

| Ink left between cuts | Reads as |
|---|---|
| Half a cut | light |
| One cut | middle tone |
| Two or three cuts | shade |
| No cuts | night, depth, weight |

That is the only way to get a grey here: never by changing the colour of the ink.

**Shapes of a cut.** Five are enough: the long taper (sky, water), the short dash (fur, bark), the scale (leaves, feathers), the blade (grass) and the wedge that shoots out from a point (rays, splashes).

**Ends.** Cuts never stop against an outline. They die a little before it, or run under it. Leave gaps of 3 to 9 between two cuts of the same row, and never line up the gaps of neighbouring rows.

## 2. The direction

Before cutting, draw one arrow for each area. If two areas side by side have the same arrow, turn one of them by at least 30 degrees.

| Subject | The cuts follow |
|---|---|
| Sky | the wind; they open around the sun and the head of the figure |
| Sphere, face, fruit | the curve, like the lines of a globe |
| Cylinder, trunk, arm | the length on the lit side, around it in the shade |
| Ground | the slope; wider and further apart near the viewer |
| Water | horizontal, slightly wavy; they bend around whatever moves in it |
| Fur, feathers | from the head to the tail |
| Cloth | the fall of the folds |
| Light, shouting, speed | straight out from the source |

**Around the figure** leave a band of solid ink, 12 to 20 wide. The cuts of the background end there. It is what separates the figure from a busy sky.

**In movement,** the arrows of a body turn with the body. Place its cuts in the body's own coordinates, along it and across it, and not on the page. [`whale.js`](../assets/whale.js) does this: the grooves and the marks on the back are given from nose to tail, and bend when it swims.

## 3. Black and white

- **Share.** Between 50% and 65% ink. Below that it looks like a pen drawing; above, like a night scene.
- **Three big blacks** and three big whites, seen from far away. If you squint and find only an even grey, join some cuts together and leave other areas alone.
- **White on black, black on white.** Where the figure is dark, put the light cuts behind it, and the other way round. A white belly under a dark back reads at any size.
- **Black grooves on white** are allowed on large light areas: whale bellies, moons, faces. Same taper, same rules.

## 4. The print

| Sign of the press | How much |
|---|---|
| Worn ink: `ink` in `run()` | 0.3 clean, 0.6 normal, 0.9 old plate |
| Paper margin: `margin` in `run()` | 20 to 40; wider for a poster |
| Stray marks across the letters | 1 for every 10 units of width |
| Edge of a shape | a line of 5 to 9, never thinner than the fine gouge |

The wear stays still while the picture moves, because it belongs to the plate and to the paper. If it moves with the figure, it looks like dirt.

**Paper** is warm and never pure white. **Ink** is a warm black and never pure black. Use `PAPER` and `INK` from `stage.js`.

## 5. A second ink

- **One colour,** strong and flat: red, ochre, deep blue or green. No tones, no texture of its own.
- **One or two elements,** under 15% of the picture: the sun and a sail, a scarf, a fruit.
- **Out of register.** Move the colour 3 to 5 units, always in the same direction, so that a sliver of paper or ink shows on one side.
- **Order.** The colour is printed first and the black on top. Black cuts and outlines go over it.
- **On screen** you can show it: first only the red shapes on bare paper, then the black plate.

## 6. Movement

| Move | Speed | Looks right if |
|---|---|---|
| Carving | a whole plate in 2 to 3 s | it follows one tool, from top to bottom |
| Wind, water | redrawn 6 times a second | the cuts bend but stay in their place |
| A figure | 12 poses a second | its outline is firm and its cuts travel with it |
| Change of print | 0.7 s | something covers the picture: a roller, a wave, a sheet |

## 7. Quick test

1. **Squint:** do you see three blacks and three whites?
2. **Arrows:** can you say which way each area is cut?
3. **Ruler:** is there any line of even width that is not an outline?
4. **Halo:** is there ink all around the figure?
5. **Grey:** is there any grey that is not worn ink?
