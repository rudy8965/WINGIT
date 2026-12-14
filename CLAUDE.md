# Panduan kerja WINGIT

## Aturan utama: selalu buat baru, jangan ubah yang lama

Aturan dari pemilik repo (berlaku sejak 12 Desember 2026):

> Setiap ada adegan yang membutuhkan karakter, latar, tempat, atau aset, buat yang baru. Tidak boleh memodifikasi karakter atau aset yang sudah ada.

Artinya, untuk setiap video baru:

- Buat karakter, latar, tempat dan aset baru di file baru (misalnya `remotion/src/<nama-video>/` atau file baru di `remotion/src/studio/`).
- Jangan mengedit file karakter atau aset yang sudah ada, termasuk mesin tokoh, `aset.tsx`, `aset2.tsx`, `latarHidup.tsx` dan aset di folder video lama.
- Boleh mengimpor bantuan umum (warna, palet, `angin.tsx`) tanpa mengubahnya.
- Kalau sebuah aset lama perlu versi lain, buat salinan baru dengan nama baru, lalu ubah salinannya.
- Adegan juga dibuat baru untuk setiap video, jangan mengambil adegan dari video sebelumnya.

## Sebelum menyimpan

Kirim pratinjau (gambar atau video) ke pemilik repo dulu. Commit dan push hanya setelah disetujui.
