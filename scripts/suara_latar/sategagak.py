"""Suara latar "Sate Gagak" (semua bunyi dibuat dengan kode, tanpa sampel dari luar).

Hanya butuh numpy dan ffmpeg. Bahan dasar disalin dari kedung.py (file lama tidak diubah), bunyi baru: gagak berkaok,
kepak sayap, ketapel, batu kena, gumam warung, desis bara (tanpa derak api), ayam jantan, kipas bambu.
Langkah:
  1. garis waktu:  (dari folder remotion)  npx tsx ../scripts/irama/garis_waktu.ts src/studio/sategagak/Ep.tsx SATE_GAGAK ../out/sategagak/gw.json
  2. python3 scripts/suara_latar/sategagak.py <vo_asli.mp3> out/sategagak/gw.json out/sategagak
     -> out/sategagak/vo_berjeda.wav, out/sategagak/latar_sategagak.wav, scripts/suara_latar/sategagak-daftar.md
  3. python3 scripts/suara_latar/campur.py out/sategagak/vo_berjeda.wav out/sategagak/latar_sategagak.wav remotion/public/vo/sategagak-campur.mp3
Aturan Xb: tanpa bunyi derak api (juga untuk bara sate), tanpa langkah kaki, tanpa bunyi duduk/berdiri.
"""
import json, math, os, subprocess, sys, wave
import numpy as np

SR = 48000
LATAR_DB = -14.0
SUASANA_DB = 9.0
RNG = np.random.default_rng(11)


# ---------------- bahan dasar (salinan dari kedung.py) ----------------
def n_(d): return max(1, int(round(d * SR)))


def tt(d): return np.arange(n_(d)) / SR


def saring(x, lo=None, hi=None, orde=2):
    """band-pass halus lewat FFT (respons Butterworth, tanpa fase)"""
    if len(x) < 8: return x
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); f[0] = 1e-3; g = np.ones_like(f)
    if lo: g /= np.sqrt(1 + (lo / f) ** (2 * orde))
    if hi: g /= np.sqrt(1 + (f / hi) ** (2 * orde))
    return np.fft.irfft(X * g, len(x))


def warna(n, a=1.0):
    """derau berwarna: a=0 putih, 1 pink, 2 cokelat"""
    X = np.fft.rfft(RNG.standard_normal(n)); f = np.fft.rfftfreq(n, 1 / SR); f[0] = f[1]
    y = np.fft.irfft(X / f ** (a / 2), n); return y / (np.abs(y).max() + 1e-9)


def env_ar(n, a, r, kurva=4.0):
    """serangan linear a detik lalu luruh eksponensial r detik"""
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4)); return e * np.exp(-np.maximum(0, t - a) / max(r, 1e-4) * kurva / 4)


def lonceng(n, puncak=0.5):
    t = np.linspace(0, 1, n); return np.sin(np.pi * t) ** 2 if puncak == 0.5 else np.where(t < puncak, np.sin(np.pi / 2 * t / puncak) ** 2, np.cos(np.pi / 2 * (t - puncak) / (1 - puncak)) ** 2)


def lfo(n, f, dalam=0.5, fase=0.0):
    t = np.arange(n) / SR; return 1 - dalam * (0.5 + 0.5 * np.sin(2 * np.pi * f * t + fase))


def norm(x, p=1.0): return x * (p / (np.abs(x).max() + 1e-9))


def modal(fr, dec, amp, dur, trans=0.004, lo=400, hi=5000):
    t = tt(dur); y = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t / d) for f, d, a in zip(fr, dec, amp))
    k = n_(trans); y[:k] += saring(RNG.standard_normal(k), lo, hi) * np.linspace(1, 0, k) * 0.8
    return y


def gema(x, dur=1.2, basah=0.3, terang=3000, rapat=1.0):
    """gema sintetis: derau meluruh (konvolusi FFT)"""
    ir = warna(n_(dur), 0.5) * np.exp(-np.arange(n_(dur)) / SR / (dur / 5)); ir = saring(ir, 120, terang)
    ir[: n_(0.012)] *= np.linspace(0, 1, n_(0.012)) * rapat
    m = len(x) + len(ir) - 1; L = 1 << (m - 1).bit_length()
    w = np.fft.irfft(np.fft.rfft(x, L) * np.fft.rfft(ir, L), L)[:m]
    w = w / (np.abs(w).max() + 1e-9) * np.abs(x).max()
    out = np.zeros(m); out[: len(x)] += x * (1 - basah * 0.5); out += w * basah; return out


