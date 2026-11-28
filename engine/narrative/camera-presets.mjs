export const REQUIRED_PRESETS = ['static', 'slow_zoom_in', 'slow_zoom_out', 'pan_left', 'pan_right', 'tilt_up', 'tilt_down', 'tracking',
  'follow_character', 'push_in', 'pull_back', 'close_up', 'wide', 'over_the_shoulder', 'reveal', 'silhouette_framing'];

export function validateCameraPresets(cp) {
  const e = [];
  if (!cp || !Array.isArray(cp.presets)) return ['presets harus array'];
  const ids = cp.presets.map((p) => p.id);
  if (new Set(ids).size !== ids.length) e.push('id preset duplikat');
  for (const r of REQUIRED_PRESETS) if (!ids.includes(r)) e.push(`preset wajib "${r}" tidak ada`);
  for (const p of cp.presets) {
    if (!p.label || !p.use) e.push(`preset ${p.id}: label dan use wajib`);
    if (!p.params || (!p.params.follow && !Array.isArray(p.params.zoom))) e.push(`preset ${p.id}: params tidak valid`);
  }
  return e;
}
