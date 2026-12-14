#!/usr/bin/env python3
"""Cek visual otomatis untuk video kelir WINGIT: kecerahan (terbaca di layar HP) dan shot yang berulang.

Masukan: folder berisi satu gambar per shot (urut nama), ATAU satu lembar kontak dengan --grid KOLOMxBARIS.
Keluaran: tabel per shot + daftar peringatan. Kode keluar 1 bila ada shot yang gagal.

Contoh:
  python3 scripts/cek_visual/cek_visual.py pratinjau/shot/
  python3 scripts/cek_visual/cek_visual.py lembar-kontak.png --grid 8x8 --jumlah 64

Ukuran yang dipakai (area gambar saja: judul atas dan pita subtitle bawah tidak dihitung):
  terang   = rata-rata luma (0..1). Layar HP di luar ruangan butuh >= 0.12.
  hitam    = porsi piksel hampir hitam (luma < 0.05). Boleh banyak di lapis depan, tapi > 0.55 berarti tokoh tenggelam.
  sorot    = luma persentil 95, bagian paling terang (layar/lampu di belakang tokoh). < 0.30 berarti tidak ada bidang terang
             tempat siluet bisa terbaca.
  pisah    = selisih luma persentil 90 dan 10. < 0.22 berarti siluet dan latarnya hampir sama gelap.
Mirip: dua shot dengan susunan gelap-terang hampir sama (korelasi gambar kecil >= --mirip) dianggap framing berulang.
"""
import argparse, os, sys
import numpy as np
from PIL import Image

AMBANG = dict(terang=0.12, hitam=0.55, sorot=0.30, pisah=0.22)


def luma(img):
    a = np.asarray(img.convert('RGB'), dtype=np.float32) / 255.0
    lin = np.where(a <= 0.04045, a / 12.92, ((a + 0.055) / 1.055) ** 2.4)
    y = 0.2126 * lin[..., 0] + 0.7152 * lin[..., 1] + 0.0722 * lin[..., 2]
    return np.where(y <= 0.0031308, 12.92 * y, 1.055 * y ** (1 / 2.4) - 0.055)  # kembali ke nilai tampil (gamma)


def area_gambar(y, atas=0.09, bawah=0.70):
    h = y.shape[0]
    return y[int(h * atas):int(h * bawah)]


def potong_lembar(path, grid, jumlah, label_atas):
    im = Image.open(path).convert('RGB')
    kol, bar = grid
    w, h = im.size[0] / kol, im.size[1] / bar
    out = []
    for i in range(jumlah or kol * bar):
        c, r = i % kol, i // kol
        box = (round(c * w), round(r * h + label_atas * h), round((c + 1) * w), round((r + 1) * h))
        out.append((f'shot {i + 1}', im.crop(box)))
    return out


def baca_folder(path):
    nama = sorted(f for f in os.listdir(path) if f.lower().endswith(('.png', '.jpg', '.jpeg')))
    return [(os.path.splitext(n)[0], Image.open(os.path.join(path, n))) for n in nama]


def sidik(y):
    """gambar kecil 12x20 dinormalkan, untuk membandingkan susunan gelap-terang antar shot"""
    k = np.asarray(Image.fromarray((np.clip(y, 0, 1) * 255).astype(np.uint8)).resize((12, 20), Image.BILINEAR), dtype=np.float32)
    k -= k.mean()
    n = np.linalg.norm(k)
    return k.ravel() / n if n > 1e-3 else k.ravel()


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('sumber')
    ap.add_argument('--grid', help='KOLOMxBARIS untuk lembar kontak, mis. 8x8')
    ap.add_argument('--jumlah', type=int, default=0)
    ap.add_argument('--label-atas', type=float, default=0.0, help='porsi tinggi tiap petak yang berisi label (dibuang)')
    ap.add_argument('--mirip', type=float, default=0.93)
    ap.add_argument('--maks-mirip', type=int, default=2, help='berapa kali susunan yang sama boleh muncul dalam satu video')
    a = ap.parse_args()
    if a.grid:
        kol, bar = (int(v) for v in a.grid.lower().split('x'))
        shots = potong_lembar(a.sumber, (kol, bar), a.jumlah, a.label_atas)
    else:
        shots = baca_folder(a.sumber)
    if not shots:
        sys.exit('tidak ada gambar')

    baris, sid, gagal = [], [], 0
    for nama, im in shots:
        y = area_gambar(luma(im))
        m = dict(terang=float(y.mean()), hitam=float((y < 0.05).mean()), sorot=float(np.percentile(y, 95)),
                 pisah=float(np.percentile(y, 90) - np.percentile(y, 10)))
        cat = []
        if m['terang'] < AMBANG['terang']: cat.append('terlalu gelap')
        if m['hitam'] > AMBANG['hitam']: cat.append('banyak hitam pekat')
        if m['sorot'] < AMBANG['sorot']: cat.append('tidak ada bidang terang')
        if m['pisah'] < AMBANG['pisah']: cat.append('siluet tidak terpisah dari latar')
        gagal += bool(cat)
        baris.append((nama, m, cat))
        sid.append(sidik(y))

    S = np.array(sid) @ np.array(sid).T
    n = len(shots)
    grup, dipakai = [], set()
    for i in range(n):
        if i in dipakai: continue
        g = [j for j in range(i, n) if S[i, j] >= a.mirip and j not in dipakai]
        dipakai.update(g)
        if len(g) > 1: grup.append(g)
    berurutan = [(i, i + 1) for i in range(n - 1) if S[i, i + 1] >= a.mirip]

    print(f"{'shot':<12}{'terang':>8}{'hitam':>8}{'sorot':>8}{'pisah':>8}  catatan")
    for nama, m, cat in baris:
        print(f"{nama:<12}{m['terang']:>8.2f}{m['hitam']:>8.2f}{m['sorot']:>8.2f}{m['pisah']:>8.2f}  {', '.join(cat)}")
    print()
    print(f'Kecerahan: {gagal} dari {n} shot gagal (ambang terang>={AMBANG["terang"]}, hitam<={AMBANG["hitam"]}, '
          f'sorot>={AMBANG["sorot"]}, pisah>={AMBANG["pisah"]}).')
    lebih = [g for g in grup if len(g) > a.maks_mirip]
    for g in grup:
        tanda = '  << terlalu sering' if len(g) > a.maks_mirip else ''
        print(f"Susunan mirip ({len(g)}x): {', '.join(shots[j][0] for j in g)}{tanda}")
    for i, j in berurutan:
        print(f'Berurutan dan mirip: {shots[i][0]} -> {shots[j][0]} (ganti framing)')
    ok = gagal == 0 and not lebih and not berurutan
    print('LULUS' if ok else 'PERLU DIPERBAIKI')
    sys.exit(0 if ok else 1)


if __name__ == '__main__':
    main()
