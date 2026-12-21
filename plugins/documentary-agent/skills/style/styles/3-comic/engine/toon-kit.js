/* toon-kit.js — STYLE 3 (2D animated) drawing library. Flat vector look: pastel fills, one dark outline colour,
   soft offset shadows, rounded shapes. Everything is drawn in code, so any topic can reuse the same cast and props. */
const TW = 1080, TH = 1920;
const LINE = '#2b2140';                       // the single outline colour
const PAL = { sky1: '#ffd8b8', sky2: '#bfe3ff', grass: '#9ad18b', road: '#5b5470', walk: '#e9dccb', cream: '#fff4e2',
  red: '#ff5a5f', coral: '#ff8a65', yellow: '#ffd166', teal: '#2ec4b6', blue: '#4d96ff', purple: '#9b7bff', pink: '#ff9ecb', green: '#3ccf91',
  skin: ['#ffd7b5', '#f1b98c', '#c98b5e', '#8d5a3b'], hair: ['#2b2140', '#6b3e26', '#e0a13b', '#b5462f'] };
let c2;   // drawing context (set by the scene)

function rr(x, y, w, h, r) { c2.beginPath(); c2.roundRect(x, y, w, h, r); }
function shape(fill, lw = 6, shadow = true) {
  if (shadow) { c2.save(); c2.translate(8, 10); c2.fillStyle = 'rgba(43,33,64,.18)'; c2.fill(); c2.restore(); }
  c2.fillStyle = fill; c2.fill(); if (lw) { c2.lineWidth = lw; c2.strokeStyle = LINE; c2.lineJoin = 'round'; c2.stroke(); }
}
function circ(x, y, r, fill, lw = 6, sh = false) { c2.beginPath(); c2.arc(x, y, r, 0, Math.PI * 2); shape(fill, lw, sh); }

// ---------- world ----------
function sky(t = 0) {
  const g = c2.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, PAL.sky2); g.addColorStop(1, PAL.sky1); c2.fillStyle = g; c2.fillRect(-200, -200, TW + 400, TH + 400);
  circ(880, 470, 100, '#fff1a8', 0); circ(880, 470, 72, '#ffe066', 0);
  cloud(180 + (t * 12) % 1400 - 200, 260, 1); cloud(620 - (t * 8) % 1400 + 700, 470, .75);
}
function cloud(x, y, s) { c2.save(); c2.translate(x, y); c2.scale(s, s); c2.beginPath(); c2.arc(0, 0, 60, Math.PI * .5, Math.PI * 1.5); c2.arc(70, -45, 75, Math.PI, 0); c2.arc(150, -10, 55, Math.PI * 1.3, Math.PI * .5); c2.closePath(); c2.fillStyle = '#ffffff'; c2.globalAlpha = .9; c2.fill(); c2.restore(); }
function building(x, base, w, h, fill, rows = 4, cols = 3) {
  rr(x, base - h, w, h, 14); shape(fill);
  const pw = w / (cols + 1) * .55, ph = h / (rows + 1) * .45;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const wx = x + (c + 1) * w / (cols + 1) - pw / 2, wy = base - h + (r + .7) * h / (rows + 1);
    rr(wx, wy, pw, ph, 8); shape((r + c) % 3 ? '#fff4c7' : '#cfe8ff', 4, false); }
}
function street(y) {
  c2.fillStyle = PAL.walk; c2.fillRect(-200, y, TW + 400, 90); c2.fillStyle = PAL.road; c2.fillRect(-200, y + 90, TW + 400, TH);
  c2.fillStyle = '#fff'; for (let x = -100; x < TW + 200; x += 180) { rr(x, y + 300, 90, 16, 8); c2.fill(); }
  c2.lineWidth = 6; c2.strokeStyle = LINE; c2.beginPath(); c2.moveTo(-200, y); c2.lineTo(TW + 200, y); c2.moveTo(-200, y + 90); c2.lineTo(TW + 200, y + 90); c2.stroke();
}
// the little restaurant: striped awning, sign, door, window
function shop(x, base, w, h, name, sign = PAL.red) {
  rr(x, base - h, w, h, 10); shape(PAL.cream);
  const aw = 10, sw = w / aw; for (let i = 0; i < aw; i++) { c2.beginPath(); c2.moveTo(x - 20 + i * (sw + 4), base - h + 150); c2.lineTo(x - 20 + (i + 1) * (sw + 4), base - h + 150);
    c2.quadraticCurveTo(x - 20 + (i + .5) * (sw + 4), base - h + 205, x - 20 + i * (sw + 4), base - h + 150); c2.closePath(); c2.fillStyle = i % 2 ? '#fff' : sign; c2.fill(); c2.lineWidth = 4; c2.strokeStyle = LINE; c2.stroke(); }
  rr(x - 20, base - h + 110, w + 40, 44, 10); shape(sign, 6, false);
  rr(x + w / 2 - 170, base - h + 22, 340, 78, 16); shape('#fff', 6);
  c2.font = '700 54px Fredoka'; c2.textAlign = 'center'; c2.textBaseline = 'middle'; c2.fillStyle = LINE; c2.fillText(name, x + w / 2, base - h + 63);
  rr(x + 40, base - h + 250, w * .48, 190, 12); shape('#cfe8ff', 6, false);
  circ(x + 40 + w * .12, base - h + 400, 22, PAL.coral, 4); circ(x + 40 + w * .33, base - h + 400, 22, PAL.coral, 4);
  rr(x + w - 210, base - 300, 150, 300, [70, 70, 6, 6]); shape(PAL.teal, 6, false); circ(x + w - 85, base - 150, 9, PAL.yellow, 4);
}
// speech bubble with tail
function bubble(x, y, w, h, text, fill = '#fff', col = LINE, size = 70, tail = [-1, 1]) {
  c2.save(); rr(x - w / 2, y - h / 2, w, h, 40); shape(fill);
  c2.beginPath(); c2.moveTo(x + tail[0] * 30, y + h / 2 - 4); c2.lineTo(x + tail[0] * 70 + tail[1] * 40, y + h / 2 + 70); c2.lineTo(x + tail[0] * 90, y + h / 2 - 4); c2.fillStyle = fill; c2.fill();
  c2.lineWidth = 6; c2.strokeStyle = LINE; c2.stroke(); c2.fillStyle = fill; c2.fillRect(x + tail[0] * 90 - 6, y + h / 2 - 12, 66, 12);
  c2.font = `700 ${size}px Fredoka`; c2.textAlign = 'center'; c2.textBaseline = 'middle'; c2.fillStyle = col; c2.fillText(text, x, y + 4); c2.restore();
}
function title(text, x, y, size = 110, fill = '#fff', stroke = LINE) {
  c2.save(); c2.font = `700 ${size}px Fredoka`; c2.textAlign = 'center'; c2.textBaseline = 'middle'; c2.lineJoin = 'round';
  c2.fillStyle = stroke; c2.fillText(text, x + 6, y + 10); c2.lineWidth = size * .16; c2.strokeStyle = stroke; c2.strokeText(text, x, y); c2.fillStyle = fill; c2.fillText(text, x, y); c2.restore();
}

