import React from 'react';
import { KDefs, W, H } from './art';
import * as A from './aset3';
export const AsetSheet3: React.FC<{ t?: number }> = ({ t = 1 }) => (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><KDefs /><rect width={W} height={H} fill="#c98a3c" />
  <A.RumahJoglo x={170} y={300} s={0.42} lit /><A.RumahPanggung x={470} y={300} s={0.45} lit /><A.Gubuk x={720} y={300} s={0.7} lit /><A.RumahTembok x={950} y={300} s={0.5} lit />
  <A.RumahKolonial x={180} y={640} s={0.4} lit /><A.Langgar x={450} y={640} s={0.6} lit /><A.Masjid x={800} y={640} s={0.45} lit />
  <A.Sekolah x={190} y={900} s={0.4} lit /><A.Pabrik x={560} y={900} s={0.4} lit /><A.MenaraAir x={780} y={900} s={0.5} /><A.Kios x={900} y={900} s={0.6} lit /><A.Gudang x={1010} y={900} s={0.3} />
  <A.RumahBambu x={140} y={1160} s={0.55} lit /><A.PosRonda x={340} y={1160} s={0.6} lit /><A.MenaraKentongan x={470} y={1160} s={0.6} />
  <A.PohonJati x={640} y={1160} s={0.35} /><A.PohonMati x={800} y={1160} s={0.35} /><A.PohonMangga x={960} y={1160} s={0.45} />
  <A.Cemara x={90} y={1500} s={0.4} /><A.Pinus x={220} y={1500} s={0.38} /><A.BeringinTua x={470} y={1500} s={0.38} t={t} /><A.PohonPalem x={640} y={1500} s={0.6} t={t} /><A.BambuRumpun x={780} y={1500} s={0.45} t={t} /><A.PohonKamboja x={930} y={1500} s={0.7} /><A.RumputTinggi x={20} y={1500} s={0.4} t={t} />
  <A.MotorTua x={110} y={1900} s={0.5} /><A.MobilTua x={330} y={1900} s={0.42} lit /><A.Bus x={620} y={1900} s={0.33} lit /><A.Becak x={820} y={1900} s={0.5} /><A.Truk x={990} y={1900} s={0.3} />
</svg>);
export const AsetSheet4: React.FC<{ t?: number }> = ({ t = 1 }) => (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><KDefs /><rect width={W} height={H} fill="#c98a3c" />
  <A.Perahu x={200} y={260} s={0.5} t={t} /><A.RelKereta y={300} /><A.JalanRaya y={420} h={260} /><A.JalanSetapak y={700} h={240} />
  <A.JembatanBatu x={40} y={1180} s={0.5} /><A.PagarBesi x={340} y={1180} s={0.7} /><A.PagarTembok x={700} y={1180} s={0.55} />
  <A.TiangBendera x={90} y={1500} s={0.5} t={t} /><A.Patung x={220} y={1500} s={0.6} /><A.Tugu x={350} y={1500} s={0.5} /><A.BatuBesar x={500} y={1500} s={0.6} /><A.TumpukanKayu x={640} y={1500} s={0.8} /><A.TumpukanBata x={800} y={1500} s={0.8} /><A.Keranda x={980} y={1500} s={0.4} />
  <A.Beduk x={120} y={1850} s={0.7} /><A.Lonceng x={330} y={1650} s={0.8} t={t} /><A.KolamIkan x={440} y={1850} s={0.9} t={t} /><A.AkarGantung x={880} y={1650} s={0.8} t={t} /><A.BungaLayu x={1000} y={1850} s={0.9} />
</svg>);
