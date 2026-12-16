"""Suara latar "Kedung 3: Rahasia yang Dikubur di Dasar Kedung" (semua bunyi dibuat dengan kode, tanpa sampel dari luar).

Skrip baru untuk part 3 (bahan dasar disalin dari kedung.py, kedung.py tidak diubah). Hanya butuh numpy dan ffmpeg.
  1. garis waktu:  (dari folder remotion)  npx tsx ../scripts/irama/garis_waktu.ts src/studio/kedung3/Ep.tsx KEDUNG3 ../out/kedung3/gw.json
  2. suara latar + VO berjeda:
     python3 scripts/suara_latar/kedung3.py <vo_asli.mp3> out/kedung3/gw.json out/kedung3
     -> out/kedung3/vo_berjeda.wav, out/kedung3/latar_kedung3.wav, scripts/suara_latar/kedung3-daftar.md
  3. campur:  python3 scripts/suara_latar/campur.py out/kedung3/vo_berjeda.wav out/kedung3/latar_kedung3.wav remotion/public/vo/kedung3-campur.mp3

Waktu tiap bunyi = awal shot (garis waktu, sudah termasuk jeda tahan/hening) + detik kejadian dari SUARA_KEDUNG3 di kedung3/Ep.tsx.
Suasana per tempat: kedung malam (obor, lampu ayah, lampu jatuh menyala), kenangan (teredam), pagi berkabut, dan di bawah air.
Tanpa bunyi langkah kaki atau duduk/berdiri (permintaan Xb).
"""
import json, math, os, subprocess, sys, wave
import numpy as np

SR = 48000
LATAR_DB = -14.0
SUASANA_DB = 9.0
RNG = np.random.default_rng(31)


# ---------------- bahan dasar ----------------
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


# ---------------- suasana ----------------
def sungai(d, kuat=1.0, gelembung=6.0, seed=1):
    r = np.random.default_rng(seed); n = n_(d)
    y = saring(warna(n, 1), 180, 2200) * (0.55 + 0.45 * lfo(n, 0.11, 0.6)) * lfo(n, 0.37, 0.3)
    for _ in range(int(d * gelembung)):  # gemericik: gelembung kecil naik nada
        L = n_(r.uniform(0.02, 0.06)); t = np.arange(L) / SR; f0 = r.uniform(380, 1100)
        b = np.sin(2 * np.pi * np.cumsum(f0 * (1 + 2.5 * t / t[-1])) / SR) * np.exp(-t / (L / SR / 3)) * r.uniform(0.1, 0.35)
        i = r.integers(0, n - L); y[i:i + L] += b
    return y * 0.25 * kuat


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


def api_obor(d, seed=6):
    n = n_(d); r = np.random.default_rng(seed); y = saring(warna(n, 2), 60, 420) * 0.25 * lfo(n, 2.3, 0.4)
    for _ in range(int(d * 14)):
        L = n_(r.uniform(0.002, 0.008)); i = r.integers(0, n - L); y[i:i + L] += saring(r.standard_normal(L), 1500, 7000) * r.uniform(0.1, 0.5) * np.linspace(1, 0, L)
    return y * 0.25


def api_lembut(d, seed=6):
    """api berderak yang lembut: gemuruh api rendah + derak jarang yang naik-turun halus (bukan klik tajam).
    Pengganti api_obor di part 3, karena derak api_obor terdengar seperti "krek krek" kasar (keluhan Xb 16 Des)."""
    n = n_(d); r = np.random.default_rng(seed); y = saring(warna(n, 2), 60, 420) * 0.25 * lfo(n, 2.3, 0.4)
    for _ in range(int(d * 1.5)):
        L = n_(r.uniform(0.015, 0.035)); i = r.integers(0, n - L)
        y[i:i + L] += saring(r.standard_normal(L), 400, 2000) * r.uniform(0.02, 0.06) * np.hanning(L)
    return saring(y, None, 3000) * 0.25


def dengung(d, gelap=0.5, dingin=0.0, seed=7):
    n = n_(d); t = np.arange(n) / SR; r = np.random.default_rng(seed)
    y = sum(a * np.sin(2 * np.pi * f * t + r.uniform(0, 6)) for f, a in [(41, 1), (41.7, 0.8), (82.3, 0.35), (123.4, 0.15)])
    y = y * 0.5 + saring(warna(n, 2), 30, 160) * 0.5
    if dingin > 0:  # nada tinggi sumbang pelan untuk adegan gaib
        y += dingin * 0.12 * (np.sin(2 * np.pi * 698 * t) + 0.8 * np.sin(2 * np.pi * 739.9 * t)) * lfo(n, 0.17, 0.7)
    return y * (0.10 + 0.1 * gelap) * lonceng(n, 0.3) ** 0.3


