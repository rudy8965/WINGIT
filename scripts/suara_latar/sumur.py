"""Suara latar "Sumur di Belakang Surau" (semua bunyi dibuat dengan kode, tanpa sampel dari luar).

Hanya butuh numpy dan ffmpeg. Bahan dasar disalin dari kedung.py ke file baru ini (tanpa bunyi api: derak api dilarang Xb, 16 Des).
Langkah:
  1. garis waktu:  (dari folder remotion)  npx tsx ../scripts/irama/garis_waktu.ts src/studio/sumur/Ep.tsx SUMUR ../out/sumur/gw.json
  2. suara latar + VO berjeda:
     python3 scripts/suara_latar/sumur.py <vo_asli.mp3> out/sumur/gw.json out/sumur
     -> out/sumur/vo_berjeda.wav, out/sumur/latar_sumur.wav, scripts/suara_latar/sumur-daftar.md
  3. campur:  python3 scripts/suara_latar/campur.py out/sumur/vo_berjeda.wav out/sumur/latar_sumur.wav remotion/public/vo/sumur-campur.mp3

Bunyi "kriet" tali timba jatuh tepat di kata "Kriet" (waktu kata dari garis waktu), "byur" tepat di kata "Byur".
Tanpa bunyi derak api, tanpa langkah kaki, tanpa bunyi duduk/berdiri.
"""
import json, math, os, subprocess, sys, wave
import numpy as np

SR = 48000
LATAR_DB = -14.0  # seluruh suara latar dipelankan (14 Des: Xb bilang terlalu keras, dua kali)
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



# ---------------- bunyi baru untuk video sumur ----------------
def kriet(d=0.62, f0=540, f1=820, kuat=0.8, seed=0):
    """decit tali ijuk di kerekan kayu: nada naik lalu turun, kasar dan bergetar, ditambah ketukan kayu kecil"""
    r = np.random.default_rng(seed); n = n_(d); t = np.arange(n) / SR; u = t / d
    f = f0 + (f1 - f0) * np.sin(np.pi * np.minimum(1, u * 1.15)) ** 1.5
    f = f * (1 + 0.025 * np.sin(2 * np.pi * 31 * t) + 0.01 * r.standard_normal(n).cumsum() / np.sqrt(np.arange(1, n + 1)))
    ph = 2 * np.pi * np.cumsum(f) / SR
    y = sum((0.7 ** k) * np.sin(ph * (k + 1)) for k in range(6))
    gesek_ = saring(warna(n, 0.3), 900, 4200) * 0.35
    am = 0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 14 * t))  # serat tali tersendat
    y = (y * 0.6 + gesek_) * am * lonceng(n, 0.35)
    y = saring(y, 350, 5200)
    ketok = modal([210, 470], [0.05, 0.03], [1, 0.4], 0.15, 0.002, 300, 2000)
    y[: len(ketok)] += ketok * 0.6
    return gema(norm(y, 1), 1.1, 0.35, 3200) * kuat


def byur(kuat=1.0, seed=0):
    """air satu timba tumpah dan menyembur: hempasan derau lebar, gedebuk rendah, lalu percik dan tetes"""
    r = np.random.default_rng(seed); d = 2.2; n = n_(d); t = np.arange(n) / SR
    hemp = saring(warna(n, 0.6), 180, 7000) * env_ar(n, 0.012, 0.55)
    gede = np.sin(2 * np.pi * (70 - 25 * np.minimum(1, t / 0.3)) * t) * np.exp(-t / 0.18)
    y = hemp * 0.9 + gede * 0.8
    for _ in range(26):
        i = n_(r.uniform(0.15, 1.6)); p = plung(r.uniform(0.05, 0.18), r.uniform(500, 900), r.uniform(1000, 2200), int(r.integers(1e6)))
        if i + len(p) < n: y[i:i + len(p)] += p
    return gema(norm(y, 1), 1.4, 0.28, 4000) * kuat


