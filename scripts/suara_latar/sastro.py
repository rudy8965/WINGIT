"""Suara latar video "Kuburan di Belakang Rumah" (Pak Sastro, 2:22): suasana per adegan + efek tepat di detik kejadian,
lalu dicampur di bawah voice over. Waktu shot dihitung dari waktu.ts dan Ep.tsx (sama dengan rentangShot di Cerita.tsx);
waktu kejadian dari rumus gerak di kode set (sastro/Ep.tsx, dekat.tsx, tokoh.tsx). Semua suara disintesis baru, tanpa
sampel luar: bahan dasar dari sintesis.py, bunyi khusus video ini (cangkul, tanah, tetes, isak, paku, retak, klik senter)
dibuat di file ini.

Pakai:  python3 sastro.py <folder remotion> <folder keluaran>
Hasil:  latar_sastro.wav (suara latar saja, sudah di-duck), daftar.json (daftar suara per detik), vo_48k.wav"""
import math, sys, os, json
import numpy as np, soundfile as sf
from scipy import signal
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sintesis as S
from waktu_shot import baca

REPO = sys.argv[1] if len(sys.argv) > 1 else 'remotion'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'out/suara_latar'
T, SHOT, AKHIR = baca(f'{REPO}/src/studio/sastro/waktu.ts', f'{REPO}/src/studio/sastro/Ep.tsx', ekor=1.6)
sh = {s['no']: s for s in SHOT}
A = lambda no: sh[no]['a']; B = lambda no: sh[no]['b_']; D = lambda no: B(no) - A(no)
SR = S.SR; N = S.n_(AKHIR); DUR = AKHIR
fade = lambda no: (0.8 if 'FADE' in sh[no]['cam'].upper() else 0.2) if no in sh else 0.2
rng = np.random.default_rng(23)

def kosong(): return np.zeros((N, 2))
def taruh(bus, x, t0, db=0.0):
    s = S.n_(t0); e = min(N, s + len(x))
    if s < 0: x = x[-s:]; s = 0
    if e > s: bus[s:e] += x[:e - s] * 10 ** (db / 20)
def amplop(titik):
    t = np.arange(N) / SR; titik = sorted(titik)
    d = np.interp(t, [p[0] for p in titik], [p[1] for p in titik], left=-120, right=-120); return (10 ** (d / 20))[:, None]
def per_shot(tingkat, diam=-120):
    pts = []
    for s in SHOT:
        no = s['no']; lv = tingkat.get(no, diam)
        xi = fade(no) / 2 if no > 1 else 0; xo = fade(no + 1) / 2 if no < len(SHOT) else 0
        pts += [(s['a'] + xi, lv), (s['b_'] - xo, lv)]
    return amplop(pts)
def lpst(x, f): return np.stack([S.lp(x[:, c], f) for c in range(2)], axis=1)

daftar = []
def catat(t, lap, ket): daftar.append((round(t, 2), lap, ket))

# ── bunyi khusus video ini
def cangkul(kuat=1.0, pan=0.0):
    """mata cangkul menghantam tanah berakar: dentum tanah rendah + kerikil + akar putus"""
    t = S.tt(0.45); x = np.sin(2 * np.pi * 62 * t) * np.exp(-t / 0.05)
    x += S.bp(rng.standard_normal(len(t)), 250, 1400) * np.exp(-t / 0.035) * 0.9
    x += S.bp(rng.standard_normal(len(t)), 1500, 6000) * np.exp(-t / 0.08) * (rng.random(len(t)) < 0.2) * 0.6
    k = S.n_(0.004); x[:k] += S.bp(rng.standard_normal(k), 800, 4000) * 2  # logam menyentuh tanah
    return S.stereo(S.norm(x, kuat), pan)
def tanah_tuang(dur, kuat=0.6, pan=0.0):
    """tanah gembur dilempar dan berjatuhan: derau berbutir yang meluruh"""
    t = S.tt(dur); g = (rng.random(len(t)) < 0.03) * rng.uniform(0.3, 1, len(t))
    x = S.bp(S.halus(g, 0.0004) * 40 + 0.15 * rng.standard_normal(len(t)), 300, 3500)
    env = np.minimum(1, t / 0.03) * np.exp(-t / (dur * 0.45))
    return S.stereo(S.norm(x * env, kuat), pan)
