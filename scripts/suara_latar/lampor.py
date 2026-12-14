"""Suara latar video Lampor (seluruh 2:27): suasana per adegan + efek tepat di detik kejadian, lalu dicampur di bawah
voice over. Waktu shot dihitung dari waktu.ts dan Ep.tsx (sama dengan rentangShot di Cerita.tsx); waktu kejadian dari
rumus gerak di kode set (Ep.tsx, dekat.tsx, sosok.tsx). Semua suara disintesis baru oleh sintesis.py, tanpa sampel luar.

Pakai:  python3 lampor.py <folder remotion> <folder keluaran>
Hasil:  latar_lampor.wav (suara latar saja, sudah di-duck), daftar.json (daftar suara per detik), vo_48k.wav"""
import math, sys, os, json
import numpy as np, soundfile as sf
from scipy import signal
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sintesis as S
from waktu_shot import baca

REPO = sys.argv[1] if len(sys.argv) > 1 else 'remotion'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'out/suara_latar'
T, SHOT, AKHIR = baca(f'{REPO}/src/studio/lampor/waktu.ts', f'{REPO}/src/studio/lampor/Ep.tsx')
sh = {s['no']: s for s in SHOT}
A = lambda no: sh[no]['a']; B = lambda no: sh[no]['b_']
SR = S.SR; N = S.n_(AKHIR); DUR = AKHIR
fade = lambda no: (0.8 if 'FADE' in sh[no]['cam'].upper() else 0.2) if no in sh else 0.2

def kosong(): return np.zeros((N, 2))
def taruh(bus, x, t0, db=0.0):
    s = S.n_(t0); e = min(N, s + len(x))
    if s < 0: x = x[-s:]; s = 0
    if e > s: bus[s:e] += x[:e - s] * 10 ** (db / 20)
def amplop(titik):
    t = np.arange(N) / SR; titik = sorted(titik)
    d = np.interp(t, [p[0] for p in titik], [p[1] for p in titik], left=-120, right=-120); return (10 ** (d / 20))[:, None]
def per_shot(tingkat, diam=-120):
    """tingkat {no shot: dB}; shot yang tidak disebut = diam. Pergantian mengikuti crossfade antar shot."""
    pts = []
    for s in SHOT:
        no = s['no']; lv = tingkat.get(no, diam)
        xi = fade(no) / 2 if no > 1 else 0; xo = fade(no + 1) / 2 if no < len(SHOT) else 0
        pts += [(s['a'] + xi, lv), (s['b_'] - xo, lv)]
    return amplop(pts)
def rentang(a, b, lv): return {i: lv for i in range(a, b + 1)}

daftar = []
def catat(t, lap, ket): daftar.append((round(t, 2), lap, ket))

# ── jenis adegan (dari pal dan isi tiap set)
PAGI_LUAR = [1, 2, 7, 8, 9, 10, 12, 13, 19, 20, 21, 22, 23, 44, 45]
PAGI_DALAM = [3, 4, 5, 6]
SAWAH = [11, 14, 15, 16, 17, 18]
MALAM_DALAM = [28, 29, 48, 49]
MALAM_LUAR = [24, 25, 26, 27] + list(range(30, 44)) + [46, 47, 50, 51, 52, 53]

# ── lapisan suasana (dibuat sepanjang video, dinyalakan per adegan)
LUAR_G = (1.2, 0.35, 6000)
lap = {}
lap['jangkrik'] = S.gema(S.jangkrik(DUR, n=7, seed=11), *LUAR_G)[:N]
lap['jangkrik_dalam'] = np.stack([S.lp(lap['jangkrik'][:, c], 1200) for c in range(2)], axis=1)
lap['kodok'] = S.gema(S.kodok(DUR, seed=32), 1.6, 0.4, 4000)[:N]
lap['angin'] = S.angin(DUR, kuat=0.25, seed=12)
lap['angin2'] = S.angin(DUR, kuat=0.6, seed=13)
lap['daun'] = S.daun(DUR, kuat=0.25, seed=14)
lap['burung'] = S.gema(S.burung(DUR, n=9, seed=31), 0.9, 0.25, 7000)[:N]
lap['burung_dalam'] = np.stack([S.lp(lap['burung'][:, c], 1800) for c in range(2)], axis=1)
lap['ruang'] = S.ruang(DUR, seed=15)
lap['obor'] = S.obor(DUR, seed=33)
lap['ramai'] = S.gema(S.keramaian(DUR, seed=34), 1.0, 0.4, 3000)[:N]