def ruang(d, seed=8):
    n = n_(d); return saring(warna(n, 2), 40, 260) * 0.05 + saring(warna(n, 1), 200, 900) * 0.008


def desis_lampu(d, seed=9):
    n = n_(d); r = np.random.default_rng(seed)
    y = saring(warna(n, 0), 1800, 5500) * 0.006 * lfo(n, 7.3, 0.4) + saring(warna(n, 2), 70, 260) * 0.02 * lfo(n, 3.1, 0.5)
    for _ in range(int(d * 1.5)):
        L = n_(0.006); i = r.integers(0, n - L); y[i:i + L] += saring(r.standard_normal(L), 1200, 6000) * 0.03 * np.linspace(1, 0, L)
    return y


def kodok(d, n=4, seed=10):
    r = np.random.default_rng(seed); y = np.zeros(n_(d))
    for _ in range(int(d * n / 3)):
        t0 = r.uniform(0, d - 0.6); f = r.uniform(380, 700); k = r.integers(6, 11)
        for j in range(k):
            L = n_(0.022); i = n_(t0 + j * 0.04)
            if i + L < len(y): y[i:i + L] += saring(r.standard_normal(L), f * 0.7, f * 1.6) * np.hanning(L) * r.uniform(0.3, 1)
    return y * 0.06


# ---------------- kejadian ----------------
def langkah(kuat=0.6, rumput=True, seed=0):
    r = np.random.default_rng(seed); d = 0.16; n = n_(d)
    y = saring(r.standard_normal(n), 60, 700) * env_ar(n, 0.006, 0.05) * 0.9
    if rumput: y += saring(r.standard_normal(n), 2200, 7000) * env_ar(n, 0.01, 0.09) * 0.35
    return y * kuat


def kain(d=0.5, kuat=0.4, seed=0):
    r = np.random.default_rng(seed); n = n_(d); return saring(r.standard_normal(n), 1400, 6500) * lonceng(n, 0.35) * kuat * 0.25


def desir(d=0.45, lo=500, hi=3000, kuat=0.6, seed=0):
    """sapuan udara (kail dilempar, gerak cepat): beberapa pita bergeser naik"""
    n = n_(d); y = np.zeros(n); k = 6
    for j in range(k):
        a, b = j * n // k, (j + 1) * n // k; seg = saring(np.random.default_rng(seed + j).standard_normal(n), lo * (1 + j * 0.25), hi * (1 + j * 0.2))
        y[a:b] = seg[a:b]
    return saring(y, lo, hi * 2) * lonceng(n, 0.6) * kuat * 0.4


def ratchet(d=0.5, laju=22, kuat=0.3, seed=0):
    n = n_(d); y = np.zeros(n); r = np.random.default_rng(seed)
    for j in range(int(d * laju)):
        k = modal([2600, 4100], [0.004, 0.003], [1, 0.5], 0.012, trans=0.001, lo=2000, hi=9000)
        i = n_(j / laju + r.uniform(0, 0.004))
        if i + len(k) < n: y[i:i + len(k)] += k
    return y * kuat


def plung(kuat=0.6, f0=320, f1=950, seed=0):
    r = np.random.default_rng(seed); L = n_(0.09); t = np.arange(L) / SR
    b = np.sin(2 * np.pi * np.cumsum(f0 + (f1 - f0) * (t / t[-1]) ** 0.6) / SR) * np.exp(-t / 0.025)
    s = saring(r.standard_normal(n_(0.25)), 700, 5000) * env_ar(n_(0.25), 0.003, 0.08) * 0.35
    y = np.zeros(n_(0.3)); y[:L] += b; y[: len(s)] += s; return y * kuat


def deret(bunyi, jarak, d):
    """susun beberapa bunyi berurutan dengan jarak tetap, dipotong ke panjang d"""
    y = np.zeros(n_(d))
    for k, b in enumerate(bunyi):
        i = n_(k * jarak); e = min(len(y), i + len(b))
        if i < len(y): y[i:e] += b[: e - i]
    return y


