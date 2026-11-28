# WINGIT — RH STORY Silhouette Studio

Platform produksi animasi horor siluet wayang Indonesia: naskah + audio narasi → storyboard → animasi → video Shorts/long → thumbnail.

**Status: Phase 1 selesai; Phase 2 dan 3 sebagian (12 karakter, 10 gerakan, state machine, preview). Fase 4–10 belum dikerjakan.** Lihat [PROJECT_PROGRESS.md](PROJECT_PROGRESS.md) untuk rincian jujur apa yang ada dan apa yang belum.

## Menjalankan

Butuh Node.js 20+. Tidak ada dependensi eksternal.

```
npm test          # uji validator
npm run validate  # validasi seluruh data & aset
npm run build     # bangun aset karakter, data/*.json, registry, dan app/index.html
npm run registry  # bangun ulang data/asset-registry.json dari data/*.json
```

## Struktur

Lihat [docs/architecture.md](docs/architecture.md).

## Preview animasi

Buka `app/index.html` di browser (file mandiri). Contact sheet: `docs/contact-sheet-1.png`, `docs/contact-sheet-2.png`.
