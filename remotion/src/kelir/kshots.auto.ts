import type { KShot } from './kshots';
// DIHASILKAN scripts/narasi_ke_shot.py — draft heuristik, rapikan manual.
export const KS_AUTO: KShot[] = [
  { r: [0, 1], sc: 'desa', o: {}, c: [], z: [1.02, 1.1], lum: 0.1 }, // Di sebuah desa terpencil di Jawa, ada sebuah rumah tua yang 
  { r: [1, 2], sc: 'luar', o: {}, c: [], z: [1.04, 1.16], lum: 0.05 }, // Konon, rumah itu tidak pernah benar-benar selesai dibangun.
  { r: [2, 3], sc: 'luar', o: {}, c: [], z: [1.3, 1.12], lum: 0.05 }, // Setiap kali pemiliknya memperbaiki satu bagian, bagian lainn
  { r: [3, 4], sc: 'belakang', o: { furn: true, kotak: true }, c: [], z: [1.3, 1.1], lum: 0.5 }, // Dinding yang sudah diplester tiba-tiba retak.
  { r: [4, 5], sc: 'luar', o: {}, c: [], z: [1.2, 1.6], lum: 0.05 }, // Atap yang baru dipasang mendadak roboh.
  { r: [5, 6], sc: 'tgagang', o: {}, c: [], z: [1.02, 1.1], lum: 0.1 }, // Bahkan pintu yang sudah diperbaiki, keesokan harinya kembali
  { r: [6, 7], sc: 'luar', o: {}, c: [], z: [1.04, 1.16], lum: 0.05 }, // Orang-orang tua di desa percaya, rumah tersebut sedang terke
  { r: [7, 8], sc: 'luar', o: {}, c: [], z: [1.3, 1.12], lum: 0.05 }, // Ada pula yang mengatakan bahwa tanah tempat rumah itu berdir
  { r: [8, 9], sc: 'luar', o: {}, c: [], z: [1.1, 1.3], lum: 0.05 }, // Dahulu, seorang lelaki bernama Wiryo nekat membeli rumah ter
  { r: [9, 10], sc: 'desa', o: {}, c: [], z: [1.2, 1.6], lum: 0.1 }, // Ia tidak percaya pada cerita mistis warga.
  { r: [10, 11], sc: 'desa', o: {}, c: [], z: [1.1, 1.02], lum: 0.1 }, // Baginya, semua itu hanyalah takhayul.
  { r: [11, 12], sc: 'luar', o: {}, c: [], z: [1.04, 1.16], lum: 0.05 }, // Selama beberapa minggu, Wiryo mulai merenovasi rumah itu.
  { r: [12, 13], sc: 'luar', o: {}, c: [], z: [1.3, 1.12], lum: 0.05 }, // Namun, kejadian aneh mulai bermunculan.
  { r: [13, 14], sc: 'tpalu', o: {}, c: [], z: [1.3, 1.1], lum: 0.4 }, // Setiap malam, ia mendengar suara orang memukul kayu dari dal
  { r: [14, 15], sc: 'tpalu', o: {}, c: [], z: [1.6, 1.2], lum: 0.4 }, // Tok... tok... tok...
  { r: [15, 16], sc: 'tpalu', o: {}, c: [], z: [1.1, 1.02], lum: 0.4 }, // Padahal, tidak ada seorang pun di sana.
  { r: [16, 16.5], sc: 'kamar', o: { bale: true, rak: true, kotak: true, lampu: true }, c: [{k:'duduk',x:780,y:1010,s:1.12}], z: [1.04, 1.16], lum: 0.35 }, // Suatu malam
  { r: [16.5, 17], sc: 'kamar', o: { bale: true, rak: true, kotak: true, lampu: true }, c: [{k:'wiryo',x:640,y:1880,s:3.0,dir:-1,rim:'f'}], z: [1.12, 1.3], lum: 0.35 }, // ketika sedang tidur, Wiryo terbangun karena mendengar suara 
  { r: [17, 18], sc: 'kamar', o: { bale: true, rak: true, kotak: true, lampu: true }, c: [{k:'wiryo',x:640,y:1880,s:3.0,dir:-1,rim:'f'}], z: [1.3, 1.1], lum: 0.35 }, // "Jangan diteruskan... rumah ini belum mengizinkanmu tinggal.
  { r: [18, 19], sc: 'tlampu', o: {}, c: [], z: [1.2, 1.6], lum: 0 }, // Wiryo langsung menyalakan lampu.
  { r: [19, 20], sc: 'tlampu', o: {}, c: [], z: [1.1, 1.02], lum: 0 }, // Tidak ada siapa-siapa.
  { r: [20, 21], sc: 'pagi', o: {}, c: [], z: [1.04, 1.16], lum: 0 }, // Keesokan harinya, ia menemukan sesuatu yang membuat tubuhnya
  { r: [21, 22], sc: 'belakang', o: { furn: true, kotak: true }, c: [{k:'wiryo',x:250,y:1190,s:1.9,dir:1,torch:true}, {k:'nenek',x:680,y:1190,s:1.1}], z: [1.12, 1.3], lum: 0.5 }, // Dinding yang kemarin sudah selesai diplester kembali hancur.
  { r: [22, 23], sc: 'belakang', o: { furn: true, kotak: true }, c: [{k:'wiryo',x:250,y:1190,s:1.9,dir:1,torch:true}, {k:'nenek',x:680,y:1190,s:1.1}], z: [1.3, 1.1], lum: 0.5 }, // Anehnya, di balik dinding itu terdapat bekas telapak tangan 
  { r: [23, 24], sc: 'belakang', o: { furn: true, kotak: true }, c: [{k:'wiryo',x:250,y:1190,s:1.9,dir:1,torch:true}, {k:'nenek',x:680,y:1190,s:1.1}], z: [1.2, 1.6], lum: 0.5 }, // Jumlahnya puluhan.
  { r: [24, 25], sc: 'kamar', o: { bale: true, rak: true, kotak: true, lampu: true }, c: [{k:'duduk',x:780,y:1010,s:1.12}], z: [1.02, 1.1], lum: 0.35 }, // Sejak saat itu, Wiryo mulai mengalami mimpi buruk.
  { r: [25, 26], sc: 'belakang', o: { furn: true, kotak: true }, c: [{k:'wiryo',x:250,y:1190,s:1.9,dir:1,torch:true}, {k:'nenek',x:680,y:1190,s:1.1}], z: [1.04, 1.16], lum: 0.5 }, // Dalam tidurnya, ia selalu melihat seorang perempuan tua berd
  { r: [26, 27], sc: 'belakang', o: { furn: true, kotak: true }, c: [{k:'wiryo',x:250,y:1190,s:1.9,dir:1,torch:true}, {k:'nenek',x:680,y:1190,s:1.1}], z: [1.12, 1.3], lum: 0.5 }, // Perempuan itu terus memukul dinding dan mengucapkan kalimat 
  { r: [27, 28], sc: 'belakang', o: { furn: true, kotak: true }, c: [{k:'wiryo',x:250,y:1190,s:1.9,dir:1,torch:true}, {k:'nenek',x:680,y:1190,s:1.1}], z: [1.3, 1.1], lum: 0.5 }, // "Belum selesai... belum selesai..."
  { r: [28, 29], sc: 'kamar', o: { bale: true, rak: true, kotak: true, lampu: true }, c: [{k:'wiryo',x:[140,480] as any,y:1190,s:1.7,dir:1,walk:0.7}], z: [1.2, 1.6], lum: 0.35 }, // Hingga suatu malam, Wiryo memberanikan diri mencari sumber s
  { r: [29, 30], sc: 'belakang', o: { furn: true, kotak: true }, c: [{k:'wiryo',x:[140,480] as any,y:1190,s:1.7,dir:1,walk:0.7,torch:true}, {k:'nenek',x:680,y:1190,s:1.1}], z: [1.02, 1.1], lum: 0.5 }, // Dengan membawa senter, ia berjalan menuju ruang belakang.
  { r: [30, 31], sc: 'belakang', o: { furn: true, kotak: true }, c: [{k:'wiryo',x:250,y:1190,s:1.9,dir:1,torch:true}, {k:'nenek',x:680,y:1190,s:1.1}], z: [1.04, 1.16], lum: 0.5 }, // Di sana, ia melihat seorang perempuan tua sedang membelakang
  { r: [31, 32], sc: 'belakang', o: { furn: true, kotak: true }, c: [{k:'wiryo',x:250,y:1190,s:1.9,dir:1,torch:true}, {k:'nenek',x:680,y:1190,s:1.1}], z: [1.12, 1.3], lum: 0.5 }, // Tangannya memegang palu.
  { r: [32, 33], sc: 'belakang', o: { furn: true, kotak: true }, c: [{k:'wiryo',x:250,y:1190,s:1.9,dir:1,torch:true}, {k:'nenek',x:680,y:1190,s:1.1}], z: [1.3, 1.1], lum: 0.5 }, // Ia terus memukul dinding yang sebenarnya sudah hancur.
  { r: [33, 34], sc: 'belakang', o: { furn: true, kotak: true }, c: [{k:'wiryo',x:250,y:1190,s:1.9,dir:1,torch:true}, {k:'nenek',x:680,y:1190,s:1.1}], z: [1.2, 1.6], lum: 0.5 }, // Wiryo mencoba memanggilnya.
  { r: [34, 35], sc: 'belakang', o: { furn: true, kotak: true }, c: [{k:'wiryo',x:250,y:1190,s:1.9,dir:1,torch:true}, {k:'nenek',x:680,y:1190,s:1.1}], z: [1.02, 1.1], lum: 0.5 }, // "Siapa kamu?"
  { r: [35, 36], sc: 'belakang', o: { furn: true, kotak: true }, c: [{k:'wiryo',x:250,y:1190,s:1.9,dir:1,torch:true}, {k:'nenek',x:680,y:1190,s:1.1}], z: [1.04, 1.16], lum: 0.5 }, // Perempuan itu berhenti.
  { r: [36, 37], sc: 'belakang', o: { furn: true, kotak: true }, c: [{k:'wiryo',x:250,y:1190,s:1.9,dir:1,torch:true}, {k:'nenek',x:680,y:1190,s:1.1,turn:1}], z: [1.12, 1.3], lum: 0.5 }, // Perlahan, kepalanya menoleh ke belakang.
  { r: [37, 38], sc: 'belakang', o: { furn: true, kotak: true }, c: [{k:'wiryo',x:250,y:1190,s:1.9,dir:1,torch:true}, {k:'nenek',x:680,y:1190,s:1.1}], z: [1.3, 1.1], lum: 0.5 }, // Namun, tubuhnya tetap menghadap dinding.
  { r: [38, 39], sc: 'wajah', o: {}, c: [], z: [1.2, 1.6], lum: 0 }, // Wajahnya pucat.
  { r: [39, 40], sc: 'wajah', o: {}, c: [], z: [1.1, 1.02], lum: 0 }, // Matanya hitam tanpa bola mata.
  { r: [40, 41], sc: 'wajah', o: {}, c: [], z: [1.16, 1.04], lum: 0 }, // Lalu ia tersenyum dan berkata...
  { r: [41, 42], sc: 'wajah', o: {}, c: [], z: [1.3, 1.12], lum: 0 }, // "Kamu mau menyelesaikan rumah ini?"
  { r: [42, 43], sc: 'wajah', o: {}, c: [], z: [1.1, 1.3], lum: 0 }, // Wiryo tidak mampu menjawab.
  { r: [43, 44], sc: 'belakang', o: { furn: true, kotak: true }, c: [{k:'wiryo',x:250,y:1190,s:1.9,dir:1,torch:true}, {k:'nenek',x:680,y:1190,s:1.1}], z: [1.2, 1.6], lum: 0.5 }, // Perempuan itu kemudian menunjuk ke arah dinding.
  { r: [44, 45], sc: 'belakang', o: { furn: true, kotak: true }, c: [{k:'wiryo',x:250,y:1190,s:1.9,dir:1,torch:true}, {k:'nenek',x:680,y:1190,s:1.1}], z: [1.02, 1.1], lum: 0.5 }, // "Kalau begitu... bantu kami membangunnya."
  { r: [45, 46], sc: 'tpalu', o: {}, c: [], z: [1.04, 1.16], lum: 0.4 }, // Seketika, dari balik dinding terdengar puluhan suara orang m
  { r: [46, 47], sc: 'pagi', o: {}, c: [], z: [1.12, 1.3], lum: 0 }, // Pagi harinya, warga menemukan rumah itu kembali kosong.
  { r: [47, 48], sc: 'pagi', o: {}, c: [], z: [1.1, 1.3], lum: 0 }, // Tidak ada Wiryo.
  { r: [48, 49], sc: 'pagi', o: {}, c: [], z: [1.6, 1.2], lum: 0 }, // Tidak ada barang-barangnya.
  { r: [49, 50], sc: 'desa', o: {}, c: [], z: [1.02, 1.1], lum: 0.1 }, // Hanya ada satu hal yang membuat warga ketakutan.
  { r: [50, 51], sc: 'belakang', o: { furn: true, kotak: true }, c: [{k:'wiryo',x:250,y:1190,s:1.9,dir:1,torch:true}, {k:'nenek',x:680,y:1190,s:1.1}], z: [1.04, 1.16], lum: 0.5 }, // Di dinding ruang belakang, terdapat tulisan menggunakan tana
  { r: [51, 52], sc: 'belakang', o: { furn: true, kotak: true }, c: [{k:'wiryo',x:250,y:1190,s:1.9,dir:1,torch:true}, {k:'nenek',x:680,y:1190,s:1.1}], z: [1.12, 1.3], lum: 0.5 }, // "SATU ORANG SUDAH MENJADI BAGIAN DARI RUMAH INI."
  { r: [52, 53], sc: 'luar', o: {}, c: [], z: [1.3, 1.1], lum: 0.05 }, // Sejak kejadian itu, tidak ada lagi warga yang berani membeli
  { r: [53, 54], sc: 'luar', o: {}, c: [], z: [1.6, 1.2], lum: 0.05 }, // Sebab, menurut cerita orang-orang tua, rumah itu bukan sekad
  { r: [54, 55], sc: 'luar', o: {}, c: [], z: [1.1, 1.02], lum: 0.05 }, // Melainkan rumah yang terus mencari seseorang untuk menyelesa
  { r: [55, 56], sc: 'desa', o: {}, c: [], z: [1.04, 1.16], lum: 0.1 }, // Dan konon...
  { r: [56, 57], sc: 'tpalu', o: {}, c: [], z: [1.12, 1.3], lum: 0.4 }, // Setiap malam Jumat, masih terdengar suara palu dari dalam ru
  { r: [57, 58], sc: 'tpalu', o: {}, c: [], z: [1.1, 1.3], lum: 0.4 }, // Tok... tok... tok...
  { r: [58, 59], sc: 'tpalu', o: {}, c: [], z: [1.6, 1.2], lum: 0.4 }, // Seolah-olah ada seseorang yang sedang membangun sesuatu.
  { r: [59, 60], sc: 'tpalu', o: {}, c: [], z: [1.1, 1.02], lum: 0.4 }, // Atau mungkin...
  { r: [60, 61], sc: 'tpalu', o: {}, c: [], z: [1.16, 1.04], lum: 0.4 }, // Sedang membangun tempat tinggal untuk korban berikutnya.
];