// ---------- characters ----------
// person(x, feetY, scale, opts): flat character with a big head, rounded body, stick arms, simple face.
// opts: skin, hair, hairStyle ('short'|'bun'|'curly'|'bald'), shirt, pants, hat ('chef'|null), arms [leftDeg, rightDeg],
//       mouth ('smile'|'open'|'worried'|'frown'), brows ('up'|'worried'|'angry'), blink 0..1, bob (px), look (-1..1)
function person(x, y, s, o = {}) {
  const { skin = PAL.skin[0], hair = PAL.hair[0], hairStyle = 'short', shirt = PAL.blue, pants = '#3d3a55', hat = null,
    arms = [200, -20], mouth = 'smile', brows = 'up', blink = 0, bob = 0, look = 0 } = o;
  c2.save(); c2.translate(x, y - bob); c2.scale(s, s);
  // legs
  c2.lineCap = 'round'; c2.lineWidth = 34; c2.strokeStyle = LINE; [-28, 28].forEach(dx => { c2.beginPath(); c2.moveTo(dx, -150); c2.lineTo(dx, -12); c2.stroke(); });
  c2.lineWidth = 22; c2.strokeStyle = pants; [-28, 28].forEach(dx => { c2.beginPath(); c2.moveTo(dx, -150); c2.lineTo(dx, -12); c2.stroke(); });
  [-28, 28].forEach(dx => { rr(dx - 26 + (dx > 0 ? 8 : -8), -22, 52, 26, 13); shape(LINE, 0, false); });
  // arms (behind/in front of body)
  const arm = (side, deg) => { const sx = side * 62, sy = -300, a = deg * Math.PI / 180, ex = sx + Math.cos(a) * 120, ey = sy + Math.sin(a) * 120;
    c2.lineWidth = 30; c2.strokeStyle = LINE; c2.beginPath(); c2.moveTo(sx, sy); c2.lineTo(ex, ey); c2.stroke();
    c2.lineWidth = 18; c2.strokeStyle = shirt; c2.beginPath(); c2.moveTo(sx, sy); c2.lineTo(ex, ey); c2.stroke(); circ(ex, ey, 19, skin, 5); };
  // body
  c2.beginPath(); c2.moveTo(-70, -140); c2.quadraticCurveTo(-82, -330, -40, -345); c2.lineTo(40, -345); c2.quadraticCurveTo(82, -330, 70, -140); c2.closePath(); shape(shirt);
  arm(-1, arms[0]); arm(1, arms[1]);
  // neck + head
  rr(-16, -372, 32, 34, 10); shape(skin, 5, false);
  const hy = -470;
  if (hairStyle === 'bun') circ(0, hy - 118, 42, hair, 6);
  if (hairStyle === 'curly') for (let i = 0; i < 9; i++) circ(Math.cos(i / 8 * Math.PI) * -95, hy - 20 - Math.sin(i / 8 * Math.PI) * 95, 40, hair, 6);
  circ(0, hy, 100, skin, 6, true);
  if (hairStyle === 'short' || hairStyle === 'bun') { c2.beginPath(); c2.arc(0, hy, 104, Math.PI * .92, Math.PI * 2.08); c2.quadraticCurveTo(70, hy - 30, 20, hy - 52); c2.quadraticCurveTo(-30, hy - 20, -96, hy + 22); c2.closePath(); shape(hair, 6, false); }
  if (hairStyle === 'curly') { c2.beginPath(); c2.arc(0, hy, 100, Math.PI * 1.05, Math.PI * 1.95); c2.quadraticCurveTo(0, hy - 55, -97, hy - 25); c2.closePath(); shape(hair, 6, false); }
  // ears
  circ(-100, hy + 8, 18, skin, 5); circ(100, hy + 8, 18, skin, 5); circ(0, hy, 0, skin, 0);
  // face
  const ex = look * 10, ey = hy + 5;
  c2.fillStyle = LINE; [-36, 36].forEach(dx => { c2.beginPath(); c2.ellipse(dx + ex, ey, 11, 15 * (1 - blink) + 1, 0, 0, Math.PI * 2); c2.fill(); });
  c2.lineWidth = 7; c2.lineCap = 'round'; c2.strokeStyle = LINE;
  const bt = brows === 'worried' ? [[-56, -26, -20, -36], [20, -36, 56, -26]] : brows === 'angry' ? [[-56, -40, -20, -28], [20, -28, 56, -40]] : [[-54, -38, -18, -40], [18, -40, 54, -38]];
  bt.forEach(b => { c2.beginPath(); c2.moveTo(b[0] + ex, hy + b[1] - 10); c2.lineTo(b[2] + ex, hy + b[3] - 10); c2.stroke(); });
  c2.beginPath();
  if (mouth === 'smile') { c2.arc(ex, hy + 38, 30, .15 * Math.PI, .85 * Math.PI); c2.stroke(); }
  else if (mouth === 'open') { c2.ellipse(ex, hy + 52, 26, 22, 0, 0, Math.PI * 2); c2.fillStyle = '#7a2b3a'; c2.fill(); c2.stroke(); }
  else if (mouth === 'worried') { c2.moveTo(ex - 28, hy + 60); c2.quadraticCurveTo(ex - 10, hy + 44, ex, hy + 56); c2.quadraticCurveTo(ex + 10, hy + 66, ex + 28, hy + 52); c2.stroke(); }
  else { c2.arc(ex, hy + 78, 30, 1.2 * Math.PI, 1.8 * Math.PI); c2.stroke(); }
  c2.fillStyle = 'rgba(255,110,110,.35)'; [-62, 62].forEach(dx => { c2.beginPath(); c2.ellipse(dx, hy + 34, 18, 11, 0, 0, Math.PI * 2); c2.fill(); });
  if (hat === 'chef') { rr(-70, hy - 150, 140, 60, 10); shape('#fff', 6, false); circ(-48, hy - 160, 44, '#fff', 6); circ(48, hy - 160, 44, '#fff', 6); circ(0, hy - 185, 54, '#fff', 6); rr(-70, hy - 120, 140, 30, 6); shape('#fff', 6, false); }
  c2.restore();
}

