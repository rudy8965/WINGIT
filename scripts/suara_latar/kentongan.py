"""Suara latar "Kentongan Tiga Kali" (semua bunyi dibuat dengan kode, tanpa sampel dari luar).

Hanya butuh numpy dan ffmpeg. Bahan dasar (saring, derau, modal, gema, jangkrik, angin, dengung, baca/tulis wav,
VO berjeda) diimpor dari kedung.py tanpa diubah. Langkah:
  1. garis waktu:  (dari folder remotion)  npx tsx ../scripts/irama/garis_waktu.ts src/studio/kentongan/Ep.tsx KENTONGAN ../out/kentongan/gw.json
  2. suara latar + VO berjeda:
     python3 scripts/suara_latar/kentongan.py <vo_asli.mp3> out/kentongan/gw.json out/kentongan
     -> out/kentongan/vo_berjeda.wav, out/kentongan/latar_kentongan.wav, scripts/suara_latar/kentongan-daftar.md
  3. campur:  python3 scripts/suara_latar/campur.py out/kentongan/vo_berjeda.wav out/kentongan/latar_kentongan.wav remotion/public/vo/kentongan-campur.mp3

Bunyi "tok" kentongan jatuh tepat saat narator mengucapkan "Tok" (awal shot + detik ucapan dari SUARA_KENTONGAN).
Tok pertama jauh dan bergema, tok kedua lebih dekat, tok ketiga kering tepat di telinga, tiga tok terakhir jauh lagi.
Sesuai permintaan Xb: TANPA bunyi derak api (termasuk lampu minyak dan desa terbakar), tanpa langkah kaki, tanpa bunyi duduk/berdiri.
"""
import json, math, os, sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kedung as kd  # noqa: E402  (hanya bahan dasar; kedung.py tidak diubah)
from kedung import SR, n_, tt, saring, warna, env_ar, lonceng, lfo, norm, modal, gema, deret, jangkrik, angin, dengung, ruang, kodok, kejut, gedebuk, derit, kain, baca_audio, tulis_wav, sambung_vo  # noqa: E402

LATAR_DB = -20.0  # suasana sekitar 18 dB di bawah narasi
SUASANA_DB = 5.0


# ---------------- bunyi khusus video ini ----------------
def tok(kuat=1.0, jarak=0.0, seed=0):
    """kentongan bambu/kayu berongga dipukul: transien kayu keras + resonansi rongga pendek.
    jarak 0 = tepat di telinga (kering), 1 = jauh di ujung desa (redup, bergema panjang)"""
    r = np.random.default_rng(seed)
    y = modal([212, 318, 471, 655, 940], [0.16, 0.09, 0.06, 0.035, 0.02], [1, 0.55, 0.45, 0.25, 0.12], 0.9, trans=0.004, lo=300, hi=6000)
    klik = saring(r.standard_normal(n_(0.012)), 1200, 7000) * np.linspace(1, 0, n_(0.012)) * 0.9
    y[: len(klik)] += klik
    y = saring(y, 120, mix_hz(6500, 1500, jarak))
    y = gema(y, 0.6 + 2.2 * jarak, 0.12 + 0.55 * jarak, mix_hz(4000, 1500, jarak))
    return norm(y, 1) * kuat


def mix_hz(a, b, u): return a + (b - a) * u


def korek(kuat=0.7, seed=0):
    """korek api digores lalu menyala: gesek kasar singkat + desis nyala yang meluruh (bukan derak)"""
    r = np.random.default_rng(seed); n = n_(1.2); y = np.zeros(n)
    g = n_(0.09); y[:g] += saring(r.standard_normal(g), 1500, 7000) * env_ar(g, 0.004, 0.05) * 0.9
    f = n_(1.0); i = n_(0.07); y[i:i + f] += saring(r.standard_normal(f), 900, 5000) * env_ar(f, 0.02, 0.6) * 0.45
    y[i:i + f] += saring(warna(f, 2), 80, 400) * env_ar(f, 0.01, 0.3) * 0.3
    return y * kuat


