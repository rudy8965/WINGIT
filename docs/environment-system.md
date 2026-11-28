# Environment System

Sumber kebenaran: `engine/environment-animation/locations-a.mjs` dan `locations-b.mjs` (komposisi tiap lokasi), `compose.mjs` (layer atmosfer, preview, metadata), `svg.mjs` (primitif). `npm run build` menulis semuanya ke `assets/environments/<kategori>/<LOC-id>-<slug>/` dan memperbarui `data/environments.json`.

## 8 layer per lokasi (1920 × 1080, SVG)

Urutan gambar: sky → distant → background → main → foreground → fog → lighting → shadow. Karakter disisipkan di antara `main` dan `foreground`.

- `sky`: buram (latar belakang). Untuk interior dan gua berisi dinding/rongga belakang.
- `distant`: siluet terjauh (punggung bukit, gunung). `background`: elemen menengah-jauh.
- `main`: bidang tempat aksi, garis tanah pada y = 880. `foreground`: elemen terdekat (rumput, akar, batu).
- `fog`, `lighting`, `shadow`: atmosfer. `lighting` digambar dari daftar `lights` di metadata (tiap lampu = satu cahaya); `shadow` berisi vinyet dan bayangan panjang.
- `parallax` di metadata: pengali gerak kamera per layer (sky 0.02 … foreground 1.6).

## Metadata (`meta.json`)

`ground_y`, `character_scale`, `lights` (posisi, radius, warna, `flicker` 0–1 untuk animasi nyala), `beams` (berkas cahaya), `fog`, dan `anchors`: posisi permanen objek penting (pintu, sumur, jembatan, …) agar lokasi yang sama konsisten antar-scene. Divalidasi: semua posisi harus berada di dalam kanvas.

## Batch 1 (14 dari target 320)

Satu lokasi per kategori: LOC-0001 Desa Terpencil, 0002 Rumah Joglo Tua, 0003 Hutan Bambu, 0004 Kuburan Desa, 0005 Rumah Sakit Terbengkalai, 0006 Sekolah Tua, 0007 Sawah Berkabut, 0008 Jembatan Bambu di Atas Sungai Gelap, 0009 Pohon Beringin Keramat, 0010 Gua Tersembunyi, 0011 Dermaga Tua, 0012 Dapur Tradisional, 0013 Jalan Desa Berkelok, 0014 Gerbang Alam Gaib.
Contact sheet: `docs/environments-1.png`, `docs/environments-2.png`.

## Batasan saat ini

- Hanya 14 dari 320 lokasi. Distribusi per kategori baru 1 dari target 15–30.
- Format aset baru SVG; PNG transparan per layer belum dibuat (butuh rasterizer di pipeline).
- Layer `sky`, `fog`, `lighting`, `shadow` dibangun dari fungsi bersama dengan parameter per lokasi; komposisi `distant`/`background`/`main`/`foreground` ditulis khusus per lokasi.
- Bentuk masih sederhana (siluet vektor); belum ada animasi lingkungan (kabut bergerak, nyala api, goyangan pohon) — baru metadata `flicker` yang tersedia.
- Beberapa lokasi (mis. dermaga, jalan) sangat gelap; kabut di layer `fog` dapat menutupi karakter yang berdiri di bidang `main`.
