// I/O video: deteksi alat, encode klip (PNG → H.264 lewat FFmpeg), gabung, mux audio, probe, uji dekode.
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const which = (n) => { const r = spawnSync('which', [n], { encoding: 'utf8' }); return r.status === 0 ? r.stdout.trim() : null; };
const FONT_CANDIDATES = ['/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', '/usr/share/fonts/dejavu/DejaVuSans.ttf', '/usr/share/fonts/TTF/DejaVuSans.ttf', '/Library/Fonts/DejaVuSans.ttf'];

const BUNDLED = ['CrimsonText-Regular.ttf', 'FiraSans-Medium.ttf'].map((f) => new URL(`../../assets/fonts/${f}`, import.meta.url).pathname); // gaya "kelir" (lisensi OFL, lihat assets/fonts)
export function findFonts() {
  if (process.env.RH_FONT_FILES) return process.env.RH_FONT_FILES.split(path.delimiter).filter((f) => fs.existsSync(f));
  return [...FONT_CANDIDATES, ...BUNDLED].filter((f) => fs.existsSync(f));
}

export async function detectTools() {
  let Resvg = null;
  try { ({ Resvg } = await import('@resvg/resvg-js')); } catch { /* tidak terpasang */ }
  return { ffmpeg: which('ffmpeg'), ffprobe: which('ffprobe'), Resvg, fonts: findFonts() };
}

export function requireTools(t) {
  const missing = [!t.ffmpeg && 'ffmpeg', !t.ffprobe && 'ffprobe', !t.Resvg && '@resvg/resvg-js (npm install)'].filter(Boolean);
  if (missing.length) throw new Error(`Alat render belum tersedia: ${missing.join(', ')}`);
}

export function rasterize(tools, svg, width) {
  const font = tools.fonts.length ? { fontFiles: tools.fonts, loadSystemFonts: false, defaultFontFamily: 'DejaVu Sans' } : { loadSystemFonts: true };
  return tools.Resvg ? new tools.Resvg(svg, { fitTo: { mode: 'width', value: width }, font }) : null;
}

const run = (cmd, args) => new Promise((resolve, reject) => {
  const p = spawn(cmd, args, { stdio: ['ignore', 'ignore', 'pipe'] }); let err = '';
  p.stderr.on('data', (d) => { err += d; });
  p.on('error', reject);
  p.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`${path.basename(cmd)} gagal (kode ${code}): ${err.trim().slice(-600)}`))));
});

/** Encode deretan frame PNG (async iterable of Buffer) menjadi klip H.264 tanpa audio. */
export async function encodeClip(tools, frames, { fps, out }) {
  const args = ['-y', '-hide_banner', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'png', '-i', '-',
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-preset', 'veryfast', '-crf', '20', '-r', String(fps), '-g', String(fps * 2), '-bf', '0', '-movflags', '+faststart', out];
  const p = spawn(tools.ffmpeg, args, { stdio: ['pipe', 'ignore', 'pipe'] }); let err = '';
  p.stderr.on('data', (d) => { err += d; });
  const done = new Promise((resolve, reject) => { p.on('error', reject); p.on('close', (c) => (c === 0 ? resolve() : reject(new Error(`ffmpeg encode gagal (kode ${c}): ${err.trim().slice(-600)}`)))); });
  p.stdin.on('error', () => { /* dilaporkan lewat kode keluar */ });
  let n = 0;
  for await (const buf of frames) { n++; if (!p.stdin.write(buf)) await new Promise((r) => p.stdin.once('drain', r)); }
  p.stdin.end(); await done;
  return n;
}

export async function concatClips(tools, clips, out) {
  const list = `${out}.list.txt`;
  fs.writeFileSync(list, clips.map((c) => `file '${path.resolve(c).replace(/'/g, "'\\''")}'`).join('\n') + '\n');
  await run(tools.ffmpeg, ['-y', '-hide_banner', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', out]);
  fs.rmSync(list, { force: true });
}

/** Gabungkan video dengan audio narasi (atau trek AAC senyap bila tidak ada), tepat sepanjang `duration`. */
export async function muxAudio(tools, { video, audio, duration, out }) {
  const a = audio ? ['-i', audio, '-af', `apad=whole_dur=${duration}`] : ['-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo'];
  await run(tools.ffmpeg, ['-y', '-hide_banner', '-loglevel', 'error', '-i', video, ...a, '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-t', String(duration), '-movflags', '+faststart', out]);
}

export function probe(tools, file) {
  const r = spawnSync(tools.ffprobe, ['-v', 'error', '-print_format', 'json', '-show_format', '-show_streams', file], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`ffprobe gagal: ${r.stderr.trim()}`);
  const j = JSON.parse(r.stdout), v = j.streams.find((s) => s.codec_type === 'video'), a = j.streams.find((s) => s.codec_type === 'audio');
  const [n, d] = (v?.r_frame_rate ?? '0/1').split('/').map(Number);
  return { duration: Number(j.format.duration), size: Number(j.format.size), video: v && { codec: v.codec_name, width: v.width, height: v.height, fps: n / d, pix_fmt: v.pix_fmt, frames: Number(v.nb_frames) || null }, audio: a && { codec: a.codec_name, duration: Number(a.duration) || null, sample_rate: Number(a.sample_rate) } };
}

/** Uji dekode penuh: hasilnya benar-benar dapat diputar. */
export function decodeCheck(tools, file) {
  const r = spawnSync(tools.ffmpeg, ['-v', 'error', '-i', file, '-f', 'null', '-'], { encoding: 'utf8' });
  return { ok: r.status === 0 && r.stderr.trim() === '', message: r.stderr.trim().slice(-300) };
}

export const convertImage = (tools, from, to, q = 3) => run(tools.ffmpeg, ['-y', '-hide_banner', '-loglevel', 'error', '-i', from, '-q:v', String(q), to]);
