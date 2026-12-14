"""Suara latar contoh ritme dan gerak kamera "Jembatan Kali" (komposisi ContohIrama). File baru, khusus contoh ini.

Waktu dibaca dari garis waktu berirama (scripts/irama/garis_waktu.ts), jadi ikut semua tahan/diam/hening/kejut:
  - suasana per shot (kali mengalir, jangkrik, kodok, angin, desis petromaks) dengan tingkat sesuai jarak kamera,
  - langkah kaki telanjang di papan tepat di tapak kaki (dari kecepatan dan siklus langkah di Ep.tsx),
  - HENING: semua suasana turun hampir habis, tinggal detak jantung pelan, desir kain saat menoleh, tarikan napas,
  - KEJUT: hentakan rendah + sengat tinggi tepat di potongan keras, lalu dengung gelap,
  - potongan cepat: klik pegangan lepas, desir jatuh, benturan di tiang, lalu byur, desis padam di air, gelembung.
Semua bunyi disintesis (sintesis.py + bunyi baru di file ini), tanpa sampel luar.

Pakai:  python3 jembatan.py <garis_waktu.json> <folder keluaran> [--tanpa-vo]
  --tanpa-vo : jangan merunduk di bawah narasi (pratinjau tanpa voice over)
Hasil:  latar_jembatan.wav, daftar.json (daftar bunyi per detik)"""
import sys, os, json, math
import numpy as np, soundfile as sf
from scipy import signal
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sintesis as S

GW = json.load(open(sys.argv[1])); OUT = sys.argv[2] if len(sys.argv) > 2 else 'out/suara_latar'
TANPA_VO = '--tanpa-vo' in sys.argv
os.makedirs(OUT, exist_ok=True)
SR = S.SR; DUR = GW['durasi'] + 0.5; N = S.n_(DUR)
SH = {s['no']: s for s in GW['shot']}
A = lambda no: SH[no]['a']; B = lambda no: SH[no]['b']; D = lambda no: B(no) - A(no)
ANG = GW['angka']['SUARA_CONTOH']; KEC, SIK, BH4 = ANG['kecepatan'], ANG['siklus'], ANG['berhenti4']
rng = np.random.default_rng(41)
daftar = []
def catat(t, lap, ket): daftar.append((round(t, 2), lap, ket))
def taruh(bus, x, t0, db=0.0):
    s = S.n_(t0); e = min(N, s + len(x))
    if s < 0: x = x[-s:]; s = 0
    if e > s: bus[s:e] += x[:e - s] * 10 ** (db / 20)
def amplop(titik):
    t = np.arange(N) / SR; titik = sorted(titik)
    d = np.interp(t, [p[0] for p in titik], [p[1] for p in titik]); return (10 ** (d / 20))[:, None]
def per_shot(tingkat, ramp=0.25):
    """tingkat dB per shot, berpindah halus di batas shot (lama perpindahan = panjang silang shot, minimal ramp)"""
    pts = []
    for s in GW['shot']:
        lv = tingkat.get(s['no'], -120); r = max(ramp, s['masuk']) / 2
        pts += [(s['a'] + r, lv), (s['b'] - r, lv)]
    return amplop(pts)
def lpst(x, f): return np.stack([S.lp(x[:, c], f) for c in range(2)], axis=1)
LUAR = (2.2, 0.35, 3500, 0.03)  # gema malam terbuka di atas kali

# ── bunyi baru untuk contoh ini
def kali(dur, seed=5):
    """air kali mengalir pelan: desir lebar + gemericik (kicau gelembung kecil acak)"""
    g = np.random.default_rng(seed); n = S.n_(dur); t = np.arange(n) / SR
    bed = S.bp(S.pink(n), 180, 2400) * (0.8 + 0.2 * np.sin(2 * np.pi * 0.13 * t))
    gm = np.zeros(n)
    for s in np.nonzero(g.random(n) < 14 / SR)[0]:
        d = g.uniform(0.02, 0.06); L = S.n_(d); f = g.uniform(350, 1100); tt = np.arange(L) / SR
        if s + L < n: gm[s:s + L] += np.sin(2 * np.pi * np.cumsum(f * (1 + 0.8 * tt / d)) / SR) * np.hanning(L) * g.uniform(0.2, 1)
    y = S.norm(bed) * 0.8 + S.norm(gm) * 0.35
    return S.norm(np.stack([y, np.roll(y, 211)], axis=1))
