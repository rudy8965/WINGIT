# Rendering System

```
npm run produce -- naskah.txt --format long|shorts|both [--fps 24] [--audio narasi.wav] [--out folder] [--cast Nama=CHR-0001] [--title "Judul"] [--width 640]
```

Alur (`scripts/produce.mjs`): audio (opsional) → analisis naskah → storyboard (durasi dikuantisasi ke frame) → metadata → subtitle + area aman → render per scene → mux audio → uji dekode → thumbnail → QC → tulis keluaran.

Keluaran di folder `--out`: `video.mp4` (H.264 + AAC), `video.srt`, `thumbnail.png/.jpg`, `metadata.json`, `understanding.json`, `storyboard.json`, `qc-report.json`. Contoh hasil: `examples/output/rudi-desa/{long,shorts}/`.

## Cara kerja

- **Frame** (`engine/renderer/frame.mjs`): SVG per frame. Tokoh beranimasi mengikuti linimasa aksi dari naskah dengan *blending* antar-gerakan; kamera bergerak sepanjang scene (zoom/pan dari preset) dan mengikuti tokoh yang berjalan; layer bergeser dengan *parallax*; kabut melayang dan lampu berkedip; transisi (`fade_through_black`, fade awal/akhir); judul di area aman atas; subtitle.
- **Shorts**: potongan vertikal 9:16 dari lokasi 16:9 yang mengikuti tokoh (lokasi belum punya komposisi vertikal sendiri). Aset vektor sehingga tidak pecah.
- **Raster dan encode**: `@resvg/resvg-js` → PNG → FFmpeg (libx264, yuv420p, `-g` 2 detik, tanpa B-frame agar klip dapat digabung tanpa re-encode).
- **Render ulang per scene**: tiap scene jadi klip `cache/clip-<hash>.mp4`. Hash memuat semua yang memengaruhi piksel (versi renderer, format, fps, isi scene, aksi, kamera, aset lokasi/rig, cue, judul). Mengubah satu scene hanya merender scene itu; durasi dikuantisasi ke kelipatan frame dan cue diselaraskan ke grid frame sehingga scene lain tidak ikut berubah.
- **Audio**: WAV narasi (PCM 16-bit / float32) → deteksi jeda → timing kalimat (`engine/audio-sync/wav.mjs`). Tanpa audio, dibuat trek AAC **senyap** dan timing hanya estimasi.

## Pelajaran teknis (tercatat karena nyata terjadi)
- resvg crash bila elemen ber-atribut `opacity` seluruhnya berada di luar kanvas → semua primitif memakai `fill-opacity`/`stroke-opacity`.
- Objek native resvg hanya dibebaskan di macrotask; tanpa `setImmediate` per frame memori bocor ±9 MB/frame (1920×1080) dan proses dibunuh sistem. Ada tes regresi memori.
- Proses latar belakang di lingkungan pengembangan ikut berhenti saat sesi selesai; render panjang dijalankan di latar depan.

## Kinerja (terukur di mesin 1 inti)
Video contoh 21 detik, 512 frame, 1920×1080 atau 1080×1920: ±75 detik per format (±150 ms/frame). Render ulang dari cache: hitungan detik.

## Batasan
- Belum ada musik latar, efek suara, atau track subtitle lunak. `crossfade` diimplementasikan sebagai pudar gelap singkat, bukan crossfade sungguhan antar-frame dua scene.
- Hanya 24 fps (dan 8 fps pada tes) yang diuji; 30 fps seharusnya bekerja tetapi belum dijalankan penuh.
- Hasil hanya diuji dengan `ffprobe` dan dekode penuh FFmpeg, bukan pemutar video manusia/platform YouTube.
- Hanya satu preset kamera per scene yang dirender (shot pertama).
