/* comic-props.js — STYLE 3 cute props + comic motion helpers (uses c2 from toon-kit, T/P/wt from doc-kit). */
const PAPER3 = '#fff8ec';
function pop(at, dur = .35) { return T < at ? 0 : eBack(clamp((T - at) / dur)); }            // overshoot scale 0 -> 1
function popAt(x, y, at, fn, dur = .35) { const k = pop(at, dur); if (k <= 0) return; c2.save(); c2.translate(x, y); c2.scale(k, k); fn(); c2.restore(); }
function talking(role) { return TM.some(p => p.role === role && T >= p.s - .05 && T <= p.e + .05); }
function mouthFor(role, base = 'smile') { if (!talking(role)) return base; const e = ENV[Math.floor(T * 30)] || 0; return e > .3 ? 'open' : 'smile'; }
function bobFor(role, amp = 8) { return talking(role) ? Math.abs(Math.sin(T * 9)) * amp : Math.sin(T * 2.2) * 3; }
function blinkNow(seed = 0) { const ph = (T + seed) % 3.4; return ph < .12 ? 1 - Math.abs(ph - .06) / .06 : 0; }
function page(bg = PAPER3) { c2.fillStyle = bg; c2.fillRect(-100, -100, 1280, 2120); c2.save(); c2.globalAlpha = .05; c2.fillStyle = '#2b2140'; for (let y = 0; y < 1920; y += 26) for (let x = (y / 26 % 2) * 13; x < 1080; x += 26) { c2.beginPath(); c2.arc(x, y, 2.2, 0, 7); c2.fill(); } c2.restore(); }
function tagDramatized() { c2.save(); c2.font = '700 24px "Comic Neue"'; c2.textAlign = 'right'; c2.fillStyle = 'rgba(43,33,64,.55)'; c2.fillText('DRAMATIZED COMIC', 1040, 50); c2.restore(); }
// narration box that types itself in while the narrator reads
function narrate(text, x, y, w, at, dur, size = 40) { if (T < at - .1) return; const n = Math.max(1, Math.floor(text.length * clamp((T - at) / Math.max(.3, dur)))); const k = pop(at - .1, .3);
  c2.save(); c2.translate(x, y); c2.scale(1, k); c2.translate(-x, -y); narrationFull(text, text.slice(0, n), x, y, w, size); c2.restore(); }
function narrationFull(full, shown, x, y, w, size) { c2.font = `700 ${size}px "Comic Neue"`; const lines = wrap(full, w - 50), h = lines.length * size * 1.18 + 36;
  rr(x, y, w, h, 4); shape('#fff3a0', 7, true); c2.fillStyle = LINE; c2.textAlign = 'left'; c2.textBaseline = 'top'; let left = shown.length;
  lines.forEach((l, i) => { const part = l.slice(0, Math.max(0, left)); left -= l.length + 1; c2.fillText(part, x + 25, y + 20 + i * size * 1.18); }); return h; }
function bigNumber(text, x, y, size, fill, at, rot = -.05) { popAt(x, y, at, () => { c2.rotate(rot); c2.font = `${size}px Bangers`; c2.letterSpacing = '3px'; c2.textAlign = 'center'; c2.textBaseline = 'middle'; c2.lineJoin = 'round';
  c2.fillStyle = LINE; c2.fillText(text, 8, 10); c2.lineWidth = size * .16; c2.strokeStyle = LINE; c2.strokeText(text, 0, 0); c2.fillStyle = fill; c2.fillText(text, 0, 0); }); }

// ---------- props ----------
function computer(x, y, s, t) { c2.save(); c2.translate(x, y); c2.scale(s, s);
  rr(-260, 40, 520, 40, 12); shape('#c89f6b', 7, true);                                  // desk
  rr(-170, -250, 340, 280, 30); shape('#efe3c8', 7, true); rr(-140, -222, 280, 200, 16); shape('#1f2a44', 6, false);   // CRT
  c2.fillStyle = '#7CFF8A'; const px = 12, ox = -40 + Math.sin(t * 2) * 60, oy = -140 + Math.cos(t * 3) * 20;
  [[0,0],[1,0],[2,0],[1,-1],[1,1],[-1,1],[3,1],[-1,-1],[3,-1]].forEach(([a, b]) => c2.fillRect(ox + a * px, oy + b * px, px - 2, px - 2));
  c2.fillStyle = '#ff6b8b'; for (let i = 0; i < 4; i++) c2.fillRect(-110 + i * 60, -190 + ((t * 80 + i * 40) % 140), 10, 10);
  c2.fillStyle = '#fff'; for (let i = 0; i < 12; i++) c2.fillRect(-130 + (i * 37) % 260, -215 + (i * 53) % 190, 3, 3);
  rr(-60, 30, 120, 18, 6); shape('#efe3c8', 6, false); rr(-150, 50, 300, 22, 10); shape('#ddd0b5', 5, false); c2.restore(); }
