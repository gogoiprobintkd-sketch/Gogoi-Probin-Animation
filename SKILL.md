---
name: probin-gogoi-styles
description: Make pictures and short animated videos in code in 15 styles - Gamosa, Kutch embroidery, Madhubani, Kani shawl, Warli, Sanjhi, Gond, Tholu Bommalata, Kolam, Parchin Kari, Jaipur blue pottery, Pattachitra, bamboo and cane, rangoli sketch explainer, painted night. Also edits videos - transcribe with Whisper, free AI voice with Kokoro, cut pauses and takes, captions, music, sound effects, checks. Use when the user names one of these styles, wants an animation with an Indian art look, or wants a recording cut, captioned, voiced or mixed.
---

# Probin Gogoi styles

1. Run `node render.mjs list` in this folder. If the user has not chosen, show `gallery/styles.jpg` and `gallery/more.jpg`.
2. Render the nearest existing example with `--frames` and look at it before you write anything.
3. Work in a new file. Vertical story: copy one from `films/`. Wide picture: copy one from `stills/`. Craft close-up: copy one from `craft/`. Drawn explainer: start from `rangoli/`. Night film with people: start from `painted-night/demo.js`.
4. Show the user three or four stills and get a yes before you render a full video.
5. A video needs ffmpeg. Run `ffmpeg -version` first. If it is missing, tell the user what it is, ask if you may install it, and only then run the command from README.md for their system. If the current terminal cannot find it after that, open a new one or set `FFMPEG_PATH` to the program file.
6. Render with `node render.mjs <style> --video`. Add sound with `--audio <file>`.

## Voice, cuts and sound

Tools are in `video/`. Read the guide before the work, not after: `video/MOTION.md` before you animate, `video/EDITING.md` before you cut, `video/SOUND.md` before voice, music or effects.

1. The tools need ffmpeg and `python -m pip install -r video/requirements.txt`. Ask before you install, and say that the models are about 850 MB.
2. Film with a voice: get the voice first (`speak.py`, or the user's recording), run `listen.py`, and time the pictures to the words.
3. Raw recording: `listen.py`, then `edit.py plan`. Read what each piece says, keep the last complete take, show the user the kept lines, then `edit.py cut`.
4. Run `listen.py` again on the cut video before `edit.py captions`. Compare names and numbers with the script.
5. `edit.py mix`, then `edit.py check`. Open the picture sheet and look at it. You cannot hear, so ask the user to listen once.

Never change the user's original files. Use only music and effects whose licence you know.

Rules:
- A frame depends only on its time. Use the seeded `rng`, never `Math.random`.
- Draw new motifs. Do not trace a living artist's work.
- Draw the way the craft is made: stitches follow the shape, weaving fills cells, powder has grains.
- Name the craft tradition in the credits of anything you deliver.
- Add the credit line: "Animation style by Probin Gogoi, made with Claude" (CC BY 4.0).
