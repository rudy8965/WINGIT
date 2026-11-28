# Character System

Sumber kebenaran: `engine/character-animation/character-defs.mjs` (Character DNA). `npm run build` menghasilkan, per karakter:
`assets/characters/<folder>/CHR-xxxx-<slug>.rig.json` (rig berlapis) dan `.svg` (pose diam, tampak samping), lalu memperbarui `data/characters.json`, `data/motions.json`, dan registry.

## Rig

Tulang (12): hips (akar), torso, neck, head, armU/armL (near & far), thigh/shin (near & far). Tiap tulang punya `offset` sendi relatif ke parent; bentuk SVG digambar di ruang lokal sendi sehingga rotasi di pivot menghasilkan gerakan alami. `draw` adalah daftar item berurutan-z (aksesori dan pakaian ikut tulang tempat menempel). `ground` adalah titik kontak tanah.

Bentuk tubuh (proporsi), aksesori, dan gaya gerak (`style`: speed, stride, armSwing, lean, hunch) ditentukan per karakter.

## Batch 1 (12 dari target 80)

Manusia (8): CHR-0001 Ayah, 0002 Ibu, 0003 Kakek, 0004 Nenek, 0005 Pemuda, 0006 Anak Laki-laki, 0007 Dukun, 0008 Penjaga Malam.
Supernatural (4): CHR-0031 Pocong, 0032 Kuntilanak, 0033 Genderuwo, 0034 Tuyul.
Rentang ID dicadangkan sesuai target: manusia 0001–0030, supernatural 0031–0060, pendukung 0061–0080.

## Batasan saat ini

- Hanya tampak samping. Tampak depan, belakang, dan tiga perempat belum ada.
- Ekspresi wajah belum ada (kepala berupa siluet).
- Karakter pendukung (rombongan, kelompok) belum ada.
- Pocong, Kuntilanak, dan sebagian aksesori memakai bentuk kaku yang menempel pada tulang (tidak ada simulasi kain/rambut).
- Tongkat dan lentera ikut berayun bersama lengan sehingga terlihat janggal saat berlari.
