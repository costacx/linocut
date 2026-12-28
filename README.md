# Linocut

**A linocut animation skill for AI agents.** Black ink, carved white lines that flow around every shape, and handmade print texture. All in code: no image generator, no filter, no footage.

<p align="center"><a href="https://skillshubmcp.com/en/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-en.jpg" width="800" alt="SkillsHub MCP: Claude skills for making videos. Styles, skills and tools to create, animate and edit"></a></p>

<p align="center"><b>Looking for many more styles?</b> Visit <a href="https://skillshubmcp.com/en/skill/videos/">SkillsHub MCP</a>: visual styles, skills and tools to create, animate and edit videos with Claude, each one with its own page.</p>

<p align="center"><img src="media/demo.webp" width="300" alt="A gouge carves a black plate into a village, a tree and a big sun; the wind blows, a robot waves, and a roller inks the next print"></p>

<p align="center"><a href="media/demo.mp4">Watch the full video with sound</a></p>

<p align="center"><img src="media/storyboard.jpg" width="800" alt="Ten frames of the example video"></p>

The storyboard reads from left to right, top row first. The plate starts black. The gouge opens the title, the sun and the sky, then the village and the tree, and works its way down to the grass. Once the print is finished the wind takes over: the sky ripples, the grass leans and leaves fly off the tree. In the second row a roller lays fresh ink from top to bottom, and the next print is carved out of it for the signature.

## Install

```bash
npx skills add costacx/linocut
```

Or copy `skills/linocut/` into your agent's skills folder. In the Claude app, zip that folder and upload it as a skill.

## Ask for it

> Use the linocut skill. Make a vertical 8-second video of a lighthouse in a storm. The plate starts black and gets carved from top to bottom. Then the waves move and the beam sweeps the sky. Black and white only.

> Use the linocut skill. One vertical still for a craft beer label: a hare jumping over a barley field under a full moon, with the name "MIDNIGHT HARE" carved at the top.

More prompts, and a step-by-step guide, in the [mini manual](skills/linocut/MANUAL.md). Widths, directions and print texture are in the [style reference](skills/linocut/references/style.md).

## How a print is built

<p align="center"><img src="media/build-up.jpg" width="700" alt="An owl in six numbered steps, from a faint drawing on a black plate to a finished print with red eyes"></p>

1. Draw the big shapes on a solid black plate.
2. Clear the edges and the few areas that stay white. Everything else is still ink.
3. Cut the long textures: feathers run down the wings, grain runs along the branch.
4. Change the cut for each material: scales on the chest, short rays around the eyes.
5. Carve the background so that it flows around the figure, and leave a band of ink between them.
6. Print a second colour, flat and slightly out of register. One element is enough.

## What it does

- **It carves instead of drawing.** The plate starts black, and each mark goes in thin, opens up and comes out thin.
- **Cuts that follow the form.** The sky parts around the sun, furrows run down the hill, and leaves become scales.
- **You can watch it being made**, with a gouge at work and an ink roller that changes the scene.
- **Wind** that moves the cuts of the sky, the grass and the leaves.
- **Carved lettering**, with stray gouge marks.
- **Print texture:** worn ink, warm paper and a margin.
- **MP4 export** in any size, with simple synthesised sounds.

## Frames

| | | |
|---|---|---|
| ![The gouge carving the hill and the tree](media/frame-1.jpg) | ![The finished landscape with leaves in the wind](media/frame-2.jpg) | ![The signature print, with rays of light](media/frame-3.jpg) |

## Second example: Deep Sea

<p align="center"><img src="media/whale.webp" width="300" alt="A linocut in black and red: a whale swims under a small boat with a red sail, dives, and leaps out of the sea in front of a red moon"></p>

<p align="center"><a href="media/whale.mp4">Watch the full video with sound</a></p>

The same gouges, with a second ink and another way to move. The red is printed first, alone on the paper, and the black plate lands on top. Then nothing is carved on screen: the whale follows a path, and its grooves bend with its body when it turns, dives and leaps. At the end the sea rises over the picture and brings the signature.

| | | |
|---|---|---|
| ![The black plate covering the red one](media/whale-frame-1.jpg) | ![The whale diving, with its cuts following its body](media/whale-frame-2.jpg) | ![The leap in front of the red moon](media/whale-frame-3.jpg) |

All ten moments are in its [storyboard](media/whale-storyboard.jpg), and the code is in [`whale.js`](skills/linocut/assets/whale.js).

## Try it without an agent

You need Python, Chrome and ffmpeg.

```bash
pip install -r skills/linocut/scripts/requirements.txt
python3 skills/linocut/scripts/capture.py skills/linocut/assets sheet   # contact sheet
python3 skills/linocut/scripts/capture.py skills/linocut/assets video   # 1080x1920 MP4
```

For the second example, the whale in two inks, add `--page whale.html` to either command.

To play it live, run `python3 -m http.server -d skills/linocut/assets` and open `http://localhost:8000`.

## More animation skills

| Skill | Look |
|---|---|
| [claymation](https://github.com/costacx/claymation) | plasticine sculpted by hand, fingerprints included |
| [cubism](https://github.com/costacx/cubism) | front and profile at once, in bold colour planes |
| [pixel-art](https://github.com/costacx/pixel-art) | a true 180x320 grid, dithering and sprites |
| [needle-felting](https://github.com/costacx/needle-felting) | soft wool, fuzzy edges and felt leaves |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com). Same family: [cubism](https://github.com/costacx/cubism) and [claymation](https://github.com/costacx/claymation).

MIT licensed. See [NOTICE](NOTICE.md) for the fonts and the CostaCX brand.

## ¿Hablas español?

<p align="center"><a href="https://skillshubmcp.com/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-es.jpg" width="800" alt="SkillsHub MCP: skills de Claude para hacer vídeos. Estilos, skills y herramientas para crear, animar y editar"></a></p>

<p align="center"><b>¿Buscas muchos más estilos?</b> Entra en <a href="https://skillshubmcp.com/skill/videos/">SkillsHub MCP</a>: estilos visuales, skills y herramientas para crear, animar y editar vídeos con Claude, cada uno con su ficha.</p>
