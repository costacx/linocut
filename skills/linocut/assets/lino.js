// lino.js: the gouges. The plate starts black. Every mark is a cut that goes in thin, opens up and comes out thin.
import { INK, PAPER } from './stage.js';
const { sin, cos, PI, hypot, atan2, max, min, sqrt, pow } = Math;
let g, seed = 1; export const use = (ctx) => { g = ctx; };                       // call first in every paint()
export const reseed = (n) => { seed = (n * 7919) % 2147483646 + 1; };           // call before each group, so its cuts stay put from pose to pose
export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const poly = (L, color) => { g.fillStyle = color; g.beginPath(); L.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.fill(); };

/** One cut. dir: an angle, or a function (x, y) => angle that it follows. k: how much of it has been carved, 0..1. Returns where it ends */
export function cut(x, y, dir, len, w, { color = PAPER, k = 1, step = 4 } = {}) {
  const n = max(4, (len / step) | 0), j = rnd() * 6, A = [], B = [], F = typeof dir === 'function' ? dir : () => dir;
  for (let i = 0; i <= n; i++) { const u = i / n, a = F(x, y), r = (w / 2) * pow(sin(PI * min(1, u * 0.96 + 0.02)), 0.55) * (0.86 + 0.2 * sin(i * 0.8 + j)); if (u <= k) { A.push([x - sin(a) * r, y + cos(a) * r]); B.push([x + sin(a) * r, y - cos(a) * r]); } x += cos(a) * step; y += sin(a) * step; }
  if (A.length > 1) poly([...A, ...B.reverse()], color); return [x, y];
}
/** A shape of solid ink that hides what is behind it, with an optional carved edge */
export function block(d, { rim = 5, color = INK, edge = PAPER } = {}) { const p = new Path2D(d); g.fillStyle = color; g.fill(p); if (rim) { g.strokeStyle = edge; g.lineWidth = rim; g.lineJoin = g.lineCap = 'round'; g.stroke(p); } }
export function line(d, w = 5, color = PAPER) { g.strokeStyle = color; g.lineWidth = w; g.lineJoin = g.lineCap = 'round'; g.stroke(new Path2D(d)); }
/** Cuts made by fn show only inside the shape */
export function inside(d, fn) { g.save(); g.clip(new Path2D(d)); fn(); g.restore(); }
/** Everything in fn moved, turned and scaled */
export function at(x, y, fn, { r = 0, s = 1, sy = s } = {}) { g.save(); g.translate(x, y); g.rotate(r); g.scale(s || 1e-3, sy || 1e-3); fn(); g.restore(); }
/** Progress of one cut inside a group: carved = progress of the group 0..1, order = its turn 0..1 */
export const turn = (carved, order, soft = 0.14) => min(1, max(0, (carved * (1 + soft) - order) / soft));

