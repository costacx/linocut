// scene.js: the example film. A black plate is carved into a landscape, the wind blows, a roller inks the signature.
// Replace the place, the character, the words and the closing card with your own.
import { run, ramp, ease, pop, INK, PAPER } from './stage.js';
import { use, cut, block, line, inside, at, sky, disc, rays, hatch, furrows, scales, grass, lettering, reseed, rnd } from './lino.js';
const END = 6, DUR = 8.8, { sin, cos, PI } = Math;
const bez = (y0, y1, y2, y3) => (x) => { const u = Math.min(1, Math.max(0, x / 720)), v = 1 - u; return v * v * v * y0 + 3 * v * v * u * y1 + 3 * v * u * u * y2 + u * u * u * y3; };

/** The CostaCX robot (example character, see NOTICE.md). Stands on y = 0, about 600 tall */
function robot({ wave = 0, blink = false } = {}) {
  const O = (d, k = PAPER, w = 9) => block(d, { color: k, rim: w, edge: INK }), halo = 'M-215 -590Q0 -760 215 -590Q300 -640 318 -520Q290 -380 130 -300L136 24L-136 24L-140 -40L-215 -60L-200 -220L-150 -330Q-300 -420 -215 -590Z'; block(halo, { rim: 14, edge: INK });
  for (const k of [-1, 1]) { O(`M${k * 92} -20L${k * 88} -140L${k * 14} -140L${k * 14} -20Z`); O(`M${k * 8} 20Q${k * 8} -46 ${k * 56} -46Q${k * 112} -46 ${k * 112} 20Z`); }
  O('M-90 -290Q-190 -230 -186 -96Q-150 -76 -134 -100Q-140 -190 -76 -226Z'); at(84, -268, () => at(-84, 268, () => O('M84 -300Q170 -290 196 -400Q170 -440 206 -462Q250 -476 262 -430Q262 -390 238 -380Q210 -220 86 -236Z')), { r: 0.16 * wave });
  O('M0 -330C90 -330 118 -250 108 -190C98 -120 60 -104 0 -104C-60 -104 -98 -120 -108 -190C-118 -250 -90 -330 0 -330Z'); for (const k of [-212, 212]) O(`M${k} -512a34 62 0 1 1 0 124a34 62 0 1 1 0 -124Z`);
  O('M0 -600C140 -600 200 -530 200 -450C200 -360 130 -306 0 -306C-130 -306 -200 -360 -200 -450C-200 -530 -140 -600 0 -600Z'); block('M-66 -528L66 -528Q142 -528 142 -450Q142 -372 66 -372L-66 -372Q-142 -372 -142 -450Q-142 -528 -66 -528Z', { rim: 0 });
  for (const k of [-66, 66]) line(blink ? `M${k - 28} -440L${k + 28} -440` : `M${k - 31} -432A31 31 0 0 1 ${k + 31} -432`, 17); block('M38 -224a38 38 0 1 1 -76 0a38 38 0 1 1 76 0Z', { rim: 0 }); for (let i = 0; i < 4; i++) line(`M${8 + i * 8} -224a${8 + i * 8} ${8 + i * 8} 0 1 1 -${8 + i * 8} -${8 + i * 8}`, 4);
  reseed(3); for (let i = 0; i < 15; i++) cut(60 + i * 8, -585 + i * 17, 1.9, 34 + i * 1.5, 6, { color: INK }); for (let i = 0; i < 8; i++) cut(62 + i * 5, -300 + i * 22, 2.4, 38, 6, { color: INK });
}
const TRUNK = 'M452 958C500 930 520 870 512 800C506 740 470 720 440 690L476 668C500 700 520 712 534 716C536 680 530 650 520 620L562 612C566 660 572 690 580 706C600 694 624 676 640 650L672 668C650 710 610 740 600 780C590 850 610 900 668 926';
const CLUMPS = [[540, 470, 96], [440, 520, 80], [640, 520, 86], [390, 600, 66], [505, 585, 88], [610, 610, 86], [690, 600, 60], [450, 650, 56], [560, 680, 54], [660, 676, 50], [480, 430, 64], [610, 430, 70], [700, 480, 50]];

