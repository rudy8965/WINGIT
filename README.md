# WINGIT — RH STORY Silhouette Studio

Platform produksi animasi horor siluet wayang Indonesia: naskah + audio narasi → storyboard → animasi → video Shorts/long → thumbnail.

**Status: PHASE 1 (Foundation) selesai. Fase 2–10 belum dikerjakan.** Lihat [PROJECT_PROGRESS.md](PROJECT_PROGRESS.md) untuk rincian jujur apa yang ada dan apa yang belum.

## Menjalankan

Butuh Node.js 20+. Tidak ada dependensi eksternal.

```
npm test          # uji validator
npm run validate  # validasi seluruh data & aset
npm run registry  # bangun ulang data/asset-registry.json dari data/*.json
```

## Struktur

Lihat [docs/architecture.md](docs/architecture.md).
