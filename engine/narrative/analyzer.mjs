// Narrative Understanding Engine (berbasis aturan) + Scene Breakdown + Action Classifier.
// Masukan: naskah, library aset (data/*.json), opsi. Keluaran: Story Understanding Data (JSON).
import { MOTIONS } from '../character-animation/motion.mjs';
import { plan } from '../character-animation/state-machine.mjs';
import * as X from './lexicon.mjs';

const WORDS_PER_SEC = 2.3, MIN_SENT = 1.2, LOCO = new Set(['walk', 'walk_slow', 'sneak', 'run', 'sprint']);
const r2 = (n) => Math.round(n * 100) / 100;
const words = (s) => s.match(/[A-Za-zÀ-ÿ0-9]+(?:-[A-Za-zÀ-ÿ0-9]+)*|[.,!?;:…]/g) ?? [];
const isWord = (t) => /^[A-Za-zÀ-ÿ0-9]/.test(t);
export const countWords = (s) => words(s).filter(isWord).length;

function variants(tok) {
  const l = tok.toLowerCase(), out = [l], m = /^([a-z]+)-\1$/.exec(l);
  if (m) out.push(m[1]);
  if (l.endsWith('nya') && l.length > 5) out.push(l.slice(0, -3));
  if (l === 'sesosok') out.push('sosok');
  return out;
}
function makeTable(entries) {
  const t = new Map();
  for (const e of entries) { const toks = e.p.split(' '); if (!t.has(toks[0])) t.set(toks[0], []); t.get(toks[0]).push({ ...e, toks }); }
  for (const a of t.values()) a.sort((x, y) => y.toks.length - x.toks.length);
  return t;
}
function matchTable(table, w) {
  const out = [];
  for (let i = 0; i < w.length;) {
    let hit = null;
    for (const v of variants(w[i])) {
      for (const c of table.get(v) ?? []) {
        if (c.toks.every((tk, j) => i + j < w.length && variants(w[i + j]).includes(tk))) { hit = c; break; }
      }
      if (hit) break;
    }
    if (hit) { out.push({ i, len: hit.toks.length, e: hit }); i += hit.toks.length; } else i++;
  }
  return out;
}
/** Mode "beat": kalimat panjang dipecah di tanda koma / "tetapi" / "lalu" menjadi klausa (min. 4 kata per bagian) agar tiap beat cerita jadi shot sendiri. */
export const splitBeats = (t) => splitSentences(t).flatMap((s) => {
  const parts = s.split(/(?<=,)\s+|\s+(?=(?:tetapi|namun|lalu|kemudian|sebelum|ketika|saat|jika|karena)\s)/i);
  const out = [];
  for (const p of parts) { const prev = out[out.length - 1]; if (prev && (prev.trim().split(/\s+/).length < 4 || p.trim().split(/\s+/).length < 4)) out[out.length - 1] = `${prev} ${p}`; else out.push(p); }
  return out;
});
export const splitSentences = (t) => t.replace(/\r/g, '').split(/(?<=[.!?…])\s+|\n+/).map((s) => s.trim()).filter(Boolean);
export const splitLines = (t) => t.replace(/\r/g, '').split(/\n+/).map((x) => x.trim()).filter(Boolean); // satu baris naskah = satu kalimat = satu bidikan
const findByKeyword = (lib, kw) => lib.characters.find((c) => (c.keywords ?? []).includes(kw));

