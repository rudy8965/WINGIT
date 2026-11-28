// Animation State Machine: transisi antar-status gerakan.
import { STATES, MOTIONS } from './motion.mjs';

export function validateStateMachine(sm) {
  const e = [];
  if (!sm || !Array.isArray(sm.states) || !Array.isArray(sm.transitions)) return ['states dan transitions harus array'];
  const ids = sm.states.map((s) => s.id);
  for (const s of STATES) if (!ids.includes(s)) e.push(`status wajib "${s}" tidak ada`);
  for (const id of ids) if (!STATES.includes(id)) e.push(`status tidak dikenal "${id}"`);
  if (new Set(ids).size !== ids.length) e.push('status duplikat');
  if (!ids.includes(sm.initial)) e.push('initial tidak dikenal');
  for (const s of sm.states) {
    if (s.implemented) {
      if (!MOTIONS[s.motion]) e.push(`status ${s.id}: motion "${s.motion}" tidak ada di engine`);
      else if (MOTIONS[s.motion].state !== s.id) e.push(`status ${s.id}: motion "${s.motion}" milik status ${MOTIONS[s.motion].state}`);
    } else if (s.motion) e.push(`status ${s.id}: belum diimplementasi tapi punya motion`);
  }
  for (const t of sm.transitions) {
    if (!ids.includes(t.from) || !ids.includes(t.to)) e.push(`transisi tidak valid ${t.from}->${t.to}`);
    if (typeof t.blend !== 'number' || t.blend < 0 || t.blend > 2) e.push(`blend transisi ${t.from}->${t.to} tidak valid`);
  }
  if (e.length) return e;
  const reach = (start, edges) => {
    const seen = new Set([start]), q = [start];
    while (q.length) { const c = q.shift(); for (const n of edges(c)) if (!seen.has(n)) { seen.add(n); q.push(n); } }
    return seen;
  };
  const fwd = reach(sm.initial, (c) => sm.transitions.filter((t) => t.from === c).map((t) => t.to));
  for (const id of ids) if (!fwd.has(id)) e.push(`status ${id} tidak terjangkau dari ${sm.initial}`);
  for (const id of ids) {
    const back = reach(id, (c) => sm.transitions.filter((t) => t.from === c).map((t) => t.to));
    if (!back.has(sm.initial)) e.push(`status ${id} buntu: tidak bisa kembali ke ${sm.initial}`);
  }
  return e;
}

/** Jalur terpendek (BFS) dari `from` ke `to`; array status setelah `from`, atau null. */
export function plan(sm, from, to) {
  if (from === to) return [];
  const prev = { [from]: null }, q = [from];
  while (q.length) {
    const c = q.shift();
    for (const t of sm.transitions) {
      if (t.from !== c || t.to in prev) continue;
      prev[t.to] = c;
      if (t.to === to) { const path = [to]; let p = c; while (p !== from) { path.unshift(p); p = prev[p]; } return path; }
      q.push(t.to);
    }
  }
  return null;
}

export class StateMachine {
  constructor(sm, initial = sm.initial) { this.sm = sm; this.state = initial; this.queue = []; }
  /** Minta pindah ke status `to`; transisi dijalankan lewat status perantara bila perlu. */
  request(to) {
    const path = plan(this.sm, this.state, to);
    if (path === null) return { ok: false, path: [] };
    this.queue = path;
    return { ok: true, path };
  }
  step() { if (this.queue.length) this.state = this.queue.shift(); return this.state; }
}