def tetes(kuat=0.3, seed=0):
    r = np.random.default_rng(seed); L = n_(0.05); t = np.arange(L) / SR; f = r.uniform(900, 1500)
    return np.sin(2 * np.pi * np.cumsum(f * (1 + 1.4 * t / t[-1])) / SR) * np.exp(-t / 0.012) * kuat


def riak(d=1.2, kuat=0.3, seed=0):
    n = n_(d); return saring(np.random.default_rng(seed).standard_normal(n), 120, 900) * lonceng(n, 0.3) * kuat * 0.35


def derit(d, f0=90, f1=150, lo=500, hi=2200, kuat=0.5, kasar=0.35, seed=0):
    """derit kayu/joran: deretan denyut dengan laju naik turun lewat resonansi"""
    r = np.random.default_rng(seed); n = n_(d); y = np.zeros(n); t = 0.0
    while t < d:
        u = t / d; f = f0 + (f1 - f0) * u + 25 * math.sin(u * 7 + seed); i = n_(t)
        if i < n: y[i] += r.uniform(1 - kasar, 1)
        t += 1 / f * r.uniform(0.85, 1.15)
    y = saring(y, lo, hi) + 0.6 * saring(y, 600, 900) + 0.4 * saring(y, 1300, 1700)
    return norm(y, 1) * lonceng(n, 0.2) * kuat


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


def gebrak(kuat=1.0, seed=0):
    r = np.random.default_rng(seed); y = modal([92, 185, 410, 760], [0.12, 0.08, 0.05, 0.03], [1, 0.6, 0.35, 0.2], 0.8, trans=0.008, lo=150, hi=4000)
    getar = np.zeros(n_(0.8))  # gelas dan piring bergemeletuk
    for j in range(10):
        k = modal([3100 + 400 * r.random(), 5200], [0.01, 0.006], [1, 0.4], 0.03, trans=0.001, lo=2500, hi=9000)
        i = n_(0.02 + j * 0.035 + r.uniform(0, 0.01)); getar[i:i + len(k)] += k * (1 - j / 10) * 0.2
    return gema(y + getar, 0.6, 0.22, 3500) * kuat


def ketuk(kuat=1.0, seed=0):
    y = modal([180, 410, 860, 1500], [0.09, 0.05, 0.03, 0.015], [1, 0.7, 0.4, 0.2], 0.45, trans=0.005, lo=200, hi=5000)
    return gema(y, 0.7, 0.3, 3000) * kuat


def pecah(kuat=1.0, seed=0):
    r = np.random.default_rng(seed); n = n_(1.4); y = np.zeros(n)
    y[: n_(0.3)] += saring(r.standard_normal(n_(0.3)), 1800, 11000) * env_ar(n_(0.3), 0.002, 0.08)
    y += np.pad(modal([140, 320], [0.05, 0.03], [0.8, 0.4], 0.3, lo=100, hi=2000), (0, n - n_(0.3)))
    for _ in range(26):  # serpihan berdenting jatuh dan memantul
        f = r.uniform(2500, 8000); k = modal([f, f * 1.47], [r.uniform(0.02, 0.08), 0.02], [1, 0.4], 0.12, trans=0.0008, lo=2000, hi=12000)
        i = n_(r.exponential(0.12)) if r.random() < 0.7 else n_(r.uniform(0.2, 0.9))
        if i + len(k) < n: y[i:i + len(k)] += k * r.uniform(0.05, 0.3)
    return gema(y, 0.6, 0.25, 6000) * kuat


def denging(d=3.0, kuat=0.06):
    n = n_(d); t = np.arange(n) / SR; return np.sin(2 * np.pi * 3150 * t) * np.exp(-t / 1.2) * np.minimum(1, t / 0.05) * kuat


def gedebuk(kuat=1.0, f=85):
    y = modal([f, f * 2.3, f * 4.1], [0.1, 0.05, 0.02], [1, 0.4, 0.2], 0.6, trans=0.01, lo=80, hi=2500); return gema(y, 0.6, 0.25, 2500) * kuat


def cebur(kuat=1.0, seed=0):
    r = np.random.default_rng(seed); d = 1.6; n = n_(d); y = saring(r.standard_normal(n), 300, 4000) * env_ar(n, 0.01, 0.35) * 0.8
    for j in range(14):
        p = plung(r.uniform(0.2, 0.5), r.uniform(200, 400), r.uniform(600, 1200), seed + j); i = n_(r.uniform(0.05, 1.2))
        if i + len(p) < n: y[i:i + len(p)] += p
    return y * kuat