function landscape(t) {
  const w = Math.floor(t * 6) / 6, p = (a, d) => ramp(t, a, d);                              // the wind is redrawn six times a second
  sky({ sun: [205, 470, 104], time: w, carved: p(0.35, 1.5) }); disc(205, 470, 104, { carved: p(0.15, 0.7) });
  for (let i = 0; i < 4; i++) { const x = -160 + (t - 2.6) * 190 - i * 58, y = 668 - (t - 2.6) * 8 + (i % 2) * 30, f = 24 * sin(t * 13 + i); if (t > 2.6 && x > -60) { line(`M${x - 34} ${y - f}Q${x - 12} ${y + 2} ${x} ${y + 12}Q${x + 12} ${y + 2} ${x + 34} ${y - f}`, 22, INK); line(`M${x - 34} ${y - f}Q${x - 12} ${y + 2} ${x} ${y + 12}Q${x + 12} ${y + 2} ${x + 34} ${y - f}`, 8); } }
  const far = 'M-10 770Q120 690 250 712Q420 742 560 700Q650 680 730 706L760 1330L-40 1330Z'; if (t > 0.9) { block(far); inside(far, () => hatch(150, [-20, 700, 740, 180], (x, y) => 0.16 * sin(x * 0.011) + 0.1 + 0.1 * sin(y * 0.05), { carved: p(0.9, 0.7) })); }
  [[64, 800, 56, 44], [132, 792, 46, 58], [190, 800, 62, 42], [264, 796, 48, 52], [328, 804, 54, 38]].forEach(([x, y, a, h], i) => { const k = pop(t, 1.25 + i * 0.09, 0.35); if (k) at(x + a / 2, y, () => { block(`M${-a / 2} 0h${a}v${-h}h${-a}Z`, { color: PAPER, rim: 0 }); block(`M${-a / 2 - 7} ${-h}L${-a * 0.05} ${-h - 34}L${a / 2 + 7} ${-h}Z`, { rim: 3.5 }); inside(`M0 0h${a / 2}v${-h}h${-a / 2}Z`, () => { reseed(i + 20); for (let q = 0; q < 8; q++) cut(q * 6, -h, PI / 2, h, 3.6, { color: INK }); }); block(`M${-a / 2 + 9} ${-h + 11}h9v12h-9ZM${-a / 2 + 9} -15h9v15h-9Z`, { rim: 0 }); }, { s: 1, sy: k }); });
  const field = 'M-10 812Q170 776 380 832Q560 902 730 868L730 1100L-10 1100Z'; if (t > 1.5) { block(field); inside(field, () => furrows(bez(808, 780, 880, 866), { carved: p(1.5, 0.6) })); }
  const top = bez(1010, 1010, 900, 905); if (t > 1.7) { block('M-10 1010Q200 1010 400 950Q560 900 730 912L730 1290L-10 1290Z', { rim: 0 }); block(TRUNK, { rim: 0 }); inside(TRUNK + 'Z', () => hatch(34, [470, 640, 140, 180], (x, y) => PI / 2 + 0.35 * sin(y * 0.02 + x * 0.01), { len: [40, 120], width: [3, 5.4], carved: p(1.8, 0.5), id: 9 })); if (t > 1.8) line(TRUNK, 5); scales(CLUMPS, { carved: p(1.7, 0.8), time: w }); }
  grass(1500, 930, 1310, { top, time: w, carved: p(2, 0.8) });
  // leaves torn off by the wind
  reseed(88); for (let i = 0; i < 16; i++) { const a = 3 + rnd() * 2.4, v = rnd(), k = t - a, x = 380 + rnd() * 330 - k * (190 + 90 * v), y = 500 + v * 170 + k * 110 + 26 * sin(k * 5 + i); if (k > 0) at(x, y, () => { block('M-16 0Q0 -13 16 0Q0 13 -16 0Z', { color: PAPER, rim: 7, edge: INK }); block('M-16 0Q0 -13 16 0Q0 13 -16 0Z', { color: PAPER, rim: 0 }); }, { r: k * 4 + i }); }
  const up = pop(t, 2.75, 0.5); if (up) { at(215, 1196 + 420 * (1 - up), () => robot({ wave: t > 3.3 ? sin(t * 9) : 0, blink: t % 1.9 > 1.74 }), { s: 0.5 }); grass(170, 1190, 1250, { x0: 90, x1: 345, time: w, id: 3, size: 0.95 }); if (up < 1) grass(260, 1240, 1320, { x0: 40, x1: 400, time: w, id: 4 }); }
  lettering('LINOCUT', 360, 232, 142, { carved: p(0, 0.75) });
}
function signature(t) {
  const u = t - END, w = Math.floor(t * 6) / 6; rays(360, 800, 300, 1000, { time: w }); disc(360, 800, 278); lettering('MADE BY', 360, 160, 84, { carved: ramp(u, 0.35, 0.35), id: 2 }); lettering('COSTACX', 360, 300, 142, { carved: ramp(u, 0.55, 0.6), id: 3 });
  at(360, 1100, () => robot({ wave: sin(t * 9), blink: u % 1.5 > 1.36 }), { s: 0.86 }); block('M-10 1096Q360 1050 730 1096L730 1290L-10 1290Z', { rim: 0 }); grass(900, 1066, 1330, { top: (x) => 1078 + 0.0001 * (x - 360) ** 2, time: w, id: 5 }); lettering('costacx.com', 360, 1204, 82, { font: '800 100px Poppins', carved: ramp(u, 1, 0.5), slab: 0.34, id: 4 });
}
/** The gouge that carves, seen from above. (x, y) is its tip */
function gouge(x, y, r) { at(x, y, () => { block('M0 0L16 -26L22 -120L-22 -120L-16 -26Z', { color: PAPER, rim: 7, edge: INK }); line('M0 -14L0 -112', 5, INK); block('M-28 -120L28 -120L34 -168Q54 -250 44 -330Q0 -372 -44 -330Q-54 -250 -34 -168Z', { rim: 0 }); block('M-22 -132L22 -132L26 -166L-26 -166Z', { color: PAPER, rim: 0 }); line('M-28 -120L28 -120L34 -168Q54 -250 44 -330Q0 -372 -44 -330Q-54 -250 -34 -168Z', 6); reseed(6); for (let i = 0; i < 9; i++) cut(-32 + i * 8, -190 - 8 * (i % 2), -PI / 2 + 0.02 * (i - 4), 120, 5); }, { r }); }
/** The roller that lays the ink. y is where it touches the plate */
function roller(y) { line('M360 ' + (y - 150) + 'L360 ' + (y - 60) + 'M60 ' + (y - 60) + 'L660 ' + (y - 60) + 'M60 ' + (y - 60) + 'L60 ' + y + 'M660 ' + (y - 60) + 'L660 ' + y, 32, INK); line('M360 ' + (y - 150) + 'L360 ' + (y - 60) + 'M60 ' + (y - 60) + 'L660 ' + (y - 60) + 'M60 ' + (y - 60) + 'L60 ' + y + 'M660 ' + (y - 60) + 'L660 ' + y, 15); block(`M330 ${y - 330}Q360 ${y - 350} 390 ${y - 330}L382 ${y - 140}L338 ${y - 140}Z`, { rim: 7 }); block(`M20 ${y - 44}h680v88h-680Z`, { rim: 7 }); reseed(Math.round(y)); for (let i = 0; i < 26; i++) cut(30 + rnd() * 560, y - 32 + rnd() * 26, 0, 40 + rnd() * 70, 4); }

