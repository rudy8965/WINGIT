import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import timings from '../bus/timings.json';
import { C, W, H, rnd, mix, sm, clamp, Sky, Forest, Mist, RoadSide, Grain, VignetteSvg } from './lib';
import { BusExt, Woman, Driver } from './parts';

const Frame: React.FC<{ z?: number; ox?: number; oy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({ z = 1, ox = 540, oy = 1000, dx = 0, dy = 0, children }) => (
  <AbsoluteFill><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}><g transform={`translate(${dx} ${dy}) translate(${ox} ${oy}) scale(${z}) translate(${-ox} ${-oy})`}>{children}</g></svg></AbsoluteFill>);
const useT = () => { const f = useCurrentFrame(), { fps } = useVideoConfig(); return { f, t: f / fps }; };
const Night: React.FC<{ off?: number; t: number }> = ({ off = 0, t }) => (<g><Sky /><Forest off={off} /><Mist t={t} /></g>);

// ---- Kabin sopir (potongan samping, sopir menghadap kiri) ----
type CabProps = { t: number; speed?: number; open?: number; outside?: React.ReactNode; hand?: [number, number]; hand2?: [number, number]; head?: number; lean?: number; foot?: number; mirror?: React.ReactNode; dim?: number; wheelRot?: number };
const Cab: React.FC<CabProps> = ({ t, speed = 0, open = 0, outside, hand = [545, 1085], hand2, head = 0, lean = 0, foot = 0, mirror, dim = 0, wheelRot = 0 }) => {
  const door = (o: number) => ({ a: -o * 180, b: o * 180 });
  return (<g>
    <rect width={W} height={H} fill="#080c0f" />
    <clipPath id="win"><rect x={60} y={520} width={410} height={480} /></clipPath>
    <g clipPath="url(#win)"><Sky mx={260} my={700} /><Forest off={t * speed} base={1010} /></g>
    <rect x={54} y={514} width={422} height={492} fill="none" stroke="#1d2a31" strokeWidth={12} />
    <clipPath id="dr"><rect x={60} y={1006} width={380} height={560} /></clipPath>
    <g clipPath="url(#dr)">{outside ?? (<g><Sky mx={260} my={700} /><Forest off={t * speed} base={1230} /><RoadSide t={t} speed={speed} y={1420} /></g>)}</g>
    {[0, 1].map(i => { const d = door(open), x0 = i ? 250 : 60, w = 190, sh = i ? d.b : d.a; return (<g key={i}><rect x={x0 + sh} y={1006} width={w} height={560} fill="#0c1316" opacity={0.55} /><rect x={x0 + sh} y={1006} width={w} height={560} fill="none" stroke="#24343b" strokeWidth={10} /><rect x={x0 + sh + 14} y={1020} width={w - 28} height={250} fill="#e8b66a" opacity={0.05} /></g>); })}
    <rect x={40} y={1566} width={430} height={40} fill="#141d22" />
    <defs><linearGradient id="cw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a2a1d" /><stop offset="0.6" stopColor="#5a4430" /><stop offset="1" stopColor="#2a1d14" /></linearGradient></defs>
    <rect x={470} y={520} width={610} height={1040} fill="url(#cw)" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={480 + i * 52} y={520} width={4} height={1040} fill="#000" opacity={0.25} />)}
    <rect x={470} y={1560} width={610} height={360} fill="#0b1013" /><rect x={470} y={1000} width={610} height={30} fill="#16232a" />
    <rect x={430} y={1200} width={240} height={90} rx={14} fill="#10181c" stroke="#25343b" strokeWidth={6} />
    {[0, 1, 2, 3].map(i => <circle key={i} cx={470 + i * 52} cy={1245} r={9} fill={C.amber} opacity={0.55 + 0.25 * Math.sin(t * 5 + i)} />)}
    <g transform={`translate(520 1130) rotate(${-24}) `}><ellipse rx={34} ry={130} fill="none" stroke="#10181c" strokeWidth={22} /><ellipse rx={34} ry={130} fill="none" stroke="#24343b" strokeWidth={3} transform={`rotate(${wheelRot})`} /></g>
    <rect x={505} y={1190} width={30} height={90} fill="#10181c" />
    <g transform="translate(520 1290) rotate(-30)"><rect x={-6} y={0} width={12} height={110} rx={6} fill="#2a3a42" /><circle cy={118} r={16} fill="#5a4630" /></g>
    {Array.from({ length: 15 }, (_, i) => <rect key={i} x={560 + (i % 5) * 14} y={760 + Math.floor(i / 5) * 40} width={4} height={26} fill={C.cream} opacity={0.35} transform={i % 5 === 4 ? `rotate(-70 ${560 + 4 * 14 - 30} ${773 + Math.floor(i / 5) * 40})` : ''} />)}
    <g transform="translate(330 430)"><rect x={-170} y={-60} width={340} height={130} rx={20} fill="#080b0d" stroke="#2a3a40" strokeWidth={6} /><svg x={-160} y={-50} width={320} height={110} viewBox="0 0 320 110"><rect width={320} height={110} fill="#101a1f" />{mirror}</svg></g>
    <defs><radialGradient id="dg"><stop offset="0" stopColor={C.amber} stopOpacity="0.4" /><stop offset="1" stopColor={C.amber} stopOpacity="0" /></radialGradient></defs>
    <circle cx={540} cy={1250} r={330} fill="url(#dg)" />
    <Driver x={800} y={1420} s={1.3} t={t} hand={hand} hand2={hand2} head={head} lean={lean} foot={foot} />
    <rect width={W} height={H} fill="#000" opacity={dim} />
  </g>);
};