def jendela(kuat=0.6, seed=0):
    """daun jendela kayu ditutup: dentum kayu teredam + gesek engsel"""
    y = modal([120, 260, 520], [0.07, 0.04, 0.02], [1, 0.5, 0.2], 0.4, trans=0.006, lo=150, hi=2500)
    return gema(y, 0.6, 0.25, 2500) * kuat


def ayun_kawat(d=1.2, kuat=0.35, seed=0):
    """kait lampu/pemukul berayun: derit kawat tipis, pelan"""
    return derit(d, 140, 220, 900, 3200, kuat, 0.25, seed) * lonceng(n_(d), 0.4)


def jatuh_kecil(kuat=0.3):
    """puntung rokok jatuh ke tanah"""
    y = modal([900, 1700], [0.01, 0.006], [1, 0.5], 0.08, trans=0.002, lo=600, hi=6000); return y * kuat


def tabrak(kuat=1.0, seed=0):
    """punggung menabrak tiang kayu pos: dentum kayu tebal, atap bergetar, kawat lampu berderit"""
    y = gedebuk(1.0, 78); n = n_(1.8); out = np.zeros(n); out[: len(y)] += y
    a = ayun_kawat(1.4, 0.5, seed); out[n_(0.08): n_(0.08) + len(a)] += a * 0.6
    gr = saring(np.random.default_rng(seed).standard_normal(n_(0.6)), 400, 3000) * env_ar(n_(0.6), 0.01, 0.2) * 0.12
    out[: len(gr)] += gr
    return out * kuat


def napas(d=2.4, laju=2.2, kuat=0.5, seed=0):
    """napas terengah: tarik dan hembus derau berbentuk, cepat"""
    r = np.random.default_rng(seed); n = n_(d); y = np.zeros(n); t = 0.0; k = 0
    while t < d:
        L = n_(0.5 / laju); s = saring(r.standard_normal(L), 500 if k % 2 else 350, 2600 if k % 2 else 1800) * lonceng(L, 0.35) * (0.7 if k % 2 else 1.0)
        i = n_(t); e = min(n, i + L); y[i:e] += s[: e - i]; t += 0.5 / laju * r.uniform(0.9, 1.1); k += 1
    return y * kuat


def deru_desa(d, seed=0):
    """kenangan desa terbakar: deru angin panas berat dan gemuruh jauh, tanpa derak"""
    n = n_(d); r = np.random.default_rng(seed)
    y = saring(warna(n, 2), 40, 300) * 0.8 * lfo(n, 0.23, 0.5, r.uniform(0, 6)) + saring(warna(n, 1), 300, 1400) * 0.25 * lfo(n, 0.4, 0.6, r.uniform(0, 6))
    return y


def anjing(kuat=0.4, seed=0):
    """lolongan anjing di kejauhan: nada naik turun dengan harmonik, disaring dan bergema"""
    r = np.random.default_rng(seed); d = r.uniform(1.6, 2.3); t = tt(d); u = t / d
    f = 520 + 180 * np.sin(np.pi * u) ** 0.8 - 120 * u + 8 * np.sin(2 * np.pi * 5.5 * t)
    ph = 2 * np.pi * np.cumsum(f) / SR
    y = (np.sin(ph) + 0.4 * np.sin(2 * ph) + 0.15 * np.sin(3 * ph)) * lonceng(len(t), 0.3)
    y = saring(y, 300, 1600)
    return gema(y, 2.2, 0.6, 1500) * kuat


def padam(kuat=0.5, seed=0):
    """api lampu ditiup angin lalu mati: hembus pendek, tanpa derak"""
    r = np.random.default_rng(seed); n = n_(0.9)
    return saring(r.standard_normal(n), 250, 2200) * env_ar(n, 0.05, 0.35) * kuat


