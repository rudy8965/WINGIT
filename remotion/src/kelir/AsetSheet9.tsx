import React from 'react';
import { KDefs, W, H } from './art';
import * as A from './aset6';
const B: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><KDefs /><rect width={W} height={H} fill="#c98a3c" />{children}</svg>;
export const AsetSheet9: React.FC<{ t?: number }> = ({ t = 1 }) => (<B>
  <A.Candi x={140} y={260} s={0.4} /><A.Stupa x={320} y={260} s={0.6} /><A.PuraBentar x={480} y={260} s={0.4} /><A.Klenteng x={660} y={260} s={0.4} lit /><A.GerejaTua x={860} y={260} s={0.3} lit /><A.StasiunKereta x={1010} y={260} s={0.2} lit />
  <A.PosPolisi x={110} y={560} s={0.6} lit /><A.RumahSakitTua x={340} y={560} s={0.34} lit /><A.Penjara x={620} y={560} s={0.4} /><A.Benteng x={900} y={560} s={0.36} />
  <A.Ruko x={190} y={860} s={0.42} lit /><A.BioskopTua x={500} y={860} s={0.36} lit t={t} /><A.SPBU x={780} y={860} s={0.4} lit /><A.Bengkel x={1000} y={860} s={0.4} lit />
  <A.Mercusuar x={100} y={1230} s={0.38} t={t} /><A.Dermaga x={180} y={1100} s={0.4} /><A.KapalLaut x={500} y={1160} s={0.3} lit /><A.JembatanGantung x={620} y={1230} s={0.5} t={t} /><A.Bendungan x={980} y={1200} s={0.3} />
  <A.KincirAir x={150} y={1550} s={0.4} t={t} /><A.RumahPohon x={350} y={1550} s={0.45} lit /><A.Tenda x={540} y={1550} s={0.6} lit t={t} /><A.Pendopo x={760} y={1550} s={0.32} lit /><A.PanggungWayang x={980} y={1550} s={0.3} t={t} />
  <A.KandangSapi x={110} y={1880} s={0.5} /><A.GedungWalet x={260} y={1880} s={0.32} /><A.MenaraAntena x={380} y={1880} s={0.3} t={t} /><A.Cungkup x={500} y={1880} s={0.5} /><A.PohonKeramat x={700} y={1880} s={0.34} t={t} /><A.Goa x={860} y={1880} s={0.3} /><A.Menhir x={950} y={1880} s={0.5} /><A.Arca x={1030} y={1880} s={0.4} />
</B>);
export const AsetSheet10: React.FC<{ t?: number }> = ({ t = 1 }) => (<B>
  <A.SumurTua x={90} y={200} s={0.6} /><A.Pasar x={400} y={230} s={0.5} lit />
  <A.Trembesi x={190} y={620} s={0.38} /><A.PohonAsam x={430} y={620} s={0.55} /><A.PohonNangka x={640} y={620} s={0.6} /><A.Jagung x={720} y={620} s={0.5} t={t} /><A.Tebu x={900} y={620} s={0.6} t={t} />
  <A.PohonTeh x={20} y={760} s={0.5} /><A.PohonKopi x={380} y={760} s={0.9} /><A.SemakBerduri x={500} y={760} s={0.7} /><A.Ilalang x={720} y={760} s={0.7} t={t} /><A.Enceng x={30} y={850} s={0.8} t={t} /><A.Teratai x={420} y={850} s={0.8} /><A.Anggrek x={560} y={850} s={0.7} /><A.Kaktus x={680} y={850} s={0.6} /><A.Pot x={780} y={850} s={0.8} />
  <A.BaleBale x={140} y={1100} s={0.5} /><A.Dingklik x={300} y={1100} s={0.8} /><A.DipanKelambu x={520} y={1100} s={0.4} t={t} /><A.AlmariKaca x={680} y={1100} s={0.5} /><A.Ayunan x={860} y={1100} s={0.4} t={t} /><A.Pawon x={1000} y={1100} s={0.4} t={t} />
  <A.Bantal x={70} y={1330} s={0.8} /><A.Koper x={200} y={1330} s={0.8} /><A.Caping x={320} y={1330} s={0.8} /><A.Sandal x={420} y={1330} s={0.8} /><A.Helm x={520} y={1330} s={0.8} /><A.Senter x={620} y={1330} s={0.8} menyala /><A.Jerigen x={720} y={1330} s={0.8} /><A.Koran x={830} y={1310} s={0.8} /><A.Surat x={940} y={1300} s={0.8} /><A.Kamera x={1030} y={1330} s={0.7} />
  <A.Kunci x={80} y={1450} s={0.8} /><A.Pisau x={220} y={1450} s={0.8} /><A.Tali x={380} y={1450} s={0.6} /><A.Paku x={640} y={1450} s={1} />
  <A.ApiUnggun x={140} y={1800} s={0.5} t={t} /><A.Obor x={330} y={1800} s={0.5} t={t} /><A.Pelita x={480} y={1800} s={0.8} t={t} /><A.Matahari x={700} y={1660} r={50} terbenam /><A.Pelangi y={1850} />
  <A.Hujan t={t} n={60} op={0.5} /><A.Percikan t={t} x={560} y={1800} /><A.Embun n={20} />
  <A.Siluet y={1900} n={12} h={120} col="#3a2412" />
</B>);