function moneyBag(x, y, s, label = '$') { c2.save(); c2.translate(x, y); c2.scale(s, s);
  c2.beginPath(); c2.moveTo(-40, -110); c2.quadraticCurveTo(0, -80, 40, -110); c2.lineTo(30, -80); c2.bezierCurveTo(120, -40, 110, 60, 0, 60); c2.bezierCurveTo(-110, 60, -120, -40, -30, -80); c2.closePath(); shape('#c9a96e', 7, true);
  rr(-40, -95, 80, 18, 8); shape('#8a6a3a', 5, false); c2.font = '64px Bangers'; c2.textAlign = 'center'; c2.textBaseline = 'middle'; c2.fillStyle = '#2f8f4e'; c2.fillText(label, 0, 0); c2.restore(); }
function coin(x, y, s) { c2.save(); c2.translate(x, y); c2.scale(s, s); circ(0, 0, 26, '#ffd166', 5); c2.font = '30px Bangers'; c2.textAlign = 'center'; c2.textBaseline = 'middle'; c2.fillStyle = '#c98a00'; c2.fillText('$', 0, 2); c2.restore(); }
function rocket(x, y, s, o = {}) { const { flame = 0, tint = null, glow = 0, rot = 0 } = o; c2.save(); c2.translate(x, y); c2.rotate(rot); c2.scale(s, s);
  if (glow > 0) { c2.save(); c2.globalAlpha = glow; const g = c2.createRadialGradient(0, -150, 20, 0, -150, 260); g.addColorStop(0, 'rgba(255,220,90,.9)'); g.addColorStop(1, 'rgba(255,220,90,0)'); c2.fillStyle = g; c2.fillRect(-300, -420, 600, 560); c2.restore(); }
  if (flame > 0) { const f = flame * (1 + Math.sin(T * 40) * .12); c2.beginPath(); c2.moveTo(-38, 0); c2.quadraticCurveTo(0, 160 * f, 38, 0); c2.closePath(); shape('#ff9f1c', 6, false); c2.beginPath(); c2.moveTo(-20, 0); c2.quadraticCurveTo(0, 90 * f, 20, 0); c2.closePath(); c2.fillStyle = '#fff2a8'; c2.fill(); }
  const body = tint || '#ffffff';
  c2.beginPath(); c2.moveTo(-60, -40); c2.lineTo(-110, 10); c2.lineTo(-60, 0); c2.closePath(); shape(tint || '#ff5a5f', 6, false); c2.beginPath(); c2.moveTo(60, -40); c2.lineTo(110, 10); c2.lineTo(60, 0); c2.closePath(); shape(tint || '#ff5a5f', 6, false);
  c2.beginPath(); c2.moveTo(-60, 0); c2.lineTo(-60, -230); c2.quadraticCurveTo(0, -380, 60, -230); c2.lineTo(60, 0); c2.closePath(); shape(body, 7, true);
  c2.beginPath(); c2.moveTo(-60, -230); c2.quadraticCurveTo(0, -380, 60, -230); c2.quadraticCurveTo(0, -250, -60, -230); c2.closePath(); shape(tint || '#ff5a5f', 6, false);
  circ(0, -170, 30, '#9fdcff', 6); c2.fillStyle = 'rgba(255,255,255,.7)'; c2.beginPath(); c2.arc(-10, -180, 9, 0, 7); c2.fill();
  rr(-60, -40, 120, 18, 6); shape(tint || '#4d96ff', 5, false); c2.restore(); }