// ---- Adegan (t = detik sejak adegan mulai) ----
// 1 Bus melaju di jalan hutan, sopir terlihat di kaca.
const S0: React.FC = () => { const { f, t } = useT(); const d = t * 520; return (<Frame z={1.0 + t * 0.006} dy={Math.sin(t * 9) * 2}><Night off={-d} t={t} /><RoadSide t={t} speed={520} /><BusExt x={540} y={1320} s={1.15} t={t} wheel={d * 1.4} driverHead={Math.sin(t * 1.5)} /></Frame>); };
// 2 Sudah 15 tahun: tangan di kemudi, goresan 15 hari di dinding.
const S1: React.FC = () => { const { t } = useT(); const w = Math.sin(t * 1.3) * 10; return (<Frame z={1 + t * 0.02} ox={560} oy={1150}><Cab t={t} speed={520} hand={[548 + w * 0.3, 1075 + w]} hand2={[525, 1190 - w]} wheelRot={w} /></Frame>); };
// 3 Satu aturan tak pernah dilanggar: matanya melirik spion lalu menolak, kepala kembali lurus.
const S2: React.FC = () => { const { t } = useT(); const look = sm(t, 0.8, 1.6) * (1 - sm(t, 2.6, 3.2)); return (<Frame z={1.05 + t * 0.01} ox={460} oy={700}><Cab t={t} speed={520} head={-14 * look} hand={[548, 1080]} hand2={[525, 1190]} /></Frame>); };
// 4 Jangan melihat penumpang kursi paling belakang: lorong bus ke arah belakang yang gelap.
const S3: React.FC = () => { const { t } = useT(); const vx = 540, vy = 820; const rows = Array.from({ length: 9 }, (_, i) => i);
  return (<Frame z={1 + t * 0.012} oy={900}><rect width={W} height={H} fill="#06090b" /><path d={`M${vx - 60} ${vy} L-200 ${H} L${W + 200} ${H} L${vx + 60} ${vy} Z`} fill="#0d1418" />
    <path d={`M${vx - 60} ${vy - 30} L0 0 L${W} 0 L${vx + 60} ${vy - 30} Z`} fill="#0a0f12" />
    {rows.slice().reverse().map(r => { const k = 1 / (1 + (r + (1 - ((t * 0.35) % 1))) * 0.55), cy = vy + (H - vy) * 0.62 * k, sw = 360 * k; const o = 0.25 + 0.75 * k;
      return (<g key={r} opacity={clamp(o + 0.1, 0, 1)}>{[-1, 1].map(sd => <g key={sd}><rect x={vx + sd * 330 * k - sw / 2} y={cy - 300 * k} width={sw} height={300 * k} rx={30 * k} fill={`rgb(${22 + 14 * k},${30 + 14 * k},${34 + 14 * k})`} /><rect x={vx + sd * 330 * k - sw / 2} y={cy - 300 * k} width={sw} height={22 * k} fill="#0a1013" /></g>)}</g>); })}
    {[0, 1, 2, 3].map(i => { const k = 1 / (1 + (i + (1 - ((t * 0.35) % 1))) * 0.7); return <ellipse key={i} cx={vx} cy={vy - 60 + (1 - k) * -40} rx={120 * k} ry={14 * k} fill={C.amber} opacity={0.55 * k * (0.8 + 0.2 * Math.sin(t * 8 + i))} />; })}
    <ellipse cx={vx} cy={vy + 40} rx={110} ry={160} fill="#020304" opacity={0.85} />
    <path d="M0 1500 Q300 1380 560 1480 L560 1920 L0 1920 Z" fill="#050709" /></Frame>); };
