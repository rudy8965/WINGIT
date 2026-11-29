# Quality Control

`engine/quality-control/qc.mjs` → `qc-report.json` (+ ringkasan di terminal). **Lulus hanya jika semua pemeriksaan berlevel *error* lulus**; *warning* dicatat tetapi tidak menggagalkan. `produce` keluar dengan kode 1 bila QC gagal dan tidak menyebut video siap.

| Kategori | Pemeriksaan (error kecuali disebut) |
|---|---|
| visual | karakter konsisten antar-scene; semua scene punya lokasi; lokasi konsisten (warning); gerakan sesuai narasi (warning); properti tersedia (warning) |
| animation | tidak ada anggota terlepas (semua kombinasi karakter×gerakan dicuplik); kaki tidak menembus tanah; transisi gerakan punya jalur state machine |
| narration | scene/aksi/kamera/waktu valid; tiap aksi punya bukti kutipan; durasi scene 1–60 dtk (warning) |
| audio_subtitle | cue valid (≤2 baris, tidak bertumpuk); teks = narasi; mencakup durasi; timing dari audio (warning) |
| safe_area | kotak subtitle **terukur** di dalam area aman; judul/subtitle tidak keluar, bertumpuk, atau menutupi wajah (diperiksa tiap 0,5 dtk) |
| video | resolusi, fps, kodek (h264/yuv420p/aac), durasi, audio sepanjang video, dapat didekode penuh; resolusi akhir (warning, gagal pada mode pratinjau `--width`); audio narasi ada (warning) |
| thumbnail | dibuat, ukuran font, teks terukur di area aman, tidak menutupi wajah |

Tes QC (`tests/render.test.mjs`) membuktikan QC menolak: karakter berganti desain, lokasi hilang, cue rusak, subtitle ≠ narasi, video dengan resolusi/fps/kodek/durasi salah, video tidak terdekode, serta tanpa video/thumbnail.
