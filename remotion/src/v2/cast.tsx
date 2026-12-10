import React from 'react';
import { Tokoh } from '../kelir/tokoh';
import { cl, mixc } from './base';
// Pemeran V2: dipakai lewat o.cast pada tiap shot. x bisa [awal, akhir] yang bergerak selama shot.
export type CastD = { who: 'jat' | 'nenek' | 'petugas' | 'tua' | 'perempuan' | 'warga'; x: number | [number, number]; y: number; s?: number; [k: string]: any };
export const PRE: Record<string, any> = {
  jat: { utama: true, shirt: '#1a1c26', rambut: 'pendek', umur: 38 },
  nenek: { w: true, umur: 72, tall: 0.9, lean: 8, rambut: 'uban', hold: 'none' },
  petugas: { hat: 'peci', shirt: '#1c2a40', umur: 34 },
  tua: { umur: 80, tall: 0.96, shirt: '#d8d6cc', rambut: 'uban', hat: 'none', lean: 4 },
  perempuan: { w: true, rambut: 'panjang', shirt: '#2a3a52', umur: 28, hat: 'none' },
  warga: { hat: 'kopiah', sarung: true, umur: 40 },
};
export const CastLayer: React.FC<{ cast?: CastD[]; t: number; p: number }> = ({ cast, t, p }) => (<g>{(cast ?? []).map((c, i) => {
  const { who, x, y, s: sIn = 0.7, vis, shadow, ...rest } = c as any, xx = Array.isArray(x) ? mixc(x[0], x[1], cl(p)) : x, s = Array.isArray(sIn) ? mixc(sIn[0], sIn[1], cl(p)) : sIn;
  const walk = rest.walk ? rest.walk * (0.5 + 0.5 * Math.min(1, p * 6)) : 0, pre = PRE[who] ?? {};
  const op = vis === undefined ? 1 : Array.isArray(vis) ? cl((p - vis[0]) / 0.12) * cl((vis[1] - p) / 0.12) : vis;
  if (op <= 0) return null;
  return (<g key={i} opacity={op}><g filter="url(#vrim)"><Tokoh x={xx} y={y} s={s} t={t} {...pre} {...rest} walk={walk} rim={false} /></g><Tokoh x={xx} y={y} s={s} t={t} {...pre} {...rest} walk={walk} rim={false} />
    {shadow && <ellipse cx={xx + 6 * s} cy={y - 900 * s * (pre.tall ?? 1)} rx={58 * s} ry={70 * s} fill="#03040a" opacity={0.94} />}</g>);
})}</g>);
