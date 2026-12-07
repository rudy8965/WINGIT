import React from 'react';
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
