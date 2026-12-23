# Sound: voice, music and effects

People forgive a simple picture. They leave when they cannot understand the voice.

## Voice

**Your own voice** is best. Quiet room, phone or microphone one hand away, soft things around you.

**AI voice**, free and on your own computer:

```sh
python video/speak.py --voices
python video/speak.py script.txt --voice hf_beta --speed 0.9 --out voice.wav
```

- Hindi: `hf_alpha`, `hf_beta`, `hm_omega`, `hm_psi`. English: `af_heart` is a good start.
- Write Hindi in Hindi letters for the voice, also when the captions are in Roman letters.
- One thought in each line. A single short word sounds weak, so put it inside a sentence.
- Write numbers as words. Respell what comes out wrong.
- Listen with `listen.py` afterwards: if Whisper writes another word, people may hear another word too.
- Say that it is an AI voice where that matters. Never copy a real person's voice without their yes.

## Music

- It carries the mood and stays under the voice. `mix` sets it to -26 LUFS and lowers it more while somebody speaks. Too loud: `--music-level -30`. No voice in the video: `--music-level -16`.
- Start a section, a cut or a big move on a beat.
- No singing under speech.
- Stopping the music for one second is stronger than any effect.

## Effects

- Only for things that happen on screen: a click, a door, a splash. The sound belongs on the frame where it touches.
- Real recordings for real things. Typing, paper and water made by code sound false.
- Quieter than you think: `--sfx click.wav@2.4,-14` means at 2.4 seconds, 14 dB down.
- Not on every caption and not on every cut.

## Loudness

`mix` brings the film to about -14 LUFS with peaks under -1 dB, which suits YouTube, Instagram and most apps.

## What you may use

Before you publish, know where every sound comes from. [Freesound](https://freesound.org) and [Openverse](https://openverse.org) show a licence for each file: CC0 needs no credit, CC BY needs one, NC means not for paid work. Keep a small list with file, maker, link and licence, and put the credits in the description.
