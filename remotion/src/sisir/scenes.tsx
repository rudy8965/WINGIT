import React from 'react';
import { W } from '../jono/lib';
import { rnd, clamp, sm, mix, INK, Fig, Palm, Banana, Steam } from '../taliref/fig';
import { useT, FL, V, flick, Cam, Sky, Halo, Planks, Floor, Shadow, Stars, Moon, Strand, HairMass, Comb, Door, Clock, Bulb, Burst, Arcs, headPos, Bed, Window } from './parts';

type P = { g?: number };
const NG = '#05070d';
const Wall: React.FC<{ k: string; warm?: boolean }> = ({ k, warm = true }) => (<g>{warm ? <Planks c1="#7b4a22" c2="#6a3d1b" seed={3} /> : <Planks c1="#1f2b44" c2="#18233a" seed={5} />}<Floor k={k} c1={warm ? '#4a2c14' : '#121a2c'} c2="#060403" />
  <rect y={FL - 10} width={W} height={14} fill="#120a05" /></g>);
const Joglo: React.FC<{ x: number; y: number; s?: number; lit?: number; t: number; col?: string }> = ({ x, y, s = 1, lit = 1, t, col = INK }) => (<g transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M-340 0 L-340 -300 L340 -300 L340 0 Z" fill={col} /><path d="M-400 -300 L-230 -400 L-130 -470 L130 -470 L230 -400 L400 -300 Z" fill={col} /><path d="M-170 -470 L-90 -560 L90 -560 L170 -470 Z" fill={col} /><rect x={-6} y={-600} width={12} height={46} fill={col} />
  {[-230, 40].map(wx => <rect key={wx} x={wx} y={-230} width={110} height={120} fill="#f0b45c" opacity={0.92 * flick(t) * lit} />)}<rect x={-100} y={-230} width={130} height={230} fill="#d38a3c" opacity={0.7 * lit * flick(t)} />
  {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-330 + i * 92} y={-300} width={7} height={300} fill="#000" opacity={0.5} />)}</g>);
