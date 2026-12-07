import React from 'react';
import { KDefs, W, H } from './art';
import * as A from './aset2';
export const AsetSheet2: React.FC<{ t?: number }> = ({ t = 1 }) => (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><KDefs /><rect width={W} height={H} fill="#c98a3c" />
  <A.Dipan x={160} y={260} s={0.45} /><A.Lemari x={360} y={280} s={0.4} /><A.JendelaKisi x={520} y={270} s={0.5} cahaya="#ffe1a0" /><A.PintuPanel x={680} y={280} s={0.5} /><A.LampuGantung x={800} y={0} s={0.8} t={t} /><A.LampuTeplok x={930} y={280} s={0.9} t={t} />
  <A.MejaMakan x={160} y={640} s={0.45} /><A.Tungku x={360} y={640} s={0.6} t={t} /><A.Kendi x={500} y={640} s={0.9} /><A.Tikar x={560} y={620} s={0.5} /><A.BingkaiFoto x={790} y={600} s={0.9} /><A.JamDinding x={940} y={420} s={0.6} t={t} />
  <A.Cermin x={80} y={1000} s={0.8} retak /><A.RadioTua x={220} y={1000} s={0.9} /><A.PetiKayu x={400} y={1000} s={0.7} /><A.TanggaBambu x={540} y={1000} s={0.6} /><A.Gembok x={640} y={1000} s={1.2} /><A.Rantai x={720} y={760} s={0.8} /><A.Sapu x={810} y={1000} s={0.8} /><A.Payung x={960} y={1000} s={0.6} />
  <A.PohonKelapa x={100} y={1500} s={0.5} t={t} /><A.Semak x={180} y={1500} s={0.6} /><A.Nisan x={400} y={1500} s={0.8} /><A.Nisan x={480} y={1500} s={0.7} jenis={1} /><A.Gapura x={680} y={1500} s={0.5} /><A.KandangAyam x={880} y={1500} s={0.8} /><A.Gerobak x={1000} y={1500} s={0.5} />
  <A.Sepeda x={130} y={1900} s={0.6} /><A.Warung x={400} y={1900} s={0.5} t={t} /><A.Saung x={620} y={1900} s={0.6} /><A.OrangOrangan x={760} y={1900} s={0.6} t={t} /><A.Padi x={820} y={1900} s={0.5} t={t} /><A.PohonRandu x={1020} y={1900} s={0.5} />
  <A.Dupa x={260} y={1700} t={t} s={0.8} /><A.Sesaji x={340} y={1780} s={0.8} /><A.Lentera x={560} y={1760} s={0.8} t={t} /><A.Gagak x={160} y={1620} s={0.6} /><A.Gagak x={260} y={1580} s={0.5} t={t} terbang /><A.Ayam x={700} y={1780} s={0.6} /><A.KucingDuduk x={900} y={1780} s={0.6} /><A.Kelelawar x={1000} y={1640} t={t} s={0.6} /><A.Kunang t={t} y0={1600} y1={1850} n={10} />
</svg>);
