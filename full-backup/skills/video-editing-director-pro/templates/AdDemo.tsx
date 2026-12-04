import React from 'react';
import {AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {WordCaptions, evenWords} from './captions/WordCaptions';
import {Footage} from './components/Footage';
import {GlowDark} from './components/Backgrounds';
import {CTA} from './components/Titles';
import {ColorGrade, Glitch, MusicBed, ProgressBar, Sfx, WhipIn, ZoomPunch} from './components/Effects';
import {fonts} from './fonts';

/** جملة عربية ضخمة (Hook) */
const ArabicStatement: React.FC<{lines: string[]; accentIndex?: number}> = ({lines, accentIndex = 0}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', direction: 'rtl'}}>
      {lines.map((l, i) => {
        const s = spring({frame: f - i * 6, fps, config: {stiffness: 320, damping: 30}});
        return <div key={i} style={{fontFamily: fonts.arabic, fontWeight: 800, fontSize: 150, lineHeight: 1.25, color: i === accentIndex ? '#f5d90a' : '#fff', opacity: s, transform: `scale(${interpolate(s, [0, 1], [1.4, 1])})`}}>{l}</div>;
      })}
    </AbsoluteFill>
  );
};

const Label: React.FC<{text: string; color: string}> = ({text, color}) => (
  <div style={{position: 'absolute', top: 170, right: 60, fontFamily: fonts.arabic, fontWeight: 800, fontSize: 64, color: '#111', background: color, padding: '4px 30px', borderRadius: 14}}>{text}</div>
);

const Feature: React.FC<{n: number; title: string; sub: string}> = ({n, title, sub}) => (
  <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', direction: 'rtl', gap: 10}}>
    <div style={{fontFamily: fonts.display, fontSize: 340, color: '#f5d90a', lineHeight: 1}}>{n}</div>
    <div style={{fontFamily: fonts.arabic, fontWeight: 800, fontSize: 110, color: '#fff'}}>{title}</div>
    <div style={{fontFamily: fonts.serif, fontStyle: 'italic', fontSize: 70, color: '#9fc0ff'}}>{sub}</div>
  </AbsoluteFill>
);

/**
 * إعلان تجريبي 20 ث بهيكل "قبل/بعد" + تصميم صوت كامل:
 * Hook (hit) ← قبل (باهت) ← riser + glitch ← بعد (تلوين + zoom punch + hit) ← 3 مزايا (whoosh) ← CTA (pop)
 * الموسيقى تنخفض 10 dB أثناء الكابشن (محاكاة الكلام).
 */
export const AdDemo: React.FC<{mySrc?: string}> = ({mySrc}) => {
  const speech: [number, number][] = [[95, 200], [270, 380], [540, 600]];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <MusicBed speech={speech} />

      {/* Hook 0-3 ث */}
      <Sequence durationInFrames={90}>
        <GlowDark />
        <ArabicStatement lines={['مونتاجك', 'ممل؟']} accentIndex={1} />
      </Sequence>
      <Sfx at={0} name="hit" volume={0.8} />
      <Sfx at={6} name="pop" />

      {/* قبل 3-7 ث: لقطة باهتة بدون مونتاج */}
      <Sequence from={90} durationInFrames={120}>
        <ColorGrade grade="flat"><Footage src={mySrc} zoom={false} label="قبل" /></ColorGrade>
        <Label text="قبل" color="#bbb" />
        <WordCaptions style="arabicBilingual" words={evenWords('لقطة عادية بدون أي مونتاج', 0.2, 0.6)} />
      </Sequence>
      <Sfx at={165} name="riser" volume={0.7} />

      {/* بعد 7-12 ث: glitch عند الدخول + تلوين سينمائي + zoom punch */}
      <Sequence from={210} durationInFrames={150}>
        <Glitch from={0} frames={8}>
          <ZoomPunch at={[60, 105]}>
            <ColorGrade grade="tealOrange" grain><Footage src={mySrc} label="بعد" /></ColorGrade>
          </ZoomPunch>
        </Glitch>
        <Label text="بعد" color="#f5d90a" />
        <WordCaptions style="arabicBilingual" words={evenWords('نفس اللقطة مع Color و Captions و Sound', 2, 0.45)} />
      </Sequence>
      <Sfx at={210} name="hit" />
      <Sfx at={270} name="pop" volume={0.7} />
      <Sfx at={315} name="pop" volume={0.7} />

      {/* 3 مزايا 12-18 ث، كل واحدة تدخل بـwhip + whoosh */}
      {[
        {n: 1, t: 'كابشن متحرك', s: 'word by word'},
        {n: 2, t: 'مؤثرات صوت', s: 'whoosh · pop · hit'},
        {n: 3, t: 'تلوين سينمائي', s: 'teal & orange'},
      ].map((it, i) => (
        <React.Fragment key={i}>
          <Sequence from={360 + i * 60} durationInFrames={60}>
            <GlowDark />
            <WhipIn dir={i % 2 ? -1 : 1}><Feature n={it.n} title={it.t} sub={it.s} /></WhipIn>
          </Sequence>
          <Sfx at={360 + i * 60} name="whoosh" />
        </React.Fragment>
      ))}

      {/* CTA 18-20 ث */}
      <Sequence from={540} durationInFrames={60}>
        <ColorGrade grade="tealOrange"><Footage src={mySrc} label="CTA" /></ColorGrade>
        <CTA word="EDIT" line="اكتب في التعليقات" rtl />
      </Sequence>
      <Sfx at={540} name="pop" />

      <ProgressBar />
    </AbsoluteFill>
  );
};
