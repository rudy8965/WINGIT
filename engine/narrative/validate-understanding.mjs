// Validasi Story Understanding Data terhadap library aset, motion library, dan preset kamera.
import { MOTIONS } from '../character-animation/motion.mjs';

export function validateUnderstanding(u, library) {
  const e = [];
  if (!u || u.schema_version !== 1) return ['schema_version harus 1'];
  if (!Array.isArray(u.scenes) || !u.scenes.length) return ['scenes kosong'];
  const charIds = new Set(library.characters.map((c) => c.id)), locIds = new Set(library.environments.map((l) => l.id));
  const presets = new Set(library.camera_presets.map((p) => p.id));
  const ids = u.scenes.map((s) => s.scene_id);
  if (new Set(ids).size !== ids.length) e.push('scene_id duplikat');
  const keys = new Set(u.characters.map((c) => c.key));
  u.scenes.forEach((s, i) => {
    const at = s.scene_id;
    if (s.scene_id !== `SC-${String(i + 1).padStart(3, '0')}`) e.push(`${at}: scene_id tidak berurutan`);
    if (!(s.duration > 0) || Math.abs(s.end - s.start - s.duration) > 0.011) e.push(`${at}: durasi tidak konsisten`);
    if (i && Math.abs(s.start - u.scenes[i - 1].end) > 0.011) e.push(`${at}: tidak menyambung dengan scene sebelumnya`);
    if (s.location.id && !locIds.has(s.location.id)) e.push(`${at}: lokasi ${s.location.id} tidak ada di library`);
    for (const c of s.characters) { if (!charIds.has(c.asset_id)) e.push(`${at}: aset karakter ${c.asset_id} tidak ada`); if (!keys.has(c.key)) e.push(`${at}: karakter ${c.key} tidak terdaftar`); }
    const present = new Set(s.characters.map((c) => c.key));
    for (const a of s.actions) {
      if (!present.has(a.character)) e.push(`${at}: aksi untuk karakter yang tidak ada di scene (${a.character})`);
      if (!MOTIONS[a.motion]) e.push(`${at}: motion "${a.motion}" tidak ada`);
      if (MOTIONS[a.motion] && MOTIONS[a.motion].state !== a.state) e.push(`${at}: state ${a.state} tidak cocok dengan motion ${a.motion}`);
      if (a.start < s.start - 0.011 || a.end > s.end + 0.011 || !(a.end > a.start)) e.push(`${at}: waktu aksi di luar scene`);
      if (!a.implied) { const text = s.narration.join(' ').toLowerCase(); if (!a.evidence || !text.includes(a.evidence.toLowerCase())) e.push(`${at}: aksi "${a.label}" tidak punya bukti di narasi`); }
      else if (!a.rule) e.push(`${at}: aksi tersirat tanpa aturan`);
    }
    if (!s.camera.shots.length) e.push(`${at}: tidak ada shot kamera`);
    for (const sh of s.camera.shots) if (!presets.has(sh.preset)) e.push(`${at}: preset kamera "${sh.preset}" tidak dikenal`);
    if (!(s.tension >= 0 && s.tension <= 1)) e.push(`${at}: tension di luar 0..1`);
    if (!['cut', 'crossfade', 'fade_through_black'].includes(s.transition_in)) e.push(`${at}: transisi tidak dikenal`);
  });
  if (Math.abs(u.duration - u.scenes[u.scenes.length - 1].end) > 0.011) e.push('durasi total tidak sama dengan akhir scene terakhir');
  return e;
}
