import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {fonts} from './fonts';
import {Footage} from './components/Footage';
import {GlowDark} from './components/Backgrounds';
import {KaraokeCaptions} from './captions/KaraokeCaptions';
import {evenWords} from './captions/WordCaptions';
import {KineticText} from './components/Kinetic';
import {SpeedRamp} from './components/SpeedRamp';
import {ColorGrade, MusicBed, Sfx} from './components/Effects';

/** مقارنة خطوط الكابشن العربية على نفس الجملة */
const FontCompare: React.FC = () => {
  const list: [string, string][] = [
    ['Cairo', fonts.arabic], ['Tajawal', fonts.tajawal], ['IBM Plex Sans Arabic', fonts.plexArabic], ['Readex Pro', fonts.readex], ['Almarai', fonts.almarai],
  ];
  return (
    <AbsoluteFill style={{background: '#0d0d0f', justifyContent: 'center', padding: 60, gap: 34}}>
      {list.map(([n, f]) => (
        <div key={n} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #222', paddingBottom: 18}}>
          <span style={{fontFamily: fonts.mono, fontSize: 30, color: '#888'}}>{n}</span>
          <span style={{fontFamily: f, fontWeight: 800, fontSize: 70, color: '#fff', direction: 'rtl', whiteSpace: 'nowrap'}}>كيف تسوي مونتاج 2026</span>
        </div>
      ))}
    </AbsoluteFill>
  );
};

const RampLabel: React.FC = () => {
  const f = useCurrentFrame();
  const label = f < 30 ? '1x' : f < 45 ? '2x' : f < 60 ? '4x' : f < 75 ? '2x' : f < 120 ? '0.5x' : '1x';
  return <div style={{position: 'absolute', top: 150, width: '100%', textAlign: 'center', fontFamily: fonts.display, fontSize: 160, color: '#f5d90a', textShadow: '0 6px 30px #000'}}>{label}</div>;
};

/**
 * عرض الجولة الثالثة (16 ث): مقارنة خطوط عربية ← كابشن كاريوكي عربي ← Kinetic typography ← Speed ramp
 */
export const Round3Demo: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <MusicBed speech={[[90, 240]]} />
    <Sequence durationInFrames={90}><FontCompare /></Sequence>

    <Sequence from={90} durationInFrames={150}>
      <ColorGrade grade="warmMuted"><Footage label="karaoke captions" /></ColorGrade>
      <KaraokeCaptions words={evenWords('هذا أشهر ستايل كابشن في الإعلانات الكلمة تنور وقت تنطقها', 0.1, 0.42)} />
    </Sequence>

    <Sequence from={240} durationInFrames={120}>
      <GlowDark />
      <Sequence durationInFrames={60}>
        <KineticText lines={[{text: 'توقف', type: 'scaleSlam', color: '#f5d90a', size: 230}, {text: 'عن التمرير', type: 'maskUp'}, {text: 'لحظة', type: 'slideSide', size: 110}]} />
      </Sequence>
      <Sequence from={60} durationInFrames={60}>
        <KineticText lines={[{text: 'KINETIC', type: 'stretch', size: 170}, {text: 'typography', type: 'maskUp', font: fonts.serif, italic: true, color: '#d9b77c', size: 170}]} />
      </Sequence>
    </Sequence>
    <Sfx at={240} name="hit" />
    <Sfx at={300} name="whoosh" />

    <Sequence from={360} durationInFrames={150}>
      <SpeedRamp src="ramp-test.mp4" steps={[{frames: 30, rate: 1}, {frames: 15, rate: 2}, {frames: 15, rate: 4}, {frames: 15, rate: 2}, {frames: 45, rate: 0.5}, {frames: 30, rate: 1}]} />
      <RampLabel />
    </Sequence>
    <Sfx at={390} name="whoosh" />
  </AbsoluteFill>
);