def klotak(kuat=0.8):
    """palang kayu masuk ke slot: dua ketukan kayu"""
    a = modal([180, 410, 860], [0.08, 0.05, 0.03], [1, 0.6, 0.3], 0.3, 0.003, 300, 3000)
    b = modal([240, 520], [0.06, 0.04], [0.7, 0.4], 0.25, 0.003, 300, 3000)
    y = np.zeros(n_(0.6)); y[: len(a)] += a; i = n_(0.13); y[i:i + len(b)] += b * 0.8
    return gema(norm(y, 1), 0.6, 0.2, 3000) * kuat


def geser_kayu(d=0.8, kuat=0.4, seed=0):
    """palang kayu digeser di klem: gesekan kering"""
    n = n_(d); y = saring(warna(n, 0.5), 400, 2600) * lonceng(n, 0.4) * (0.7 + 0.3 * lfo(n, 23, 0.6))
    return norm(y, 1) * kuat


def bisik(d, kuat=0.5, seed=0):
    """lapisan napas berbisik di dekat telinga: derau tinggi bergelombang suku kata"""
    r = np.random.default_rng(seed); n = n_(d); t = np.arange(n) / SR
    y = saring(warna(n, 0.2), 1800, 7500)
    suku = 0.5 + 0.5 * np.sin(2 * np.pi * (3.6 + 0.6 * np.sin(2 * np.pi * 0.3 * t)) * t + r.uniform(0, 6)) ** 2
    return norm(y * suku * lonceng(n, 0.2), 1) * kuat


def tetes_acak(d, rapat=1.4, seed=0):
    """tetes air sesudah hujan dari atap dan daun, acak"""
    r = np.random.default_rng(seed); n = n_(d); y = np.zeros(n)
    for _ in range(int(d * rapat)):
        i = n_(r.uniform(0, d)); p = tetes(r.uniform(0.15, 0.45), int(r.integers(1e6)))
        if i + len(p) < n: y[i:i + len(p)] += p * (0.4 if r.random() < 0.6 else 1)
    return y


def malam_basah(d, seed=0):
    """suasana malam sesudah hujan: jangkrik, katak, tetes"""
    return 0.55 * jangkrik(d, 6, seed) + 0.5 * kodok(d, 4, seed + 1) + 0.6 * tetes_acak(d, 1.3, seed + 2)


