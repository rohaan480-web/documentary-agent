"""Documentary image treatments — nothing goes on screen raw.
- doc   : black-and-white documentary grade on warm paper tones, grain
- duo   : duotone (colour-psychology ink) + halftone print dots
- paper : torn-paper cut-out with white border (for covers / stickers)
Also generates paper textures (light newsprint, dark card).
"""
import numpy as np, os, glob, sys
from PIL import Image, ImageDraw, ImageFilter
SRC, OUT = 'img', 'tx'   # inputs in img/, treated outputs in tx/
os.makedirs(OUT, exist_ok=True)
FW, FH = 1188, 2112          # full-bleed (10% larger than frame for Ken Burns)
R = np.random.default_rng(7)

INK = (16, 15, 14); PAPER = (234, 226, 210)
C = dict(green=(46, 214, 120), pink=(255, 61, 139), orange=(255, 150, 60), violet=(70, 36, 150),
         red=(226, 22, 44), gold=(255, 196, 54), yellow=(255, 222, 70), steel=(150, 170, 192), ink=INK, paper=PAPER)

def load(name):
    p = name if os.path.exists(name) else [f for f in glob.glob(f'{SRC}/{name}.*')][0]
    return Image.open(p).convert('RGB')

def crop_portrait(im, fx=.5, fy=.5, zoom=1.0):
    w, h = im.size; tw, th = FW, FH
    s = max(tw / w, th / h) * zoom
    im = im.resize((int(w * s + .5), int(h * s + .5)), Image.LANCZOS)
    w, h = im.size
    x0 = int(np.clip(fx * w - tw / 2, 0, w - tw)); y0 = int(np.clip(fy * h - th / 2, 0, h - th))
    return im.crop((x0, y0, x0 + tw, y0 + th))

def gray(im):
    a = np.asarray(im).astype(np.float32) / 255
    return a @ np.array([.299, .587, .114], np.float32)

def scurve(g, k=1.35):
    g = np.clip(g, 0, 1); return 1 / (1 + np.exp(-k * 4 * (g - .5))) * 1.0

def norm(g):
    lo, hi = np.percentile(g, 1.5), np.percentile(g, 98.5)
    return np.clip((g - lo) / (hi - lo + 1e-6), 0, 1)

def grain(a, amt=.05):
    n = R.normal(0, amt, a.shape[:2]).astype(np.float32)
    n = np.asarray(Image.fromarray(((n + .5) * 255).clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.6))).astype(np.float32) / 255 - .5
    return a + n[..., None] * 1.0

def ramp(g, c0, c1, mid=None):
    c0, c1 = np.array(c0, np.float32) / 255, np.array(c1, np.float32) / 255
    if mid is None: return c0 + (c1 - c0) * g[..., None]
    m = np.array(mid, np.float32) / 255
    lo = c0 + (m - c0) * np.clip(g * 2, 0, 1)[..., None]; hi = m + (c1 - m) * np.clip(g * 2 - 1, 0, 1)[..., None]
    return np.where(g[..., None] < .5, lo, hi)

