// UI editor storyboard (dijalankan di dalam examples/*.storyboard.html bersama engine rig + motion + storyboard).
// Mengharapkan global: SB (storyboard awal), ASSETS, CATALOG.
const $ = (id) => document.getElementById(id);
const deps = { samplePose, renderActorGroup, MOTIONS, renderProp, renderEffect };
const LIBS = makeLib({ props: CATALOG.props, characters: CATALOG.characters, environments: CATALOG.locations, camera_presets: CATALOG.presets }, MOTIONS);
const ctx = { assets: ASSETS, deps, lib: LIBS, cache: new Map() };
let sb = SB;
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const options = (pairs, cur, empty) => (empty ? '<option value="">(belum dipilih)</option>' : '')
  + pairs.map(([v, l]) => '<option value="' + esc(v) + '"' + (v === cur ? ' selected' : '') + '>' + esc(l) + '</option>').join('');
const locOpts = CATALOG.locations.map((l) => [l.id, l.id + ' ' + l.name]);
const charOpts = CATALOG.characters.map((c) => [c.id, c.name]);
const camOpts = CATALOG.presets.map((p) => [p.id, p.label]);
const motOpts = Object.keys(MOTIONS).map((k) => [k, MOTIONS[k].label]);

function card(s, i, frame) {
  const chars = s.characters.map((c) => '<div class="row"><span>' + esc(c.name) + '</span>'
    + '<select data-op="char" data-i="' + i + '" data-k="' + esc(c.key) + '">' + options(charOpts, c.asset_id) + '</select>'
    + '<select data-op="motion" data-i="' + i + '" data-k="' + esc(c.key) + '">' + options(motOpts, c.motion) + '</select></div>').join('');
  return '<section class="card"><div class="frame">' + frame + '</div><div class="info"><b>' + s.scene_id + '</b> · ' + s.start + '–' + s.end + ' dtk · transisi masuk: ' + s.transition_in
    + '<p class="narr">' + esc(s.narration.join(' ')) + '</p>'
    + '<div class="row"><span>Lokasi</span><select data-op="loc" data-i="' + i + '">' + options(locOpts, s.location_id, true) + '</select></div>'
    + '<div class="row"><span>Kamera</span><select data-op="cam" data-i="' + i + '">' + options(camOpts, s.camera.preset) + '</select></div>'
    + '<div class="row"><span>Durasi (dtk)</span><input type="number" min="0.5" max="120" step="0.1" value="' + s.duration + '" data-op="dur" data-i="' + i + '"></div>'
    + chars
    + (s.props && s.props.length ? '<div class="row"><span>Properti</span><span style="min-width:0">' + s.props.map((p) => esc(p.name) + (p.state && p.state !== 'default' ? ' (' + esc(p.state) + ')' : '') + ' @' + p.x).join(', ') + '</span></div>' : '')
    + '<div class="row"><button data-op="up" data-i="' + i + '">▲ Naik</button><button data-op="down" data-i="' + i + '">▼ Turun</button><button data-op="del" data-i="' + i + '">Hapus</button></div>'
    + (s.notes.length ? '<ul class="notes">' + s.notes.map((n) => '<li>' + esc(n) + '</li>').join('') + '</ul>' : '') + '</div></section>';
}

function draw(error) {
  const { frames, rendered } = renderAll(sb, ctx);
  $('status').textContent = (rendered.length ? 'Dirender ulang: ' + rendered.join(', ') + ' (scene lain dari cache)' : 'Tidak ada scene yang dirender ulang')
    + (error ? ' · Gagal: ' + error : '');
  $('total').textContent = sb.scenes.length + ' scene · ' + sb.scenes[sb.scenes.length - 1].end + ' dtk';
  $('root').innerHTML = sb.scenes.map((s, i) => card(s, i, frames[i])).join('');
}

function run(fn) { let err = null; try { sb = fn(); } catch (e) { err = e.message; } draw(err); }

$('root').addEventListener('change', (e) => {
  const t = e.target, d = t.dataset, i = Number(d.i);
  if (d.op === 'loc') run(() => setLocation(sb, i, t.value === '' ? null : t.value, LIBS));
  else if (d.op === 'cam') run(() => setCamera(sb, i, t.value, LIBS));
  else if (d.op === 'dur') run(() => setDuration(sb, i, Number(t.value)));
  else if (d.op === 'char') run(() => setCharacterAsset(sb, i, d.k, t.value, LIBS));
  else if (d.op === 'motion') run(() => setMotion(sb, i, d.k, t.value, LIBS));
});
$('root').addEventListener('click', (e) => {
  const d = e.target.dataset, i = Number(d.i);
  if (d.op === 'up') run(() => moveScene(sb, i, i - 1));
  else if (d.op === 'down') run(() => moveScene(sb, i, i + 1));
  else if (d.op === 'del') run(() => deleteScene(sb, i));
});
$('copy').addEventListener('click', () => { $('out').value = JSON.stringify(sb, null, 2); });
draw(null);
