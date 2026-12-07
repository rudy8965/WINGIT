#!/usr/bin/env python3
"""Contact sheet semua shot sebuah komposisi. Pakai: python3 scripts/kontak.py PanggilKelir 36575 60 out/
Render still tiap N detik (berurutan), lalu gabung jadi sheet 4x6."""
import subprocess, sys, os
from PIL import Image
comp, total, step, out = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
out = os.path.abspath(out); os.makedirs(out, exist_ok=True)
frames = list(range(30, total, step * 60))
fs = []
for f in frames:
    p = f"{out}/f{f:06d}.png"
    if not os.path.exists(p):
        subprocess.run(["npx","remotion","still","src/index.ts",comp,p,f"--frame={f}","--browser-executable=/usr/bin/google-chrome","--chrome-mode=chrome-for-testing","--gl=angle"],cwd="remotion",capture_output=True)
    fs.append((f,p))
tw, th, cols, rows = 270, 480, 6, 4
for i in range(0, len(fs), cols*rows):
    sh = Image.new("RGB",(cols*tw,rows*th),"#111")
    for j,(f,p) in enumerate(fs[i:i+cols*rows]):
        try: im = Image.open(p).resize((tw,th))
        except Exception: continue
        sh.paste(im,((j%cols)*tw,(j//cols)*th))
    sh.save(f"{out}/sheet{i//(cols*rows):02d}.jpg",quality=80)
print(len(fs),"frame")
