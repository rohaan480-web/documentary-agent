"""Sound for a documentary reel: processed voice (EQ, compression, short 'echo' room) + a generated
synthwave bed that ducks under the voice + sound effects placed on word times.
Usage: python audio.py build/vo_raw.wav build/timings.json build/mix.wav cues.json
cues.json: see templates/cues.example.json. Needs numpy, scipy, soundfile, ffmpeg."""
import sys, json, numpy as np, soundfile as sf
from scipy import signal

SR = 48000
vo_raw, vsr = sf.read(sys.argv[1]); tm = json.load(open(sys.argv[2])); P = tm['phrases']
CUES = json.load(open(sys.argv[4])) if len(sys.argv) > 4 else {}
if vo_raw.ndim > 1: vo_raw = vo_raw.mean(1)
DUR = tm['duration'] + .35; N = int(DUR * SR)
rng = np.random.default_rng(3)
def at(t): return int(t * SR)
def add(buf, t, sig, g=1.):
    i = at(t);
    if i >= len(buf) or i + len(sig) <= 0: return
    if i < 0: sig = sig[-i:]; i = 0
    sig = sig[:len(buf) - i]; buf[i:i + len(sig)] += sig * g
def bq(x, kind, f, q=.707):
    b, a = signal.butter(2, f / (SR / 2), kind) if kind in ('low', 'high') else (None, None)
    return signal.lfilter(b, a, x)
def peak(x, f, gain_db, q=1.):  # RBJ peaking EQ
    A = 10 ** (gain_db / 40); w = 2 * np.pi * f / SR; al = np.sin(w) / (2 * q)
    b = [1 + al * A, -2 * np.cos(w), 1 - al * A]; a = [1 + al / A, -2 * np.cos(w), 1 - al / A]
    return signal.lfilter(b, a, x)
def env_follow(x, att=.005, rel=.12):
    a1, r1 = np.exp(-1 / (att * SR)), np.exp(-1 / (rel * SR)); y = np.abs(x)
    # fast approx: smooth with release filter on rectified signal
    return signal.lfilter([1 - r1], [1, -r1], y)

