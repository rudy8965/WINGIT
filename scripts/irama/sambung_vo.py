"""Sisipkan jeda ke voice over sesuai garis waktu berirama (tahan, diam, luber) supaya VO tetap sinkron dengan gambar.

Jeda dipotong di sela kata (garis waktu sudah menempelkannya ke batas kata). Isi jeda: nada ruang dari VO itu sendiri
(bagian paling sunyi 0,2 detik, diulang dan disilangkan), bukan hening digital, supaya tidak terdengar "putus".

Pakai:  python3 sambung_vo.py <vo_asli.wav> <garis_waktu.json> <vo_berjeda.wav>
garis_waktu.json dibuat oleh scripts/irama/garis_waktu.ts."""
import sys, json
import numpy as np, soundfile as sf

def nada_ruang(x, sr, pj=0.2):
    n = int(pj * sr); best, bi = None, 0
    for i in range(0, max(1, len(x) - n), n // 2):
        e = float(np.sqrt(np.mean(x[i:i + n] ** 2)))
        if best is None or e < best: best, bi = e, i
    return x[bi:bi + n]

def isi(potong, panjang, sr):
    n = int(round(panjang * sr)); keluar = np.zeros((n,) + potong.shape[1:])
    if n == 0: return keluar
    k = len(potong); f = int(0.03 * sr); w = np.ones(k); w[:f] = np.linspace(0, 1, f); w[-f:] = np.linspace(1, 0, f)
    i = 0
    while i < n:
        seg = potong * (w[:, None] if potong.ndim > 1 else w); e = min(n, i + k); keluar[i:e] += seg[:e - i]; i += k - f
    return keluar

def main(vo, gw, keluar):
    x, sr = sf.read(vo, always_2d=False); g = json.load(open(gw))
    ruang = nada_ruang(x, sr)
    jeda = sorted(g['jeda'], key=lambda j: (j['asal'], j['baru']))
    bagian, last = [], 0
    f = int(0.012 * sr)  # silang pendek di titik potong supaya tidak klik
    for j in jeda:
        p = int(round(j['asal'] * sr)); p = max(last, min(p, len(x)))
        a = x[last:p].copy()
        if len(a) > f: a[-f:] *= np.linspace(1, 0, f)[:, None] if a.ndim > 1 else np.linspace(1, 0, f)
        bagian += [a, isi(ruang, j['panjang'], sr)]; last = p
    b = x[last:].copy()
    if len(b) > f: b[:f] *= np.linspace(0, 1, f)[:, None] if b.ndim > 1 else np.linspace(0, 1, f)
    bagian.append(b)
    y = np.concatenate(bagian)
    sf.write(keluar, y.astype(np.float32), sr, subtype='FLOAT')
    print(f'VO {len(x)/sr:.2f} dtk -> {len(y)/sr:.2f} dtk, {len(jeda)} jeda, garis waktu {g["durasi"]:.2f} dtk')

if __name__ == '__main__':
    if len(sys.argv) < 4: print(__doc__); sys.exit(1)
    main(*sys.argv[1:4])
