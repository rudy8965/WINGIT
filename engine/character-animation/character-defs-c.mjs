// Karakter kelompok: satu aset yang dipecah menjadi beberapa anggota (aset karakter yang sudah ada) saat storyboard dibuat.
// Pratinjau aset memakai rig anggota pertama (digabung di character-defs.mjs); render video menampilkan semua anggota.
const G = (id, slug, name, keywords, ciri, members) => ({ id, slug, name, keywords, keywords_low: [], category: 'group', folder: 'groups', ciri_khas: ciri, members, default_motion: 'walk' });
export const GROUPS = [
  G('CHR-0050', 'rombongan-warga', 'Rombongan Warga', ['rombongan warga', 'warga desa', 'warga', 'kerumunan warga', 'penduduk desa'], 'Empat warga desa berjalan bersama: petani, pedagang, ibu, dan ayah.', ['CHR-0012', 'CHR-0013', 'CHR-0002', 'CHR-0001']),
  G('CHR-0051', 'anak-anak-bermain', 'Anak-anak Bermain', ['anak-anak', 'anak-anak bermain', 'anak-anak desa', 'sekelompok anak'], 'Empat anak berlainan tinggi yang bergerak lincah.', ['CHR-0006', 'CHR-0010', 'CHR-0024', 'CHR-0025']),
  G('CHR-0052', 'rombongan-pelayat', 'Rombongan Pelayat', ['rombongan pelayat', 'pelayat', 'pengantar jenazah', 'pelayat berduka'], 'Lima pelayat berpeci dan berkerudung berjalan pelan.', ['CHR-0015', 'CHR-0016', 'CHR-0029', 'CHR-0002', 'CHR-0026']),
  G('CHR-0053', 'barisan-pocong', 'Barisan Pocong', ['barisan pocong', 'banyak pocong', 'sekawanan pocong', 'pocong-pocong'], 'Tiga pocong melompat berurutan.', ['CHR-0031', 'CHR-0031', 'CHR-0031']),
];