def tetes(kuat=0.4, f=None, pan=0.0):
    """tetes air di ruang tanah: plip nada naik singkat"""
    f = f or rng.uniform(900, 1600); t = S.tt(0.12)
    x = np.sin(2 * np.pi * np.cumsum(f * (1 + 0.8 * (1 - np.exp(-t / 0.01)))) / SR) * np.exp(-t / 0.025)
    return S.stereo(S.norm(x, kuat), pan)
def isak(dur, n=3, kuat=0.4, pan=0.0):
    """isak tangis tertahan: tarikan napas pendek tersendat beberapa kali"""
    out = np.zeros(S.n_(dur)); k = 0.1
    for i in range(n):
        d = rng.uniform(0.12, 0.22); t = np.arange(S.n_(d)) / SR
        f0 = rng.uniform(300, 420); src = S.bp(rng.standard_normal(len(t)), 500, 2600) + 0.3 * np.sin(2 * np.pi * f0 * t)
        x = src * np.sin(np.pi * t / d) ** 1.5; s = S.n_(k)
        if s + len(x) < len(out): out[s:s + len(x)] += x
        k += d + rng.uniform(0.08, 0.2)
        if k > dur - 0.3: break
    return S.stereo(S.norm(out, kuat), pan)
def paku(dur, kuat=0.6, pan=0.0):
    """paku berkarat tercabut dari papan: decit logam bernada naik"""
    t = S.tt(dur); f = 1400 + 1800 * (t / dur) ** 1.5 + 60 * np.sin(2 * np.pi * 23 * t)
    ph = np.cumsum(f) / SR; pul = (np.diff(np.floor(ph), prepend=0) > 0).astype(float) * (0.5 + 0.5 * rng.random(len(t)))
    x = S.bp(signal.lfilter([1], [1, -0.9], pul), 1200, 6000)
    return S.stereo(S.norm(x * np.sin(np.pi * t / dur) ** 0.6, kuat), pan)
def retak(kuat=0.5, pan=0.0):
    """retakan kecil (kulit/porselen): klik-klik rapat berfrekuensi tinggi"""
    d = rng.uniform(0.08, 0.18); t = S.tt(d); x = np.zeros(len(t))
    for s in np.sort(rng.integers(0, len(t) - 200, rng.integers(4, 9))):
        L = 160; x[s:s + L] += rng.uniform(0.4, 1) * np.exp(-np.arange(L) / 25) * rng.standard_normal(L)
    return S.stereo(S.norm(S.bp(x, 1500, 8000), kuat), pan)
def klik(kuat=0.6, pan=0.0):
    """saklar senter: dua klik plastik"""
    x = np.zeros(S.n_(0.09))
    for s, a in [(0, 1.0), (S.n_(0.045), 0.6)]:
        L = 400; x[s:s + L] += a * S.modal([3200, 5100], [0.004, 0.003], [1, 0.5], L / SR, trans=0.0005, tr_lo=2000, tr_hi=8000)[:L]
    return S.stereo(S.norm(x, kuat), pan)

# ── jenis adegan (nomor shot mulai 1, lihat sastro-daftar.md)
KEBUN = [1, 3, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 19, 21, 22, 23, 24, 25, 26, 27, 28, 29]
KILAS_DALAM = [18, 32]
KILAS_LUAR = [20, 33]
DALAM_MALAM = [2, 30, 31]
GUBUK = [34, 35, 36, 37, 38]
LIANG = [39, 40, 41, 42]
DAPUR = [43, 44, 45, 46]
BAWAH = list(range(47, 65))

LUAR_G = (1.2, 0.35, 6000)
lap = {}
lap['jangkrik'] = S.gema(S.jangkrik(DUR, n=7, seed=111), *LUAR_G)[:N]
lap['jangkrik_dalam'] = lpst(lap['jangkrik'], 1200)
lap['angin'] = S.angin(DUR, kuat=0.25, seed=112)
lap['angin2'] = S.angin(DUR, kuat=0.6, seed=113)
lap['daun'] = S.daun(DUR, kuat=0.25, seed=114)
lap['burung'] = S.gema(S.burung(DUR, n=9, seed=131), 0.9, 0.25, 7000)[:N]
lap['burung_dalam'] = lpst(lap['burung'], 1800)
lap['ruang'] = S.ruang(DUR, seed=115)
lap['ruang_gua'] = lpst(S.gema(S.ruang(DUR, seed=116), 2.2, 0.5, 1500)[:N], 700)
lap['api'] = S.obor(DUR, seed=133)
lap['kilas'] = lpst(lap['jangkrik'] * 0.6 + lap['angin'], 900)