def pintu_derit(d=2.6, kuat=0.7, seed=0):
    y = derit(d, 34, 78, 450, 2600, 1.0, 0.5, seed) + 0.6 * derit(d, 52, 30, 900, 3200, 0.6, 0.5, seed + 1)
    return gema(norm(y, 1) * lonceng(n_(d), 0.25), 1.0, 0.3, 3000) * kuat


# ---------------- WAV tanpa soundfile ----------------
def baca_audio(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)


def tulis_wav(p, x):
    x = np.clip(x, -1, 1); x = (x * 32767).astype('<i2')
    ch = 1 if x.ndim == 1 else x.shape[1]
    with wave.open(p, 'wb') as w:
        w.setnchannels(ch); w.setsampwidth(2); w.setframerate(SR); w.writeframes(x.tobytes())


# ---------------- VO berjeda (setara sambung_vo.py) ----------------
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



# ---------------- bunyi baru part 3 ----------------
def gelembung(kuat=0.5, n=7, seed=0):
    """deretan gelembung naik dari dasar: plung kecil bernada naik, makin rapat"""
    r = np.random.default_rng(seed); y = np.zeros(n_(1.6))
    for j in range(n):
        p = plung(r.uniform(0.25, 0.6), r.uniform(260, 420), r.uniform(700, 1300), seed + j); i = n_(0.05 + 1.2 * (j / n) ** 1.3 + r.uniform(0, 0.04))
        if i + len(p) < len(y): y[i:i + len(p)] += p
    return y * kuat


def ciprat(kuat=0.6, seed=0):
    r = np.random.default_rng(seed); n = n_(0.9); y = saring(r.standard_normal(n), 500, 6000) * env_ar(n, 0.004, 0.16) * 0.6
    for j in range(5):
        p = plung(r.uniform(0.15, 0.4), r.uniform(300, 500), r.uniform(800, 1400), seed + j); i = n_(r.uniform(0.02, 0.5))
        if i + len(p) < n: y[i:i + len(p)] += p
    return (y + np.pad(riak(0.9, 0.5, seed), (0, max(0, n - n_(0.9))))[:n]) * kuat


def hentak(kuat=0.8, seed=0):
    """dentum rendah pendek (tarikan, cengkeraman) tanpa nada sumbang panjang"""
    r = np.random.default_rng(seed); n = n_(1.0); t = np.arange(n) / SR
    y = np.sin(2 * np.pi * np.cumsum(60 * np.exp(-t * 4) + 38) / SR) * np.exp(-t / 0.25)
    y[: n_(0.01)] += saring(r.standard_normal(n_(0.01)), 150, 3000) * 0.6
    return gema(norm(y, 1), 1.0, 0.25, 1800) * kuat


def mengembang(d=1.6, kuat=0.5, tinggi=False, seed=0):
    """nada rendah membengkak lalu hilang (pengganti tawa: Jaka tertawa, anak tertawa dari bawah air)"""
    n = n_(d); t = np.arange(n) / SR; r = np.random.default_rng(seed)
    f = [(196, 1), (207.6, 0.8), (392, 0.3)] if tinggi else [(55, 1), (58.3, 0.8), (110, 0.3)]
    y = sum(a * np.sin(2 * np.pi * ff * t + r.uniform(0, 6)) for ff, a in f) * lonceng(n, 0.4)
    y += saring(warna(n, 1), 300 if tinggi else 80, 2400 if tinggi else 600) * lonceng(n, 0.5) * 0.3
    return gema(norm(y, 1), 1.6, 0.35, 2200) * kuat


def api_padam(kuat=0.6, seed=0):
    """desis api obor padam ke air, lalu derak bara"""
    r = np.random.default_rng(seed); n = n_(1.6); t = np.arange(n) / SR
    y = saring(r.standard_normal(n), 2500, 9000) * np.exp(-t / 0.35) * np.minimum(1, t / 0.02) * 0.7
    y += saring(r.standard_normal(n), 300, 1500) * np.exp(-t / 0.2) * 0.3
    for _ in range(10):
        L = n_(0.005); i = r.integers(n_(0.3), n - L); y[i:i + L] += saring(r.standard_normal(L), 1500, 7000) * 0.25 * np.linspace(1, 0, L)
    return y * kuat