# ---------- voiceover ----------
vo = signal.resample_poly(vo_raw, SR // 1000, vsr // 1000)
vo = np.concatenate([vo, np.zeros(max(0, N - len(vo)))])[:N]
vo = bq(vo, 'high', 85)
vo = peak(vo, 220, -2.0, .9)     # less boxiness
vo = peak(vo, 3200, 3.0, .8)     # presence
vo = peak(vo, 9000, 2.0, .7)     # air
# compression (2.5:1 above -20 dB) via envelope
e = env_follow(vo, rel=.08) + 1e-6; lvl = 20 * np.log10(e)
gr = np.where(lvl > -20, (lvl + 20) * (1 - 1 / 2.5), 0)
vo = vo * 10 ** (-gr / 20)
vo /= np.max(np.abs(vo)) + 1e-9
# subtle room reverb
ir_n = int(1.2 * SR); ir = rng.standard_normal(ir_n) * np.exp(-np.arange(ir_n) / (.28 * SR)); ir = bq(ir, 'low', 5000); ir /= np.sqrt(np.sum(ir ** 2))
wet = signal.fftconvolve(vo, ir)[:N]
vo = vo + CUES.get('echo', .10) * wet          # <- the 'echo': short room reverb under the voice
vo_env = env_follow(vo, rel=.25)

# ---------- music: A minor synthwave, 96 BPM ----------
BPM = 96; beat = 60 / BPM; bar = 4 * beat
t = np.arange(N) / SR
def nf(n): return 440 * 2 ** ((n - 69) / 12)
CH = [[57, 60, 64, 69], [53, 57, 60, 65], [48, 55, 60, 64], [55, 59, 62, 67]]  # Am F C G
ROOT = [45, 41, 48, 43]
pad = np.zeros(N); bass = np.zeros(N); arp = np.zeros(N); drums = np.zeros(N)
nb = int(DUR / bar) + 2
for b in range(nb):
    s0 = b * bar; ci = (b // 2) % 4
    n = int(2 * bar * SR) if b % 2 == 0 else 0
    if n:
        tt = np.arange(n) / SR; ev = np.minimum(1, tt / .6) * np.minimum(1, (2 * bar - tt) / .5)
        s = sum(signal.sawtooth(2 * np.pi * nf(m) * (1 + d) * tt) for m in CH[ci] for d in (-.004, .004)) / 8
        add(pad, s0, s * ev)
    for k in range(8):  # pulsing 8th-note bass
        tt = np.arange(int(beat / 2 * SR)) / SR
        s = signal.sawtooth(2 * np.pi * nf(ROOT[ci]) * tt, .5) * np.exp(-tt * 7)
        add(bass, s0 + k * beat / 2, s)
    for k in range(16):  # arpeggio
        m = CH[ci][[0, 1, 2, 3, 2, 1, 3, 2][k % 8]] + 12
        tt = np.arange(int(beat / 4 * SR * 1.6)) / SR
        add(arp, s0 + k * beat / 4, np.sin(2 * np.pi * nf(m) * tt) * np.exp(-tt * 18) * (1 if k % 2 == 0 else .6))
    for k in range(4):  # soft kick + snare + hats
        tt = np.arange(int(.35 * SR)) / SR
        add(drums, s0 + k * beat, np.sin(2 * np.pi * np.cumsum(48 + 90 * np.exp(-tt * 30)) / SR) * np.exp(-tt * 9))
        if k % 2: nz = rng.standard_normal(int(.3 * SR)); add(drums, s0 + k * beat, bq(nz, 'high', 1500) * np.exp(-np.arange(len(nz)) / SR * 14) * .35)
        for h in range(2): nz = rng.standard_normal(int(.05 * SR)); add(drums, s0 + k * beat + h * beat / 2, bq(nz, 'high', 7000) * np.exp(-np.arange(len(nz)) / SR * 70) * .25)
pad = bq(pad, 'low', 1400) * .5
bass = bq(bass, 'low', 500) * .45
arp = bq(arp, 'low', 3500) * .16
# arrangement: intro = pad + bass, groove enters at "That's GTA 6", arp from Part 2, breakdown on "scary part"
def ramp(a, b): return np.clip((t - a) / max(b - a, 1e-3), 0, 1)
# arrangement points come from cues.json: groove_in (phrase index), breakdown (phrase index), back_in, last
A_ = CUES.get('music', {}); gta = P[A_.get('groove_in', 1)]['s']; p2 = P[A_.get('back_in', min(len(P) - 1, 3))]['s']
scary_end = P[A_.get('breakdown', min(len(P) - 1, 2))]['e']; last = P[A_.get('last', len(P) - 1)]['s']
drum_g = ramp(gta - .3, gta) * (1 - ramp(scary_end - 1.2, scary_end - .4) + ramp(p2 - .2, p2 + .3)) * (1 - ramp(last - .6, last))
drum_g = np.clip(drum_g, 0, 1)
arp_g = ramp(p2, p2 + 2) * (1 - ramp(last - .5, last))
music = pad + bass + arp * arp_g + drums * drum_g * .55
# optional licensed / library music instead of the generated bed: "music_file": "music/track.mp3" in cues.json
if CUES.get('music_file'):
    import subprocess as _sp
    raw = _sp.run(['ffmpeg', '-v', 'error', '-i', CUES['music_file'], '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
    mf = np.frombuffer(raw, dtype=np.float32).astype(np.float64)
    mf = np.tile(mf, int(np.ceil(N / max(len(mf), 1))) + 1)[:N] if len(mf) else np.zeros(N)
    music = mf / (np.max(np.abs(mf)) + 1e-9) * .9 * ramp(0, .6)
# low-pass sweep into the breakdown ("isn't the scary part") and back open
cut_lp = bq(music, 'low', 450)
mixk = (ramp(P[A_.get('breakdown', min(len(P) - 1, 2))]['s'], scary_end) * (1 - ramp(p2 - .3, p2 + .4)))
music = music * (1 - mixk) + cut_lp * mixk
# ending: everything except the pad drops on "It became the bar", then fades
music = music * (1 - ramp(DUR - 1.6, DUR - .1))

# ---------- SFX library (put the files in <project>/sfx/, names below) ----------
import subprocess, os, re
SFXDIR = CUES.get('sfx_dir', 'sfx')
_cache = {}
def load(name):
    if name not in _cache:
        f = next((os.path.join(SFXDIR, name + e) for e in ('.mp3', '.wav', '.ogg', '.m4a') if os.path.exists(os.path.join(SFXDIR, name + e))), None)
        if not f: print('  (missing sfx: %s — skipped)' % name); _cache[name] = np.zeros((1, 2), np.float32); return _cache[name]
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
        _cache[name] = np.frombuffer(raw, np.float32).reshape(-1, 2).copy()
    return _cache[name]
def clip(name, a=0, b=None, fade=.01):
    x = load(name)[int(a * SR): None if b is None else int(b * SR)].copy(); n = int(fade * SR)
    if n and len(x) > 2 * n: r = np.linspace(0, 1, n)[:, None]; x[:n] *= r; x[-n:] *= r[::-1]
    return x
def peak_of(x): e = np.convolve(np.abs(x).mean(1), np.ones(480) / 480, 'same'); return np.argmax(e) / SR
def pitch(x, f): idx = np.arange(0, len(x) - 1, f); return np.stack([np.interp(idx, np.arange(len(x)), x[:, c]) for c in (0, 1)], 1) if len(x) > 2 else x
sfx = np.zeros((N, 2))
def place(x, t, g=1., align='start'):
    if len(x) < 2: return
    off = peak_of(x) if align == 'peak' else 0; i = int((t - off) * SR)
    if i < 0: x = x[-i:]; i = 0
    x = x[:N - i]; sfx[i:i + len(x)] += x * g
def T_(spec):
    """time spec: 1.25 | 'phrase:3' | 'end:3' | 'word:3:ever' | 'word:3:ever:1' (2nd match) | any of these + '+0.1' / '-0.2'"""
    if isinstance(spec, (int, float)): return float(spec)
    m = re.match(r'^(.*?)([+-][0-9.]+)?$', spec); base, off = m.group(1), float(m.group(2) or 0)
    k = base.split(':')
    if k[0] == 'phrase': return P[int(k[1])]['s'] + off
    if k[0] == 'end': return P[int(k[1])]['e'] + off
    if k[0] == 'word':
        ws = [w for w in P[int(k[1])]['words'] if ''.join(c for c in w['w'].lower() if c.isalnum()).startswith(k[2])]
        n = int(k[3]) if len(k) > 3 else 0
        return (ws[min(n, len(ws) - 1)]['s'] if ws else P[int(k[1])]['s']) + off
    return float(base) + off
def counter_ticks(t0, t1, n, g, name='tick'):
    tick = clip(name, *CUES.get('tick_trim', [0, .22]), fade=.004)
    for k in range(1, n + 1):
        p = 1 - (1 - k / n) ** (1 / 3)          # matches the on-screen ease-out count
        place(pitch(tick, 1 + .25 * k / n), t0 + (t1 - t0) * p, g)

# ---------- cues from cues.json ----------
for c in CUES.get('cues', []):
    kind = c.get('type', 'sfx')
    if kind == 'sfx':
        x = clip(c['sfx'], *c.get('trim', [0, None]), fade=c.get('fade', .01))
        if c.get('pitch'): x = pitch(x, c['pitch'])
        for k in range(c.get('repeat', 1)):
            place(pitch(x, 1 + k * c.get('pitch_step', 0)) if c.get('pitch_step') else x, T_(c['at']) + k * c.get('every', 0), c.get('gain', .5), c.get('align', 'start'))
    elif kind == 'counter': counter_ticks(T_(c['from']), T_(c['to']), c.get('n', 16), c.get('gain', .45), c.get('sfx', 'tick'))
    elif kind == 'roll':   # a rolling counter loop trimmed to the count's length, fading out as the number settles
        t0, t1 = T_(c['from']), T_(c['to']); n = int(max(.2, t1 - t0) * SR)
        x = clip(c.get('sfx', 's2_counter'), 0, n / SR, fade=.02); x = x * np.linspace(1, .25, len(x))[:, None]; place(x, t0, c.get('gain', .3))
    elif kind == 'typing':
        x = clip(c.get('sfx', 'typewriter'), fade=.02); n = int(min(c.get('dur', .5), len(x) / SR - .05) * SR)
        if n > 0: place(x[:n] * np.linspace(1, .6, n)[:, None], T_(c['at']), c.get('gain', .4))
# ambience bed (film projector / room tone), looped quietly under everything
if CUES.get('ambience'):
    loop = clip(CUES['ambience'], .2, None, .4); pos = 0.0
    while len(loop) > SR and pos < DUR: place(loop, pos, CUES.get('ambience_gain', .07)); pos += len(loop) / SR - .4

# ---------- mix ----------
duck = 1 - .55 * np.clip(vo_env * 3.2, 0, 1)
bed = music * CUES.get('music_gain', .18) * duck
mix = np.stack([vo * .95 + bed, vo * .95 + bed], 1) + sfx
mix = np.tanh(mix * 1.05); mix /= np.max(np.abs(mix)) / .9
sf.write(sys.argv[3], mix.astype(np.float32), SR)
print('ok', round(DUR, 2))