lv = {k: {} for k in lap}
for no in KEBUN: lv['jangkrik'][no] = -19; lv['angin'][no] = -26; lv['daun'][no] = -32; lv['api'][no] = -44
for no in [4, 22]: lv['api'][no] = -36        # senthir dekat kamera
lv['jangkrik'][6] = -26; lv['angin'][6] = -22; lv['angin2'][6] = -32   # tiga kubur berkabut: jangkrik jarang, angin
lv['angin2'].update({21: -34, 22: -32})
lv['burung'][5] = -18; lv['angin'][5] = -28; lv['daun'][5] = -30       # pagi
for no in DALAM_MALAM: lv['jangkrik_dalam'][no] = -20; lv['ruang'][no] = -27; lv['api'][no] = -35
lv['api'][31] = -24                                                     # nyala senthir dekat
for no in KILAS_DALAM: lv['ruang'][no] = -30; lv['kilas'][no] = -26
lv['burung_dalam'][32] = -26
for no in KILAS_LUAR: lv['kilas'][no] = -24
lv['burung'][33] = -34; lv['angin'][33] = -30                           # senja menuju gubuk
for no in GUBUK: lv['ruang'][no] = -30; lv['api'][no] = -34; lv['jangkrik_dalam'][no] = -32
for no in LIANG: lv['angin'][no] = -30; lv['jangkrik'][no] = -32
for no in DAPUR: lv['ruang'][no] = -30; lv['api'][no] = -32; lv['jangkrik_dalam'][no] = -28
for no in BAWAH: lv['ruang_gua'][no] = -22
lv['ruang_gua'].update({62: -26, 63: -26, 64: -28})                     # menjelang akhir: hening mencekam
g = {k: per_shot(lv[k]) for k in lap}
# jangkrik langsung berhenti saat Ibu keluar sambil menangis? Tidak: suasana kebun tetap; hening dipakai di ruang bawah.
for no, ket in [(1, 'malam di kebun belakang: jangkrik, angin pelan, gemerisik daun nangka'),
                (2, 'kamar bersalin: nada ruang, desis senthir, jangkrik teredam di luar dinding gedek'),
                (3, 'kembali ke kebun malam: jangkrik, angin, desis senthir di tanah'),
                (5, 'pagi: kicau burung, angin pelan'), (6, 'tiga kubur berkabut: jangkrik jarang, angin lebih terasa'),
                (7, 'malam kebun: jangkrik, angin, daun (berlanjut sampai shot 29 kecuali kilas balik)'),
                (18, 'kilas balik (sepia): suara teredam seperti dari jauh'), (20, 'kilas balik makam: angin dan jangkrik teredam'),
                (30, 'emper malam: jangkrik teredam, desis senthir'), (31, 'nyala senthir dekat: api mendesis dan meletik'),
                (32, 'kilas balik pasangan muda: ruang teredam, burung samar di luar'),
                (33, 'senja menuju gubuk dukun: angin, burung sore jauh'), (34, 'dalam gubuk dukun: nada ruang, bara pedupaan'),
                (39, 'liang kubur: angin pelan dari atas'), (43, 'dapur: nada ruang, api tungku, jangkrik teredam'),
                (47, 'ruang bawah tanah: gema rendah tertutup, tetes air'),
                (62, 'wajah Ibu: ruang bawah makin hening')]:
    catat(A(no), 'suasana', ket)

# ── dengung dan nada tipis
dg = S.dengung(DUR, seed=161)
g_dg = amplop([(A(6), -120), (A(6) + 0.6, -32), (B(6), -32), (B(6) + 0.4, -120),
               (A(14), -120), (A(14) + 1.0, -36), (B(15), -34), (B(15) + 0.4, -120),
               (A(22) - 0.1, -120), (A(22) + 0.4, -30), (B(23), -30), (B(23) + 0.4, -120),
               (A(34), -120), (A(34) + 1.0, -32), (A(36), -28), (B(38), -26), (B(38) + 0.6, -36),
               (A(39), -32), (A(40), -27), (A(41), -24), (A(42), -22), (B(42), -22), (B(42) + 0.5, -120),
               (A(46), -120), (A(46) + 0.8, -32), (A(47), -30), (A(49), -27), (B(50), -28), (A(51), -26),
               (A(53), -24), (A(57), -22), (B(57), -20), (A(59), -26), (A(61), -22), (A(62), -20), (A(63), -18),
               (A(64), -14), (B(64) - 1.0, -12), (DUR, -120)])
