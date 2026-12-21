/* comic-kit.js — STYLE 3 cute comic layer (loads after toon-kit.js).
   Chibi characters (big head, bean body, stubby limbs, sparkly eyes) + comic-page grammar:
   panels, narration boxes, burst bubbles, thought bubbles, speed lines, sparkles, sweat drops. */
const INKW = 8;   // comic outline weight

// ---------- chibi character ----------
// chibi(x, feetY, scale, o)  o: skin, hair, hairStyle ('bob'|'spiky'|'buns'|'curly'|'bald'), outfit, hat ('chef'|null),
//   eyes ('normal'|'happy'|'stars'|'shock'|'worried'), mouth ('smile'|'open'|'cat'|'wavy'|'shout'), arms [l,r] degrees,
//   blush, sweat, tilt (rad), bob (px), squash (0..), look (-1..1), blink 0..1
function chibi(x, y, s, o = {}) {
  const { skin = '#ffe0c7', hair = '#3a2a4a', hairStyle = 'bob', outfit = '#4d96ff', hat = null, eyes = 'normal', mouth = 'smile',
    arms = [210, -30], blush = true, sweat = false, tilt = 0, bob = 0, squash = 0, look = 0, blink = 0, apron = false } = o;
  c2.save(); c2.translate(x, y - bob); c2.rotate(tilt); c2.scale(s * (1 + squash * .12), s * (1 - squash * .12));
  c2.lineJoin = 'round'; c2.lineCap = 'round';
  // feet
  [-34, 34].forEach(dx => { c2.beginPath(); c2.ellipse(dx, -16, 30, 20, 0, 0, Math.PI * 2); shape('#3a2a4a', INKW, false); });
  // bean body
  c2.beginPath(); c2.moveTo(-70, -30); c2.bezierCurveTo(-92, -120, -70, -200, 0, -205); c2.bezierCurveTo(70, -200, 92, -120, 70, -30); c2.quadraticCurveTo(0, -12, -70, -30); c2.closePath(); shape(outfit, INKW, true);
  if (apron) { c2.beginPath(); c2.moveTo(-42, -40); c2.lineTo(-38, -150); c2.lineTo(38, -150); c2.lineTo(42, -40); c2.quadraticCurveTo(0, -30, -42, -40); c2.closePath(); shape('#fff', 6, false); }
  // stubby arms
  const arm = (side, deg) => { const sx = side * 66, sy = -150, a = deg * Math.PI / 180, ex = sx + Math.cos(a) * 70, ey = sy + Math.sin(a) * 70;
    c2.lineWidth = 34 + INKW; c2.strokeStyle = LINE; c2.beginPath(); c2.moveTo(sx, sy); c2.lineTo(ex, ey); c2.stroke();
    c2.lineWidth = 34; c2.strokeStyle = outfit; c2.beginPath(); c2.moveTo(sx, sy); c2.lineTo(ex, ey); c2.stroke(); circ(ex, ey, 22, skin, INKW); };
  arm(-1, arms[0]); arm(1, arms[1]);
  // head (big)
  const hy = -335, R = 150;
  if (hairStyle === 'buns') { circ(-118, hy - 112, 52, hair, INKW); circ(118, hy - 112, 52, hair, INKW); }
  if (hairStyle === 'curly') for (let i = 0; i < 11; i++) { const a = Math.PI + i / 10 * Math.PI; circ(Math.cos(a) * 150, hy + Math.sin(a) * 140, 50, hair, INKW); }
  if (hairStyle === 'bob') { c2.beginPath(); c2.ellipse(0, hy + 10, R + 26, R + 18, 0, 0, Math.PI * 2); shape(hair, INKW, false); }
  c2.beginPath(); c2.ellipse(0, hy, R, R * .93, 0, 0, Math.PI * 2); shape(skin, INKW, true);
  // fringe / top hair
  if (hairStyle === 'bob' || hairStyle === 'buns') { c2.beginPath(); c2.moveTo(-R - 4, hy + 10); c2.bezierCurveTo(-R, hy - 170, R, hy - 170, R + 4, hy + 10);
    c2.quadraticCurveTo(R - 20, hy - 40, 60, hy - 70); c2.quadraticCurveTo(40, hy - 30, 0, hy - 60); c2.quadraticCurveTo(-40, hy - 25, -70, hy - 68); c2.quadraticCurveTo(-R + 20, hy - 40, -R - 4, hy + 10); c2.closePath(); shape(hair, INKW, false); }
  if (hairStyle === 'spiky') { c2.beginPath(); c2.moveTo(-R, hy - 10); for (let i = 0; i <= 8; i++) { const px = -R + i * (2 * R / 8), py = hy - 120 - (i % 2 ? 70 : 0) + Math.abs(i - 4) * 12; c2.lineTo(px, py); } c2.lineTo(R, hy - 10); c2.quadraticCurveTo(0, hy - 90, -R, hy - 10); c2.closePath(); shape(hair, INKW, false); }
  if (hairStyle === 'curly') { c2.beginPath(); c2.moveTo(-R + 6, hy - 20); c2.quadraticCurveTo(0, hy - 175, R - 6, hy - 20); c2.quadraticCurveTo(0, hy - 80, -R + 6, hy - 20); c2.closePath(); shape(hair, INKW, false); }
  // face
  const ex = look * 14, ey = hy + 30, gap = 56;
  const eye = (dx) => { const X = dx + ex;
    if (eyes === 'happy') { c2.lineWidth = 9; c2.strokeStyle = LINE; c2.beginPath(); c2.arc(X, ey + 8, 20, Math.PI * 1.1, Math.PI * 1.9); c2.stroke(); return; }
    if (eyes === 'stars') { star(X, ey, 30, 13, '#ffd166'); return; }
    if (eyes === 'shock') { circ(X, ey, 28, '#fff', 7); circ(X + look * 6, ey, 8, LINE, 0); return; }
    const h = 34 * (1 - blink) + 2; c2.beginPath(); c2.ellipse(X, ey, 24, h, 0, 0, Math.PI * 2); c2.fillStyle = LINE; c2.fill();
    if (blink < .5) { c2.fillStyle = '#fff'; c2.beginPath(); c2.arc(X - 8, ey - 12, 9, 0, 7); c2.fill(); c2.beginPath(); c2.arc(X + 9, ey + 10, 4.5, 0, 7); c2.fill(); }
    if (eyes === 'worried') { c2.lineWidth = 7; c2.strokeStyle = LINE; c2.beginPath(); c2.moveTo(X - 26, ey - 52 + (dx < 0 ? 12 : 0)); c2.lineTo(X + 26, ey - 52 + (dx < 0 ? 0 : 12)); c2.stroke(); } };
  eye(-gap); eye(gap);
  if (blush) { c2.fillStyle = 'rgba(255,120,140,.45)'; [-96, 96].forEach(dx => { c2.beginPath(); c2.ellipse(dx + ex * .5, ey + 52, 26, 15, 0, 0, Math.PI * 2); c2.fill(); }); }
  const my = ey + 62, mx = ex; c2.lineWidth = 7; c2.strokeStyle = LINE; c2.beginPath();
  if (mouth === 'smile') { c2.arc(mx, my - 8, 16, .15 * Math.PI, .85 * Math.PI); c2.stroke(); }
  else if (mouth === 'cat') { c2.moveTo(mx - 22, my - 4); c2.quadraticCurveTo(mx - 11, my + 10, mx, my - 2); c2.quadraticCurveTo(mx + 11, my + 10, mx + 22, my - 4); c2.stroke(); }
  else if (mouth === 'open') { c2.moveTo(mx - 20, my - 8); c2.quadraticCurveTo(mx, my + 34, mx + 20, my - 8); c2.closePath(); c2.fillStyle = '#c2405a'; c2.fill(); c2.stroke(); }
  else if (mouth === 'shout') { c2.ellipse(mx, my + 6, 20, 26, 0, 0, Math.PI * 2); c2.fillStyle = '#c2405a'; c2.fill(); c2.stroke(); }
  else { c2.moveTo(mx - 24, my); for (let i = 1; i <= 4; i++) c2.lineTo(mx - 24 + i * 12, my + (i % 2 ? -7 : 3)); c2.stroke(); }
  if (sweat) drop(R * .8, hy - 50, 1);
  if (hat === 'chef') { rr(-90, hy - 205, 180, 70, 14); shape('#fff', INKW, false); circ(-60, hy - 220, 56, '#fff', INKW); circ(60, hy - 220, 56, '#fff', INKW); circ(0, hy - 250, 68, '#fff', INKW); c2.fillStyle = '#fff'; c2.fillRect(-82, hy - 215, 164, 60); }
  c2.restore();
}
function star(x, y, R, r, fill, rot = -Math.PI / 2) { c2.beginPath(); for (let i = 0; i < 10; i++) { const a = rot + i * Math.PI / 5, d = i % 2 ? r : R; c2.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); } c2.closePath(); shape(fill, 6, false); }
function drop(x, y, s) { c2.save(); c2.translate(x, y); c2.scale(s, s); c2.beginPath(); c2.moveTo(0, -34); c2.bezierCurveTo(22, -6, 24, 20, 0, 22); c2.bezierCurveTo(-24, 20, -22, -6, 0, -34); shape('#9fdcff', 6, false); c2.restore(); }
function sparkle(x, y, s = 1) { c2.save(); c2.translate(x, y); c2.scale(s, s); c2.beginPath(); c2.moveTo(0, -40); c2.quadraticCurveTo(6, -6, 40, 0); c2.quadraticCurveTo(6, 6, 0, 40); c2.quadraticCurveTo(-6, 6, -40, 0); c2.quadraticCurveTo(-6, -6, 0, -40); shape('#fff6b0', 5, false); c2.restore(); }

