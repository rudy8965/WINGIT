"""Baca waktu kalimat (waktu.ts) dan daftar shot (Ep.tsx) lalu hitung rentang tiap shot persis seperti rentangShot di Cerita.tsx."""
import json, re, sys
def baca(waktu_ts, ep_tsx, ekor=1.4):
    src = open(waktu_ts).read(); T = []
    for m in re.finditer(r'\{k: (\d+), text: .*?speech: \[([\d.]+), ([\d.]+)\], wt: (\[\[.*?\]\]), start: ([\d.]+), end: ([\d.]+)\}', src):
        T.append(dict(k=int(m[1]), speech=(float(m[2]), float(m[3])), wt=json.loads(m[4]), start=float(m[5]), end=float(m[6])))
    ep = open(ep_tsx).read(); ep = ep[ep.index('shots: ['):]
    shots = [dict(k=int(m[1]), b=float(m[2]) if m[2] else 1.0, set=m[3], cam=m[4]) for m in re.finditer(r"\{ k: (\d+)(?:, b: ([\d.]+))?, set: '(\w+)', cam: '([^']+)'", ep)]
    def tAt(a, f):
        w = a['wt']
        if f <= 0: return w[0][1]
        for j in range(1, len(w)):
            if f <= w[j][0]:
                u = (f - w[j-1][0]) / max(1e-6, w[j][0] - w[j-1][0]); return w[j-1][1] + (w[j][1] - w[j-1][1]) * u
        return w[-1][1]
    def sA(x):
        i = min(len(T)-1, int(x)); f = x - i
        return T[i]['start'] if f < 1e-6 else tAt(T[i], f)
    akhir = T[-1]['end'] + ekor; per = {}
    for s in shots: per.setdefault(s['k'], []).append(s)
    pos = []
    for s in shots:
        g = per[s['k']]; tot = sum(x['b'] for x in g); acc = 0
        for x in g:
            if x is s: break
            acc += x['b']
        pos.append(s['k'] + acc / tot)
    for i, s in enumerate(shots):
        a = 0 if i == 0 else sA(pos[i]); nx = pos[i+1] if i+1 < len(pos) else None
        s['a'] = a; s['b_'] = akhir if nx is None or nx >= len(T) else sA(nx); s['no'] = i + 1
    return T, shots, akhir
if __name__ == '__main__':
    T, S, ak = baca(*sys.argv[1:3])
    for s in S: print(f"{s['no']:2d} {s['a']:7.3f}-{s['b_']:7.3f} {s['set']} {s['cam']}")
    print(len(T), len(S), ak)
