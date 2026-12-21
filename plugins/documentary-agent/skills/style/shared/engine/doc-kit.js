/* doc-kit.js — documentary reel engine (canvas 1080x1920, 30 fps, motion blur)
   Load from a scene.html that defines: CONFIG, ASSETS, buildSeq() (returns the shot list).
   Every helper reads the global time T (seconds) and draws into the global ctx. */
const W = 1080, H = 1920, FPS = 30, SUB = 5, SHUTTER = .5;
const out = document.getElementById('c'), octx = out.getContext('2d');
const mk = (w = W, h = H) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const frameC = mk(), layerA = mk(), layerB = mk(), small = mk(W / 8, H / 8);
let ctx = frameC.getContext('2d');

// ---------- type roles ----------
const DISP = '"Anton", Impact, sans-serif';            // condensed headline: big words, numbers, stamps
const GROT = '"Archivo", Helvetica, sans-serif';         // tight grotesk: alt numbers / labels
const SERIF = '"Instrument Serif", Georgia, serif';      // italic connectors ("but the money,")
const MONO = '"IBM Plex Mono", monospace';               // typewriter captions, sources, corner meta

// ---------- base palette (override per project via CONFIG.palette) ----------
let INK = '#100f0e', PAPER = '#ebe3d2', BONE = '#f4efe6';
let ALERT = '#ffde46', THREAT = '#e2162c', MONEY = '#2ed678', GOLD = '#ffc436', STEEL = '#93a5b9', HYPE = '#ff3d8b', HYPE2 = '#ff963c', TRUST = '#2f6bff', CALM = '#3fb7a6';

