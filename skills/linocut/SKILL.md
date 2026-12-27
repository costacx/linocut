---
name: linocut
description: >-
  Builds linocut and woodcut style animations, videos and illustrations in code: a black plate carved with tapered white
  gouge marks that flow around every shape, solid ink, worn print texture and carved lettering, exported as MP4
  (vertical 9:16 or any size). Use when something should look like a linocut, woodcut, block print, relief print,
  engraving or carved black-and-white illustration, or when the user asks for linóleo, linograbado, xilografía or
  grabado. Not for photo filters or for copying a specific print.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.0.0"
---

# Linocut

In a linocut you draw with light. The plate starts **black**, and every cut you make prints white. This skill gives you the gouges (`assets/lino.js`), the press and clock (`assets/stage.js`) and a finished example (`assets/scene.js`). A second one, `assets/whale.js`, prints in two inks and moves a body whose cuts bend with it: start from it for animals, characters and colour.

Answer, and write the lettering, in the user's language.

## The seven rules

1. **Carve, do not outline.** Start from solid ink and take away. A thin black line on white is a pen drawing, not a linocut.
2. **Every mark is a cut**: thin going in, wide in the middle, thin coming out. Never a line of constant width, except the edge of a big shape.
3. **Cuts follow the form.** Sky ripples around the sun, furrows run down the hill, bark climbs the trunk, blades of grass lean with the wind. The direction of the cuts is the drawing.
4. **Leave black alone.** Around a third of the plate should stay uncut. Put solid ink around the character so it stands out.
5. **Change the cut with the material:** long and wavy for sky, scales for leaves, blades for grass, short and straight for walls.
6. **One ink, or two.** Black on warm paper. If the brief needs a second colour, use it flat, on one element.
7. **It was printed by hand.** Specks where the ink did not take, a paper margin, stray marks across the letters. Subtle.

## Steps

1. **Pick a scene with big shapes** and one light source. Decide the direction of the cuts for each area before you code.
2. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's subject: it is a CostaCX example, so change the character, the words and the signature.
3. **Work back to front:** sky, disc, far shapes, near shapes, character with its patch of ink, grass, lettering. Each `block()` hides what is behind it.
4. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5` takes seconds. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
5. **Animate it** (see below).
6. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with sound.
7. **Look at the finished file** before delivering it.

`MANUAL.md` has every gouge, a worked example and ready-made prompts. Read `references/style.md` before choosing widths, directions and a second ink, or when a picture does not look printed yet.

## How it moves

- **It gets carved.** Give each group a `carved` value that goes from 0 to 1, starting at the top of the plate. The example shows the gouge at work.
- **Wind moves the cuts**, not the shapes: pass `time` to `sky`, `grass` and `scales`. Redraw it six times a second (`Math.floor(t * 6) / 6`) so that it looks printed frame by frame.
- **Characters are solid blocks** that turn or slide in one piece. No bending, no fading.
- **Change scene with the roller:** it lays ink from top to bottom and leaves the next print behind.
- Read time only from `t`, and random numbers only from `rnd()` after `reseed()`. Otherwise the cuts jump.

## Before rendering

- [ ] Squint: the big shapes read in pure black and white.
- [ ] The character has black around it.
- [ ] No two areas side by side use the same cut in the same direction.
- [ ] No grey anywhere, apart from the wear of the ink.
- [ ] Lettering is readable and inside the margin.
- [ ] For vertical social video: nothing important against the right edge or in the bottom fifth, except the signature.

## Do not

- Run a photo through a threshold, or fill shapes with parallel lines that ignore their form.
- Reproduce a specific print or an artist's recognisable composition. Use the technique, with the user's own subject.
- Leave "COSTACX", its robot or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium, and ffmpeg. The fonts are included, so it works offline.