# ---------------- suasana (salinan) ----------------
def burung(d, n=6, sore=True, seed=2):
    r = np.random.default_rng(seed); y = np.zeros(n_(d))
    for _ in range(n):
        t0 = r.uniform(0, max(0.1, d - 1.5)); k = r.integers(2, 6); f = r.uniform(2400, 4200) if sore else r.uniform(3000, 5200); jauh = r.uniform(0.2, 0.6)
        for j in range(k):
            L = n_(r.uniform(0.05, 0.14)); t = np.arange(L) / SR; ar = r.choice([-1, 1]) * r.uniform(300, 1200)
            ch = np.sin(2 * np.pi * np.cumsum(f + ar * t / t[-1]) / SR) * np.sin(np.pi * t / t[-1]) ** 2
            ch += 0.25 * np.sin(2 * np.pi * np.cumsum(2 * (f + ar * t / t[-1])) / SR) * np.sin(np.pi * t / t[-1]) ** 2
            i = n_(t0 + j * r.uniform(0.12, 0.22))
            if i + L < len(y): y[i:i + L] += ch * jauh
    return saring(y, 1500, 8000) * 0.05


def jangkrik(d, n=5, seed=3, kuat=1.0):
    r = np.random.default_rng(seed); y = np.zeros(n_(d)); t = np.arange(len(y)) / SR
    for v in range(n):
        f = r.uniform(4200, 5200); per = r.uniform(0.45, 0.8); fase = r.uniform(0, per); pulsa = r.integers(3, 5); a = r.uniform(0.3, 1)
        u = ((t + fase) % per); on = (u < pulsa * 0.032) * (0.5 - 0.5 * np.cos(2 * np.pi * u / 0.032))
        y += np.sin(2 * np.pi * f * t) * on * a
    return saring(y, 3000, 7000) * 0.018 * kuat


def tonggeret(d, seed=4):
    n = n_(d); r = np.random.default_rng(seed)
    am = 0.5 + 0.5 * np.sin(2 * np.pi * 95 * np.arange(n) / SR)
    sw = lonceng(n) if d < 8 else np.clip(0.4 + 0.6 * lfo(n, 1 / 9, 0.9, r.uniform(0, 6)), 0, 1)
    return saring(warna(n, 0), 4200, 7200) * am * sw * 0.02


def angin(d, kuat=0.3, seed=5):
    n = n_(d); r = np.random.default_rng(seed)
    hembus = np.clip(0.35 + 0.65 * lfo(n, 1 / 7.3, 0.8, r.uniform(0, 6)) * lfo(n, 1 / 3.1, 0.4, r.uniform(0, 6)), 0, 1)
    return (saring(warna(n, 2), 120, 900) * 0.6 + saring(warna(n, 0), 1800, 6500) * 0.12 * hembus) * hembus * kuat * 0.35


def dengung(d, gelap=0.5, dingin=0.0, seed=7):
    n = n_(d); t = np.arange(n) / SR; r = np.random.default_rng(seed)
    y = sum(a * np.sin(2 * np.pi * f * t + r.uniform(0, 6)) for f, a in [(41, 1), (41.7, 0.8), (82.3, 0.35), (123.4, 0.15)])
    y = y * 0.5 + saring(warna(n, 2), 30, 160) * 0.5
    if dingin > 0:  # nada tinggi sumbang pelan untuk adegan gaib
        y += dingin * 0.12 * (np.sin(2 * np.pi * 698 * t) + 0.8 * np.sin(2 * np.pi * 739.9 * t)) * lfo(n, 0.17, 0.7)
    return y * (0.10 + 0.1 * gelap) * lonceng(n, 0.3) ** 0.3


def ruang(d, seed=8):
    n = n_(d); return saring(warna(n, 2), 40, 260) * 0.05 + saring(warna(n, 1), 200, 900) * 0.008


def kodok(d, n=4, seed=10):
    r = np.random.default_rng(seed); y = np.zeros(n_(d))
    for _ in range(int(d * n / 3)):
        t0 = r.uniform(0, d - 0.6); f = r.uniform(380, 700); k = r.integers(6, 11)
        for j in range(k):
            L = n_(0.022); i = n_(t0 + j * 0.04)
            if i + L < len(y): y[i:i + L] += saring(r.standard_normal(L), f * 0.7, f * 1.6) * np.hanning(L) * r.uniform(0.3, 1)
    return y * 0.06


# ---------------- kejadian (salinan) ----------------
def kain(d=0.5, kuat=0.4, seed=0):
    r = np.random.default_rng(seed); n = n_(d); return saring(r.standard_normal(n), 1400, 6500) * lonceng(n, 0.35) * kuat * 0.25