lk = S.lengking(DUR, seed=171)
g_lk = amplop([(A(41), -120), (A(41) + 0.5, -40), (B(41), -40), (B(41) + 0.3, -120),
               (A(49), -120), (A(49) + 0.6, -40), (B(49), -40), (B(49) + 0.3, -120),
               (A(53), -120), (A(53) + 0.5, -38), (B(53), -38), (B(53) + 0.3, -120),
               (A(57), -120), (A(57) + 0.6, -36), (B(58), -36), (B(58) + 0.3, -120),
               (A(63), -120), (A(63) + 1.0, -36), (A(64), -32), (B(64) - 1.2, -26), (DUR, -120)])
for t, k in [(A(6), 'dengung rendah: untuk siapa kuburan itu?'), (A(14), 'dengung tipis saat Wawan menunjuk deretan kubur'),
             (A(22), 'dengung saat "Siapa bilang adikmu meninggal?"'), (A(34), 'dengung masuk di gubuk dukun, naik saat jabat tangan'),
             (A(40), 'dengung naik: kafan kecil masih bernapas'), (A(41), 'nada tipis melengking: tangan kecil dari celah papan'),
             (A(47), 'dengung di tangga ruang bawah'), (A(49), 'nada tipis di wajah anak yang tersorot'),
             (A(57), 'nada tipis dan dengung naik saat Ibu terlihat berdiri di belakang Wawan'),
             (A(63), 'dengung naik saat Ibu mulai tersenyum'), (A(64), 'dengung paling kuat dan nada melengking saat wajah berubah')]:
    catat(t, 'dengung', k)

# ── efek kejadian
fx = kosong()
def fxp(x, t, db, ket, gema=None):
    if gema: x = S.gema(x, *gema)
    taruh(fx, x, t, db); catat(t, 'efek', ket)
LUAR = (1.6, 0.35, 5000); JAUH = (2.2, 0.55, 2500); DLM = (0.5, 0.25, 6000); GUA = (2.0, 0.5, 3000)
def redam(x): return lpst(x, 900)

# cangkul: gali(t, 0,65) di Ep.tsx, mata cangkul menghantam tanah saat u = (t*0,65) mod 1 melewati 0,64
def hantaman(a, b):
    n = math.ceil(a * 0.65 - 0.64)
    while (n + 0.64) / 0.65 < b:
        tk = (n + 0.64) / 0.65
        if tk > a + 0.03: yield tk
        n += 1
for no, db, pan, gm, ket in [(3, -15, 0.2, LUAR, 'cangkul Pak Sastro menghantam tanah'),
                             (4, -7, 0.0, (0.9, 0.25, 6000), 'mata cangkul menghantam tanah berakar (dekat)'),
                             (7, -28, -0.2, JAUH, 'cangkul terdengar jauh di bawah nangka'),
                             (8, -23, 0.0, JAUH, 'cangkul makin dekat saat Wawan menembus rumpun pisang'),
                             (9, -17, -0.3, LUAR, 'cangkul di dalam lubang sepinggang')]:
    for tk in hantaman(A(no), B(no) - 0.05):
        taruh(fx, S.gema(cangkul(1.0, pan), *gm), tk, db)
        taruh(fx, S.gema(tanah_tuang(0.6, 0.6, pan + 0.2), *gm), tk + 0.35, db - 8)
    catat(A(no) + 0.05, 'efek', ket + ' (tiap ayunan, ±1,5 detik sekali) dan tanah terlempar')
# 11. menimbun lubang: tanah dilempar tiap ayunan, gumpal berjatuhan terus (partikel tutup 1,6 kali per detik)
for tk in hantaman(A(11), B(11)):
    taruh(fx, S.gema(S.gesek(0.35, None, 300, 1800, 0.8, 0.1), *LUAR), tk - 0.1, -18)
k = 0
while A(11) + 0.1 + k / 1.6 < B(11) - 0.2:
    taruh(fx, S.gema(tanah_tuang(0.55, 0.7, 0.15), *LUAR), A(11) + 0.1 + k / 1.6, -20); k += 1