function paint(g, t) {
  use(g); const k = ease(ramp(t, END - 0.35, 0.7)), y = -80 + 1500 * k;
  if (k < 1) landscape(t);
  if (k > 0) { g.save(); if (k < 1) { g.beginPath(); g.rect(0, 0, 720, y); g.clip(); } g.fillStyle = INK; g.fillRect(0, 0, 720, 1280); signature(t); g.restore(); if (k < 1) roller(y); }
  if (t < 2.75) { const p = ramp(t, 0, 2.6), out = ease(ramp(t, 2.45, 0.3)); gouge(360 + 300 * sin(p * 24 - 1.2) + out * 700, 170 + 1000 * p, 0.5 + 0.35 * cos(p * 24 - 1.2)); }
}
const sounds = [...Array.from({ length: 11 }, (_, i) => [0.05 + i * 0.24, 'scratch', 0.7]), [2.75, 'pop'], [3, 'wave', 0.7], [4.6, 'wave', 0.6], [END - 0.35, 'whoosh', 1.2], [END + 0.35, 'scratch', 0.8], [END + 0.6, 'scratch', 0.8], [END + 1, 'scratch', 0.6], [END + 1.4, 'chime', 0.6]];   // [second, type, volume]
run({ paint, dur: DUR, sounds });