// ---------- math ----------
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const eOut = x => 1 - Math.pow(1 - x, 3);
const eOutQ = x => 1 - Math.pow(1 - x, 5);
const eIn = x => x * x * x;
const eIO = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const eIOexp = x => x <= 0 ? 0 : x >= 1 ? 1 : x < .5 ? Math.pow(2, 20 * x - 10) / 2 : (2 - Math.pow(2, -20 * x + 10)) / 2;
const eBack = x => { const c1 = 1.4, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// ---------- timing (word timestamps from the voiceover) ----------
let TM, DUR;
function P(i) { return TM[i]; }                                  // phrase i: {s, e, words:[{w,s,e}]}
function wt(i, word, nth = 0) { const ws = TM[i].words.filter(w => w.w.toLowerCase().replace(/[^a-z0-9]/g, '').startsWith(word)); return ws.length ? ws[Math.min(nth, ws.length - 1)].s : TM[i].s; }
function wte(i, word, nth = 0) { const ws = TM[i].words.filter(w => w.w.toLowerCase().replace(/[^a-z0-9]/g, '').startsWith(word)); return ws.length ? ws[Math.min(nth, ws.length - 1)].e : TM[i].e; }

// ---------- assets ----------
const IMG = {};
function loadAssets(manifest) {   // manifest: { key: 'path/to/file.jpg', ... }
  return Promise.all(Object.entries(manifest).map(([k, src]) => new Promise(res => { const im = new Image(); im.onload = () => { IMG[k] = im; res(); }; im.onerror = () => { console.log('missing asset ' + src); res(); }; im.src = src; })));
}

// ---------- drawing ----------
let T = 0;
function font(size, f = DISP, weight = 400, style = 'normal') { return `${style} ${weight} ${size}px ${f}`; }
function setF(size, f = DISP, weight = 400, style = 'normal') { ctx.font = font(size, f, weight, style); }
function tw(s, size, f = DISP, weight = 400, style = 'normal', track = 0) { ctx.save(); setF(size, f, weight, style); ctx.letterSpacing = track + 'px'; const w = ctx.measureText(s).width; ctx.restore(); return w; }
function fillAll(c) { ctx.fillStyle = c; ctx.fillRect(-80, -80, W + 160, H + 160); }

// soft reveal: blur + rise + tracking settle
function soft(s, x, y, o = {}) {
  const { at = 0, dur = .55, outAt = 1e9, outDur = .35, size = 100, f = DISP, weight = 400, style = 'normal', color = BONE, align = 'center', dy = 30, blur = 12, track = .08, base = 0, alpha = 1, shadow = true } = o;
  const p = eOutQ(seg(T, at, at + dur)); if (p <= 0) return;
  const q = eIn(seg(T, outAt, outAt + outDur)); if (q >= 1) return;
  ctx.save(); ctx.globalAlpha *= alpha * p * (1 - q);
  const b = (1 - p) * blur + q * blur; if (b > .4) ctx.filter = `blur(${b.toFixed(1)}px)`;
  setF(size, f, weight, style); ctx.textAlign = align; ctx.textBaseline = 'alphabetic';
  ctx.letterSpacing = (base + (1 - p) * track * size).toFixed(1) + 'px';
  if (shadow) { ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 4; }
  ctx.fillStyle = color; ctx.fillText(s, x, y + (1 - p) * dy - q * dy * .5);
  ctx.restore();
}
// mask reveal: text slides up out of a hard edge (no box)
function rise(s, x, y, o = {}) {
  const { at = 0, dur = .5, outAt = 1e9, outDur = .3, size = 160, f = DISP, color = BONE, align = 'center', track = 0, style = 'normal', weight = 400 } = o;
  const p = eOutQ(seg(T, at, at + dur)); if (p <= 0) return;
  const q = eIn(seg(T, outAt, outAt + outDur)); if (q >= 1) return;
  ctx.save(); ctx.beginPath(); ctx.rect(-W, y - size * 1.02, 3 * W, size * 1.25); ctx.clip();
  setF(size, f, weight, style); ctx.textAlign = align; ctx.letterSpacing = track + 'px'; ctx.fillStyle = color;
  ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 20;
  ctx.fillText(s, x, y + (1 - p) * size * 1.05 - q * size * 1.05); ctx.restore();
}
// typewriter (mono), with a block cursor while typing
function typeT(s, x, y, o = {}) {
  const { at = 0, cps = 26, size = 34, color = BONE, align = 'center', outAt = 1e9, cursor = true, track = 2, weight = 400 } = o;
  if (T < at || T > outAt + .3) return;
  const n = Math.min(s.length, Math.floor((T - at) * cps)); const vis = s.slice(0, n);
  ctx.save(); ctx.globalAlpha *= 1 - seg(T, outAt, outAt + .3);
  setF(size, MONO, weight); ctx.letterSpacing = track + 'px'; ctx.textAlign = 'left'; ctx.fillStyle = color;
  const full = ctx.measureText(s).width; const x0 = align === 'center' ? x - full / 2 : align === 'right' ? x - full : x;
  ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 14; ctx.fillText(vis, x0, y);
  if (cursor && (n < s.length || Math.floor(T * 2.4) % 2 === 0)) { const cw = ctx.measureText(vis).width; ctx.fillRect(x0 + cw + 4, y - size * .8, size * .55, size * .95); }
  ctx.restore();
}
// marker highlight: a hard-edged bar wipes in behind a word (left -> right)
function hl(x, y, w, h, color, at, dur = .28, outAt = 1e9) {
  const p = eOut(seg(T, at, at + dur)); if (p <= 0) return 0;
  const q = eIn(seg(T, outAt, outAt + .25)); if (q >= 1) return 0;
  ctx.save(); ctx.fillStyle = color; ctx.fillRect(x + w * q, y, w * (p - q), h); ctx.restore(); return p;
}
// word on a highlight bar (newsprint style)
function barWord(s, cx, base, o = {}) {
  const { at = 0, size = 150, f = DISP, bar = ALERT, color = INK, padX = 22, padY = 14, outAt = 1e9, style = 'normal', weight = 400, track = 0 } = o;
  const rot = o.rot ?? ((s.length % 3) - 1) * .022;
  if (T < at) return;
  ctx.save(); const pyv = base - size * .37; ctx.translate(cx, pyv); ctx.rotate(rot); ctx.translate(-cx, -pyv);
  const w = tw(s, size, f, weight, style, track), x = cx - w / 2 - padX, top = base - size * .86 - padY, h = size * .98 + padY * 2;
  const p = hl(x, top, w + padX * 2, h, bar, at, .26, outAt); if (p <= 0) { ctx.restore(); return; }
  ctx.beginPath(); ctx.rect(x, top, (w + padX * 2) * p, h); ctx.clip();
  setF(size, f, weight, style); ctx.letterSpacing = track + 'px'; ctx.textAlign = 'center'; ctx.fillStyle = color; ctx.fillText(s, cx, base); ctx.restore();
}
function strike(x, y, w, at, color = THREAT, th = 12, dur = .25) { const p = eOut(seg(T, at, at + dur)); if (p <= 0) return; ctx.save(); ctx.fillStyle = color; ctx.translate(x, y); ctx.rotate(-.04); ctx.fillRect(0, -th / 2, w * p, th); ctx.restore(); }
function cam(cx, cy, s, tx = cx, ty = cy, rot = 0) { ctx.translate(tx, ty); ctx.rotate(rot); ctx.scale(s, s); ctx.translate(-cx, -cy); }
function drawOn(canvas, fn) { const prev = ctx; ctx = canvas.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over'; ctx.clearRect(0, 0, W, H); fn(); ctx = prev; }
function shade(top = .5, mid = .2, bot = .75) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgba(8,7,6,${top})`); g.addColorStop(.5, `rgba(8,7,6,${mid})`); g.addColorStop(1, `rgba(8,7,6,${bot})`); ctx.fillStyle = g; ctx.fillRect(-80, -80, W + 160, H + 160); }
function blob(x, y, r, color, a) { if (a <= 0) return; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); }
function tint(color, a, mode = 'color') { if (a <= 0) return; ctx.save(); ctx.globalCompositeOperation = mode; ctx.globalAlpha = a; fillAll(color); ctx.restore(); }

// full-bleed treated photo with Ken Burns, gate weave and flicker
function plate(name, k, o = {}) {
  const im = IMG[name]; if (!im) return;
  const { z0 = 1.0, z1 = 1.08, px = 0, py = -20, alpha = 1 } = o;
  const r = rng(Math.floor(T * 12) * 31 + 5), jx = (r() - .5) * 2.2, jy = (r() - .5) * 3;
  const z = lerp(z0, z1, k), w = W * 1.1 * z, h = w * im.height / im.width;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.drawImage(im, W / 2 - w / 2 + px * k + jx, H / 2 - h / 2 + py * k + jy, w, h);
  ctx.fillStyle = `rgba(0,0,0,${(r() * .06).toFixed(3)})`; ctx.fillRect(-80, -80, W + 160, H + 160); ctx.restore();
}
function paperBg(dark = false, k = 0) { plate(dark ? 'paper_dark' : 'paper_light', k, { z0: 1.0, z1: 1.03, py: 0 }); }
// torn-paper print: drops onto the page with a soft shadow, settles with a slight overshoot
function print(name, cx, cy, w, rot, at, o = {}) {
  const im = IMG[name]; if (!im) return null;
  const { dur = .5, from = 1.18, sat = 1, alpha = 1 } = o;
  const p = seg(T, at, at + dur); if (p <= 0) return null;
  const e = eBack(p), s = lerp(from, 1, e), h = w * im.height / im.width;
  ctx.save(); ctx.globalAlpha *= clamp(p * 3) * alpha; ctx.translate(cx, cy); ctx.rotate(rot + (1 - e) * .06); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 40 * s; ctx.shadowOffsetY = 18 * s;
  ctx.drawImage(im, -w / 2, -h / 2, w, h); ctx.restore();
  return { w, h };
}
// tape strip (paper-art detail)
function tape(x, y, w, rot, a = 1) { ctx.save(); ctx.globalAlpha *= a * .78; ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = '#e8dcc0'; ctx.fillRect(-w / 2, -22, w, 44); ctx.globalAlpha *= .3; ctx.fillStyle = '#fff'; ctx.fillRect(-w / 2, -22, w, 8); ctx.restore(); }
// documentary cut-out (B&W subject, halftone outline): rises into frame from below
function cutout(name, cx, bottom, h, at, o = {}) {
  const im = IMG[name]; if (!im) return; const { dur = .7, rise = 260, drift = 0, alpha = 1 } = o;
  const p = eOutQ(seg(T, at, at + dur)); if (p <= 0) return;
  const w = h * im.width / im.height; const k = seg(T, at, at + 4);
  ctx.save(); ctx.globalAlpha *= clamp(p * 2) * alpha; ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 20;
  const s = 1 + .04 * k; ctx.translate(cx + drift * k, bottom + (1 - p) * rise); ctx.scale(s, s); ctx.drawImage(im, -w / 2, -h, w, h); ctx.restore();
}
function source(s, at, y = 1720, color = 'rgba(244,239,230,.62)') { soft(s, W / 2, y, { at, size: 24, f: MONO, color, track: .02, dy: 8, blur: 4, base: 3 }); }
function flash(t0, c = '255,244,226', a0 = .6, d = .16) { const a = T >= t0 ? a0 * Math.max(0, 1 - (T - t0) / d) : 0; if (a > 0) { ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(${c},${a})`; ctx.fillRect(-80, -80, W + 160, H + 160); ctx.restore(); } }
const fmtN = n => Math.round(n).toLocaleString('en-US');

