import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { KDefs, W, H } from './art';
import * as T from './tokoh2';
import { KOMPOSISI } from './komposisi';
import { Vinyet, Kilat, Glitch, camJumpscare, Kamera, TransisiBayangan, TransisiIris, TransisiKabut, Grain } from './efek';
import * as X from './semua';

export const TokohSheet: React.FC<{ t?: number }> = ({ t = 1 }) => (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><KDefs /><rect width={W} height={H} fill="#c98a3c" />
  <T.Pocong x={110} y={420} s={0.4} t={t} lompat /><T.Kuntilanak x={300} y={420} s={0.4} t={t} /><T.Tuyul x={470} y={420} s={0.5} t={t} /><T.Genderuwo x={680} y={420} s={0.42} t={t} /><T.WeweGombel x={880} y={420} s={0.42} t={t} /><T.Leak x={1020} y={420} s={0.28} t={t} />
  <T.Dukun x={110} y={840} s={0.4} t={t} dupa /><T.Kyai x={290} y={840} s={0.4} t={t} /><T.IbuHamil x={460} y={840} s={0.4} t={t} /><T.Anak x={610} y={840} s={0.5} t={t} /><T.Anak x={720} y={840} s={0.5} t={t} laki={false} /><T.Pedagang x={900} y={840} s={0.34} t={t} />
  <T.Petani x={130} y={1260} s={0.4} t={t} /><T.Nelayan x={360} y={1260} s={0.4} t={t} /><T.Polisi x={540} y={1260} s={0.4} t={t} /><T.Tentara x={720} y={1260} s={0.4} t={t} /><T.Petugas x={920} y={1260} s={0.4} t={t} />
  <T.PoseJongkok x={110} y={1680} s={0.4} /><T.PoseLari x={260} y={1680} s={0.45} t={t} /><T.PoseMerangkak x={470} y={1680} s={0.4} t={t} /><T.PoseMenunjuk x={640} y={1680} s={0.4} t={t} /><T.PoseBerdoa x={800} y={1680} s={0.4} /><T.PoseDuduk x={900} y={1680} s={0.4} /><T.PoseTidur x={1000} y={1680} s={0.3} />
</svg>);

const K10 = ['rumahmalam', 'kamarhoror', 'lorongrs', 'halamankeramat', 'sawahmalam', 'pasarmalam', 'sungaikabut', 'dapurtua', 'makamtua', 'terbengkalai'];
export const KomposisiSheet: React.FC<{ t?: number }> = ({ t = 1.2 }) => (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><KDefs /><rect width={W} height={H} fill="#222" />
  {K10.map((k, i) => { const C = KOMPOSISI[k], col = i % 2, row = Math.floor(i / 2), sc = 0.46; return (<g key={k} transform={`translate(${20 + col * 530} ${20 + row * 380}) scale(${sc})`}><clipPath id={`kp${i}`}><rect width={W} height={1290} /></clipPath><g clipPath={`url(#kp${i})`}><C t={t} night lit /></g></g>); })}
</svg>);

export const EfekSheet: React.FC<{ t?: number }> = ({ t = 1.3 }) => { const Base = (<g><X.RumahJogloAsli x={540} y={900} s={0.9} col="#120a06" lit /><rect y={900} width={W} height={400} fill="#120a06" /></g>);
  const Cell: React.FC<{ i: number; children: React.ReactNode }> = ({ i, children }) => (<g transform={`translate(${20 + (i % 3) * 350} ${20 + Math.floor(i / 3) * 620}) scale(0.32)`}><clipPath id={`ef${i}`}><rect width={W} height={H} /></clipPath><g clipPath={`url(#ef${i})`}><rect width={W} height={H} fill="#c98a3c" />{children}</g></g>);
  return (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><KDefs /><rect width={W} height={H} fill="#222" />
    <Cell i={0}>{Base}</Cell><Cell i={1}><Kamera cam={camJumpscare(0.2, 0, 1.8)}>{Base}</Kamera></Cell><Cell i={2}>{Base}<Vinyet kuat={0.85} id="v1" /></Cell>
    <Cell i={3}>{Base}<Kilat t={0.05} t0={0} /></Cell><Cell i={4}><Glitch t={0.2} t0={0}>{Base}</Glitch></Cell><Cell i={5}>{Base}<TransisiBayangan p={0.4} /></Cell>
    <Cell i={6}>{Base}<TransisiIris p={0.3} /></Cell><Cell i={7}>{Base}<TransisiKabut p={0.5} /></Cell><Cell i={8}>{Base}<Grain t={t} op={0.5} /></Cell>
  </svg>); };
