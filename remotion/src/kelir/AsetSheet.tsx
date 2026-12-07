import React from 'react';
import { KDefs, W, H } from './art';
import { Perancah, RakToples, TembokBata, LantaiPerspektif, MejaLilin, Keranjang, PagarBambu, Sumur, Gentong, JemuranBambu, Lumbung, KursiRotan, PohonPisang, TiangListrik } from './aset';
export const AsetSheet: React.FC = () => (<svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><KDefs /><rect width={W} height={H} fill="#c98a3c" />
  <TembokBata x={0} y={0} w={W} h={300} bolong={1} /><LantaiPerspektif y={300} h={260} w={W} />
  <Perancah x={40} y={900} s={0.8} /><RakToples x={560} y={560} s={0.5} /><MejaLilin x={200} y={1250} s={0.8} /><Keranjang x={420} y={1250} s={0.8} /><PagarBambu x={560} y={1250} s={0.9} />
  <Sumur x={150} y={1620} s={0.7} /><Gentong x={330} y={1620} s={0.8} /><JemuranBambu x={420} y={1620} s={0.6} /><Lumbung x={760} y={1620} s={0.7} /><KursiRotan x={930} y={1620} s={0.7} /><PohonPisang x={60} y={1900} s={0.6} /><TiangListrik x={1000} y={1900} s={0.7} />
</svg>);