// ---------- extra documentary props ----------
// rubber stamp (outlined box + mono caps), slams in with scale
function stamp(text, x, y, at, o = {}) {
  const { color = THREAT, rot = .18, size = 46, alpha = .88 } = o;
  const ps = seg(T, at, at + .25); if (ps <= 0) return;
  ctx.save(); ctx.globalAlpha *= alpha * clamp(ps * 2); ctx.translate(x, y); ctx.rotate(rot); const s = lerp(1.5, 1, eOutQ(ps)); ctx.scale(s, s);
  setF(size, MONO, 600); ctx.letterSpacing = '6px'; const w = ctx.measureText(text).width + 60;
  ctx.strokeStyle = color; ctx.lineWidth = 8; ctx.strokeRect(-w / 2, -size * 1.35, w, size * 2.45); ctx.textAlign = 'center'; ctx.fillStyle = color; ctx.fillText(text, 0, size * .35); ctx.restore();
}
// big stamped word (e.g. "EVER.")
function bigStamp(text, x, y, at, o = {}) {
  const { color = THREAT, size = 330, rot = -.09 } = o;
  const pe = seg(T, at, at + .3); if (pe <= 0) return;
  ctx.save(); ctx.globalAlpha *= clamp(pe * 2); ctx.translate(x, y); ctx.rotate(rot); const s = lerp(1.6, 1, eOutQ(pe)); ctx.scale(s, s);
  setF(size, DISP); ctx.textAlign = 'center'; ctx.fillStyle = color; ctx.fillText(text, 0, size / 3); ctx.restore();
}
// tape bar across a face / object, optional label (censor / "red tape" look)
function tapeBar(x, y, w, h, at, o = {}) {
  const { color = THREAT, label = '', rot = -.06, size = 64 } = o;
  const pt = eOut(seg(T, at, at + .2)); if (pt <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = color; ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 20; ctx.fillRect(-w / 2, -h / 2, w * pt, h);
  if (label) { setF(size, DISP); ctx.textAlign = 'center'; ctx.fillStyle = BONE; ctx.globalAlpha *= seg(pt, .7, 1); ctx.letterSpacing = '6px'; ctx.fillText(label, 0, size * .36); }
  ctx.restore();
}
// animated counter in the headline face
function counter(value, x, y, t0, t1, o = {}) {
  const { size = 300, color = BONE, prefix = '', suffix = '', decimals = 0, align = 'center', alpha = 1 } = o;
  const c = eOutQ(seg(T, t0, t1)); const v = value * c;
  const s = prefix + (decimals ? v.toFixed(decimals) : fmtN(v)) + suffix;
  ctx.save(); ctx.globalAlpha *= alpha * seg(T, t0 - .25, t0); setF(size, DISP); ctx.textAlign = align; ctx.letterSpacing = '-2px';
  ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 40; ctx.fillStyle = color; ctx.fillText(s, x, y); ctx.restore();
}
// grid of images (wall of covers / faces / headlines); bw = cross-fade to the *_bw variant
function wall(keys, o = {}) {
  const { x0 = -30, y0 = -40, cw = 285, ch = 428, cols = 4, gap = 8, bw = 0, stagger = 40 } = o;
  keys.forEach((k, i) => {
    const c = i % cols, r = Math.floor(i / cols), x = x0 + c * (cw + gap) + (r % 2) * stagger - stagger / 2, y = y0 + r * (ch + gap);
    const im = IMG[k], ib = IMG[k + '_bw']; if (!im) return;
    ctx.drawImage(im, x, y, cw, ch); if (ib && bw > 0) { ctx.save(); ctx.globalAlpha *= bw; ctx.drawImage(ib, x, y, cw, ch); ctx.restore(); }
  });
}
// simple line chart that draws itself; returns the end point
function lineChart(t0, t1, o = {}) {
  const { x = 120, y = 1520, w = 840, h = 640, color = MONEY, labels = [], shape = u => Math.pow(u, .62), width = 9 } = o;
  ctx.save(); ctx.globalAlpha *= seg(T, t0 - .3, t0); ctx.fillStyle = 'rgba(244,239,230,.55)'; setF(26, MONO); ctx.textAlign = 'center';
  labels.forEach((l, i) => ctx.fillText(l, x + i / Math.max(1, labels.length - 1) * w, y + 50)); ctx.fillRect(x, y, w, 3); ctx.restore();
  const lp = eIO(seg(T, t0, t1)); let ex = x, ey = y;
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineJoin = 'round'; ctx.shadowColor = color; ctx.shadowBlur = 24; ctx.beginPath();
  const N = 80; for (let i = 0; i <= N * lp; i++) { const u = i / N, px = x + u * w * .94, py = y - shape(u) * h * .62 - Math.sin(u * 40) * 4 * u; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); ex = px; ey = py; }
  ctx.stroke(); ctx.restore();
  if (lp > 0) { const pulse = .5 + .5 * Math.sin(T * 8); ctx.save(); ctx.fillStyle = color; ctx.globalAlpha *= .35 * pulse; ctx.beginPath(); ctx.arc(ex, ey, 26, 0, 7); ctx.fill(); ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(ex, ey, 11, 0, 7); ctx.fill(); ctx.restore(); }
  return { ex, ey };
}
function graphPaper(alpha = .07, step = 60) { ctx.save(); ctx.strokeStyle = `rgba(244,239,230,${alpha})`; ctx.lineWidth = 2; for (let x = 0; x <= W; x += step) { ctx.beginPath(); ctx.moveTo(x, -80); ctx.lineTo(x, H + 80); ctx.stroke(); } for (let y = 0; y <= H; y += step) { ctx.beginPath(); ctx.moveTo(-80, y); ctx.lineTo(W + 80, y); ctx.stroke(); } ctx.restore(); }
// logo / transparent PNG reveal (scale + blur settle), optional glow
function logo(key, x, y, w, at, o = {}) {
  const im = IMG[key]; if (!im) return; const { dur = .5, glow = null, from = 1.3 } = o;
  const p = eOutQ(seg(T, at, at + dur)); if (p <= 0) return; const h = w * im.height / im.width;
  ctx.save(); ctx.globalAlpha *= p; if (p < .98) ctx.filter = `blur(${((1 - p) * 14).toFixed(1)}px)`; ctx.translate(x, y); const s = lerp(from, 1, p); ctx.scale(s, s);
  if (glow) { ctx.shadowColor = glow; ctx.shadowBlur = 80; } ctx.drawImage(im, -w / 2, -h / 2, w, h); ctx.restore();
}