def api_menyala(kuat=0.7, seed=0):
    """minyak tumpah menyala: hembus rendah (whoosh) lalu derak api"""
    r = np.random.default_rng(seed); n = n_(1.8); t = np.arange(n) / SR
    y = saring(warna(n, 2), 80, 900) * lonceng(n, 0.15) * 0.9 + saring(r.standard_normal(n), 900, 4000) * lonceng(n, 0.2) * 0.25
    y = y[:n] + api_lembut(1.8, seed) * np.minimum(1, t / 0.4) * 2.5
    return y * kuat


def bisik(d=1.8, kuat=0.5, seed=0):
    """bisikan tak jelas: semburan desis berbentuk suku kata, gema dingin"""
    r = np.random.default_rng(seed); n = n_(d); y = np.zeros(n); t = 0.05
    while t < d - 0.2:
        L = n_(r.uniform(0.08, 0.2)); i = n_(t); f = r.uniform(1800, 3600)
        s = saring(r.standard_normal(L), f * 0.6, f * 1.6) * lonceng(L, r.uniform(0.2, 0.5)) * r.uniform(0.4, 1)
        s += saring(r.standard_normal(L), 4500, 9000) * lonceng(L, 0.3) * 0.3 * (r.random() < 0.4)
        if i + L < n: y[i:i + L] += s
        t += r.uniform(0.12, 0.3)
    return gema(norm(y, 1), 1.4, 0.45, 5000) * kuat


def air_naik(d=2.0, kuat=0.6, seed=0):
    """sesuatu naik menembus permukaan: arus rendah membengkak, air tersibak, tetes jatuh"""
    r = np.random.default_rng(seed); n = n_(d); t = np.arange(n) / SR
    y = saring(warna(n, 2), 60, 500) * lonceng(n, 0.6) * 0.8 + riak(d, 0.9, seed)[:n]
    for j in range(6):
        p = tetes(0.25, seed + j); i = n_(d * 0.55 + r.uniform(0, d * 0.4))
        if i + len(p) < n: y[i:i + len(p)] += p
    return y * kuat


def hujan(d, kuat=0.6, seed=0):
    n = n_(d); r = np.random.default_rng(seed)
    y = saring(warna(n, 0.5), 800, 9000) * 0.25 + saring(warna(n, 1), 150, 900) * 0.15
    for _ in range(int(d * 60)):
        L = n_(0.004); i = r.integers(0, n - L); y[i:i + L] += saring(r.standard_normal(L), 2000, 9000) * r.uniform(0.05, 0.25) * np.linspace(1, 0, L)
    return y * lonceng(n, 0.1) ** 0.3 * kuat


def golak(d=3.0, kuat=0.8, seed=0):
    """kedung bergolak: gelembung besar rapat, gemuruh rendah"""
    r = np.random.default_rng(seed); n = n_(d); y = saring(warna(n, 2), 30, 260) * 0.8 * lonceng(n, 0.2) ** 0.5
    for j in range(int(d * 22)):
        p = plung(r.uniform(0.2, 0.7), r.uniform(120, 300), r.uniform(300, 800), seed + j); i = r.integers(0, max(1, n - len(p)))
        y[i:i + len(p)] += p
    return y * kuat


def jatuh_lumpur(kuat=0.8, seed=0):
    r = np.random.default_rng(seed); g = gedebuk(1.0, 70); n = len(g) + n_(0.5)
    y = np.zeros(n); y[: len(g)] += g
    s = saring(r.standard_normal(n_(0.5)), 150, 1200) * env_ar(n_(0.5), 0.02, 0.2) * 0.5; y[n_(0.03):n_(0.03) + len(s)] += s
    return y * kuat


def lumpur_hisap(kuat=0.5, seed=0):
    """lumpur basah menghisap: gelembung rendah pecah, decak"""
    r = np.random.default_rng(seed); n = n_(1.2); y = saring(r.standard_normal(n), 90, 700) * lonceng(n, 0.3) * 0.5
    for j in range(4):
        p = plung(r.uniform(0.3, 0.6), r.uniform(90, 160), r.uniform(220, 380), seed + j); i = n_(r.uniform(0.05, 0.8))
        if i + len(p) < n: y[i:i + len(p)] += p
    return y * kuat


def lepas_logam(kuat=0.5, seed=0):
    """gagang kawat lampu lepas dari genggaman: denting logam kecil"""
    return modal([1850, 2790, 4120], [0.08, 0.05, 0.03], [1, 0.6, 0.3], 0.4, trans=0.002, lo=1200, hi=8000) * kuat


