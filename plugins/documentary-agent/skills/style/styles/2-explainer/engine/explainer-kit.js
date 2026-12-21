/* explainer-kit.js — STYLE 2 (Explainer) helpers, loaded after doc-kit.js.
   Look: presenter on a backdrop, full-colour cinematic photos, animated maps, bar races, article cards
   with highlighter, flow diagrams, red callout circles/arrows, punchy label boxes, word-by-word captions. */
const RED = '#e8222e', YEL = '#ffd54a', GRN = '#35d07f', NAVY = '#0b1530';
const BOLD = '"Archivo", Helvetica, sans-serif';

// ---------- backgrounds ----------
function bgDeep() {
  const v = (typeof CONFIG !== 'undefined' && CONFIG.bg) || 'navy';
  if (v === 'studio') {            // charcoal studio wall with a soft spotlight
    fillAll('#141414'); blob(W / 2, H * .36, 900, 'rgba(255,255,255,.10)', 1); blob(W * .15, H * .9, 600, 'rgba(255,255,255,.04)', 1);
    const r = rng(3); ctx.save(); ctx.globalAlpha = .05; for (let i = 0; i < 1800; i++) { ctx.fillStyle = r() > .5 ? '#fff' : '#000'; ctx.fillRect(r() * W, r() * H, 2, 2); } ctx.restore(); return;
  }
  if (v === 'photo') {             // blurred topic image as the backdrop
    fillAll('#000'); photo(CONFIG.bgImage || 'bg_back', seg(T, 0, DUR), { z0: 1.3, z1: 1.4, blur: 34, bright: .38 }); shade(.35, .2, .55); return;
  }
  if (v === 'dots') {              // black with a dot grid and slow light streaks
    fillAll('#06070a'); ctx.save(); ctx.fillStyle = 'rgba(255,255,255,.09)'; for (let y = 30; y < H; y += 54) for (let x = 30; x < W; x += 54) ctx.fillRect(x, y, 3, 3); ctx.restore();
    for (let i = 0; i < 3; i++) { const yy = ((T * 140 + i * 700) % (H + 600)) - 300; ctx.save(); const g = ctx.createLinearGradient(0, yy - 160, 0, yy + 160); g.addColorStop(0, 'rgba(232,34,46,0)'); g.addColorStop(.5, 'rgba(232,34,46,.10)'); g.addColorStop(1, 'rgba(232,34,46,0)'); ctx.fillStyle = g; ctx.fillRect(-80, yy - 160, W + 160, 320); ctx.restore(); }
    return;
  }
  if (v === 'warm') {              // warm dark: deep brown with an amber spotlight
    const g = ctx.createRadialGradient(W / 2, H * .35, 60, W / 2, H * .45, H * .85); g.addColorStop(0, '#3a2412'); g.addColorStop(1, '#070403'); ctx.fillStyle = g; ctx.fillRect(-80, -80, W + 160, H + 160);
    blob(W * .8 + Math.sin(T * .4) * 80, H * .2, 520, 'rgba(255,170,60,.14)', 1); return;
  }
  const g = ctx.createRadialGradient(W / 2, H * .38, 80, W / 2, H * .45, H * .85);
  g.addColorStop(0, '#13234a'); g.addColorStop(1, '#04060d'); ctx.fillStyle = g; ctx.fillRect(-80, -80, W + 160, H + 160);
  blob(W * .2 + Math.sin(T * .4) * 120, H * .25, 520, 'rgba(60,140,255,.18)', 1);
  blob(W * .85 + Math.cos(T * .3) * 100, H * .7, 560, 'rgba(232,34,46,.10)', 1);
}
function bgTwist() {
  const g = ctx.createRadialGradient(W / 2, H * .35, 60, W / 2, H * .5, H * .8);
  g.addColorStop(0, '#4a0d12'); g.addColorStop(1, '#0a0203'); ctx.fillStyle = g; ctx.fillRect(-80, -80, W + 160, H + 160);
}
function bgBrand(a = 1) {
  const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#2a8ff0'); g.addColorStop(1, '#0a1d4a');
  ctx.fillStyle = g; ctx.fillRect(-80, -80, W + 160, H + 160);
  ctx.save(); ctx.globalAlpha = .12 * a; ctx.fillStyle = '#fff'; const off = (T * 60) % 160;
  for (let i = -20; i < 30; i++) { ctx.beginPath(); const x = i * 160 + off; ctx.moveTo(x, -100); ctx.lineTo(x + 60, -100); ctx.lineTo(x - 900, H + 100); ctx.lineTo(x - 960, H + 100); ctx.fill(); }
  ctx.restore(); shade(.35, .1, .5);
}
function gridLines(a = .05, step = 90) { ctx.save(); ctx.strokeStyle = `rgba(150,190,255,${a})`; ctx.lineWidth = 1.5; for (let x = 0; x <= W; x += step) { ctx.beginPath(); ctx.moveTo(x, -80); ctx.lineTo(x, H + 80); ctx.stroke(); } for (let y = 0; y <= H; y += step) { ctx.beginPath(); ctx.moveTo(-80, y); ctx.lineTo(W + 80, y); ctx.stroke(); } ctx.restore(); }

