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

Keterbatasan jujur:
- Naskah `examples/angin-dari-laut-5.*` direkonstruksi dari OCR subtitle video referensi; baris yang tak terbaca dibuang (ada celah cerita, mis. sekitar detik 120, 138–142, 160–166, 172–176, 186–190, 204–212), dan label pembicara hanya ditebak dari label OCR/konteks.
- Waktu baris dari OCR (resolusi 1 dtk), bukan dari audio.
- Lokasi cerita (dinding papan bergaris arang, tiang tambatan berselendang putih, perahu cadik) belum ada sebagai aset khusus; dipakai lokasi terdekat di pustaka. Close-up, adegan kerumunan dan pose khusus belum direplikasi.
- Handle watermark referensi tidak disalin; isi sendiri lewat `--handle`.
