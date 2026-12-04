// ديمو v1.8: 6 خلفيات متحركة بالكود + رسم يدوي بقلم يتبع الخط.
import React from 'react';
import {AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {MeshGradient, Aurora, DotGrid, FloatingCells, LightRays, Paper, Grain, BgIn} from './components/MotionBackgrounds';
import {DrawPath} from './components/HandDrawn';
import {Sfx, MusicBed} from './components/Effects';
import {fonts} from './fonts';

const SEG = 50;
const BGS: [string, React.ReactNode, string][] = [
  ['تدرج شبكي متحرك', <MeshGradient />, '#fff'],
  ['شفق قطبي', <Aurora />, '#fff'],
  ['نقاط بعمق', <DotGrid />, '#fff'],
  ['خلايا عائمة (طبي)', <FloatingCells />, '#fff'],
  ['أشعة ضوء', <LightRays />, '#fff'],
  ['ورق وسبورة', <Paper />, '#1d2430'],
];
const DRAW = 150;
export const BG_DEMO_FRAMES = BGS.length * SEG + DRAW;

const Label: React.FC<{t: string; color: string; n: number}> = ({t, color, n}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - 3, fps, config: {stiffness: 170, damping: 26}});
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', fontFamily: fonts.arabic, direction: 'rtl', fontWeight: 800}}>
      <div style={{fontSize: 40, color, opacity: 0.7 * s, direction: 'ltr'}}>{n} / 6</div>
      <div style={{fontSize: 96, color, opacity: s, transform: `translateY(${(1 - s) * 40}px)`, textShadow: color === '#fff' ? '0 6px 30px rgba(0,0,0,.4)' : 'none'}}>{t}</div>
    </AbsoluteFill>
  );
};

const DrawScene: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = spring({frame: f - 100, fps, config: {stiffness: 170, damping: 26}});
  return (
    <AbsoluteFill>
      <Paper />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
        <DrawPath id="pill" d="M300 760 a150 150 0 0 1 150 -150 h180 a150 150 0 0 1 0 300 h-180 a150 150 0 0 1 -150 -150 Z" from={8} dur={40} width={10} fill="#12a7a233" color="#12a7a2" />
        <DrawPath id="mid" d="M540 612 L540 908" from={50} dur={12} width={10} color="#12a7a2" />
        <DrawPath id="heart" d="M540 1460 C 300 1300 300 1140 420 1120 C 490 1110 530 1160 540 1190 C 550 1160 590 1110 660 1120 C 780 1140 780 1300 540 1460 Z" from={66} dur={42} width={10} fill="#e2336b33" color="#e2336b" />
      </svg>
      <div style={{position: 'absolute', top: 260, width: '100%', textAlign: 'center', fontFamily: fonts.arabic, direction: 'rtl', fontWeight: 800, fontSize: 80, color: '#1d2430'}}>رسم يدوي بالكود</div>
      <div style={{position: 'absolute', top: 1560, width: '100%', textAlign: 'center', fontFamily: fonts.arabic, direction: 'rtl', fontWeight: 700, fontSize: 44, color: '#4b5563', opacity: t, transform: `translateY(${(1 - t) * 20}px)`}}>خط مهتز ← قلم يتبع الرسم ← تلوين</div>
    </AbsoluteFill>
  );
};

export const BgDemo: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    {BGS.map(([t, bg, c], i) => (
      <Sequence key={i} from={i * SEG} durationInFrames={SEG}>
        <BgIn frames={8}>{bg}</BgIn>
        <Grain opacity={0.06} />
        <Label t={t} color={c} n={i + 1} />
      </Sequence>
    ))}
    <Sequence from={BGS.length * SEG} durationInFrames={DRAW}><DrawScene /></Sequence>
    {BGS.map((_, i) => <Sfx key={i} at={i * SEG + 2} name="whoosh" volume={0.45} />)}
    <Sfx at={BGS.length * SEG + 8} name="pop" volume={0.5} />
    <Sfx at={BGS.length * SEG + 66} name="pop" volume={0.5} />
    <MusicBed speech={[]} baseDb={-12} />
  </AbsoluteFill>
);
