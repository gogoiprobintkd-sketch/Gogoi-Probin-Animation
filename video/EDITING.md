# Editing: from raw recording to finished video

## The order

```sh
python video/listen.py talk.mp4 --script script.txt      # every word with its time
python video/edit.py plan talk.mp4                       # the good parts, as a list
#   read talk.cuts.json, choose takes, change the list
python video/edit.py cut talk.cuts.json --out cut.mp4 --punch 1.08
python video/listen.py cut.mp4                           # the times changed, so listen again
python video/edit.py captions cut.mp4 --key "free,today" --out cap.mp4
python video/edit.py mix cap.mp4 --music song.mp3 --sfx pop.wav@2.4 --out final.mp4
python video/edit.py check final.mp4
```

Pictures first, sound last: every cut changes the times of the music and the effects.

## The list of cuts

```json
{
 "fps": 30, "size": [1080, 1920],
 "pieces": [
  {"clip": "C:/videos/talk.mp4", "from": 3.2, "to": 7.85, "zoom": 1, "says": "Welcome to this film"},
  {"clip": "C:/videos/talk2.mp4", "from": 0.4, "to": 5.1, "zoom": 1.1}
 ],
 "over": [
  {"clip": "C:/videos/screen.mp4", "from": 12, "at": 2.0, "to": 4.5}
 ]
}
```

- `pieces` play one after the other, from any number of clips, in any order.
- `over` shows another video or a picture while the voice goes on. `at` and `to` are times in the finished video, `from` is where that clip starts.
- `zoom` 1.1 comes 10% closer.

## Choosing takes

People repeat a line until they like it, so the **last complete take** is usually the best. Read `says`:

1. Two pieces say the same line: keep one. Full sentence first, then energy, then clear speech.
2. Drop false starts, "one more time", and talk to the camera person or to the AI.
3. What was really said wins over the written script. Never join half words into a sentence the person did not say.
4. Show the user the list of kept lines before a long edit.

## When to cut

- **On the voice**: just before a word starts, never inside one. `plan` leaves 0.3 seconds of quiet at each cut. For a fast Short use `--keep 0.16`, for a calm story `--keep 0.5`.
- **Dead space**: pauses over 0.6 seconds go. Keep one on purpose before a surprise or after a joke.
- **On movement**: cut while a hand or an object moves, and let the next picture carry on in the same direction.
- **On a new thought**: new idea, new picture. If nothing new is said, do not cut only for speed.
- **Length of a picture**: 1.5 to 3 seconds in a Short, 3 to 7 in a longer video. Mix short and long.

## Which cut

| Cut | What it is | How here |
|---|---|---|
| Hard cut | One picture, then the next. Right nine times out of ten | two `pieces` |
| Jump cut | The same person, with time taken out | `plan`, then `cut --punch 1.08` so that it looks meant |
| Cutaway | The voice goes on, the picture shows the thing | `over` |
| J cut | You hear the next person before you see them | `over` with the old picture, across the start of the next piece |
| L cut | You see the next thing while the last voice goes on | `over` with the next picture, across the end of the piece |
| Match cut | Same shape or movement on both sides | choose `to` and the next `from` by looking at frames |

Fades mean that time has passed. Spins, glitches and page turns only say "I found an effect".

## A shape that holds people

1. **0 to 2 seconds**: the result or the question, already moving. No greeting, no logo.
2. **Promise**: what they will have at the end.
3. **Steps**: one idea each, and show it while you say it.
4. **Payoff**: the finished thing, on screen long enough to enjoy.
5. **End** at once. One request at most.

## Captions

- 1 to 3 words at a time in a Short, `--group 2`. Whole lines from the `.srt` file for long videos.
- Same place the whole time, away from mouths and from the bottom 20%: `--y 0.66`.
- One colour for the one word that matters, `--key`.
- Read every caption once. Whisper mishears names, numbers and mixed Hindi and English. Correct the words in the `.words.json` file and run `captions` again.
- The font in this folder has Latin letters only. For Hindi letters give the name of a font on your computer: `--font "Nirmala UI"`.

## Before you send it

`check` lists black pictures, still pictures, silence and loudness, and makes a sheet of 16 frames. Then:

- Watch it once with sound and once without.
- Look at the first frame. It is also the cover in many apps.
- Watch the lips at the start, in the middle and at the end.
- See it on a phone.
