// whale.js: the second example. A print in two inks, black and red: a whale swims under a small boat, gathers speed and leaps.
// Nothing is carved on screen here. The movement is a body that follows a path, and cuts that travel with it.
import { run, ramp, ease, pop, INK, PAPER } from './stage.js';
import { use, cut, block, line, inside, at, sky, disc, rays, hatch, grass, lettering, reseed, rnd } from './lino.js';
const RED = '#c9341f', END = 6.6, DUR = 9.4, { sin, cos, PI, max, min, floor, hypot, atan2, pow } = Math;
let g;

// ---- the path the whale follows: across, down out of the frame, and up through the surface ----
const KNOTS = [[1500, 900], [1240, 915], [980, 890], [720, 905], [480, 890], [270, 960], [110, 1130], [40, 1400], [110, 1680], [310, 1750], [440, 1580], [452, 1320], [440, 1000], [430, 740], [418, 540], [392, 390], [340, 270], [260, 190]];
const PATH = []; for (let i = 1; i < KNOTS.length - 2; i++) for (let k = 0; k < 24; k++) { const [a, b, c, d] = [KNOTS[i - 1], KNOTS[i], KNOTS[i + 1], KNOTS[i + 2]], u = k / 24; PATH.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u * u * u))); }
const LEN = [0]; for (let i = 1; i < PATH.length; i++) LEN.push(LEN[i - 1] + hypot(PATH[i][0] - PATH[i - 1][0], PATH[i][1] - PATH[i - 1][1]));
const TOTAL = LEN[LEN.length - 1], along = (s) => { s = max(0, min(TOTAL - 1, s)); let i = 1; while (LEN[i] < s) i++; const k = (s - LEN[i - 1]) / (LEN[i] - LEN[i - 1]), [a, b] = [PATH[i - 1], PATH[i]]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, atan2(b[1] - a[1], b[0] - a[0])]; };

/** A cut through a list of points: thin, wide, thin */
const taper = (P, w, color = PAPER) => { const n = P.length - 1, A = [], B = []; P.forEach(([x, y], i) => { const p = P[max(0, i - 1)], q = P[min(n, i + 1)], a = atan2(q[1] - p[1], q[0] - p[0]), r = (w / 2) * pow(sin(PI * (0.03 + 0.94 * i / n)), 0.6); A.push([x - sin(a) * r, y + cos(a) * r]); B.push([x + sin(a) * r, y - cos(a) * r]); }); g.fillStyle = color; g.beginPath(); [...A, ...B.reverse()].forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.fill(); };
const shape = (P) => 'M' + P.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';

