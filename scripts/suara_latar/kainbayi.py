"""Suara latar "Kain Bayi Saat Maghrib" (semua bunyi dibuat dengan kode, tanpa sampel dari luar).

Hanya butuh numpy dan ffmpeg. Bahan dasar (derau, saring, gema, jangkrik, angin, dengung, kejut) diambil dari kedung.py
tanpa diubah; bunyi khusus video ini (ayunan, panci mendidih, bedug jauh, kain bergerak sendiri, tokek, mesin giling) dibuat di sini.
Langkah:
  1. garis waktu:  (dari folder remotion)  npx tsx ../scripts/irama/garis_waktu.ts src/studio/kainbayi/Ep.tsx KAINBAYI ../out/kainbayi/gw.json
  2. python3 scripts/suara_latar/kainbayi.py <vo_asli.wav> out/kainbayi/gw.json out/kainbayi
     -> out/kainbayi/vo_berjeda.wav, out/kainbayi/latar_kainbayi.wav, scripts/suara_latar/kainbayi-daftar.md
  3. python3 scripts/suara_latar/campur.py out/kainbayi/vo_berjeda.wav out/kainbayi/latar_kainbayi.wav remotion/public/vo/kainbayi-campur.mp3

Aturan dari Xb: tanpa bunyi langkah kaki, tanpa bunyi duduk/berdiri, dan tidak pernah memakai derak api (16 Des).
"""
import json, math, os, sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kedung import (SR, n_, tt, saring, warna, env_ar, lonceng, lfo, norm, modal, gema, burung, jangkrik, tonggeret, angin,
                    dengung, ruang, kodok, kain, derit, kejut, jantung, gedebuk, deret, plung, baca_audio, tulis_wav, sambung_vo)

LATAR_DB = -30.0  # latar ~22 dB di bawah VO di sini; campur.py menaikkan latar 4 dB -> sekitar 18 dB di bawah narasi
SUASANA_DB = 9.0


# ---------------- bunyi khusus video ini ----------------
def ayunan(d=3.0, laju=0.8, kuat=0.5, seed=0):
    """tali ayunan bayi berderit pelan bolak-balik"""
    y = np.zeros(n_(d)); k = 0
    while k / laju / 2 < d:
        x = derit(0.45, 60, 85, 700, 2600, 0.4, 0.5, seed + k); i = n_(k / laju / 2)
        e = min(len(y), i + len(x)); y[i:e] += x[: e - i] * (0.6 if k % 2 else 1.0); k += 1
    return y * kuat


def lipat(d=2.5, kuat=0.4, seed=0):
    """kain dilipat berkali-kali, gesek lembut"""
    return deret([kain(0.45, kuat, seed + j) for j in range(int(d / 0.55) + 1)], 0.55, d)


def didih(d, seed=0):
    """panci mendidih pelan: gelembung rendah + desis uap (tanpa derak api)"""
    r = np.random.default_rng(seed); n = n_(d); y = saring(warna(n, 1), 300, 2500) * 0.015 * lfo(n, 0.4, 0.4)
    for _ in range(int(d * 9)):
        p = plung(r.uniform(0.05, 0.14), r.uniform(150, 260), r.uniform(300, 520), int(r.integers(0, 999)))
        i = int(r.integers(0, max(1, n - len(p)))); y[i:i + len(p)] += saring(p, None, 1800)
    return y


def aduk(d=2.0, laju=1.6, kuat=0.5, seed=0):
    """sendok kayu menyentuh tepi panci, berirama"""
    y = np.zeros(n_(d))
    for j in range(int(d * laju)):
        k = modal([620, 1340, 2210], [0.05, 0.03, 0.015], [1, 0.4, 0.2], 0.15, trans=0.002, lo=400, hi=4000)
        i = n_(j / laju + 0.05); e = min(len(y), i + len(k)); y[i:e] += k[: e - i] * (0.7 + 0.3 * (j % 2))
    return y * kuat * 0.5


def mesin_giling(d, seed=0):
    """mesin penggilingan padi di kejauhan: denyut diesel rendah + gemuruh"""
    n = n_(d); t = np.arange(n) / SR; den = 0.5 + 0.5 * np.sin(2 * np.pi * 9.5 * t) ** 8
    y = (np.sin(2 * np.pi * 48 * t) + 0.5 * np.sin(2 * np.pi * 96 * t)) * den * 0.4 + saring(warna(n, 2), 60, 500) * 0.6
    return saring(y, 35, 700) * 0.12