function puff(x, y, r, col = '#ffffff') { circ(x, y, r, col, 6, false); }
function explosion(x, y, k) { if (k <= 0) return; const r = rng(9); c2.save(); c2.translate(x, y); c2.scale(k, k);
  for (let i = 0; i < 9; i++) { const a = r() * 6.28, d = 40 + r() * 90; puff(Math.cos(a) * d, Math.sin(a) * d, 60 + r() * 40, i % 2 ? '#ffd166' : '#ff9f1c'); }
  for (let i = 0; i < 6; i++) { const a = r() * 6.28, d = 30 + r() * 60; puff(Math.cos(a) * d, Math.sin(a) * d - 20, 50 + r() * 30, '#d9d4e8'); } c2.restore(); }
function launchPad(x, y, w = 420) { rr(x - w / 2, y, w, 40, 10); shape('#8b95a8', 7, true); rr(x + w / 2 - 70, y - 380, 30, 380, 6); shape('#ff5a5f', 6, false); for (let i = 0; i < 6; i++) { c2.lineWidth = 5; c2.strokeStyle = LINE; c2.beginPath(); c2.moveTo(x + w / 2 - 70, y - i * 64); c2.lineTo(x + w / 2 - 40, y - i * 64 - 32); c2.stroke(); } }
function car(x, y, s) { c2.save(); c2.translate(x, y); c2.scale(s, s); rr(-170, -90, 340, 90, 40); shape('#ff5a5f', 7, true); c2.beginPath(); c2.moveTo(-100, -88); c2.quadraticCurveTo(-60, -170, 40, -170); c2.quadraticCurveTo(100, -165, 120, -88); c2.closePath(); shape('#ff5a5f', 7, false);
  c2.beginPath(); c2.moveTo(-70, -95); c2.quadraticCurveTo(-45, -150, 20, -150); c2.lineTo(20, -95); c2.closePath(); shape('#9fdcff', 5, false); c2.beginPath(); c2.moveTo(40, -95); c2.lineTo(40, -150); c2.quadraticCurveTo(85, -145, 100, -95); c2.closePath(); shape('#9fdcff', 5, false);
  circ(-100, 0, 42, LINE, 0); circ(-100, 0, 20, '#c9c3e8', 5); circ(100, 0, 42, LINE, 0); circ(100, 0, 20, '#c9c3e8', 5);
  bolt(0, -42, .45); c2.restore(); }
function bolt(x, y, s, fill = '#ffd166') { c2.save(); c2.translate(x, y); c2.scale(s, s); c2.beginPath(); c2.moveTo(10, -60); c2.lineTo(-30, 10); c2.lineTo(0, 10); c2.lineTo(-10, 60); c2.lineTo(30, -10); c2.lineTo(0, -10); c2.closePath(); shape(fill, 6, false); c2.restore(); }
function wallet(x, y, s) { c2.save(); c2.translate(x, y); c2.scale(s, s); rr(-150, -100, 300, 200, 30); shape('#a0704e', 7, true); rr(-150, -100, 300, 70, [30, 30, 0, 0]); shape('#7a5236', 6, false); c2.restore(); }
function moth(x, y, s) { c2.save(); c2.translate(x, y); c2.scale(s, s); const f = Math.sin(T * 18) * .5 + .7; c2.save(); c2.scale(f, 1); c2.beginPath(); c2.ellipse(-26, -6, 26, 18, -.4, 0, 7); shape('#e9e2f5', 5, false); c2.beginPath(); c2.ellipse(26, -6, 26, 18, .4, 0, 7); shape('#e9e2f5', 5, false); c2.restore(); rr(-6, -20, 12, 40, 6); shape('#7a6a8f', 4, false); c2.restore(); }
function battery(x, y, label, v, at) { if (T < at - .1) return; const k = pop(at); c2.save(); c2.translate(x, y); c2.scale(k, k);
  rr(-150, -60, 300, 120, 18); shape('#fff', 7, true); rr(150, -25, 24, 50, 6); shape('#fff', 6, false); const col = v > .5 ? '#3ccf91' : v > .25 ? '#ffd166' : '#ff5a5f';
  rr(-135, -45, 270 * Math.max(.04, v), 90, 10); shape(col, 0, false); c2.font = '44px Bangers'; c2.letterSpacing = '2px'; c2.textAlign = 'center'; c2.textBaseline = 'middle'; c2.fillStyle = LINE; c2.fillText(label, 0, 4); c2.restore(); }