def desis(dur, seed=6):
    """desis petromaks: tekanan minyak tanah lewat kaos lampu, derau tinggi rata dengan denyut pompa halus"""
    g = np.random.default_rng(seed); n = S.n_(dur); t = np.arange(n) / SR
    x = S.bp(g.standard_normal(n), 2600, 11000, 3) * (0.92 + 0.05 * np.sin(2 * np.pi * 7.3 * t) + 0.03 * np.sin(2 * np.pi * 19 * t))
    x += 0.25 * S.bp(g.standard_normal(n), 600, 1400) * (0.9 + 0.1 * np.sin(2 * np.pi * 3.1 * t))
    return S.stereo(S.norm(x), 0.15)
def tapak_papan(kuat=1.0, f=210, pan=0.0, derak=False, seed=0):
    """telapak kaki telanjang di papan jembatan: tepuk kulit + dentum papan berongga, kadang papan berderak"""
    g = np.random.default_rng(seed); t = S.tt(0.4)
    kulit = S.bp(g.standard_normal(len(t)), 400, 2600) * np.exp(-t / 0.012)
    papan = S.modal([f, f * 1.62, f * 2.7, 95], [0.07, 0.04, 0.02, 0.05], [1, 0.5, 0.25, 0.6], 0.4, trans=0.004, tr_lo=150, tr_hi=1800)
    x = 0.7 * S.norm(kulit) + S.norm(papan)
    out = S.stereo(S.norm(x, kuat), pan)
    if derak:
        k = S.derit(g.uniform(0.25, 0.45), g.uniform(70, 110), g.uniform(120, 170), 0.5, 350, 1500, pan, seed=int(g.integers(1, 999)))
        o = np.zeros((max(len(out), len(k) + S.n_(0.03)), 2)); o[:len(out)] += out; o[S.n_(0.03):S.n_(0.03) + len(k)] += k * 0.8; out = o
    return out
def detak_jantung(kuat=0.5):
    """detak jantung (lub-dub) rendah dan teredam"""
    t = S.tt(0.5); x = np.zeros(len(t))
    for d, a in [(0.0, 1.0), (0.16, 0.7)]:
        k = np.clip(t - d, 0, None); x += a * np.sin(2 * np.pi * 52 * k) * np.exp(-k / 0.045) * (t >= d)
    return S.stereo(S.norm(S.lp(x, 180), kuat), 0.0)
def panggilan(kuat=0.5, pan=-0.6):
    """suara perempuan memanggil "Ujaaang" dari jauh di belakang: vokal berdesah u-a-ng, nada turun, sangat bergema"""
    d = 1.5; t = S.tt(d); u = t / d
    f0 = 300 - 60 * u + 6 * np.sin(2 * np.pi * 5.2 * t)
    src = signal.sawtooth(2 * np.pi * np.cumsum(f0) / SR) * 0.55 + S.bp(rng.standard_normal(len(t)), 300, 5000) * 0.45  # setengah berbisik
    F1 = np.interp(u, [0, 0.18, 0.3, 0.75, 0.85, 1], [320, 320, 800, 760, 300, 280]); F2 = np.interp(u, [0, 0.18, 0.3, 0.75, 0.85, 1], [800, 800, 1300, 1250, 1100, 1000])
    y = np.zeros(len(t)); seg = S.n_(0.02)
    for s in range(0, len(t), seg):
        e = min(len(t), s + seg); y[s:e] = S.bp(src[s:e], F1[s] * 0.8, F1[s] * 1.25, 1) + 0.6 * S.bp(src[s:e], F2[s] * 0.85, F2[s] * 1.2, 1)
    y = S.halus(y, 0.0004) * np.interp(u, [0, 0.08, 0.7, 1], [0, 1, 0.8, 0])
    return S.stereo(S.norm(y, kuat), pan)
