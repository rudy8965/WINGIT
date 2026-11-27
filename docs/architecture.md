# Arsitektur RH STORY

## Alur produksi (target)

naskah (+ audio) → Narrative Engine → Scene Generator → Asset Registry → Action Classifier → Storyboard (bisa diedit) → Animation + Camera → Audio Sync → Subtitle → Safe Area check → Renderer → Quality Control → Thumbnail.

Setiap tahap membaca dan menulis JSON, sehingga satu tahap bisa diulang tanpa mengulang seluruh produksi (render ulang per scene).

## Yang sudah ada (Phase 1)

- `data/*.json`: katalog aset (characters, environments, props, motions, effects). Format: `{ "schema_version": 1, "items": [...] }`.
- `data/asset-registry.json`: indeks semua ID aset, dibangun otomatis dari `data/*.json`.
- `scripts/validate.mjs`: memeriksa JSON, format ID (`CHR-0001`, `LOC-0001`, `PRP-0001`, `MOT-0001`, `FX-0001`), ID duplikat, kategori, field wajib, keberadaan file aset, path tidak aman, SVG/PNG/JSON aset, 8 layer lingkungan, dan sinkronisasi registry.
- `tests/`: uji validator dengan proyek sementara (kasus valid dan 10 kasus rusak).
- `.github/workflows/ci.yml`: menjalankan test dan validasi setiap push.

## Konvensi aset

- ID permanen: prefiks + 4 digit. Variasi cuaca/cahaya bukan lokasi baru.
- Lingkungan wajib punya 8 layer: sky, background, distant, main, foreground, fog, lighting, shadow.
- Kategori lokasi: villages, traditional-houses, forests, cemeteries, abandoned-buildings, public-facilities, plantations, waterways, spiritual-places, caves-mountains, coastal, interiors, roads-transport, fantasy-horror.

## Rencana teknis rendering (belum dibangun)

Scene dirender sebagai SVG berlapis, di-rasterisasi per frame, lalu digabung dengan audio dan subtitle memakai FFmpeg ke MP4 (H.264 + AAC). Pilihan renderer rasterisasi akan diputuskan dan diuji di Phase 9.
