# Kode Warna & Kamera — Video Referensi "Minta Kepala · Bagian 1"

Format: 1080x1920, 30 fps, h264 yuv420p, AAC 44.1 kHz stereo. Durasi 81.8 s.

Sumber: `dna/master_visual_dna.json` (aturan) dan `dna/reference_stats.json` (hasil ukur dari video referensi).

## 1. Siluet

| Elemen | RGB | HEX |
|---|---|---|
| Siluet (senja/lampu) | (22, 10, 4) | #160A04 |
| Siluet malam | (14, 12, 12) | #0E0C0C |
| Aksen putih (helm, jam, kain) | (236, 230, 216) | #ECE6D8 |
| Kain hantu | (214, 206, 188) | #D6CEBC |

Aturan: siluet datar tanpa fitur wajah (hanya hidung/dagu profil); putih hanya untuk helm, muka jam, kain kafan; arsitektur jauh = lapisan kabut 40–60% buram + blur; cahaya dari belakang (kertas kelir).

## 2. Palet latar (gradasi atas→bawah, posisi 0–1 tinggi frame)

### senja — Sunset orange. Outdoors before maghrib.
| Posisi | RGB | HEX |
|---|---|---|
| 0.0 | (30, 10, 3) | #1E0A03 |
| 0.12 | (62, 22, 6) | #3E1606 |
| 0.33 | (150, 60, 18) | #963C12 |
| 0.52 | (196, 88, 28) | #C4581C |
| 0.64 | (130, 52, 16) | #823410 |
| 0.7 | (52, 21, 8) | #341508 |
| 1.0 | (12, 5, 2) | #0C0502 |

Glow: pusat (0.42,0.46), radius 440 px, warna #FF872D, kekuatan 0.65.
haze: #481C08
ground: #261006

### pagi — Pale sepia morning / daylight village.
| Posisi | RGB | HEX |
|---|---|---|
| 0.0 | (70, 62, 50) | #463E32 |
| 0.18 | (130, 118, 95) | #82765F |
| 0.45 | (205, 190, 155) | #CDBE9B |
| 0.57 | (185, 172, 145) | #B9AC91 |
| 0.585 | (60, 50, 38) | #3C3226 |
| 1.0 | (14, 11, 8) | #0E0B08 |

Glow: pusat (0.42,0.45), radius 380 px, warna #3C3728, kekuatan 0.7.
haze: #5F5544
ground: #1E1914
mist: #465564

### lampu — Night interior lit by a pelita / lantern: amber plank wall, black ceiling band.
| Posisi | RGB | HEX |
|---|---|---|
| 0.0 | (90, 55, 20) | #5A3714 |
| 0.22 | (160, 100, 40) | #A06428 |
| 0.4 | (205, 145, 66) | #CD9142 |
| 0.6 | (192, 128, 54) | #C08036 |
| 0.64 | (28, 13, 5) | #1C0D05 |
| 1.0 | (8, 4, 2) | #080402 |

Glow: pusat (0.8,0.36), radius 300 px, warna #FFBE5A, kekuatan 0.25.
haze: #824B1C
ground: #190B05

### malam — Cold grey night outdoors with warm practical lamps and blue mist.
| Posisi | RGB | HEX |
|---|---|---|
| 0.0 | (13, 11, 10) | #0D0B0A |
| 0.2 | (40, 36, 33) | #282421 |
| 0.4 | (56, 52, 47) | #38342F |
| 0.6 | (44, 41, 40) | #2C2928 |
| 0.615 | (22, 19, 17) | #161311 |
| 1.0 | (6, 5, 4) | #060504 |

Glow: pusat (0.45,0.38), radius 420 px, warna #1E1B16, kekuatan 0.9.
haze: #2A221C
ground: #0E0C0C
mist: #3C4B64

### malam_jendela — Night sky seen through windows.
| Posisi | RGB | HEX |
|---|---|---|
| 0.0 | (12, 18, 36) | #0C1224 |
| 0.4 | (22, 32, 60) | #16203C |
| 0.62 | (42, 58, 92) | #2A3A5C |
| 1.0 | (30, 40, 70) | #1E2846 |

## 3. Hasil ukur dari video referensi (area adegan)

| Mood | Mean RGB | Mean HEX | Luma | P10 | P90 | Hangat (R−B) |
|---|---|---|---|---|---|---|
| senja | (118.5, 57.5, 21.3) | #763A15 | 71.6 | 16.0 | 143.6 | 97.3 |
| pagi | (114.5, 86.8, 53.8) | #725736 | 91.3 | 27.9 | 164.8 | 60.7 |
| lampu | (116.0, 75.2, 33.8) | #744B22 | 82.7 | 12.2 | 156.2 | 82.2 |
| malam | (48.6, 37.9, 31.5) | #312620 | 40.4 | 8.2 | 80.8 | 17.2 |

Luma pita bawah 12.8, pita atas 23.3.

## 4. Teks
| Elemen | Font | Ukuran | Warna | Catatan |
|---|---|---|---|---|
| Header | AlegreyaSC-Regular.ttf | 41 | #CEAC7C | y 136, tracking 0.2 em, alpha 0.78, huruf kecil small-caps |
| Subtitle | AlegreyaSans-Medium.ttf | 52 | #F6EEE0 | tengah y 1440, jarak baris 64, maks 34 karakter x 2 baris, bayangan 0.75, fade 0.18 s |
| Dialog | AlegreyaSans-Medium.ttf | 52 | #EAA04E | nama pembicara AlegreyaSC-Regular.ttf 30 #CC8442, offset -58 |
| Kartu akhir judul | Alegreya-Italic[wght].ttf | 82 | #ECDABE | y 852 |
| Kartu akhir sub | AlegreyaSC-Regular.ttf | 34 | #BA986E | y 964 |

Tata letak: tanah y=1180, pita adegan [0.07, 0.66], pita subtitle [0.68, 0.8], vignette 0.42, grain sigma 4.5 (siklus 6 frame).

## 5. Kamera
| Ukuran shot | Zoom | Fokus |
|---|---|---|
| wide | 1.0x | scene |
| medium | 2.1x | actor_torso |
| close | 3.8x | actor_head |
| insert | 1.0x | object |

- Gerak kamera: static, push_in, pull_out, pan_left, pan_right, track, rack_focus
- Push-in default 3.5% (close-up 5.6%)
- Paralaks latar jauh 0.45 (zoom lapisan jauh = 1 + (z−1)·0.45)
- Pan/track: geser horizontal ±45/zoom px sepanjang shot
- Rack focus: blur 14 px → tajam dalam 1.4 s
- Potongan: hard cuts; fade to black only at sequence ends
- Panjang shot 2.0–5.5 s (min 2.2, maks 6.5)
- Bidik: wide menaruh tanah di y≈1290 frame; medium/close menaruh kepala di y≈770 frame
- Tempo narasi 2.4 kata/s, jeda 0.9 s, subtitle muncul 0.15 s lebih awal, kartu akhir 3.2 s
- Gerak: jalan 0.75 Hz, lari 1.5 Hz, lompat 1.1 Hz, goyang diam 1.5°, api berkedip [13, 7.3]