def anjing_deret(d, seed=0):
    """beberapa lolongan jarang, untuk suasana"""
    r = np.random.default_rng(seed); y = np.zeros(n_(d)); t = r.uniform(0.5, 2.0)
    while t < d - 3:
        a = anjing(r.uniform(0.25, 0.45), int(r.integers(0, 999))); i = n_(t); e = min(len(y), i + len(a)); y[i:e] += a[: e - i]; t += r.uniform(9, 16)
    return y


# ---------------- penyusun ----------------
def main(vo_p, gw_p, keluar):
    os.makedirs(keluar, exist_ok=True)
    g = json.load(open(gw_p)); D = g['durasi'] + 0.3; N = n_(D)
    sh = {s['no']: s for s in g['shot']}; A = lambda no: sh[no]['a']; B = lambda no: sh[no]['b']
    su = g['angka']['SUARA_KENTONGAN']
    bus = np.zeros((N, 2)); daftar = []

    def taruh(x, t0, db=0.0, pan=0.0, ket=None, lap='efek'):
        x = np.asarray(x) * 10 ** (db / 20); i = n_(t0) if t0 > 0 else 0
        if i >= N: return
        e = min(N, i + len(x)); L = math.cos((pan + 1) * math.pi / 4); R = math.sin((pan + 1) * math.pi / 4)
        bus[i:e, 0] += x[: e - i] * L * 1.414; bus[i:e, 1] += x[: e - i] * R * 1.414
        if ket: daftar.append((round(t0, 2), lap, ket))

    def suasana(fn, no_a, no_b, db, ket, masuk=0.4, keluar_=0.6, **kw):
        t0, t1 = max(0, A(no_a) - masuk * 0.5), B(no_b) + keluar_ * 0.5; d = t1 - t0
        ada_seed = 'seed' in fn.__code__.co_varnames
        kiri = fn(d, seed=11, **kw) if ada_seed else fn(d, **kw)
        kanan = fn(d, seed=23, **kw) if ada_seed else kiri
        n = min(len(kiri), len(kanan)); e = np.ones(n); m1, m2 = n_(masuk), n_(keluar_)
        e[:m1] = np.linspace(0, 1, m1); e[-m2:] = np.minimum(e[-m2:], np.linspace(1, 0, m2))
        i = n_(t0); j = min(N, i + n); s = 10 ** ((db + SUASANA_DB) / 20)
        bus[i:j, 0] += (kiri[:n] * e)[: j - i] * s; bus[i:j, 1] += (kanan[:n] * e)[: j - i] * s
        daftar.append((round(t0, 2), 'suasana', f'{ket} (sampai {t1:.1f} s)'))

    teredam = lambda fn, hz: (lambda d, seed=0, **kw: saring(fn(d, seed=seed, **kw), None, hz))

    # ======== SUASANA PER TEMPAT ========
    # desa malam dan pos ronda (1-4): jangkrik, angin pelan, anjing jauh, dengung rendah
    suasana(jangkrik, 1, 4, 4, 'jangkrik malam desa', n=7)
    suasana(angin, 1, 4, -4, 'angin malam pelan', kuat=0.3)
    suasana(dengung, 1, 4, -6, 'dengung rendah mencekam', gelap=0.5)
    suasana(anjing_deret, 1, 4, -2, 'anjing melolong di kejauhan')
    # di balik pintu (5): suasana luar teredam
    suasana(teredam(jangkrik, 2500), 5, 5, 2, 'jangkrik teredam dari balik pintu', n=6)
    # pos ronda (6-46)
    suasana(jangkrik, 6, 46, 3, 'jangkrik di sekitar pos ronda', n=7)
    suasana(kodok, 6, 21, -2, 'kodok di sawah')
    suasana(angin, 6, 46, -5, 'angin pelan di bambu dan daun pisang', kuat=0.3)
    suasana(dengung, 6, 20, -10, 'dengung sangat pelan', gelap=0.4)
    suasana(anjing_deret, 12, 21, -4, 'anjing jauh, lalu diam')
    suasana(dengung, 22, 33, -3, 'dengung naik setelah tok pertama', gelap=0.8, dingin=0.5)
    suasana(dengung, 34, 46, 0, 'dengung dingin saat lelaki tua muncul', gelap=1.0, dingin=1.0)
    # kenangan desa terbakar (47): deru, tanpa derak api
    suasana(deru_desa, 47, 47, 2, 'kenangan: deru desa terbakar (tanpa derak)')
    # berlari di jalan desa (48-50)
    suasana(angin, 48, 50, -1, 'angin malam di jalan desa', kuat=0.45)
    suasana(jangkrik, 48, 50, 0, 'jangkrik di pinggir jalan', n=6)
    # dalam rumah Pak Rusman (51-56, 62): nada ruang, jangkrik teredam dari luar
    suasana(ruang, 51, 56, 9, 'nada ruang rumah papan')
    suasana(teredam(jangkrik, 3200), 51, 56, 4, 'jangkrik di luar, teredam dinding', n=6)
    suasana(dengung, 51, 56, -4, 'dengung pelan saat Pak Rusman bercerita', gelap=0.6)
    # kenangan penjaga lama (57-59)
    suasana(teredam(jangkrik, 1800), 57, 59, 2, 'kenangan: jangkrik teredam', n=5)
    suasana(dengung, 57, 59, -2, 'kenangan: nada rendah', gelap=0.7, dingin=0.6)
    # desa dari atas dan akhir (60-63)
    suasana(angin, 60, 63, -2, 'angin malam di atas desa', kuat=0.35)
    suasana(jangkrik, 60, 61, 0, 'jangkrik jauh', n=5)
    suasana(ruang, 62, 62, 9, 'nada ruang rumah')
    suasana(dengung, 60, 63, -1, 'dengung gaib di akhir', gelap=1.0, dingin=1.0)

    # ======== KEJADIAN (detik = awal shot + detik di Ep.tsx) ========
    lempar = {'jendela': lambda: jendela(0.7), 'palang': lambda: gedebuk(0.9, 110), 'korek': lambda: korek(0.8),
              'derit': lambda: ayun_kawat(1.4, 0.4), 'tokJauh': lambda: tok(1.0, 0.95, 1), 'tokDekat': lambda: tok(1.0, 0.5, 2),
              'tokTelinga': lambda: tok(1.0, 0.0, 3), 'rokokJatuh': lambda: jatuh_kecil(0.35), 'kejut': lambda: kejut(1.0),
              'tabrak': lambda: tabrak(1.0), 'apiDesa': lambda: kd.denging(2.5, 0.02), 'napas': lambda: napas(2.6, 2.3, 0.6),
              'tokAkhir': lambda: tok(1.0, 0.85, 4), 'padam': lambda: padam(0.6)}
    kekuatan = {'tokJauh': -10, 'tokDekat': -4, 'tokTelinga': 0, 'tokAkhir': -7, 'kejut': -8, 'tabrak': -8, 'palang': -10,
                'jendela': -10, 'korek': -10, 'napas': -12, 'derit': -14, 'rokokJatuh': -12, 'padam': -10, 'apiDesa': -20}
    pan = {'tokJauh': -0.3, 'tokDekat': -0.25, 'tokTelinga': 0.35, 'tokAkhir': -0.2}
    keterangan = {'jendela': 'daun jendela warga ditutup', 'palang': 'palang pintu dipasang', 'korek': 'korek api digores, menyala',
                  'derit': 'kait berayun, derit kawat tipis', 'tokJauh': 'TOK pertama: jauh di ujung jalan, bergema',
                  'tokDekat': 'TOK kedua: lebih dekat', 'tokTelinga': 'TOK ketiga: kering, tepat di belakang telinga',
                  'rokokJatuh': 'rokok jatuh ke tanah', 'kejut': 'HENTAKAN KEJUT: lelaki tua di bawah lampu',
                  'tabrak': 'punggung Darto menabrak tiang pos, kawat lampu berderit', 'apiDesa': 'kenangan dimulai (nada tipis)',
                  'napas': 'napas terengah', 'tokAkhir': 'TOK dari kejauhan', 'padam': 'api lampu padam'}
    for k in su['kejadian']:
        x = lempar[k['jenis']](); taruh(x, A(k['shot']) + k['t'], kekuatan.get(k['jenis'], -10), pan.get(k['jenis'], 0.0), f"shot {k['shot']}: {keterangan[k['jenis']]}")
    taruh(kd.jantung(4, 1.4, 0.8), A(30), -6, 0, 'shot 30: detak jantung Darto dalam hening')
    taruh(kd.jantung(5, 1.7, 0.9), A(44), -6, 0, 'shot 44: detak jantung saat Darto bertanya')

    # ======== DINAMIKA ========
    gain = np.ones(N)
    def ramp(t0, t1, v, m=0.12):
        i0, i1 = n_(t0), min(N, n_(t1)); k = min(n_(m), max(1, (i1 - i0) // 2))
        seg = np.full(i1 - i0, v, dtype=float); seg[:k] = np.linspace(1, v, k); seg[-k:] = np.linspace(v, 1, k)
        gain[i0:i1] = np.minimum(gain[i0:i1], seg)
    for s in g['shot']:
        if s['hening']:
            ramp(s['hening'][0], s['hening'][1], 0.12, 0.35); daftar.append((s['hening'][0], 'hening', f"shot {s['no']}: suara latar nyaris hilang"))
    gain = np.convolve(gain, np.ones(n_(0.08)) / n_(0.08), 'same')
    # sesudah tok ketiga: jangkrik berhenti (sunyi mencekam), hanya dengung
    t3 = A(31) + [k['t'] for k in su['kejadian'] if k['jenis'] == 'tokTelinga'][0]
    daftar.append((round(t3, 2), 'dinamika', 'sesudah tok ketiga suasana turun, hanya dengung dan angin'))
    i0, i1 = n_(t3 + 0.3), n_(A(34)); gain[i0:i1] = np.minimum(gain[i0:i1], 0.55)
    for no in (47, 57, 58, 59):
        i0, i1 = n_(A(no)), n_(B(no))
        for c in range(2):
            bus[i0:i1, c] = saring(bus[i0:i1, c], None, 1300) * 1.3
        daftar.append((round(A(no), 2), 'kenangan', f'shot {no}: suasana teredam seperti ingatan'))
    vo_on = np.zeros(N)
    for k in g['kalimat']:
        a, b = k['speech'] if k.get('speech') else (k['start'], k['end'])
        vo_on[n_(a):min(N, n_(b))] = 1
    w = n_(0.25); vo_on = np.convolve(vo_on, np.ones(w) / w, 'same')
    duck = 1 - 0.45 * vo_on
    bus *= (gain * duck)[:, None]
    f = n_(2.0); bus[-f:] *= np.linspace(1, 0, f)[:, None]
    bus = bus / (np.abs(bus).max() + 1e-9) * 0.7 * 10 ** (LATAR_DB / 20)

    vo = sambung_vo(baca_audio(vo_p), g['jeda'])
    vo = np.pad(vo, (0, max(0, N - len(vo))))[:N]
    tulis_wav(os.path.join(keluar, 'vo_berjeda.wav'), vo)
    tulis_wav(os.path.join(keluar, 'latar_kentongan.wav'), bus)

    daftar.sort()
    md = ['# Daftar suara latar: Kentongan Tiga Kali', '', 'Waktu = detik di video (sudah termasuk jeda tahan). Semua bunyi dibuat dengan kode di `kentongan.py`. Tanpa derak api, tanpa langkah kaki.', '',
          '| Detik | Lapisan | Bunyi |', '|---|---|---|'] + [f'| {t:.2f} | {lap} | {ket} |' for t, lap, ket in daftar]
    open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kentongan-daftar.md'), 'w').write('\n'.join(md) + '\n')
    print(f'durasi {D:.2f} s, {len(daftar)} entri daftar')


if __name__ == '__main__':
    main(*sys.argv[1:4])