// ---------- photos (full colour, cinematic) ----------
function photo(key, k, o = {}) {
  const im = IMG[key]; if (!im) return; const { z0 = 1.0, z1 = 1.1, fx = .5, fy = .5, gray = false, alpha = 1, blur = 0, bright = 1 } = o;
  const z = lerp(z0, z1, k), s = Math.max(W / im.width, H / im.height) * z, w = im.width * s, h = im.height * s;
  const x = clamp(W / 2 - w * fx + (w / 2 - W / 2) * 0 , W - w, 0), y = clamp(H / 2 - h * fy, H - h, 0);
  ctx.save(); ctx.globalAlpha *= alpha;
  ctx.filter = `${gray ? 'grayscale(1) ' : ''}saturate(1.15) contrast(1.06)${blur ? ` blur(${blur}px)` : ''} brightness(${bright})`;
  ctx.drawImage(im, x, y, w, h); ctx.restore();
}
function blurBg(key, dark = .5) { fillAll('#000'); photo(key, seg(T, 0, DUR), { z0: 1.25, z1: 1.35, blur: 26, bright: 1 - dark }); }
// screenshot card: white frame + shadow, pops in
function card(key, cx, cy, w, rot, at) {
  const im = IMG[key]; if (!im) return null; const p = seg(T, at, at + .45); if (p <= 0) return null;
  const e = eBack(p), s = lerp(1.15, 1, e), h = w * im.height / im.width;
  ctx.save(); ctx.globalAlpha *= clamp(p * 3); ctx.translate(cx, cy); ctx.rotate(rot); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 60; ctx.shadowOffsetY = 24; ctx.fillStyle = '#fff'; ctx.fillRect(-w / 2 - 10, -h / 2 - 10, w + 20, h + 20);
  ctx.shadowColor = 'transparent'; ctx.filter = 'saturate(1.15) contrast(1.05)'; ctx.drawImage(im, -w / 2, -h / 2, w, h); ctx.restore();
  return { x: cx, y: cy, w, h };
}
// transparent product PNG drops in with a bounce
function product(key, x, y, w, rot, at) {
  const im = IMG[key]; if (!im) return; const p = seg(T, at, at + .55); if (p <= 0) return;
  const e = eBack(p), h = w * im.height / im.width;
  ctx.save(); ctx.globalAlpha *= clamp(p * 4); ctx.translate(x, lerp(y - 500, y, e) + Math.sin(T * 2 + x) * 6); ctx.rotate(rot + (1 - e) * .3);
  ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 30; ctx.drawImage(im, -w / 2, -h / 2, w, h); ctx.restore();
}