lv = {k: {} for k in lap}
for no in PAGI_LUAR: lv['burung'][no] = -20; lv['angin'][no] = -24; lv['daun'][no] = -28
lv['burung'][1] = -24  # subuh: burung belum banyak
for no in PAGI_DALAM: lv['burung_dalam'][no] = -24; lv['ruang'][no] = -28
for no in [1, 2, 7, 44]: lv['ramai'][no] = -36  # warga berkumpul di kejauhan
lv['ramai'][7] = -32
for no in SAWAH: lv['angin'][no] = -28
lv['jangkrik'].update({11: -20}); lv['kodok'].update({11: -22})
# "berjalan tanpa suara": kodok dan jangkrik diam sejak rombongan terlihat (shot 14)
lv['obor'].update({14: -40, 15: -32, 16: -18, 17: -26, 18: -30, 24: -42, 25: -26, 26: -22})
for no in MALAM_LUAR: lv['jangkrik'][no] = -18; lv['angin'][no] = -26; lv['daun'][no] = -34
for no in range(34, 44): lv['jangkrik'].pop(no, None)  # perempuan muncul: jangkrik berhenti
lv['jangkrik'][46] = -24; lv['jangkrik'][52] = -30; lv['jangkrik'][53] = -20
lv['angin'].update({30: -22, 34: -24, 40: -22, 41: -22, 42: -22, 43: -24, 46: -22})
lv['angin2'].update({30: -30, 40: -27, 41: -26, 42: -25, 46: -32})
for no in MALAM_DALAM: lv['jangkrik_dalam'][no] = -24; lv['ruang'][no] = -30; lv['angin'][no] = -50
lv['daun'].update({no: -120 for no in MALAM_DALAM + [34, 35, 36, 37, 38, 39]})
g = {k: per_shot(lv[k]) for k in lap}
# kodok dan jangkrik sawah langsung diam di awal shot 14 (bukan crossfade biasa)
g['jangkrik'] *= amplop([(0, 0), (A(14) - 0.02, 0), (A(14) + 0.3, -120), (B(18), -120), (B(18) + 0.01, 0), (DUR, 0)])
for no, ket in [(1, 'subuh di desa: kicau burung jarang, angin pelan, gumam warga berdatangan jauh'),
                (3, 'dalam rumah pagi: nada ruang, kicau burung teredam di luar dinding'),
                (7, 'halaman pagi: burung, angin, gumam warga berkerumun'),
                (11, 'kilas balik sawah malam: jangkrik, kodok, angin'),
                (14, 'rombongan terlihat: kodok dan jangkrik diam mendadak ("tanpa suara"), tinggal angin dan api obor'),
                (19, 'kembali ke pagi: burung dan angin'), (24, 'malam: jangkrik, angin pelan, api obor rombongan lewat'),
                (27, 'malam desa: jangkrik, angin pelan, gemerisik daun'), (28, 'dalam rumah malam: jangkrik teredam, desis api teplok'),
                (30, 'kembali ke luar: jangkrik dan angin'), (34, 'perempuan terlihat: jangkrik berhenti mendadak'),
                (40, 'keranda melayang: angin sedikit lebih kencang (suasana mencekam)'), (44, 'pagi: burung, angin, gumam warga di pos ronda'),
                (46, 'malam berkabut: jangkrik jarang, angin'), (48, 'dalam rumah Pak Kades: nada ruang, desis teplok'),
                (50, 'beranda malam: jangkrik, angin'), (53, 'penutup: jangkrik dan angin, memudar sampai akhir')]:
    catat(A(no), 'suasana', ket)