// ---------- comic page grammar ----------
// panel(x, y, w, h, bg, fn): a bordered panel; fn draws its contents clipped inside
function panel(x, y, w, h, bg, fn, skew = 0) {
  c2.save(); c2.beginPath(); c2.moveTo(x + skew, y); c2.lineTo(x + w, y); c2.lineTo(x + w - skew, y + h); c2.lineTo(x, y + h); c2.closePath();
  c2.save(); c2.translate(10, 12); c2.fillStyle = 'rgba(43,33,64,.25)'; c2.fill(); c2.restore();
  c2.fillStyle = bg; c2.fill(); c2.save(); c2.clip(); fn(); c2.restore(); c2.lineWidth = 12; c2.strokeStyle = LINE; c2.stroke(); c2.restore();
}
function speedLines(cx, cy, n = 36, col = 'rgba(255,255,255,.55)', inner = 260, outer = 1400) { c2.save(); c2.fillStyle = col; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, w = .025;
  c2.beginPath(); c2.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner); c2.lineTo(cx + Math.cos(a - w) * outer, cy + Math.sin(a - w) * outer); c2.lineTo(cx + Math.cos(a + w) * outer, cy + Math.sin(a + w) * outer); c2.fill(); } c2.restore(); }
// narration box (classic yellow caption box)
function narration(text, x, y, w, size = 44) { c2.save(); c2.font = `700 ${size}px "Comic Neue"`; const lines = wrap(text, w - 50); const h = lines.length * size * 1.15 + 36;
  rr(x, y, w, h, 4); shape('#fff3a0', 7, true); c2.fillStyle = LINE; c2.textAlign = 'left'; c2.textBaseline = 'top'; lines.forEach((l, i) => c2.fillText(l, x + 25, y + 20 + i * size * 1.15)); c2.restore(); return h; }