/** Sky: long rows of cuts that ripple and part around a disc (sun = [x, y, radius]) */
export function sky({ sun = null, time = 0, carved = 1, y0 = -10, y1 = 930, gap = 12.5, wave = 0.3 } = {}) {
  const F = (x, y) => { let u = 1, v = 0, q = 1e9, R = 1; if (sun) { const dx = x - sun[0], dy = y - sun[1], k = pow(sun[2] * 1.12, 2); q = dx * dx + dy * dy + 1; R = sun[2] * sun[2] * 4; u = 1 - (k * (dx * dx - dy * dy)) / (q * q); v = (-2 * k * dx * dy) / (q * q); } return atan2(v, u) + wave * sin(x * 0.013 + y * 0.011 - time * 0.9) * min(1, q / R) + wave * 0.4 * sin(x * 0.031 - y * 0.02 + time * 0.6); };
  for (let r = 0, y = y0; y < y1; r++, y += gap) { reseed(r + 11); let X = -40 - rnd() * 60, Y = y; const k = turn(carved, (y - y0) / (y1 - y0) * 0.92 + 0.08 * rnd()); if (k <= 0) continue; for (let i = 0; i < 40 && X < 750; i++) { const e = cut(X, Y, F, 50 + rnd() * 130, 5.5 + 3 * rnd() + 1.5 * sin(r * 0.7), { k }); X = e[0] + 3 + rnd() * 6; Y = e[1]; if (sun && hypot(X - sun[0], Y - sun[1]) < sun[2]) break; } }
}
/** A sun or moon left uncut by its own dark ring. carved opens it like a clock hand */
export function disc(x, y, r, { carved = 1, ring = 7 } = {}) { if (carved <= 0) return; g.fillStyle = INK; g.beginPath(); g.arc(x, y, r + ring, 0, 7); g.fill(); g.fillStyle = PAPER; g.beginPath(); g.moveTo(x, y); g.arc(x, y, r, -PI / 2, -PI / 2 + 2 * PI * min(1, carved)); g.fill(); }
/** Rays: cuts that shoot out from a point */
export function rays(x, y, r0, r1, { n = 90, time = 0, carved = 1 } = {}) { reseed(5); for (let i = 0; i < n; i++) { const a = (i / n) * 2 * PI + 0.02 * sin(time * 2 + i), s = r0 + rnd() * 26 + 10 * sin(time * 3 + i * 1.7); let r = s; for (let j = 0; j < 5 && r < r1; j++) { const l = 70 + rnd() * 120; cut(x + cos(a) * r, y + sin(a) * r, a, l, (6 + r * 0.022) * (0.8 + 0.4 * rnd()), { k: turn(carved, (r - r0) / (r1 - r0)) }); r += l + 8; } } }
/** Loose hatching that follows a direction inside a box: far hills, water, bark */
export function hatch(n, [x, y, w, h], dir, { len = [30, 90], width = [3.4, 5.4], carved = 1, color = PAPER, id = 1 } = {}) { reseed(id + 400); for (let i = 0; i < n; i++) { const X = x + rnd() * w, Y = y + rnd() * h, o = rnd(); cut(X, Y, dir, len[0] + rnd() * (len[1] - len[0]), width[0] + rnd() * (width[1] - width[0]), { k: turn(carved, o), color }); } }
/** Ploughed field: rows that run down from an edge. top(x) = height of the edge */
export function furrows(top, { from = -20, to = 760, gap = 17, rows = 4, lean = (x, y) => 1.15 - 0.0022 * (x - 60) + 0.25 * sin(y * 0.02), carved = 1 } = {}) { reseed(31); for (let x0 = from, i = 0; x0 < to; x0 += gap, i++) { let x = x0, y = top(x0) + rnd() * 8; for (let j = 0; j < rows; j++) { const e = cut(x, y, lean, 40 + rnd() * 50, 5 + 2.4 * rnd(), { k: turn(carved, (j + 0.6 * rnd()) / rows) }); x = e[0]; y = e[1] + 4; } } }
/** Foliage: rows of carved scales on round clumps [[x, y, radius], ...], lit from the upper left */
export function scales(clumps, { size = 11, carved = 1, time = 0 } = {}) { reseed(51); const T = []; for (const [x, y, r] of clumps) for (let v = -r * 0.9; v < r * 1.02; v += size * 1.18) { const m = sqrt(max(0, r * r - v * v)); for (let u = -m; u < m; u += size * 1.55) T.push([x + u + (rnd() - 0.5) * size * 0.8, y + v + (rnd() - 0.5) * size * 0.65, (-u * 0.7 - v * 1.1) / r, u / r, rnd(), rnd(), rnd()]); } T.sort((p, q) => p[1] - q[1]); const y0 = T[0][1], y1 = T[T.length - 1][1];
  for (const [X, Y, l, h, a, b, c] of T) { const s = size + a * 4 + 2 * l, k = turn(carved, (Y - y0) / (y1 - y0)), sw = 1.6 * sin(time * 2.6 + X * 0.02 + Y * 0.013); g.fillStyle = INK; g.beginPath(); g.arc(X + sw, Y, s + 2.5, 0, 7); g.fill(); const e0 = 0.35 + 0.75 * l; if (k <= 0 || (e0 < 0.02 && b < 0.55)) continue; const w = 1.2 + 4.6 * max(0, e0) + c, m = -PI / 2 + h * 0.7 - 0.25 + (b - 0.5) * 0.35, H = (1.15 + 0.35 * l) * k, A = [], B = []; for (let i = 0; i <= 12; i++) { const u = i / 12, t = m - H + 2 * H * u, e = w * pow(sin(PI * u), 0.7); A.push([X + sw + cos(t) * s, Y + sin(t) * s]); B.push([X + sw + cos(t) * (s - e), Y + sin(t) * (s - e)]); } poly([...A, ...B.reverse()], PAPER); } }
/** Grass: blades with an ink shadow behind each one, back to front. top(x) = where the meadow starts; wind bends it */
export function grass(n, y0, y1, { x0 = -20, x1 = 740, top = null, wind = 0.55, time = 0, carved = 1, id = 1, size = 1 } = {}) { reseed(id + 70); const T = []; for (let i = 0; i < n; i++) T.push([x0 + rnd() * (x1 - x0), y0 + pow(rnd(), 0.8) * (y1 - y0), rnd(), rnd(), rnd(), rnd()]); T.sort((p, q) => p[1] - q[1]);
  for (const [x, y, a, b, c, d] of T) { if (top && y < top(x)) continue; const z = (y - y0) / (y1 - y0), k = turn(carved, z * 0.85 + 0.15 * a); if (k <= 0) continue; const l = (22 + 44 * z) * (0.7 + 0.6 * a) * size, w = (3 + 5 * z) * size, s = -PI / 2 + wind * sin(x * 0.009 + y * 0.006 - time * 2.4) + 0.18 * wind * sin(time * 5 + x * 0.03) + (b - 0.5) * 0.5, q = (c - 0.35) * 0.06; let u = 0; cut(x, y + 3, () => s + (u += q), l, w + 5, { color: INK, k }); u = 0; cut(x, y, () => s + (u += q), l, w, { k }); } }
/** Lettering carved out of a slab of ink, with stray gouge marks across it. carved wipes it on from left to right */
export function lettering(text, x, y, size, { width = 630, carved = 1, font = "400 100px 'Archivo Black'", slab = 0.24, marks = true, id = 1 } = {}) { g.save(); g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = font; const f = (s) => font.replace('100px', `${s}px`), z = min(size, (100 * width) / g.measureText(text).width); g.font = f(z); const w = g.measureText(text).width; g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = z * slab; if (carved > 0) g.strokeText(text, x, y); reseed(id + 900);
  if (carved < 1) { g.beginPath(); const X = x - w / 2 + (w + 60) * carved; g.moveTo(x - w, y - z * 1.2); for (let i = 0; i <= 16; i++) g.lineTo(X + (i % 2 ? -26 : 14) * (0.4 + rnd()), y - z * 1.2 + (i / 16) * z * 1.7); g.lineTo(x - w, y + z * 0.5); g.clip(); } g.fillStyle = PAPER; g.fillText(text, x, y); if (marks) for (let i = 0; i < w * 0.11; i++) cut(x - w / 2 + rnd() * w, y - z * 0.75 + rnd() * z * 0.8, -0.1, z * (0.16 + rnd() * 0.3), z * (0.011 + rnd() * 0.009), { color: INK }); g.restore(); }