// ---------- type ----------
function bold(s, x, y, o = {}) {
  const { at = 0, size = 90, color = '#fff', outAt = 1e9, f = BOLD, weight = 800 } = o;
  const p = eOutQ(seg(T, at, at + .3)); if (p <= 0) return; const q = seg(T, outAt, outAt + .2); if (q >= 1) return;
  ctx.save(); ctx.globalAlpha *= p * (1 - q); ctx.translate(x, y); const sc = lerp(.86, 1, eBack(seg(T, at, at + .3))); ctx.scale(sc, sc);
  setF(size, f, weight); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.lineWidth = size * .16; ctx.strokeStyle = 'rgba(0,0,0,.85)'; ctx.strokeText(s, 0, 0);
  ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 20; ctx.fillStyle = color; ctx.fillText(s, 0, 0); ctx.restore();
}
// label box: hard-cornered colour box with bold caps, pops in with overshoot
function labelBox(s, cx, cy, o = {}) {
  const { at = 0, bg = RED, color = '#fff', size = 60, outAt = 1e9, f = BOLD, weight = 800 } = o;
  const rot = o.rot ?? ((s.length % 3) - 1) * .018;
  const p = seg(T, at, at + .28); if (p <= 0) return; const q = seg(T, outAt, outAt + .18); if (q >= 1) return;
  const w = tw(s, size, f, weight) + size * .7, h = size * 1.32;
  ctx.save(); ctx.globalAlpha *= clamp(p * 3) * (1 - q); ctx.translate(cx, cy); ctx.rotate(rot); const sc = lerp(.55, 1, eBack(p)) * (1 - q * .2); ctx.scale(sc, sc);
  ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8; ctx.fillStyle = bg; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.shadowColor = 'transparent'; setF(size, f, weight); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = color; ctx.fillText(s, 0, size * .04); ctx.restore();
}
function bigNum(value, x, y, t0, t1, o = {}) {
  const { size = 220, color = '#fff', prefix = '', suffix = '', decimals = 0 } = o;
  if (T < t0 - .2) return; const c = eOutQ(seg(T, t0, t1)), v = value * c;
  const s = prefix + (decimals ? v.toFixed(decimals) : fmtN(v)) + suffix;
  const bump = 1 + .08 * Math.max(0, 1 - Math.abs(T - t1) / .15);
  ctx.save(); ctx.globalAlpha *= seg(T, t0 - .2, t0); ctx.translate(x, y); ctx.scale(bump, bump); setF(size, BOLD, 900); ctx.letterSpacing = '-2px'; const mw = ctx.measureText(s).width; if (mw > 980) { const f = 980 / mw; ctx.scale(f, f); } ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round'; ctx.lineWidth = size * .1; ctx.strokeStyle = 'rgba(0,0,0,.9)'; ctx.strokeText(s, 0, 0); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 30; ctx.fillStyle = color; ctx.fillText(s, 0, 0); ctx.restore();
}
function sourceTag(s, at, y = 1700) { soft(s, W / 2, y, { at, size: 22, f: BOLD, weight: 700, color: 'rgba(255,255,255,.7)', track: .02, dy: 8, blur: 4, base: 2 }); }
function lowerThird(title, sub, y, at) {
  const p = eOutQ(seg(T, at, at + .4)), p2 = eOutQ(seg(T, at + .15, at + .55)); if (p <= 0) return;
  const tw1 = tw(title, 110, BOLD, 900) + 60, tw2 = tw(sub, 38, BOLD, 800) + 50;
  ctx.save(); ctx.fillStyle = RED; ctx.fillRect(lerp(-tw1, 60, p), y - 120, tw1, 150); setF(110, BOLD, 900); ctx.fillStyle = '#fff'; ctx.textBaseline = 'alphabetic'; ctx.fillText(title, lerp(-tw1, 60, p) + 30, y + 5);
  ctx.fillStyle = '#fff'; ctx.fillRect(lerp(-tw2, 60, p2), y + 40, tw2, 66); setF(38, BOLD, 800); ctx.fillStyle = INK; ctx.fillText(sub, lerp(-tw2, 60, p2) + 25, y + 86); ctx.restore();
}