def bedug(kuat=1.0, n=3, jarak=1.1):
    """bedug maghrib sayup dari masjid jauh"""
    pukul = gema(modal([62, 128, 205], [0.5, 0.25, 0.12], [1, 0.4, 0.15], 1.6, trans=0.012, lo=60, hi=800), 2.5, 0.5, 900)
    return saring(deret([pukul * (1 - 0.15 * j) for j in range(n)], jarak, jarak * n + 2.5), 40, 1200) * kuat


def kain_gaib(d=1.5, kuat=0.7, seed=0):
    """kain bergerak tanpa angin: kibasan pelan berulang + embusan seperti napas"""
    r = np.random.default_rng(seed); n = n_(d)
    kibas = deret([kain(0.35, r.uniform(0.6, 1.0), seed + j) for j in range(int(d / 0.4) + 1)], 0.4, d)
    napas = saring(warna(n, 1), 300, 1600) * lonceng(n, 0.4) * 0.05
    return (kibas + napas) * kuat


def tokek(kuat=0.5, n=4, seed=0):
    """tokek di dinding luar: "tok-kek" beberapa kali"""
    r = np.random.default_rng(seed); y = np.zeros(n_(n * 0.95 + 0.5))
    for j in range(n):
        for k, (f, L) in enumerate([(330, 0.09), (520, 0.12)]):
            m = n_(L); s = saring(r.standard_normal(m), f * 0.6, f * 2.2) * np.hanning(m)
            s += np.sin(2 * np.pi * f * np.arange(m) / SR) * np.hanning(m) * 0.6
            i = n_(j * 0.95 + k * 0.16); y[i:i + m] += s * (1 - 0.12 * j)
    return gema(y, 0.8, 0.3, 2500) * kuat * 0.4


def desis_lembut(d, seed=0):
    """desis api pelita sangat pelan, rata, tanpa derak"""
    n = n_(d); return saring(warna(n, 0), 1800, 5000) * 0.003 * lfo(n, 3.1, 0.3) + saring(warna(n, 2), 60, 220) * 0.012


def pintu_tutup(kuat=1.0):
    """daun pintu kayu dibanting tertutup"""
    y = modal([110, 240, 520, 990], [0.12, 0.07, 0.04, 0.02], [1, 0.5, 0.3, 0.15], 0.9, trans=0.01, lo=120, hi=4000)
    return gema(y, 0.7, 0.25, 3000) * kuat


def sapu_angin(d=1.2, kuat=0.6):
    """angin berhenti tiba-tiba: embusan menurun lalu senyap"""
    n = n_(d); return saring(warna(n, 1), 300, 3000) * np.linspace(1, 0, n) ** 2 * kuat * 0.3


