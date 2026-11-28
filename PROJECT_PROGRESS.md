# PROJECT PROGRESS

Terakhir diperbarui: 2026-11-28

Pengujian: `npm test` → 49 tes lulus; `npm run validate` lulus (lokal, belum terlihat hasil CI di GitHub).

## PHASE 1 — Foundation: SELESAI
- Struktur folder, skema data, Asset Registry otomatis, validator, CI, dokumentasi.
- Belum ada LICENSE (menunggu keputusan pemilik repo).

## PHASE 2 — Character Library: SEBAGIAN (12 dari 80 karakter)
Selesai:
- Character DNA + rig berlapis 12 tulang + 12 karakter unik (8 manusia, 4 supernatural), semuanya divalidasi (rig, id, SVG).
- Verifikasi visual: `docs/contact-sheet-*.png`.
Belum:
- 68 karakter lagi (22 manusia, 26 supernatural, 20 pendukung).
- Tampak depan/belakang/tiga perempat, ekspresi wajah.

## PHASE 3 — Rigging and Motion: SEBAGIAN (10 dari 30+ gerakan)
Selesai:
- Forward kinematics, grounding, walking cycle (contact/down/passing/up), running cycle (anticipation/stride/airborne/landing/recovery), personalisasi gerak per karakter.
- Gerakan: idle, walk, walk_slow, sneak, run, sprint, look_back, fear, float, hop.
- State machine 17 status dengan validasi; 8 status sudah punya gerakan.
- Preview interaktif `app/index.html` (dites dengan lingkungan DOM tiruan; belum dilihat langsung di browser sungguhan).
Belum:
- 20+ gerakan lagi (merangkak, jatuh, duduk, berlutut, menunjuk, buka pintu, dst.) dan gerakan supernatural lain (meluncur, kepala berputar, muncul, menghilang, berubah bentuk).
- Foot lock, blending antar-gerakan, interaksi properti.

## PHASE 4 — Environment Library (target 320 lokasi): BELUM DIMULAI (0 lokasi)
## PHASE 5 — Props and Effects (target 100 properti, 20 efek): BELUM DIMULAI (0)
## PHASE 6 — Narrative Engine: BELUM DIMULAI
## PHASE 7 — Storyboard and Camera: BELUM DIMULAI
## PHASE 8 — Audio and Subtitle: BELUM DIMULAI
## PHASE 9 — Rendering and Thumbnail: BELUM DIMULAI (video belum bisa dirender)
## PHASE 10 — Final Integration: BELUM DIMULAI

## Kendala
- FFmpeg dan renderer rasterisasi belum menjadi bagian repo (resvg dipakai di luar repo hanya untuk verifikasi visual).
- Skala target (80 karakter, 320 lokasi, 100 properti) tidak realistis dalam satu sesi; dikerjakan bertahap.

## Langkah berikutnya
Phase 4 batch pertama (10–20 lokasi dengan 8 layer), atau melengkapi Phase 2/3 (lebih banyak karakter dan gerakan). Urutan ditentukan pemilik proyek.