def klik_logam(kuat=0.6, pan=0.0):
    """pegangan kawat petromaks lepas dari jari: dentang kawat tipis + kaca semprong bergetar"""
    x = S.modal([1850, 2730, 4410, 6120], [0.05, 0.03, 0.018, 0.01], [1, 0.7, 0.45, 0.3], 0.35, trans=0.002, tr_lo=2000, tr_hi=9000)
    return S.stereo(S.norm(x, kuat), pan)
def desir_jatuh(dur, kuat=0.6):
    """benda jatuh melewati udara + desis lampu yang lewat: derau yang nadanya turun"""
    t = S.tt(dur); fc = 3200 - 2200 * (t / dur); x = np.zeros(len(t)); seg = S.n_(0.03); nz = rng.standard_normal(len(t))
    for s in range(0, len(t), seg):
        e = min(len(t), s + seg); x[s:e] = S.bp(nz[s:e], fc[s] * 0.6, fc[s] * 1.5, 1)
    return S.stereo(S.norm(S.halus(x, 0.0004) * np.sin(np.pi * t / dur) ** 0.6, kuat), 0.0)
def byur(kuat=1.0):
    """petromaks menghantam air: dentum air rendah + semburan percik + gemericik jatuh kembali"""
    t = S.tt(1.6)
    plop = np.sin(2 * np.pi * np.cumsum(140 + 260 * np.exp(-t / 0.03)) / SR) * np.exp(-t / 0.09)
    sembur = S.bp(rng.standard_normal(len(t)), 500, 7000) * np.exp(-t / 0.18)
    rintik = S.bp(rng.standard_normal(len(t)), 1500, 8000) * (rng.random(len(t)) < 0.04) * np.exp(-np.clip(t - 0.25, 0, None) / 0.35) * (t > 0.2)
    x = S.norm(plop) + 0.8 * S.norm(sembur) + 0.4 * S.norm(rintik)
    return S.stereo(S.norm(x, kuat), 0.0)
def padam_air(kuat=0.5):
    """kaca panas dan kaos lampu masuk air: desis mendidih singkat yang meluruh, lalu gelembung naik"""
    t = S.tt(2.2)
    ss = S.bp(rng.standard_normal(len(t)), 3000, 12000) * np.exp(-t / 0.25) * (0.7 + 0.3 * (rng.random(len(t)) < 0.3))
    gb = np.zeros(len(t))
    for k in range(18):
        s = S.n_(0.2 + rng.uniform(0, 1.6)); L = S.n_(0.05); f = rng.uniform(250, 700); tt = np.arange(L) / SR
        if s + L < len(t): gb[s:s + L] += np.sin(2 * np.pi * np.cumsum(f * (1 + 1.5 * tt / 0.05)) / SR) * np.hanning(L) * rng.uniform(0.3, 1)
    x = S.norm(ss) * 0.8 + S.norm(S.lp(gb, 1500)) * 0.5
    return S.stereo(S.norm(x, kuat), 0.0)

# ── bus
bed = np.zeros((N, 2)); fx = np.zeros((N, 2))
def fxp(x, t, db, ket, gema=None):
    if gema: x = S.gema(x, *gema)
    taruh(fx, x, t, db); catat(t, 'efek', ket)