// ---------- extra props ----------
function farCity(base, t = 0) { c2.save(); c2.globalAlpha = .55; const xs = [[-60, 520, 170], [110, 640, 140], [250, 470, 120], [380, 700, 150], [540, 560, 130], [680, 760, 120], [810, 600, 160], [970, 680, 150]];
  xs.forEach(([x, h, w]) => { rr(x, base - h, w, h, 10); c2.fillStyle = '#c9c3e8'; c2.fill(); }); c2.restore(); }
function tree(x, base, s = 1) { c2.save(); c2.translate(x, base); c2.scale(s, s); rr(-14, -150, 28, 150, 10); shape('#a0704e', 5, false); circ(0, -200, 80, PAL.green, 6, true); circ(-55, -160, 50, PAL.green, 6); circ(55, -165, 55, PAL.green, 6); circ(0, -200, 70, PAL.green, 0); c2.restore(); }
function lamp(x, base) { rr(x - 8, base - 420, 16, 420, 8); shape('#4a4566', 5, false); rr(x - 34, base - 470, 68, 60, 18); shape(PAL.yellow, 6, false); }
function groundShadow(x, y, w) { c2.save(); c2.fillStyle = 'rgba(43,33,64,.22)'; c2.beginPath(); c2.ellipse(x, y, w, w * .16, 0, 0, Math.PI * 2); c2.fill(); c2.restore(); }