/** The whale. s: where its nose is on the path; beat: phase of the swimming stroke. Points on its skin are (u, v): u 0 nose to 1 tail, v -1 back to 1 belly */
function whale(s, beat, L = 590) {
  const half = (u) => 128 * pow(sin(PI * min(1, 0.13 + u * 0.83)), 0.72) * (1 - 0.72 * u * u * u) * pow(min(1, u / 0.09 + 0.004), 0.42), spine = (u) => { const [x, y, a] = along(s - u * L), o = 30 * u * u * sin(beat - u * 3.4), t = a + 0.16 * u * cos(beat - u * 3.4); return [x - sin(a) * o, y + cos(a) * o, t]; };
  const on = (u, v) => { const [x, y, a] = spine(u), h = half(u) * v; return [x + sin(a) * h, y - cos(a) * h]; };                    // the belly is on the left of its course
  const run1 = (f, n = 26) => Array.from({ length: n + 1 }, (_, i) => f(i / n)), leafAt = (u, v, dir, len, w, bend) => { const [x, y] = on(u, v), a = spine(u)[2] + dir, c = cos(a), d = sin(a), f = (k, q) => { const e = bend * k * k * len, r = w * pow(sin(PI * min(1, 0.12 + 0.88 * k)), 0.8) * q; return [x + c * len * k - d * (e + r), y + d * len * k + c * (e + r)]; }; return [...run1((k) => f(k, 1), 12), ...run1((k) => f(1 - k, -1), 12)]; };
  const body = shape([...run1((k) => on(pow(k, 1.9), -1), 44), ...run1((k) => on(pow(1 - k, 1.9), 1), 44)]), nose = spine(0), halo = (d) => line(d, 30, INK);
  const flukes = [-1, 1].map((q) => shape(leafAt(0.97, 0, PI + q * (0.85 + 0.12 * sin(beat - 3.4)), 150, 30, -q * 0.28)));
  [...flukes, body].forEach(halo); flukes.forEach((d, i) => { block(d, { rim: 6 }); inside(d, () => { reseed(200 + i); for (let k = 0; k < 13; k++) { const [x, y, a] = spine(0.97), w = PI + (i ? 1 : -1) * (0.5 + k * 0.06); cut(x + cos(a + w) * 26, y + sin(a + w) * 26, a + w, 90 + 40 * rnd(), 5); } }); });
  block(body, { rim: 7 });
  inside(body, () => {
    // white belly with long ink grooves
    const belly = shape([...run1((k) => on(k * 0.74, 0.16 + 0.94 * pow(k, 2.6))), ...run1((k) => on(0.74 - k * 0.74, 1.1))]); block(belly, { color: PAPER, rim: 0 });
    inside(belly, () => { for (let i = 0; i < 10; i++) { const v = 0.27 + i * 0.082; taper(run1((k) => on(0.015 + k * 0.72, v + 0.1 * k * (1 - v)), 24), 7.5 - i * 0.25, INK); } });
    // the back: short cuts that lie along the body, longer near the light
    reseed(77); for (let i = 0; i < 190; i++) { const u = 0.04 + rnd() * 0.93, v = -0.97 + pow(rnd(), 1.5) * (1.02 + 0.5 * max(0, u - 0.55)), l = 0.035 + 0.05 * rnd(), w = 2.4 + 3.4 * rnd() * (0.5 - v * 0.5); if (u < 0.3 && v > -0.35) continue; taper(run1((k) => on(min(1, u + l * k), v), 6), w); }
  });
  taper(run1((k) => on(0.005 + 0.24 * k, 0.12 + 0.12 * sin(PI * k) - 0.16 * k * k), 16), 9);                                            // the mouth
  const [ex, ey] = on(0.255, -0.2); g.fillStyle = PAPER; g.beginPath(); g.arc(ex, ey, 14, 0, 7); g.fill(); g.fillStyle = INK; g.beginPath(); g.arc(ex, ey, 8.5, 0, 7); g.fill(); g.fillStyle = PAPER; g.beginPath(); g.arc(ex + 3, ey - 3, 2.8, 0, 7); g.fill();
  const fin = shape(leafAt(0.33, 0.5, PI - 0.75 + 0.3 * sin(beat * 0.5), 175, 27, 0.22)); line(fin, 16, INK); block(fin, { rim: 7 }); inside(fin, () => { reseed(90); for (let k = 0; k < 9; k++) { const [x, y] = on(0.33, 0.5), a = spine(0.33)[2] + PI - 0.75 + 0.3 * sin(beat * 0.5) + (k - 4) * 0.045; cut(x + cos(a) * 24, y + sin(a) * 24, a, 90 + 50 * rnd(), 4.5); } });
  return nose;
}
const SEA = (x, t) => 640 + 13 * sin(x * 0.012 - t * 1.7) + 6 * sin(x * 0.031 + t * 2.3), edge = (t, dy = 0) => Array.from({ length: 41 }, (_, i) => [-20 + i * 19, SEA(-20 + i * 19, t) + dy]);
/** Boat with a red sail. (x, y) is the waterline */
function boat(x, y, r, s = 1, inks = 2) { at(x, y, () => { const sail = 'M8 -44L8 -214Q108 -140 104 -44Z', jib = 'M-8 -50L-8 -186Q-66 -110 -74 -50Z'; if (inks !== 1) { line('M0 -10L0 -224', 24, INK); line(sail, 22, INK); line(jib, 22, INK); } at(3, 4, () => { block(sail, { color: RED, rim: 0 }); block(jib, { color: RED, rim: 0 }); }); if (inks === 1) return; for (const d of [sail, jib]) line(d, 5); inside(sail, () => { reseed(8); for (let i = 0; i < 9; i++) cut(14 + i * 9, -200 + i * 14, 1.25, 110 - i * 6, 4.5); }); line('M0 -10L0 -222', 8); block('M-104 -34L112 -34Q92 26 58 30L-60 30Q-92 20 -104 -34Z', { rim: 7 }); inside('M-104 -34L112 -34Q92 26 58 30L-60 30Q-92 20 -104 -34Z', () => { for (const k of [-16, 0, 16]) cut(-98, k, 0.02, 200, 6); }); }, { r, s }); }
const MOON = [566, 372, 88];