# suasana: kali, jangkrik, kodok, angin (semua shot luar), desis petromaks (sampai lampu jatuh ke air)
AIR = {1: -20, 2: -17, 3: -18, 4: -19, 5: -24, 6: -21, 7: -24, 8: -24, 9: -24, 10: -18, 11: -16}
JKR = {1: -24, 2: -26, 3: -25, 4: -25, 5: -30}          # jangkrik diam sejak suara memanggil (shot 4 akhir) lalu hilang
KDK = {1: -28, 2: -30, 3: -29, 4: -30}
ANGIN = {1: -27, 2: -29, 3: -28, 4: -27, 5: -29, 6: -26, 7: -28, 8: -26, 9: -26, 10: -26, 11: -21}
DESIS = {1: -42, 2: -27, 3: -31, 4: -36, 5: -31, 6: -44, 7: -37, 8: -36, 9: -26, 10: -25}
bed += S.norm(kali(DUR)) * per_shot(AIR); catat(0, 'suasana', 'air kali mengalir di bawah jembatan, gemericik')
jk = S.jangkrik(DUR, 7, 0.3, seed=11) * per_shot(JKR)
# jangkrik berhenti serentak ketika suara memanggil terdengar (tanda alam ikut diam)
t_panggil = A(4) + BH4 * D(4) - 0.35
jk *= amplop([(0, 0), (t_panggil + 0.2, 0), (t_panggil + 0.9, -60), (DUR, -60)])
bed += jk; catat(0, 'suasana', 'jangkrik di tepi kali (berhenti serentak saat namanya dipanggil)')
kd = S.kodok(DUR, 5, seed=12) * per_shot(KDK) * amplop([(0, 0), (t_panggil, 0), (t_panggil + 0.6, -60), (DUR, -60)])
bed += kd; catat(0, 'suasana', 'kodok sawah jauh (ikut diam)')
bed += S.angin(DUR, 0.5, seed=13) * per_shot(ANGIN); catat(0, 'suasana', 'angin malam pelan di atas air')
t_air = A(11)
ds = desis(DUR) * per_shot(DESIS) * amplop([(0, 0), (t_air - 0.02, 0), (t_air + 0.05, -90), (DUR, -90)])
bed += ds; catat(0, 'suasana', 'desis petromaks, lebih keras saat lampu dekat kamera, berhenti saat masuk air')

# HENING: suasana turun hampir habis di rentang hening (perpindahan 0,4 dtk), kembali pelan setelahnya
hen = [(0, 0)]
for s in GW['shot']:
    if s['hening']:
        a, b = s['hening']; hen += [(a, 0), (a + 0.4, -30), (b, -30)]
        catat(a, 'hening', f'shot {s["no"]}: suasana turun hampir habis')
# setelah hening terakhir langsung kejutan (potongan keras) lalu suasana kembali pelan
hen += [(A(8), -30), (A(8) + 0.02, -10), (A(8) + 1.5, -4), (A(9), 0), (DUR, 0)]
bed *= amplop(hen)

# langkah kaki: tapak jatuh saat fase langkah = 0, 0,5, 1, ... (fase = kecepatan * dtk / siklus; tiap shot jalan mulai fase 0)
def tapak_shot(no, db, pan_fn, gema=None, fase=None):
    n = 0; ts = 0.0; dur = D(no)
    fase = fase or (lambda ts: KEC * ts / SIK)
    grid = np.arange(0, dur, 0.002); f = np.array([fase(x) for x in grid])
    for k in range(0, int(f.max() * 2) + 1):
        idx = np.nonzero(f >= k / 2)[0]
        if not len(idx): break
        ts = grid[idx[0]]
        if ts > dur - 0.05: break
        derak = rng.random() < 0.35
        x = tapak_papan(1.0, 190 + 40 * rng.random(), pan_fn(ts / dur), derak, seed=no * 100 + k)
        if gema: x = S.gema(x, *gema)
        taruh(fx, x, A(no) + ts, db + rng.uniform(-2, 1)); n += 1
    catat(A(no), 'efek', f'shot {no}: {n} langkah kaki telanjang di papan (tepat di tapak), sebagian papan berderak')
tapak_shot(1, -30, lambda p: -0.5 + 0.8 * p, LUAR)
tapak_shot(2, -15, lambda p: 0.0)
tapak_shot(3, -19, lambda p: -0.1)
ber4 = BH4 * D(4)
tapak_shot(4, -24, lambda p: -0.6 + 0.4 * p, LUAR, fase=lambda ts: KEC * ((ts - 0.25 * max(0.0, ts - ber4) ** 2) if ts < ber4 + 0.5 else (ber4 + 0.0625 + 0.25)) / SIK)
fxp(S.derit(0.9, 60, 90, 0.6, 300, 1300, -0.2, seed=71), A(4) + ber4 + 0.45, -26, 'papan berderit pelan saat ia berhenti', LUAR)
fxp(S.derit(0.6, 300, 260, 0.5, 900, 3500, 0.3, seed=72), A(4) + ber4 + 0.5, -32, 'pegangan petromaks berdecit, lampu masih berayun')
fxp(panggilan(1.0, -0.65), t_panggil, -27, 'suara perempuan memanggil "Ujaaang" dari jauh di belakang (kiri), bergema', (3.0, 0.6, 3000, 0.05))