// ================= TIMELINE + TRANSITIONS =================
function softDraw(layer, k, alpha) {
  ctx.save(); ctx.globalAlpha = alpha * (1 - k); ctx.drawImage(layer, 0, 0); ctx.restore();
  if (k > .01) { const sc = small.getContext('2d'); sc.clearRect(0, 0, small.width, small.height); sc.imageSmoothingQuality = 'high'; sc.drawImage(layer, 0, 0, small.width, small.height);
    ctx.save(); ctx.globalAlpha = alpha * k; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(small, 0, 0, W, H); ctx.restore(); }
}
const TRANS = {
  zoom(e, A, B) { drawOn(layerA, A); drawOn(layerB, B);
    ctx.save(); cam(W / 2, H / 2, lerp(1, 1.35, e)); softDraw(layerA, clamp(e * 1.3), 1); ctx.restore();
    ctx.save(); cam(W / 2, H / 2, lerp(.8, 1, e)); softDraw(layerB, clamp((1 - e) * 1.3), e); ctx.restore(); },
  zoomOut(e, A, B) { drawOn(layerA, A); drawOn(layerB, B);
    ctx.save(); cam(W / 2, H / 2, lerp(1, .78, e)); softDraw(layerA, clamp(e * 1.3), 1); ctx.restore();
    ctx.save(); cam(W / 2, H / 2, lerp(1.25, 1, e)); softDraw(layerB, clamp((1 - e) * 1.3), e); ctx.restore(); },
  whipUp(e, A, B) { ctx.save(); ctx.translate(0, -e * H); A(); ctx.restore(); ctx.save(); ctx.translate(0, (1 - e) * H); B(); ctx.restore(); },
  whipDown(e, A, B) { ctx.save(); ctx.translate(0, e * H); A(); ctx.restore(); ctx.save(); ctx.translate(0, (e - 1) * H); B(); ctx.restore(); },
  whipLeft(e, A, B) { ctx.save(); ctx.translate(-e * W, 0); A(); ctx.restore(); ctx.save(); ctx.translate((1 - e) * W, 0); B(); ctx.restore(); },
  flashCut(e, A, B) { if (e < .5) A(); else B(); const a = 1 - Math.abs(e - .5) * 2; ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = `rgba(255,244,226,${a * .85})`; ctx.fillRect(-80, -80, W + 160, H + 160); ctx.restore(); },
};
let SEQ;
// SEQ entries: { fn, end, tr, d }  — fn draws the shot; at `end` it hands over to the next shot using transition `tr` lasting `d` s
function composeAt(t) {
  T = t; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-over';
  ctx.translate(Math.sin(t * .8) * 5, Math.cos(t * .63) * 7); ctx.rotate(Math.sin(t * .37) * .003);   // the frame never fully stops
  for (let i = 0; i < SEQ.length; i++) {
    const s = SEQ[i];
    if (s.tr && i < SEQ.length - 1) { const a = s.end - s.d / 2, z = s.end + s.d / 2;
      if (t < a) { s.fn(); break; }
      if (t < z) { const e = /whip/.test(s.tr) ? eIOexp(seg(t, a, z)) : eIO(seg(t, a, z)); TRANS[s.tr](e, s.fn, SEQ[i + 1].fn); break; }
    } else { s.fn(); break; }
  }
  // poster-style corner meta (difference blend reads on paper and on dark)
  const cm = (typeof CONFIG !== 'undefined' && CONFIG.corners) || null;
  if (cm) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.save(); ctx.globalCompositeOperation = 'difference'; ctx.globalAlpha = .8 * seg(t, .3, .9); ctx.fillStyle = '#f4efe6';
    setF(24, MONO, 600); ctx.letterSpacing = '4px'; ctx.textAlign = 'left'; ctx.fillText(cm[0] || '', 56, 96); ctx.textAlign = 'center'; ctx.fillText(cm[1] || '', W / 2, 96); ctx.textAlign = 'right'; ctx.fillText(cm[2] || '', W - 56, 96); ctx.restore(); }
  const fo = seg(t, DUR - .6, DUR - .05); if (fo > 0) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(0,0,0,${fo})`; ctx.fillRect(0, 0, W, H); }
}

// ---------- film: dust, scratches, light leak, grain, vignette ----------
function filmLayer(frame) {
  const t = frame / FPS, r = rng(Math.floor(frame / 2) * 97 + 11);
  octx.save();
  for (let i = 0; i < 1 + (r() * 4 | 0); i++) { octx.globalAlpha = .2 + r() * .3; octx.fillStyle = r() > .5 ? '#000' : '#fff8e8'; octx.beginPath(); octx.ellipse(r() * W, r() * H, 1 + r() * 4, 1 + r() * 3, r() * 3, 0, 7); octx.fill(); }
  if (r() > .72) { octx.globalAlpha = .1 + r() * .1; octx.fillStyle = r() > .5 ? '#000' : '#fff'; octx.fillRect(r() * W, 0, 1.5, H); }
  const lk = Math.max(0, Math.sin(t * .55 + 1.2)) ** 3 * .18;
  if (lk > .01) { const g = octx.createRadialGradient(W * 1.05, H * .2, 0, W * 1.05, H * .2, W * .9); g.addColorStop(0, `rgba(255,140,60,${lk})`); g.addColorStop(1, 'rgba(255,140,60,0)'); octx.globalAlpha = 1; octx.globalCompositeOperation = 'screen'; octx.fillStyle = g; octx.fillRect(0, 0, W, H); }
  octx.restore();
}
function grain(frame) {
  if (typeof CONFIG === 'undefined' || CONFIG.film !== false) filmLayer(frame);
  const r = rng(frame * 13 + 1); octx.save(); octx.globalAlpha = .06;
  for (let i = 0; i < 5000; i++) { const v = r() > .5 ? 255 : 0; octx.fillStyle = `rgb(${v},${v},${v})`; octx.fillRect(r() * W, r() * H, 2, 2); }
  octx.restore();
}
function vignette() { const g = octx.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.45)'); octx.fillStyle = g; octx.fillRect(0, 0, W, H); }

window.setup = async (tm) => {
  TM = tm.phrases; DUR = tm.duration + .35;
  if (CONFIG.palette) Object.entries(CONFIG.palette).forEach(([k, v]) => { window.eval(`${k} = '${v}'`); });
  await Promise.all(['400 100px Anton', '600 30px "IBM Plex Mono"', '400 30px "IBM Plex Mono"', 'italic 400 60px "Instrument Serif"', '800 40px Archivo'].map(f => document.fonts.load(f)));
  if (CONFIG.fonts) await Promise.all(CONFIG.fonts.map(f => document.fonts.load(f)));
  await loadAssets(ASSETS); SEQ = buildSeq(); return Math.ceil(DUR * FPS);
};
window.renderFrame = function (frame) {
  octx.setTransform(1, 0, 0, 1, 0, 0); octx.globalAlpha = 1; octx.clearRect(0, 0, W, H);
  for (let k = 0; k < SUB; k++) {                       // motion blur: average SUB sub-frames over a 180° shutter
    const t = (frame + (k / SUB - .5) * SHUTTER) / FPS;
    const c = frameC.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H);
    ctx = c; composeAt(Math.max(0, t));
    octx.globalAlpha = 1 / (k + 1); octx.drawImage(frameC, 0, 0);
  }
  octx.globalAlpha = 1; if (typeof CONFIG === 'undefined' || CONFIG.vignette !== false) vignette(); grain(frame);
};