catat(A(11) + 0.1, 'efek', 'Pak Sastro buru-buru menimbun lubang: tanah dikeruk dan dijatuhkan berulang')
# langkah (rumus fase langkah tokoh.tsx: kaki menapak tiap u = n/2)
for no, tl, db, ket, gm in [(8, [0.447, 1.002, 1.557], -18, 'langkah Wawan di tanah kebun', LUAR),
                            (14, [0.855], -26, 'langkah Pak Sastro di antara kubur (jauh)', JAUH),
                            (33, [1.005], -32, 'langkah pasangan di jalan senja (sangat jauh)', JAUH)]:
    for x in tl: taruh(fx, S.gema(S.langkah_tanah(0.9, 0.9, 0.0), *gm), A(no) + x - 0.01, db)
    catat(A(no) + tl[0], 'efek', ket)
for x in [0.855]: taruh(fx, redam(S.gema(S.langkah_tanah(0.9, 0.9, 0.0), *JAUH)), A(20) + x, -24)
catat(A(20) + 0.855, 'efek', 'langkah Pak Sastro membawa kafan (kilas balik, teredam)')
fxp(S.kain(D(8), 0.6, 900, 5000, 0.0, kibar=1.2), A(8), -24, 'daun pisang tersibak Wawan')
fxp(S.derit(0.9, 80, 120, 0.6, 400, 1500, -0.4, seed=51), A(7) + 0.05, -26, 'pintu belakang berderit pelan', LUAR)
# 24. pintu terbuka (bukaR 0 ke 1 sepanjang shot) dan cahaya tumpah
fxp(S.derit(D(24) * 0.85, 70, 140, 0.9, 350, 1600, 0.4, seed=52), A(24) + 0.05, -17, 'pintu belakang terbuka tiba-tiba, engsel berderit', LUAR)
fxp(S.ketuk_kayu(0.8, 210, 0.4), A(24) + D(24) * 0.9, -22, 'daun pintu membentur dinding', LUAR)
# 25-27. Ibu menangis
fxp(isak(D(25) - 0.2, 4, 0.7, -0.2), A(25) + 0.15, -26, 'isak tangis Ibu saat keluar rumah')
fxp(S.kain(0.8, 0.7, 900, 5000, 0.1), A(26) + 0.2, -22, 'Ibu menarik lengan baju Pak Sastro')
fxp(isak(D(27), 2, 0.6, 0.0), A(27) + 0.4, -30, 'isak Ibu (sela kalimat)')
# 16 dan 21 menoleh/menggeleng: kain halus
fxp(S.kain(D(21) - 0.3, 0.5, 900, 4000, 0.0), A(21) + 0.15, -32, 'Pak Sastro menggeleng (desir kain)')
# 2. kamar bersalin: bayi bernapas pelan
for k in range(int(D(2) / 1.1)):
    taruh(fx, S.napas(0.5, 1.0), A(2) + 0.2 + k * 1.1, -36)
catat(A(2) + 0.2, 'efek', 'napas bayi dalam bedong, pelan')
# 5. pagi: anak berlari di halaman
for k in range(int(D(5) / 0.32)):
    taruh(fx, S.gema(S.langkah_tanah(0.5, 0.4, -0.3 + 0.6 * k * 0.32 / D(5)), *LUAR), A(5) + 0.2 + k * 0.32, -30)
catat(A(5) + 0.2, 'efek', 'langkah kecil anak-anak berlari di halaman')
# 31. nyala senthir dekat: letik
for k in range(4): taruh(fx, S.ketuk_kayu(0.3, 2400, 0.1), A(31) + 0.3 + k * 0.45 + 0.1 * rng.random(), -34)
catat(A(31) + 0.3, 'efek', 'sumbu senthir meletik')
# 36. jabat tangan perjanjian
fxp(S.kain(0.7, 0.7, 700, 4000, 0.0), A(36) + 0.3, -24, 'tangan dukun dan Pak Sastro bertemu (desir kain)')
fxp(S.dentum(0.7), A(36) + 0.6, -20, 'hentakan rendah pelan: perjanjian disepakati', (2.5, 0.4, 1500))
fxp(S.kain(0.8, 0.6, 700, 4000, 0.0), A(37) + 0.1, -28, 'dukun melepas tangan')
# 40. kafan bernapas: dada naik saat sin(2,2 t) naik
for tk in [x for x in [(math.pi / 2 + 2 * math.pi * n) / 2.2 - 0.7 for n in range(200)] if A(40) < x < B(40) - 0.5]:
    taruh(fx, S.napas(1.1, 1.0), tk, -30)
