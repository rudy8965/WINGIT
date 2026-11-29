# Safe Area System

`engine/safe-area/safe-area.mjs`. Area aman dihitung dari rasio layar (responsif), bukan angka tetap per platform.

| Format | Ukuran | Margin atas / bawah / kiri / kanan |
|---|---|---|
| long (16:9) | 1920×1080 | 6% / 10% / 6% / 6% |
| shorts (9:16) | 1080×1920 | 8% / 22% / 6% / 16% (tombol di kanan, judul dan deskripsi di bawah) |
| persegi / rasio lain | otomatis | berdasarkan orientasi (landscape, portrait, square) |

**Catatan jujur:** margin adalah perkiraan konservatif untuk antarmuka YouTube, bukan angka resmi. Ubah `MARGINS` bila perlu.

## Validasi dan perbaikan otomatis

- `validateBoxes(boxes, safe, obstacles)`: mendeteksi teks keluar area aman, teks bertumpuk, dan teks menutupi wajah tokoh (`outside_safe`, `overlap_box`, `overlap_obstacle`).
- `fixBox(rect, safe, avoid)`: menggeser kotak ke dalam area aman dan menjauh dari penghalang; melapor `ok: false` bila tidak mungkin.
- Subtitle dipasang di bagian bawah area aman; judul di bagian atas. Judul panjang dibungkus dua baris dan dipusatkan di tengah **area aman** (bukan tengah layar). Subtitle yang terlalu lebar otomatis mengecil.
- QC (`engine/quality-control/qc.mjs`) mengukur kotak teks **sebenarnya** dengan rasterizer (`getBBox`) dan memeriksa frame tiap 0,5 detik, termasuk terhadap posisi wajah tokoh yang dihitung dari pose.

## Batasan
- Overlay debug area aman tersedia di renderer (`debugSafe`) tetapi belum ada tombol di editor storyboard.
- Penghindaran wajah hanya untuk subtitle dan thumbnail, bukan untuk elemen lain.