function wrap(text, maxW) { const ws = text.split(' '), out = []; let cur = ''; ws.forEach(w => { const t = cur ? cur + ' ' + w : w; if (c2.measureText(t).width > maxW && cur) { out.push(cur); cur = w; } else cur = t; }); if (cur) out.push(cur); return out; }
// spiky shout bubble
function burst(x, y, rx, ry, text, fill = '#fff', col = '#ff3b5c', size = 96, spikes = 16, rot = -.06) {
  c2.save(); c2.translate(x, y); c2.rotate(rot); c2.beginPath(); for (let i = 0; i < spikes * 2; i++) { const a = i / (spikes * 2) * Math.PI * 2, k = i % 2 ? .78 : 1.08; c2.lineTo(Math.cos(a) * rx * k, Math.sin(a) * ry * k); } c2.closePath(); shape(fill, INKW, true);
  c2.font = `${size}px Bangers`; c2.textAlign = 'center'; c2.textBaseline = 'middle'; c2.letterSpacing = '3px'; c2.lineWidth = 10; c2.strokeStyle = LINE; c2.strokeText(text, 0, 4); c2.fillStyle = col; c2.fillText(text, 0, 4); c2.restore();
}
// round speech bubble with tail pointing to (tx, ty)
function speech(x, y, w, h, text, tx, ty, size = 52) {
  c2.save(); c2.beginPath(); c2.ellipse(x, y, w / 2, h / 2, 0, 0, Math.PI * 2); const a = Math.atan2(ty - y, tx - x);
  const p1 = [x + Math.cos(a - .25) * w * .42, y + Math.sin(a - .25) * h * .42], p2 = [x + Math.cos(a + .25) * w * .42, y + Math.sin(a + .25) * h * .42];
  c2.moveTo(p1[0], p1[1]); c2.lineTo(tx, ty); c2.lineTo(p2[0], p2[1]); shape('#fff', INKW, true);
  c2.beginPath(); c2.ellipse(x, y, w / 2 - 4, h / 2 - 4, 0, 0, Math.PI * 2); c2.fillStyle = '#fff'; c2.fill();
  c2.font = `700 ${size}px "Comic Neue"`; c2.textAlign = 'center'; c2.textBaseline = 'middle'; c2.fillStyle = LINE; const ls = text.split('\n'); ls.forEach((l, i) => c2.fillText(l, x, y + (i - (ls.length - 1) / 2) * size * 1.1)); c2.restore();
}
// thought bubble: cloud + trailing dots toward (tx, ty); fn draws the dream inside
function thought(x, y, r, tx, ty, fn) {
  c2.save(); [[.18, .16], [.32, .1]].forEach(([k, rr2], i) => circ(lerp2(tx, x, .25 + i * .2), lerp2(ty, y, .25 + i * .2), r * rr2, '#fff', INKW, true));
  c2.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; c2.moveTo(x + Math.cos(a) * r * .8 + r * .28, y + Math.sin(a) * r * .62); c2.arc(x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .62, r * .28, 0, Math.PI * 2); }
  shape('#fff', INKW, true); c2.beginPath(); c2.ellipse(x, y, r * .95, r * .75, 0, 0, Math.PI * 2); c2.fillStyle = '#fff'; c2.fill();
  c2.save(); c2.beginPath(); c2.ellipse(x, y, r * .9, r * .7, 0, 0, Math.PI * 2); c2.clip(); fn(); c2.restore(); c2.restore();
}
function lerp2(a, b, k) { return a + (b - a) * k; }
function comicTitle(text, x, y, size = 150, fill = '#ffd166', rot = -.04) { c2.save(); c2.translate(x, y); c2.rotate(rot); c2.font = `${size}px Bangers`; c2.letterSpacing = '4px'; c2.textAlign = 'center'; c2.textBaseline = 'middle'; c2.lineJoin = 'round';
  c2.fillStyle = LINE; c2.fillText(text, 10, 12); c2.lineWidth = size * .14; c2.strokeStyle = LINE; c2.strokeText(text, 0, 0); c2.fillStyle = fill; c2.fillText(text, 0, 0); c2.restore(); }
