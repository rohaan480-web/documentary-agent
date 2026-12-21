"""Write build/env.js (voice loudness per frame at 30 fps) — used for talking animation (styles 2 and 3).
Usage: python envelope.py build/vo_raw.wav build/env.js"""
import sys, json, numpy as np, soundfile as sf
a, sr = sf.read(sys.argv[1]); a = a if a.ndim == 1 else a.mean(1); hop = sr // 30; n = len(a) // hop
e = np.array([np.sqrt(np.mean(a[i * hop:(i + 1) * hop] ** 2)) for i in range(n)]); e = np.clip(e / (np.percentile(e, 97) + 1e-9), 0, 1)
open(sys.argv[2], 'w').write('const ENV=' + json.dumps([round(float(x), 2) for x in e]) + ';')
