// Analisis audio narasi (WAV PCM 16-bit atau float32): durasi, jeda, dan penyelarasan ke kalimat.
export function parseWav(buf) {
  if (buf.length < 44 || buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WAVE') throw new Error('Bukan berkas WAV (RIFF/WAVE)');
  let fmt = null, data = null;
  for (let p = 12; p + 8 <= buf.length;) {
    const id = buf.toString('ascii', p, p + 4), size = buf.readUInt32LE(p + 4), body = p + 8;
    if (id === 'fmt ') fmt = { tag: buf.readUInt16LE(body), channels: buf.readUInt16LE(body + 2), rate: buf.readUInt32LE(body + 4), bits: buf.readUInt16LE(body + 14) };
    if (id === 'data') { data = buf.subarray(body, Math.min(buf.length, body + size)); break; }
    p = body + size + (size % 2);
  }
  if (!fmt || !data) throw new Error('WAV tidak lengkap (fmt/data tidak ada)');
  const ok = (fmt.tag === 1 && fmt.bits === 16) || (fmt.tag === 3 && fmt.bits === 32);
  if (!ok) throw new Error(`Format WAV belum didukung (tag ${fmt.tag}, ${fmt.bits}-bit). Gunakan PCM 16-bit atau float 32-bit.`);
  const bytes = fmt.bits / 8, frames = Math.floor(data.length / (bytes * fmt.channels)), samples = new Float32Array(frames);
  for (let i = 0; i < frames; i++) {
    let s = 0;
    for (let c = 0; c < fmt.channels; c++) { const o = (i * fmt.channels + c) * bytes; s += fmt.bits === 16 ? data.readInt16LE(o) / 32768 : data.readFloatLE(o); }
    samples[i] = s / fmt.channels;
  }
  return { sampleRate: fmt.rate, channels: fmt.channels, samples, duration: frames / fmt.rate };
}

/** Amplop energi (RMS per jendela). */
export function envelope(wav, windowMs = 20) {
  const n = Math.max(1, Math.round((wav.sampleRate * windowMs) / 1000)), out = [];
  for (let i = 0; i < wav.samples.length; i += n) { let s = 0, c = 0; for (let k = i; k < Math.min(i + n, wav.samples.length); k++, c++) s += wav.samples[k] ** 2; out.push(Math.sqrt(s / c)); }
  return { rms: out, windowSec: n / wav.sampleRate };
}

/** Deteksi segmen bicara: di atas ambang (dB di bawah puncak), jeda minimal minPauseMs memisahkan segmen. */
export function detectSpeech(env, { thresholdDb = -32, minPauseMs = 250, minSpeechMs = 120 } = {}) {
  const peak = Math.max(...env.rms, 1e-9), thr = peak * 10 ** (thresholdDb / 20), w = env.windowSec, segs = [];
  let start = null, lastVoiced = null;
  env.rms.forEach((v, i) => {
    const t = i * w;
    if (v >= thr) { if (start === null) start = t; lastVoiced = t + w; }
    else if (start !== null && t - lastVoiced >= minPauseMs / 1000) { segs.push({ start, end: lastVoiced }); start = null; }
  });
  if (start !== null) segs.push({ start, end: lastVoiced });
  return segs.filter((s) => (s.end - s.start) * 1000 >= minSpeechMs);
}

/** Selaraskan kalimat (jumlah kata per kalimat) ke segmen bicara → timing menyambung tanpa celah. */
export function alignSentences(wordCounts, segments, duration) {
  const n = wordCounts.length, warnings = [];
  if (!segments.length) throw new Error('Tidak ada suara terdeteksi di audio');
  let method = 'segmen', bounds;
  if (segments.length === n) {
    bounds = segments.map((s, i) => ({
      start: i === 0 ? 0 : (segments[i - 1].end + s.start) / 2,
      end: i === n - 1 ? duration : (s.end + segments[i + 1].start) / 2,
    }));
  } else {
    method = 'proporsional';
    warnings.push(`Jumlah segmen suara (${segments.length}) tidak sama dengan jumlah kalimat (${n}); timing dibagi sebanding jumlah kata`);
    const a = segments[0].start, b = segments[segments.length - 1].end, total = wordCounts.reduce((x, y) => x + y, 0);
    let t = a; bounds = wordCounts.map((c, i) => { const s = i === 0 ? 0 : t, e = i === n - 1 ? duration : t + ((b - a) * c) / total; t += ((b - a) * c) / total; return { start: s, end: e }; });
  }
  return { timings: bounds.map((x) => ({ start: Math.round(x.start * 1000) / 1000, end: Math.round(x.end * 1000) / 1000 })), method, warnings };
}
