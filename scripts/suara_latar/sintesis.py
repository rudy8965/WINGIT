"""Bahan suara latar yang disintesis sendiri (numpy/scipy, tanpa sampel luar): suasana malam, angin, dengung,
dan efek kejadian (kentongan, langkah, kayu berderit, kain, jam). Semua fungsi mengembalikan larik stereo [n, 2]."""
import numpy as np
from scipy import signal

SR = 48000
rng = np.random.default_rng(7)

def n_(d): return int(round(d * SR))
def tt(d): return np.arange(n_(d)) / SR
def stereo(x, pan=0.0):
    """pan -1 kiri .. 1 kanan, hukum daya tetap"""
    a = (pan + 1) * np.pi / 4
    return np.stack([x * np.cos(a), x * np.sin(a)], axis=1)
def bp(x, lo, hi, order=2):
    sos = signal.butter(order, [lo, hi], 'bandpass', fs=SR, output='sos'); return signal.sosfilt(sos, x)
def lp(x, f, order=2):
    sos = signal.butter(order, f, 'lowpass', fs=SR, output='sos'); return signal.sosfilt(sos, x)
def hp(x, f, order=2):
    sos = signal.butter(order, f, 'highpass', fs=SR, output='sos'); return signal.sosfilt(sos, x)
def pink(n):
    w = rng.standard_normal(n); f = np.fft.rfftfreq(n, 1 / SR); f[0] = 1
    y = np.fft.irfft(np.fft.rfft(w) / np.sqrt(f), n); return y / (np.abs(y).max() + 1e-9)
