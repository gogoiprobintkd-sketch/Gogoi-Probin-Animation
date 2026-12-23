// Movement as plain arithmetic. Every function takes a time and gives a number, so frame 300 is
// the same whether you draw it first, last or alone. Times are seconds. MOTION.md says when to use what.
const MO = {};
MO.clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
MO.mix = (a, b, p) => a + (b - a) * p;
// How far a move has come: 0 before it starts, 1 after it ends.
MO.part = (t, start, long) => MO.clamp((t - start) / long);

// ---- easing: the shape of a move, 0 to 1 ----
MO.out = p => 1 - (1 - p) ** 3;                                   // arrives: fast, then settles
MO.in = p => p ** 3;                                             // leaves: slow, then gone
MO.inOut = p => p < .5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2;  // travels from one place to another
MO.back = (p, more = 1.4) => 1 + (more + 1) * (p - 1) ** 3 + more * (p - 1) ** 2;   // goes a little too far and returns
// A real spring. bounce 0 does not swing over, .5 is lively. About 1 after `long` seconds.
MO.spring = (t, long = .6, bounce = .25) => {
  if (t <= 0) return 0;
  const z = 1 - MO.clamp(bounce, 0, .95), w = 5 / (z * long);
  if (z > .999) return 1 - Math.exp(-w * t) * (1 + w * t);
  const d = w * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w * t) * (Math.cos(d * t) + z * w / d * Math.sin(d * t));
};

// ---- building blocks ----
// Item i of a group starts a little after the one before. The whole wave never takes longer than `most`.
MO.stagger = (i, count, gap = .06, most = .5) => i * Math.min(gap, most / Math.max(1, count - 1));
// Stops on a line: MO.keys(t, [[0, 100], [1.2, 400], [3, 400]], MO.inOut)
MO.keys = (t, stops, ease = MO.inOut) => {
  if (t <= stops[0][0]) return stops[0][1];
  for (let i = 1; i < stops.length; i++) {
    const [a, x] = stops[i - 1], [b, y] = stops[i];
    if (t < b) return MO.mix(x, y, ease((t - a) / (b - a)));
  }
  return stops.at(-1)[1];
};
// From a to b along a curve. Living things and thrown things do not move in straight lines.
MO.arc = (a, b, p, height) => [MO.mix(a[0], b[0], p), MO.mix(a[1], b[1], p) - 4 * height * p * (1 - p)];
// Longer along its path when fast, with the same area. `speed` is in pixels a second.
MO.stretch = (speed, most = .25) => { const k = 1 + most * MO.clamp(speed / 2400); return [k, 1 / k]; };
// Small endless life for something that waits. Give every object its own seed.
MO.idle = (t, size = 4, seed = 0) => size * (.6 * Math.sin(t * 1.7 + seed * 2.4) + .4 * Math.sin(t * 2.9 + seed * 5.1));
// A hit shakes the camera and dies out quickly.
MO.shake = (t, hit, size = 14, long = .35) => {
  const p = MO.part(t, hit, long); if (t < hit || p === 1) return [0, 0];
  const s = size * (1 - p) ** 2; return [s * Math.sin(t * 91), s * Math.sin(t * 77 + 1)];
};
// The time a word is said, from the .words.json that listen.py writes. `after` skips earlier ones.
MO.word = (words, say, after = 0) => {
  const same = w => w.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  const w = words.find(w => w.start >= after && same(w.word) === same(say));
  if (!w) throw Error(`The word "${say}" is not said after ${after} seconds`);
  return w.start;
};
if (typeof module !== 'undefined') module.exports = MO;
