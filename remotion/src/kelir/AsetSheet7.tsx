import React from 'react';
import { KDefs, W, H } from './art';
import * as A from './aset5';
const B: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><KDefs /><rect width={W} height={H} fill="#c98a3c" />{children}</svg>;
export const AsetSheet7: React.FC<{ t?: number }> = ({ t = 1 }) => (<B>
  <A.RumahJogloAsli x={190} y={330} s={0.42} lit /><A.RumahLimasan x={540} y={330} s={0.42} lit /><A.RumahKampungJawa x={870} y={330} s={0.45} lit />
  <A.RumahSunda x={190} y={680} s={0.45} lit /><A.RumahBaduy x={520} y={680} s={0.5} lit /><A.TaneyanLanjhang x={850} y={680} s={0.4} lit />
  <A.RumahLimasSumsel x={190} y={1030} s={0.42} lit /><A.RumahRakit x={540} y={1030} s={0.5} lit t={t} /><A.KajangLako x={850} y={1030} s={0.5} lit />
  <A.RumahGadang x={230} y={1390} s={0.36} lit /><A.RumahBolon x={650} y={1390} s={0.42} lit /><A.KrongBade x={960} y={1390} s={0.38} lit />
  <A.RumahBetang x={230} y={1750} s={0.34} lit /><A.RumahLamin x={620} y={1750} s={0.34} lit /><A.Tongkonan x={930} y={1750} s={0.36} lit />
</B>);
export const AsetSheet8: React.FC<{ t?: number }> = ({ t = 1 }) => (<B>
  <A.RumahTambi x={170} y={420} s={0.8} lit /><A.RumahBale x={560} y={420} s={0.55} lit /><A.DalamLoka x={900} y={420} s={0.4} lit />
  <A.RumahMusalaki x={200} y={820} s={0.7} lit /><A.RumahHonai x={560} y={820} s={0.9} lit />
  <rect y={900} width={W} height={1020} fill="#0a1020" />
  <A.HororJogloTerbengkalai x={250} y={1180} s={0.5} /><A.HororKampungSederhana x={720} y={1180} s={0.6} />
  <A.HororLimasanTua x={250} y={1560} s={0.5} /><A.HororPanggungKayu x={640} y={1560} s={0.55} /><A.HororBambuTerpencil x={940} y={1560} s={0.5} />
</B>);