catat(A(40) + 0.1, 'efek', 'napas pelan dari balik kafan (ikut naik-turun kain)')
# 41. tangan menjulur dari celah papan (keluarR 0 ke 1)
fxp(S.derit(D(41) * 0.8, 60, 95, 0.7, 300, 1200, 0.0, seed=53), A(41) + 0.1, -24, 'papan berderit saat tangan kecil menjulur', DLM)
fxp(S.kain(D(41) * 0.8, 0.5, 600, 3000, 0.0), A(41) + 0.15, -30, 'tanah berjatuhan dari celah')
# 42. penampang: gemuruh tanah turun
fxp(redam(S.angin(D(42), 0.7, seed=117)), A(42), -26, 'gemuruh tanah rendah saat kamera turun ke ruang bawah rumah')
# 43. Wawan berlari masuk dapur (satu tapak lari di 0,898 detik)
fxp(S.gema(S.langkah_tanah(1.0, 1.3, -0.2), *DLM), A(43) + 0.898, -14, 'langkah lari Wawan masuk dapur')
fxp(S.gema(S.langkah_tanah(0.8, 1.0, 0.2), *DLM), A(43) + 0.898 + 0.37, -18, 'langkah berikutnya, berhenti')
fxp(S.kain(D(43) * 0.7, 0.6, 700, 4500, 0.0, kibar=2.5), A(43) + 0.2, -26, 'baju Wawan berkibar saat lari')
# 44. mengungkit dengan linggis: lengan 16*sin(3t), linggis menekan tiap puncak
for tk in [x for x in [(math.pi / 2 + 2 * math.pi * n) / 3 for n in range(200)] if A(44) + 0.1 < x < B(44)]:
    taruh(fx, S.gema(S.derit(0.5, 110, 160, 0.7, 500, 2200, 0.1, seed=54), *DLM), tk - 0.25, -22)
catat(A(44) + 0.1, 'efek', 'linggis menekan papan, kayu berderit tiap dorongan')
# 45. paku berkarat tercabut, papan terangkat (ungkitR 0 ke 1)
fxp(S.derit(D(45) * 0.9, 50, 110, 0.9, 300, 1400, 0.0, seed=55), A(45) + 0.05, -16, 'papan lantai berderit terungkit', DLM)
fxp(paku(0.55, 0.9, 0.2), A(45) + D(45) * 0.35, -18, 'paku berkarat tercabut (decit logam)', DLM)
fxp(paku(0.45, 0.8, -0.2), A(45) + D(45) * 0.62, -20, 'paku kedua tercabut', DLM)
fxp(S.ketuk_kayu(0.9, 330, 0.0), A(45) + D(45) * 0.95, -14, 'papan terlepas', DLM)
# 46. papan diletakkan, udara dingin naik dari lubang
fxp(S.gedebuk(0.9, 120, 0.3), A(46) + 0.12, -18, 'papan diletakkan di lantai', DLM)
fxp(S.desir_naik(D(46) * 0.6, 0.6), A(46) + 0.5, -30, 'udara dingin berhembus dari lubang')
# 47. menuruni tangga: dua tapak (fase tl*0,5)
for x in [0.803, 1.803]:
    taruh(fx, S.gema(S.derit(0.35, 90, 70, 0.8, 300, 1300, 0.0, seed=int(x * 10)), *GUA), A(47) + x - 0.05, -18)
    taruh(fx, S.gema(S.ketuk_kayu(0.7, 260, 0.0), *GUA), A(47) + x, -20)
catat(A(47) + 0.8, 'efek', 'anak tangga kayu berderit tiap pijakan Wawan')
# 47-64. ruang bawah: tetes air jarang
tk = A(47) + 0.7
while tk < A(62):
    taruh(fx, S.gema(tetes(0.5, None, rng.uniform(-0.6, 0.6)), *GUA), tk, -30); tk += rng.uniform(1.6, 3.2)