// ---------- callouts ----------
function circleCallout(x, y, r, at, col = RED) {
  const p = eOut(seg(T, at, at + .4)); if (p <= 0) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(232,34,46,.6)'; ctx.shadowBlur = 18;
  ctx.beginPath(); ctx.ellipse(x, y, r * 1.08, r * .92, -.2, -2.2, -2.2 + p * Math.PI * 2.12); ctx.stroke(); ctx.restore();
}
function arrowDraw(x1, y1, x2, y2, at, col = RED) {
  const p = eOut(seg(T, at, at + .35)); if (p <= 0) return; const x = lerp(x1, x2, p), y = lerp(y1, y2, p), a = Math.atan2(y2 - y1, x2 - x1);
  ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 12;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x, y); ctx.stroke();
  if (p > .6) { const s = seg(p, .6, 1) * 42; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * s * .4, y + Math.sin(a) * s * .4); ctx.lineTo(x + Math.cos(a + 2.5) * s, y + Math.sin(a + 2.5) * s); ctx.lineTo(x + Math.cos(a - 2.5) * s, y + Math.sin(a - 2.5) * s); ctx.fill(); }
  ctx.restore();
}
function vsBadge(x, y, at) {
  const p = seg(T, at, at + .3); if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate((1 - eBack(p)) * -.8); const s = lerp(.3, 1, eBack(p)); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 30; ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(0, 0, 95, 0, 7); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#fff'; ctx.stroke();
  ctx.shadowColor = 'transparent'; setF(84, BOLD, 900); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.fillText('VS', 0, 4); ctx.restore();
}

// ---------- presenter placeholder (swap for your own green-screen clip later) ----------
function presenter(cx, bottom, s, o = {}) {
  const { at = 0, label = true } = o; const p = eOutQ(seg(T, at, at + .5)); if (p <= 0) return;
  const f = Math.floor(T * 30), e = (typeof ENV !== 'undefined' && ENV[f]) || 0;
  ctx.save(); ctx.globalAlpha *= p; ctx.translate(cx, bottom + (1 - p) * 120 - e * 6 * s); ctx.scale(s * (1 + e * .006), s);
  const body = new Path2D(); body.moveTo(-400, 40); body.bezierCurveTo(-400, -260, -300, -330, -110, -360); body.lineTo(-80, -420); body.lineTo(80, -420); body.lineTo(110, -360); body.bezierCurveTo(300, -330, 400, -260, 400, 40); body.closePath();
  const head = new Path2D(); head.ellipse(0, -585, 128, 158, 0, 0, 7);
  const g = ctx.createLinearGradient(-400, -700, 400, 40); g.addColorStop(0, '#3a4766'); g.addColorStop(1, '#10151f');
  ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 60; ctx.fillStyle = g; ctx.fill(body); ctx.fill(head); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(80,180,255,.75)'; ctx.save(); ctx.beginPath(); ctx.rect(-500, -800, 480, 900); ctx.clip(); ctx.stroke(body); ctx.stroke(head); ctx.restore();
  ctx.strokeStyle = 'rgba(255,140,60,.6)'; ctx.save(); ctx.beginPath(); ctx.rect(20, -800, 480, 900); ctx.clip(); ctx.stroke(body); ctx.stroke(head); ctx.restore();
  // placeholder note: always shown so buyers know to drop their own talking-head (UGC) clip here
  ctx.setLineDash([18, 12]); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.stroke(head); ctx.setLineDash([]);
  setF(32, BOLD, 800); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = 'rgba(255,255,255,.9)';
  ctx.fillText('YOUR UGC', 0, -625); ctx.fillText('WILL COME', 0, -585); ctx.fillText('HERE', 0, -545);
  ctx.fillStyle = RED; ctx.fillRect(-150, -300, 300, 52); setF(26, BOLD, 800); ctx.fillStyle = '#fff'; ctx.fillText('UGC PLACEHOLDER', 0, -273); ctx.textBaseline = 'alphabetic';
  ctx.restore();
}