def dots(g, cell=9, angle=45, gain=1.0):
    """halftone ink coverage (1 = ink) from luminance g; dark areas -> big dots"""
    h, w = g.shape
    big = Image.fromarray((g * 255).astype(np.uint8)).rotate(angle, expand=True, resample=Image.BILINEAR, fillcolor=255)
    bw, bh = big.size
    small = np.asarray(big.resize((bw // cell + 1, bh // cell + 1), Image.BOX)).astype(np.float32) / 255
    sc = 2  # supersample
    canvas = Image.new('L', (bw * sc, bh * sc), 0); d = ImageDraw.Draw(canvas)
    for j in range(small.shape[0]):
        for i in range(small.shape[1]):
            v = 1 - small[j, i]
            r = np.sqrt(v) * cell * .72 * gain
            if r < .4: continue
            cx, cy = (i + .5) * cell * sc, (j + .5) * cell * sc
            d.ellipse((cx - r * sc, cy - r * sc, cx + r * sc, cy + r * sc), fill=255)
    canvas = canvas.resize((bw, bh), Image.LANCZOS).rotate(-angle, resample=Image.BILINEAR)
    cw, ch = canvas.size
    canvas = canvas.crop(((cw - w) // 2, (ch - h) // 2, (cw - w) // 2 + w, (ch - h) // 2 + h))
    return np.asarray(canvas).astype(np.float32) / 255

def save(a, name, q=90):
    Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).save(f'{OUT}/{name}.jpg', quality=q); print(name)

def vign(a, s=.45):
    h, w = a.shape[:2]; yy, xx = np.mgrid[0:h, 0:w]
    d = np.sqrt(((xx - w / 2) / (w * .7)) ** 2 + ((yy - h / 2) / (h * .62)) ** 2)
    return a * (1 - s * np.clip(d - .45, 0, 1)[..., None])

def doc(name, out, fx=.5, fy=.5, zoom=1.0, tone=(INK, PAPER), k=1.25):
    g = norm(gray(crop_portrait(load(name), fx, fy, zoom)))
    g = scurve(g, k); g = norm(g) * .9 + .04
    a = ramp(g, *tone); a = vign(grain(a, .05)); save(a, out)

def duo(name, out, c0, c1, mid=None, fx=.5, fy=.5, zoom=1.0, cell=9, ink=.5, full=True):
    im = crop_portrait(load(name), fx, fy, zoom) if full else load(name)
    g = norm(gray(im)); g = scurve(g, 1.1); g = norm(g)
    a = ramp(g, c0, c1, mid)
    dm = dots(g, cell)
    a = a * (1 - ink * dm[..., None]) + np.array(c0, np.float32)[None, None] / 255 * ink * dm[..., None]
    a = vign(grain(a, .035), .35); save(a, out)

def paper_tex(out, base, w=FW, h=FH, fib=.05):
    n = R.normal(0, 1, (h // 4, w // 4)).astype(np.float32)
    n = np.asarray(Image.fromarray(((n * 30) + 128).clip(0, 255).astype(np.uint8)).resize((w, h), Image.BICUBIC).filter(ImageFilter.GaussianBlur(2))).astype(np.float32) / 255 - .5
    fine = R.normal(0, 1, (h, w)).astype(np.float32) * .025
    a = np.array(base, np.float32)[None, None] / 255 + (n * .12 + fine)[..., None]
    # fibres
    img = Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)); d = ImageDraw.Draw(img, 'RGBA')
    for _ in range(900):
        x, y = R.uniform(0, w), R.uniform(0, h); L = R.uniform(6, 30); t = R.uniform(0, np.pi)
        c = (0, 0, 0, int(R.uniform(6, 22))) if R.random() < .6 else (255, 255, 255, int(R.uniform(6, 22)))
        d.line((x, y, x + L * np.cos(t), y + L * np.sin(t)), fill=c, width=1)
    a = np.asarray(img).astype(np.float32) / 255
    save(vign(a, .5), out)

def torn(name, out, width=620, border=16, tint=None, ht=False, bw=False):
    """cover printed on paper, cut out with a torn, irregular white edge; RGBA png"""
    im = load(name); w, h = im.size; s = width / w; im = im.resize((width, int(h * s)), Image.LANCZOS)
    a = np.asarray(im).astype(np.float32) / 255
    g = gray(im)
    if bw: a = ramp(scurve(norm(g), 1.2), INK, PAPER)
    if ht:
        dm = dots(norm(g), 6); a = a * (1 - .28 * dm[..., None])
    # print texture: slight fade + paper grain
    a = .04 + a * .92; a = grain(a, .03)
    w, h = im.size; W2, H2 = w + border * 2, h + border * 2
    canvas = Image.new('RGBA', (W2 + 40, H2 + 40), (0, 0, 0, 0))
    # paper (with torn edge)
    mask = Image.new('L', canvas.size, 0); d = ImageDraw.Draw(mask)
    pts = []
    def edge(x0, y0, x1, y1, n):
        for i in range(n):
            t = i / n; x = x0 + (x1 - x0) * t; y = y0 + (y1 - y0) * t
            j = R.normal(0, 2.6) + (R.random() < .08) * R.uniform(-7, 7)
            if x0 == x1: x += j
            else: y += j
            pts.append((x, y))
    ox, oy = 20, 20
    edge(ox, oy, ox + W2, oy, 90); edge(ox + W2, oy, ox + W2, oy + H2, 140); edge(ox + W2, oy + H2, ox, oy + H2, 90); edge(ox, oy + H2, ox, oy, 140)
    d.polygon(pts, fill=255)
    paper = np.ones((canvas.size[1], canvas.size[0], 3), np.float32) * np.array([.95, .93, .88])
    paper = grain(paper, .02)
    paper[oy + border:oy + border + h, ox + border:ox + border + w] = a
    rgba = np.dstack([np.clip(paper, 0, 1), np.asarray(mask).astype(np.float32) / 255])
    Image.fromarray((rgba * 255).astype(np.uint8), 'RGBA').save(f'{OUT}/{out}.png'); print(out)


def splatter(name):
    """add ink specks / splatters to a paper texture"""
    im = Image.open(f'{OUT}/{name}.jpg').convert('RGB'); d = ImageDraw.Draw(im, 'RGBA'); w, h = im.size
    for _ in range(14):   # clusters
        cx, cy = R.uniform(0, w), R.uniform(0, h); n = int(R.uniform(4, 22)); rad = R.uniform(20, 120)
        for _ in range(n):
            ang = R.uniform(0, 6.28); dist = abs(R.normal(0, rad)); r = max(1, R.exponential(4))
            x, y = cx + np.cos(ang) * dist, cy + np.sin(ang) * dist
            d.ellipse((x - r, y - r, x + r * R.uniform(.7, 1.3), y + r * R.uniform(.7, 1.3)), fill=(18, 16, 14, int(R.uniform(150, 235))))
    for _ in range(260):  # fine dust
        x, y, r = R.uniform(0, w), R.uniform(0, h), R.uniform(.6, 2.2)
        d.ellipse((x - r, y - r, x + r, y + r), fill=(18, 16, 14, int(R.uniform(60, 180))))
    im.save(f'{OUT}/{name}.jpg', quality=90); print('splatter', name)

def cutout(name, out, color, ring=34, cell=8, height=1500):
    """B&W documentary cut-out with a halftone-dot outline in the beat's colour"""
    im = Image.open(name if name.endswith('.png') and os.path.exists(name) else f'cut/{name}.png').convert('RGBA'); bb = im.getchannel('A').getbbox(); im = im.crop(bb)
    s = height / im.height; im = im.resize((int(im.width * s), height), Image.LANCZOS)
    pad = ring + 10; big = Image.new('RGBA', (im.width + 2 * pad, im.height + pad), (0, 0, 0, 0)); big.paste(im, (pad, pad))
    a = np.asarray(big.getchannel('A')).astype(np.float32) / 255
    a = np.clip((a - .3) / .45, 0, 1)                                  # clean soft halo
    g = norm(gray(big.convert('RGB'))); g = scurve(g, 1.25)
    rgb = ramp(g, INK, (240, 234, 222)); rgb = grain(rgb, .03)
    # outline band
    A = Image.fromarray((a * 255).astype(np.uint8))
    dil = np.asarray(A.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(ring * .5)).point(lambda v: 255 if v > 18 else 0).filter(ImageFilter.GaussianBlur(1.2))).astype(np.float32) / 255
    band = np.clip(dil - a, 0, 1)
    # halftone dots in the colour over ink
    yy, xx = np.mgrid[0:band.shape[0], 0:band.shape[1]]
    u, v = (xx + yy) / (cell * 1.414), (xx - yy) / (cell * 1.414)
    du, dv = u - np.round(u), v - np.round(v); dd = np.sqrt(du * du + dv * dv)
    dotm = np.clip((.42 - dd) * 7, 0, 1)
    col = np.array(color, np.float32) / 255; inkc = np.array(INK, np.float32) / 255
    bandrgb = inkc + (col - inkc) * dotm[..., None]
    outrgb = rgb * a[..., None] + bandrgb * (1 - a[..., None])
    alpha = np.clip(a + band, 0, 1)
    Image.fromarray((np.dstack([np.clip(outrgb, 0, 1), alpha]) * 255).astype(np.uint8), 'RGBA').save(f'{OUT}/{out}.png'); print(out, big.size)


def hexrgb(h): h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))

def remove_bg(src, out_png):
    """cut the subject out with rembg (isnet-general-use). pip install "rembg[cpu]" """
    from rembg import remove, new_session
    global _SESS
    try: _SESS
    except NameError: _SESS = new_session('isnet-general-use')
    o = remove(Image.open(src).convert('RGB'), session=_SESS); o.save(out_png); return out_png

if __name__ == '__main__':
    """python prep.py treatments.json   — see templates/treatments.example.json"""
    import json
    cfg = json.load(open(sys.argv[1] if len(sys.argv) > 1 else 'treatments.json'))
    if cfg.get('papers', True):
        paper_tex('paper_light', (232, 224, 207)); paper_tex('paper_dark', (20, 19, 18)); splatter('paper_light')
    def missing(p):
        if not os.path.exists(p['src']) and not glob.glob(p.get('src', '') or 'x'): print('  skip (no file):', p['src']); return True
        return False
    for p in cfg.get('plates', []):
        if missing(p): continue
        fx, fy = p.get('focus', [.5, .5]); z = p.get('zoom', 1.0)
        if p['mode'] == 'doc': doc(p['src'], p['out'], fx=fx, fy=fy, zoom=z)
        else:
            cs = [hexrgb(c) for c in p['colors']]
            duo(p['src'], p['out'], cs[0], cs[-1], mid=cs[1] if len(cs) == 3 else None, fx=fx, fy=fy, zoom=z, cell=p.get('cell', 8), ink=p.get('ink', .4))
    for p in cfg.get('prints', []):
        if missing(p): continue
        torn(p['src'], p['out'], p.get('width', 600), border=p.get('border', 16), bw=p.get('bw', False), ht=p.get('halftone', False))
    os.makedirs('cut', exist_ok=True)
    for p in cfg.get('cutouts', []):
        if missing(p): continue
        png = p['src'] if p['src'].endswith('.png') else remove_bg(p['src'], 'cut/' + p['out'] + '.png')
        cutout(png, p['out'], hexrgb(p.get('ring', '#ff3d8b')), height=p.get('height', 1400))
    for w in cfg.get('walls', []):
        for f in sorted(glob.glob(w['glob'])):
            n = w.get('prefix', 'W_') + os.path.splitext(os.path.basename(f))[0]
            im = Image.open(f).convert('RGB').resize(tuple(w.get('size', [300, 450])), Image.LANCZOS)
            g = norm(gray(im)); a = ramp(scurve(g, 1.15), INK, PAPER); dm = dots(g, 5); a = a * (1 - .25 * dm[..., None])
            save(grain(a, .03), n + '_bw', 88)
            a2 = np.asarray(im).astype(np.float32) / 255 * .92 + .03; a2 = a2 * (1 - .2 * dm[..., None]); save(grain(a2, .03), n, 88)
