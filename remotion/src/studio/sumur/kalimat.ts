import type { Kalimat } from '../tipe';

// Waktu kalimat "Sumur di Belakang Surau", diukur dari voice over lengkap ElevenLabs "Indah"
// (vo_sumur_indah_lengkap.mp3, 119,25 detik) dengan ffmpeg silencedetect (-40 dB, 0,12 detik):
// potongan suara dibagi ke 38 kalimat menurut panjang teks, batas kalimat selalu di jeda.
// wt = [pecahan teks, detik] di jeda dalam kalimat (koma, titik, titik tiga), dipakai untuk bunyi kriet dan subtitle.

export const KALIMAT_SUMUR: Kalimat[] = [
  { k: 0, speaker: 'Suara', start: 0.000, end: 3.086, speech: [0.000, 2.829], wt: [[0, 0], [0.1951, 0.766], [0.1951, 1.042], [1, 2.829]], text: "Nduk... tolong bantu Ibu angkat timbanya." },
  { k: 1, speaker: 'Narator', start: 3.086, end: 5.584, speech: [3.336, 5.344], text: "Suara itu persis suara ibuku." },
  { k: 2, speaker: 'Narator', start: 5.584, end: 8.994, speech: [5.824, 8.597], wt: [[0, 5.824], [0.2092, 6.404], [0.2092, 6.605], [1, 8.597]], text: "Padahal ibuku sudah meninggal tiga tahun lalu." },
  { k: 3, speaker: 'Narator', start: 8.994, end: 10.813, speech: [9.094, 10.383], wt: [[0, 9.094], [0.5294, 9.581], [0.5294, 9.873], [1, 10.383]], text: "Kriet... kriet..." },
  { k: 4, speaker: 'Narator', start: 10.813, end: 16.435, speech: [11.063, 16.193], wt: [[0, 11.063], [0.2299, 12.294], [0.2299, 12.531], [1, 16.193]], text: "Di Desa Karangjati, ada satu sumur tua di belakang surau yang sudah lama ditutup papan." },
  { k: 5, speaker: 'Narator', start: 16.435, end: 18.948, speech: [16.677, 18.714], wt: [[0, 16.677], [0.4934, 17.682], [0.4934, 17.814], [1, 18.714]], text: "Orang tua di sana punya satu pesan." },
  { k: 6, speaker: 'Narator', start: 18.948, end: 24.656, speech: [19.182, 24.272], wt: [[0, 19.182], [0.6047, 22.165], [0.6047, 22.505], [1, 24.272]], text: "Kalau malam terdengar timba ditarik dari sumur itu, jangan pernah menoleh ke belakang." },
  { k: 7, speaker: 'Narator', start: 24.656, end: 27.852, speech: [24.906, 27.644], wt: [[0, 24.906], [0.2444, 25.621], [0.2444, 25.805], [1, 27.644]], text: "Malam itu, Sekar pulang mengaji paling akhir." },
  { k: 8, speaker: 'Narator', start: 27.852, end: 29.278, speech: [28.059, 29.085], text: "Hujan baru reda." },
  { k: 9, speaker: 'Narator', start: 29.278, end: 35.209, speech: [29.471, 34.974], wt: [[0, 29.471], [0.449, 31.848], [0.449, 32.177], [1, 34.974]], text: "Jalan setapak di samping surau masih basah, dan lampu minyak di serambi tinggal satu yang menyala." },
  { k: 10, speaker: 'Narator', start: 35.209, end: 37.171, speech: [35.445, 36.943], text: "Sekar mengunci pintu surau." },
  { k: 11, speaker: 'Narator', start: 37.171, end: 39.791, speech: [37.400, 39.399], wt: [[0, 37.4], [0.2281, 37.856], [0.2281, 38.083], [1, 39.399]], text: "Lalu ia mendengar bunyi itu." },
  { k: 12, speaker: 'Narator', start: 39.791, end: 41.569, speech: [39.891, 41.183], wt: [[0, 39.891], [0.5294, 40.379], [0.5294, 40.692], [1, 41.183]], text: "Kriet... kriet..." },
  { k: 13, speaker: 'Narator', start: 41.569, end: 44.318, speech: [41.819, 44.123], wt: [[0, 41.819], [0.6931, 43.416], [0.6931, 43.58], [1, 44.123]], text: "Bunyi tali timba yang ditarik pelan-pelan." },
  { k: 14, speaker: 'Narator', start: 44.318, end: 48.409, speech: [44.513, 48.175], wt: [[0, 44.513], [0.7299, 47.186], [0.7299, 47.315], [1, 48.175]], text: "Padahal sumur itu sudah ditutup papan sejak Sekar masih kecil." },
  { k: 15, speaker: 'Narator', start: 48.409, end: 50.045, speech: [48.642, 49.892], text: "Sekar menahan napas." },
  { k: 16, speaker: 'Narator', start: 50.045, end: 51.778, speech: [50.198, 51.566], text: "Ia ingat pesan neneknya." },
  { k: 17, speaker: 'Narator', start: 51.778, end: 53.483, speech: [51.990, 53.209], text: "Jangan menoleh." },
  { k: 18, speaker: 'Narator', start: 53.483, end: 55.055, speech: [53.733, 54.835], text: "Ia mulai berjalan." },
  { k: 19, speaker: 'Narator', start: 55.055, end: 57.864, speech: [55.274, 57.471], wt: [[0, 55.274], [0.5385, 56.216], [0.5385, 56.61], [1, 57.471]], text: "Satu langkah. Dua langkah." },
  { k: 20, speaker: 'Narator', start: 57.864, end: 58.611, speech: [57.964, 58.421], text: "Byur." },
  { k: 21, speaker: 'Narator', start: 58.611, end: 60.913, speech: [58.801, 60.734], text: "Air tumpah ke tanah di belakangnya." },
  { k: 22, speaker: 'Narator', start: 60.913, end: 65.955, speech: [61.092, 65.685], wt: [[0, 61.092], [0.4507, 62.828], [0.4507, 63.216], [0.5634, 63.685], [0.5634, 64.064], [0.6675, 64.158], [0.6675, 64.31], [1, 65.685]], text: "Lalu terdengar suara perempuan, lembut, dekat sekali dengan telinganya." },
  { k: 23, speaker: 'Suara', start: 65.955, end: 70.542, speech: [66.205, 70.296], wt: [[0, 66.205], [0.1579, 66.786], [0.1579, 67.156], [0.7544, 69.004], [0.7544, 69.386], [1, 70.296]], text: "\"Nduk... tolong bantu Ibu angkat timbanya. Berat sekali.\"" },
  { k: 24, speaker: 'Narator', start: 70.542, end: 72.906, speech: [70.787, 72.707], text: "Suara itu mirip suara ibunya." },
  { k: 25, speaker: 'Narator', start: 72.906, end: 76.213, speech: [73.106, 75.968], wt: [[0, 73.106], [0.0419, 73.226], [0.0419, 73.365], [0.1586, 73.56], [0.1586, 73.764], [1, 75.968]], text: "Tapi ibu Sekar sudah meninggal tiga tahun lalu." },
  { k: 26, speaker: 'Narator', start: 76.213, end: 77.483, speech: [76.457, 77.328], text: "Sekar berlari." },
  { k: 27, speaker: 'Narator', start: 77.483, end: 82.652, speech: [77.638, 82.463], wt: [[0, 77.638], [0.3478, 79.286], [0.3478, 79.532], [1, 82.463]], text: "Ia tidak berhenti sampai rumah, dan langsung memeluk neneknya yang menunggu di ambang pintu." },
  { k: 28, speaker: 'Narator', start: 82.652, end: 85.574, speech: [82.841, 85.269], wt: [[0, 82.841], [0.5882, 84.159], [0.5882, 84.511], [1, 85.269]], text: "Neneknya diam lama, lalu berbisik." },
  { k: 29, speaker: 'Nenek', start: 85.574, end: 89.147, speech: [85.824, 88.951], wt: [[0, 85.824], [0.8922, 88.614], [0.8922, 88.756], [1, 88.951]], text: "\"Dulu ada perempuan yang jatuh ke sumur itu." },
  { k: 30, speaker: 'Nenek', start: 89.147, end: 92.532, speech: [89.343, 92.325], wt: [[0, 89.343], [0.1308, 89.733], [0.1308, 89.858], [1, 92.325]], text: "Waktu itu ia sedang menimba air untuk anaknya." },
  { k: 31, speaker: 'Nenek', start: 92.532, end: 97.593, speech: [92.740, 97.371], wt: [[0, 92.74], [0.2152, 93.692], [0.2152, 93.916], [1, 97.371]], text: "Sampai sekarang, ia masih mencari orang yang mau membantunya mengangkat timba.\"" },
  { k: 32, speaker: 'Nenek', start: 97.593, end: 100.124, speech: [97.814, 99.923], text: "\"Kalau tadi kamu menoleh, Nduk...\"" },
  { k: 33, speaker: 'Narator', start: 100.124, end: 102.727, speech: [100.326, 102.461], wt: [[0, 100.326], [0.244, 100.847], [0.244, 100.971], [1, 102.461]], text: "Neneknya tidak meneruskan kalimatnya." },
  { k: 34, speaker: 'Narator', start: 102.727, end: 107.703, speech: [102.977, 107.523], wt: [[0, 102.977], [0.1974, 103.903], [0.1974, 104.171], [1, 107.523]], text: "Besok paginya, orang-orang menemukan papan penutup sumur itu sudah bergeser." },
  { k: 35, speaker: 'Narator', start: 107.703, end: 114.135, speech: [107.884, 113.921], wt: [[0, 107.884], [0.4516, 110.48], [0.4516, 110.792], [0.6989, 112.089], [0.6989, 112.326], [1, 113.921]], text: "Di tanah yang basah ada jejak kaki kecil, berjalan dari sumur... sampai ke depan rumah Sekar." },
  { k: 36, speaker: 'Narator', start: 114.135, end: 117.455, speech: [114.349, 117.091], wt: [[0, 114.349], [0.3571, 115.284], [0.3571, 115.553], [1, 117.091]], text: "Dan malam ini, dari arah belakang surau..." },
  { k: 37, speaker: 'Narator', start: 117.455, end: 119.249, speech: [117.555, 118.835], wt: [[0, 117.555], [0.5294, 118.06], [0.5294, 118.37], [1, 118.835]], text: "Kriet... kriet..." },
];
/** panjang voice over lengkap (detik) */
export const PANJANG_VO = 119.249;