function station(x, y, s) { c2.save(); c2.translate(x, y); c2.scale(s, s); c2.rotate(Math.sin(T * .6) * .03);
  [-1, 1].forEach(d => { rr(d * 140 - (d > 0 ? 0 : 160), -50, 160, 100, 6); shape('#4d96ff', 6, true); c2.strokeStyle = 'rgba(255,255,255,.5)'; c2.lineWidth = 3; for (let i = 1; i < 4; i++) { c2.beginPath(); c2.moveTo(d * 140 - (d > 0 ? 0 : 160) + i * 40, -50); c2.lineTo(d * 140 - (d > 0 ? 0 : 160) + i * 40, 50); c2.stroke(); } });
  rr(-140, -16, 280, 32, 10); shape('#c9c3e8', 6, false); rr(-60, -70, 120, 140, 40); shape('#fff', 7, true); circ(0, 0, 22, '#9fdcff', 5); c2.restore(); }
function stars(seed = 3, n = 60) { const r = rng(seed); c2.save(); for (let i = 0; i < n; i++) { const x = r() * 1080, y = r() * 1920, tw = .5 + .5 * Math.sin(T * 3 + i); c2.globalAlpha = .4 + .6 * tw; c2.fillStyle = '#fff'; c2.beginPath(); c2.arc(x, y, 1.5 + r() * 3, 0, 7); c2.fill(); } c2.restore(); }
function crown(x, y, s) { c2.save(); c2.translate(x, y); c2.scale(s, s); c2.beginPath(); c2.moveTo(-80, 30); c2.lineTo(-90, -40); c2.lineTo(-45, -5); c2.lineTo(0, -60); c2.lineTo(45, -5); c2.lineTo(90, -40); c2.lineTo(80, 30); c2.closePath(); shape('#ffd166', 7, true); circ(0, -60, 12, '#ff5a5f', 5); circ(-90, -40, 10, '#4d96ff', 5); circ(90, -40, 10, '#3ccf91', 5); c2.restore(); }
function plane(x, y, s, rot) { c2.save(); c2.translate(x, y); c2.rotate(rot); c2.scale(s, s); rr(-70, -18, 140, 36, 18); shape('#fff', 6, true); c2.beginPath(); c2.moveTo(-10, -10); c2.lineTo(-40, -70); c2.lineTo(10, -10); c2.closePath(); shape('#4d96ff', 5, false); c2.beginPath(); c2.moveTo(-10, 10); c2.lineTo(-40, 70); c2.lineTo(10, 10); c2.closePath(); shape('#4d96ff', 5, false); circ(50, -2, 8, '#9fdcff', 4); c2.restore(); }
function suitcase(x, y, s) { c2.save(); c2.translate(x, y); c2.scale(s, s); rr(-70, -100, 140, 100, 14); shape('#ff8a65', 7, true); rr(-25, -125, 50, 30, 10); c2.lineWidth = 7; c2.strokeStyle = LINE; c2.stroke(); c2.restore(); }
function xMark(x, y, s, at) { const k = pop(at, .25); if (k <= 0) return; c2.save(); c2.translate(x, y); c2.scale(k * s, k * s); c2.lineCap = 'round'; c2.lineWidth = 34; c2.strokeStyle = LINE; c2.beginPath(); c2.moveTo(-70, -70); c2.lineTo(70, 70); c2.moveTo(70, -70); c2.lineTo(-70, 70); c2.stroke(); c2.lineWidth = 20; c2.strokeStyle = '#ff3b5c'; c2.stroke(); c2.restore(); }
function commentBox(x, y, w, at, text) { const k = pop(at); if (k <= 0) return; c2.save(); c2.translate(x, y); c2.scale(k, k); rr(-w / 2, -60, w, 120, 26); shape('#fff', 7, true); circ(-w / 2 + 70, 0, 34, '#ffd166', 6); c2.font = '700 44px "Comic Neue"'; c2.textAlign = 'left'; c2.textBaseline = 'middle'; c2.fillStyle = LINE; c2.fillText(text, -w / 2 + 125, 2); c2.restore(); }
// lon/lat -> map coords (same projection as geo/world.js)
function geo(lon, lat) { const la = clamp(lat, -60, 84); return [(lon + 180) / 360 * 1000, 500 - (Math.log(Math.tan(Math.PI / 4 + la * Math.PI / 180 / 2.5)) * 1.25 / Math.PI * 500 + 250)]; }