def desir(d=0.45, lo=500, hi=3000, kuat=0.6, seed=0):
    """sapuan udara (kail dilempar, gerak cepat): beberapa pita bergeser naik"""
    n = n_(d); y = np.zeros(n); k = 6
    for j in range(k):
        a, b = j * n // k, (j + 1) * n // k; seg = saring(np.random.default_rng(seed + j).standard_normal(n), lo * (1 + j * 0.25), hi * (1 + j * 0.2))
        y[a:b] = seg[a:b]
    return saring(y, lo, hi * 2) * lonceng(n, 0.6) * kuat * 0.4


def derit(d, f0=90, f1=150, lo=500, hi=2200, kuat=0.5, kasar=0.35, seed=0):
    """derit kayu/joran: deretan denyut dengan laju naik turun lewat resonansi"""
    r = np.random.default_rng(seed); n = n_(d); y = np.zeros(n); t = 0.0
    while t < d:
        u = t / d; f = f0 + (f1 - f0) * u + 25 * math.sin(u * 7 + seed); i = n_(t)
        if i < n: y[i] += r.uniform(1 - kasar, 1)
        t += 1 / f * r.uniform(0.85, 1.15)
    y = saring(y, lo, hi) + 0.6 * saring(y, 600, 900) + 0.4 * saring(y, 1300, 1700)
    return norm(y, 1) * lonceng(n, 0.2) * kuat


def deret(bunyi, jarak, d):
    """susun beberapa bunyi berurutan dengan jarak tetap, dipotong ke panjang d"""
    y = np.zeros(n_(d))
    for k, b in enumerate(bunyi):
        i = n_(k * jarak); e = min(len(y), i + len(b))
        if i < len(y): y[i:e] += b[: e - i]
    return y


def kejut(kuat=1.0, seed=0):
    """hentakan kejut: dentum rendah + gesek tinggi sumbang + gema panjang"""
    r = np.random.default_rng(seed); d = 2.6; n = n_(d); t = np.arange(n) / SR
    boom = np.sin(2 * np.pi * np.cumsum(70 * np.exp(-t * 3) + 34) / SR) * np.exp(-t / 0.7)
    gesek = saring(r.standard_normal(n), 1800, 6000) * np.exp(-t / 0.35) * 0.35
    sumbang = (np.sin(2 * np.pi * 523 * t) + np.sin(2 * np.pi * 554 * t) + 0.6 * np.sin(2 * np.pi * 1108 * t)) * np.exp(-t / 0.9) * 0.12
    y = boom + gesek + sumbang; y[: n_(0.006)] += saring(r.standard_normal(n_(0.006)), 200, 6000)
    return gema(norm(y, 1), 2.2, 0.35, 2500) * kuat


def jantung(n_det=3, laju=1.25, kuat=0.6):
    y = np.zeros(n_(n_det / laju + 0.5)); t = tt(0.25)
    du = np.sin(2 * np.pi * 52 * t) * np.exp(-t / 0.05)
    for j in range(n_det):
        i = n_(j / laju); y[i:i + len(du)] += du; i2 = i + n_(0.24); y[i2:i2 + len(du)] += du * 0.7
    return saring(y, 25, 180) * kuat


def gedebuk(kuat=1.0, f=85):
    y = modal([f, f * 2.3, f * 4.1], [0.1, 0.05, 0.02], [1, 0.4, 0.2], 0.6, trans=0.01, lo=80, hi=2500); return gema(y, 0.6, 0.25, 2500) * kuat


def denging(d=3.0, kuat=0.06):
    n = n_(d); t = np.arange(n) / SR; return np.sin(2 * np.pi * 3150 * t) * np.exp(-t / 1.2) * np.minimum(1, t / 0.05) * kuat


def pintu_derit(d=2.6, kuat=0.7, seed=0):
    y = derit(d, 34, 78, 450, 2600, 1.0, 0.5, seed) + 0.6 * derit(d, 52, 30, 900, 3200, 0.6, 0.5, seed + 1)
    return gema(norm(y, 1) * lonceng(n_(d), 0.25), 1.0, 0.3, 3000) * kuat


def baca_audio(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)


def tulis_wav(p, x):
    x = np.clip(x, -1, 1); x = (x * 32767).astype('<i2')
    ch = 1 if x.ndim == 1 else x.shape[1]
    with wave.open(p, 'wb') as w:
        w.setnchannels(ch); w.setsampwidth(2); w.setframerate(SR); w.writeframes(x.tobytes())