def nada_pagi(d=3.0, kuat=0.4):
    """pagi berkabut: akord lembut terbuka yang pelan muncul"""
    n = n_(d); t = np.arange(n) / SR
    y = sum(a * np.sin(2 * np.pi * f * t) for f, a in [(220, 1), (329.6, 0.6), (440, 0.35), (554, 0.2)]) * lonceng(n, 0.4)
    return gema(y, 2.0, 0.4, 3000) * 0.3 * kuat


def bawah_air(d, kuat=1.0, seed=0):
    """suasana di bawah air: gemuruh teredam, gelembung jarang"""
    n = n_(d); r = np.random.default_rng(seed); y = saring(warna(n, 2), 25, 300) * 0.5 * lfo(n, 0.13, 0.4)
    for _ in range(int(d * 2)):
        p = plung(r.uniform(0.1, 0.3), 200, 500, int(r.integers(0, 999))); i = r.integers(0, max(1, n - len(p))); y[i:i + len(p)] += saring(p, None, 900)
    return y * 0.3 * kuat


# ---------------- penyusun ----------------
def main(vo_p, gw_p, keluar):
    os.makedirs(keluar, exist_ok=True)
    g = json.load(open(gw_p)); D = g['durasi'] + 0.3; N = n_(D)
    sh = {s['no']: s for s in g['shot']}; A = lambda no: sh[no]['a']; B = lambda no: sh[no]['b']
    su = g['angka']['SUARA_KEDUNG3']
    bus = np.zeros((N, 2)); daftar = []

    def taruh(x, t0, db=0.0, pan=0.0, ket=None, lap='efek'):
        x = np.asarray(x) * 10 ** (db / 20); i = n_(t0) if t0 > 0 else 0
        if i >= N: return
        e = min(N, i + len(x)); L = math.cos((pan + 1) * math.pi / 4); R = math.sin((pan + 1) * math.pi / 4)
        bus[i:e, 0] += x[: e - i] * L * 1.414; bus[i:e, 1] += x[: e - i] * R * 1.414
        if ket: daftar.append((round(t0, 2), lap, ket))

    def suasana(fn, no_a, no_b, db, ket, masuk=0.4, keluar_=0.6, **kw):
        t0, t1 = max(0, A(no_a) - masuk * 0.5), B(no_b) + keluar_ * 0.5; d = t1 - t0
        ada = 'seed' in fn.__code__.co_varnames
        kiri = fn(d, seed=11, **kw) if ada else fn(d, **kw); kanan = fn(d, seed=23, **kw) if ada else kiri
        n = len(kiri); e = np.ones(n); m1, m2 = n_(masuk), n_(keluar_)
        e[:m1] = np.linspace(0, 1, m1); e[-m2:] = np.minimum(e[-m2:], np.linspace(1, 0, m2))
        i = n_(t0); j = min(N, i + n); s = 10 ** ((db + SUASANA_DB) / 20)
        bus[i:j, 0] += (kiri * e)[: j - i] * s; bus[i:j, 1] += (kanan[:n] * e)[: j - i] * s
        daftar.append((round(t0, 2), 'suasana', f'{ket} (sampai {t1:.1f} s)'))

    KENANGAN = [38, 42, 49, 52, 67, 73, 76, 77, 78]
    # ======== SUASANA PER TEMPAT ========
    # kedung malam dengan obor (1-21)
    suasana(sungai, 1, 21, -5, 'air kedung malam, gemericik di batu', gelembung=4.0)
    suasana(jangkrik, 1, 37, -6, 'jangkrik malam', n=6)
    suasana(kodok, 1, 37, -2, 'kodok di tepi kedung')
    suasana(api_lembut, 1, 19, -12, 'api obor tancap, derak lembut')
    suasana(dengung, 1, 21, -4, 'dengung rendah mencekam', gelap=0.6)
    suasana(angin, 3, 21, -8, 'angin pelan di rumpun bambu', kuat=0.3)
    suasana(dengung, 14, 21, -2, 'dengung dingin saat air menjadi tenang', gelap=0.8, dingin=0.6)
    # lampu minyak ayah (22-37)
    suasana(sungai, 22, 37, -7, 'air kedung tenang')
    suasana(desis_lampu, 24, 37, 2, 'desis lampu minyak ayah')
    suasana(dengung, 22, 37, -4, 'dengung saat ayah datang dan rahasia terbuka', gelap=0.7)
    # lampu jatuh menyala di batu, arwah muncul (39-88, di luar kenangan)
    suasana(api_lembut, 46, 88, -12, 'api minyak lampu yang jatuh, derak lembut')
    suasana(sungai, 39, 88, -9, 'air kedung')
    suasana(jangkrik, 39, 53, -10, 'jangkrik makin jarang', n=3)
    suasana(dengung, 39, 53, -3, 'dengung tegang', gelap=0.8)
    suasana(dengung, 54, 88, 0, 'dengung gaib, arwah ibu muncul', gelap=1.0, dingin=0.9)
    suasana(golak, 79, 82, -4, 'kedung bergolak')
    # di bawah air
    suasana(bawah_air, 55, 55, 6, 'di bawah air: gemuruh teredam')
    suasana(bawah_air, 99, 99, 6, 'dasar kedung: gemuruh teredam')
    suasana(bawah_air, 102, 102, 6, 'dasar kedung: gemuruh teredam')
    # pagi berkabut (89-105)
    suasana(burung, 89, 105, 2, 'burung pagi', n=16, sore=False)
    suasana(sungai, 89, 105, -8, 'air kedung pagi, pelan')
    suasana(angin, 89, 105, -6, 'angin pagi pelan', kuat=0.25)
    suasana(dengung, 99, 105, -4, 'dengung kembali saat rahasia terakhir', gelap=0.7, dingin=0.5)
    # kenangan
    suasana(lambda d, seed=0: burung(d, 6, True, seed), 38, 38, 0, 'kenangan: burung siang di kedung')
    suasana(sungai, 38, 42, -6, 'kenangan: air kedung siang')
    suasana(ruang, 49, 49, 8, 'kenangan: rumah malam, nada ruang')
    suasana(desis_lampu, 49, 49, 4, 'kenangan: desis lampu ibu menulis')
    suasana(tonggeret, 52, 52, -6, 'kenangan: tonggeret sore')
    suasana(tonggeret, 77, 77, -4, 'kenangan: kemarau, tonggeret')
    suasana(burung, 73, 73, -2, 'kenangan: burung sore', n=5)
    suasana(angin, 78, 78, -2, 'kenangan: angin senja', kuat=0.35)

    # ======== KEJADIAN ========
    lempar = {'gelembung': lambda s: gelembung(0.5, 7, s), 'ciprat': lambda s: ciprat(0.6, s), 'hentak': lambda s: hentak(0.8, s),
              'tawa': lambda s: mengembang(1.8, 0.6, False, s), 'apiPadam': lambda s: api_padam(0.7, s), 'kejut': lambda s: kejut(1.0, s),
              'derit': lambda s: derit(0.5, 70, 120, 600, 2600, 0.4, 0.4, s), 'ceburBesar': lambda s: cebur(1.0, s), 'lepas': lambda s: lepas_logam(0.5, s),
              'kacaPecah': lambda s: pecah(0.9, s), 'apiMenyala': lambda s: api_menyala(0.7, s), 'bisik': lambda s: bisik(1.8, 0.6, s),
              'airNaik': lambda s: air_naik(2.0, 0.7, s), 'hujan': lambda s: hujan(B(76) - A(76) + 0.4, 0.7, s), 'golak': lambda s: golak(1.5, 0.9, s),
              'jatuhLumpur': lambda s: jatuh_lumpur(0.8, s), 'pagi': lambda s: nada_pagi(3.0, 0.6), 'riak': lambda s: riak(1.8, 0.6, s),
              'tawaAnak': lambda s: mengembang(2.2, 0.5, True, s), 'lumpur': lambda s: lumpur_hisap(0.6, s)}
    kekuatan = {'kejut': -7, 'kacaPecah': -8, 'ceburBesar': -9, 'hentak': -8, 'apiMenyala': -8, 'golak': -6, 'jatuhLumpur': -8, 'hujan': -4, 'bisik': -4}
    keterangan = {'gelembung': 'gelembung naik dari dasar', 'ciprat': 'cipratan air', 'hentak': 'dentum rendah (tarikan / cengkeraman)', 'tawa': 'Jaka tertawa: nada rendah membengkak',
                  'apiPadam': 'api obor padam: desis', 'kejut': 'HENTAKAN KEJUT', 'derit': 'gagang lampu berderit', 'ceburBesar': 'tubuh tercebur ke air',
                  'lepas': 'gagang lampu lepas dari tangan', 'kacaPecah': 'kaca semprong pecah', 'apiMenyala': 'minyak tumpah menyala', 'bisik': 'bisikan perempuan dari air',
                  'airNaik': 'sesuatu naik dari air', 'hujan': 'kenangan: hujan deras', 'golak': 'air bergolak', 'jatuhLumpur': 'ayah jatuh di lumpur', 'pagi': 'pagi: nada lembut',
                  'riak': 'riak muncul sendiri', 'tawaAnak': 'tawa anak dari bawah air: nada tinggi samar', 'lumpur': 'lumpur basah menghisap'}
    for j, k in enumerate(su['kejadian']):
        taruh(lempar[k['jenis']](j + 5), A(k['shot']) + k['t'], kekuatan.get(k['jenis'], -9), 0.0, f"shot {k['shot']}: {keterangan[k['jenis']]}")
    # tambahan mengikuti gambar
    taruh(deret([tetes(0.3, i) for i in range(6)], 0.4, 2.6), A(59), -8, 0, 'shot 59: air menetes dari rambut arwah')
    taruh(deret([tetes(0.3, i + 30) for i in range(6)], 0.35, 2.2), A(66), -8, 0, 'shot 66: air menetes dari dagu arwah')
    taruh(jantung(4, 1.3, 0.8), A(15), -6, 0, 'shot 15: detak jantung Udin')
    taruh(jantung(4, 1.5, 0.8), A(103), -5, 0, 'shot 103: detak jantung Udin')
    taruh(denging(3.0, 0.05), A(47), -8, 0, 'shot 47: denging sesudah kaca pecah')

    # ======== DINAMIKA ========
    gain = np.ones(N)
    def ramp(t0, t1, v, m=0.12):
        i0, i1 = n_(t0), min(N, n_(t1)); k = min(n_(m), max(1, (i1 - i0) // 2))
        seg = np.full(i1 - i0, v, dtype=float); seg[:k] = np.linspace(1, v, k); seg[-k:] = np.linspace(v, 1, k)
        gain[i0:i1] = np.minimum(gain[i0:i1], seg)
    for s in g['shot']:
        if s['hening']:
            ramp(s['hening'][0], s['hening'][1], 0.25, 0.35); daftar.append((s['hening'][0], 'hening', f"shot {s['no']}: suara latar memelan (tidak hilang) sebelum kejadian"))
    gain = np.convolve(gain, np.ones(n_(0.08)) / n_(0.08), 'same')
    for no in KENANGAN + [55, 99, 102]:
        i0, i1 = n_(A(no)), n_(B(no))
        for c in range(2): bus[i0:i1, c] = saring(bus[i0:i1, c], None, 1100 if no in KENANGAN else 700) * 1.3
        daftar.append((round(A(no), 2), 'teredam', f'shot {no}: ' + ('suasana teredam seperti ingatan' if no in KENANGAN else 'di bawah air')))
    vo_on = np.zeros(N)
    for k in g['kalimat']:
        a, b = k['speech'] if k.get('speech') else (k['start'], k['end'])
        vo_on[n_(a):min(N, n_(b))] = 1
    w = n_(0.25); vo_on = np.convolve(vo_on, np.ones(w) / w, 'same')
    bus *= (gain * (1 - 0.45 * vo_on))[:, None]
    f = n_(2.0); bus[-f:] *= np.linspace(1, 0, f)[:, None]
    bus = bus / (np.abs(bus).max() + 1e-9) * 0.7 * 10 ** (LATAR_DB / 20)
    vo = sambung_vo(baca_audio(vo_p), g['jeda']); vo = np.pad(vo, (0, max(0, N - len(vo))))[:N]
    tulis_wav(os.path.join(keluar, 'vo_berjeda.wav'), vo)
    tulis_wav(os.path.join(keluar, 'latar_kedung3.wav'), bus)
    daftar.sort()
    md = ['# Daftar suara latar: Kedung 3, rahasia yang dikubur di dasar kedung', '', 'Waktu = detik di video (sudah termasuk jeda tahan/hening). Semua bunyi dibuat dengan kode di `kedung3.py`. Tanpa langkah kaki.', '',
          '| Detik | Lapisan | Bunyi |', '|---|---|---|'] + [f'| {t:.2f} | {lap} | {ket} |' for t, lap, ket in daftar]
    open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kedung3-daftar.md'), 'w').write('\n'.join(md) + '\n')
    print(f'durasi {D:.2f} s, {len(daftar)} entri daftar')


if __name__ == '__main__':
    main(*sys.argv[1:4])