function voyage(t) {
  const w = floor(t * 6) / 6, go = ease(ramp(t, 2.9, 2.3)), s = (420 + 235 * t) * (1 - go) + (TOTAL - 40) * go - 120 * max(0, t - 5.3), beat = t * 5 + 9 * go, [nx, ny] = along(s), out = max(0, SEA(nx, t) - ny);
  sky({ sun: MOON, time: w, y1: 700, wave: 0.2 }); g.fillStyle = INK; g.beginPath(); g.arc(MOON[0], MOON[1], MOON[2] + 9, 0, 7); g.fill(); g.fillStyle = RED; g.beginPath(); g.arc(MOON[0] + 3, MOON[1] + 4, MOON[2], 0, 7); g.fill();
  const lift = ease(ramp(t, 4.35, 0.5)) - ease(ramp(t, 5.3, 0.7)), rock = 0.06 * sin(t * 2.2); boat(150 + 14 * lift, SEA(150, t) - 6 - 84 * lift, rock - 0.3 * lift, 0.92);
  // the water: solid ink, currents that part around the whale, weeds at the bottom
  block(shape([...edge(t), [760, 1330], [-40, 1330]]), { rim: 8 });
  hatch(150, [-60, 690, 800, 560], (x, y) => 0.22 * sin(x * 0.012 + y * 0.016 - w * 1.4), { len: [36, 120], width: [2.6, 5], id: 5 });
  for (let i = 0; i < 9; i++) { const x = ((620 - t * 70 - i * 46) % 900 + 900) % 900 - 80, y = 1010 + 60 * sin(i * 2.1) + 8 * sin(t * 4 + i), f = 6 * sin(t * 12 + i); if (t < 3.4) at(x, y, () => { line('M-30 0Q-6 -18 20 0Q-6 18 -30 0Z', 16, INK); block('M-30 0Q-6 -18 20 0Q-6 18 -30 0Z', { color: PAPER, rim: 0 }); block(`M16 0L36 ${-12 + f}L36 ${12 + f}Z`, { color: PAPER, rim: 0 }); g.fillStyle = INK; g.beginPath(); g.arc(-17, -3, 3, 0, 7); g.fill(); }); }
  grass(230, 1180, 1330, { time: t * 0.45, wind: 0.8, size: 1.7, id: 12 });
  whale(s, beat);
  // bubbles, then the splash
  if (t < 4.2) { reseed(60); for (let i = 0; i < 12; i++) { const a = rnd(), k = (t * 0.7 + a) % 1, x = nx + 20 + 60 * rnd() + 14 * sin(t * 3 + i), y = ny - 40 - 170 * k; if (y > 690) { line(`M${x - 6} ${y}a6 6 0 1 1 12 0a6 6 0 1 1 -12 0Z`, 3.5); } } }
  if (out > 0) { const k = min(1, out / 330), cx = 434; reseed(300); for (let i = 0; i < 56; i++) { const q = i % 2 ? 1 : -1, a = -PI / 2 + q * (0.22 + 0.75 * rnd()), r = 10 + 100 * rnd() * (0.3 + k) + k * (90 + 210 * rnd()), x = cx + q * (40 + 90 * rnd()) + cos(a) * r, y = 650 + sin(a) * r + 260 * k * k * rnd(); cut(x, y, a + q * 0.5 * k, 26 + 60 * rnd() * (1.2 - k), 7 + 5 * rnd()); }
    const top = (x) => { const e = sin(PI * (x - 270) / 330); return SEA(x, t) + 20 - e * (74 + 34 * sin(x * 0.12 + t * 9)) * (0.45 + 0.55 * k); }, foam = Array.from({ length: 34 }, (_, i) => 270 + i * 10), crest = shape([...foam.map((x) => [x, top(x)]), ...foam.reverse().map((x) => [x, SEA(x, t) + 30 + 9 * sin(x * 0.2)])]); block(crest, { rim: 0 }); inside(crest, () => { reseed(44); for (let i = 0; i < 96; i++) cut(276 + rnd() * 320, 580 + rnd() * 104, -PI / 2 + (rnd() - 0.5) * 1.1, 26 + 36 * rnd(), 8); }); }
  lettering('DEEP SEA', 360, 190, 132);
}
/** Only the red plate has been printed so far */
function redOnly() { g.fillStyle = PAPER; g.fillRect(0, 0, 720, 1280); g.fillStyle = RED; g.beginPath(); g.arc(MOON[0] + 3, MOON[1] + 4, MOON[2], 0, 7); g.fill(); boat(150, SEA(150, 0.6) - 6, 0.06 * sin(1.3), 0.92, 1); }

