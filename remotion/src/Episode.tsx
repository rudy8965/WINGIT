import React from 'react';
import { AbsoluteFill, Audio, Easing, Sequence, OffthreadVideo, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

export type Cue = { start: number; end: number; lines: string[]; speaker: string | null; dialog: boolean };
export type Scene = { file: string; start: number; end: number; dialog: boolean };
export type EpisodeData = { fps: number; width: number; height: number; duration: number; audio: string | null; series: string | null; handle: string | null;
  endCard: { title: string; note: string | null; secs: number } | null; scenes: Scene[]; cues: Cue[] };

const CREAM = '#f3e9d2', AMBER = '#e8b25c', TAN = '#c9b48c';
const XFADE = 0.35; // detik crossfade antarscene
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));

const fonts = `
@font-face{font-family:'Crimson';src:url(${staticFile('fonts/CrimsonText-Regular.ttf')});}
@font-face{font-family:'Fira';src:url(${staticFile('fonts/FiraSans-Medium.ttf')});}`;

// Satu scene: klip tanpa overlay + crossfade masuk + punch-in perlahan (lebih kuat saat dialog = rasa close-up).
const SceneClip: React.FC<{ s: Scene; i: number; fps: number }> = ({ s, i, fps }) => {
  const f = useCurrentFrame(), dur = (s.end - s.start) * fps, x = Math.round(XFADE * fps);
  const op = i === 0 ? 1 : interpolate(f, [0, x], [0, 1], { extrapolateRight: 'clamp' });
  const z = interpolate(f, [0, dur], [1, s.dialog ? 1.12 : 1.05], { easing: Easing.inOut(Easing.quad), extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ opacity: op }}>
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: '50% 45%' }}>
        <OffthreadVideo src={staticFile(s.file)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} muted />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Subtitle: React.FC<{ c: Cue; t: number; W: number; H: number }> = ({ c, t, W, H }) => {
  const a = clamp((t - c.start) / 0.25, 0, 1) * clamp((c.end - t) / 0.25, 0, 1);
  if (a <= 0.004) return null;
  const size = Math.round(W * 0.034), color = c.dialog ? AMBER : CREAM, y = H * 0.737;
  return (
    <div style={{ position: 'absolute', left: 0, width: W, top: y - size * 1.2, textAlign: 'center', opacity: a }}>
      {c.speaker && <div style={{ fontFamily: 'Crimson', fontSize: size * 0.5, letterSpacing: size * 0.12, color: AMBER, marginBottom: size * 0.35 }}>{c.speaker.toUpperCase()}</div>}
      {c.lines.map((l, k) => <div key={k} style={{ fontFamily: 'Fira', fontSize: size, lineHeight: 1.28, color, textShadow: '0 2px 3px rgba(0,0,0,.45)' }}>{l}</div>)}
    </div>
  );
};

export const Episode: React.FC<{ data: EpisodeData }> = ({ data }) => {
  const f = useCurrentFrame(), { fps, width: W, height: H } = useVideoConfig(), t = f / fps, mainDur = data.duration;
  const cue = data.cues.find((c) => t >= c.start && t < c.end);
  const right = Math.floor(t / 9) % 2 === 1;
  return (
    <AbsoluteFill style={{ background: '#050302' }}>
      <style>{fonts}</style>
      {data.scenes.map((s, i) => (
        <Sequence key={i} from={Math.round(s.start * fps)} durationInFrames={Math.round((s.end - s.start) * fps) + (i < data.scenes.length - 1 ? Math.round(XFADE * fps) : 0)}>
          <SceneClip s={s} i={i} fps={fps} />
        </Sequence>
      ))}
      {t < mainDur && <>
        {data.series && <div style={{ position: 'absolute', top: H * 0.055, width: W, textAlign: 'center', fontFamily: 'Crimson', fontSize: W * 0.024, letterSpacing: W * 0.0048, color: TAN, opacity: 0.62 }}>{data.series.toUpperCase()}</div>}
        {data.handle && <div style={{ position: 'absolute', top: H * 0.055 + W * 0.05, [right ? 'right' : 'left']: W * 0.04, fontFamily: 'Fira', fontSize: W * 0.028, color: '#fff', opacity: 0.34 }}>{data.handle}</div>}
        {cue && <Subtitle c={cue} t={t} W={W} H={H} />}
        <svg width={W} height={H} style={{ position: 'absolute', inset: 0, mixBlendMode: 'overlay', opacity: 0.18, pointerEvents: 'none' }}>
          <filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed={f % 24} /><feColorMatrix type="saturate" values="0" /></filter>
          <rect width={W} height={H} filter="url(#g)" />
        </svg>
      </>}
      {data.endCard && t >= mainDur && (
        <AbsoluteFill style={{ background: '#050302', justifyContent: 'center', alignItems: 'center', opacity: clamp((t - mainDur) / 0.6, 0, 1) }}>
          <div style={{ fontFamily: 'Crimson', fontSize: W * 0.058, color: CREAM }}>{data.endCard.title}</div>
          {data.endCard.note && <div style={{ fontFamily: 'Crimson', fontSize: W * 0.021, letterSpacing: W * 0.0021, color: TAN, opacity: 0.8, marginTop: W * 0.02 }}>{data.endCard.note.toUpperCase()}</div>}
          {data.handle && <div style={{ fontFamily: 'Crimson', fontSize: W * 0.032, color: CREAM, opacity: 0.9, marginTop: W * 0.04 }}>{data.handle}</div>}
        </AbsoluteFill>
      )}
      {data.audio && <Audio src={staticFile(data.audio)} />}
    </AbsoluteFill>
  );
};