def rata_geser(x, w):
    """rata-rata bergeser selebar w sampel (pakai jumlah kumulatif, cepat untuk sinyal panjang)"""
    c = np.concatenate([[0.0], np.cumsum(np.pad(x, (w // 2, w - 1 - w // 2), mode='edge'))])
    return (c[w:] - c[:-w]) / w


# ---------------- penyusun ----------------
def main(vo_p, gw_p, keluar):
    os.makedirs(keluar, exist_ok=True)
    g = json.load(open(gw_p)); D = g['durasi'] + 0.3; N = n_(D)
    sh = {s['no']: s for s in g['shot']}; A = lambda no: sh[no]['a']; B = lambda no: sh[no]['b']; L = lambda no: B(no) - A(no)
    kal = g['kalimat']
    bus = np.zeros((N, 2)); daftar = []

    def taruh(x, t0, db=0.0, pan=0.0, ket=None, lap='efek'):
        x = np.asarray(x) * 10 ** (db / 20); i = n_(t0) if t0 > 0 else 0
        if i >= N: return
        e = min(N, i + len(x)); Lg = math.cos((pan + 1) * math.pi / 4); Rg = math.sin((pan + 1) * math.pi / 4)
        bus[i:e, 0] += x[: e - i] * Lg * 1.414; bus[i:e, 1] += x[: e - i] * Rg * 1.414
        if ket: daftar.append((round(t0, 2), lap, ket))

    def suasana(fn, no_a, no_b, db, ket, masuk=0.4, keluar_=0.6, **kw):
        t0, t1 = max(0, A(no_a) - masuk * 0.5), B(no_b) + keluar_ * 0.5; d = t1 - t0
        kiri = fn(d, seed=11, **kw); kanan = fn(d, seed=23, **kw)
        n = len(kiri); e = np.ones(n); m1, m2 = n_(masuk), n_(keluar_)
        if t0 > 0: e[:m1] = np.linspace(0, 1, m1)
        e[-m2:] = np.minimum(e[-m2:], np.linspace(1, 0, m2))
        i = n_(t0); j = min(N, i + n); s = 10 ** ((db + SUASANA_DB) / 20)
        bus[i:j, 0] += (kiri * e)[: j - i] * s; bus[i:j, 1] += (kanan[:n] * e)[: j - i] * s
        daftar.append((round(t0, 2), 'suasana', f'{ket} (sampai {t1:.1f} s)'))

    def kata(k, pecahan):
        """detik video pada pecahan teks kalimat k (dari waktu kata)"""
        wt = kal[k]['wt']; 
        for (a, ta), (b, tb) in zip(wt, wt[1:]):
            if a <= pecahan <= b: return ta + (tb - ta) * ((pecahan - a) / (b - a) if b > a else 0)
        return wt[-1][1]

    # ======== SUASANA PER TEMPAT ========
    suasana(malam_basah, 1, 3, -6, 'malam sesudah hujan: jangkrik, katak, tetes air', masuk=0.05)
    suasana(dengung, 1, 3, -2, 'dengung dingin pembuka', masuk=0.05, gelap=0.8, dingin=0.7)
    suasana(angin, 1, 6, -8, 'angin pelan')
    suasana(angin, 4, 4, 2, 'kenangan makam: angin siang lembut', kuat=0.25)
    suasana(burung, 4, 4, -6, 'kenangan makam: burung siang jauh', n=5, sore=False)
    suasana(malam_basah, 5, 8, -6, 'malam basah')
    suasana(dengung, 5, 6, 0, 'dengung naik sebelum kriet', gelap=0.9, dingin=0.6)
    suasana(lambda d, seed=0: kodok(d, 8, seed), 7, 8, -2, 'katak di sawah basah')
    suasana(ruang, 9, 10, 8, 'serambi surau: nada ruang kayu')
    suasana(lambda d, seed=0: saring(jangkrik(d, 6, seed), None, 3800), 9, 10, -2, 'jangkrik di luar serambi')
    suasana(malam_basah, 11, 20, -5, 'jalan basah di samping surau')
    suasana(angin, 11, 20, -8, 'angin pelan di daun pisang')
    suasana(dengung, 18, 20, -1, 'dengung tegang saat Sekar mendengar', gelap=0.9, dingin=0.5)
    suasana(burung, 21, 21, -6, 'kenangan siang: burung', n=5, sore=False)
    suasana(angin, 21, 21, 2, 'kenangan siang: angin lembut', kuat=0.25)
    suasana(malam_basah, 22, 22, -6, 'malam basah')
    suasana(ruang, 23, 23, 6, 'kenangan: dalam rumah nenek')
    suasana(lambda d, seed=0: saring(jangkrik(d, 5, seed), None, 3000), 23, 23, -4, 'kenangan: jangkrik teredam')
    suasana(malam_basah, 24, 33, -7, 'malam basah, lebih pelan')
    suasana(dengung, 24, 27, -2, 'dengung pelan saat Sekar berjalan', gelap=0.7, dingin=0.4)
    suasana(dengung, 28, 33, 1, 'dengung gaib saat perempuan sumur mendekat', gelap=1.0, dingin=1.0)
    suasana(angin, 34, 35, 2, 'kenangan ibu: angin siang lembut', kuat=0.22)
    suasana(angin, 36, 37, -2, 'angin malam saat Sekar berlari', kuat=0.45)
    suasana(malam_basah, 36, 37, -8, 'malam basah di jalan desa')
    suasana(ruang, 38, 39, 7, 'ambang pintu rumah nenek: nada ruang')
    suasana(lambda d, seed=0: saring(jangkrik(d, 6, seed), None, 3600), 38, 39, -4, 'jangkrik di luar rumah')
    suasana(angin, 40, 41, 0, 'kenangan dingin: angin mendung', kuat=0.45)
    suasana(malam_basah, 42, 42, -6, 'malam basah di sumur')
    suasana(dengung, 42, 42, 1, 'dengung dingin: perempuan menunggu', gelap=1.0, dingin=1.0)
    suasana(ruang, 43, 43, 6, 'ambang pintu: nada ruang')
    suasana(malam_basah, 44, 44, -6, 'malam di depan rumah nenek')
    suasana(burung, 45, 49, -2, 'pagi berkabut: burung pagi', n=8, sore=False)
    suasana(angin, 45, 49, -4, 'angin pagi', kuat=0.3)
    suasana(dengung, 46, 49, -6, 'dengung pelan di jejak kaki', gelap=0.6, dingin=0.6)
    suasana(malam_basah, 50, 51, -6, 'malam ini: jangkrik, katak, tetes')
    suasana(dengung, 50, 51, 1, 'dengung penutup', gelap=1.0, dingin=0.8, keluar_=2.4)

    # ======== KEJADIAN ========
    taruh(derit(1.3, 60, 95, 500, 2400, 0.6, 0.4, 3), 0.0, -9, -0.2, 'shot 1: tali ijuk tegang berderit di tangan pucat')
    taruh(deret([tetes(0.3, i) for i in range(4)], 0.31, 1.2), 0.15, -10, 0.1, 'shot 1: air menetes dari jari')
    taruh(bisik(1.0, 0.5, 2), 0.0, -14, -0.4, 'shot 1-2: napas berbisik tipis di bawah suara')
    taruh(deret([tetes(0.35, i + 10) for i in range(3)], 0.53, 1.6), A(3) + 0.1, -9, -0.3, 'shot 3: tetes air dari rambut ke bahu')
    # KRIET di setiap kata "Kriet" (kalimat 3, 12, 37)
    for k in (3, 12, 37):
        t1, t2 = kata(k, 0.0), kata(k, 0.5) if len(kal[k]['wt']) > 2 else kal[k]['speech'][0] + 0.55 * (kal[k]['speech'][1] - kal[k]['speech'][0])
        if len(kal[k]['wt']) > 2: t2 = kal[k]['wt'][2][1]
        taruh(kriet(0.62, 540, 820, 1.0, k), t1 - 0.03, -6, 0.15, f'kalimat {k}: KRIET pertama tepat di kata')
        taruh(kriet(0.5, 500, 740, 0.8, k + 1), t2 - 0.03, -8, 0.2, f'kalimat {k}: kriet kedua tepat di kata')
    for no in (6, 19, 51):
        taruh(kejut(0.55, no), sh[no]['kejut'], -14, 0, f'shot {no}: hentakan kecil saat kerekan bergerak')
    taruh(deret([derit(1.2, 70, 110, 600, 2600, 0.4, 0.45, 40 + i) for i in range(2)], 1.3, L(20)), A(20), -14, 0.1, 'shot 20: tali ijuk ditarik pelan, berderit')
    taruh(deret([tetes(0.4, i + 60) for i in range(int(L(13) / 0.42))], 0.42, L(13)), A(13), -6, 0, 'shot 13: tetes atap jatuh ke genangan')
    taruh(riak(L(13), 0.4, 61), A(13), -10, 0)
    taruh(geser_kayu(0.7, 0.6), A(16) + 0.35 * L(16), -12, -0.1, 'shot 16: palang kayu digeser')
    taruh(klotak(0.9), A(17) + 0.68 * L(17), -8, 0.1, 'shot 17: KLOTAK palang masuk ke slot')
    for i in range(int(L(21) / 0.7)):
        taruh(ketuk(0.35, 70 + i), A(21) + 0.1 + i * 0.698, -20, 0.2, 'shot 21: palu memaku papan (kenangan)' if i == 0 else None)
    taruh(jantung(int(L(22) / 0.8) + 1, 1.25, 0.6), A(22), -6, 0, 'shot 22: detak jantung Sekar')
    taruh(jantung(3, 1.0, 0.5), A(24), -8, 0, 'shot 24: detak jantung pelan, mata terpejam')
    # BYUR tepat di kata "Byur" (kalimat 20)
    taruh(byur(1.0, 5), kal[20]['speech'][0] - 0.03, -5, 0, 'kalimat 20: BYUR air tumpah tepat di kata')
    taruh(kejut(0.8, 20), sh[28]['kejut'], -12, 0, 'shot 28: hentakan kejut')
    taruh(riak(L(29) + 0.5, 0.5, 80), A(29), -8, -0.2, 'shot 29: air mengalir di tanah ke tumit Sekar')
    taruh(bisik(B(32) - A(31), 0.7, 9), A(31), -10, -0.5, 'shot 31-32: bisikan dingin di telinga kiri')
    taruh(bisik(L(30), 0.4, 10), A(30) + 0.3, -16, -0.6)
    taruh(desir(1.2, 300, 2400, 0.5, 11), A(36), -14, 0, 'shot 36: angin menyapu saat Sekar berlari')
    taruh(kain(0.8, 0.5, 12), A(38) + 0.3 * L(38), -14, 0, 'shot 38: kain bergesek saat Sekar memeluk nenek')
    taruh(cebur(0.9, 13), A(40) + 0.62 * L(40), -9, 0, 'shot 40: perempuan tercebur ke sumur (kenangan)')
    for i in range(3):
        taruh(kriet(0.4, 420, 560, 0.4, 90 + i), A(41) + 0.4 + i * 1.1, -20, 0.1, 'shot 41: kerekan menimba pelan (kenangan)' if i == 0 else None)
    taruh(deret([tetes(0.3, i + 100) for i in range(5)], 0.6, 3), A(42) + 0.2, -10, 0.2, 'shot 42: air menetes dari rambut perempuan')
    taruh(deret([derit(0.6, 40, 70, 400, 1800, 0.5, 0.5, 14), gedebuk(0.8, 90)], 0.55, 1.2), A(44) + 0.2 * L(44), -11, 0, 'shot 44: pintu kayu ditutup')
    taruh(denging(4.0, 0.05), B(51) - 0.2, -8, 0, 'shot 51: denging sesudah gelap')

    # ======== DINAMIKA ========
    gain = np.ones(N)
    def ramp(t0, t1, v, m=0.12):
        i0, i1 = n_(t0), min(N, n_(t1)); k = min(n_(m), max(1, (i1 - i0) // 2))
        seg = np.full(i1 - i0, v, dtype=float); seg[:k] = np.linspace(1, v, k); seg[-k:] = np.linspace(v, 1, k)
        gain[i0:i1] = np.minimum(gain[i0:i1], seg)
    for s in g['shot']:
        if s['hening']:
            ramp(s['hening'][0], s['hening'][1], 0.12, 0.3); daftar.append((s['hening'][0], 'hening', f"shot {s['no']}: suara latar nyaris hilang sebelum kejadian"))
    gain = rata_geser(gain, n_(0.06))
    for no in (4, 21, 23, 34, 35, 40, 41):
        i0, i1 = n_(A(no)), n_(B(no))
        for c in range(2): bus[i0:i1, c] = saring(bus[i0:i1, c], None, 1300) * 1.3
        daftar.append((round(A(no), 2), 'kenangan', f'shot {no}: suasana teredam seperti ingatan'))
    vo_on = np.zeros(N)
    for k in kal:
        a, b = k['speech'] if k.get('speech') else (k['start'], k['end'])
        vo_on[n_(a):min(N, n_(b))] = 1
    vo_on = rata_geser(vo_on, n_(0.25))
    bus *= (gain * (1 - 0.45 * vo_on))[:, None]
    f = n_(2.0); bus[-f:] *= np.linspace(1, 0, f)[:, None]
    bus = bus / (np.abs(bus).max() + 1e-9) * 0.4 * 10 ** (LATAR_DB / 20)

    vo = sambung_vo(baca_audio(vo_p), g['jeda'])
    vo = np.pad(vo, (0, max(0, N - len(vo))))[:N]
    tulis_wav(os.path.join(keluar, 'vo_berjeda.wav'), vo)
    tulis_wav(os.path.join(keluar, 'latar_sumur.wav'), bus)

    daftar.sort()
    md = ['# Daftar suara latar: Sumur di Belakang Surau', '', 'Waktu = detik di video (sudah termasuk jeda tahan). Semua bunyi dibuat dengan kode di `sumur.py`. Tanpa derak api, tanpa langkah kaki.', '',
          '| Detik | Lapisan | Bunyi |', '|---|---|---|'] + [f'| {t:.2f} | {lap} | {ket} |' for t, lap, ket in daftar]
    open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sumur-daftar.md'), 'w').write('\n'.join(md) + '\n')
    print(f'durasi {D:.2f} s, {len(daftar)} entri daftar')


if __name__ == '__main__':
    main(*sys.argv[1:4])