// ---------- world map ----------
let _MB = null, _DOTS = null;
function worldMap(x, y, w, o = {}) {
  const { dots = 0, glow = 0, highlight = [] } = o, sx = w / 1000;
  if (!_DOTS) { const r = rng(7), all = []; WORLD.forEach(c => c.p.forEach(pl => { for (let i = 0; i < pl.length; i += 2) all.push([pl[i], pl[i + 1]]); })); _DOTS = []; for (let i = 0; i < 160; i++) _DOTS.push(all[Math.floor(r() * all.length)]); }
  ctx.save(); ctx.translate(x, y); ctx.scale(sx, sx); ctx.translate(0, 66);
  WORLD.forEach(c => { const hi = highlight.includes(c.n); c.p.forEach(pl => { ctx.beginPath(); for (let i = 0; i < pl.length; i += 2) i ? ctx.lineTo(pl[i], pl[i + 1]) : ctx.moveTo(pl[i], pl[i + 1]); ctx.closePath();
    ctx.fillStyle = hi ? `rgba(60,184,255,${.25 + .45 * glow})` : '#1c2a4a'; ctx.fill(); ctx.lineWidth = 1 / sx; ctx.strokeStyle = '#33507f'; ctx.stroke(); }); });
  const n = Math.floor(_DOTS.length * dots);
  for (let i = 0; i < n; i++) { const [px, py] = _DOTS[i], pu = .5 + .5 * Math.sin(T * 5 + i);
    ctx.fillStyle = `rgba(60,184,255,${.25 * pu})`; ctx.beginPath(); ctx.arc(px, py, 9 / sx * .5, 0, 7); ctx.fill(); ctx.fillStyle = '#9fe0ff'; ctx.beginPath(); ctx.arc(px, py, 2.6 / sx * .5, 0, 7); ctx.fill(); }
  ctx.restore();
}

// ---------- bar race row ----------
function raceBar(r, max) {
  const p = eOutQ(seg(T, r.at, r.at + .75)); if (T < r.at - .1) return; const a = clamp((T - r.at + .1) * 5);
  const x0 = 250, bw = 760 * (r.v / max) * p, y = r.y;
  ctx.save(); ctx.globalAlpha *= a;
  setF(36, BOLD, 800); ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.fillText(r.name, x0, y - 74);
  ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.fillRect(x0, y - 50, 760, 100);
  ctx.fillStyle = r.col; ctx.shadowColor = r.col; ctx.shadowBlur = r.col === HYPE ? 30 : 0; ctx.fillRect(x0, y - 50, bw, 100); ctx.shadowBlur = 0;
  const im = IMG[r.k]; if (im) { ctx.save(); ctx.beginPath(); ctx.arc(150, y, 72, 0, 7); ctx.clip(); const s = Math.max(144 / im.width, 144 / im.height); ctx.drawImage(im, 150 - im.width * s / 2, y - im.height * s / 2, im.width * s, im.height * s); ctx.restore(); ctx.lineWidth = 6; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.arc(150, y, 72, 0, 7); ctx.stroke(); }
  setF(40, BOLD, 900); ctx.fillStyle = r.col === HYPE ? INK : '#fff'; const lab = (r.v * p).toFixed(r.v % 1 ? 1 : 0) + 'M';
  ctx.textAlign = bw > 200 ? 'right' : 'left'; ctx.fillText(lab, bw > 200 ? x0 + bw - 20 : x0 + bw + 16, y + 16);
  setF(22, BOLD, 700); ctx.textAlign = 'right'; ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillText(r.txt, x0 + 760, y - 74);
  ctx.restore();
}

