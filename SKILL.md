---
name: probin-gogoi-styles
description: Make pictures and short animated videos in code in 15 styles - Gamosa, Kutch embroidery, Madhubani, Kani shawl, Warli, Sanjhi, Gond, Tholu Bommalata, Kolam, Parchin Kari, Jaipur blue pottery, Pattachitra, bamboo and cane, rangoli sketch explainer, painted night. Use when the user names one of these styles or wants an animation with an Indian art look.
---

# Probin Gogoi styles

1. Run `node render.mjs list` in this folder. If the user has not chosen, show `gallery/styles.jpg` and `gallery/more.jpg`.
2. Render the nearest existing example with `--frames` and look at it before you write anything.
3. Work in a new file. Vertical story: copy one from `films/`. Wide picture: copy one from `stills/`. Craft close-up: copy one from `craft/`. Drawn explainer: start from `rangoli/`. Night film with people: start from `painted-night/demo.js`.
4. Show the user three or four stills and get a yes before you render a full video.
5. A video needs ffmpeg. Run `ffmpeg -version` first. If it is missing, tell the user what it is, ask if you may install it, and only then run the command from README.md for their system. If the current terminal cannot find it after that, open a new one or set `FFMPEG_PATH` to the program file.
6. Render with `node render.mjs <style> --video`. Add sound with `--audio <file>`.

Rules:
- A frame depends only on its time. Use the seeded `rng`, never `Math.random`.
- Draw new motifs. Do not trace a living artist's work.
- Draw the way the craft is made: stitches follow the shape, weaving fills cells, powder has grains.
- Name the craft tradition in the credits of anything you deliver.
- Add the credit line: "Animation style by Probin Gogoi, made with Claude" (CC BY 4.0).