# ── dengung dan nada tipis
dg = S.dengung(DUR, seed=16)
g_dg = amplop([(A(14), -120), (A(14) + 0.6, -32), (A(16), -28), (A(18), -24), (B(18) - 0.2, -18), (B(18) + 0.4, -120),
               (A(20) - 0.1, -120), (A(20) + 0.6, -36), (B(23), -36), (B(23) + 0.3, -120),
               (A(24) - 0.1, -120), (A(24) + 0.8, -30), (A(26), -24), (B(26), -22), (B(26) + 0.6, -120),
               (A(30), -120), (A(30) + 1.5, -34), (A(34) - 0.1, -31), (A(34) + 0.6, -24), (A(37), -21), (A(40), -18),
               (A(42), -16), (B(42) - 0.4, -14), (A(43) + 0.3, -20), (B(43), -26), (B(43) + 0.6, -120),
               (A(46), -120), (A(46) + 1.0, -32), (A(48), -28), (A(49), -22), (B(49), -24), (A(50), -32), (B(51), -30),
               (A(52), -22), (B(52), -18), (A(53) + 1.0, -26), (DUR, -120)])
lk = S.lengking(DUR, seed=17)
g_lk = amplop([(A(26), -120), (A(26) + 0.6, -38), (B(26), -38), (B(26) + 0.3, -120),
               (A(36) + 0.8, -120), (A(37), -40), (A(37) + 0.8, -33), (B(37) - 0.6, -33), (B(37) + 0.4, -120),
               (A(49), -120), (A(49) + 0.8, -38), (B(49), -38), (B(49) + 0.3, -120)])
for t, k in [(A(14), 'dengung rendah masuk saat rombongan berkafan muncul'), (A(18), 'dengung naik saat keranda melayang'),
             (A(20), 'dengung tipis saat Mbah bergumam "Lampor"'), (A(24), 'dengung saat bayang rombongan lewat'),
             (A(26), 'nada tipis melengking saat pengiring menoleh'), (A(30), 'dengung pelan (kentongan berayun sendiri)'),
             (A(34), 'dengung naik saat perempuan berdiri di jalan'), (A(37), 'nada tipis melengking di wajah pucat perempuan'),
             (B(42) - 0.4, 'dengung paling kuat saat kain keranda tersingkap'), (A(46), 'dengung kembali di jalan berkabut'),
             (A(49), 'nada tipis saat bayang kaki di celah pintu'), (A(52), 'dengung naik saat tangan mengetuk pintu')]:
    catat(t, 'dengung', k)

# ── efek kejadian
fx = kosong()
def fxp(x, t, db, ket, gema=None):
    if gema: x = S.gema(x, *gema)
    taruh(fx, x, t, db); catat(t, 'efek', ket)
LUAR = (1.8, 0.4, 5000); JAUH = (2.4, 0.6, 2500); DLM = (0.5, 0.25, 6000); PAGI = (0.9, 0.25, 6000)
def puncak_sin(w, fase0, a, b, step=2 * math.pi):
    """semua t di (a, b) dengan w*t + fase0 = pi/2 + n*step"""
    out = []; n = math.ceil((w * a + fase0 - math.pi / 2) / step)
    while True:
        t = (math.pi / 2 + n * step - fase0) / w
        if t >= b: return out
        if t > a: out.append(t)
        n += 1
def langkah(t0, dur, v, s, panjang, r, x0, ket, db, berat=1.0, gema=(0.9, 0.2, 5000), pjauh=False):
    """kaki menapak tiap u = n/2, u = jarak/(s*panjang) + r*0,37 (sosok.tsx)"""
    k = v / (s * panjang)
    for m in range(1, 60):
        tl = (m * 0.5 - r * 0.37) / k
        if tl >= dur: break
        if tl > 0:
            x = x0 + v * tl; pan = float(np.clip((x - 540) / 540, -0.9, 0.9))
            fxp(S.langkah_tanah(1.0, berat, pan), t0 + tl - 0.01, db if 0 < x < 1080 or pjauh else db - 6, ket, gema)
R19 = 0.7612575951832241          # R(1, 9): seed Jamin
PJ_LARI, PJ_JALAN = 1376.996034388341, 716.7945909193343  # panjangLari / panjangJalan tokoh 'jamin' (sosok.tsx)

# 2. warga mengetuk pintu: lengan maju saat sin(7t) = 1
for tk in puncak_sin(7, 0, A(2) + 0.05, B(2) - 0.1):
    fxp(S.ketuk_kayu(0.9, 300, -0.45), tk, -20, 'warga mengetuk pintu rumah kosong', PAGI)
