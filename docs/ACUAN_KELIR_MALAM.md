# Acuan gaya akun TikTok @kelirmalam (dilihat 12 Desember 2026)

Dilihat langsung di tiktok.com tanpa masuk akun: profil (2,6 juta pengikut, cerita seram Nusantara, seri bertahap
per playlist: Sehelai, Sareupna, Tali, Paku, Angin dari Laut, dll.) dan dua video seri "Sareupna" (bagian 2, 1:14;
bagian 3, 1:20). Ini catatan pengamatan dengan kata-kata sendiri, bukan salinan aset. Watermark akun tidak ditiru.

## Yang paling menentukan "rasa kelir"
1. **Layar wayang, bukan dunia 3D.** Latar adalah bidang kain/kertas yang disinari dari belakang: gradasi hangat
   lebar (jingga kemerahan saat senja, ambar di dalam rumah, cokelat hampir hitam saat malam), kontras rendah,
   tekstur kain halus. Tidak ada titik cahaya tajam selain satu sumber kecil.
2. **Siluet bertepi lembut.** Tokoh dan benda hitam pekat tetapi tepinya sedikit kabur, seperti bayangan wayang
   yang berjarak dari layar. Lapisan paling depan (bambu, daun, tokoh besar) kabur kuat; lapisan tengah paling tajam.
3. **Bayangan proyeksi besar.** Benda di luar bingkai menjatuhkan bayangan raksasa yang sangat kabur di layar
   (rumah, rumpun bambu melengkung seperti terowongan, pola anyaman gedek). Ini yang membuat bingkai terasa penuh
   walau isinya sedikit.
4. **Isi sedikit, ruang kosong banyak.** Satu sampai tiga unsur per bingkai: satu tokoh kecil dari samping/belakang,
   satu benda utama (pancuran, ember, pintu). Garis tanah kira-kira 55–62% tinggi, pita kabut tipis di garis tanah,
   sepertiga bawah gelap untuk subtitle.
5. **Satu aksen terang.** Benda putih krem kecil (ember) atau api lilin/teplok kecil yang realistis dengan cahaya
   lembut di sekitarnya. Pintu yang bercahaya redup di malam hari.
6. **Kamera tenang.** Dorong pelan atau diam, sesekali geser; perubahan sudut lewat potongan antarshot (wide, medium
   samping, close-up tangan/benda, dari belakang), disolf pendek.

## Teks
- Judul seri di tengah atas, serif kapital berjarak lebar, kecil, krem pudar: "SAREUPNA · BAGIAN 2".
- Subtitle sans humanis krem, rata tengah, sekitar 75% tinggi layar; kalimatnya pendek (1 baris, kadang 2).
- Dialog: warna jingga, nama pembicara kecil kapital di atasnya.

## Dampak ke pipeline WINGIT (mesin `remotion/src/studio`)
- `Layar`: latar kain bergradasi + tekstur `kkain.png` + pita kabut, per suasana (senja, dalam, malam, siang).
- `Lapis kabur={n}`: lapisan depan/jauh dengan blur dan tepi lembut; tokoh di lapisan tengah dengan blur tipis.
- `BayanganBesar`: bayangan proyeksi raksasa yang kabur (rumah, bambu, gedek) untuk mengisi bingkai.
- Satu sumber cahaya: `LampuMinyak` (api berkedip) atau pintu/jendela redup; bayangan tokoh menjauhi sumber itu.
- Tetap memakai tokoh dari mesin Tokoh dan preset yang sudah ada.

## Hasil pengamatan semua seri (12 Des 2026) dan cara memakainya di studio WINGIT

Pola yang dipakai (tanpa menyalin tokoh, adegan, atau aset mereka):
- Siluet hitam pekat datar di dunia hangat oranye-cokelat; satu lilin atau pelita; bayangan besar kabur di dinding.
- Dinding anyaman (tiga garis sejajar berselang arah), papan bercelah cahaya bulan, gedek; pita lantai gelap di bawah; subtitle di area gelap.
- Shot: lebar dengan tokoh kecil, sisipan benda (kendi, lilin, jam), close-up siluet kepala, api sangat dekat.
- Palet: amber malam, sepia siang, biru gaib, kelabu fajar.

Identitas WINGIT sendiri (bukan tiruan kanal lain): judul dan kartu "Bersambung" memakai Special Elite,
sampul berupa ilustrasi khusus dengan tokoh bergaris tepi putih tipis bercahaya, tanpa watermark, tanpa SFX.

Aset ada di `remotion/src/studio/aset.tsx` (Ruang, Bayang, Siluet, Pelita, props, Langit, Bukit, Kelapa, Pisang,
Beringin, RumahPanggung, AtapGenteng, Tanah, Kabut, GarisCahaya, BersamaTokoh + Selendang).
Mesin cerita: `remotion/src/studio/Cerita.tsx`; contoh lengkap: `remotion/src/studio/kendi/`.
Pratinjau: ubah `pratinjau.json`, push ke cabang kerja, workflow Pratinjau merender dan meng-commit `pratinjau/`.

Aset bagian 2 ada di `remotion/src/studio/aset2.tsx`, versi WINGIT sendiri (tidak menyalin gambar mereka):
- Kampung modern malam: LampuJalan (laron), TiangListrik, MenaraListrik, Motor, PosRonda (kentongan), Kucing, Bambu, PagarBambu.
- Dalam rumah: RumahPotong (penampang), LayarKelir (layar dalam layar), Rak, Gelas, Ember, TaliGulung, Sisir, Paku, Tangan, Jendela (bayangan tangan), CoretanArang, Kerikil.
- Laut dan nelayan: Laut (pantulan bulan), Perahu, BaskomKepiting, Sumur, Jemuran.
- Hutan dan makam: PohonHutan, JalanSetapak, Nisan.
Lembar contoh: komposisi `LembarAsetStudio` dan `LembarAsetStudio2`.
