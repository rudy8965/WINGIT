// Preset tokoh wanita BERBEDA-BEDA — jangan pakai satu tampilan untuk semua. Pilih sesuai usia/peran/cerita.
export const LOOK = {
  ibu:    { woman: true, hair: 'bun',   skirt: 'long', build: 1.12 },           // ibu rumah tangga, sanggul, badan berisi
  gadis:  { woman: true, hair: 'braid', skirt: 'kain', build: 0.88 },           // gadis desa, kepang
  remaja: { woman: true, hair: 'tail',  skirt: 'kain', build: 0.82, s: 0.93 },  // kucir kuda, lebih kecil
  nenek:  { woman: true, hair: 'nenek', skirt: 'long', build: 1.0, lean: 12, head: 8, s: 0.9 }, // bungkuk
  modern: { woman: true, hair: 'bob',   skirt: 'kain', build: 0.95 },           // sebahu
  hantu:  { woman: true, hair: 'ghost', skirt: 'long', build: 0.95 },           // rambut menutup wajah
} as const;

// Preset tokoh PRIA yang berbeda-beda (bentuk badan, rambut, topi, usia).
export const LOOK_MEN = {
  muda:   { face: 'man', hair: 'belah',    build: 1.0 },                                   // pemuda, rambut belah
  warga:  { face: 'man', hair: 'cepak',    build: 1.2 },                                   // tegap, cepak
  kurus:  { face: 'man', hair: 'gondrong', build: 0.84 },                                  // kurus, gondrong
  petani: { face: 'man', hat: 'caping',     build: 1.08, skirt: 'kain' },                  // caping, sarung
  tetua:  { face: 'old', hat: 'peci', beard: true, build: 1.05, lean: 6, skirt: 'kain' },   // peci, janggut
  kakek:  { face: 'old', beard: true,      build: 0.92, lean: 15, head: 8, s: 0.92, skirt: 'kain' }, // bungkuk
} as const;
