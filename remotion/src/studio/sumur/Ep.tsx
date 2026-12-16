import type { CeritaIrama } from '../irama/irama';
import { KALIMAT_SUMUR } from './kalimat';
import { SET1, jalan11 } from './adegan1';
import { SET2, jalan25 } from './adegan2';
import { SET3 } from './adegan3';

// VIDEO: "Sumur di Belakang Surau" (VO ElevenLabs "Indah"). Storyboard: /mnt/project-files/sumur/storyboard-sumur.md
// Semua tokoh, tempat, benda dan adegan baru (folder sumur/). Ritme dan kamera memakai alat irama.
// Pembuka: tiga detik pertama langsung momen paling seram (tangan pucat di tali timba, lalu Sekar membeku).
// Bunyi "kriet" dan "byur" di suara latar jatuh tepat di kata itu (scripts/suara_latar/sumur.py membaca garis waktu ini).

export const SUMUR: CeritaIrama = {
  id: 'Sumur', judul: 'Sumur di Belakang Surau', audio: 'vo/sumur-campur.mp3', judulAtas: true, ekor: 2.2,
  label: { Nenek: 'NENEK' }, gaib: ['Suara'],
  kalimat: KALIMAT_SUMUR,
  shots: [
    // k0 "Nduk... tolong bantu Ibu angkat timbanya."
    { k: 0, b: 0.32, set: 'a1', cam: 'ECU', isi: 'Tangan pucat mencengkeram tali timba', potong: 'keras', gerak: [{ jenis: 'dorong', ke: [560, 980], z: 0.08, ease: 'out' }, { jenis: 'genggam', kuat: 0.7 }] },
    { k: 0, b: 0.68, set: 'a2', cam: 'CU', isi: 'Sekar membeku, rambut basah di belakangnya', potong: 'keras', gerak: [{ jenis: 'dorong', ke: [760, 860], z: 0.1 }, { jenis: 'miring', sudut: 2 }] },
    // k1 Suara itu persis suara ibuku.
    { k: 1, set: 'a3', cam: 'ECU', isi: 'Rambut basah menyentuh kerudung, air menetes', tahan: 0.3, gerak: [{ jenis: 'genggam', kuat: 0.6 }, { jenis: 'dorong', ke: [400, 900], z: 0.05 }] },
    // k2 Padahal ibuku sudah meninggal tiga tahun lalu.
    { k: 2, b: 0.6, set: 'a4', cam: 'WS', isi: 'Kenangan sepia: makam ibu', potong: 'fade', gerak: [{ jenis: 'mundur', dari: [560, 1300], z: 0.08 }] },
    { k: 2, b: 0.4, set: 'a5', cam: 'CU', isi: 'Mata Sekar berkaca-kaca', tahan: 0.3, hening: 0.5, gerak: [{ jenis: 'dorong', ke: [680, 900], z: 0.1 }] },
    // k3 Kriet... kriet...
    { k: 3, set: 'a6', cam: 'CU', isi: 'Kerekan berputar sendiri', kejut: true, tahan: 0.4, gerak: [{ jenis: 'getar', kuat: 6, lama: 0.35 }, { jenis: 'dorong', ke: [560, 700], z: 0.06 }] },
    // k4 Di Desa Karangjati ...
    { k: 4, b: 0.45, set: 'a7', cam: 'ESW', isi: 'Desa malam dari atas bukit', potong: 'fade', gerak: [{ jenis: 'dorong', ke: [610, 1150], z: 0.1 }] },
    { k: 4, b: 0.55, set: 'a8', cam: 'WS', isi: 'Sumur tua ditutup papan di belakang surau', gerak: [{ jenis: 'geser', dx: -60 }] },
    // k5 Orang tua di sana punya satu pesan.
    { k: 5, set: 'a9', cam: 'MS', isi: 'Serambi: kakek menunjuk ke anak-anak', gerak: [{ jenis: 'geser', dx: 50 }] },
    // k6 Kalau malam ... jangan pernah menoleh ke belakang.
    { k: 6, b: 0.55, set: 'a10', cam: 'MCU', isi: 'Kakek berbicara', gerak: [{ jenis: 'dorong', ke: [600, 900], z: 0.07 }] },
    { k: 6, b: 0.45, set: 'a11', cam: 'WS IKUT', isi: 'Anak berjalan tanpa menoleh, sumur di belakang', gerak: [{ jenis: 'ikut', jalur: (ts) => [jalan11(ts), 1250], kuat: 0.4 }] },
    // k7 Malam itu, Sekar pulang mengaji paling akhir.
    { k: 7, set: 'a12', cam: 'WS', isi: 'Anak lain berlari pulang, Sekar memasang sandal', gerak: [{ jenis: 'mundur', dari: [640, 1300], z: 0.08 }] },
    // k8 Hujan baru reda.
    { k: 8, set: 'a13', cam: 'SISIP', isi: 'Tetes atap jatuh ke genangan', tahan: 0.4, potong: 'fade', gerak: [] },
    // k9 Jalan setapak ... tinggal satu yang menyala.
    { k: 9, b: 0.55, set: 'a14', cam: 'WS', isi: 'Jalan setapak basah di samping surau', gerak: [{ jenis: 'geser', dx: 50 }] },
    { k: 9, b: 0.45, set: 'a15', cam: 'CU', isi: 'Lampu menyala, lampu lain padam berasap', gerak: [{ jenis: 'dorong', ke: [380, 800], z: 0.07 }] },
    // k10 Sekar mengunci pintu surau.
    { k: 10, b: 0.6, set: 'a16', cam: 'MS', isi: 'Sekar memasang palang pintu', gerak: [{ jenis: 'dorong', ke: [450, 1100], z: 0.05 }] },
    { k: 10, b: 0.4, set: 'a17', cam: 'SISIP', isi: 'Tangan mendorong palang', potong: 'keras', gerak: [{ jenis: 'geser', dx: -30 }] },
    // k11 Lalu ia mendengar bunyi itu.
    { k: 11, set: 'a18', cam: 'CU', isi: 'Profil Sekar, mata melirik', tahan: 0.8, hening: 0.9, gerak: [{ jenis: 'genggam', kuat: 0.6 }, { jenis: 'dorong', ke: [700, 860], z: 0.08 }] },
    // k12 Kriet... kriet...
    { k: 12, set: 'b19', cam: 'WS', isi: 'Sumur dalam gelap, tali bergerak, kerekan berputar', kejut: true, tahan: 0.4, gerak: [{ jenis: 'getar', kuat: 5, lama: 0.3 }, { jenis: 'dorong', ke: [600, 1000], z: 0.06 }] },
    // k13 Bunyi tali timba yang ditarik pelan-pelan.
    { k: 13, set: 'b20', cam: 'ECU', isi: 'Tali ijuk menggesek kerekan', gerak: [{ jenis: 'dorong', ke: [600, 900], z: 0.06 }] },
    // k14 Padahal sumur itu sudah ditutup papan sejak Sekar masih kecil.
    { k: 14, set: 'b21', cam: 'WS', isi: 'Kenangan sepia: warga memaku papan', potong: 'fade', gerak: [{ jenis: 'geser', dx: -40 }] },
    // k15 Sekar menahan napas.
    { k: 15, set: 'b22', cam: 'MS', isi: 'Sekar mendekap Al-Quran, gemetar', tahan: 0.5, gerak: [{ jenis: 'genggam', kuat: 0.7 }] },
    // k16 Ia ingat pesan neneknya.
    { k: 16, set: 'b23', cam: 'MS', isi: 'Kenangan: nenek di amben dengan teplok', potong: 'fade', gerak: [{ jenis: 'dorong', ke: [400, 1200], z: 0.06 }] },
    // k17 Jangan menoleh.
    { k: 17, set: 'b24', cam: 'ECU', isi: 'Mata Sekar terpejam rapat', tahan: 0.6, hening: 0.8, gerak: [{ jenis: 'dorong', ke: [560, 760], z: 0.06 }] },
    // k18 Ia mulai berjalan.
    { k: 18, set: 'b25', cam: 'WS IKUT', isi: 'Sekar berjalan menjauhi surau, bayangan panjang', gerak: [{ jenis: 'ikut', jalur: (ts) => [jalan25(ts), 1350], kuat: 0.4 }] },
    // k19 Satu langkah. Dua langkah.
    { k: 19, b: 0.5, set: 'b26', cam: 'SISIP', isi: 'Kaki bersandal di lumpur (satu)', potong: 'keras', gerak: [] },
    { k: 19, b: 0.5, set: 'b27', cam: 'SISIP', isi: 'Kaki kedua, genangan beriak (dua)', potong: 'keras', tahan: 0.4, hening: 0.9, gerak: [] },
    // k20 Byur.
    { k: 20, set: 'b28', cam: 'WS', isi: 'KEJUT: air menyembur dari celah papan', kejut: true, tahan: 0.5, gerak: [{ jenis: 'getar', kuat: 9, lama: 0.5 }] },
    // k21 Air tumpah ke tanah di belakangnya.
    { k: 21, set: 'b29', cam: 'LOW', isi: 'Aliran air merayap ke tumit Sekar', gerak: [{ jenis: 'dorong', ke: [760, 1600], z: 0.07 }] },
    // k22 Lalu terdengar suara perempuan ...
    { k: 22, set: 'b30', cam: 'MS', isi: 'Perempuan muncul di belakang Sekar', hening: 1.0, tahan: 0.4, gerak: [{ jenis: 'dorong', ke: [520, 900], z: 0.07 }, { jenis: 'miring', sudut: -2 }] },
    // k23 "Nduk... tolong bantu Ibu angkat timbanya. Berat sekali."
    { k: 23, b: 0.55, set: 'b31', cam: 'ECU', isi: 'Wajah perempuan sumur dekat kerudung', potong: 'keras', gerak: [{ jenis: 'genggam', kuat: 0.8 }, { jenis: 'dorong', ke: [470, 900], z: 0.06 }] },
    { k: 23, b: 0.45, set: 'b32', cam: 'CU', isi: 'Tangan pucat terulur ke bahu', gerak: [{ jenis: 'dorong', ke: [600, 1000], z: 0.05 }] },
    // k24 Suara itu mirip suara ibunya.
    { k: 24, set: 'b33', cam: 'CU', isi: 'Air mata Sekar, mata tetap ke depan', tahan: 0.5, gerak: [{ jenis: 'dorong', ke: [400, 860], z: 0.06 }] },
    // k25 Tapi ibu Sekar sudah meninggal tiga tahun lalu.
    { k: 25, b: 0.65, set: 'b34', cam: 'WS', isi: 'Kenangan sepia: ibu menyisir rambut Sekar', potong: 'fade', gerak: [{ jenis: 'dorong', ke: [520, 1300], z: 0.06 }] },
    { k: 25, b: 0.35, set: 'b35', cam: 'MS', isi: 'Kenangan memudar ke gelap', gerak: [] },
    // k26 Sekar berlari.
    { k: 26, set: 'c36', cam: 'MS IKUT', isi: 'Sekar berlari, air terciprat', potong: 'keras', gerak: [{ jenis: 'genggam', kuat: 1 }] },
    // k27 Ia tidak berhenti sampai rumah ...
    { k: 27, b: 0.5, set: 'c37', cam: 'WS', isi: 'Rumah nenek di ujung jalan', gerak: [{ jenis: 'dorong', ke: [700, 1250], z: 0.08 }] },
    { k: 27, b: 0.5, set: 'c38', cam: 'MS', isi: 'Sekar memeluk nenek di ambang pintu', gerak: [{ jenis: 'dorong', ke: [540, 1300], z: 0.05 }] },
    // k28 Neneknya diam lama, lalu berbisik.
    { k: 28, set: 'c39', cam: 'CU', isi: 'Nenek menatap ke arah surau', tahan: 0.8, gerak: [{ jenis: 'dorong', ke: [460, 860], z: 0.07 }] },
    // k29 "Dulu ada perempuan yang jatuh ke sumur itu.
    { k: 29, set: 'c40', cam: 'WS', isi: 'Kenangan dingin: perempuan tercebur', potong: 'fade', gerak: [{ jenis: 'getar', pada: 0.55, kuat: 5, lama: 0.3 }] },
    // k30 Waktu itu ia sedang menimba air untuk anaknya.
    { k: 30, set: 'c41', cam: 'WS', isi: 'Kenangan: perempuan menimba, balita menunggu', gerak: [{ jenis: 'geser', dx: 40 }] },
    // k31 Sampai sekarang ...
    { k: 31, set: 'c42', cam: 'WS', isi: 'Perempuan sumur menunggu di samping sumur', hening: 1.0, tahan: 0.4, gerak: [{ jenis: 'mundur', dari: [600, 1300], z: 0.1 }] },
    // k32 "Kalau tadi kamu menoleh, Nduk..."
    { k: 32, set: 'c43', cam: 'MCU', isi: 'Nenek berbisik ke Sekar', tahan: 0.6, gerak: [{ jenis: 'dorong', ke: [560, 1150], z: 0.06 }] },
    // k33 Neneknya tidak meneruskan kalimatnya.
    { k: 33, set: 'c44', cam: 'WS', isi: 'Pintu ditutup, cahaya menyempit', hening: 0.8, tahan: 0.4, gerak: [] },
    // k34 Besok paginya ...
    { k: 34, b: 0.55, set: 'c45', cam: 'WS', isi: 'Pagi berkabut: warga mengerumuni sumur', potong: 'gelap', gerak: [{ jenis: 'geser', dx: -40 }] },
    { k: 34, b: 0.45, set: 'c46', cam: 'CU', isi: 'Papan penutup bergeser, celah hitam', gerak: [{ jenis: 'dorong', ke: [560, 1500], z: 0.1 }] },
    // k35 Di tanah yang basah ada jejak kaki kecil ...
    { k: 35, b: 0.3, set: 'c47', cam: 'CU', isi: 'Jejak kaki dari bibir sumur', gerak: [{ jenis: 'geser', dy: 40 }] },
    { k: 35, b: 0.35, set: 'c48', cam: 'WS', isi: 'Jejak menyusuri jalan setapak', gerak: [] },
    { k: 35, b: 0.35, set: 'c49', cam: 'WS', isi: 'Jejak berhenti di depan pintu rumah nenek', tahan: 0.6, gerak: [{ jenis: 'dorong', ke: [540, 1300], z: 0.08 }] },
    // k36 Dan malam ini, dari arah belakang surau...
    { k: 36, set: 'c50', cam: 'WS', isi: 'Surau gelap, lampu tinggal kedip kecil', potong: 'fade', hening: 1.0, tahan: 0.5, gerak: [{ jenis: 'mundur', dari: [600, 1200], z: 0.08 }] },
    // k37 Kriet... kriet...
    { k: 37, set: 'c51', cam: 'CU', isi: 'Kerekan berputar sendiri, lalu gelap', kejut: true, tahan: 1.2, gerak: [{ jenis: 'getar', kuat: 5, lama: 0.3 }, { jenis: 'dorong', ke: [600, 900], z: 0.08 }] },
  ],
  sets: { ...SET1, ...SET2, ...SET3 },
};
