import React from 'react';
import { KDefs, W, H } from './art';
import * as A from './aset8';
const B: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><KDefs /><rect width={W} height={H} fill="#c98a3c" />{children}</svg>;
const L: React.FC<{ x: number; y: number; n: string }> = ({ x, y, n }) => <text x={x} y={y} fontSize={22} fill="#1a0e06">{n}</text>;
export const AsetSheet13: React.FC<{ t?: number }> = ({ t = 1 }) => (<B>
  <A.PakisHutan x={160} y={330} s={0.9} t={t} lit /><L x={60} y={40} n="PakisHutan" /><A.BatangTumbang x={620} y={330} s={0.7} lit /><L x={400} y={60} n="BatangTumbang" /><A.TunggulPohon x={940} y={330} s={0.9} lit /><L x={840} y={60} n="TunggulPohon" />
  <A.LianaMenjuntai x={250} y={400} s={0.8} t={t} h={520} lit /><L x={60} y={430} n="LianaMenjuntai (menggantung dari atas)" /><A.JamurHutan x={640} y={880} s={1.3} t={t} glow /><A.JamurHutan x={880} y={880} s={1.3} /><L x={560} y={630} n="JamurHutan (glow / biasa)" />
  <A.AkarBanir x={200} y={1260} s={0.9} lit /><L x={60} y={800} n="AkarBanir" /><A.BatuLumut x={620} y={1230} s={0.9} lit /><L x={460} y={1110} n="BatuLumut" /><A.TumpukanRanting x={940} y={1230} s={1} lit /><L x={840} y={1110} n="TumpukanRanting" />
  <A.SetapakHutan x={200} y={1860} s={0.8} belok={60} /><L x={60} y={1340} n="SetapakHutan" /><A.GenanganHutan x={620} y={1620} s={1} t={t} lit /><L x={460} y={1500} n="GenanganHutan" /><A.SarangLabaHutan x={900} y={1560} s={0.9} t={t} /><L x={780} y={1380} n="SarangLabaHutan" />
</B>);

export const AsetSheet14: React.FC<{ t?: number }> = ({ t = 1 }) => (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><KDefs />
  <defs><linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#05080f" /><stop offset="0.6" stopColor="#101c30" /><stop offset="1" stopColor="#1c2c44" /></linearGradient></defs>
  <rect width={W} height={H} fill="url(#hsky)" /><circle cx={760} cy={420} r={90} fill="#dfe8ff" opacity={0.9} /><circle cx={760} cy={420} r={260} fill="#8fa6d8" opacity={0.12} />
  <A.DeretanBatang x={540} y={1250} s={0.9} w={1500} n={10} h={1500} col="#080a10" lit />
  <A.KabutHutan x={540} y={1180} t={t} w={1100} h={200} op={0.4} />
  <A.DeretanBatang x={540} y={1330} s={1.15} w={1100} n={6} h={1700} col="#05060a" lit />
  <A.SarangLabaHutan x={300} y={820} s={0.8} t={t} />
  <A.KabutHutan x={540} y={1330} t={t + 2} w={1100} h={160} op={0.5} />
  <A.SetapakHutan x={540} y={1930} s={1.4} h={560} w={720} belok={90} col="#0f1624" />
  <A.GenanganHutan x={780} y={1560} s={0.9} t={t} lit />
  <A.AkarBanir x={170} y={1500} s={0.9} lit />
  <A.BatangTumbang x={840} y={1700} s={0.9} lit /><A.TunggulPohon x={180} y={1780} s={0.8} lit />
  <A.JamurHutan x={470} y={1810} s={1.3} t={t} glow /><A.PakisHutan x={980} y={1840} s={1.2} t={t} lit /><A.PakisHutan x={60} y={1900} s={1.4} t={t} />
  <A.BatuLumut x={690} y={1880} s={0.8} lit />
  <A.LianaMenjuntai x={540} y={-20} s={1.4} t={t} h={720} w={900} /><A.TumpukanRanting x={380} y={1900} s={0.9} />
  <A.KabutHutan x={540} y={1900} t={t + 4} w={1400} h={220} op={0.45} />
  <rect width={W} height={H} fill="#000" opacity={0.18} />
</svg>);