// ---------- article card with highlighter (no publication branding: paraphrase + credit) ----------
function articleCard(cx, cy, at, o) {
  const p = seg(T, at, at + .45); if (p <= 0) return; const w = 900, h = 640, e = eBack(p);
  ctx.save(); ctx.globalAlpha *= clamp(p * 3); ctx.translate(cx, cy); ctx.rotate(-.02); const s = lerp(1.2, 1, e); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 60; ctx.shadowOffsetY = 20; ctx.fillStyle = '#fbfaf7'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.shadowColor = 'transparent';
  setF(26, BOLD, 700); ctx.letterSpacing = '4px'; ctx.fillStyle = RED; ctx.textAlign = 'left'; ctx.fillText(o.kicker, -w / 2 + 50, -h / 2 + 70);
  ctx.fillStyle = '#ddd'; ctx.fillRect(-w / 2 + 50, -h / 2 + 95, w - 100, 3);
  ctx.letterSpacing = '0px';
  o.lines.forEach((l, i) => { const ly = -h / 2 + 175 + i * 82;
    if (i === o.hiLine) { const hp = eOut(seg(T, o.hiAt, o.hiAt + .45)); if (hp > 0) { setF(62, BOLD, 800); const lw = ctx.measureText(l).width; ctx.fillStyle = 'rgba(255,213,74,.9)'; ctx.fillRect(-w / 2 + 44, ly - 56, (lw + 14) * hp, 72); } }
    setF(62, BOLD, 800); ctx.fillStyle = '#111'; ctx.fillText(l, -w / 2 + 50, ly); });
  for (let i = 0; i < 2; i++) { ctx.fillStyle = '#e3e3e3'; ctx.fillRect(-w / 2 + 50, h / 2 - 120 + i * 26, (w - 100) * (i ? .6 : 1), 12); }
  setF(20, BOLD, 700); ctx.letterSpacing = '2px'; ctx.fillStyle = '#888'; ctx.fillText(o.foot, -w / 2 + 50, h / 2 - 34);
  ctx.restore();
}