export function analyzeStory(text, library, options = {}) {
  const warnings = [], warn = (sentence, code, message) => warnings.push({ sentence, code, message });
  const sents = options.lines ? splitLines(text) : options.beats ? splitBeats(text) : splitSentences(text);
  if (!sents.length) throw new Error('Naskah kosong');
  const charTable = makeTable(library.characters.flatMap((c) => [
    ...(c.keywords ?? []).map((p) => ({ p, id: c.id, low: false })), ...(c.keywords_low ?? []).map((p) => ({ p, id: c.id, low: true }))]));
  const locTable = makeTable(library.environments.flatMap((l) => (l.keywords ?? []).map((p) => ({ p, id: l.id }))));
  const verbTable = makeTable(X.VERBS.map(([p, motion, kind, label]) => ({ p, motion, kind, label })));
  const timeTable = makeTable(X.TIMES.map(([p, v]) => ({ p, v })));
  const libProps = library.props ?? [], libPropKw = new Set(libProps.flatMap((p) => p.keywords));
  const propTable = makeTable([...libProps.flatMap((p) => p.keywords.map((k) => ({ p: k, id: p.id }))), ...X.PROPS.filter((n) => !libPropKw.has(n)).map((p) => ({ p }))]);
  const propById = new Map(libProps.map((p) => [p.id, p]));
  const libFx = library.effects ?? [], effTable = makeTable(libFx.flatMap((e) => (e.keywords ?? []).map((k) => ({ p: k, id: e.id })))), fxById = new Map(libFx.map((e) => [e.id, e]));
  const ATMOS_FX = { rain: 'FX-0001', thunder: 'FX-0002', smoke: 'FX-0003', fire: 'FX-0004', wind: 'FX-0005' };
  const sfxTable = makeTable(X.SFX.map(([p, cue, strong]) => ({ p, cue, strong })));
  const dirTable = makeTable(X.DIRECTIONS.map(([p, v]) => ({ p, v })));
  const arriveTable = makeTable(X.ARRIVE.map((p) => ({ p })));
  const emoMap = new Map(Object.entries(X.EMOTIONS).flatMap(([k, ws]) => ws.map((w) => [w, k])));
  const atmo = new Map(Object.entries(X.ATMOSPHERE).flatMap(([k, ws]) => ws.map((w) => [w, k])));
  const charById = new Map(library.characters.map((c) => [c.id, c])), locById = new Map(library.environments.map((l) => [l.id, l]));
  const lexFirst = new Set([...charTable.keys(), ...locTable.keys(), ...verbTable.keys(), ...timeTable.keys(), ...propTable.keys(), ...X.STOP_CAPS]);

  // Durasi kalimat: dari timing audio bila ada, jika tidak estimasi dari jumlah kata.
  let timings = options.sentence_timings ?? null;
  if (timings && timings.length !== sents.length) { warn(null, 'timing_mismatch', `sentence_timings (${timings.length}) tidak sama dengan jumlah kalimat (${sents.length}); diabaikan`); timings = null; }
  const times = []; let cursor = 0;
  sents.forEach((s, i) => {
    if (timings) { times.push({ start: r2(timings[i].start), end: r2(timings[i].end) }); return; }
    const d = Math.max(MIN_SENT, words(s).filter(isWord).length / WORDS_PER_SEC + 0.5);
    times.push({ start: r2(cursor), end: r2(cursor + d) }); cursor += d;
  });

  // Nama tokoh yang muncul di tengah kalimat (untuk mengenali nama di awal kalimat).
  const midCaps = new Set();
  for (const s of sents) words(s).forEach((t, i) => { if (i > 0 && /^[A-Z][a-z]+$/.test(t) && !X.STOP_CAPS.includes(t.toLowerCase())) midCaps.add(t.toLowerCase()); });

  const cast = new Map(); // key -> info
  const ctx = { recent: [], location: null, pending: null, time: null, lastSubject: null, state: new Map(), seenSuper: new Set(), fogDensity: null };
  const castNamed = (name, sentence, honor = null) => {
    const hint = options.cast?.[name];
    let asset = hint ? (charById.get(hint) ?? findByKeyword(library, hint)) : null, note = hint ? 'ditentukan pengguna (opsi cast)' : null, conf = hint ? 'high' : 'low';
    if (hint && !asset) warn(sentence, 'cast_unknown', `cast "${name}" → "${hint}" tidak ada di library`);
    if (!asset && honor) { asset = findByKeyword(library, honor); note = `sapaan "${name.split(' ')[0]}" → ${asset?.name}`; conf = 'medium'; warn(sentence, 'auto_cast', `Tokoh "${name}" belum ada di library; ${note}. Ganti lewat opsi cast atau storyboard.`); }
    if (!asset) {
      const l = name.toLowerCase().split(' ').pop();
      if (X.FEMALE_NAMES.includes(l)) { asset = findByKeyword(library, 'ibu'); note = 'nama perempuan: library belum punya karakter pemudi, dipakai Ibu sementara'; }
      else { asset = findByKeyword(library, 'pemuda'); note = X.MALE_NAMES.includes(l) ? 'nama laki-laki: dipakai Pemuda' : 'jenis kelamin tidak diketahui: dipakai Pemuda'; }
      warn(sentence, 'auto_cast', `Tokoh "${name}" belum ada di library; ${note}. Ganti lewat opsi cast atau storyboard.`);
    }
    return { key: `name:${name}`, display: name, kind: 'named', asset, confidence: conf, note, first: sentence };
  };
  const namedCache = new Map(), lowWarned = new Set();
  const lastTok = (n) => n.toLowerCase().split(' ').pop();
  const getNamed = (name, idx, honor = null) => {
    if (!namedCache.has(name)) {
      const alias = [...namedCache.entries()].find(([n]) => n !== name && lastTok(n) === lastTok(name) && (n.includes(' ') || name.includes(' ')));
      namedCache.set(name, alias ? alias[1] : castNamed(name, idx, honor));
    }
    return namedCache.get(name);
  };
  const ensure = (info) => { if (!cast.has(info.key)) cast.set(info.key, { ...info, scenes: [] }); return cast.get(info.key); };

  const sentenceData = [];
  sents.forEach((text, idx) => {
    const orig = words(text), w = orig.map((t) => t.toLowerCase());
    const flags = new Set();
    const forced = options.line_locations?.[idx] ?? null; // penanda {LOC-xxxx} pada naskah: lokasi dipaksa dari baris ini
    if (forced && forced !== ctx.location) { ctx.location = forced; ctx.pending = null; flags.add('location_change'); }
    if (ctx.pending) { if (ctx.pending !== ctx.location) { ctx.location = ctx.pending; flags.add('location_change'); } ctx.pending = null; }

    // Lokasi
    const locsAll = forced ? [] : matchTable(locTable, w), locs = locsAll.filter((m) => !X.LOC_SKIP_PREV.includes(w[m.i - 1]));
    let locSrc = ctx.location ? 'carried' : 'unresolved', locMatched = null, alternatives = [];
    if (locs.length) {
      const arrive = matchTable(arriveTable, w);
      const pick = (m) => { const prev = w[m.i - 1]; const dest = X.DEST_PREP.includes(prev) && !arrive.some((a) => a.i + a.len === m.i); return { m, dest }; };
      const cands = locs.map(pick), dest = cands.find((c) => c.dest), chosen = dest ?? cands[cands.length - 1];
      const id = chosen.m.e.id; locMatched = w.slice(chosen.m.i, chosen.m.i + chosen.m.len).join(' ');
      alternatives = library.environments.filter((l) => l.id !== id && (l.keywords ?? []).some((k) => w.includes(k))).map((l) => ({ id: l.id, name: l.name }));
      if (id !== ctx.location) {
        if (chosen.dest && ctx.location) { ctx.pending = id; locSrc = 'carried'; }
        else { if (ctx.location) flags.add('location_change'); ctx.location = id; locSrc = 'mentioned'; }
      } else locSrc = 'mentioned';
    }
    // Waktu (tidak menghitung kata di dalam nama karakter/lokasi, mis. "penjaga malam")
    const chars0 = matchTable(charTable, w), taken = new Set();
    [...chars0, ...locsAll].forEach((m) => { for (let k = 0; k < m.len; k++) taken.add(m.i + k); });
    const tm = matchTable(timeTable, w).filter((m) => !taken.has(m.i));
    let timeMention = null;
    if (tm.length) { timeMention = tm[0].e.v; if (ctx.time && ctx.time !== timeMention) flags.add('time_change'); ctx.time = timeMention; }

    // Karakter: library + nama diri
    const mentions = []; // {at, len, info}
    for (const m of chars0) {
      const c = charById.get(m.e.id);
      let len = m.len, display = c.name;
      const nxt = orig[m.i + len];
      if (nxt && /^[A-Z][a-z]+$/.test(nxt) && !X.STOP_CAPS.includes(nxt.toLowerCase()) && !lexFirst.has(nxt.toLowerCase())) { display = `${c.name} ${nxt}`; len += 1; }
      const info = display === c.name
        ? { key: c.id, display: c.name, kind: 'library', asset: c, confidence: m.e.low ? 'low' : 'high', note: m.e.low ? (c.generic ? `"${w.slice(m.i, m.i + m.len).join(' ')}" dipakai sebagai aset generik ${c.name}; identitas sosok tidak ditentukan` : `"${w.slice(m.i, m.i + m.len).join(' ')}" belum punya karakter sendiri di library; dipakai ${c.name} sementara`) : null, first: idx }
        : (namedCache.get(display) ?? (namedCache.set(display, { key: `name:${display}`, display, kind: 'named', asset: c, confidence: 'high', note: `peran ${c.name}`, first: idx }), namedCache.get(display)));
      if (m.e.low && !lowWarned.has(info.key)) { lowWarned.add(info.key); warn(idx, 'low_confidence_cast', info.note); }
      mentions.push({ at: m.i, len, info });
    }
    const inMention = (i) => mentions.some((m) => i >= m.at && i < m.at + m.len);
    const lexical = new Set([...matchTable(verbTable, w), ...locsAll].flatMap((m) => Array.from({ length: m.len }, (_, k) => m.i + k)));
    const consumed = new Set();
    orig.forEach((t, i) => {
      if (consumed.has(i) || !/^[A-Z][a-z]+$/.test(t) || inMention(i) || lexical.has(i)) return;
      const l = t.toLowerCase();
      const nx = orig[i + 1];
      if (X.HONORIFIC[l] && nx && /^[A-Z][a-z]+$/.test(nx) && !X.STOP_CAPS.includes(nx.toLowerCase())) {
        consumed.add(i + 1); mentions.push({ at: i, len: 2, info: getNamed(`${t} ${nx}`, idx, X.HONORIFIC[l]) }); return;
      }
      if (X.STOP_CAPS.includes(l) || (i > 0 && X.PLACE_PREFIX.includes(w[i - 1]))) return;
      const initial = i === 0 || /^[.!?…]$/.test(orig[i - 1]);
      const nextVerbish = i + 1 < w.length && (verbTable.has(w[i + 1]) || X.MOD_ABRUPT.includes(w[i + 1]) || ['pun', 'lalu', 'dan'].includes(w[i + 1]));
      if (!initial || midCaps.has(l) || X.MALE_NAMES.includes(l) || X.FEMALE_NAMES.includes(l) || (nextVerbish && !lexFirst.has(l)))
        mentions.push({ at: i, len: 1, info: getNamed(t, idx) });
    });
    mentions.sort((a, b) => a.at - b.at);
    // Tokoh library yang hanya keterangan: "Mbah Karto, seorang dukun" (apositif) atau "tali pocong" (pewatas benda) bukan tokoh baru.
    for (let k = mentions.length - 1; k >= 0; k--) {
      const m = mentions[k];
      if (m.info.kind !== 'library') continue;
      const prev = mentions.find((o) => o.at + o.len <= m.at && o.info.kind === 'named' && m.at - (o.at + o.len) <= 3);
      const apposition = prev && ['seorang', 'sang', 'si'].includes(w[m.at - 1]);
      const modifier = X.NOUN_MODIFIED.includes(w[m.at - 1]);
      if (apposition || modifier) { if (apposition && prev) prev.info.apposition = m.info.asset.id; mentions.splice(k, 1); }
    }
    const mKeys = [];
    for (const m of mentions) {
      const e = ensure(m.info); m.key = e.key; if (!mKeys.includes(e.key)) mKeys.push(e.key);
      const cat = e.asset.category;
      if (cat === 'supernatural' && !ctx.seenSuper.has(e.key)) { ctx.seenSuper.add(e.key); flags.add('supernatural_intro'); }
    }

    const forcedCast = options.line_cast?.[idx]; // penanda <Nama + Nama> pada naskah: daftar tokoh di layar dipaksa ([] = tanpa tokoh)
    if (forcedCast) { mKeys.length = 0; for (const n of forcedCast) { const e = ensure(getNamed(n, idx)); if (!mKeys.includes(e.key)) mKeys.push(e.key); } }

    // Emosi, atmosfer, properti, suara, arah
    const emotions = [...new Set(w.map((t) => emoMap.get(t)).filter(Boolean))];
    const atmos = [...new Set(w.map((t) => atmo.get(t)).filter(Boolean))];
    if (atmos.includes('fog')) ctx.fogDensity = w.some((t) => X.FOG_THICK.includes(t)) ? 0.8 : w.some((t) => X.FOG_THIN.includes(t)) ? 0.3 : 0.55;
    const propMatches = matchTable(propTable, w).filter((m) => !taken.has(m.i));
    const props = propMatches.map((m) => {
      const name = w.slice(m.i, m.i + m.len).join(' '), id = m.e.id ?? null, lp = id ? propById.get(id) : null;
      let state = null;
      for (let k = m.i + m.len; k < Math.min(w.length, m.i + m.len + 3); k++) {
        if (X.BARRIERS.includes(w[k])) break;
        const st = X.PROP_STATE_MAP[w[k]];
        if (st) { if (lp && lp.states.includes(st)) state = st; else if (lp) warn(idx, 'prop_state_unavailable', `Properti "${lp.name}" belum punya state "${st}"; diabaikan`); break; }
      }
      return { name, id, state, staging: w[m.i - 2] === 'di' && w[m.i - 1] === 'balik' ? 'behind' : null };
    });
    const fx = matchTable(effTable, w).map((m) => m.e.id);
    for (const a of atmos) if (ATMOS_FX[a] && fxById.has(ATMOS_FX[a]) && !fx.includes(ATMOS_FX[a])) fx.push(ATMOS_FX[a]);
    const propEnds = new Set(propMatches.map((m) => m.i + m.len));
    const heard = w.some((t) => X.HEARD.includes(t));
    const dirs = matchTable(dirTable, w).map((m) => m.e.v);
    const sfx = matchTable(sfxTable, w).filter((m) => heard || m.e.strong).map((m) => ({ cue: m.e.cue, direction: dirs[0] ?? null }));

    // Aksi (Action Classifier)
    let verbs = matchTable(verbTable, w).map((m) => ({ ...m, e: { ...m.e }, matched: orig.slice(m.i, m.i + m.len).join(' ') }));
    const blocked = (m) => {
      for (let k = m.i - 1; k >= Math.max(0, m.i - 3); k--) { if (X.BARRIERS.includes(w[k])) return false; if (X.NEGATION.includes(w[k]) || X.MODAL.includes(w[k])) return w[k]; }
      return false;
    };
    verbs = verbs.filter((m) => !(propEnds.has(m.i) && ['fall', 'door_open', 'door_close'].includes(m.e.motion))); // "Ember jatuh": kejadian pada properti, bukan aksi tokoh
    verbs = verbs.filter((m) => { const b = blocked(m); if (b) warn(idx, 'action_cancelled', `"${m.matched}" tidak dijalankan karena didahului "${b}"`); return !b; });
    const has = (kinds) => verbs.some((v) => kinds.includes(v.e.kind));
    if (has(['loco', 'look', 'stop', 'float', 'jump', 'stand', 'unsupported', 'appear', 'act'])) verbs = verbs.filter((v) => v.e.kind !== 'weak');
    if (verbs.some((v) => !['weak', 'quiet'].includes(v.e.kind))) verbs = verbs.filter((v) => v.e.kind !== 'quiet');
    if (verbs.some((v) => !['weak', 'quiet', 'emo'].includes(v.e.kind))) verbs = verbs.filter((v) => v.e.kind !== 'emo');
    const near = (m, list) => w.slice(Math.max(0, m.i - 3), m.i + m.len + 4).some((t, k, arr) => list.includes(t) || list.some((p) => p.includes(' ') && arr.slice(k, k + p.split(' ').length).join(' ') === p));
    const subjectsOf = (m) => {
      const before = mentions.filter((x) => x.at + x.len <= m.i);
      if (before.length) {
        const out = [before[before.length - 1].key];
        for (let k = before.length - 2; k >= 0; k--) { const between = w.slice(before[k].at + before[k].len, before[k + 1].at); if (between.length && between.every((t) => t === 'dan' || t === ',')) out.push(before[k].key); else break; }
        return out;
      }
      const after = mentions.find((x) => x.at >= m.i + m.len);
      if (after) return [after.key];
      if (w.slice(0, m.i).some((t) => X.PLURAL.includes(t))) {
        if (ctx.recent.length >= 2) return ctx.recent.slice(0, 2);
        warn(idx, 'ambiguous_group', '"mereka" merujuk lebih dari satu tokoh, tetapi hanya satu yang dikenali');
      }
      return ctx.lastSubject ? [ctx.lastSubject] : [];
    };
    const actions = [];
    for (const v of verbs) {
      let motion = v.e.motion, label = v.e.label ?? v.e.kind;
      const notes = [], mods = [];
      const subs = subjectsOf(v);
      if (!subs.length) { warn(idx, 'no_subject', `Aksi "${v.matched}" tanpa subjek yang dikenali; dilewati`); continue; }
      if (motion === 'walk' && near(v, X.MOD_SLOW)) { motion = 'walk_slow'; mods.push('perlahan'); }
      if (motion === 'run' && near(v, X.MOD_FAST)) { motion = 'sprint'; mods.push('kencang'); }
      if ((motion === 'walk' || motion === 'run') && near(v, X.MOD_MILD_FAST)) { mods.push('cepat'); notes.push('keterangan "cepat" belum punya varian gerakan khusus'); }
      const abrupt = near(v, X.MOD_ABRUPT); if (abrupt) mods.push('langsung');
      for (const key of subs) {
        const c = cast.get(key).asset; let mo = motion, nt = [...notes];
        if (v.e.kind === 'jump') { if (c.default_motion === 'hop') mo = 'hop'; else { mo = null; label = 'jump'; nt.push('gerakan melompat untuk karakter ini belum tersedia'); } }
        if (LOCO.has(mo) && (c.default_motion === 'hop' || c.default_motion === 'float')) { nt.push(`karakter supernatural bergerak dengan ${c.default_motion}`); mo = c.default_motion; }
        if (mo === 'float' && !['float'].includes(c.default_motion) && c.category !== 'supernatural') { nt.push('manusia tidak melayang; periksa naskah'); }
        if (mo === 'stand_up' && ['fall', 'crawl', 'creep'].includes(ctx.state.get(key)?.motion)) mo = 'get_up';
        if (mo === 'crawl' && c.category === 'supernatural') mo = 'creep';
        if (mo && !MOTIONS[mo]) { warn(idx, 'bad_motion', `motion ${mo} tidak ada`); mo = null; }
        if (!mo && v.e.kind === 'unsupported') warn(idx, 'unsupported_action', `Gerakan "${v.matched}" belum tersedia di motion library; sementara idle`);
        actions.push({ character: key, motion: mo ?? 'idle', state: mo ? MOTIONS[mo].state : 'IDLE', supported: mo !== null || v.e.kind === 'stop', label, evidence: v.matched, sentence: idx,
          implied: false, modifiers: mods, abrupt, notes: nt, emotion: emotions[0] ?? null, kind: v.e.kind });
      }
    }
    // Reaksi tersirat: suara dari belakang membuat tokoh berhenti dan menoleh (aturan "sound_reaction").
    const behind = sfx.find((s) => s.direction === 'belakang');
    if (behind && !actions.length && !mKeys.length && ctx.lastSubject && cast.get(ctx.lastSubject).asset.category === 'human') {
      const key = ctx.lastSubject, base = { character: key, sentence: idx, implied: true, rule: 'sound_reaction', modifiers: [], abrupt: false, notes: ['aksi tersirat dari suara di belakang; hapus di storyboard jika tidak diinginkan'], emotion: 'tense', supported: true };
      actions.push({ ...base, motion: 'idle', state: 'IDLE', label: 'berhenti', evidence: `${sfx[0].cue} dari belakang`, kind: 'stop', weight: 0.35 },
        { ...base, motion: 'look_back', state: 'LOOK', label: 'menoleh ke belakang', evidence: `${sfx[0].cue} dari belakang`, kind: 'look', weight: 0.65 });
    }
    if (mKeys.length && !actions.length) {
      const known = new Set([...matchTable(verbTable, w), ...mentions.map((m) => ({ i: m.at, len: m.len })), ...locsAll, ...matchTable(propTable, w), ...matchTable(sfxTable, w), ...matchTable(dirTable, w)].flatMap((m) => Array.from({ length: m.len }, (_, k) => m.i + k)));
      const unk = w.filter((t, i) => !known.has(i) && /^(ber|mem|men|meng|meny|ter)[a-z]{3,}$/.test(t) && !X.IGNORE_VERBS.includes(t) && !X.HEARD.includes(t));
      if (unk.length) warn(idx, 'unknown_verb', `Kata kerja tidak dikenali: ${unk.map((u) => `"${u}"`).join(', ')}; tidak ada gerakan dibuat`);
    }
    // Penanda alur
    for (const a of actions) if (['run', 'sprint'].includes(a.motion) && !a.implied) {
      const prev = ctx.state.get(a.character)?.motion; if (!['run', 'sprint'].includes(prev)) flags.add('flight_start');
    }
    // Koreferensi: subjek terakhir
    const acting = actions.filter((a) => !a.implied).map((a) => a.character);
    const lastRef = acting.length ? acting[acting.length - 1] : (mKeys.length ? mKeys[mKeys.length - 1] : null);
    if (lastRef) ctx.lastSubject = lastRef;
    for (const k of mKeys) { const at = ctx.recent.indexOf(k); if (at >= 0) ctx.recent.splice(at, 1); ctx.recent.unshift(k); }
    sentenceData.push({ idx, text, flags: [...flags], location: ctx.location, locSrc, locMatched, alternatives, time: ctx.time, timeMention, mentions: mKeys, actions, emotions, atmos, props, fx, sfx, fog: atmos.includes('fog') ? ctx.fogDensity : null, tokens: w });
    // Perbarui state tiap karakter (untuk transisi & deteksi lari)
    for (const a of actions) {
      const prev = ctx.state.get(a.character) ?? { state: 'IDLE', motion: 'idle' };
      a._from = prev.state;
      ctx.state.set(a.character, { state: a.state, motion: a.motion });
    }
  });

  // Pemecahan scene
  const groups = [];
  sentenceData.forEach((s, i) => {
    const cur = groups[groups.length - 1], words = cur ? cur.sents.reduce((n, x) => n + countWords(x.text), 0) : 0;
    if (i === 0 || s.flags.length) groups.push({ reasons: i === 0 ? ['awal cerita'] : s.flags, sents: [] });
    else if ((options.beats || options.lines) && words >= (options.lines ? 1 : options.beat_words ?? 9)) groups.push({ reasons: ['beat'], sents: [] }); // scene lanjutan: lokasi sama, komposisi kamera berbeda
    groups[groups.length - 1].sents.push(s);
  });
  if (!ctx.time) { warn(null, 'time_assumed', 'Waktu kejadian tidak disebut; diasumsikan malam'); }
  const sm = library.state_machine ?? null;
  let prevChars = [];
  // Timing dari audio punya celah hening antarkalimat: scene diperpanjang sampai awal scene berikutnya (video harus menyambung dan sejajar dengan audio).
  const sceneT = times.map((x) => ({ ...x }));
  if (timings) groups.forEach((g, gi) => { const lastI = g.sents[g.sents.length - 1].idx; if (gi === 0) sceneT[g.sents[0].idx].start = 0; if (gi < groups.length - 1) sceneT[lastI].end = times[groups[gi + 1].sents[0].idx].start; });
  const scenes = groups.map((g, gi) => {
    const sid = `SC-${String(gi + 1).padStart(3, '0')}`, first = g.sents[0], last = g.sents[g.sents.length - 1];
    const start = sceneT[first.idx].start, end = sceneT[last.idx].end;
    const chars = []; g.sents.forEach((s) => { s.mentions.forEach((k) => { if (!chars.includes(k)) chars.push(k); }); s.actions.forEach((a) => { if (!chars.includes(a.character)) chars.push(a.character); }); });
    chars.forEach((k) => { const c = cast.get(k); if (!c.scenes.includes(sid)) c.scenes.push(sid); });
    const before = prevChars; prevChars = chars;
    const actions = [], doorEvents = [];
    for (const s of g.sents) {
      const t = sceneT[s.idx], dur = t.end - t.start, acts = s.actions, tot = acts.reduce((x, a) => x + (a.weight ?? 1 / acts.length), 0);
      let cur = t.start;
      for (const a of acts) {
        const share = ((a.weight ?? 1 / acts.length) / tot) * dur, rec = { ...a, start: r2(cur), end: r2(cur + share) }; cur += share;
        delete rec.weight; delete rec.sentence;
        if (sm && a._from && a._from !== a.state) { const path = plan(sm, a._from, a.state); rec.transition = { from: a._from, to: a.state, path: path ?? null };
          if (path === null) warn(s.idx, 'no_transition', `Tidak ada jalur transisi ${a._from} → ${a.state}`);
          else rec.transition.blend = r2(path.reduce((sum, st, k) => sum + (sm.transitions.find((x) => x.from === (k ? path[k - 1] : a._from) && x.to === st)?.blend ?? 0), 0)); }
        delete rec._from;
        if (['door_open', 'door_close'].includes(rec.motion)) { const dp = s.props.find((p) => p.id && /pintu/.test(p.name)); if (dp) doorEvents.push({ key: dp.id, at: r2(rec.start + (rec.end - rec.start) * 0.45), state: rec.motion === 'door_open' ? 'open' : 'default', kind: 'action' }); }
        const prevA = actions[actions.length - 1];
        if (prevA && !prevA.implied && !rec.implied && prevA.character === rec.character && prevA.motion === rec.motion && prevA.label === rec.label && Math.abs(prevA.end - rec.start) < 0.011) { prevA.end = rec.end; prevA.merged = (prevA.merged ?? 1) + 1; }
        else actions.push(rec);
      }
    }
    // Kamera
    const shots = [];
    const addShot = (preset, s, reason, follow = null) => { const t = sceneT[s.idx], p = shots[shots.length - 1]; if (p && p.preset === preset && p.follow === follow) p.end = t.end; else shots.push({ preset, start: t.start, end: t.end, follow, reason }); };
    g.sents.forEach((s, si) => {
      const mainAct = s.actions.find((a) => !a.implied) ?? s.actions[0], motion = mainAct?.motion;
      const introLoc = si === 0 && (gi === 0 || g.reasons.includes('location_change'));
      if (g.reasons.includes('supernatural_intro') && si === 0) addShot('reveal', s, 'kemunculan sosok supernatural');
      else if (['run', 'sprint'].includes(motion)) addShot('tracking', s, 'karakter berlari', mainAct.character);
      else if (s.actions.some((a) => a.implied)) addShot('push_in', s, 'tokoh menyadari sesuatu');
      else if (motion === 'fear') addShot('close_up', s, 'ketakutan', mainAct.character);
      else if (introLoc) addShot('wide', s, 'memperkenalkan lokasi', ['walk', 'walk_slow', 'sneak'].includes(motion) ? mainAct.character : null);
      else if (['walk', 'walk_slow', 'sneak'].includes(motion)) addShot('follow_character', s, 'karakter berjalan', mainAct.character);
      else addShot('static', s, 'adegan tenang');
    });
    if (options.beats && shots.length === 1 && shots[0].preset === 'static' && gi > 0) { // variasi kamera antar beat tenang
      const cyc = chars.length ? ['slow_zoom_in', 'push_in', 'static', 'slow_zoom_out', 'close_up', 'silhouette_framing'] : ['slow_zoom_in', 'pan_right', 'slow_zoom_out', 'pan_left', 'tilt_up'];
      shots[0].preset = cyc[(gi - 1) % cyc.length]; shots[0].reason = 'variasi kamera antar beat';
    }
    // Efek, properti, suara, subtitle, ketegangan
    const sfxList = g.sents.flatMap((s) => s.sfx.map((x) => ({ cue: x.cue, direction: x.direction, start: sceneT[s.idx].start, available: false })));
    const pmap = new Map();
    g.sents.forEach((s) => s.props.forEach((p) => {
      const key = p.id ?? p.name; if (!pmap.has(key)) pmap.set(key, { name: p.name, id: p.id, staging: p.staging, first: s.idx, events: [] });
      const e = pmap.get(key); if (p.staging) e.staging = p.staging;
      if (p.state) e.events.push({ at: sceneT[s.idx].start, state: p.state, kind: 'word', sent: s.idx });
    }));
    for (const d of doorEvents) pmap.get(d.key)?.events.push(d);
    const propList = [...pmap.values()].map((e) => {
      const evs = e.events.sort((a, b) => a.at - b.at || (a.kind === 'word' ? -1 : 1)); let initial = 'default';
      if (evs.length && evs[0].kind === 'word' && evs[0].sent === e.first) initial = evs.shift().state;
      const changes = []; let cur = initial;
      for (const ev of evs) if (ev.state !== cur) { changes.push({ at: r2(ev.at), state: ev.state }); cur = ev.state; }
      return { name: e.name, id: e.id, available: !!e.id, staging: e.staging, state: initial, changes };
    });
    const atmos = [...new Set(g.sents.flatMap((s) => s.atmos))], fog = g.sents.map((s) => s.fog).filter((x) => x != null)[0] ?? null;
    const fxIds = [...new Set(g.sents.flatMap((s) => s.fx))], effectsList = fxIds.map((id) => ({ id, name: fxById.get(id).name, available: true }));
    const effectsMissing = atmos.filter((a) => ['rain', 'thunder', 'fire', 'smoke'].includes(a) && !fxById.has(ATMOS_FX[a])).map((name) => ({ name, available: false }));
    let tension = 0.2;
    for (const s of g.sents) tension = Math.max(tension, 0.2 + (s.sfx.length ? 0.15 : 0) + (s.flags.includes('supernatural_intro') ? 0.3 : 0) + (s.flags.includes('flight_start') || s.actions.some((a) => ['run', 'sprint'].includes(a.motion)) ? 0.3 : 0) + (s.emotions.includes('fear') ? 0.2 : 0) + (atmos.includes('dark') || fog ? 0.1 : 0));
    const loc = first.location ? locById.get(first.location) : null;
    return { scene_id: sid, index: gi + 1, boundary_reasons: g.reasons, narration: g.sents.map((s) => s.text), sentences: g.sents.map((s) => s.idx), start, end, duration: r2(end - start),
      location: { id: first.location, name: loc?.name ?? null, source: first.locSrc, matched: g.sents.map((s) => s.locMatched).find(Boolean) ?? null, alternatives: g.sents.flatMap((s) => s.alternatives).filter((a, i, arr) => arr.findIndex((b) => b.id === a.id) === i) },
      time_of_day: first.time ?? 'malam', time_source: first.time ? 'mentioned' : 'assumed',
      characters: chars.map((k) => { const c = cast.get(k); return { key: k, name: c.display, asset_id: c.asset.id, asset_name: c.asset.name, first_appearance: c.scenes[0] === sid }; }),
      offscreen_context: before.filter((k) => !chars.includes(k)),
      props: propList, actions, expressions: [...new Set(actions.filter((a) => a.emotion).map((a) => `${a.character}|${a.emotion}`))].map((x) => { const [character, emotion] = x.split('|'); return { character, emotion }; }),
      environment: { fog_density: fog, dark: atmos.includes('dark'), atmosphere: atmos }, effects: effectsList, effects_missing: effectsMissing,
      camera: { shots }, sound_effects: sfxList,
      subtitles: g.sents.map((s) => ({ start: times[s.idx].start, end: times[s.idx].end, text: s.text })),
      transition_in: gi === 0 ? 'cut' : g.reasons.some((r) => ['location_change', 'time_change'].includes(r)) ? 'fade_through_black' : g.reasons.includes('flight_start') || g.reasons.includes('supernatural_intro') ? 'cut' : 'crossfade',
      tension: r2(Math.min(1, tension)) };
  });
  const peak = scenes.reduce((m, s) => (s.tension > m.tension ? s : m), scenes[0]);
  const locs = [...new Set(scenes.map((s) => s.location.id).filter(Boolean))].map((id) => ({ id, name: locById.get(id).name, scenes: scenes.filter((s) => s.location.id === id).map((s) => s.scene_id) }));
  if (scenes.some((s) => !s.location.id)) warn(null, 'location_unresolved', 'Ada scene tanpa lokasi yang disebut di naskah; pilih lokasi di storyboard');
  return {
    schema_version: 1, generator: 'rh-story-narrative-engine/0.1 (berbasis aturan)',
    source: { sentences: sents.length, words: sents.reduce((n, s) => n + words(s).filter(isWord).length, 0), timing: timings ? 'audio' : 'estimasi' },
    characters: [...cast.values()].map((c) => ({ key: c.key, name: c.display, kind: c.kind, asset_id: c.asset.id, asset_name: c.asset.name, category: c.asset.category, confidence: c.confidence, generic: !!c.asset.generic, note: c.note, first_sentence: c.first, scenes: c.scenes })),
    locations: locs, scenes, duration: scenes.length ? scenes[scenes.length - 1].end : 0,
    arc: { opening_scene: scenes[0].scene_id, climax_scene: peak.scene_id, peak_tension: peak.tension, ending_scene: scenes[scenes.length - 1].scene_id },
    warnings,
  };
}
