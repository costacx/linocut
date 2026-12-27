# Mini manual

## 1. Make your first linocut

Copy the `assets` folder, and replace `scene.js` with this:

```js
import { run, ramp } from './stage.js';
import { use, block, line, inside, sky, disc, hatch, lettering, at } from './lino.js';

function paint(g, t) {
  use(g);
  const wind = Math.floor(t * 6) / 6;                                   // redraw the cuts six times a second
  // 1. night sky and moon
  sky({ sun: [500, 420, 90], time: wind, y1: 860, carved: ramp(t, 0, 1.2) });
  disc(500, 420, 90, { carved: ramp(t, 0.2, 0.6) });
  // 2. the sea: solid ink, then short flat cuts
  block('M-10 850L730 850L730 1290L-10 1290Z', { rim: 0 });
  hatch(150, [-20, 860, 740, 420], (x, y) => 0.12 * Math.sin(x * 0.03 + y * 0.1 + wind * 3), { len: [40, 130], width: [4, 8], carved: ramp(t, 0.8, 0.8) });
  // 3. a boat that rocks, with ink around it
  at(270, 900, () => {
    block('M-190 -10L190 -10Q160 110 90 120L-100 120Q-170 90 -190 -10Z', { rim: 7 });
    inside('M-190 -10L190 -10Q160 110 90 120L-100 120Q-170 90 -190 -10Z', () => hatch(26, [-190, 10, 380, 100], 0, { len: [60, 140], width: [4, 7], id: 2 }));
    block('M10 -40L10 -390Q180 -230 170 -40Z', { color: '#f3ecdc', edge: '#14120f', rim: 10 });
    line('M-6 -10L-6 -410', 9);
  }, { r: 0.05 * Math.sin(t * 2) });
  lettering('NIGHT SAIL', 360, 210, 140, { carved: ramp(t, 0.1, 0.8) });
}
run({ paint, dur: 4, sounds: [[0.1, 'scratch'], [0.5, 'scratch'], [1, 'scratch'], [1.6, 'wave']] });
```

Look at it: `python3 scripts/capture.py FOLDER sheet 0.6 1.2 3`. Render it: `python3 scripts/capture.py FOLDER video`.

The plate is always 720 wide and 1280 tall, with (0, 0) at the top left. Angles are in radians: 0 cuts to the right, `Math.PI / 2` cuts downwards.

## 2. The gouges

| Tool | What it does |
|---|---|
| `cut(x, y, dir, length, width, {k, color})` | one cut. `dir` is an angle or a function `(x, y) => angle` |
| `block(path, {rim, color, edge})` | solid ink that hides what is behind, with a carved edge |
| `inside(path, fn)` | cuts made in `fn` stay inside the shape |
| `line(path, width, color)` | an even line: masts, wires, edges |
| `sky({sun, time, carved, y0, y1, gap, wave})` | rippling rows that part around the sun |
| `disc(x, y, r, {carved})` · `rays(x, y, r0, r1, {n, time})` | sun or moon · burst of light |
| `hatch(n, [x, y, w, h], dir, {len, width, carved, id})` | loose cuts: water, bark, far hills, cloth |
| `furrows(top, {rows, gap, lean})` | rows running down a slope |
| `scales([[x, y, r], …], {size, time})` | leaves, feathers, fish skin |
| `grass(n, y0, y1, {top, time, wind, size})` | blades, back to front |
| `lettering(text, x, y, size, {carved, font, width})` | carved letters on a slab of ink |
| `at(x, y, fn, {r, s})` | moves, turns or scales a group |
| `reseed(n)` · `rnd()` | random numbers that stay the same from frame to frame |

Every group with `carved` can be engraved little by little: pass `ramp(t, start, length)`.

In `run()`, `ink` sets how worn the print looks: 0 is perfect, 1 is an old plate.

## 3. Choose the cuts

| Material | Cut |
|---|---|
| Sky, smoke, hair | long, wavy, side by side |
| Water | short, flat, wider near the viewer |
| Fields and cloth | rows that follow the fall of the slope |
| Leaves, fur, feathers | scales or short arcs, bright on the lit side only |
| Skin and metal | leave it white, with a few black cuts on the shaded edge |
| Night, doors, shadows | no cuts at all |

## 4. Prompts to copy

**A landscape**
> Use the linocut skill. Make a vertical 8-second video of a lighthouse in a storm. The plate starts black and gets carved from top to bottom. Then the waves move and the beam sweeps the sky. Black and white only.

**A book cover or a label**
> Use the linocut skill. One vertical still for a craft beer label: a hare jumping over a barley field under a full moon, with the name "MIDNIGHT HARE" carved at the top.

**A logo**
> Use the linocut skill. Carve my logo out of a black plate in 5 seconds: the gouge engraves it from left to right, and a roller inks the plate at the end. 1920x1080.

**A story**
> Use the linocut skill. Tell this in three prints of 4 seconds each: a farmer sows, it rains, the field is full of sunflowers. Change from one print to the next with the ink roller.

**With a second ink**
> Use the linocut skill. A fox walking through a snowy forest, black ink, and red only for the fox. 6 seconds, square, loopable.

To correct a result, name the cut: "wider cuts in the sky", "leave the tree darker", "the grass leans the other way", "more black around the fox".

## 5. If it does not look right

| You see | Do this |
|---|---|
| A pen drawing | Start from black. Replace outlines with cuts |
| Grey mush from far away | Fewer, wider cuts, and larger areas of solid ink |
| The character gets lost | Put a `block()` of ink behind it |
| Everything looks the same | Change direction, length or width between neighbours |
| The cuts flicker | Call `reseed(n)` with a fixed number before each group |