def halus(x, d):
    """perataan amplop (rata-rata bergerak d detik, lewat jumlah kumulatif agar cepat)"""
    k = max(1, n_(d)); c = np.cumsum(np.concatenate([np.zeros(k // 2 + 1), x, np.zeros(k)]))
    return (c[k:k + len(x)] - c[:len(x)]) / k
def norm(x, peak=1.0): return x * (peak / (np.abs(x).max() + 1e-9))

# ── ruang: gema sintetis (derau meluruh), dipakai untuk luar rumah malam dan dalam rumah
def ir(dur, lu=0.0, terang=4000):
    t = tt(dur); e = np.exp(-6.9 * t / dur)
    L = lp(rng.standard_normal(len(t)), terang) * e; R = lp(rng.standard_normal(len(t)), terang) * e
    pre = n_(lu); out = np.zeros((len(t) + pre, 2)); out[pre:, 0] = L; out[pre:, 1] = R
    return out / np.sqrt((out ** 2).sum() / 2)
def gema(x, dur=1.6, basah=0.3, terang=4000, lu=0.02):
    h = ir(dur, lu, terang); y = np.stack([signal.fftconvolve(x[:, c], h[:, c]) for c in range(2)], axis=1)
    out = np.zeros_like(y); out[:len(x)] = x * (1 - basah); return out + y * basah * 0.35

# ── suasana
def jangkrik(dur, n=6, jauh=0.0, seed=1):
    """beberapa jangkrik: tiap ekor 2-4 denyut cepat per kerikan, kerikan tiap 0,5-0,9 detik, nada 3,9-5,2 kHz"""
    g = np.random.default_rng(seed); N = n_(dur); out = np.zeros((N, 2))
    for i in range(n):
        f0 = g.uniform(3900, 5200); per = g.uniform(0.5, 0.9); den = g.integers(2, 5); amp = g.uniform(0.25, 1.0)
        t = np.arange(N) / SR; car = np.sin(2 * np.pi * f0 * t + 0.3 * np.sin(2 * np.pi * 30 * t))
        env = np.zeros(N); fase = g.uniform(0, per); k = fase
        while k < dur:
            for j in range(den):
                s = n_(k + j * 0.022); L = n_(0.014)
                if s + L < N: env[s:s + L] += np.hanning(L)
            k += per * g.uniform(0.9, 1.1)
        x = car * env * amp; out += stereo(x, g.uniform(-0.8, 0.8))
    out = out / (np.abs(out).max() + 1e-9)
    if jauh: out = np.stack([lp(out[:, c], 6000 - 3000 * jauh) for c in range(2)], axis=1)
    # paduan suara jangkrik jauh: derau sempit 4,5 kHz yang berdenyut pelan
    t = np.arange(N) / SR; ch = bp(rng.standard_normal(N), 4300, 4900) * (0.6 + 0.4 * np.sin(2 * np.pi * 7.5 * t))
    out += stereo(norm(ch, 0.25), 0.0) * np.array([1, 0.9])
    return out
def angin(dur, kuat=0.3, seed=2):
    """angin pelan: derau pink teredam, naik-turun lambat; kuat 0..1 menaikkan batas frekuensi dan hembusan"""
    g = np.random.default_rng(seed); N = n_(dur); t = np.arange(N) / SR
    hemb = 0.6 + 0.4 * np.sin(2 * np.pi * (0.07 + 0.1 * kuat) * t + g.uniform(0, 6)) * np.sin(2 * np.pi * 0.031 * t + 1)
    out = []
    for c in range(2):
        x = lp(hp(pink(N), 60), 350 + 900 * kuat) * hemb
        whistle = bp(rng.standard_normal(N), 700 + 400 * kuat, 1100 + 600 * kuat) * hemb ** 3 * 0.15 * kuat
        out.append(x + whistle)
    return norm(np.stack(out, axis=1))
def daun(dur, kuat=0.3, seed=3):
    """gemerisik daun: derau tinggi dengan butiran acak"""
    g = np.random.default_rng(seed); N = n_(dur)
    gr = (g.random(N) < 0.002 * (0.4 + kuat)).astype(float); gr = np.convolve(gr, np.hanning(n_(0.03)), 'same')
    out = [bp(rng.standard_normal(N), 2000, 7000) * (0.25 + gr) for _ in range(2)]
    return norm(np.stack(out, axis=1))
def dengung(dur, gelap=0.5, seed=4):
    """dengung rendah mencekam: nada dasar 41/55 Hz berdenyut + derau gemuruh"""
    t = tt(dur); g = np.random.default_rng(seed)
    x = (np.sin(2 * np.pi * 41.2 * t) + 0.7 * np.sin(2 * np.pi * 41.9 * t + 1) + 0.5 * np.sin(2 * np.pi * 55 * t)
         + 0.25 * gelap * np.sin(2 * np.pi * 82.4 * t + 0.4 * np.sin(2 * np.pi * 0.2 * t)))
    gem = lp(rng.standard_normal(len(t)), 120) * 2.5
    y = x * 0.6 + gem
    return norm(np.stack([y, np.roll(y, 240)], axis=1))
def lengking(dur, f=1180, seed=5):
    """nada tipis melengking (gesekan kaca) untuk wajah gaib; dua nada sedikit sumbang dengan vibrato pelan"""
    t = tt(dur)
    x = np.sin(2 * np.pi * f * t + 3 * np.sin(2 * np.pi * 0.31 * t)) + 0.8 * np.sin(2 * np.pi * (f * 1.006) * t + 2 * np.sin(2 * np.pi * 0.23 * t))
    x += 0.3 * np.sin(2 * np.pi * f * 1.5 * t)
    return norm(np.stack([x, np.roll(x, 400)], axis=1))
def ruang(dur, seed=6):
    """nada ruang dalam rumah: derau rendah teredam + desis api teplok dan letik kecil"""
    g = np.random.default_rng(seed); N = n_(dur)
    base = lp(pink(N), 250)
    desis = bp(rng.standard_normal(N), 800, 3000) * 0.08 * (0.7 + 0.3 * np.sin(2 * np.pi * 3.1 * np.arange(N) / SR))
    let = np.zeros(N)
    for s in np.nonzero(g.random(N) < 3.0 / SR)[0]:
        L = n_(0.004)
        if s + L < N: let[s:s + L] += g.uniform(0.2, 0.6) * np.exp(-np.arange(L) / 30) * g.standard_normal(L)
    y = base + desis + hp(let, 1500)
    return norm(np.stack([y, np.roll(y, 120)], axis=1))

# ── efek kejadian (satu kali bunyi)
def modal(freqs, decays, amps, dur, trans=0.003, tr_lo=300, tr_hi=4000):
    """bunyi benda padat: jumlah sinus meluruh + kejut awal"""
    t = tt(dur); x = np.zeros(len(t))
    for f, d, a in zip(freqs, decays, amps): x += a * np.sin(2 * np.pi * f * t + rng.uniform(0, 6)) * np.exp(-t / d)
    k = n_(trans); x[:k] += bp(rng.standard_normal(k), tr_lo, tr_hi) * np.linspace(1, 0, k) * 1.5
    att = np.minimum(1, t / 0.0015); return x * att
def kentongan(kuat=1.0):
    """kentongan bambu dipukul: rongga kayu berongga, nada utama sekitar 380 Hz, bergema di malam terbuka"""
    x = modal([382, 395, 905, 1430, 2210], [0.30, 0.22, 0.11, 0.06, 0.035], [1, 0.6, 0.45, 0.25, 0.15], 1.2, trans=0.005, tr_lo=200, tr_hi=3000)
    return stereo(norm(x, kuat), 0.1)
def ketuk_kayu(kuat=0.5, f=620, pan=0.0):
    x = modal([f, f * 2.3, f * 3.9], [0.05, 0.025, 0.012], [1, 0.5, 0.25], 0.25)
    return stereo(norm(x, kuat), pan)
def gedebuk(kuat=1.0, f=95, pan=0.0):
    """benda kayu berat jatuh/menutup: dentum rendah + derak papan"""
    x = modal([f, f * 1.9, 310, 640], [0.12, 0.07, 0.05, 0.03], [1, 0.4, 0.35, 0.2], 0.6, trans=0.008, tr_lo=100, tr_hi=2500)
    return stereo(norm(x, kuat), pan)
def detak(tok=False, kuat=0.4):
    """detak jam dinding: klik logam pendek, 'tok' sedikit lebih rendah"""
    k = 0.82 if tok else 1.0
    x = modal([2600 * k, 3900 * k, 5300 * k, 1200 * k], [0.012, 0.008, 0.005, 0.02], [1, 0.6, 0.3, 0.4], 0.12, trans=0.001, tr_lo=2000, tr_hi=9000)
    return stereo(norm(x, kuat), -0.15)
def derit(dur, f0=120, f1=180, kuat=0.6, lo=500, hi=1800, pan=0.0, seed=9):
    """derit kayu/bambu: kereta denyut gesek (stick-slip) yang nadanya bergeser, disaring seperti papan"""
    g = np.random.default_rng(seed); t = tt(dur)
    f = f0 + (f1 - f0) * (0.5 - 0.5 * np.cos(np.pi * t / dur)) + 8 * np.sin(2 * np.pi * 3 * t)
    ph = np.cumsum(f) / SR; pul = (np.diff(np.floor(ph), prepend=0) > 0).astype(float) * (0.6 + 0.4 * g.random(len(t)))
    x = bp(signal.lfilter([1], [1, -0.97], pul), lo, hi, 2)
    env = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 0.7
    return stereo(norm(x * env, kuat), pan)
def gesek(dur, env_fn=None, lo=300, hi=1600, kuat=0.6, pan=0.0):
    """kayu bergeser di atas kayu (palang): derau berbutir dengan amplop gerak"""
    t = tt(dur); N = len(t)
    grain = 0.5 + 0.5 * np.abs(signal.lfilter([1], [1, -0.9], rng.standard_normal(N))) / 3
    x = bp(rng.standard_normal(N), lo, hi) * grain
    env = env_fn(t / dur) if env_fn else np.sin(np.pi * t / dur)
    return stereo(norm(x * env, kuat), pan)
def kain(dur, kuat=0.4, lo=1200, hi=6500, pan=0.0, kibar=0.0):
    """kain bergerak/tersingkap; kibar > 0 menambah kepak berulang (sarung berkibar saat lari)"""
    t = tt(dur); N = len(t); g = rng.random(N)
    env = np.sin(np.pi * t / dur) ** 0.8
    if kibar: env *= 0.55 + 0.45 * np.abs(np.sin(2 * np.pi * kibar * t))
    x = bp(rng.standard_normal(N), lo, hi) * (0.6 + 0.4 * halus((g < 0.01).astype(float) * 30, 0.01))
    return stereo(norm(x * env, kuat), pan)
def langkah_tanah(kuat=0.7, berat=1.0, pan=0.0):
    """telapak kaki di jalan tanah berpasir: hentak rendah + derak kerikil"""
    t = tt(0.22); thump = np.sin(2 * np.pi * 70 * t) * np.exp(-t / 0.03) * berat
    crunch = bp(rng.standard_normal(len(t)), 900, 5000) * np.exp(-t / 0.05) * (rng.random(len(t)) < 0.25)
    scuff = bp(rng.standard_normal(len(t)), 300, 1500) * np.exp(-t / 0.04) * 0.6
    return stereo(norm(thump + crunch * 0.8 + scuff, kuat), pan)
def tiup(kuat=0.3, pan=0.0):
    """tiupan pendek memadamkan lampu: hembus napas teredam"""
    t = tt(0.35); x = bp(rng.standard_normal(len(t)), 250, 1400) * np.sin(np.pi * t / 0.35) ** 2
    return stereo(norm(x, kuat), pan)
def dentum(kuat=1.0):
    """hentakan rendah (penanda seram) saat kain keranda tersingkap: sub turun dari 70 ke 35 Hz + gema panjang"""
    t = tt(2.5); f = 35 + 35 * np.exp(-t / 0.25); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.7)
    x += lp(rng.standard_normal(len(t)), 300) * np.exp(-t / 0.15) * 0.5
    return stereo(norm(x, kuat), 0.0)
def desir_naik(dur, kuat=0.6):
    """desir naik (udara tersedot) menjelang kejutan"""
    t = tt(dur); fc = 300 + 2500 * (t / dur) ** 2
    x = np.zeros(len(t)); seg = n_(0.05)
    noise = rng.standard_normal(len(t))
    for s in range(0, len(t), seg):
        e = min(len(t), s + seg); x[s:e] = bp(noise[s:e], max(80, fc[s] * 0.6), fc[s] * 1.4, 1)
    return stereo(norm(halus(x, 0.0005) * (t / dur) ** 1.5, kuat), 0.0)

# ── tambahan untuk seluruh video
def burung(dur, n=5, jauh=0.0, seed=31):
    """kicau burung pagi: cuitan sapuan nada 2,5-6 kHz berkelompok, beberapa ekor di kiri-kanan"""
    g = np.random.default_rng(seed); N = n_(dur); out = np.zeros((N, 2))
    for i in range(n):
        base = g.uniform(2500, 4500); span = g.uniform(500, 2000); pan = g.uniform(-0.8, 0.8); amp = g.uniform(0.3, 1)
        k = g.uniform(0, 2)
        while k < dur:
            for j in range(g.integers(2, 6)):
                d = g.uniform(0.05, 0.13); t = np.arange(n_(d)) / SR; up = g.random() < 0.5
                f = base + span * ((t / d) if up else (1 - t / d)) ** g.uniform(0.6, 1.6)
                x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.hanning(len(t)) * amp * g.uniform(0.5, 1)
                s = n_(k)
                if s + len(x) < N: out[s:s + len(x)] += stereo(x, pan)
                k += d + g.uniform(0.03, 0.12)
            k += g.uniform(1.2, 4.0)
    out = norm(out)
    if jauh: out = np.stack([lp(out[:, c], 7000 - 4500 * jauh) for c in range(2)], axis=1)
    return out
def kodok(dur, n=6, seed=32):
    """kodok sawah: dengkur pendek (denyut 70-110 Hz disaring 400-900 Hz), berulang dari banyak arah"""
    g = np.random.default_rng(seed); N = n_(dur); out = np.zeros((N, 2))
    for i in range(n):
        fp = g.uniform(70, 110); fc = g.uniform(450, 850); pan = g.uniform(-0.9, 0.9); amp = g.uniform(0.3, 1); per = g.uniform(0.6, 1.6)
        k = g.uniform(0, per)
        while k < dur:
            d = g.uniform(0.12, 0.25); t = np.arange(n_(d)) / SR
            pul = (np.sin(2 * np.pi * fp * t) > 0.92).astype(float)
            x = bp(pul, fc * 0.7, fc * 1.4) * np.sin(np.pi * t / d) * amp; s = n_(k)
            if s + len(x) < N: out[s:s + len(x)] += stereo(x, pan)
            k += per * g.uniform(0.8, 1.3)
    return norm(out)
def obor(dur, seed=33):
    """api obor: gemuruh api rendah yang bergolak + letik kayu terbakar"""
    g = np.random.default_rng(seed); N = n_(dur); t = np.arange(N) / SR
    gol = 0.6 + 0.4 * halus(g.standard_normal(N), 0.08) * 6
    roar = lp(hp(rng.standard_normal(N), 80), 500) * np.clip(gol, 0.2, 1.5)
    let = np.zeros(N)
    for s in np.nonzero(g.random(N) < 6.0 / SR)[0]:
        L = n_(0.006)
        if s + L < N: let[s:s + L] += g.uniform(0.3, 1) * np.exp(-np.arange(L) / 50) * g.standard_normal(L)
    y = norm(roar) + 0.7 * norm(hp(let, 1200))
    return norm(np.stack([y, np.roll(y, 90)], axis=1))
def keramaian(dur, n=6, seed=34):
    """gumam warga jauh: beberapa suara berdengung (nada 110-230 Hz, formant vokal) dengan suku kata acak, sangat teredam"""
    g = np.random.default_rng(seed); N = n_(dur); t = np.arange(N) / SR; out = np.zeros((N, 2))
    for i in range(n):
        f0 = g.uniform(110, 230) * (1 + 0.05 * halus(g.standard_normal(N), 0.2) * 8)
        src = signal.sawtooth(2 * np.pi * np.cumsum(f0) / SR)
        syl = np.clip(halus((g.random(N) < 5 / SR).astype(float) * 1, 0.12) * SR * 0.12 / 1, 0, 1)
        on = (halus((g.random(N) < 0.4 / SR).astype(float), 1.5) * SR * 1.5 > 0.3).astype(float)
        on = halus(on, 0.2)
        v = (bp(src, 500, 900) + 0.6 * bp(src, 1100, 1700)) * syl * on
        out += stereo(v, g.uniform(-0.7, 0.7))
    out = np.stack([lp(out[:, c], 1500) for c in range(2)], axis=1)
    return norm(out)
def napas(dur, kuat=0.3):
    """tarikan napas pelan (bayi tidur)"""
    t = tt(dur); x = bp(rng.standard_normal(len(t)), 600, 2600) * np.sin(np.pi * t / dur) ** 2
    return stereo(norm(x, kuat), 0.0)
