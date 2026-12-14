"""Suara latar "Kedung: Mayat yang Selalu Kembali" (semua bunyi dibuat dengan kode, tanpa sampel dari luar).

Hanya butuh numpy dan ffmpeg (tidak butuh scipy/soundfile). Langkah:
  1. garis waktu:  (dari folder remotion)  npx tsx ../scripts/irama/garis_waktu.ts src/studio/kedung/Ep.tsx KEDUNG ../out/kedung/gw.json
  2. suara latar + VO berjeda:
     python3 scripts/suara_latar/kedung.py <vo_asli.mp3/wav> out/kedung/gw.json out/kedung
     -> out/kedung/vo_berjeda.wav, out/kedung/latar_kedung.wav, scripts/suara_latar/kedung-daftar.md
  3. campur:  python3 scripts/suara_latar/campur.py out/kedung/vo_berjeda.wav out/kedung/latar_kedung.wav remotion/public/vo/kedung-campur.mp3

Waktu tiap bunyi = awal shot (garis waktu, sudah termasuk jeda tahan/diam) + detik kejadian dari SUARA_KEDUNG di Ep.tsx,
jadi bunyi jatuh tepat di gambar: ketukan pintu, gelas pecah, kail dilempar, langkah kaki, kejut, dan seterusnya.
Suasana per tempat (kedung subuh, jalan sore, kedung sore, rumah malam, kenangan) dinyalakan per shot dan diredam di bawah VO.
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


# ---------------- penyusun ----------------
def main(vo_p, gw_p, keluar):
    os.makedirs(keluar, exist_ok=True)
    g = json.load(open(gw_p)); D = g['durasi'] + 0.3; N = n_(D)  # durasi sudah termasuk ekor
    sh = {s['no']: s for s in g['shot']}; A = lambda no: sh[no]['a']; B = lambda no: sh[no]['b']
    su = g['angka']['SUARA_KEDUNG']
    bus = np.zeros((N, 2)); daftar = []

    def taruh(x, t0, db=0.0, pan=0.0, ket=None, lap='efek'):
        x = np.asarray(x) * 10 ** (db / 20); i = n_(t0) if t0 > 0 else 0
        if i >= N: return
        e = min(N, i + len(x)); L = math.cos((pan + 1) * math.pi / 4); R = math.sin((pan + 1) * math.pi / 4)
        bus[i:e, 0] += x[: e - i] * L * 1.414; bus[i:e, 1] += x[: e - i] * R * 1.414
        if ket: daftar.append((round(t0, 2), lap, ket))

    def suasana(fn, no_a, no_b, db, ket, pan_lebar=0.6, masuk=0.4, keluar_=0.6, **kw):
        """lapisan suasana dari awal shot no_a sampai akhir shot no_b, stereo lebar (dua salinan berbeda benih)"""
        t0, t1 = max(0, A(no_a) - masuk * 0.5), B(no_b) + keluar_ * 0.5; d = t1 - t0
        kiri = fn(d, seed=11, **kw) if 'seed' in fn.__code__.co_varnames else fn(d, **kw)
        kanan = fn(d, seed=23, **kw) if 'seed' in fn.__code__.co_varnames else kiri
        n = len(kiri); e = np.ones(n); m1, m2 = n_(masuk), n_(keluar_)
        e[:m1] = np.linspace(0, 1, m1); e[-m2:] = np.minimum(e[-m2:], np.linspace(1, 0, m2))
        i = n_(t0); j = min(N, i + n); s = 10 ** ((db + SUASANA_DB) / 20)
        bus[i:j, 0] += (kiri * e)[: j - i] * s; bus[i:j, 1] += (kanan[:n] * e)[: j - i] * s
        daftar.append((round(t0, 2), 'suasana', f'{ket} (sampai {t1:.1f} s)'))

    # ======== SUASANA PER TEMPAT ========
    # kedung subuh (shot 1-6): air kedung, burung pagi jauh, jangkrik sisa malam, obor warga, dengung
    suasana(sungai, 1, 3, -4, 'air kedung mengalir, gemericik')
    suasana(burung, 1, 6, -6, 'burung subuh di kejauhan', n=8, sore=False)
    suasana(jangkrik, 1, 3, -8, 'jangkrik sisa malam')
    suasana(api_obor, 1, 3, -6, 'api obor warga berderak', pan_lebar=0.3)
    suasana(dengung, 1, 6, -3, 'dengung rendah mencekam', gelap=0.6)
    suasana(sungai, 4, 6, -14, 'air kedung (sisipan dekat, lebih pelan)')
    # jalan tepi kali sore (7-9)
    suasana(sungai, 7, 9, -9, 'aliran kali di samping jalan')
    suasana(burung, 7, 9, 2, 'burung sore', n=7)
    suasana(angin, 7, 9, 2, 'angin sore di rumpun bambu', kuat=0.45)
    suasana(tonggeret, 7, 9, -8, 'tonggeret sore')
    # kedung sore (10-27)
    suasana(sungai, 10, 27, -3, 'air kedung sore, gemericik di batu')
    suasana(burung, 10, 19, -5, 'burung sore jarang', n=10)
    suasana(angin, 10, 27, -6, 'angin pelan di daun')
    suasana(tonggeret, 10, 18, -10, 'tonggeret sore')
    suasana(dengung, 12, 14, 0, 'dengung dingin saat perempuan terlihat', gelap=0.8, dingin=1.0)
    suasana(dengung, 20, 27, -2, 'dengung naik saat pancing bergerak', gelap=0.9, dingin=0.6)
    # kenangan makam (28): angin lembut teredam
    suasana(angin, 28, 28, 4, 'kenangan: angin lembut di makam', kuat=0.3)
    suasana(dengung, 28, 28, -8, 'kenangan: nada rendah lembut', gelap=0.3)
    # rumah malam luar (29)
    suasana(jangkrik, 29, 29, 6, 'jangkrik malam', n=7)
    suasana(kodok, 29, 29, 3, 'kodok di sawah')
    suasana(angin, 29, 29, -8, 'angin malam')
    # dalam rumah (30-61): nada ruang, desis lampu, jangkrik teredam dari luar
    suasana(ruang, 30, 61, 9, 'nada ruang rumah papan')
    suasana(desis_lampu, 30, 45, 10, 'desis dan derak kecil lampu semprong')
    suasana(lambda d, seed=0: saring(jangkrik(d, 6, seed), None, 3600), 30, 46, 9, 'jangkrik di luar, teredam dinding')
    suasana(dengung, 34, 42, -4, 'dengung pelan saat ayah terdiam dan bercerita', gelap=0.5)
    suasana(dengung, 43, 61, 0, 'dengung gaib dari pintu belakang', gelap=1.0, dingin=0.8)
    suasana(angin, 47, 47, 0, 'luar rumah: angin malam berkabut', kuat=0.5)
    suasana(lambda d, seed=0: saring(sungai(d, 0.6, 3, seed), None, 900), 55, 55, 0, 'kenangan tenggelam: air teredam')
    suasana(sungai, 62, 62, -6, 'kedung malam, air tenang')
    suasana(jangkrik, 62, 62, -4, 'jangkrik malam di kedung')

    # ======== KEJADIAN (detik = awal shot + detik di Ep.tsx) ========
    lempar = {'tarik_air': lambda: riak(1.6, 0.7), 'angkat_basah': lambda: deret([riak(1.0, 0.6), kain(0.7, 0.5)], 0.0, 1.0),
              'mundur': lambda: langkah(0.7, True, 3), 'kain': lambda: kain(1.2, 0.9, 4), 'tetes': lambda: tetes(0.25),
              'lempar': lambda: deret([desir(0.4, 700, 3000, 0.9, 5), ratchet(0.4, 26, 0.35)], 0.0, 0.45),
              'plung': lambda: plung(0.8), 'noleh': lambda: kain(0.4, 0.4, 6), 'riak': lambda: riak(1.5, 0.5),
              'pelampung': lambda: deret([plung(0.25, 500, 900, k) for k in range(5)], 0.18, 1.2),
              'tenggelam': lambda: plung(1.0, 180, 520), 'tarik': lambda: deret([derit(1.8, 80, 160, 500, 2400, 0.55, 0.4, 7), ratchet(1.8, 18, 0.25, 7)], 0.0, 1.8),
              'tali_air': lambda: riak(2.4, 0.6, 8), 'kejut': lambda: kejut(1.0), 'bangkit': lambda: deret([kain(0.5, 0.5, 9), langkah(0.6, False, 9)], 0.2, 0.6),
              'gebrak': lambda: gebrak(1.0), 'bangku': lambda: derit(0.35, 60, 90, 300, 1800, 0.5, 0.5, 11), 'ketuk': lambda: ketuk(1.0),
              'rembes': lambda: riak(2.5, 0.25, 12), 'lepas': lambda: kain(0.15, 0.4, 13), 'pecah': lambda: pecah(1.0),
              'cebur': lambda: cebur(0.9), 'palang': lambda: gedebuk(0.9, 110), 'derit': lambda: pintu_derit(2.6, 0.75), 'raih': lambda: kain(0.5, 0.7, 14)}
    kekuatan = {'kejut': -8, 'gebrak': -9, 'ketuk': -8, 'pecah': -9, 'palang': -10, 'derit': -10, 'cebur': -10, 'tenggelam': -10, 'plung': -10, 'lempar': -10}
    keterangan = {'tarik_air': 'riak saat warga menarik sesuatu dari air', 'angkat_basah': 'tubuh basah diangkat, kain basah', 'mundur': 'warga mundur, langkah di tanah',
                  'kain': 'kain basah disibak', 'tetes': 'tetes air', 'lempar': 'desir kail dilempar + derak gulungan', 'plung': 'kail jatuh ke air: plung', 'noleh': 'Udin menoleh, gesek baju',
                  'riak': 'riak di batu seberang', 'pelampung': 'pelampung bergetar, cipratan kecil', 'tenggelam': 'pelampung ditarik tenggelam', 'tarik': 'joran melengkung berderit, gulungan berderak',
                  'tali_air': 'tali naik dari air', 'kejut': 'HENTAKAN KEJUT', 'bangkit': 'Udin bangkit mundur', 'gebrak': 'ayah menggebrak meja, gelas bergemeletuk', 'bangku': 'bangku bergeser',
                  'ketuk': 'KETUKAN pintu belakang', 'rembes': 'air merembes di lantai', 'lepas': 'gelas lepas dari tangan', 'pecah': 'gelas pecah di lantai', 'cebur': 'kenangan: cebur dan meronta di air',
                  'palang': 'palang pintu jatuh', 'derit': 'pintu terbuka berderit panjang', 'raih': 'tangan basah meraih bahu'}
    # 14 Des, permintaan Xb: tanpa bunyi berjalan dan bunyi duduk lalu berdiri (langkah, mundur, bangkit, bangku)
    TANPA = {'mundur', 'bangkit', 'bangku'}
    for k in su['kejadian']:
        if k['jenis'] in TANPA: continue
        x = lempar[k['jenis']](); taruh(x, A(k['shot']) + k['t'], kekuatan.get(k['jenis'], -8), 0.0, f"shot {k['shot']}: {keterangan[k['jenis']]}")
    # langkah kaki dari rumus gerak tokoh (fase = jarak / (SIKLUS * s * tf); tapak tiap setengah fase)
    LANGKAH_NYALA = False  # langkah kaki dimatikan (permintaan Xb 14 Des)
    for L in (su['langkah'] if LANGKAH_NYALA else []):
        a, b = A(L['shot']), B(L['shot'])
        for j, tk in enumerate(L['tokoh']):
            laju = su['kecepatan'] * tk['s'] / (su['siklus'] * tk['s'] * tk['tf']); f0 = tk['geser'] / (su['siklus'] * tk['s'] * tk['tf'])
            m = math.ceil((f0) * 2)
            while True:
                ts = (m / 2 - f0) / laju; t = a + ts
                if t > b: break
                if t >= a: taruh(langkah(0.5 if tk['s'] > 0.3 else 0.25, True, m + j * 50), t, -6 - (8 if tk['s'] < 0.3 else 0), tk['pan'])
                m += 1
        daftar.append((round(a, 2), 'efek', f"shot {L['shot']}: langkah kaki di jalan berumput, sesuai ayunan kaki tokoh"))
    # tambahan yang mengikuti gambar
    taruh(deret([tetes(0.3, i) for i in range(8)], 0.37, 3), A(13), -8, 0.1, 'shot 13-14: rambut dan jarik meneteskan air')
    taruh(deret([tetes(0.35, i + 20) for i in range(7)], 0.31, 2.6), A(14), -6, -0.1)
    taruh(deret([tetes(0.3, i + 40) for i in range(6)], 0.42, 3), A(24) + 0.3, -8, 0, 'shot 24-25: gelang dan rambut meneteskan air')
    taruh(jantung(4, 1.3, 0.8), A(26), -4, 0, 'shot 26: detak jantung Jaka')
    taruh(jantung(3, 1.5, 0.7), A(37), -6, 0, 'shot 37: detak jantung saat Jaka membeku')
    taruh(deret([desis_lampu(1.6) * 6, kain(0.6, 0.4, 30)], 0.0, 1.6), A(45), -6, 0, 'shot 45: api lampu tersendat')
    taruh(denging(3.2, 0.05), A(50), -6, 0, 'shot 50: denging sesudah gelas pecah')
    taruh(jantung(5, 1.6, 0.9), A(61), -4, 0, 'shot 61: detak jantung ayah')
    taruh(riak(3.5, 0.6, 63), A(62) + 0.3, -6, 0, 'shot 62: riak melingkar di kedung malam')

    # ======== DINAMIKA: hening sebelum kejut, teredam di adegan kenangan, diredam di bawah VO ========
    gain = np.ones(N)
    def ramp(t0, t1, v, m=0.12):
        i0, i1 = n_(t0), min(N, n_(t1)); k = min(n_(m), max(1, (i1 - i0) // 2))
        seg = np.full(i1 - i0, v, dtype=float); seg[:k] = np.linspace(1, v, k); seg[-k:] = np.linspace(v, 1, k)
        gain[i0:i1] = np.minimum(gain[i0:i1], seg)
    for s in g['shot']:
        if s['hening']:
            ramp(s['hening'][0], s['hening'][1], 0.12, 0.35); daftar.append((s['hening'][0], 'hening', f"shot {s['no']}: suara latar nyaris hilang sebelum kejadian"))
    gain = np.convolve(gain, np.ones(n_(0.08)) / n_(0.08), 'same')
    # adegan kenangan: semua lapisan teredam (lowpass) -> dibuat dengan menukar potongan bus yang disaring
    for no in (28, 39, 52):
        i0, i1 = n_(A(no)), n_(B(no))
        for c in range(2):
            seg = bus[i0:i1, c]; bus[i0:i1, c] = saring(seg, None, 1200) * 1.3
        daftar.append((round(A(no), 2), 'kenangan', f'shot {no}: suasana teredam seperti ingatan'))
    # redam di bawah VO
    vo_on = np.zeros(N)
    for k in g['kalimat']:
        a, b = k['speech'] if k.get('speech') else (k['start'], k['end'])
        vo_on[n_(a):min(N, n_(b))] = 1
    w = n_(0.25); vo_on = np.convolve(vo_on, np.ones(w) / w, 'same')
    duck = 1 - 0.45 * vo_on
    bus *= (gain * duck)[:, None]
    # tutup: memudar di ekor
    f = n_(2.0); bus[-f:] *= np.linspace(1, 0, f)[:, None]
    bus = bus / (np.abs(bus).max() + 1e-9) * 0.7 * 10 ** (LATAR_DB / 20)

    # VO berjeda
    vo = sambung_vo(baca_audio(vo_p), g['jeda'])
    vo = np.pad(vo, (0, max(0, N - len(vo))))[:N]
    tulis_wav(os.path.join(keluar, 'vo_berjeda.wav'), vo)
    tulis_wav(os.path.join(keluar, 'latar_kedung.wav'), bus)

    # daftar suara
    daftar.sort()
    md = ['# Daftar suara latar: Kedung, mayat yang selalu kembali', '', 'Waktu = detik di video (sudah termasuk jeda tahan/diam). Semua bunyi dibuat dengan kode di `kedung.py`.', '',
          '| Detik | Lapisan | Bunyi |', '|---|---|---|'] + [f'| {t:.2f} | {lap} | {ket} |' for t, lap, ket in daftar]
    open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kedung-daftar.md'), 'w').write('\n'.join(md) + '\n')
    print(f'durasi {D:.2f} s, {len(daftar)} entri daftar')


if __name__ == '__main__':
    main(*sys.argv[1:4])
