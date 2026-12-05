// Preset tokoh wanita BERBEDA-BEDA — jangan pakai satu tampilan untuk semua. Pilih sesuai usia/peran/cerita.
export const LOOK = {
  ibu:    { woman: true, hair: 'bun',   skirt: 'long', build: 1.12 },           // ibu rumah tangga, sanggul, badan berisi
  gadis:  { woman: true, hair: 'braid', skirt: 'kain', build: 0.88 },           // gadis desa, kepang
  remaja: { woman: true, hair: 'tail',  skirt: 'kain', build: 0.82, s: 0.93 },  // kucir kuda, lebih kecil
  nenek:  { woman: true, hair: 'nenek', skirt: 'long', build: 1.0, lean: 12, head: 8, s: 0.9 }, // bungkuk
  modern: { woman: true, hair: 'bob',   skirt: 'kain', build: 0.95 },           // sebahu
  hantu:  { woman: true, hair: 'ghost', skirt: 'long', build: 0.95 },           // rambut menutup wajah
} as const;
