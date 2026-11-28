// UI preview animasi (dijalankan di dalam app/index.html bersama engine rig + motion).
const $ = (id) => document.getElementById(id);
const W = 960, H = 540, GY = 440, SC = 1.7;
let t = 0, playing = true, flip = false, speed = 1, last = null;
const cur = () => RIGS[Number($('char').value) || 0];
$('char').innerHTML = RIGS.map((r, i) => '<option value="' + i + '">' + r.name + ' (' + r.id + ')</option>').join('');
$('motion').innerHTML = Object.keys(MOTIONS).map((k) => '<option value="' + k + '">' + MOTIONS[k].label + '</option>').join('');
function draw() {
  const rig = cur(), key = $('motion').value, m = MOTIONS[key];
  const tt = m.loop ? t : t % (m.duration / (rig.style.speed || 1));
  const s = samplePose(key, tt, rig.style);
  const shift = (s.travel * tt * SC) % 120;
  let ticks = '';
  for (let i = -1; i < 10; i++) ticks += '<rect x="' + (i * 120 + (flip ? shift : -shift)) + '" y="' + GY + '" width="6" height="14" fill="#3a2414"/>';
  $('stage').innerHTML = renderFrameSvg({ width: W, height: H, groundY: GY, actors: [{ rig, sample: s, x: W / 2, scale: SC, flip }], extra: ticks });
  $('info').textContent = rig.name + ' · ' + m.label + ' · fase: ' + s.phase + ' · t=' + tt.toFixed(2) + ' dtk';
}
function tick(ts) { if (last !== null && playing) t += ((ts - last) / 1000) * speed; last = ts; draw(); requestAnimationFrame(tick); }
function reset() { t = 0; draw(); }
function pause() { playing = false; $('play').textContent = 'Putar'; }
$('char').addEventListener('change', reset);
$('motion').addEventListener('change', reset);
$('play').addEventListener('click', () => { playing = !playing; $('play').textContent = playing ? 'Jeda' : 'Putar'; });
$('prev').addEventListener('click', () => { pause(); t = Math.max(0, t - 1 / 24); draw(); });
$('next').addEventListener('click', () => { pause(); t += 1 / 24; draw(); });
$('speed').addEventListener('input', (e) => { speed = Number(e.target.value); });
$('flip').addEventListener('click', () => { flip = !flip; draw(); });
draw();
requestAnimationFrame(tick);