export const SatuKomp: React.FC<{ k?: string; t?: number }> = ({ k = 'rumahmalam', t = 1 }) => { const C = KOMPOSISI[k]; return (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><KDefs /><rect width={W} height={H} fill="#000" /><C t={t} night lit /></svg>); };
import * as V from './tokoh3';
export const ManusiaSheet: React.FC<{ t?: number }> = ({ t = 1 }) => { const A: [string, any][] = [['Remaja', V.Remaja], ['RemajaPutri', V.RemajaPutri], ['Dewasa', V.Dewasa], ['Bapak', V.Bapak], ['Kakek', V.Kakek], ['Nenek', V.Nenek], ['Ibu', V.Ibu], ['KurusTinggi', V.OrangKurusTinggi], ['Gemuk', V.OrangGemuk], ['AnakLaki', V.AnakLaki], ['AnakPr', V.AnakPerempuan], ['Pemuda', V.Pemuda]];
  const E: [string, any][] = [['Kaget', V.Kaget], ['Mundur', V.Mundur], ['Mengintip', V.Mengintip], ['TutupMulut', V.TutupMulut], ['PeluK', V.PeluKDiri], ['Membungkuk', V.Membungkuk], ['Menunjuk', V.Menunjuk], ['MenolehPelan', V.MenolehPelan], ['Berbisik', V.Berbisik], ['Mengendap', V.Mengendap], ['LariPanik', V.LariPanik], ['Meringkuk', V.Meringkuk]];
  return (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><KDefs /><rect width={W} height={H} fill="#c98a3c" />
    {A.map(([n, C], i) => <g key={n}><C x={90 + (i % 6) * 180} y={520 + Math.floor(i / 6) * 520} s={0.4} t={t} /><text x={90 + (i % 6) * 180} y={555 + Math.floor(i / 6) * 520} fontSize={20} textAnchor="middle" fill="#120a06">{n}</text></g>)}
    {E.map(([n, C], i) => <g key={n}><C x={90 + (i % 6) * 180} y={1560 + Math.floor(i / 6) * 330} s={0.28} t={t} /><text x={90 + (i % 6) * 180} y={1590 + Math.floor(i / 6) * 330} fontSize={18} textAnchor="middle" fill="#120a06">{n}</text></g>)}
  </svg>); };
export const GerakUji: React.FC<{ t?: number }> = ({ t = 0 }) => { const f = useCurrentFrame(), { fps } = useVideoConfig(), tt = f / fps;
  return (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><KDefs /><rect width={W} height={H} fill="#c98a3c" /><rect y={1200} width={W} height={720} fill="#2a1a0e" />
    <V.Dewasa x={200} y={1180} s={0.6} t={tt} walk={0.9} /><V.Kakek x={460} y={1180} s={0.6} t={tt} walk={0.5} /><V.Ibu x={700} y={1180} s={0.6} t={tt} /><V.Remaja x={900} y={1180} s={0.6} t={tt} />
    <V.Peralihan x={540} y={1800} s={0.55} t={tt} t0={1} dur={0.7} dari={V.POSE.diam} ke={V.POSE.kaget} aksi="takut" />
    <V.Peralihan x={220} y={1800} s={0.55} t={tt} t0={2} dur={0.9} dari={V.POSE.mengintip} ke={V.POSE.diam} />
    <V.Mengendap x={860} y={1800} s={0.55} t={tt} /></svg>); };
import * as HN from './hantu';
export const HantuSheet: React.FC<{ t?: number }> = ({ t = 1 }) => { const Cell: React.FC<{ i: number; children: React.ReactNode }> = ({ i, children }) => (<g transform={`translate(${(i % 3) * 360} ${Math.floor(i / 3) * 640})`}><clipPath id={`hc${i}`}><rect width={360} height={640} /></clipPath><g clipPath={`url(#hc${i})`}><rect width={360} height={640} fill="#0b111f" /><circle cx={260} cy={110} r={46} fill="#cfd8f0" opacity={0.12} /><rect y={560} width={360} height={80} fill="#05070c" />{children}</g></g>);
  return (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><KDefs /><rect width={W} height={H} fill="#000" />
    <Cell i={0}><HN.Pocong2 x={180} y={580} s={0.55} t={t} /></Cell><Cell i={1}><HN.Kuntilanak2 x={180} y={580} s={0.55} t={t} /></Cell><Cell i={2}><HN.Genderuwo2 x={180} y={580} s={0.5} t={t} /></Cell>
    <Cell i={3}><HN.SundelBolong x={180} y={580} s={0.55} t={t} /></Cell><Cell i={4}><HN.Kuyang x={180} y={640} s={0.5} t={t} /></Cell><Cell i={5}><HN.Banaspati x={180} y={640} s={0.5} t={t} /></Cell>
  </svg>); };

export const TidurSheet: React.FC<{ t?: number }> = ({ t = 1.2 }) => (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><KDefs /><rect width={W} height={H} fill="#10152a" />
  {(['telentang', 'miring', 'gelisah', 'bangun'] as const).map((p, i) => <g key={p}><rect x={80} y={400 + i * 420 + 20} width={920} height={26} fill="#1a2438" /><V.TidurYoga x={540} y={420 + i * 420} s={0.62} t={t} pose={p} /><text x={60} y={250 + i * 420} fontSize={30} fill="#cfd8f0">{p}</text></g>)}</svg>);
