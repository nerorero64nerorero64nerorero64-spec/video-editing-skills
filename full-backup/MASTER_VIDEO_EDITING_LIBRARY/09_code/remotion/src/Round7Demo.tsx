import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {fonts} from './fonts';
import {Footage} from './components/Footage';
import {GlowDark} from './components/Backgrounds';
import {Card3D, Counter, DrawArrow, DrawCircle, DrawUnderline, LowerThird, Parallax} from './components/Motion';
import {ColorGrade, MusicBed, Sfx} from './components/Effects';

/** شاشة تطبيق وهمية (لتجربة البطاقة 3D والسهم) */
const AppMock: React.FC = () => (
  <AbsoluteFill style={{background: '#111318', padding: 50, fontFamily: fonts.sans, color: '#fff', gap: 30}}>
    <div style={{fontSize: 46, fontWeight: 800}}>Analytics</div>
    {[['Views', '128K'], ['Watch time', '74%'], ['Followers', '+3.2K']].map(([k, v]) => (
      <div key={k} style={{background: '#1c1f27', borderRadius: 24, padding: 34, display: 'flex', justifyContent: 'space-between', fontSize: 42}}><span style={{color: '#9aa'}}>{k}</span><b>{v}</b></div>
    ))}
    <div style={{marginTop: 'auto', background: '#f5d90a', color: '#111', borderRadius: 24, padding: 30, textAlign: 'center', fontSize: 44, fontWeight: 800}}>Export</div>
  </AbsoluteFill>
);

/** عرض الجولة 7 (16 ث): عدّاد ← دائرة وخط مرسوم ← بطاقة 3D + سهم ← Lower third ← Parallax */
export const Round7Demo: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <MusicBed speech={[]} baseDb={-10} />

    {/* عدّاد أرقام 0-3 ث */}
    <Sequence durationInFrames={90}>
      <GlowDark />
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
        <div style={{fontFamily: fonts.arabic, fontWeight: 800, fontSize: 70, color: '#aaa', direction: 'rtl'}}>تكلفة المونتير شهريًا</div>
        <Counter to={3150} prefix="$" color="#f5d90a" />
      </AbsoluteFill>
    </Sequence>
    <Sfx at={40} name="hit" />

    {/* دائرة + خط مرسوم باليد 3-6 ث */}
    <Sequence from={90} durationInFrames={90}>
      <AbsoluteFill style={{background: '#f4f1ea', justifyContent: 'center', alignItems: 'center', direction: 'rtl'}}>
        <div style={{fontFamily: fonts.arabic, fontWeight: 800, fontSize: 96, color: '#111', lineHeight: 1.5, textAlign: 'center'}}>أهم شيء في الإعلان<br />هو أول 3 ثواني</div>
      </AbsoluteFill>
      <Sequence from={15}><DrawCircle x={150} y={935} w={400} h={160} /></Sequence>
      <Sequence from={40}><DrawUnderline x={250} y={1120} w={580} /></Sequence>
    </Sequence>
    <Sfx at={105} name="pop" volume={0.6} />

    {/* بطاقة 3D + سهم يشير لزر 6-10 ث */}
    <Sequence from={180} durationInFrames={120}>
      <GlowDark glow="#5ec8ff" />
      <Card3D w={720} h={1180}><AppMock /></Card3D>
      <Sequence from={50}><DrawArrow from={[180, 360]} to={[430, 1390]} bend={-180} color="#f5d90a" /></Sequence>
    </Sequence>
    <Sfx at={180} name="whoosh" />

    {/* Lower third عربي فوق لقطة 10-13 ث */}
    <Sequence from={300} durationInFrames={90}>
      <ColorGrade grade="warmMuted"><Footage label="lower third" /></ColorGrade>
      <LowerThird name="محمد الغنام" title="مونتير فيديوهات قصيرة" rtl hold={70} />
    </Sequence>

    {/* Parallax من طبقات 13-16 ث */}
    <Sequence from={390} durationInFrames={90}>
      <Parallax distance={160} layers={[
        {depth: 0.3, node: <AbsoluteFill style={{background: 'linear-gradient(180deg,#0a1430,#5b34b0)'}} />},
        {depth: 0.8, node: <AbsoluteFill>{[...Array(14)].map((_, i) => <div key={i} style={{position: 'absolute', left: (i * 173) % 1400, top: (i * 337) % 1800, width: 90, height: 90, borderRadius: '50%', background: 'rgba(255,255,255,.12)'}} />)}</AbsoluteFill>},
        {depth: 1.6, node: <AbsoluteFill style={{justifyContent: "center", alignItems: "center"}}><div style={{fontFamily: fonts.display, fontSize: 260, color: '#fff'}}>DEPTH</div></AbsoluteFill>},
      ]} />
    </Sequence>
  </AbsoluteFill>
);