// ---------- flow-diagram node ----------
function node(x, y, icon, title, at, o = {}) {
  const p = seg(T, at, at + .35); if (p <= 0) return; const w = 860, h = 210, e = eBack(p);
  ctx.save(); ctx.globalAlpha *= clamp(p * 3); ctx.translate(x, y); const s = lerp(.7, 1, e); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 40; ctx.fillStyle = '#121c33'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.shadowColor = 'transparent';
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(120,170,255,.35)'; ctx.strokeRect(-w / 2, -h / 2, w, h);
  const ix = -w / 2 + 30, iy = -h / 2 + 30, is = 150;
  ctx.fillStyle = icon === 'eye' ? HYPE : icon === 'bar' ? GRN : icon === 'drop' ? '#ffd54a' : RED; ctx.fillRect(ix, iy, is, is); ctx.fillStyle = '#fff';
  if (icon === 'play') { ctx.beginPath(); ctx.moveTo(ix + 55, iy + 40); ctx.lineTo(ix + 55, iy + 110); ctx.lineTo(ix + 112, iy + 75); ctx.fill(); }
  if (icon === 'eye') { ctx.save(); ctx.translate(ix + 75, iy + 75); ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(0, 0, 55, 32, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 20, 0, 7); ctx.fill(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(0, 0, 9, 0, 7); ctx.fill(); ctx.restore(); }
  if (icon === 'drop') { ctx.fillStyle = '#111'; ctx.beginPath(); ctx.moveTo(ix + 75, iy + 28); ctx.bezierCurveTo(ix + 120, iy + 85, ix + 115, iy + 125, ix + 75, iy + 125); ctx.bezierCurveTo(ix + 35, iy + 125, ix + 30, iy + 85, ix + 75, iy + 28); ctx.fill(); }
  if (icon === 'photo' && o.img && IMG[o.img]) { const im = IMG[o.img], sc = Math.max(is / im.width, is / im.height); ctx.save(); ctx.beginPath(); ctx.rect(ix, iy, is, is); ctx.clip(); ctx.drawImage(im, ix + is / 2 - im.width * sc / 2, iy + is / 2 - im.height * sc / 2, im.width * sc, im.height * sc); ctx.restore(); }
  if (icon === 'bar' && o.img && IMG[o.img]) { const im = IMG[o.img], hh = is * 1.1, ww = hh * im.width / im.height; ctx.drawImage(im, ix + is / 2 - ww / 2, iy + is / 2 - hh / 2, ww, hh); }
  setF(64, BOLD, 900); ctx.textAlign = 'left'; ctx.fillStyle = '#fff'; ctx.fillText(title, ix + is + 40, iy + 82);
  if (o.sub) { setF(38, BOLD, 800); ctx.fillStyle = o.subCol || '#8b95a8'; ctx.fillText(o.sub, ix + is + 40, iy + 138);
    if (o.strikeAt && T >= o.strikeAt && T < (o.strikeEnd ?? 1e9)) { const sw = ctx.measureText(o.sub).width * eOut(seg(T, o.strikeAt, o.strikeAt + .2)); ctx.fillStyle = RED; ctx.fillRect(ix + is + 36, iy + 122, sw + 8, 9); } }
  ctx.restore();
}

// ---------- word-by-word captions (drawn on top of every shot) ----------
let _CH = null;
function buildCaptions() {
  _CH = []; TM.forEach(ph => { const ws = ph.words; for (let i = 0; i < ws.length; i += 3) { const g = ws.slice(i, i + 3); _CH.push({ words: g, s: g[0].s - .05 }); } });
  _CH.forEach((c, i) => { c.e = i + 1 < _CH.length ? Math.min(_CH[i + 1].s, c.words[c.words.length - 1].e + .35) : c.words[c.words.length - 1].e + .4; });
}
function drawCaptions(y = 1585) {
  if (!_CH) buildCaptions(); const c = _CH.find(c => T >= c.s && T < c.e); if (!c) return;
  const size = 62, pop = eBack(seg(T, c.s, c.s + .14)); ctx.save(); ctx.translate(W / 2, y); ctx.scale(lerp(.85, 1, pop), lerp(.85, 1, pop));
  setF(size, BOLD, 800); ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  const parts = c.words.map(w => w.w.toUpperCase()), widths = parts.map(s => ctx.measureText(s).width), gap = 18, tot = widths.reduce((a, b) => a + b, 0) + gap * (parts.length - 1);
  let x = -tot / 2; parts.forEach((s, i) => { const wd = c.words[i], on = T >= wd.s - .03;
    ctx.lineWidth = size * .2; ctx.strokeStyle = 'rgba(0,0,0,.95)'; ctx.strokeText(s, x, 0); ctx.fillStyle = on && T < wd.e + .05 ? YEL : '#fff'; ctx.fillText(s, x, 0); x += widths[i] + gap; });
  ctx.restore();
}
const _compose = composeAt;
composeAt = function (t) { _compose(t); ctx.setTransform(1, 0, 0, 1, 0, 0); const fo = seg(t, DUR - .6, DUR - .05); ctx.save(); ctx.globalAlpha = 1 - fo; drawCaptions(); ctx.restore(); };

// ---------- STYLE 2 transitions (none shared with style 1) ----------
TRANS.push = function (e, A, B) {          // A is pushed out to the left while B slides in, both slightly scaled
  ctx.save(); ctx.translate(-e * W, 0); cam(W / 2, H / 2, lerp(1, .92, e)); A(); ctx.restore();
  ctx.save(); ctx.translate((1 - e) * W, 0); cam(W / 2, H / 2, lerp(.92, 1, e)); B(); ctx.restore();
  ctx.save(); ctx.fillStyle = YEL; ctx.fillRect((1 - e) * W - 14, -80, 14, H + 160); ctx.restore();
};
TRANS.glitch = function (e, A, B) {        // RGB-split slice glitch, hard switch in the middle
  drawOn(layerA, e < .5 ? A : B); const amt = 1 - Math.abs(e - .5) * 2, r = rng(Math.floor(e * 40) + 3);
  for (let y = 0; y < H; ) { const h = 30 + r() * 140, dx = (r() - .5) * 140 * amt; ctx.drawImage(layerA, 0, y, W, h, dx, y, W, h); y += h; }
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = .35 * amt;
  ctx.filter = 'sepia(1) saturate(8) hue-rotate(-50deg)'; ctx.drawImage(layerA, 14 * amt, 0);
  ctx.filter = 'sepia(1) saturate(8) hue-rotate(140deg)'; ctx.drawImage(layerA, -14 * amt, 0); ctx.restore();
};
TRANS.spin = function (e, A, B) {          // spin-zoom: A spins away, B spins in
  if (e < .5) { const k = eIn(e * 2); ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(k * .5); ctx.scale(1 + k * .8, 1 + k * .8); ctx.translate(-W / 2, -H / 2); A(); ctx.restore(); }
  else { const k = eOutQ((e - .5) * 2); ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate((1 - k) * -.5); ctx.scale(lerp(1.8, 1, k), lerp(1.8, 1, k)); ctx.translate(-W / 2, -H / 2); B(); ctx.restore(); }
};
TRANS.stripes = function (e, A, B) {       // diagonal red/yellow bars sweep across and reveal B
  (e < .5 ? A : B)(); const cols = [RED, YEL, '#fff', RED];
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(-.5);
  cols.forEach((c, i) => { const d = i * .07, k = seg(e, d, .62 + d), x = lerp(-2200, 2200, eIO(k)); ctx.fillStyle = c; ctx.fillRect(x - 700, -1600, 1400 - i * 260, 3200); });
  ctx.restore();
};

// ---------- map helpers: lon/lat -> canvas (same projection as geo/world.js) ----------
function geo(lon, lat) { const la = clamp(lat, -60, 84); return [(lon + 180) / 360 * 1000, 500 - (Math.log(Math.tan(Math.PI / 4 + la * Math.PI / 180 / 2.5)) * 1.25 / Math.PI * 500 + 250)]; }
function mapPt(mx, my, mw, lon, lat) { const s = mw / 1000, [gx, gy] = geo(lon, lat); return [mx + gx * s, my + (gy + 66) * s]; }
// map pin with pulse + label
function pin(x, y, at, label, col = RED, sz = 1) {
  const p = eBack(seg(T, at, at + .35)); if (T < at) return; const pu = (T - at) % 1.2 / 1.2;
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= clamp((T - at) * 4);
  ctx.strokeStyle = col; ctx.lineWidth = 4 * sz; ctx.globalAlpha *= 1; ctx.beginPath(); ctx.arc(0, 0, (14 + pu * 60) * sz, 0, 7); ctx.save(); ctx.globalAlpha *= (1 - pu); ctx.stroke(); ctx.restore();
  ctx.scale(p * sz, p * sz); ctx.fillStyle = col; ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 16;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-26, -34, -30, -62, 0, -70); ctx.bezierCurveTo(30, -62, 26, -34, 0, 0); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, -50, 10, 0, 7); ctx.fill(); ctx.restore();
  if (label) labelBox(label, x, y - 120 * sz, { at: at + .1, bg: col, size: 46 * sz, rot: 0 });
}
// curved route line that draws itself (flight / trade route)
function arc(x1, y1, x2, y2, at, dur = .7, col = '#ffd54a', lift = .3) {
  const p = eIO(seg(T, at, at + dur)); if (p <= 0) return; const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - Math.hypot(x2 - x1, y2 - y1) * lift;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 14; ctx.beginPath(); ctx.moveTo(x1, y1);
  const N = 40; let px = x1, py = y1; for (let i = 1; i <= N * p; i++) { const u = i / N; px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * mx + u * u * x2; py = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * my + u * u * y2; ctx.lineTo(px, py); }
  ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(px, py, 7, 0, 7); ctx.fill(); ctx.restore();
}
// draining gauge bar
function gauge(label, x, y, w, v, col) { ctx.save(); setF(30, BOLD, 700); ctx.letterSpacing = '4px'; ctx.textAlign = 'left'; ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fillText(label, x, y - 18);
  ctx.fillStyle = 'rgba(255,255,255,.1)'; ctx.fillRect(x, y, w, 70); ctx.fillStyle = v > .45 ? col : RED; ctx.fillRect(x, y, w * v, 70); ctx.restore(); }
