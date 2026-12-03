// Validator proyek RH STORY. Tanpa dependensi eksternal.
// Dipakai oleh CLI (npm run validate), CI, dan tests/.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateRig } from '../engine/character-animation/rig.mjs';
import { MOTIONS } from '../engine/character-animation/motion.mjs';
import { validateStateMachine } from '../engine/character-animation/state-machine.mjs';
import { validateLocationMeta } from '../engine/environment-animation/compose.mjs';
import { validateEffect } from '../engine/effects/effects.mjs';
import { validateProp } from '../engine/props/props.mjs';
import { validateCameraPresets } from '../engine/narrative/camera-presets.mjs';

export const LAYERS = ['sky', 'background', 'distant', 'main', 'foreground', 'fog', 'lighting', 'shadow'];

export const KINDS = {
  characters: {
    file: 'data/characters.json', prefix: 'CHR',
    required: ['id', 'name', 'category', 'files', 'rig'],
    categories: ['human', 'supernatural', 'supporting', 'group'],
  },
  environments: {
    file: 'data/environments.json', prefix: 'LOC',
    required: ['id', 'name', 'category', 'layers', 'meta'],
    categories: ['villages', 'traditional-houses', 'forests', 'cemeteries', 'abandoned-buildings',
      'public-facilities', 'plantations', 'waterways', 'spiritual-places', 'caves-mountains',
      'coastal', 'interiors', 'roads-transport', 'fantasy-horror'],
  },
  props: { file: 'data/props.json', prefix: 'PRP', required: ['id', 'name', 'category', 'files'], categories: null },
  motions: { file: 'data/motions.json', prefix: 'MOT', required: ['id', 'name', 'category', 'key'], categories: ['basic', 'supernatural'] },
  effects: { file: 'data/effects.json', prefix: 'FX', required: ['id', 'name', 'category'], categories: null },
};

export const REGISTRY_FILE = 'data/asset-registry.json';

/** Periksa SVG: elemen root, xmlns, viewBox, dan tag seimbang. Mengembalikan daftar masalah. */
export function checkSvg(text) {
  const problems = [];
  const clean = text
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<!\[CDATA\[[\s\S]*?\]\]>/g, '')
    .replace(/<\?[\s\S]*?\?>/g, '')
    .replace(/<!DOCTYPE[^>]*>/gi, '');
  const rootMatch = clean.match(/<\s*([A-Za-z][\w:-]*)/);
  if (!rootMatch || rootMatch[1] !== 'svg') return ['elemen root bukan <svg>'];
  const rootTag = clean.match(/<svg\b[^>]*>/)?.[0] ?? '';
  if (!/xmlns\s*=/.test(rootTag)) problems.push('atribut xmlns tidak ada');
  if (!/viewBox\s*=/.test(rootTag)) problems.push('atribut viewBox tidak ada');
  const stack = [];
  const tagRe = /<\s*(\/)?\s*([A-Za-z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*?)(\/)?>/g;
  let m;
  while ((m = tagRe.exec(clean)) !== null) {
    const [, closing, name, , selfClose] = m;
    if (selfClose) continue;
    if (!closing) stack.push(name);
    else {
      const top = stack.pop();
      if (top !== name) { problems.push(`tag tidak seimbang: </${name}> menutup <${top ?? 'kosong'}>`); break; }
    }
  }
  if (stack.length && !problems.length) problems.push(`tag belum ditutup: <${stack[stack.length - 1]}>`);
  return problems;
}

function readJson(root, rel, errors) {
  const abs = path.join(root, rel);
  if (!fs.existsSync(abs)) { errors.push(`${rel}: file tidak ditemukan`); return null; }
  try { return JSON.parse(fs.readFileSync(abs, 'utf8')); }
  catch (e) { errors.push(`${rel}: JSON tidak valid (${e.message})`); return null; }
}

