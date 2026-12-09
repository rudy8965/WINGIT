#!/usr/bin/env python3
"""QC: side-by-side reference vs reconstruction + simple similarity metrics."""
import sys, os, glob, subprocess
import numpy as np
from PIL import Image, ImageDraw
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ref, rec = sys.argv[1], sys.argv[2]
times = [float(x) for x in sys.argv[3:]]
def grab(v, t):
    raw = subprocess.run(['ffmpeg','-v','error','-ss',f'{t}','-i',v,'-frames:v','1','-vf','scale=270:480','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    return np.frombuffer(raw,np.uint8).reshape(480,270,3)
rows=[]; rep=[]
for t in times:
    a=grab(ref,t); b=grab(rec,t)
    ga=a.mean(2)[40:420:4,::4]; gb=b.mean(2)[40:420:4,::4]   # ignore header strip
    corr=np.corrcoef(ga.ravel(),gb.ravel())[0,1]
    dcol=np.abs(a[40:420].reshape(-1,3).mean(0)-b[40:420].reshape(-1,3).mean(0)).mean()
    rep.append((t,corr,dcol)); rows.append(np.concatenate([a,np.full((480,6,3),255,np.uint8),b],1))
n=len(rows); cols=4
sheet=Image.new('RGB',(cols*552,((n+cols-1)//cols)*500),(255,255,255))
d=ImageDraw.Draw(sheet)
for i,r in enumerate(rows):
    x,y=(i%cols)*552,(i//cols)*500
    sheet.paste(Image.fromarray(r),(x,y+18)); d.text((x+4,y+2),f't={times[i]:.1f}s  ref | rekonstruksi  corr={rep[i][1]:.2f}',fill=(0,0,0))
out=sys.argv[0].replace('compare.py','../qc/compare.jpg') if False else os.path.join(ROOT,'qc',os.environ.get('OUTNAME','compare.jpg'))
sheet.save(out,quality=82)
for t,c,dc in rep: print(f'{t:5.1f}s  luma-corr={c:+.2f}  mean-colour-diff={dc:5.1f}')
print('mean corr',np.mean([r[1] for r in rep]),'mean colour diff',np.mean([r[2] for r in rep]))