# ---------------- penyusun ----------------
def main(vo_p, gw_p, keluar):
    os.makedirs(keluar, exist_ok=True)
    g = json.load(open(gw_p)); D = g['durasi'] + 0.3; N = n_(D)
    sh = {s['no']: s for s in g['shot']}; A = lambda no: sh[no]['a']; B = lambda no: sh[no]['b']
    su = g['angka']['SUARA_KAINBAYI']
    bus = np.zeros((N, 2)); amb = np.zeros((N, 2)); daftar = []

    def taruh(x, t0, db=0.0, pan=0.0, ket=None, lap='efek'):
        x = np.asarray(x) * 10 ** (db / 20); i = n_(t0) if t0 > 0 else 0
        if i >= N: return
        e = min(N, i + len(x)); L = math.cos((pan + 1) * math.pi / 4); R = math.sin((pan + 1) * math.pi / 4)
        bus[i:e, 0] += x[: e - i] * L * 1.414; bus[i:e, 1] += x[: e - i] * R * 1.414
        if ket: daftar.append((round(t0, 2), lap, ket))

    def suasana(fn, no_a, no_b, db, ket, masuk=0.4, keluar_=0.6, **kw):
        t0, t1 = max(0, A(no_a) - masuk * 0.5), min(D, B(no_b) + keluar_ * 0.5); d = t1 - t0
        ada_seed = 'seed' in fn.__code__.co_varnames
        kiri = fn(d, seed=11, **kw) if ada_seed else fn(d, **kw)
        kanan = fn(d, seed=23, **kw) if ada_seed else kiri
        n = len(kiri); e = np.ones(n); m1, m2 = n_(masuk), n_(keluar_)
        e[:m1] = np.linspace(0, 1, m1); e[-m2:] = np.minimum(e[-m2:], np.linspace(1, 0, m2))
        i = n_(t0); j = min(N, i + n); s = 10 ** ((db + SUASANA_DB) / 20)
        amb[i:j, 0] += (kiri * e)[: j - i] * s; amb[i:j, 1] += (kanan[:n] * e)[: j - i] * s
        daftar.append((round(t0, 2), 'suasana', f'{ket} (sampai {t1:.1f} s)'))

    redam = lambda fn, hi: (lambda d, seed=0, **kw: saring(fn(d, seed=seed, **kw), None, hi))

    # ======== SUASANA PER TEMPAT ========
    # alas tipis sepanjang video supaya tidak pernah hening total (udara kampung, teredam)
    suasana(redam(angin, 700), 1, len(g['shot']), 6, 'alas: udara kampung teredam sepanjang video', kuat=0.3)
    suasana(ruang, 1, len(g['shot']), 2, 'alas: nada ruang rendah sepanjang video')
    # halaman sore (shot 1)
    suasana(burung, 1, 1, 2, 'burung sore di halaman', n=6)
    suasana(angin, 1, 1, 0, 'angin sore di rumpun bambu', kuat=0.4)
    suasana(tonggeret, 1, 1, -8, 'tonggeret sore')
    # ruang tengah sore (2-9, 11-16, 19): nada ruang, burung dan angin dari luar teredam
    for a, b in [(2, 9), (11, 16), (19, 19)]:
        suasana(ruang, a, b, 17, 'nada ruang rumah bilik')
        suasana(redam(burung, 2500), a, b, 6, 'burung sore dari luar, teredam dinding', n=max(4, int((B(b) - A(a)) / 2)))
        suasana(redam(angin, 900), a, b, 6, 'angin luar teredam', kuat=0.4)
    # halaman senja (10, 17, 18)
    for a, b in [(10, 10), (17, 18)]:
        suasana(angin, a, b, 0, 'angin senja di bambu', kuat=0.35)
        suasana(burung, a, b, -2, 'burung pulang sarang', n=4)
        suasana(tonggeret, a, b, -10, 'tonggeret')
    suasana(dengung, 9, 10, -8, 'dengung pelan saat Bu Aminah bicara', gelap=0.4)
    # penggilingan padi (20)
    suasana(mesin_giling, 20, 20, -2, 'mesin penggilingan padi di kejauhan')
    suasana(burung, 20, 20, -2, 'burung sawah sore', n=5)
    suasana(angin, 20, 20, -4, 'angin sawah', kuat=0.4)
    # dapur (21-24): panci mendidih, nada ruang, tanpa derak api
    suasana(didih, 21, 24, 0, 'panci mendidih pelan, uap (tanpa derak api)')
    suasana(ruang, 21, 24, 14, 'nada ruang dapur')
    # halaman maghrib (25-38, 43-53): angin, jangkrik mulai, kelelawar sunyi, dengung naik
    suasana(angin, 25, 38, 3, 'angin maghrib', kuat=0.35)
    suasana(jangkrik, 25, 38, 0, 'jangkrik mulai berbunyi', n=4, kuat=0.8)
    suasana(dengung, 28, 38, -6, 'dengung waswas sejak Bu Siti datang', gelap=0.5)
    suasana(jangkrik, 43, 45, -6, 'jangkrik maghrib', n=4, kuat=0.8)
    suasana(angin, 43, 45, -4, 'angin maghrib', kuat=0.25)
    suasana(dengung, 43, 45, -3, 'dengung tegang', gelap=0.7)
    suasana(dengung, 46, 51, 0, 'dengung gaib dari jemuran', gelap=1.0, dingin=0.9)
    suasana(jangkrik, 50, 53, -4, 'jangkrik kembali pelan', n=4, kuat=0.8)
    suasana(dengung, 52, 54, -2, 'dengung terburu-buru saat ditarik masuk', gelap=0.8)
    suasana(angin, 52, 53, -2, 'angin maghrib datang lagi', kuat=0.35)
    # kenangan (39-42): angin malam lama, nada rendah lembut (diredam di bawah)
    suasana(angin, 39, 42, 2, 'kenangan: angin malam di kampung lama', kuat=0.25)
    suasana(dengung, 39, 42, -6, 'kenangan: nada rendah sedih', gelap=0.3)
    suasana(jangkrik, 39, 42, -10, 'kenangan: jangkrik jauh', n=3)
    # pintu ditutup (54): ruang dalam
    suasana(ruang, 54, 54, 14, 'nada ruang di balik pintu')
    # malam di luar (55-56)
    suasana(jangkrik, 55, 56, 4, 'jangkrik malam', n=7)
    suasana(kodok, 55, 56, 0, 'kodok di sawah')
    suasana(angin, 55, 56, -8, 'angin malam', kuat=0.2)
    # ruang tengah malam (57-61): ruang, desis pelita sangat pelan, jangkrik teredam
    suasana(ruang, 57, 61, 15, 'nada ruang malam')
    suasana(desis_lembut, 57, 61, 6, 'desis pelita sangat pelan (tanpa derak)')
    suasana(redam(jangkrik, 3500), 57, 61, 6, 'jangkrik di luar, teredam dinding', n=6)
    suasana(dengung, 57, 59, -6, 'dengung pelan, Rani masih takut', gelap=0.5)
    # jendela, kain di luar bergerak sendiri (62)
    suasana(jangkrik, 62, 62, 0, 'jangkrik malam', n=6)
    suasana(dengung, 62, 62, -2, 'dengung gaib terakhir', gelap=1.0, dingin=0.7)

    # ======== RATAKAN SUASANA PER SHOT (kekerasan terasa, perkiraan pembobotan-K) ========
    # target relatif per bagian: tenang di awal, naik saat Bu Siti datang, paling tegang saat kain bergerak sendiri
    def target(no):
        if no <= 24: return -40
        if no <= 38: return -40
        if no <= 42: return -42
        if no <= 54: return -38
        if no <= 61: return -41
        return -37
    ref = None; gl = np.ones(N)
    k_amb = saring(amb.mean(axis=1), 100)
    for s_ in g['shot']:
        a, b = n_(s_['a']), min(N, n_(s_['b']))
        lv = 20 * np.log10(np.sqrt(np.mean(k_amb[a:b] ** 2)) + 1e-12)
        gl[a:b] = 10 ** (np.clip(target(s_['no']) - lv - 0, -14, 14) / 20)
    # ambil patokan supaya rata-rata gain = 1 (yang penting selisih antarshot), lalu haluskan 0.6 s
    gl = gl / np.exp(np.mean(np.log(gl))); w_ = n_(0.6); gl = np.convolve(np.pad(gl, w_, mode='edge'), np.ones(w_) / w_, 'same')[w_:-w_]
    amb *= gl[:, None]
    bus += amb * 0.5

    # ======== KEJADIAN (detik = awal shot + detik di Ep.tsx) ========
    bunyi = {
        'kain': lambda: kain(1.4, 0.7, 4), 'ayunan': lambda: ayunan(3.0, 0.8, 0.5), 'lipat': lambda: lipat(2.4, 0.5),
        'aduk': lambda: aduk(2.0, 1.6, 0.6), 'bayi': lambda: saring(warna(n_(1.4), 1), 200, 900) * lonceng(n_(1.4)) * 0.03,
        'azan': lambda: bedug(1.0), 'pagar': lambda: derit(0.6, 70, 110, 500, 2400, 0.5, 0.5, 21), 'panggil': lambda: np.zeros(1),
        'angin_berhenti': lambda: sapu_angin(1.2, 0.7), 'kain_gaib': lambda: kain_gaib(1.2, 0.8, 31),
        'kejut': lambda: kejut(1.0), 'tarik': lambda: kain(0.4, 0.8, 41), 'pintu': lambda: pintu_tutup(1.0),
        'palang': lambda: gedebuk(0.9, 120), 'derit': lambda: derit(0.9, 40, 70, 450, 2400, 0.6, 0.5, 51),
    }
    kekuatan = {'kejut': -8, 'pintu': -9, 'palang': -10, 'azan': -16, 'kain_gaib': -9, 'ayunan': -10, 'lipat': -8, 'aduk': -8, 'derit': -10}
    keterangan = {'kain': 'kain bayi berkibar pelan di tali', 'ayunan': 'tali ayunan bayi berderit pelan', 'lipat': 'gesek kain dilipat, lalu berhenti',
                  'aduk': 'sendok kayu menyentuh tepi panci', 'bayi': 'napas bayi tidur', 'azan': 'bedug maghrib sayup dari masjid jauh',
                  'pagar': 'pintu pagar bambu berderit', 'panggil': 'Bu Siti memanggil (suara VO saja)', 'angin_berhenti': 'angin berhenti mendadak',
                  'kain_gaib': 'kain bergerak sendiri tanpa angin', 'kejut': 'HENTAKAN KEJUT, keduanya menoleh', 'tarik': 'gesek baju saat tangan ditarik',
                  'pintu': 'pintu kayu dibanting', 'palang': 'palang pintu dipasang', 'derit': 'pintu dibuka berderit pelan'}
    for k in su['kejadian']:
        if k['jenis'] == 'panggil': continue
        x = bunyi[k['jenis']](); taruh(x, A(k['shot']) + k['t'], kekuatan.get(k['jenis'], -8), 0.0, f"shot {k['shot']}: {keterangan[k['jenis']]}")
    # tambahan yang mengikuti gambar
    taruh(ayunan(4.5, 0.7, 0.4), A(11), -14, -0.2, 'shot 11-13: ayunan masih berayun pelan')
    taruh(kain(1.2, 0.5, 60), A(10) + 0.3, -10, 0.2, 'shot 10: kain di jemuran tertiup angin senja')
    taruh(tokek(0.6, 4, 7), A(55) + 0.3, -8, 0.3, 'shot 55: tokek di dinding rumah')
    taruh(jantung(4, 1.3, 0.7), A(43), -9, 0, 'shot 43: detak jantung Rani membeku')
    taruh(jantung(3, 1.5, 0.7), A(51), -6, 0, 'shot 51: detak jantung, jemuran kosong')
    taruh(kain_gaib(1.6, 0.5, 70), A(49) + 0.2, -8, 0.3, 'shot 49: gesek pelan di celah kain')

    # ======== DINAMIKA ========
    gain = np.ones(N)
    def ramp(t0, t1, v, m=0.12):
        i0, i1 = n_(t0), min(N, n_(t1)); k = min(n_(m), max(1, (i1 - i0) // 2))
        seg = np.full(i1 - i0, v, dtype=float); seg[:k] = np.linspace(1, v, k); seg[-k:] = np.linspace(v, 1, k)
        gain[i0:i1] = np.minimum(gain[i0:i1], seg)
    for s in g['shot']:
        if s['hening']:
            ramp(s['hening'][0], s['hening'][1], 0.15, 0.35); daftar.append((s['hening'][0], 'hening', f"shot {s['no']}: suara latar nyaris hilang"))
    gain = np.convolve(gain, np.ones(n_(0.08)) / n_(0.08), 'same')
    # kenangan: semua lapisan teredam (seperti ingatan)
    i0, i1 = n_(A(39)), n_(B(42))
    for c in range(2): bus[i0:i1, c] = saring(bus[i0:i1, c], None, 1300) * 1.3
    daftar.append((round(A(39), 2), 'kenangan', 'shot 39-42: suasana teredam seperti ingatan'))
    vo_on = np.zeros(N)
    for k in g['kalimat']:
        a, b = k['speech'] if k.get('speech') else (k['start'], k['end'])
        vo_on[n_(a):min(N, n_(b))] = 1
    w = n_(0.25); vo_on = np.convolve(vo_on, np.ones(w) / w, 'same')
    bus *= (gain * (1 - 0.45 * vo_on))[:, None]
    f = n_(2.0); bus[-f:] *= np.linspace(1, 0, f)[:, None]
    # patok kekerasan: latar (perkiraan pembobotan-K) dibuat LATAR_DB di bawah VO, lalu puncak dibatasi
    vo_mentah = sambung_vo(baca_audio(vo_p), g['jeda']); vk = saring(vo_mentah, 100); vk = vk[np.abs(vk) > 0.01]
    lv_vo = 20 * np.log10(np.sqrt(np.mean(vk ** 2)) + 1e-12)
    bk = saring(bus.mean(axis=1), 100); lv_b = 20 * np.log10(np.sqrt(np.mean(bk ** 2)) + 1e-12)
    bus *= 10 ** ((lv_vo + LATAR_DB - lv_b) / 20)
    pk = np.abs(bus).max()
    if pk > 0.5: bus = np.tanh(bus / 0.5) * 0.5

    vo = sambung_vo(baca_audio(vo_p), g['jeda'])
    vo = np.pad(vo, (0, max(0, N - len(vo))))[:N]
    tulis_wav(os.path.join(keluar, 'vo_berjeda.wav'), vo)
    tulis_wav(os.path.join(keluar, 'latar_kainbayi.wav'), bus)

    daftar.sort()
    md = ['# Daftar suara latar: Kain Bayi Saat Maghrib', '', 'Waktu = detik di video (sudah termasuk jeda tahan/diam). Semua bunyi dibuat dengan kode di `kainbayi.py`.',
          'Tanpa bunyi langkah, tanpa bunyi duduk/berdiri, tanpa derak api.', '', '| Detik | Lapisan | Bunyi |', '|---|---|---|'] + [f'| {t:.2f} | {lap} | {ket} |' for t, lap, ket in daftar]
    open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kainbayi-daftar.md'), 'w').write('\n'.join(md) + '\n')
    print(f'durasi {D:.2f} s, {len(daftar)} entri daftar')


if __name__ == '__main__':
    main(*sys.argv[1:4])