catat(A(47) + 0.7, 'efek', 'tetes air jatuh di ruang bawah tanah (tiap 2-3 detik)')
# 50. senter dinyalakan (on = sm((p-0,25)*6))
fxp(klik(0.9, 0.1), A(50) + 0.25 * D(50), -14, 'saklar senter diklik, sorot menyala')
# 52. anak tengah berdiri (berdiriR)
fxp(S.kain(D(52) * 0.7, 0.6, 700, 4000, 0.0), A(52) + 0.15, -26, 'anak berdiri, tikar pandan berkeresek')
fxp(S.gesek(D(52) * 0.6, None, 1500, 5000, 0.4, 0.0), A(52) + 0.2, -32, 'tikar pandan bergesek')
# 54. Wawan gemetar: napas pendek cepat
for k in range(4): taruh(fx, S.napas(0.28, 1.0), A(54) + 0.2 + k * 0.42, -28)
catat(A(54) + 0.2, 'efek', 'napas Wawan pendek dan gemetar')
# 56. anak menunjuk
fxp(S.kain(0.5, 0.8, 1000, 6000, 0.0), A(56) + 0.05, -24, 'lengan anak terayun menunjuk')
# 59. Pak Sastro muncul di mulut lubang
fxp(S.gema(S.gedebuk(0.8, 110, 0.0), *GUA), A(59) + 0.15, -20, 'langkah berat Pak Sastro di anak tangga atas')
fxp(S.gema(S.derit(0.7, 70, 100, 0.8, 300, 1200, 0.0, seed=58), *GUA), A(59) + 0.25, -20, 'tangga berderit di bawah Pak Sastro')
# 61. "Namun terlambat": Wawan berbalik, sorot senter menyapu
fxp(S.kain(0.45, 1.0, 900, 6000, -0.3), A(61) + 0.02, -18, 'Wawan berbalik cepat, sorot senter menyapu')
# 63-64. wajah Ibu: senyum lalu berubah
fxp(S.desir_naik(D(63) - 0.1, 0.8), A(63) + 0.05, -22, 'desir naik saat Ibu perlahan tersenyum')
fxp(S.dentum(1.0), A(64) + 0.03, -9, 'hentakan rendah saat wajah mulai berubah', (3.0, 0.4, 1500))
tk = A(64) + 0.4
while tk < B(64) - 0.8:
    taruh(fx, S.gema(retak(0.8, rng.uniform(-0.5, 0.5)), *GUA), tk, -24 + 6 * (tk - A(64)) / D(64)); tk += rng.uniform(0.25, 0.6)
catat(A(64) + 0.4, 'efek', 'kulit wajah retak sedikit demi sedikit, makin rapat dan keras')

# ── ducking di bawah voice over
vo, vsr = sf.read(f'{REPO}/public/vo/sastro.wav'); vo = vo if vo.ndim == 1 else vo.mean(1)
vo = signal.resample_poly(vo, SR, vsr) if vsr != SR else vo; vo = np.pad(vo, (0, max(0, N - len(vo))))[:N]
rms = np.sqrt(S.halus(vo ** 2, 0.03) + 1e-12); db = 20 * np.log10(rms / (rms.max() + 1e-12))
aktif = np.clip((db + 42) / 14, 0, 1)
att, rel = math.exp(-1 / (0.04 * SR)), math.exp(-1 / (0.35 * SR))
y = np.maximum(signal.lfilter([1 - rel], [1, -rel], aktif), signal.lfilter([1 - att], [1, -att], aktif))
duck = y[:, None]; dk = lambda dbmax: 10 ** (-dbmax * duck / 20)

suasana = sum(lap[k] * g[k] for k in lap) * dk(9)
nada = (dg * g_dg + lk * g_lk) * dk(5)
latar = suasana + nada + fx * dk(2)
latar *= amplop([(0, -60), (0.3, 0), (DUR - 1.4, 0), (DUR, -60)])

os.makedirs(OUT, exist_ok=True)
sf.write(f'{OUT}/latar_sastro.wav', latar.astype(np.float32), SR, subtype='FLOAT')
sf.write(f'{OUT}/vo_48k.wav', np.stack([vo, vo], 1).astype(np.float32), SR, subtype='FLOAT')
daftar.sort()
json.dump(daftar, open(f'{OUT}/daftar.json', 'w'), ensure_ascii=False, indent=0)
print(len(daftar), 'catatan; puncak latar', float(np.abs(latar).max()), 'durasi', DUR)
