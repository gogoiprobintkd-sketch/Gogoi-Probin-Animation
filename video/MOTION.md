# Motion: how things move

For drawing films in code. The formulas are in [motion.js](motion.js); load it with `<script src=/video/motion.js></script>` or copy it into your page.

## First decide why it moves

Every move must do one of these: show what arrived, show where to look, show that two things belong together, or show weight and mood. If it does none, leave it still. One main move at a time. While the viewer reads or listens to something hard, everything else stays calm.

## Time decides the frame

Compute each picture from its time alone. No counting up, no `Math.random`, no CSS transitions. Then you can draw frame 900 without the 899 before it, render in parallel, and get the same film twice.

```js
const t = frame / 60;
const p = MO.out(MO.part(t, 1.2, .5));        // starts at 1.2 s, takes half a second
draw(title, { x: 540, y: MO.mix(760, 700, p), alpha: p });
```

## Which shape for which move

| What happens | Use | How long |
|---|---|---|
| Something arrives | `MO.out` | 0.3 to 0.6 s |
| Something leaves | `MO.in` | 0.2 to 0.35 s, always shorter than arriving |
| It goes from A to B on screen | `MO.inOut` | 0.5 to 0.9 s |
| A playful pop | `MO.back` or `MO.spring` with bounce .3 | 0.4 to 0.7 s |
| The camera travels | `MO.inOut` | 0.8 to 2 s |
| Turning wheel, falling rain | straight, no easing | as long as it lasts |

Big or heavy things need more time than small ones. The numbers are a start: watch the result and change them.

## What makes it feel alive

- **Before**: a small move the other way, 0.1 to 0.2 s, before a jump or a throw.
- **After**: hair, tail, cloth and leaves arrive 2 to 5 frames later than the body.
- **Curves**: hands, fish and birds move on arcs, `MO.arc`. Machines may move straight.
- **Weight**: it falls faster and faster, lands, gets flat for 2 or 3 frames, then recovers. Longer one way means thinner the other way, `MO.stretch`.
- **Groups**: parts start one after the other, `MO.stagger`, and the whole wave ends within half a second.
- **Waiting**: a character breathes and blinks, `MO.idle`. Text and logos stand still.
- **Rest**: after a big move, hold for at least half a second so that the eye can catch up.

## Move on the word

Run `listen.py`, then start the picture 0.05 to 0.1 seconds before its word. A picture that comes late feels like a mistake.

```js
const at = MO.word(words, 'sun') - .08;
const size = MO.spring(t - at, .6, .3);
```

## Text

- On screen long enough to read twice: about 0.35 seconds for each word, never less than 1 second.
- Move whole words or lines. Single letters only for a short title.
- Vertical video: keep text out of the top 10% and the bottom 20%, where apps put their buttons.

## Speed and blur

60 frames a second for smooth graphics, 24 or 30 for a film look. At 24 or 30, a very fast object flickers: draw it at 4 to 8 moments inside the same frame and average them, or cut instead of moving.

## Check it

1. Draw frames at the start, middle and end of every move, and the frame right before and after each cut.
2. Look for a jump between two frames: something forgot its start value or its end value.
3. Watch once without sound. You should still know where to look.
4. Watch at a quarter speed. Things that slide without weight show up at once.
