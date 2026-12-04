# Tampilan "kelir" (`--look kelir`)

Meniru gaya video referensi "Angin Dari Laut · Bagian 5/5" (Shorts 9:16, siluet di atas layar wayang amber).

Pakai:
```
node scripts/produce.mjs examples/angin-dari-laut-5.txt --format shorts --fps 30 --lines --look kelir \
  --series "ANGIN DARI LAUT · BAGIAN 5 / 5" --end-card --end-note "Bagian terakhir" [--handle "@namakanal"] \
  --audio narasi.wav --timings examples/angin-dari-laut-5.timings.json --cast "Mama Selfi=CHR-0002" ...
```

Yang ditiru: latar amber bercahaya per waktu (pagi/sore/malam), tokoh dan latar jadi siluet satu nada, garis tanah di 62 % tinggi layar vertikal dengan bidang gelap di bawah untuk subtitle, vinyet, header seri berjarak huruf, subtitle krem (narasi) / amber (dialog) dengan label pembicara kapital dan fade 0,25 dtk, butiran film (noise ffmpeg), satu baris naskah = satu bidikan (`--lines`), kartu penutup "Tamat", watermark handle bergantian kiri/kanan tiap 9 dtk.

Format naskah: `[NAMA] teks` = dialog; `{LOC-xxxx}` di awal baris = paksa lokasi mulai baris itu.

Keterbatasan jujur (Desember 2026):
- Naskah `examples/angin-dari-laut-5.*` (74 baris) dibaca ulang dari subtitle referensi dengan ketelitian ±1,5 dtk; label pembicara dan pemeran per baris ditebak dari warna teks dan gambar referensi.
- 12 lokasi komposisi baru (LOC-0043..0054) menyerupai adegan referensi, tapi sederhana: tokoh masih berdiri kaku dengan pose generik (belum berlutut, menahan jendela, terbaring, menunjuk), tidak ada close-up tangan/kain, tikar dan lampu masih polos, tokoh Nene/Ade/Nando memakai aset generik terdekat.
- Transisi antarscene masih dip-to-black pendek, bukan crossfade.
- Handle watermark referensi tidak disalin; isi sendiri lewat `--handle`.
