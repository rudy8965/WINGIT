#!/usr/bin/env python3
"""WAV -> envelope amplitudo 60 Hz (JSON list 0..1) untuk sinkron mulut.
Pakai: python3 scripts/make_amp.py audio.wav out.json [--start 181.6 --dur 12]
Hasil dipakai life/mouthAt(). Atak cepat, lepas lambat supaya mulut tidak 'berkedip'."""
import sys, json, subprocess, numpy as np
a = sys.argv[1:]; src, out = a[0], a[1]
st = float(a[a.index('--start')+1]) if '--start' in a else 0.0
du = float(a[a.index('--dur')+1]) if '--dur' in a else None
cmd = ['ffmpeg','-v','error','-ss',str(st)] + (['-t',str(du)] if du else []) + ['-i',src,'-ac','1','-ar','16000','-f','f32le','-']
x = np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, dtype=np.float32)
sr = 16000; n = int(len(x)/sr*60); win = int(sr*0.03)
env = np.array([np.sqrt(np.mean(x[max(0,int(i/60*sr)-win//2):int(i/60*sr)+win//2+1]**2)+1e-12) for i in range(n)])
ref = np.percentile(env, 95) or 1.0
env = np.clip(env/ref, 0, 1) ** 0.7
o = np.zeros_like(env); v = 0.0
for i, e in enumerate(env):
    v = v + (e - v) * (0.6 if e > v else 0.18)   # atak cepat, lepas lambat
    o[i] = v
json.dump([round(float(q), 3) for q in o], open(out, 'w'))
print(f'{n} sampel ({n/60:.1f} dtk) -> {out}')
