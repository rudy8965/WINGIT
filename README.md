# WINGIT — RH STORY Silhouette Studio

Platform produksi animasi horor siluet wayang Indonesia: naskah + audio narasi → storyboard → animasi → video Shorts/long → thumbnail.

**Status: alur naskah → video MP4 (long dan Shorts) + subtitle + thumbnail + QC sudah berjalan dari ujung ke ujung, tetapi jumlah aset masih jauh di bawah target (12 dari 80 karakter, 14 dari 320 lokasi, 0 dari 100 properti). Belum "selesai" menurut Definition of Done; lihat [PROJECT_PROGRESS.md](PROJECT_PROGRESS.md).** Lihat [PROJECT_PROGRESS.md](PROJECT_PROGRESS.md) untuk rincian jujur apa yang ada dan apa yang belum.

## Kelir Engine (Python): video bergaya referensi "Minta Kepala"

Folder [`kelir_engine/`](kelir_engine/README.md) berisi mesin produksi video terpisah (Python, tanpa Node) yang membuat video siluet kelir 1080×1920 dari file cerita teks: karakter siluet dari video referensi, 12 lokasi, kamera, suara offline, subtitle, dan QC otomatis.

```
cd kelir_engine
pip install numpy pillow          # plus: ffmpeg, espeak-ng, mbrola-id1 (lihat kelir_engine/README.md)
python3 tests/test_engine.py
python3 -m engine produce stories/03_karakter_referensi.txt
```

## Menjalankan

Butuh Node.js 20+. Tidak ada dependensi eksternal.

```
npm test          # uji validator
npm run validate  # validasi seluruh data & aset
npm run build     # bangun aset karakter, data/*.json, registry, dan app/index.html
npm run example   # analisis naskah contoh (Narrative Engine)
npm run produce -- naskah.txt --format both   # naskah → video MP4, SRT, thumbnail, QC (butuh ffmpeg + npm install)
npm run registry  # bangun ulang data/asset-registry.json dari data/*.json
```

## Struktur

Lihat [docs/architecture.md](docs/architecture.md).

## Preview animasi

Buka `app/index.html` di browser (file mandiri). Contact sheet karakter: `docs/contact-sheet-*.png`; lokasi: `docs/environments-*.png`.

## Naskah → scene

`node scripts/analyze-story.mjs naskah.txt --out hasil.json` — lihat [docs/narrative-engine.md](docs/narrative-engine.md) dan `examples/`.

## Storyboard

Buka `examples/rudi-desa.storyboard.html` di browser. Lihat [docs/storyboard-system.md](docs/storyboard-system.md).

## Produksi video

```
npm install                      # memasang @resvg/resvg-js
npm run produce -- examples/rudi-desa.txt --format both --out out/rudi-desa
```

Butuh FFmpeg/ffprobe dan font DejaVu Sans. Contoh hasil (21 detik): `examples/output/rudi-desa/long/` (1920×1080) dan `.../shorts/` (1080×1920): `video.mp4`, `video.srt`, `thumbnail.png/.jpg`, `metadata.json`, `qc-report.json`. Dokumentasi: [rendering](docs/rendering-system.md), [safe area](docs/safe-area-system.md), [subtitle](docs/subtitle-system.md), [thumbnail](docs/thumbnail-system.md), [QC](docs/quality-control.md).