function signature(t) {
  const u = t - END, y = (x) => 900 + 16 * sin(x * 0.012 - t * 1.7) + 6 * sin(x * 0.03 + t * 2.2); rays(360, 900, 210, 1000, { time: floor(t * 6) / 6, n: 76 }); g.fillStyle = INK; g.beginPath(); g.arc(360, 800, 236, 0, 7); g.fill(); g.fillStyle = RED; g.beginPath(); g.arc(363, 804, 224, 0, 7); g.fill();
  const up = pop(u, 0.55, 0.6), f = 0.1 * sin(t * 3); if (up) at(470, 960 - 0, () => { for (const d of ['M-24 60Q-14 -80 -10 -132Q-60 -210 -166 -196Q-110 -120 -10 -108Z', 'M24 60Q14 -80 10 -132Q60 -210 166 -196Q110 -120 10 -108Z', 'M-26 80Q-16 -60 -12 -126L12 -126Q16 -60 26 80Z']) { line(d, 26, INK); block(d, { rim: 7 }); } reseed(15); for (let i = 0; i < 9; i++) for (const q of [-1, 1]) cut(q * (22 + i * 3), -128 - i * 2, q > 0 ? -0.42 - i * 0.03 : PI + 0.42 + i * 0.03, 100 - i * 5, 4.5); }, { r: f, s: up });
  boat(210, y(210) - 4, 0.07 * sin(t * 2.2), 0.95); const sea = shape([...Array.from({ length: 41 }, (_, i) => [-20 + i * 19, y(-20 + i * 19)]), [760, 1330], [-40, 1330]]); block(sea, { rim: 8 }); inside(sea, () => hatch(190, [-60, 930, 800, 330], (x, v) => 0.2 * sin(x * 0.014 + v * 0.02 - t * 1.6), { len: [50, 150], width: [4, 7.5], id: 9 }));
  lettering('MADE BY', 360, 160, 84, { carved: ramp(u, 0.35, 0.35), id: 2 }); lettering('COSTACX', 360, 300, 142, { carved: ramp(u, 0.55, 0.6), id: 3 }); lettering('costacx.com', 360, 1180, 82, { font: '800 100px Poppins', carved: ramp(u, 1, 0.5), slab: 0.42, id: 4 });
}

function paint(ctx, t) {
  g = ctx; use(g); const press = ease(ramp(t, 0.45, 0.3)), k = ease(ramp(t, END - 0.5, 0.75));
  if (press < 1) redOnly(); if (press > 0 && k < 1) { g.save(); if (press < 1) { g.beginPath(); g.rect(0, 1280 * (1 - press), 720, 1290); g.clip(); } voyage(t); g.restore(); if (press < 1) { const y = 1280 * (1 - press); block(`M-10 ${y - 22}h740v44h-740Z`, { rim: 6 }); } }
  // the sea rises over the picture and brings the next print
  if (k > 0) { g.save(); if (k < 1) { const y = 1330 - 1420 * k; g.beginPath(); g.moveTo(-10, 1330); for (let x = -10; x <= 740; x += 15) g.lineTo(x, y + 26 * sin(x * 0.02 + t * 9)); g.lineTo(740, 1330); g.closePath(); g.save(); g.strokeStyle = PAPER; g.lineWidth = 16; g.stroke(); g.restore(); g.clip(); } g.fillStyle = INK; g.fillRect(0, 0, 720, 1280); signature(t); g.restore(); }
}
const sounds = [[0, 'thud', 0.8], [0.45, 'whoosh', 0.9], [0.75, 'thud', 1], [1, 'wave', 0.8], [2.4, 'wave', 0.7], [3.4, 'whoosh', 0.7], [4.4, 'wave', 1.3], [4.45, 'thud', 1], [4.9, 'chime', 0.5], [END - 0.5, 'wave', 1.2], [END + 0.35, 'scratch', 0.8], [END + 0.6, 'scratch', 0.8], [END + 0.6, 'pop', 0.7], [END + 1, 'scratch', 0.6], [END + 1.5, 'chime', 0.6]];   // [second, type, volume]
run({ paint, dur: DUR, sounds });