// 5 Bus berhenti, perempuan melambai di pinggir jalan.
const S4: React.FC = () => { const { t } = useT(); const bx = mix(-420, 400, 1 - Math.pow(1 - clamp(t / 4.6, 0, 1), 3)), moving = clamp(t / 4.6, 0, 1) < 1; const v = (bx + 420) * 0.9;
  return (<Frame><Night t={t} /><RoadSide t={0} speed={0} /><BusExt x={bx} y={1330} s={1.15} t={t} wheel={v * 1.6} brake={t > 3.2} />
    {t > 3.0 && <ellipse cx={bx - 330} cy={1330} rx={90 * sm(t, 3.2, 5)} ry={14} fill="#aab" opacity={0.12} />}
    <g opacity={sm(t, 1.4, 2.4)}><Woman x={950} y={1380} s={0.62} t={t} wave={sm(t, 2.2, 3)} /></g></Frame>); };
// 6 Baju putih, rambut panjang menutupi wajah: perempuan di sorot lampu.
const S5: React.FC = () => { const { t } = useT(); return (<Frame z={1 + t * 0.045} oy={1000} ox={700}><Night t={t} /><RoadSide t={0} speed={0} />
  <defs><linearGradient id="bw" x1="0" x2="1"><stop offset="0" stopColor="#f7ecbf" stopOpacity="0.5" /><stop offset="1" stopColor="#f7ecbf" stopOpacity="0" /></linearGradient></defs>
  <path d="M-100 1180 L760 1100 L760 1500 L-100 1440 Z" fill="url(#bw)" /><Woman x={700} y={1500} s={1.5} t={t} /></Frame>); };
// 7 Pak Jono membuka pintu: tangan lepas dari kemudi, menarik tuas, pintu terbuka.
const S6: React.FC = () => { const { t } = useT(); const reach = sm(t, 0.2, 0.9), pull = sm(t, 0.9, 1.5), o = sm(t, 1.4, 2.4), hand: [number, number] = [mix(548, 560, reach) + pull * 20, mix(1080, 1330, reach) + pull * 20];
  return (<Frame z={1 + t * 0.012} ox={480} oy={1150}><Cab t={t} speed={0} open={o} hand={hand} hand2={[525, 1190]} lean={reach * 14} outside={<g><Sky mx={260} my={700} /><Forest off={0} base={1230} /><RoadSide t={0} speed={0} y={1420} /><rect x={60} y={1006} width={380} height={560} fill="#d8c88e" opacity={0.2 * sm(t, 1.4, 2.4)} /><g opacity={sm(t, 1.6, 2.4)}><Woman x={250} y={1540} s={0.78} t={t} /></g></g>} /></Frame>); };
