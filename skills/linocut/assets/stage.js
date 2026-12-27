// stage.js: the sheet of paper, the stop-motion clock and the capture hook.
export const W = 720, H = 1280;   // scene units; the output can be any 9:16 size
export const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
export const ramp = (t, start, dur) => Math.min(1, Math.max(0, (t - start) / dur));
/** 0 -> 1 with a small overshoot */
export const pop = (t, start, dur = 0.45) => { const k = ramp(t, start, dur), u = k - 1; return k <= 0 ? 0 : 1 + 2.4 * u * u * u + 1.4 * u * u; };

/** paint(g, t) redraws the whole print for one pose. poses: pictures per second. ink: how worn the print looks (0..1) */
export async function run({ paint, dur = 8, poses = 12, sounds = [], ink = 0.6, margin = 27 }) {
  const Q = new URLSearchParams(location.search), [w, h] = (Q.get('size') || '1080x1920').split('x').map(Number), S = w / W;
  await Promise.all([document.fonts.load("40px 'Archivo Black'"), document.fonts.load('800 40px Poppins')]);
  const make = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }, c = make(); document.body.appendChild(c); const g = c.getContext('2d');
  // two sheets made once: specks where the ink did not take (seen on black) and the tooth of the paper (seen on white)
  const gaps = make(), tooth = make(); { let a = 77; const N = new Float32Array(4096).map(() => (a = (a * 16807) % 2147483647) / 2147483647), L = (x, y) => { const i = x | 0, j = y | 0, f = x - i, k = y - j, A = (u, v) => N[(u + v * 57) & 4095]; return (A(i, j) * (1 - f) + A(i + 1, j) * f) * (1 - k) + (A(i, j + 1) * (1 - f) + A(i + 1, j + 1) * f) * k; };
    const p = gaps.getContext('2d'), q = tooth.getContext('2d'), P = p.createImageData(w, h), T = q.createImageData(w, h), z = 1.5 / S; for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i += 4) { const v = L(x * 0.35 * z, y * 0.35 * z) * 0.6 + L(x * 0.09 * z, y * 0.09 * z) * 0.4, m = v > 1 - ink * 0.36 ? 88 : 18 + v * 14, n = 243 + 12 * v; P.data.set([m, m * 0.95, m * 0.86, 255], i); T.data.set([n, n, n - 3, 255], i); } p.putImageData(P, 0, 0); q.putImageData(T, 0, 0); }
  let t = 0, pose = -1, drawn = -2; const step = () => { const n = Math.floor(t * poses + 1e-4); if (n === pose) return 0; pose = n; return 1; };
  const draw = () => { if (drawn === pose) return; drawn = pose; g.setTransform(S, 0, 0, S, 0, 0); g.fillStyle = PAPER; g.fillRect(0, 0, W, H); g.save(); g.beginPath(); g.rect(margin, margin, W - 2 * margin, H - 2 * margin); g.clip(); g.fillStyle = INK; g.fillRect(0, 0, W, H); paint(g, pose / poses); g.restore(); g.strokeStyle = INK; g.lineWidth = 5; g.lineJoin = 'round'; g.strokeRect(margin, margin, W - 2 * margin, H - 2 * margin);
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'lighten'; g.drawImage(gaps, 0, 0); g.globalCompositeOperation = 'multiply'; g.drawImage(tooth, 0, 0); g.globalCompositeOperation = 'source-over'; };
  const restart = () => { t = 0; pose = -1; drawn = -2; step(); }; restart(); draw();
  window.__stage = { dur, poses, sounds, restart, advance: (s) => { t += s; return step(); }, paint: draw }; window.__ready = 1;
  if (!Q.has('capture')) { let p = 0; const loop = (now) => { t += Math.min(0.1, (now - (p || now)) / 1000); p = now; if (t > dur) restart(); step(); draw(); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
}
export const INK = '#14120f', PAPER = '#f3ecdc';