# 3. pintu didorong dari luar: daun pintu bergetar 2+3|sin(13t)| kali kuat dorong (0,9 turun ke 0,3), tertahan palang
for tk in puncak_sin(13, 0, A(3) + 0.05, B(3) - 0.05, math.pi):
    p = (tk - A(3)) / (B(3) - A(3)); kuat = 0.9 + (0.3 - 0.9) * p
    taruh(fx, S.gema(S.ketuk_kayu(0.9, 190, 0.05), *DLM), tk, -16 + 20 * math.log10(kuat))
catat(A(3) + 0.1, 'efek', 'daun pintu didorong dari luar, berderak tertahan palang (makin lemah)')
# 6. napas bayi: dada naik selama cos(2,1t) > 0
for tk in puncak_sin(2.1, math.pi / 2, A(6) - 0.5, B(6)):
    ta = tk - math.pi / 2 / 2.1
    taruh(fx, S.napas(math.pi / 2.1 * 0.9, 1.0), max(ta, A(6) + 0.1), -34)
catat(A(6), 'efek', 'napas bayi tidur, pelan dan teratur (ikut naik-turun dada)')
# 8. Jamin berjalan menembus kerumunan
langkah(A(8), B(8) - A(8), 150, 0.36, PJ_JALAN, R19, 160, 'langkah Jamin di halaman tanah', -22, 0.8, PAGI)
# 14-15. rombongan berkafan: tidak ada langkah, hanya kafan menyapu rumput
fxp(S.kain(B(15) - A(15), 0.7, 700, 5000, 0.0), A(15), -24, 'ujung kafan menyapu rumput pematang (tanpa langkah kaki)')
# 16. obor dekat
catat(A(16), 'efek', 'api obor berkobar dan meletik dekat kamera')
# 17. keranda dipikul: bambu berderit
fxp(S.derit(1.0, 70, 110, 0.8, 300, 1300, -0.2, seed=41), A(17) + 0.2, -22, 'pikulan keranda bambu berderit', LUAR)
# 18. keranda terangkat sendiri
fxp(S.desir_naik(B(18) - A(18) - 0.3, 0.8), A(18) + 0.1, -22, 'desir udara saat keranda terangkat sendiri')
fxp(S.derit(1.4, 50, 85, 0.8, 250, 1100, 0.0, seed=42), A(18) + 0.5, -20, 'keranda berderit di udara', LUAR)
# 19. Mbah bangkit (p 0,35 sampai 0,75) bertumpu tongkat dari lincak bambu
d19 = B(19) - A(19)
fxp(S.ketuk_kayu(0.8, 420, -0.4), A(19) + 0.35 * d19, -22, 'tongkat Mbah Wiryo menumpu lantai teras', PAGI)
fxp(S.derit(0.4 * d19, 90, 140, 0.8, 400, 1500, -0.4, seed=43), A(19) + 0.36 * d19, -22, 'lincak bambu berderit saat Mbah bangkit', PAGI)
fxp(S.kain(0.4 * d19, 0.6, pan=-0.4), A(19) + 0.37 * d19, -28, 'kain baju Mbah bergesek')
# 25. rombongan berhenti (geser berhenti di p = 0,625)
fxp(S.kain(0.6, 0.6, 500, 3000, 0.2), A(25) + 0.625 * (B(25) - A(25)) - 0.4, -28, 'kafan rombongan berhenti berdesir')
# 26. pengiring menoleh
fxp(S.kain(B(26) - A(26) - 0.2, 0.7, 700, 4000, -0.1), A(26) + 0.1, -24, 'tudung kafan bergesek saat pengiring menoleh')

