# Panduan ritme seram dan gerak kamera

Untuk video baru sesudah Pak Sastro. Video lama tidak diubah. Mesin: `remotion/src/studio/irama/`
(`irama.ts` ritme, `kamera.ts` gerak kamera, `CeritaIrama.tsx` gambar). Contoh lengkap: `irama/contoh/Ep.tsx`
(komposisi `ContohIrama`, "Jembatan Kali").

## Cara pakai

Pakai `CeritaIrama` (sama seperti `Cerita`, ditambah tanda per shot) dan daftarkan dengan `CeritaIramaVideo` dan
`durasiIrama` di `Root.tsx`.

### Tanda ritme per shot

| Tanda | Arti | Contoh |
|---|---|---|
| `tahan: 1.1` | shot ditahan 1,1 dtk sesudah kalimatnya; narasi berhenti selama itu | wajah sesudah "Kang Ujang berhenti." |
| `diam: 1.7` | shot tanpa narasi 1,7 dtk di sela narasi | jembatan kosong di belakangnya |
| `hening: 1.1` | detik terakhir shot sunyi: suara latar turun, vinyet merapat | tepat sebelum kejutan |
| `kejut: true` | potongan keras + hentakan suara + guncang kamera + hentak zoom + kilat cahaya sesaat | wajah hantu muncul |
| `dur: 0.45` | panjang tetap untuk potongan cepat di dalam satu kalimat | tangan melepas lampu |
| `potong` | cara masuk: `lembut` (bawaan), `fade`, `keras`, `gelap` | |

Jeda selalu jatuh di sela kata. Voice over disisipi jeda yang sama dengan `scripts/irama/sambung_vo.py`.

### Gerak kamera per shot (`gerak: [...]`)

| Gerak | Untuk | Takaran halus |
|---|---|---|
| `dorong` | mendekat pelan ke wajah atau benda | z 0,05 sampai 0,12 |
| `mundur` | menjauh, sendirian, akhir adegan | z 0,08 sampai 0,1 |
| `geser` | menggeser bingkai | dx/dy 50 sampai 120 px |
| `ikut` | mengikuti tokoh berjalan, sedikit telat | kuat 0,3 sampai 0,5 |
| `getar` | guncang sesaat saat kaget | kuat 8 sampai 14 px |
| `hentak` | zoom cepat 0,12 dtk saat kejutan | z 0,05 |
| `genggam` | goyang tangan halus, tegang | kuat 0,5 sampai 0,8 |
| `miring` | kamera miring pelan, rasa tidak beres | 1 sampai 3 derajat |

Tanpa `gerak`, kode `cam` lama (DI, DO, PAN, TILT, STATIK) tetap dipakai. Tepi gambar tidak pernah terlihat: zoom aman
dihitung sekali per shot.

## Resep momen seram

1. Kalimat pendek sebelum kejutan diberi `tahan` 0,8 sampai 1,2 dtk dan `hening` yang sama.
2. Sisipkan satu shot `diam` (ruang kosong, lorong, jendela) 1,5 sampai 2 dtk dengan `hening`.
3. Shot menoleh atau mendekat: `genggam` + `miring` + `dorong` kecil, `hening` hampir seluruh shot.
4. Kejutan: `kejut: true`, lalu `tahan` 0,4 sampai 0,6.
5. Akibatnya dalam potongan cepat `dur` 0,4 sampai 0,6 dengan `potong: 'keras'`, ditutup shot lebar `mundur`.