def sambung_vo(x, jeda):
    n = n_(0.2); best, bi = None, 0
    for i in range(0, max(1, len(x) - n), n // 2):
        e = float(np.sqrt(np.mean(x[i:i + n] ** 2)))
        if best is None or e < best: best, bi = e, i
    ruang_vo = x[bi:bi + n]

    def isi(pj):
        m = n_(pj) if pj > 0 else 0; out = np.zeros(m); k = len(ruang_vo); f = n_(0.03); w = np.ones(k); w[:f] = np.linspace(0, 1, f); w[-f:] = np.linspace(1, 0, f); i = 0
        while i < m: e = min(m, i + k); out[i:e] += (ruang_vo * w)[: e - i]; i += k - f
        return out
    bag, last, f = [], 0, n_(0.012)
    for j in sorted(jeda, key=lambda j: (j['asal'], j['baru'])):
        p = max(last, min(n_(j['asal']), len(x))); a = x[last:p].copy()
        if len(a) > f: a[-f:] *= np.linspace(1, 0, f)
        bag += [a, isi(j['panjang'])]; last = p
    b = x[last:].copy()
    if len(b) > f: b[:f] *= np.linspace(0, 1, f)
    bag.append(b); return np.concatenate(bag)


# ---------------- bunyi baru untuk Sate Gagak ----------------
def kaok(kuat=1.0, n_kali=2, f0=560, jauh=0.0, seed=0):
    """gagak berkaok: suara serak 'kaaak', nada turun sedikit, banyak harmonik, kasar (AM cepat)"""
    r = np.random.default_rng(seed); y = np.zeros(n_(n_kali * 0.55 + 0.6))
    for j in range(n_kali):
        d = r.uniform(0.28, 0.4); L = n_(d); t = np.arange(L) / SR; f = f0 * r.uniform(0.93, 1.07) * (1.08 - 0.18 * t / d)
        ph = 2 * np.pi * np.cumsum(f) / SR
        s = sum((1 / k ** 0.7) * np.sin(k * ph + r.uniform(0, 6)) for k in range(1, 14))
        s *= 1 + 0.6 * np.sin(2 * np.pi * r.uniform(55, 75) * t)  # serak
        s += saring(r.standard_normal(L), 900, 4000) * 0.5
        s = saring(s, 600, 3800) * env_ar(L, 0.02, d * 0.8) * lonceng(L, 0.2) ** 0.3
        i = n_(j * r.uniform(0.45, 0.6))
        if i + L < len(y): y[i:i + L] += s
    y = norm(y, 1)
    if jauh > 0: y = saring(y, None, 3200 - 1800 * jauh)
    return gema(y, 1.4, 0.25 + 0.35 * jauh, 3000) * kuat


def kepak(d=1.2, laju=6.0, kuat=0.6, seed=0, lepas=0.0):
    """kepak sayap: semburan udara berirama, bisa melambat (lepas>0 = mendarat)"""
    r = np.random.default_rng(seed); n = n_(d); y = np.zeros(n); t = 0.0
    while t < d - 0.1:
        L = n_(0.09); s = saring(r.standard_normal(L), 180, 2600) * env_ar(L, 0.015, 0.06) * r.uniform(0.6, 1)
        i = n_(t); y[i:i + L] += s[: n - i]; t += 1 / (laju * (1 - lepas * t / d) + 0.5)
    return y * kuat


def ketapel(kuat=1.0, seed=0):
    """karet dilepas: tepukan kulit + dengung karet pendek + desir batu melesat"""
    r = np.random.default_rng(seed); n = n_(0.7); t = np.arange(n) / SR
    y = saring(r.standard_normal(n), 400, 5000) * env_ar(n, 0.001, 0.02) * 1.2
    y += np.sin(2 * np.pi * 150 * t * (1 + 0.3 * np.exp(-t * 20))) * np.exp(-t / 0.08) * 0.5
    y[n_(0.03):] += desir(0.7 - 0.03, 900, 5000, 0.8, seed + 3)[: n - n_(0.03)]
    return y * kuat


def batu_kena(kuat=1.0, seed=0):
    """batu menghantam tubuh gagak: hentak tumpul + bulu berhamburan + kaok terpotong"""
    r = np.random.default_rng(seed); n = n_(1.6)
    y = np.zeros(n); h = modal([120, 260, 540], [0.05, 0.03, 0.02], [1, 0.5, 0.3], 0.3, trans=0.006, lo=200, hi=3000); y[: len(h)] += h
    for j in range(16):  # bulu: kibasan kecil
        L = n_(0.05); i = n_(r.uniform(0.02, 1.0))
        if i + L < n: y[i:i + L] += saring(r.standard_normal(L), 1500, 7000) * np.hanning(L) * r.uniform(0.05, 0.2)
    k = kaok(0.7, 1, 700, 0, seed + 5)[: n_(0.18)] * np.linspace(1, 0, n_(0.18)); y[n_(0.02): n_(0.02) + len(k)] += k
    return gema(y, 1.0, 0.25, 3500) * kuat


def gumam(d, seed=0, n_suara=4):
    """gumam obrolan di warung, jauh dan tak terbaca"""
    r = np.random.default_rng(seed); n = n_(d); y = np.zeros(n)
    for v in range(n_suara):
        f = r.uniform(110, 220); t = np.arange(n) / SR
        am = np.clip(lfo(n, r.uniform(2.5, 4.5), 1.0, r.uniform(0, 6)) * np.clip(lfo(n, r.uniform(0.15, 0.35), 1.0, r.uniform(0, 6)) * 2 - 0.6, 0, 1), 0, 1)
        suara = sum((1 / k) * np.sin(2 * np.pi * f * k * t * (1 + 0.04 * np.sin(2 * np.pi * 0.7 * t + v))) for k in range(1, 8))
        y += saring(suara + saring(r.standard_normal(n), 300, 2000) * 0.3, 250, 1800) * am * r.uniform(0.5, 1)
    return saring(y, 200, 1500) * 0.02


def desis_bara(d, seed=0):
    """bara anglo: desis halus dan dengung hangat. TANPA derak/letupan (aturan Xb)"""
    n = n_(d); r = np.random.default_rng(seed)
    return saring(warna(n, 0), 2500, 7000) * 0.004 * (0.7 + 0.3 * lfo(n, 0.3, 1, r.uniform(0, 6))) + saring(warna(n, 2), 60, 240) * 0.03


def ayam(kuat=0.5, jauh=0.6, seed=0):
    """ayam jantan berkokok di kejauhan: ku-ku-ru-yuuuk"""
    r = np.random.default_rng(seed); bag = [(0.13, 620, 600), (0.13, 640, 620), (0.15, 700, 680), (0.75, 760, 560)]
    y = np.zeros(n_(1.6)); i = 0
    for d, fa, fb in bag:
        L = n_(d); t = np.arange(L) / SR; f = np.linspace(fa, fb, L) * (1 + 0.01 * np.sin(2 * np.pi * 7 * t))
        ph = 2 * np.pi * np.cumsum(f) / SR; s = sum((1 / k) * np.sin(k * ph) for k in range(1, 9))
        s = saring(s, 500, 3500) * lonceng(L, 0.25); y[i:i + L] += s; i += L + n_(0.03)
    y = saring(norm(y, 1), None, 3500 - 2000 * jauh)
    return gema(y, 2.0, 0.3 + 0.4 * jauh, 2500) * kuat


def kipas(d, laju=2.2, kuat=0.5, seed=0):
    """kipas bambu dikibaskan ke bara: desir lembut berirama"""
    y = np.zeros(n_(d)); j = 0
    while j / laju < d - 0.3:
        s = desir(0.25, 300, 2000, 0.6, seed + j); i = n_(j / laju); e = min(len(y), i + len(s)); y[i:e] += s[: e - i]; j += 1
    return y * kuat


def denting(kuat=0.5, f=2600, seed=0):
    """piring atau gelas beradu pelan"""
    return gema(modal([f, f * 1.51, f * 2.3], [0.15, 0.08, 0.05], [1, 0.5, 0.25], 0.5, trans=0.001, lo=2000, hi=9000), 0.6, 0.2, 6000) * kuat


def sapu(kuat=0.6, seed=0):
    """desir potongan cepat (pindah ruang)"""
    return desir(0.35, 400, 3500, 1.0, seed) * kuat


# ---------------- penyusun ----------------
def main(vo_p, gw_p, keluar):
    os.makedirs(keluar, exist_ok=True)
    g = json.load(open(gw_p)); D = g['durasi'] + 0.3; N = n_(D)
    sh = {s['no']: s for s in g['shot']}; A = lambda no: sh[no]['a']; B = lambda no: sh[no]['b']
    bus = np.zeros((N, 2)); daftar = []

    def taruh(x, t0, db=0.0, pan=0.0, ket=None, lap='efek'):
        x = np.asarray(x) * 10 ** (db / 20); i = n_(t0) if t0 > 0 else 0
        if i >= N: return
        e = min(N, i + len(x)); L = math.cos((pan + 1) * math.pi / 4); R = math.sin((pan + 1) * math.pi / 4)
        bus[i:e, 0] += x[: e - i] * L * 1.414; bus[i:e, 1] += x[: e - i] * R * 1.414
        if ket: daftar.append((round(t0, 2), lap, ket))

    def suasana(fn, no_a, no_b, db, ket, masuk=0.4, keluar_=0.6, **kw):
        t0, t1 = max(0, A(no_a) - masuk * 0.5), B(no_b) + keluar_ * 0.5; d = t1 - t0
        pakai_seed = 'seed' in fn.__code__.co_varnames
        kiri = fn(d, seed=11, **kw) if pakai_seed else fn(d, **kw)
        kanan = fn(d, seed=23, **kw) if pakai_seed else kiri
        n = len(kiri); e = np.ones(n); m1, m2 = n_(masuk), n_(keluar_)
        e[:m1] = np.linspace(0, 1, m1); e[-m2:] = np.minimum(e[-m2:], np.linspace(1, 0, m2))
        i = n_(t0); j = min(N, i + n); s = 10 ** ((db + SUASANA_DB) / 20)
        bus[i:j, 0] += (kiri * e)[: j - i] * s; bus[i:j, 1] += (kanan[:n] * e)[: j - i] * s
        daftar.append((round(t0, 2), 'suasana', f'{ket} (sampai {t1:.1f} s)'))
    teredam = lambda f, hi=3200: (lambda d, seed=0, **kw: saring(f(d, seed=seed, **kw), None, hi))

    # ======== SUASANA PER TEMPAT ========
    # halaman senja (1-5, 9-15, 18-25, 47-49)
    for a, b in ((1, 5), (9, 15), (18, 25), (47, 49)):
        suasana(angin, a, b, -2, f'angin sore pelan di pohon kelapa ({a}-{b})', kuat=0.35)
        suasana(burung, a, b, -4, f'burung sore jauh ({a}-{b})', n=int((B(b) - A(a)) / 2))
        suasana(tonggeret, a, b, -10, f'tonggeret sore ({a}-{b})')
        suasana(dengung, a, b, -6, f'dengung rendah ({a}-{b})', gelap=0.5)
    suasana(dengung, 20, 25, -1, 'dengung menebal sejak ketapel dibidik', gelap=0.9, dingin=0.5)
    suasana(dengung, 47, 49, -2, 'dengung dingin saat Apa dan gagak saling menatap', gelap=0.8, dingin=0.8)
    # kamar (6-8, 28-33, 44-46)
    for a, b, dl in ((6, 8, 0.2), (28, 33, 0.4), (44, 46, 0.9)):
        suasana(ruang, a, b, 9, f'nada ruang kamar bilik ({a}-{b})')
        suasana(teredam(jangkrik), a, b, 6, f'jangkrik di luar, teredam dinding ({a}-{b})', n=6)
        suasana(dengung, a, b, -5, f'dengung kamar ({a}-{b})', gelap=0.5, dingin=dl)
    # warung senja (16-17)
    suasana(gumam, 16, 17, 6, 'gumam obrolan warga di warung')
    suasana(angin, 16, 17, -6, 'angin sore di warung', kuat=0.3)
    suasana(burung, 16, 17, -6, 'burung sore', n=3)
    # belakang rumah malam (26-27)
    suasana(jangkrik, 26, 27, 4, 'jangkrik malam di belakang rumah', n=7)
    suasana(kodok, 26, 27, 0, 'kodok di kebun')
    suasana(desis_bara, 26, 27, 6, 'desis halus bara anglo (tanpa derak api)')
    suasana(angin, 26, 27, -8, 'angin malam', kuat=0.3)
    # halaman malam (34-40)
    suasana(jangkrik, 34, 40, 4, 'jangkrik malam di halaman', n=7)
    suasana(kodok, 34, 40, -2, 'kodok jauh')
    suasana(angin, 34, 40, -4, 'angin malam pelan', kuat=0.35)
    suasana(dengung, 34, 40, -3, 'dengung dingin, Emak tahu', gelap=0.9, dingin=0.7)
    suasana(desis_bara, 38, 38, 0, 'abu anglo dingin, desis sisa')
    # pagi (41-43)
    suasana(burung, 41, 43, 2, 'burung pagi ramai', n=10, sore=False)
    suasana(angin, 41, 43, -6, 'angin pagi', kuat=0.25)
    suasana(dengung, 41, 43, -10, 'dengung tipis di balik pagi cerah', gelap=0.3)
    # subuh (50-61)
    suasana(angin, 50, 61, 0, 'angin subuh dingin', kuat=0.4)
    suasana(burung, 55, 61, -8, 'burung subuh jarang', n=4, sore=False)
    suasana(ruang, 50, 53, 6, 'nada ruang rumah subuh')
    suasana(dengung, 50, 56, -4, 'dengung pencarian', gelap=0.7, dingin=0.4)
    suasana(dengung, 57, 61, 0, 'dengung gaib di akhir', gelap=1.0, dingin=1.0)

    # ======== KEJADIAN (detik = awal shot + detik gambar di Ep.tsx) ========
    taruh(kaok(1.0, 2, 560, 0, 1), A(1) + 0.9, -9, 0.1, 'shot 1: gagak berkaok saat menoleh ke kamera')
    taruh(kaok(0.8, 1, 520, 0.7, 2), A(4) + 0.4, -12, -0.3, 'shot 4: kaok jauh')
    # shot 9: dua gagak datang dan mendarat (rumus waktu mendarat sama dengan Ep.tsx)
    T9 = max(1.6, (B(9) - A(9)) * 0.75)
    for k, (dl, pan) in enumerate(((0.0, -0.3), (0.08, 0.3))):
        tm = A(9) + T9 * (1 + dl) / 1.05
        taruh(kepak(1.4, 5.5, 0.7, 30 + k, lepas=0.5), tm - 1.2, -10, pan, f'shot 9: kepak sayap gagak {k + 1} lalu mendarat')
        taruh(kain(0.12, 0.6, 40 + k), tm, -12, pan)
    taruh(kaok(0.6, 1, 600, 0.3, 3), A(10) + 0.6, -14, 0.3, 'shot 10: kaok pendek bergantian')
    taruh(kaok(0.6, 1, 540, 0.3, 4), A(10) + 1.1, -15, -0.3)
    taruh(kain(0.4, 0.6, 50), A(13) + 0.2, -10, 0, 'shot 13: Emak meraih lengan Yanto, gesek baju')
    taruh(denting(0.4, 2400, 1), A(17) + 0.6, -14, 0.2, 'shot 17: gelas kopi diletakkan di bangku')
    taruh(kain(0.5, 0.6, 51), A(18) + 0.1, -10, 0, 'shot 18: ketapel ditarik dari saku')
    taruh(derit(B(20) - A(20) - 0.3, 220, 260, 900, 3500, 0.25, 0.2, 52), A(20) + 0.2, -16, 0, 'shot 20: karet ketapel meregang')
    taruh(ketapel(1.0, 53), A(21) - 0.05, -9, 0, 'shot 21: ketapel dilepas')
    taruh(batu_kena(1.0, 54), A(21) + 0.02, -8, -0.1, 'shot 21: batu kena, bulu berhamburan, kaok terputus')
    taruh(kepak(0.8, 9, 0.6, 55), A(21) + 0.1, -12, 0.3, 'shot 21: gagak satunya mengembangkan sayap')
    taruh(gedebuk(0.6, 70), A(22) + 0.05, -14, 0, 'shot 22: tubuh gagak jatuh ke tanah')
    taruh(kaok(0.9, 1, 430, 0, 6), A(24) + 0.5, -11, 0, 'shot 24: satu kaok rendah saat gagak menatap Yanto')
    taruh(jantung(3, 1.4, 0.7), A(25), -8, 0, 'shot 25: detak jantung Yanto')
    taruh(kipas(B(26) - A(26), 2.2, 0.5, 60), A(26), -12, -0.2, 'shot 26: kipas bambu dikibaskan ke bara')
    taruh(derit(0.6, 70, 110, 400, 2000, 0.5, 0.5, 61), A(30), -12, 0, 'shot 30: dipan berderit saat Apa bangun')
    taruh(denting(0.3, 1800, 2), A(33) + 0.5, -16, 0, 'shot 33: tusuk bambu beradu')
    taruh(pintu_derit(1.6, 0.6, 62), A(34) - 0.2, -14, -0.3, 'shot 34: pintu depan dibuka')
    taruh(jantung(3, 1.2, 0.6), A(35), -9, 0, 'shot 35: detak jantung Emak')
    taruh(kaok(0.8, 1, 480, 0.4, 7), A(36) + 0.3, -12, 0.2, 'shot 36: kaok di depan bulan')
    taruh(denging(2.5, 0.04), A(40), -10, 0, 'shot 40: denging tipis di depan jendela')
    taruh(ayam(0.6, 0.6, 1), A(41) + 0.3, -10, -0.4, 'shot 41: ayam jantan pagi')
    n42 = 4
    for j in range(n42):
        taruh(denting(0.5, 2600 + 150 * j, 10 + j), A(42) + 0.45 * (j + 1), -12, 0.1, 'shot 42: piring ditumpuk' if j == 0 else None)
    taruh(kain(0.4, 0.5, 63), A(43) + 0.6, -12, 0, 'shot 43: daging diambil dari daun pisang')
    taruh(kaok(0.6, 1, 520, 0.8, 8), A(45) + 0.5, -14, 0.5, 'shot 45: kaok jauh dari luar jendela')
    taruh(derit(0.5, 100, 140, 600, 2500, 0.4, 0.4, 64), A(46) + 0.2, -14, 0, 'shot 46: kayu kursi berderit dicengkeram')
    taruh(kaok(0.7, 1, 500, 0.3, 9), A(48) + 0.4, -12, 0.2, 'shot 48: gagak berkaok ke arah jendela')
    taruh(kaok(0.5, 1, 330, 0.5, 10), A(49) + 1.2, -16, -0.2, 'shot 49: kaok rendah membalas dari jendela')
    taruh(kain(1.2, 0.5, 65), A(50), -12, 0.3, 'shot 50: gorden berkibar')
    taruh(ayam(0.5, 0.8, 2), A(50) + 0.4, -14, 0.5, 'shot 50: ayam jantan subuh jauh')
    for no in (52, 53, 54):
        taruh(sapu(0.7, no), A(no) - 0.05, -12, 0, f'shot {no}: potongan cepat, desir')
    taruh(jantung(5, 1.8, 0.8), A(52), -8, 0, 'shot 52-54: detak jantung Yanto mencari')
    taruh(ayam(0.4, 0.9, 3), A(56) + 0.2, -16, -0.5, 'shot 56: ayam jantan sangat jauh')
    taruh(kejut(0.9, 3), A(58) - 0.02, -10, 0, 'shot 58: hentakan kejut (diperkuat di bawah)')
    taruh(kaok(0.7, 1, 500, 0.2, 11), A(58) + 0.6, -12, 0.2, 'shot 58: gagak berkaok di samping Apa')
    # shot 60: kepala Apa dan gagak menoleh bersamaan tiap 1,3 detik (fungsi patah di Ep.tsx, t = detik video)
    k = math.ceil(A(60) / 1.3)
    while k * 1.3 < B(60):
        taruh(kain(0.1, 0.5, 70 + k), k * 1.3, -14, 0, 'shot 60: bulu tengkuk bergesek saat kedua kepala menoleh' if k == math.ceil(A(60) / 1.3) else None); k += 1
    taruh(kaok(0.5, 1, 520, 0.9, 12), B(61) - 1.8, -14, 0, 'shot 61: satu kaok jauh di akhir')
    # kejut dari garis waktu (21, 30, 58)
    for s in g['shot']:
        if s['kejut'] is not None and s['no'] != 58:
            taruh(kejut(1.0, s['no']), s['kejut'] - 0.02, -10, 0, f"shot {s['no']}: HENTAKAN KEJUT")

    # ======== DINAMIKA ========
    gain = np.ones(N)
    def ramp(t0, t1, v, m=0.12):
        i0, i1 = n_(t0), min(N, n_(t1)); k2 = min(n_(m), max(1, (i1 - i0) // 2))
        seg = np.full(i1 - i0, v, dtype=float); seg[:k2] = np.linspace(1, v, k2); seg[-k2:] = np.linspace(v, 1, k2)
        gain[i0:i1] = np.minimum(gain[i0:i1], seg)
    for s in g['shot']:
        if s['hening']:
            ramp(s['hening'][0], s['hening'][1], 0.12, 0.35); daftar.append((s['hening'][0], 'hening', f"shot {s['no']}: suara latar nyaris hilang sebelum kejadian"))
    gain = np.convolve(gain, np.ones(n_(0.08)) / n_(0.08), 'same')
    vo_on = np.zeros(N)
    for kk in g['kalimat']:
        a, b = kk['speech'] if kk.get('speech') else (kk['start'], kk['end'])
        vo_on[n_(a):min(N, n_(b))] = 1
    w = n_(0.25); vo_on = np.convolve(vo_on, np.ones(w) / w, 'same')
    bus *= (gain * (1 - 0.45 * vo_on))[:, None]
    f = n_(2.0); bus[-f:] *= np.linspace(1, 0, f)[:, None]
    bus = bus / (np.abs(bus).max() + 1e-9) * 0.7 * 10 ** (LATAR_DB / 20)

    vo = sambung_vo(baca_audio(vo_p), g['jeda'])
    vo = np.pad(vo, (0, max(0, N - len(vo))))[:N]
    tulis_wav(os.path.join(keluar, 'vo_berjeda.wav'), vo)
    tulis_wav(os.path.join(keluar, 'latar_sategagak.wav'), bus)
    daftar.sort()
    md = ['# Daftar suara latar: Sate Gagak', '', 'Waktu = detik di video (sudah termasuk jeda tahan/diam). Semua bunyi dibuat dengan kode di `sategagak.py`. Tanpa derak api, langkah kaki, atau bunyi duduk/berdiri.', '',
          '| Detik | Lapisan | Bunyi |', '|---|---|---|'] + [f'| {t:.2f} | {lap} | {ket} |' for t, lap, ket in daftar]
    open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sategagak-daftar.md'), 'w').write('\n'.join(md) + '\n')
    print(f'durasi {D:.2f} s, {len(daftar)} entri daftar')


if __name__ == '__main__':
    main(*sys.argv[1:4])
