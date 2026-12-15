"""Suara latar "Kedung 2: Telepon dari Jaka" (semua bunyi dibuat dengan kode, tanpa sampel dari luar).
Bahan dasar disalin dari kedung.py (berkas baru, kedung.py tidak diubah), ditambah getar HP, nada sambungan putus,
golakan air, klik senter dan cipratan tangan.

Langkah:
  1. garis waktu:  (dari folder remotion)  npx tsx ../scripts/irama/garis_waktu.ts src/studio/telepon/Ep.tsx TELEPON ../out/telepon/gw.json
  2. suara latar + VO berjeda:
     python3 scripts/suara_latar/telepon.py <vo_asli.mp3/wav> out/telepon/gw.json out/telepon
     -> out/telepon/vo_berjeda.wav, out/telepon/latar_telepon.wav, scripts/suara_latar/telepon-daftar.md
  3. campur:  python3 scripts/suara_latar/campur.py out/telepon/vo_berjeda.wav out/telepon/latar_telepon.wav remotion/public/vo/telepon-campur.mp3

Waktu tiap bunyi = awal shot di garis waktu (sudah termasuk jeda tahan) + detik kejadian di adegan Ep.tsx.
Tanpa bunyi langkah kaki dan tanpa bunyi duduk/berdiri.
"""
import json, math, os, subprocess, sys, wave
import numpy as np

SR = 48000
LATAR_DB = -17.0  # suara latar sekitar 17-20 dB di bawah narasi
SUASANA_DB = 9.0  # suasana dinaikkan supaya terdengar di bawah VO; kejadian tetap menonjol
RNG = np.random.default_rng(7)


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


# ---------------- bunyi baru video ini ----------------
def getar_hp(d, seed=0):
    """HP bergetar di atas tikar: dengung motor 170 Hz berpola 0,8 s nyala / 0,5 s jeda, dengan derak tikar"""
    t = tt(d); motor = np.sin(2 * np.pi * 170 * t) + 0.5 * np.sin(2 * np.pi * 340 * t + 0.3)
    pola = ((t % 1.3) < 0.8).astype(float); pola = np.convolve(pola, np.ones(n_(0.02)) / n_(0.02), 'same')
    derak = saring(warna(len(t), 0.5), 800, 4000) * (0.5 + 0.5 * np.sin(2 * np.pi * 170 * t)) * 0.3
    return saring(motor + derak, 120, 3000) * pola * 0.5


def nada_putus(n=3):
    """nada sambungan putus: tut tut tut 425 Hz terdengar dari speaker HP (tipis, band telepon)"""
    satu = np.sin(2 * np.pi * 425 * tt(0.25)) * lonceng(n_(0.25), 0.1)
    x = deret([satu] * n, 0.45, 0.45 * n + 0.3); return saring(x, 400, 3400) * 0.5


def klik(kuat=0.6, seed=0):
    x = saring(warna(n_(0.03), 0.0), 2000, 8000) * env_ar(n_(0.03), 0.001, 0.01); return norm(x, kuat)


def golak(d, kuat=1.0, seed=0):
    """air bergolak: gemuruh rendah + banyak plung acak + gelembung pecah"""
    x = saring(warna(n_(d), 2.0), 40, 400) * 0.8
    rng = np.random.default_rng(seed)
    for _ in range(int(d * 14)):
        y = plung(0.3 + 0.5 * rng.random(), 160 + 300 * rng.random(), 600 + 600 * rng.random(), int(rng.integers(0, 99)))
        i = int(rng.random() * max(1, len(x) - len(y))); x[i:i + len(y)] += y
    return norm(x * lonceng(len(x), 0.15), kuat)