const Hills: React.FC<{ c1: string; c2: string }> = ({ c1, c2 }) => (<g><path d={`M0 ${FL - 280} Q200 ${FL - 420} 420 ${FL - 300} T820 ${FL - 340} T1080 ${FL - 280} V${FL} H0 Z`} fill={c1} /><path d={`M0 ${FL - 150} Q300 ${FL - 260} 600 ${FL - 170} T1080 ${FL - 200} V${FL} H0 Z`} fill={c2} /></g>);
const Ground: React.FC<{ k: string; c1: string; c2: string }> = ({ k, c1, c2 }) => (<g><defs><linearGradient id={`gg${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c1} /><stop offset="1" stopColor={c2} /></linearGradient></defs><rect y={FL} width={W} height={260} fill={`url(#gg${k})`} /></g>);
const Birds: React.FC<{ t: number; col?: string }> = ({ t, col = INK }) => (<g>{[0, 1, 2, 3, 4].map(i => { const x = ((t * (38 + i * 6) + i * 210) % 1500) - 200, y = 260 + i * 46 + Math.sin(t * 1.5 + i) * 18, f = Math.sin(t * 9 + i * 2) * 12; return <path key={i} d={`M${x - 24} ${y + f} Q${x - 10} ${y - 8} ${x} ${y} Q${x + 10} ${y - 8} ${x + 24} ${y + f}`} stroke={col} strokeWidth={4} fill="none" strokeLinecap="round" />; })}</g>);
const Ghost: React.FC<{ x: number; y: number; t: number; o: number; dir?: number; s?: number }> = ({ x, y, t, o, dir = 1, s = 1 }) => (<g opacity={o}><Halo k="gh" x={x} y={y - 180 * s} r={260 * s} col="#9db8ff" o={0.35} /><Fig x={x} y={y} s={s} dir={dir} t={t} col="#bcd0ff" /></g>);

// 0 · senja, rumah Jawa
export const C0: React.FC<P> = () => { const t = useT(); return (<g><Cam z={1 + t * 0.022} oy={900}><Sky k="0" a="#2b1409" b="#b3601f" c="#f0b25a" /><Halo k="0" x={300} y={620} r={640} col="#ffd9a0" o={0.8} /><circle cx={300} cy={640} r={90} fill="#ffe7b8" opacity={0.9} />
  <Hills c1="#5a2c10" c2="#2a1308" /><Birds t={t} /><Joglo x={640} y={FL - 10} s={0.95} t={t} /><Palm x={110} y={FL} s={1.5} t={t} /><Palm x={1010} y={FL} s={1.3} t={t + 1} /><Banana x={950} y={FL} s={1.4} t={t} /><Ground k="0" c1="#1d0e06" c2="#070302" /></Cam></g>); };

// mirror-scene (1 dan 2)
const MirrorRoom: React.FC<{ t: number; ghost: number; k: string }> = ({ t, ghost, k }) => {
  const hx = headPos(380, FL, 1.12, 1, 'sit'), sw = (t * 0.5) % 1, st = (t * 0.5) % 1;
  const hand: V = [-34 - 24 * st, -252 + 150 * sm(st, 0, 0.9)];
  const ghostO = sm(ghost, 0, 1);
  return (<g><Wall k={k} /><Halo k={`m${k}`} x={300} y={420} r={620} col="#ffca70" o={0.55} />
    <Bulb k={k} x={300} y={330} t={t} on={1 - ghostO * 0.25} r={560} />
    {/* cermin oval */}
    <g><ellipse cx={780} cy={640} rx={206} ry={300} fill="#150a05" /><ellipse cx={780} cy={640} rx={186} ry={280} fill="#1b2431" /><ellipse cx={780} cy={640} rx={186} ry={280} fill="#8fb0d8" opacity={0.12 + 0.05 * Math.sin(t * 2)} />
      <clipPath id={`mc${k}`}><ellipse cx={780} cy={640} rx={184} ry={278} /></clipPath>
      <g clipPath={`url(#mc${k})`}><g opacity={0.55}><Fig x={800} y={FL - 190} s={1.0} dir={-1} t={t} pose="sit" col="#0a0e16" armF={hand} /></g>
        <g opacity={ghostO}><path d={`M710 ${FL - 600} q-30 220 -10 560 h120 q20 -330 -10 -560 Z`} fill="#0a0c10" /><ellipse cx={760} cy={470} rx={40} ry={56} fill="#0a0c10" /><HairMass x={760} y={450} len={300} t={t} n={16} spread={90} sway={14} w={3.2} seed={4} /></g></g>
      <path d="M640 440 q30 -60 70 -90" stroke="#fff" strokeWidth={5} opacity={0.18} fill="none" /></g>
    <Clock x={340} y={150} min={sm(t, 0, 4.5) * 0 + 0} hr={0} r={58} />
    {/* wanita menyisir */}
    <Shadow x={380} y={FL + 14} rx={190} />
    <g><HairMass x={hx[0] - 22} y={hx[1] - 18} len={380} t={t} n={22} spread={46} col="#0b0705" w={5} sway={10} seed={2} op={1} />
      <Fig x={380} y={FL} s={1.12} dir={1} t={t} pose="sit" bun={false} skirt="long" armF={hand} armB={[40, -150]} holdF={h => <Comb x={h[0] - 8} y={h[1] - 6} s={0.8} r={-80} col="#1a0f08" />} /></g>
    {ghost > 0 && <g opacity={ghostO}>
      <path d={`M-60 ${300 + Math.sin(t) * 10} q220 -60 330 ${140 + 40 * Math.sin(t * 2)}`} stroke="#d9d2c0" strokeWidth={26} strokeLinecap="round" fill="none" />
      <path d={`M270 ${430 + Math.sin(t) * 10 + 40 * Math.sin(t * 2)} l54 ${20 + 50 * Math.sin(t * 2 + 1)}`} stroke="#d9d2c0" strokeWidth={14} strokeLinecap="round" />
      <g transform={`translate(${300 + 30 * Math.sin(t * 2)} ${545 + 55 * Math.sin(t * 2 + 1)}) rotate(70)`}><Comb x={0} y={0} s={0.8} col="#e8e0cf" /></g>
      {[0, 1, 2, 3, 4, 5].map(i => <Strand key={i} x={300 + i * 7} y={560 + i * 8} len={420 + i * 20} t={t} seed={i} sway={16} w={3} dx={-40} />)}</g>}
    <g opacity={0.26}><rect x={40} y={FL - 260} width={170} height={20} fill="#000" /></g></g>);
};
export const C1: React.FC<P> = () => { const t = useT(); return <Cam z={1.03 + t * 0.012} ox={540} oy={800}><MirrorRoom t={t} ghost={0} k="1" /></Cam>; };
export const C2: React.FC<P> = () => { const t = useT(); return <Cam z={1.0 + t * 0.03} ox={540} oy={700}><MirrorRoom t={t} ghost={clamp((t - 2.5) / 1.5, 0, 1)} k="2" /><rect width={W} height={1400} fill="#06080f" opacity={0.2 * sm(t, 4, 9)} /></Cam>; };

// 3 · malam biru, Ardi dan Raka yang menghilang
export const C3: React.FC<P> = () => { const t = useT(); return (<g><Cam z={1 + t * 0.012}><Sky k="3" a="#04070f" b="#0f1e3a" c="#22406a" /><Stars t={t} /><Moon k="3" x={830} y={280} /><Hills c1="#0a1426" c2="#070d1a" />
  <Joglo x={330} y={FL - 10} s={0.9} t={t} col={NG} /><Palm x={920} y={FL} s={1.4} t={t} col={NG} /><Banana x={1030} y={FL} s={1.3} t={t} col={NG} /><Ground k="3" c1="#0a1224" c2="#03050a" />
  <Shadow x={640} y={FL + 14} rx={70} /><Fig x={640} y={FL + 8} s={1.0} dir={1} t={t} col={NG} />
  <Ghost x={820} y={FL + 8} t={t} o={0.7 * (1 - sm(t, 2.6, 5.8)) * sm(t, 0.4, 1.4)} dir={-1} s={0.92} />
  {[0, 1, 2].map(i => <circle key={i} cx={820 + Math.sin(t * 2 + i * 2) * 30} cy={FL - 140 - ((t * 40 + i * 60) % 200)} r={3} fill="#bcd0ff" opacity={0.5 * (1 - sm(t, 3, 6))} />)}</Cam></g>); };

// lorong dengan pintu kamar mandi
const Corridor: React.FC<{ t: number; k: string; open?: number; z?: number }> = ({ t, k, open = 0, z = 1 }) => (<g><Cam z={z} ox={540} oy={700}><Wall k={k} warm={false} />
  <Halo k={`c${k}`} x={540} y={300} r={560} col="#ffd48a" o={0.55} /><Bulb k={k} x={540} y={250} t={t} r={520} />
  <Door k={k} x={400} y={470} w={280} h={FL - 470} open={open} /><Clock x={540} y={380} min={0} hr={0} r={40} col="#c9bfa0" />
  {open === 0 && <rect x={400} y={FL - 12} width={280} height={8} fill="#ffd48a" opacity={0.7 * flick(t, 2)} />}</Cam></g>);
export const C4: React.FC<P> = () => { const t = useT(); return (<g><Corridor t={t} k="4" z={1 + t * 0.03} />
  <g transform={`translate(0 0)`}><rect x={462} y={560} width={156} height={150} fill="#8a6a3a" opacity={0.25} />{null}</g></g>); };

// 5 · pintu tertutup, suara sisir
export const C5: React.FC<P> = () => { const t = useT(), k = (t * 1.2) % 1; return (<g><Cam z={1.5 + t * 0.03} ox={540} oy={820}><Wall k="5" warm={false} /><Halo k="5" x={540} y={420} r={620} col="#ffd48a" o={0.5} />
  <Door k="5" x={380} y={380} w={320} h={FL - 380} />
  <rect x={410} y={450} width={260} height={190} fill="#3a2a14" /><rect x={420} y={460} width={240} height={170} fill="#f0b45c" opacity={0.78 * flick(t, 1.5)} />
  <g clipPath="url(#fw5)"><clipPath id="fw5"><rect x={420} y={460} width={240} height={170} /></clipPath><g><path d={`M${470 + 140 * k} ${470} q20 70 ${-30 + 40 * k} 150`} stroke="#150a05" strokeWidth={26} fill="none" strokeLinecap="round" /><g transform={`translate(${450 + 130 * k} ${520}) rotate(80)`}><Comb x={0} y={0} s={0.7} col="#150a05" /></g></g></g>
  <rect x={400} y={FL - 12} width={280} height={9} fill="#ffd48a" opacity={0.8 * flick(t, 2)} />
  <Arcs x={700} y={650} t={t} n={3} spd={1.2} amp={0.9} /><Arcs x={380} y={650} t={t} dir={-1} n={3} spd={1.2} amp={0.9} /></Cam></g>); };

// 6 · Ardi di tempat tidur, suara makin keras
export const C6: React.FC<P> = () => { const t = useT(), sh = Math.sin(t * 38) * 3 * sm(t, 1, 4), ik = sm(t, 0, 5); return (<g><Cam z={1.04} dx={sh} dy={sh * 0.6}><Wall k="6" warm={false} /><Window k="6" x={90} y={330} w={230} h={330} t={t} />
  <Door k="6" x={760} y={470} w={220} h={FL - 470} /><rect x={760} y={FL - 12} width={220} height={9} fill="#ffd48a" opacity={0.8 * flick(t, 2)} />
  <Halo k="6" x={620} y={600} r={460} col="#8fb0ff" o={0.1} />
  <Bed x={180} y={FL + 10} k="6" /><Shadow x={460} y={FL + 14} rx={300} />
  <g transform={`translate(${290} ${FL - 100})`}><Fig x={0} y={0} s={0.92} dir={1} t={t} pose="sit" col={NG} armF={[10, -280]} armB={[16, -262]} head={-4 + sh} /></g>
  <Arcs x={760} y={720} t={t} dir={-1} n={5} spd={0.9 + ik} amp={0.7 + ik * 1.6} o={0.3 + ik * 0.4} /></Cam></g>); };

// 7 · rambut panjang menyentuh wajah
export const C7: React.FC<P> = () => { const t = useT(), d = sm(t, 0.6, 5.2); return (<g><Cam z={1.1 + t * 0.012} ox={540} oy={900}><Wall k="7" warm={false} /><Window k="7" x={720} y={290} w={250} h={340} t={t} />
  <Bed x={90} y={FL + 10} k="7" /><Shadow x={400} y={FL + 14} rx={340} />
  <path d={`M160 ${FL - 128} q150 -50 360 -34 l0 40 h-360 Z`} fill="#0c1220" /><ellipse cx={180} cy={FL - 152} rx={52} ry={42} fill="#0a0e18" />
  <path d={`M118 ${FL - 150} q60 -52 128 -2`} stroke="#0a0e18" strokeWidth={14} fill="none" />
  <HairMass x={188} y={-40} len={mix(300, FL - 170 + 40, d)} t={t} n={20} spread={120} sway={26} w={3.4} seed={7} />
  <g opacity={0.5 + 0.5 * d}><Halo k="7" x={190} y={FL - 190} r={190} col="#cfe0ff" o={0.15} /></g></Cam></g>); };

// 8 · mata terbuka, segumpal rambut putih di atas kepala
export const C8: React.FC<P> = () => { const t = useT(), z = mix(2.2, 1.0, sm(t, 0.2, 5.4)), dy = mix(-380, 0, sm(t, 0.2, 5.4)); return (<g><Cam z={z} ox={540} oy={900} dy={dy}><Sky k="8" a="#03050a" b="#08101e" c="#101c34" />
  <ellipse cx={540} cy={1020} rx={300} ry={190} fill="#05070d" /><rect x={0} y={1030} width={W} height={400} fill="#05070d" />
  {[-1, 1].map(s => <g key={s}><ellipse cx={540 + s * 96} cy={1000} rx={52} ry={mix(2, 26, sm(t, 0, 0.6))} fill="#f4ecd8" /><circle cx={540 + s * 96} cy={1000} r={mix(1, 12, sm(t, 0.1, 0.7))} fill="#05070d" /></g>)}
  <rect x={0} y={0} width={W} height={20} fill="#05070d" /><HairMass x={540} y={0} len={560} t={t} n={34} spread={170} sway={32} w={4} seed={3} />
  <ellipse cx={540} cy={140} rx={110} ry={90} fill="#e9e1cf" opacity={0.9} /><HairMass x={540} y={150} len={420} t={t + 3} n={40} spread={200} sway={36} w={3.6} seed={9} />
  <Halo k="8" x={540} y={400} r={420} col="#dcd4c0" o={0.12} /></Cam></g>); };

// 9 · lampu menyala, Ardi menjerit
export const C9: React.FC<P> = () => { const t = useT(), on = sm(t, 0.5, 0.6), burst = clamp((t - 0.5) / 0.8, 0, 1); return (<g>
  <Cam z={1.05 + t * 0.01}><Wall k="9" warm={on > 0.5} /><rect width={W} height={1400} fill="#02040a" opacity={0.85 * (1 - on)} /><Bulb k="9" x={540} y={250} t={t} on={on} r={680} />
  <Window k="9" x={90} y={330} w={200} h={300} t={t} /><Bed x={520} y={FL + 10} k="9" /><Shadow x={400} y={FL + 14} rx={300} />
  <g transform={`translate(${690} ${FL - 100})`}><Fig x={0} y={0} s={0.95} dir={-1} t={t} pose="sit" col={INK} armF={[-6, -300]} armB={[-20, -290]} head={sm(t, 0.5, 0.8) * 8} /></g>
  {on > 0.5 && [0, 1, 2, 3, 4].map(i => <path key={i} d={`M${560 - i * 18} ${560 + i * 16} l${-60 - i * 4} ${-30 + i * 22}`} stroke="#f2d9a0" strokeWidth={4} strokeLinecap="round" opacity={0.7 * (0.5 + 0.5 * Math.sin(t * 20 + i))} />)}
  <Burst x={540} y={250} k={burst} /></Cam></g>); };

// 10 · sisir hitam di atas bantal
export const C10: React.FC<P> = () => { const t = useT(); return (<g><Cam z={mix(1.9, 1.5, sm(t, 0, 5))} ox={540} oy={820}><Sky k="10" a="#3a2412" b="#5a3a1f" c="#6e482a" />
  <Halo k="10" x={540} y={640} r={700} col="#ffd48a" o={0.5} /><rect y={900} width={W} height={500} fill="#2a1a0d" />
  <ellipse cx={540} cy={860} rx={520} ry={190} fill="#9b7a54" /><ellipse cx={540} cy={840} rx={480} ry={150} fill="#b99a70" /><path d="M120 860 q420 80 840 0" stroke="#6a4a2c" strokeWidth={4} fill="none" opacity={0.5} />
  <g transform="translate(400 770) rotate(-8)"><Comb x={0} y={0} s={2.6} /></g>
  {[0, 1, 2].map(i => <path key={i} d={`M${420 + i * 90} 800 q${30 + i * 20} ${40 - i * 20} ${90 + i * 30} ${10 + 10 * Math.sin(t + i)}`} stroke="#f0eadb" strokeWidth={3} fill="none" opacity={0.85} />)}
  <rect x={0} y={0} width={W} height={20} fill="none" /></Cam></g>); };

// 11 · suara dari kamar mandi memanggil
export const C11: React.FC<P> = () => { const t = useT(); return (<g><Cam z={1.02 + t * 0.014}><Wall k="11" warm={false} /><Halo k="11" x={540} y={300} r={560} col="#ffd48a" o={0.5} /><Bulb k="11" x={540} y={250} t={t} r={520} />
  <Door k="11" x={640} y={470} w={280} h={FL - 470} /><rect x={640} y={FL - 12} width={280} height={9} fill="#ffd48a" opacity={0.8 * flick(t, 2)} />
  <Arcs x={600} y={760} t={t} dir={-1} n={4} spd={0.6} amp={1.9} col="#fff0c4" /><Shadow x={260} y={FL + 14} rx={90} />
  <Fig x={260} y={FL + 8} s={1.05} dir={1} t={t} col={NG} head={sm(t, 0.5, 2) * 4} armF={[20, -150]} /></Cam></g>); };

// 12 · mendekat, pintu terbuka sedikit
export const C12: React.FC<P> = () => { const t = useT(), x = mix(170, 470, sm(t, 0, 3.0)), op = sm(t, 3.3, 4.6) * 0.12; return (<g><Cam z={1.04 + t * 0.012} ox={540} oy={800}><Wall k="12" warm={false} /><Halo k="12" x={540} y={300} r={560} col="#ffd48a" o={0.5} /><Bulb k="12" x={540} y={250} t={t} r={520} />
  <Door k="12" x={640} y={470} w={280} h={FL - 470} open={op} glow={sm(t, 3.3, 4.2)} /><rect x={640} y={FL - 12} width={280} height={9} fill="#ffd48a" opacity={0.8 * flick(t, 2)} />
  <Shadow x={x} y={FL + 14} rx={100} /><Fig x={x} y={FL + 8} s={1.05} dir={1} t={t} walk={sm(t, 0, 0.3) * (1 - sm(t, 2.8, 3.1)) * 0.8} stride={0.8} col={NG} lean={4} /></Cam></g>); };

// 13 · celah pintu, kaki tua, rambut menjalar
export const C13: React.FC<P> = () => { const t = useT(), grow = sm(t, 2.5, 9.5); return (<g><Cam z={1.15 + t * 0.012} ox={540} oy={900}><Wall k="13" warm={false} /><Halo k="13" x={540} y={330} r={600} col="#ffd48a" o={0.45} /><Bulb k="13" x={540} y={260} t={t} r={500} />
  <Door k="13" x={300} y={400} w={480} h={FL - 400} open={0.5} glow={1} back="#ffe3a4" />
  <g transform={`translate(690 ${FL - 8})`}><path d="M-52 -330 Q-70 -160 -62 -40 L62 -40 Q70 -160 52 -330 Q0 -350 -52 -330 Z" fill="#0b0705" /><rect x={-40} y={-40} width={26} height={36} fill="#0b0705" /><rect x={14} y={-40} width={26} height={36} fill="#0b0705" /><ellipse cx={-30} cy={-2} rx={30} ry={8} fill="#0b0705" /><ellipse cx={30} cy={-2} rx={30} ry={8} fill="#0b0705" /></g>
  {Array.from({ length: 16 }, (_, i) => { const r = rnd(i + 11), L = 1500 * grow * (0.5 + r), a = (r - 0.5) * 2.1, ex = 540 + Math.sin(a) * L, ey = FL + 10 + Math.abs(Math.cos(a)) * L * 0.5; return <path key={i} d={`M${540 + (r - 0.5) * 80} ${FL - 4} Q${mix(540, ex, 0.5) + Math.sin(t * 2 + i) * 20} ${FL + 20 + r * 30} ${ex} ${Math.min(ey, 1500)}`} stroke="#efe8d8" strokeWidth={3 + r * 2} fill="none" strokeLinecap="round" opacity={0.9} />; })}</Cam></g>); };

// 14 · mundur perlahan, suara berubah
export const C14: React.FC<P> = () => { const t = useT(), x = mix(560, 220, sm(t, 0.3, 4.2)); return (<g><Cam z={1.03}><Wall k="14" warm={false} /><Halo k="14" x={800} y={500} r={520} col="#ffd48a" o={0.45} /><Bulb k="14" x={540} y={250} t={t} r={500} />
  <Door k="14" x={700} y={470} w={280} h={FL - 470} open={0.2} glow={1} />
  {Array.from({ length: 12 }, (_, i) => { const r = rnd(i + 3), L = mix(120, 560, sm(t, 0, 6)); return <path key={i} d={`M${760 + r * 80} ${FL - 6} Q${760 - L * 0.5} ${FL + 10 + r * 40} ${760 - L * (0.6 + r * 0.5)} ${FL + 20 + r * 60}`} stroke="#efe8d8" strokeWidth={3 + r * 2} fill="none" strokeLinecap="round" />; })}
  <Shadow x={x} y={FL + 14} rx={100} /><Fig x={x} y={FL + 8} s={1.05} dir={1} t={t} walk={sm(t, 0.2, 0.5) * (1 - sm(t, 4.0, 4.4)) * -0.6} stride={0.7} col={NG} lean={-4} />
  <Ghost x={x - 130} y={FL + 8} t={t} o={0.55 * sm(t, 4.4, 6.0)} s={0.9} dir={1} /></Cam></g>); };

// 15 · suara Raka
export const C15: React.FC<P> = () => { const t = useT(); return (<g><Cam z={1.05 + t * 0.012} ox={540} oy={760}><Wall k="15" warm={false} /><Halo k="15" x={800} y={500} r={520} col="#ffd48a" o={0.4} /><Door k="15" x={720} y={470} w={280} h={FL - 470} open={0.22} />
  <rect width={W} height={1400} fill="#122046" opacity={0.28} /><Shadow x={380} y={FL + 14} rx={100} /><Fig x={380} y={FL + 8} s={1.05} dir={1} t={t} col={NG} head={-6} armF={[30, -170]} />
  <Ghost x={240} y={FL + 8} t={t} o={0.85 * sm(t, 0, 0.8)} s={0.95} dir={1} /><Arcs x={290} y={FL - 330} t={t} dir={1} n={3} spd={0.7} col="#bcd0ff" amp={0.9} /></Cam></g>); };

// 16 · pintu terbuka sendiri
export const C16: React.FC<P> = () => { const t = useT(), bang = t > 2.1, k = clamp((t - 2.1) / 0.9, 0, 1), run = sm(t, 0, 0.5) * (1 - sm(t, 1.9, 2.1)); return (<g><Cam z={1.04} dx={bang ? Math.sin(t * 60) * 8 * (1 - k) : 0}><Wall k="16" warm={false} /><Bulb k="16" x={540} y={250} t={t} r={500} on={bang ? 0.4 : 1} />
  <Door k="16" x={700} y={470} w={280} h={FL - 470} open={bang ? mix(0.22, 0.97, sm(k, 0, 0.35)) : 0.22} glow={1} /><Shadow x={mix(430, 250, sm(t, 0.4, 2.1))} y={FL + 14} rx={100} />
  <Fig x={mix(430, 250, sm(t, 0.4, 2.1))} y={FL + 8} s={1.05} dir={t < 0.5 ? 1 : -1} t={t} walk={run * 1.6} stride={1.3} col={NG} lean={bang ? 10 : 4} />
  {bang && <g opacity={1 - k}><rect width={W} height={1400} fill="#fff2cf" opacity={0.5} /></g>}</Cam></g>); };

// 17 · nenek muncul, kepala tertunduk, rambut menutupi wajah
export const C17: React.FC<P> = () => { const t = useT(), lift = sm(t, 5.4, 8.0), sw = Math.sin(t * 0.9) * 6; return (<g><Cam z={1.0 + t * 0.016} ox={540} oy={800}><Wall k="17" warm={false} /><rect x={240} y={330} width={600} height={FL - 330} fill="#ffe3a4" opacity={0.95} /><Halo k="17" x={540} y={760} r={760} col="#ffe7b0" o={0.8} />
  <path d={`M290 ${FL} L290 520 L790 520 L790 ${FL} Z`} fill="none" /><g transform={`translate(540 ${FL})`}>
    <path d="M-200 0 Q-230 -300 -150 -560 L150 -560 Q230 -300 200 0 Z" fill="#06040a" />
    <g transform={`translate(0 -560) rotate(${mix(24, -4, lift) + sw * 0.3})`}><ellipse cx={0} cy={-34} rx={78} ry={96} fill="#06040a" /><rect x={-34} y={-4} width={68} height={66} fill="#06040a" /></g>
    <g>{Array.from({ length: 34 }, (_, i) => { const r = rnd(i + 21), top = -640 + r * 40, x0 = -90 + (i / 33) * 180; return <path key={i} d={`M${x0 * 0.7} ${top + 40} Q${x0 * 1.5 + Math.sin(t * 1.3 + i) * 10} ${-300 + r * 80} ${x0 * 1.2 + Math.sin(t * 1.1 + i * 2) * 14 * (0.5 + r)} ${-60 + r * 80 - lift * 40}`} stroke="#efe8d8" strokeWidth={4 + r * 3} fill="none" strokeLinecap="round" opacity={0.95 - lift * 0.0} />; })}</g></g>
  <Halo k="17b" x={540} y={860} r={460} col="#ffffff" o={0.1} /></Cam></g>); };

// 18 · tidak ada wajah, lubang hitam penuh rambut
export const C18: React.FC<P> = () => { const t = useT(), part = sm(t, 0.8, 3.8); return (<g><Cam z={1.5 + t * 0.014} ox={540} oy={700}><Sky k="18" a="#0a0c12" b="#151a24" c="#1b2230" /><Halo k="18" x={540} y={560} r={720} col="#cfe0ff" o={0.12} />
  <ellipse cx={540} cy={640} rx={250} ry={330} fill="#07080c" /><ellipse cx={540} cy={640} rx={mix(8, 150, part)} ry={mix(10, 230, part)} fill="#000" />
  <clipPath id="vh"><ellipse cx={540} cy={640} rx={mix(8, 150, part)} ry={mix(10, 230, part)} /></clipPath><g clipPath="url(#vh)">{Array.from({ length: 28 }, (_, i) => { const r = rnd(i + 4); return <path key={i} d={`M${540 + (r - 0.5) * 300} ${400 + r * 20} q${40 * Math.sin(t * 2 + i)} 200 ${30 * Math.sin(t * 1.5 + i * 3)} 480`} stroke="#d8d0bc" strokeWidth={2.4} fill="none" opacity={0.65} />; })}</g>
  {[-1, 1].map(s => <g key={s}>{Array.from({ length: 22 }, (_, i) => { const r = rnd(i + 31 + s * 5), a = mix(0.2, 1.0, i / 21); return <path key={i} d={`M${540 + s * 20} 360 Q${540 + s * (150 + r * 40)} ${560} ${540 + s * (170 + r * 70) + Math.sin(t * 1.2 + i) * 14} ${1010 + r * 100}`} stroke="#efe8d8" strokeWidth={5 + r * 3} fill="none" strokeLinecap="round" opacity={a} />; })}</g>)}</Cam></g>); };

// 19 · bisikan di telinga
export const C19: React.FC<P> = () => { const t = useT(); return (<g><Cam z={1.2 + t * 0.012} ox={540} oy={760}><Sky k="19" a="#04060c" b="#0a1020" c="#121c34" />
  <path d={`M-40 1400 L-40 560 Q80 330 260 340 Q400 330 480 520 Q520 640 470 760 Q440 880 420 1000 L420 1400 Z`} fill="#06080e" /><path d="M300 560 q60 -10 70 70 q-6 70 -64 64 q30 -50 -6 -134 Z" fill="#0f1420" /><circle cx={330} cy={610} r={20} fill="#030407" />
  <Halo k="19" x={600} y={640} r={560} col="#cfe0ff" o={0.16} />{Array.from({ length: 24 }, (_, i) => { const r = rnd(i + 6), k = (t * 0.22 + r) % 1; return <path key={i} d={`M${W + 40} ${300 + r * 600} Q${mix(W, 360, k) + 60} ${400 + r * 500 + Math.sin(t + i) * 60} ${mix(640, 330, k)} ${620 + (r - 0.5) * 80}`} stroke="#e8e0cd" strokeWidth={3 + r * 2} fill="none" strokeLinecap="round" opacity={0.85} />; })}
  <Arcs x={540} y={620} t={t} dir={-1} n={5} spd={0.5} col="#e8e0cd" amp={1.2} o={0.35} /></Cam></g>); };

// 20 · pagi, warga menemukan rumah kosong
export const C20: React.FC<P> = () => { const t = useT(); return (<g><Cam z={1 + t * 0.01}><Sky k="20" a="#8e9195" b="#b7b8b3" c="#cdcbc2" />
  <Hills c1="#7d8079" c2="#5f625b" /><Joglo x={600} y={FL - 10} s={1.0} t={t} lit={0} col="#26282b" /><rect x={560} y={FL - 230} width={120} height={230} fill="#7d6a48" opacity={0.65} />
  <Palm x={110} y={FL} s={1.5} t={t} col="#2a2d2e" /><Ground k="20" c1="#4a4c47" c2="#2b2d2a" />
  {[[250, 1.0, 1], [180, 0.96, 1], [350, 1.04, 1]].map(([x, s], i) => <g key={i}><Shadow x={x as number} y={FL + 14} rx={70} /><Fig x={x as number} y={FL + 10 + i * 8} s={s as number} dir={1} t={t + i} col="#1c1e20" hat={i === 1 ? 'peci' : 'none'} head={-3} /></g>)}
  {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${650 + i * 18} ${FL - 4} q${16 * Math.sin(t + i)} 12 ${50 + i * 14} 8`} stroke="#f0eadb" strokeWidth={3} fill="none" opacity={0.8} />)}</Cam></g>); };

// 21 · tulisan rambut di cermin
const MSG1 = 'YANG MENYISIR RAMBUTKU,', MSG2 = 'AKAN MENJADI MILIKKU.';
export const C21: React.FC<P> = () => { const t = useT(), n1 = clamp(Math.floor((t - 1.4) / 0.11), 0, MSG1.length), n2 = clamp(Math.floor((t - 4.2) / 0.11), 0, MSG2.length); return (<g><Cam z={1.04 + t * 0.008} ox={540} oy={700}><Wall k="21" warm={false} /><rect y={0} width={W} height={FL} fill="#0a0c12" opacity={0.25} />
  <rect x={110} y={200} width={860} height={860} rx={14} fill="#10161f" stroke="#150a05" strokeWidth={26} /><rect x={110} y={200} width={860} height={860} rx={14} fill="#9bb4d6" opacity={0.1} /><path d="M150 260 L420 230 M150 300 L300 290" stroke="#fff" strokeWidth={5} opacity={0.14} />
  <Halo k="21" x={540} y={620} r={640} col="#cfe0ff" o={0.16} />
  <g fontFamily="Crimson" fontSize={44} fill="none" stroke="#efe8d8" strokeWidth={2.6} letterSpacing={3} textAnchor="middle" opacity={0.96}><text x={540} y={560} fill="#efe8d8" fillOpacity={0.9}>{MSG1.slice(0, n1)}</text><text x={540} y={680} fill="#efe8d8" fillOpacity={0.9}>{MSG2.slice(0, n2)}</text></g>
  {[0, 1, 2, 3].map(i => <Strand key={i} x={300 + i * 140} y={590 + i * 8} len={90 + 40 * sm(t, 1.4, 7)} t={t} seed={i} sway={10} w={3} op={0.8 * sm(t, 1.8, 3)} />)}
  {n2 >= 4 && [0, 1, 2, 3, 4].map(i => <Strand key={i} x={250 + i * 140} y={705} len={80 + 40 * sm(t, 4.2, 7)} t={t} seed={i + 9} sway={10} w={3} op={0.8} />)}</Cam></g>); };

// 22 · rambut putih bertambah setiap malam
export const C22: React.FC<P> = () => { const t = useT(), grow = sm(t, 0.4, 6.0); return (<g><Cam z={1.0 + t * 0.012}><Sky k="22" a="#04070f" b="#0f1e3a" c="#22406a" /><Stars t={t} /><Moon k="22" x={200} y={260} /><Hills c1="#0a1426" c2="#070d1a" />
  <Joglo x={560} y={FL - 10} s={1.0} t={t} col={NG} lit={1 - grow * 0.8} /><Palm x={940} y={FL} s={1.4} t={t} col={NG} /><Ground k="22" c1="#0a1224" c2="#03050a" />
  {Array.from({ length: 46 }, (_, i) => { const r = rnd(i + 13), sx = 120 + r * 840, L = (120 + rnd(i + 3) * 380) * grow; return <path key={i} d={`M${sx} ${FL + 6} q${30 * Math.sin(t * 0.8 + i)} ${-L * 0.4} ${(r - 0.5) * 140 + Math.sin(t + i) * 12} ${-L}`} stroke="#efe8d8" strokeWidth={2.6 + r * 2} fill="none" strokeLinecap="round" opacity={0.9} />; })}
  {Array.from({ length: 14 }, (_, i) => <Strand key={i} x={380 + i * 28} y={FL - 260 + (i % 3) * 20} len={200 * grow} t={t} seed={i} sway={26} w={3} op={0.8} />)}</Cam></g>); };

export const SCENES = [C0, C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13, C14, C15, C16, C17, C18, C19, C20, C21, C22];
export const SPAN: [number, number][] = [[0, 2.8], [2.8, 8.12], [8.12, 17.94], [17.94, 24.76], [24.76, 30.56], [30.56, 36.8], [36.8, 42.15], [42.15, 48.11], [48.11, 54.26], [54.26, 59.76], [59.76, 65.66], [65.66, 73.33], [73.33, 78.29], [78.29, 88.3], [88.3, 94.41], [94.41, 97.79], [97.79, 102.69], [102.69, 111.11], [111.11, 117.37], [117.37, 129.33], [129.33, 133.0], [133.0, 143.07], [143.07, 150.58]];
export const HARD = new Set([8, 9, 16, 18]);
