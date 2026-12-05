# Pustaka Gerak Hidup (`remotion/src/life/`)
Dipakai untuk video berikutnya. Semua opsional & mundur-kompatibel (video lama tidak berubah).

| Fitur | Cara pakai |
|---|---|
| Jalan natural | `<Fig gait="natural" walk={0.9} stride={strideFor(v,0.9,s)} …/>` — tumpu linear, ayunan + angkat, tumit→ujung kaki, pinggul bergoyang, lengan berlawanan. `strideFor` membuat kaki tidak meluncur & berhenti mulus (stride→0). |
| Mulut sinkron suara | `python3 scripts/make_amp.py audio.wav amp.json [--start S --dur D]` → `mouth={mouthAt(AMP,t,gate)}`; `gate` 0/1 (pakai jendela bicara per kalimat dari `*.timings.json` `speech:[s,e]`). Rahang turun + celah cahaya + anggukan kecil. |
| Rambut & kain | `hair="long"|"short"` (rantai 7 ruas, tertinggal fase, terdorong kecepatan) dan `vel={px/dtk}` (hem `skirt` terseret berlawanan arah jalan). |
| Kamera mengikuti | `<Cam follow={(t)=>[x,y]} zoom={(t)=>z}>{(c)=> dunia}</Cam>` — lag halus, lead ke depan arah gerak, getar tangan-bebas; `c.x` untuk parallax (`translate(c.x*0.35 0)`). |

Contoh lengkap: `src/life/Demo.tsx` (komposisi `LifeDemo`, 12 dtk, audio potongan sari).
Catatan: untuk dialog panjang, hasilkan amp dari WAV penuh sekali, simpan JSON di `src/<video>/amp.json`.
Batas jujur: hanya diperiksa lewat still-frame; gerak sebenarnya perlu ditonton.

## Latar desa (src/life/Scene.tsx)
`Sky` (langit, bulan, bintang, awan) + `Village` (gunung, rumah joglo berjendela menyala, beringin, bambu; 3 lapis parallax, perspektif udara) + `Near` (pagar, lampu minyak, pohon, rumput) + `Fireflies`, `Birds`. Pakai di dalam `<Cam>`: `<Village cx={c.x} z={c.z} gy={GY} t={t}/><Near .../>`. Objek dekat sengaja lebih terang dari INK agar tokoh tetap terbaca.

## Tema latar lain (src/life/Scene2.tsx)
`<Sky2 theme/>` + `<World2 theme cx z gy t/>` untuk `sawah` (senja, petak padi, dangau, orang-orangan), `hutan` (kabut, batang, bambu, kunang-kunang), `makam` (bulan, pohon mati, nisan, cungkup, gagak, lilin). Komposisi cek: `Life-sawah`, `Life-hutan`, `Life-makam`.

## Tokoh wanita
`<Fig woman hair="bun" skirt="long" .../>`: pinggang ramping, kebaya, kain sempit, profil wajah halus, sanggul + tusuk konde + anak rambut tertiup kecepatan (`hair="long"` tetap ada untuk rambut terurai).

## Variasi wanita (src/life/looks.ts, komposisi LifeCast)
JANGAN samakan semua wanita. Preset `LOOK`: ibu (sanggul, berisi), gadis (kepang), remaja (kucir), nenek (bungkuk, sanggul kecil), modern (sebahu), hantu (rambut menutup wajah). Pakai `<Fig {...LOOK.gadis} />`; ubah `build`, `s`, `lean` untuk tokoh lain.

## SFX hemat (scripts/make_sfx.py, src/life/Sfx.tsx)
`python3 scripts/make_sfx.py` membuat langkah, jangkrik, angin, derit pintu, ketukan, guruh, detak jantung (sintesis, tanpa unduhan) di `public/sfx/`. Pakai `<Bed file="crickets" vol={LEVEL.bed} dur/>` (ambience ~14 dB di bawah suara), `<Steps hz speedAt/>` (langkah tepat saat tumit menapak, volume ikut kecepatan), `<Cue file="knock" at={detik}/>` hanya di momen penting. Aturan: suara narasi selalu dominan; efek <= 1 per adegan kecuali langkah.