# 27. warga mengunci rumah (narasi): pintu dan daun jendela ditutup di kejauhan
fxp(S.gedebuk(0.8, 100, -0.6), A(27) + 0.5, -24, 'pintu rumah ditutup di kejauhan (kiri)', JAUH)
fxp(S.ketuk_kayu(0.8, 520, 0.5), A(27) + 1.25, -26, 'daun jendela kayu dirapatkan (kanan)', JAUH)
fxp(S.gedebuk(0.8, 110, 0.25), A(27) + 1.9, -27, 'pintu lain ditutup, lebih jauh', JAUH)
# 28. palang bergerak linear sepanjang shot, menapak di cagak tepat di akhir shot
d28 = B(28) - A(28)
fxp(S.gesek(d28 - 0.08, lambda u: np.clip(u / 0.15, 0, 1) * (0.7 + 0.3 * np.sin(np.pi * u)), 250, 1400, 0.8, 0.1), A(28) + 0.04, -14,
    'palang kayu diangkat dan digeser ke cagak', DLM)
fxp(S.gedebuk(1.0, 130, 0.1), B(28) - 0.03, -11, 'palang menapak di cagak: "tok" kayu berat', DLM)
# 29. bandul jam 14*sin(pi*t): detak di tiap ujung ayunan (t = n + 0,5)
for i, tk in enumerate([k + 0.5 for k in range(int(A(29)), int(B(29)) + 1) if A(29) + 0.1 < k + 0.5 < B(29) - 0.05]):
    fxp(S.detak(i % 2 == 1, 0.8), tk, -20, 'detak jam dinding' + (' (tok)' if i % 2 else ' (tik)'), DLM)
# 30. kentongan berayun sendiri, ay = 10*sin(9t)
fxp(S.derit(B(30) - A(30) - 0.3, 140, 210, 0.7, 600, 2200, 0.25, seed=21), A(30) + 0.15, -27, 'tali kentongan berderit', JAUH)
for j, tk in enumerate(puncak_sin(9, 0, A(30) + 0.1, B(30) - 0.1, math.pi)):
    taruh(fx, S.gema(S.ketuk_kayu(0.5 if j % 2 else 0.3, 430, 0.25), *JAUH), tk, -26)
catat(A(30) + 0.2, 'efek', 'kentongan beradu pelan dengan tiang tiap ujung ayunan (±0,35 detik sekali)')
# 31. kentongan dipukul: pukul = tl*1,32 + 0,15, puncak saat sin(2pi*pukul - 1,2) = 1
for n in range(4):
    tl = ((math.pi / 2 + 1.2) / (2 * math.pi) + n - 0.15) / 1.32
    if tl < B(31) - A(31):
        fxp(S.kentongan(1.0), A(31) + tl - 0.005, -8, f'kentongan dipukul ({n + 1}), gema ke seluruh kampung', LUAR)
# 32-33
fxp(S.derit(2.0, 260, 330, 0.5, 1500, 3500, -0.3, seed=22), A(32) + 0.6, -32, 'kawat teplok di pos ronda berderit pelan', LUAR)
d33 = 0.6 * (B(33) - A(33))
fxp(S.derit(d33, 85, 150, 0.9, 400, 1500, -0.2, seed=23), A(33) + 0.02, -18, 'lantai papan pos ronda berderit saat Jamin bangkit', LUAR)
fxp(S.kain(d33 + 0.1, 0.8, pan=-0.2), A(33) + 0.05, -22, 'sarung bergesek')
fxp(S.ketuk_kayu(0.7, 300, -0.2), A(33) + d33 - 0.02, -22, 'pentung menyentuh tiang', LUAR)
# 36-43
fxp(S.kain(B(36) - A(36) - 0.4, 0.6, 900, 4500, 0.1), A(36) + 0.2, -27, 'rambut dan kebaya bergesek pelan saat menoleh')
fxp(S.kain(0.5 * (B(40) - A(40)), 1.0, 1000, 6000, -0.2), A(40) + 0.05, -20, 'lengan perempuan terayun menunjuk (desir kain)')
fxp(S.derit(1.6, 55, 95, 0.8, 250, 1100, 0.3, seed=24), A(40) + 0.6, -19, 'keranda bambu berderit pelan di udara', LUAR)
fxp(S.kain(B(41) - A(41), 0.7, 500, 3500, 0.0, kibar=1.3), A(41), -23, 'kain penutup keranda berkibar')
fxp(S.derit(1.4, 50, 80, 0.8, 250, 1000, 0.0, seed=25), A(41) + 0.7, -19, 'keranda berderit lagi', LUAR)
d42 = 0.8 * (B(42) - A(42))
fxp(S.kain(d42, 0.9, 500, 3500, 0.0), A(42) + 0.05, -19, 'kain keranda tersingkap perlahan')
fxp(S.desir_naik(d42 - 0.4, 0.8), A(42) + 0.4, -22, 'desir naik menjelang kain terbuka')
fxp(S.dentum(1.0), A(42) + d42, -8, 'hentakan rendah saat kain terbuka penuh', (3.0, 0.4, 1500))
langkah(A(43), B(43) - A(43), 560, 0.42, PJ_LARI, R19, -120, 'langkah lari Jamin', -13, 1.2)
fxp(S.kain(B(43) - A(43), 0.6, 600, 4000, 0.0, kibar=3.5), A(43), -25, 'sarung Jamin berkibar saat lari')
# 44-45 pagi: tidak ada kejadian bersuara selain suasana
# 46. sosok samar berjalan di ujung jalan (gerak jalan, laju 0,5, tanpa jarak): u = t*0,95*0,5 + R(1,9)*0,37
for m in range(1, 400):
    tk = (m * 0.5 - R19 * 0.37) / (0.95 * 0.5)
    if tk >= B(46) - 0.05: break
    if tk > A(46) + 0.1: taruh(fx, S.gema(S.langkah_tanah(0.6, 0.6, 0.0), *JAUH), tk, -34)
