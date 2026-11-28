# WINGIT — RH STORY Silhouette Studio

Platform produksi animasi horor siluet wayang Indonesia: naskah + audio narasi → storyboard → animasi → video Shorts/long → thumbnail.

**Status: Phase 1 selesai; Phase 2, 3, 4, dan 6 sebagian (12 karakter, 10 gerakan, state machine, preview, 14 lokasi, Narrative Engine). Fase 5, 7–10 belum dikerjakan.** Lihat [PROJECT_PROGRESS.md](PROJECT_PROGRESS.md) untuk rincian jujur apa yang ada dan apa yang belum.

## Menjalankan

Butuh Node.js 20+. Tidak ada dependensi eksternal.

```
npm test          # uji validator
npm run validate  # validasi seluruh data & aset
npm run build     # bangun aset karakter, data/*.json, registry, dan app/index.html
npm run example   # analisis naskah contoh (Narrative Engine)
npm run registry  # bangun ulang data/asset-registry.json dari data/*.json
```

## Struktur

Lihat [docs/architecture.md](docs/architecture.md).

## Preview animasi

Buka `app/index.html` di browser (file mandiri). Contact sheet karakter: `docs/contact-sheet-*.png`; lokasi: `docs/environments-*.png`.

## Naskah → scene

`node scripts/analyze-story.mjs naskah.txt --out hasil.json` — lihat [docs/narrative-engine.md](docs/narrative-engine.md) dan `examples/`.