# di dalam hening: detak jantung pelan (shot 5 akhir sampai shot 7), desir kain saat menoleh, tarikan napas
h5 = SH[5]['hening'][0]; h7 = SH[7]['hening'][1]; bpm = 64; k = h5 + 0.2
while k < h7 - 0.2:
    taruh(fx, detak_jantung(1.0), k, -32 + 6 * (k - h5) / (h7 - h5)); k += 60 / bpm * (1 - 0.15 * (k - h5) / (h7 - h5))
catat(h5 + 0.2, 'efek', 'detak jantung pelan di dalam hening, makin keras dan cepat sampai kejutan')
fxp(S.kain(D(7) * 0.75, 0.6, 500, 3200, 0.0), A(7) + D(7) * 0.12, -30, 'kerah baju bergesek saat kepala menoleh pelan')
fxp(S.napas(0.5, 1.0), A(7) + D(7) * 0.82, -26, 'tarikan napas tertahan tepat sebelum melihat')

# KEJUT: tepat di potongan keras
tk = SH[8]['kejut']
fxp(S.dentum(1.0), tk, -10, 'KEJUT: hentakan rendah tepat di potongan ke wajah perempuan', (2.6, 0.45, 2000))
t = S.tt(1.2); sengat = S.bp(rng.standard_normal(len(t)), 2200, 7000) * np.exp(-t / 0.22) + 0.5 * np.sin(2 * np.pi * np.cumsum(1900 + 300 * t) / SR) * np.exp(-t / 0.3)
fxp(S.stereo(S.norm(sengat), 0.0), tk, -19, 'sengat tinggi (gesekan logam) bersama hentakan', (2.0, 0.5, 6000))
fxp(S.dengung(D(8) + 0.4, 0.8, seed=14), tk + 0.15, -27, 'dengung gelap di bawah wajah perempuan')

# potongan cepat
fxp(klik_logam(1.0, 0.1), A(9) + 0.35 * D(9), -18, 'pegangan kawat lepas dari jari')
fxp(desir_jatuh(D(10) + 0.1, 1.0), A(10) - 0.05, -20, 'petromaks jatuh: desir turun')
fxp(S.ketuk_kayu(0.9, 260, -0.1), A(10) + 0.5 * D(10), -22, 'lampu membentur tiang jembatan sekali', LUAR)
fxp(byur(1.0), A(11), -12, 'BYUR: petromaks masuk kali', (2.2, 0.4, 5000, 0.02))
fxp(padam_air(1.0), A(11) + 0.05, -20, 'desis mendidih kaca panas di air, lalu gelembung naik')
fxp(S.dengung(D(11), 0.9, seed=15) * np.linspace(1, 0, S.n_(D(11)))[:, None], A(11) + 0.6, -30, 'dengung dingin memudar sampai akhir')

latar = bed + fx
# merunduk di bawah narasi (kecuali pratinjau tanpa VO): -6 dB suasana, -3 dB efek selama kalimat diucapkan
if not TANPA_VO:
    y = np.zeros(N)
    for kl in GW['kalimat']:
        a, b = kl['speech'] or (kl['start'], kl['end']); y[S.n_(a):S.n_(b)] = 1
    y = S.halus(y, 0.25)[:, None]
    latar = bed * 10 ** (-6 * y / 20) + fx * 10 ** (-3 * y / 20)
latar *= amplop([(0, -60), (0.6, 0), (DUR - 1.2, 0), (DUR, -60)])
latar = latar / max(1.0, np.abs(latar).max() / 0.89)
sf.write(f'{OUT}/latar_jembatan.wav', latar.astype(np.float32), SR, subtype='FLOAT')
daftar.sort()
json.dump(daftar, open(f'{OUT}/daftar.json', 'w'), ensure_ascii=False, indent=0)
print(f'{OUT}/latar_jembatan.wav  {DUR:.2f} dtk, {len(daftar)} catatan')