catat(A(46) + 0.2, 'efek', 'langkah samar di ujung jalan berkabut, bergema jauh')
# 49. daun pintu bergetar (dorong 0,35 tetap): getar tiap puncak |sin(13t)|
for tk in puncak_sin(13, 0, A(49) + 0.05, B(49) - 0.05, math.pi):
    taruh(fx, S.gema(S.ketuk_kayu(0.9, 190, 0.0), *DLM), tk, -24)
catat(A(49) + 0.1, 'efek', 'daun pintu bergetar pelan tertahan palang')
# 52. tangan mengetuk dari luar: ketuk = tl*1,6, menyentuh pintu saat sin(2pi*ketuk) = 1
for j, tk in enumerate(puncak_sin(2 * math.pi * 1.6, 0, 0, B(52) - A(52) - 0.05)):
    fxp(S.ketuk_kayu(1.0, 240, 0.1), A(52) + tk, -9, f'tangan kurus mengetuk pintu ({j + 1})', (0.7, 0.3, 5000))

# ── ducking di bawah voice over: suasana turun hingga 9 dB, dengung 5 dB, efek 2 dB
vo, vsr = sf.read(f'{REPO}/public/vo/lampor.wav'); vo = vo if vo.ndim == 1 else vo.mean(1)
vo = signal.resample_poly(vo, SR, vsr); vo = np.pad(vo, (0, max(0, N - len(vo))))[:N]
rms = np.sqrt(S.halus(vo ** 2, 0.03) + 1e-12); db = 20 * np.log10(rms / (rms.max() + 1e-12))
aktif = np.clip((db + 42) / 14, 0, 1)
att, rel = math.exp(-1 / (0.04 * SR)), math.exp(-1 / (0.35 * SR))
y = np.maximum(signal.lfilter([1 - rel], [1, -rel], aktif), signal.lfilter([1 - att], [1, -att], aktif))
duck = y[:, None]; dk = lambda dbmax: 10 ** (-dbmax * duck / 20)

suasana = sum(lap[k] * g[k] for k in lap) * dk(9)
nada = (dg * g_dg + lk * g_lk) * dk(5)
latar = suasana + nada + fx * dk(2)
latar *= amplop([(0, -60), (0.3, 0), (DUR - 1.4, 0), (DUR, -60)])  # masuk pelan di awal, memudar di ekor

os.makedirs(OUT, exist_ok=True)
sf.write(f'{OUT}/latar_lampor.wav', latar.astype(np.float32), SR, subtype='FLOAT')
sf.write(f'{OUT}/vo_48k.wav', np.stack([vo, vo], 1).astype(np.float32), SR, subtype='FLOAT')
daftar.sort()
json.dump(daftar, open(f'{OUT}/daftar.json', 'w'), ensure_ascii=False, indent=0)
print(len(daftar), 'catatan; puncak latar', float(np.abs(latar).max()), 'durasi', DUR)