function checkAssetFile(root, owner, rel, errors) {
  if (typeof rel !== 'string' || !rel) { errors.push(`${owner}: path aset harus string tidak kosong`); return; }
  if (path.isAbsolute(rel) || rel.split(/[\\/]/).includes('..')) { errors.push(`${owner}: path aset tidak aman "${rel}"`); return; }
  const abs = path.join(root, rel);
  if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) { errors.push(`${owner}: file aset tidak ada "${rel}"`); return; }
  const ext = path.extname(rel).toLowerCase();
  if (ext === '.svg') {
    for (const p of checkSvg(fs.readFileSync(abs, 'utf8'))) errors.push(`${owner}: SVG "${rel}" rusak: ${p}`);
  } else if (ext === '.json') {
    try { JSON.parse(fs.readFileSync(abs, 'utf8')); } catch (e) { errors.push(`${owner}: JSON aset "${rel}" tidak valid`); }
  } else if (ext === '.png') {
    const sig = fs.readFileSync(abs).subarray(0, 8).toString('hex');
    if (sig !== '89504e470d0a1a0a') errors.push(`${owner}: PNG "${rel}" tidak valid`);
  }
}

/** Kumpulkan semua item dari data/*.json (tanpa validasi). */
export function collectItems(root) {
  const out = [];
  for (const [kind, spec] of Object.entries(KINDS)) {
    const abs = path.join(root, spec.file);
    if (!fs.existsSync(abs)) continue;
    try {
      const data = JSON.parse(fs.readFileSync(abs, 'utf8'));
      for (const it of Array.isArray(data.items) ? data.items : []) out.push({ kind, id: it?.id, name: it?.name });
    } catch { /* dilaporkan oleh validateProject */ }
  }
  return out;
}

/** Bangun isi asset-registry.json dari data/*.json. */
export function buildRegistry(root) {
  const assets = collectItems(root)
    .filter((a) => typeof a.id === 'string')
    .map((a) => ({ id: a.id, type: a.kind, name: a.name }))
    .sort((a, b) => a.id.localeCompare(b.id));
  return { schema_version: 1, assets };
}