// 8 "Tujuan ke mana, Mbak?": sopir menoleh ke pintu dan bertanya; perempuan di ambang pintu.
const S7: React.FC = () => { const { t } = useT(); return (<Frame z={1.05 + t * 0.012} ox={420} oy={1150}><Cab t={t} speed={0} open={1} head={-8 + Math.sin(t * 7) * 1.5} lean={8} hand={[560, 1350]} hand2={[525, 1190]} outside={<g><Sky mx={260} my={700} /><Forest off={0} base={1230} /><RoadSide t={0} speed={0} y={1420} /><rect x={60} y={1006} width={380} height={560} fill="#d8c88e" opacity={0.2} /><Woman x={250} y={1540} s={0.78} t={t} bow={0.3} /></g>} /></Frame>); };
// 9 Perempuan menjawab pelan: kepala menunduk, rambut bergerak.
const S8: React.FC = () => { const { t } = useT(); return (<Frame z={1.15 + t * 0.012} ox={300} oy={1200}><Cab t={t} speed={0} open={1} head={-6} lean={8} hand={[560, 1350]} hand2={[525, 1190]} outside={<g><Sky mx={260} my={700} /><Forest off={0} base={1230} /><RoadSide t={0} speed={0} y={1420} /><rect x={60} y={1006} width={380} height={560} fill="#d8c88e" opacity={0.2} /><Woman x={250 + Math.sin(t) * 3} y={1540} s={0.82} t={t} bow={sm(t, 0.2, 1)} /></g>} /></Frame>); };
// 10 "Ikut sampai ujung": perempuan naik dan berjalan melewati pintu ke arah belakang bus.
const S9: React.FC = () => { const { t } = useT(); const p = sm(t, 0.4, 3.4); return (<Frame z={1.05} ox={500} oy={1150}><Cab t={t} speed={0} open={1} head={-8 + 14 * p} lean={8} hand={[560, 1350]} hand2={[525, 1190]} outside={<g><Sky mx={260} my={700} /><Forest off={0} base={1230} /><RoadSide t={0} speed={0} y={1420} /><rect x={60} y={1006} width={380} height={560} fill="#d8c88e" opacity={0.2} /></g>} />
  <clipPath id="ins"><rect x={440} y={1000} width={640} height={700} /></clipPath>
  <g opacity={sm(t, 0.2, 0.8)}><Woman x={mix(260, 1000, p)} y={mix(1540, 1480, p)} s={mix(0.78, 0.62, p)} t={t} side walk={1} flip /></g></Frame>); };

const SC = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9];
const FADE = 0.2;

export const JonoWave1: React.FC<{ n?: number }> = ({ n = 10 }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), t = f / fps, items = timings.slice(0, n);
  const cur = items.findIndex((c, i) => t >= c.start && (t < c.end || i === items.length - 1)), c = items[Math.max(0, cur)], lf = t - c.start, dur = c.end - c.start;
  const sub = Math.min(1, lf / 0.25) * Math.min(1, (dur - lf) / 0.2 + 0.1);
  const wrap = (s: string): string[] => { const w = s.split(' '), o: string[] = []; let x = ''; for (const a of w) { if ((x + ' ' + a).trim().length > 38 && x) { o.push(x); x = a; } else x = (x + ' ' + a).trim(); } if (x) o.push(x); return o.length > 2 ? [o.slice(0, Math.ceil(o.length / 2)).join(' '), o.slice(Math.ceil(o.length / 2)).join(' ')] : o; };
  return (<AbsoluteFill style={{ background: '#030405' }}>
    <style>{`@font-face{font-family:'Crimson';src:url(${staticFile('fonts/CrimsonText-Regular.ttf')});}`}</style>
    {items.map((s, i) => { const from = Math.round((s.start - (i ? FADE : 0)) * fps), D = Math.round((s.end - s.start + (i ? FADE : 0)) * fps), S = SC[i];
      return (<Sequence key={i} from={from} durationInFrames={D}><Fade fps={fps}><S /></Fade></Sequence>); })}
    <svg width={W} height={H} style={{ position: 'absolute' }}><VignetteSvg /></svg>
    <Grain f={f} />
    <div style={{ position: 'absolute', top: 64, width: '100%', textAlign: 'center', fontFamily: 'Crimson', color: '#b9ab8a', fontSize: 30, letterSpacing: 7, opacity: 0.85 }}>PAK JONO · BAGIAN 1</div>
    <div style={{ position: 'absolute', top: 1380, height: 540, width: '100%', background: 'linear-gradient(rgba(0,0,0,0), rgba(0,0,0,0.75) 45%)' }} />
    <div style={{ position: 'absolute', top: 1560, width: '100%', textAlign: 'center', opacity: sub, padding: '0 50px', boxSizing: 'border-box' }}>
      {wrap(c.text).map((l, i) => <div key={i} style={{ fontFamily: 'Crimson', fontSize: 40, lineHeight: 1.25, color: c.k === 'd' ? C.amber : '#f1e8d0', textShadow: '0 2px 10px #000' }}>{l}</div>)}</div>
    <Audio src={staticFile('pakjono.wav')} endAt={Math.round(items[items.length - 1].end * fps)} />
  </AbsoluteFill>);
};
const Fade: React.FC<{ fps: number; children: React.ReactNode }> = ({ fps, children }) => { const f = useCurrentFrame(); return <AbsoluteFill style={{ opacity: interpolate(f, [0, FADE * fps], [0, 1], { extrapolateRight: 'clamp' }) }}>{children}</AbsoluteFill>; };