def tawa_jauh(d=2.4, seed=0):
    """tawa pendek terengah 'heh-heh' bergema dari belakang (siluet suara laki-laki, rendah, teredam)"""
    rng = np.random.default_rng(seed); x = np.zeros(n_(d)); i = 0
    while i < len(x) - n_(0.2):
        L = n_(0.12 + 0.05 * rng.random()); f0 = 130 + 25 * rng.random(); tt_ = np.arange(L) / SR
        v = sum(np.sin(2 * np.pi * f0 * k * tt_) / k for k in range(1, 8)) * env_ar(L, 0.01, 0.08)
        v += saring(warna(L, 0.0), 600, 2500) * 0.6 * env_ar(L, 0.005, 0.06)
        x[i:i + L] += saring(v, 200, 2200); i += L + n_(0.05 + 0.08 * rng.random())
    return gema(norm(x * lonceng(len(x), 0.3), 0.7), 1.6, 0.45, 2200)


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
        kiri = fn(d, seed=11, **kw) if 'seed' in fn.__code__.co_varnames else fn(d, **kw)
        kanan = fn(d, seed=23, **kw) if 'seed' in fn.__code__.co_varnames else kiri
        n = len(kiri); e = np.ones(n); m1, m2 = n_(masuk), n_(keluar_)
        e[:m1] = np.linspace(0, 1, m1); e[-m2:] = np.minimum(e[-m2:], np.linspace(1, 0, m2))
        i = n_(t0); j = min(N, i + n); s = 10 ** ((db + SUASANA_DB) / 20)
        bus[i:j, 0] += (kiri * e)[: j - i] * s; bus[i:j, 1] += (kanan[:n] * e)[: j - i] * s
        daftar.append((round(t0, 2), 'suasana', f'{ket} (sampai {t1:.1f} s)'))

    teredam = lambda fn, hi: (lambda d, seed=0, **kw: saring(fn(d, seed=seed, **kw), None, hi))
    # ======== SUASANA PER TEMPAT ========
    suasana(jangkrik, 1, 1, 4, 'desa malam: jangkrik di sawah', n=7)
    suasana(kodok, 1, 1, 2, 'kodok di petak sawah')
    suasana(api_obor, 1, 1, -4, 'obor warga berderak')
    suasana(angin, 1, 1, -6, 'angin malam pelan', kuat=0.3)
    suasana(dengung, 2, 2, -4, 'kenangan: dengung gaib tiga perempuan', gelap=0.8, dingin=0.8)
    suasana(angin, 2, 2, -2, 'kenangan: angin lewat pintu terbuka', kuat=0.3)
    suasana(jangkrik, 3, 3, 4, 'luar rumah Udin: jangkrik', n=7)
    suasana(kodok, 3, 3, 0, 'kodok di kebun')
    suasana(ruang, 4, 16, 9, 'kamar Udin: nada ruang rumah bambu')
    suasana(desis_lampu, 4, 16, 9, 'desis dan derak kecil api cempor')
    suasana(teredam(jangkrik, 3400), 4, 16, 7, 'jangkrik di luar, teredam gedek')
    suasana(lambda d, seed=0: saring(sungai(d, 0.7, 4, seed), None, 2500), 10, 10, -2, 'sisipan: kedung malam, air pelan')
    suasana(dengung, 10, 10, -4, 'dengung dingin di kedung', gelap=0.7, dingin=0.6)
    suasana(dengung, 13, 16, 0, 'dengung gaib saat suara perempuan terdengar', gelap=1.0, dingin=0.9)
    suasana(angin, 17, 17, 2, 'kenangan makam: angin lembut', kuat=0.3)
    suasana(dengung, 17, 17, -8, 'kenangan makam: nada rendah', gelap=0.3)
    suasana(jangkrik, 18, 19, 5, 'luar rumah dan jalan: jangkrik', n=8)
    suasana(kodok, 18, 19, 0, 'kodok')
    suasana(angin, 19, 20, -2, 'angin pelan di rumpun bambu', kuat=0.35)
    suasana(lambda d, seed=0: saring(sungai(d, 0.8, 4, seed), None, 3000), 20, 71, -6, 'kedung malam: air tenang bergemericik di batu')
    suasana(jangkrik, 20, 44, -2, 'jangkrik malam di tepi kedung', n=6)
    suasana(angin, 20, 71, -8, 'angin malam pelan', kuat=0.3)
    suasana(dengung, 20, 34, -6, 'dengung rendah', gelap=0.6)
    suasana(dengung, 35, 49, -1, 'dengung dingin saat perempuan terlihat', gelap=0.9, dingin=1.0)
    suasana(angin, 50, 53, 0, 'angin naik saat air bergolak', kuat=0.7)
    suasana(dengung, 50, 71, 1, 'dengung gaib makin berat', gelap=1.0, dingin=0.8)

    # ======== KEJADIAN ========
    taruh(getar_hp(A(7) - A(4) + 0.3), A(4), -4, 0.15, 'shot 4-6: HP bergetar di tikar')
    taruh(klik(0.5), A(7) + 0.1, -10, 0.1, 'shot 7: HP diangkat, tombol jawab')
    taruh(kain(0.5, 0.5, 3), A(9) + 0.1, -10, 0, 'shot 9: kain sarung berkibar saat Udin bangkit')
    taruh(desis_lampu(1.5) * 6, A(13) + 0.6, -6, 0.2, 'shot 13: api cempor merunduk, tersendat')
    taruh(nada_putus(4), A(15), -6, 0.1, 'shot 15: nada sambungan putus')
    taruh(gedebuk(0.5, 160), A(15) + 0.33, -14, 0, 'shot 15: HP jatuh ke tikar')
    taruh(jantung(4, 1.3, 0.8), A(16), -6, 0, 'shot 16: detak jantung Udin')
    taruh(klik(0.7, 2), A(18) + 0.5, -8, -0.2, 'shot 18: senter dinyalakan')
    taruh(deret([tetes(0.3, i) for i in range(8)], 0.4, 3.2), A(22), -8, 0, 'shot 22: rambut Jaka meneteskan air')
    taruh(riak(1.6, 0.6, 29), A(29) + 0.2, -8, 0.2, 'shot 29: tangan basah Jaka, percik air')
    taruh(deret([plung(0.3, 300 + 80 * i, 700, i) for i in range(6)], 0.35, 2.4), A(31), -10, 0, 'shot 31: gelembung naik di permukaan')
    taruh(desir(0.6, 400, 2500, 0.5, 34), A(34) + 0.1, -12, 0, 'shot 34: senter diayun ke tengah kedung')
    taruh(deret([tetes(0.35, i + 20) for i in range(8)], 0.38, 3.2), A(36), -6, 0, 'shot 36: rambut dan kebaya meneteskan air')
    taruh(riak(1.2, 0.5, 37), A(37) + 0.3, -10, 0.1, 'shot 37: batu licin, air terciprat kecil')
    taruh(jantung(5, 1.5, 0.8), A(38), -6, 0, 'shot 38-40: detak jantung Udin')
    taruh(denging(2.6, 0.05), A(40), -10, 0, 'shot 40: denging sunyi')
    taruh(kain(0.8, 0.6, 45), A(45), -8, 0, 'shot 45: rambut basah tersibak')
    taruh(golak(4.0, 1.0, 50), A(50), -6, 0, 'shot 50: air kedung bergolak')
    taruh(riak(3.0, 0.7, 51), A(51), -10, 0, 'shot 51: sisa golakan air')
    taruh(jantung(4, 1.7, 0.9), A(54), -5, 0, 'shot 54: detak jantung saat Udin menoleh')
    taruh(denging(3.0, 0.06), A(61), -10, 0, 'shot 61: denging saat bisikan')
    taruh(cebur(0.9), A(63) + 0.05, -8, -0.1, 'shot 63: cipratan, tangan mencengkeram dari air')
    taruh(gedebuk(0.6, 140), A(64) + 1.0, -12, 0.3, 'shot 64: senter jatuh membentur batu')
    taruh(golak(2.5, 0.6, 64), A(64), -12, 0, 'shot 64: air meronta di kaki Udin')
    taruh(denging(3.4, 0.06), A(66), -8, 0, 'shot 66: denging saat wajah berubah')
    taruh(tawa_jauh(B(68) - A(68), 68), A(68) + 0.3, -8, 0.3, 'shot 68: tawa Jaka di belakang, bergema')
    taruh(cebur(0.7), A(68) + 0.2, -12, -0.3, 'shot 68: Udin terseret ke air')
    taruh(deret([plung(0.3, 250, 600, i + 60) for i in range(5)], 0.5, 2.6), A(69), -10, 0, 'shot 69: gelembung di atas wajah')
    taruh(riak(3.5, 0.4, 71), A(71) + 0.5, -10, 0, 'shot 71: riak pelan di kedung yang sepi')
    for s in g['shot']:
        if s['kejut'] is not None: taruh(kejut(1.0, s['no']), s['kejut'], -8, 0, f"shot {s['no']}: HENTAKAN KEJUT")

    # ======== DINAMIKA ========
    gain = np.ones(N)
    def ramp(t0, t1, v, m=0.12):
        i0, i1 = n_(t0), min(N, n_(t1)); k = min(n_(m), max(1, (i1 - i0) // 2))
        seg = np.full(i1 - i0, v, dtype=float); seg[:k] = np.linspace(1, v, k); seg[-k:] = np.linspace(v, 1, k)
        gain[i0:i1] = np.minimum(gain[i0:i1], seg)
    for s in g['shot']:
        if s['hening']:
            ramp(s['hening'][0], s['hening'][1], 0.15, 0.35); daftar.append((s['hening'][0], 'hening', f"shot {s['no']}: suara latar turun sebelum kejadian"))
    gain = np.convolve(gain, np.ones(n_(0.08)) / n_(0.08), 'same')
    for no in (2, 17):
        i0, i1 = n_(A(no)), n_(B(no))
        for c in range(2): bus[i0:i1, c] = saring(bus[i0:i1, c], None, 1200) * 1.3
        daftar.append((round(A(no), 2), 'kenangan', f'shot {no}: suasana teredam seperti ingatan'))
    # kompresi naik: bagian suasana yang terlalu pelan diangkat supaya suara latar tidak pernah hening
    en = np.sqrt(np.convolve((bus ** 2).mean(1), np.ones(n_(0.6)) / n_(0.6), 'same')) + 1e-7
    acuan = np.percentile(en, 70); naik = np.clip((acuan / en) ** 0.75, 1, 12)
    bus *= np.convolve(naik, np.ones(n_(0.3)) / n_(0.3), 'same')[:, None]
    vo_on = np.zeros(N)
    for k in g['kalimat']:
        a, b = k['speech'] if k.get('speech') else (k['start'], k['end'])
        vo_on[n_(a):min(N, n_(b))] = 1
    w = n_(0.25); vo_on = np.convolve(vo_on, np.ones(w) / w, 'same')
    bus *= (gain * (1 - 0.45 * vo_on))[:, None]
    f = n_(2.0); bus[-f:] *= np.linspace(1, 0, f)[:, None]
    # level: median keras suara latar ditaruh 18 dB di bawah median VO (bukan menurut puncak), puncak dilunakkan
    vo0 = baca_audio(vo_p); w2 = n_(1.0)
    med = lambda y: np.median([np.sqrt(np.mean(y[i:i + w2] ** 2)) + 1e-9 for i in range(0, len(y) - w2, w2)])
    vo_med = med(vo0[np.abs(vo0) > 1e-4]) if np.any(np.abs(vo0) > 1e-4) else 0.05
    bus = bus * (vo_med * 10 ** (-20.5 / 20) / med(bus.mean(1)))
    bus = 0.5 * np.tanh(bus / 0.5)

    vo = sambung_vo(baca_audio(vo_p), g['jeda'])
    vo = np.pad(vo, (0, max(0, N - len(vo))))[:N]
    tulis_wav(os.path.join(keluar, 'vo_berjeda.wav'), vo)
    tulis_wav(os.path.join(keluar, 'latar_telepon.wav'), bus)
    daftar.sort()
    md = ['# Daftar suara latar: Kedung 2, Telepon dari Jaka', '', 'Waktu = detik di video (sudah termasuk jeda tahan). Semua bunyi dibuat dengan kode di `telepon.py`.', '',
          '| Detik | Lapisan | Bunyi |', '|---|---|---|'] + [f'| {t:.2f} | {lap} | {ket} |' for t, lap, ket in daftar]
    open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'telepon-daftar.md'), 'w').write('\n'.join(md) + '\n')
    print(f'durasi {D:.2f} s, {len(daftar)} entri daftar')


if __name__ == '__main__':
    main(*sys.argv[1:4])
