#!/usr/bin/env python3
"""Contact sheet per SHOT (titik tengah tiap shot di shots.ts). Pakai: python3 scripts/kontak_shot.py out/"""
import re, json, subprocess, sys, os
from PIL import Image, ImageDraw
out = os.path.abspath(sys.argv[1]); os.makedirs(out, exist_ok=True)
T = json.load(open('docs/timings-panggil-aki.json'))
def sA(k):
    i = min(len(T)-1, int(k)); a = T[i]; return a['start'] + (k-i)*(a['end']-a['start'])
src = open('remotion/src/pa/shots.ts').read()
shots = [(float(a), float(b), sc) for a, b, sc in re.findall(r"^\s*S\(\[([\d.]+),\s*([\d.]+)\],\s*'(\w+)'", src, re.M)]
fs = []
for n, (a, b, sc) in enumerate(shots):
    t = (sA(a) + (sA(b) if b < len(T) else T[-1]['end'])) / 2
    f = int(t * 60); p = f"{out}/s{n:03d}.png"
    if not os.path.exists(p):
        subprocess.run(["npx","remotion","still","src/index.ts","PanggilKelir",p,f"--frame={f}","--scale=0.5","--browser-executable=/usr/bin/google-chrome","--chrome-mode=chrome-for-testing","--gl=angle"],cwd="remotion",capture_output=True)
    fs.append((n, a, b, sc, p))
tw, th, cols, rows = 270, 480, 6, 4
for i in range(0, len(fs), cols*rows):
    sh = Image.new("RGB",(cols*tw,rows*th),"#111"); d = ImageDraw.Draw(sh)
    for j,(n,a,b,sc,p) in enumerate(fs[i:i+cols*rows]):
        try: sh.paste(Image.open(p).convert('RGB').resize((tw,th)),((j%cols)*tw,(j//cols)*th))
        except Exception: pass
        d.text(((j%cols)*tw+4,(j//cols)*th+4),f"#{n} {sc} [{a:g}-{b:g}]",fill="#ffd27a")
    sh.save(f"{out}/sheet{i//(cols*rows):02d}.jpg",quality=82)
print(len(fs),"shot")