export function validateProject(root) {
  const errors = [];
  const seen = new Map();
  const stats = {};

  for (const [kind, spec] of Object.entries(KINDS)) {
    const data = readJson(root, spec.file, errors);
    if (!data) continue;
    if (data.schema_version !== 1) errors.push(`${spec.file}: schema_version harus 1`);
    if (!Array.isArray(data.items)) { errors.push(`${spec.file}: "items" harus array`); continue; }
    stats[kind] = data.items.length;
    const idRe = new RegExp(`^${spec.prefix}-\\d{4}$`);
    data.items.forEach((it, i) => {
      const owner = `${spec.file}[${i}]${it?.id ? ` (${it.id})` : ''}`;
      if (!it || typeof it !== 'object') { errors.push(`${owner}: item harus objek`); return; }
      for (const f of spec.required) if (it[f] === undefined || it[f] === null || it[f] === '') errors.push(`${owner}: field wajib "${f}" kosong`);
      if (it.id !== undefined) {
        if (!idRe.test(String(it.id))) errors.push(`${owner}: id harus berformat ${spec.prefix}-0000`);
        if (seen.has(it.id)) errors.push(`${owner}: id duplikat, sudah dipakai di ${seen.get(it.id)}`);
        else seen.set(it.id, spec.file);
      }
      if (spec.categories && it.category && !spec.categories.includes(it.category)) errors.push(`${owner}: kategori "${it.category}" tidak dikenal`);
      if (it.files !== undefined) {
        if (!Array.isArray(it.files) || !it.files.length) errors.push(`${owner}: "files" harus array tidak kosong`);
        else it.files.forEach((f) => checkAssetFile(root, owner, f, errors));
      }
      if (kind === 'characters' && it.rig) {
        checkAssetFile(root, owner, it.rig, errors);
        const rp = path.join(root, String(it.rig));
        if (fs.existsSync(rp)) {
          try {
            const rig = JSON.parse(fs.readFileSync(rp, 'utf8'));
            for (const e of validateRig(rig)) errors.push(`${owner}: rig "${it.rig}" rusak: ${e}`);
            if (rig.id !== it.id) errors.push(`${owner}: id rig "${rig.id}" tidak sama dengan id karakter`);
          } catch { /* sudah dilaporkan oleh checkAssetFile */ }
        }
      }
      if (kind === 'environments' && it.meta) {
        checkAssetFile(root, owner, it.meta, errors);
        const mp = path.join(root, String(it.meta));
        if (fs.existsSync(mp)) {
          try {
            const meta = JSON.parse(fs.readFileSync(mp, 'utf8'));
            for (const e of validateLocationMeta(meta, it.layers)) errors.push(`${owner}: meta "${it.meta}" bermasalah: ${e}`);
            if (meta.id !== it.id) errors.push(`${owner}: id meta "${meta.id}" tidak sama dengan id lokasi`);
          } catch { /* sudah dilaporkan oleh checkAssetFile */ }
        }
      }
      if (kind === 'effects') for (const e of validateEffect(it.id)) errors.push(`${owner}: ${e}`);
      if (kind === 'props' && it.prop) {
        checkAssetFile(root, owner, it.prop, errors);
        const pp = path.join(root, String(it.prop));
        if (fs.existsSync(pp)) {
          try {
            const def = JSON.parse(fs.readFileSync(pp, 'utf8'));
            for (const e of validateProp(def)) errors.push(`${owner}: prop "${it.prop}" rusak: ${e}`);
            if (def.id !== it.id) errors.push(`${owner}: id prop "${def.id}" tidak sama dengan id di data/props.json`);
            if (!Array.isArray(it.keywords) || !it.keywords.length) errors.push(`${owner}: keywords wajib ada`);
          } catch { /* sudah dilaporkan oleh checkAssetFile */ }
        }
      }
      if (kind === 'motions' && it.key) {
        const m = MOTIONS[it.key];
        if (!m) errors.push(`${owner}: motion key "${it.key}" tidak ada di engine`);
        else if (m.category !== it.category) errors.push(`${owner}: kategori motion tidak cocok dengan engine`);
      }
      if (kind === 'environments' && it.layers && typeof it.layers === 'object') {
        for (const layer of LAYERS) {
          if (!it.layers[layer]) errors.push(`${owner}: layer "${layer}" tidak ada`);
          else checkAssetFile(root, owner, it.layers[layer], errors);
        }
      }
    });
  }

  const reg = readJson(root, REGISTRY_FILE, errors);
  if (reg) {
    const regIds = new Set((reg.assets ?? []).map((a) => a.id));
    for (const id of seen.keys()) if (!regIds.has(id)) errors.push(`${REGISTRY_FILE}: ${id} belum terdaftar (jalankan npm run registry)`);
    for (const id of regIds) if (!seen.has(id)) errors.push(`${REGISTRY_FILE}: ${id} tidak ada di data/*.json`);
  }
  const smRel = 'animation/state-machines/states.json';
  const sm = readJson(root, smRel, errors);
  if (sm) for (const e of validateStateMachine(sm)) errors.push(`${smRel}: ${e}`);
  const cpRel = 'animation/camera-presets/presets.json';
  const cp = readJson(root, cpRel, errors);
  if (cp) for (const e of validateCameraPresets(cp)) errors.push(`${cpRel}: ${e}`);
  return { errors, stats };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const { errors, stats } = validateProject(root);
  console.log('Jumlah aset:', JSON.stringify(stats));
  if (errors.length) { console.error(`\n${errors.length} masalah:`); errors.forEach((e) => console.error(' - ' + e)); process.exit(1); }
  console.log('Validasi lulus.');
}
