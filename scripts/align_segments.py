#!/usr/bin/env python3
"""Penjajaran kalimat ke segmen bicara dari WAV (tanpa pengenal ucapan).
Pakai: align_segments.py audio.wav units.txt out.json
Langkah: silencedetect -> segmen bicara -> DP blok segmen per kalimat (laju lokal + bonus jeda panjang di batas kalimat)."""
import re, sys, json, subprocess
wav, units, out = sys.argv[1:4]
U = [l.strip() for l in open(units, encoding='utf-8') if l.strip()]
T = float(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",wav],capture_output=True,text=True).stdout)
log = subprocess.run(["ffmpeg","-v","info","-i",wav,"-af","silencedetect=noise=-36dB:d=0.15","-f","null","-"],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r"silence_start: ([\d.]+)",log)]; en=[float(x) for x in re.findall(r"silence_end: ([\d.]+)",log)]
seg=[]; p=0.0
for a,b in zip(st,en):
    if a-p>0.12: seg.append((p,a))
    p=b
if T-p>0.12: seg.append((p,T))
m=len(seg); n=len(U); assert m>=n, f"segmen {m} < kalimat {n}"
L=[len(u)+(12 if u.endswith(('…','...')) else 0) for u in U]
r=sum(b-a for a,b in seg)/sum(L)
gap=[None]+[seg[j][0]-seg[j-1][1] for j in range(1,m)]
INF=1e18; dp=[[INF]*(m+1) for _ in range(n+1)]; bk=[[0]*(m+1) for _ in range(n+1)]; dp[0][0]=0
pre=[0]
for a,b in seg: pre.append(pre[-1]+b-a)
for i in range(1,n+1):
    for j in range(i,m+1):
        for k in range(i-1,j):
            if dp[i-1][k]>=INF: continue
            d=pre[j]-pre[k]; e=L[i-1]*r
            c=((d-e)/(0.28*e+0.25))**2
            if k>0: c-=1.2*min(gap[k],1.3)
            for q in range(k+1,j): c+=1.0*min(gap[q],1.3)
            v=dp[i-1][k]+c
            if v<dp[i][j]: dp[i][j]=v; bk[i][j]=k
j=m; blk=[]
for i in range(n,0,-1): k=bk[i][j]; blk.append((k,j)); j=k
blk=blk[::-1]; b=[0.0]
for i,(k,j) in enumerate(blk[:-1]): b.append((seg[j-1][1]+seg[blk[i+1][0]][0])/2)
b.append(T)
res=[dict(k=i,start=round(b[i],2),end=round(b[i+1],2),text=U[i],speech=[round(seg[blk[i][0]][0],2),round(seg[blk[i][1]-1][1],2)]) for i in range(n)]
json.dump(res,open(out,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
for x in res: print(x['k'],x['start'],x['end'],'| bicara',x['speech'][0],x['speech'][1],'|',x['text'][:46])
print("durasi",T,"segmen",m,"kalimat",n)
