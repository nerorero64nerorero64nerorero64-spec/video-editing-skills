import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {fonts} from '../fonts';

/** عنوان سلسلة بخط LED/بكسل + سطر مائل بتحديد بنفسجي (mr_pynk "SKILL of the week") */
export const SeriesTitle: React.FC<{title: string; sub: string; color?: string}> = ({title, sub, color = '#e8743b'}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {stiffness: 170, damping: 26}});
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 140}}>
      <div style={{fontFamily: fonts.pixel, fontWeight: 700, fontSize: 200, color, textShadow: `0 0 20px ${color}aa`, transform: `scale(${s})`}}>{title}</div>
      <div style={{fontFamily: fonts.serif, fontStyle: 'italic', fontSize: 84, color: '#fff', padding: '0 18px', marginTop: -20,
        background: f > 15 ? 'rgba(124,92,255,.55)' : 'transparent', outline: f > 15 ? '3px solid #8b6cff' : 'none'}}>{sub}</div>
    </AbsoluteFill>
  );
};

/** نص ضخم بملء الشاشة على خلفية سوداء: سطر ملون + أسطر بيضاء (kevin "zero editing experience.") */
export const BigStatement: React.FC<{accent: string; rest: string[]; accentColor?: string}> = ({accent, rest, accentColor = '#d9b77c'}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: '#0d0d0f', justifyContent: 'center', alignItems: 'center', fontFamily: fonts.sans, fontWeight: 800, lineHeight: 1.05}}>
      {[accent, ...rest].map((line, i) => {
        const s = spring({frame: f - i * 5, fps, config: {stiffness: 170, damping: 26}});
        return <div key={i} style={{fontSize: 150, color: i === 0 ? accentColor : '#fff', opacity: s, transform: `translateY(${interpolate(s, [0, 1], [50, 0])}px)`}}>{line}</div>;
      })}
    </AbsoluteFill>
  );
};

/** شارة مرقمة صفراء (abdallah "PROMPT 1") + صندوق نص يُكتب حرفًا حرفًا مع سطر مميز بالأصفر */
export const PromptCard: React.FC<{n: number; label: string; text: string; highlight?: string}> = ({n, label, text, highlight}) => {
  const f = useCurrentFrame();
  const chars = Math.floor(interpolate(f, [8, 8 + text.length * 0.6], [0, text.length], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}));
  const shown = text.slice(0, chars);
  return (
    <AbsoluteFill style={{justifyContent: 'center', padding: 60}}>
      <div style={{background: '#161616', border: '2px solid #2a2a2a', borderRadius: 28, padding: 44, fontFamily: fonts.mono, color: '#ddd', fontSize: 38, lineHeight: 1.45}}>
        <div style={{display: 'flex', gap: 16, alignItems: 'center', marginBottom: 24}}>
          <span style={{background: '#f5d90a', color: '#111', fontWeight: 800, fontFamily: fonts.sans, padding: '6px 16px', borderRadius: 20, fontSize: 28}}>PROMPT {n}</span>
          <span style={{color: '#888', fontSize: 28}}>{label}</span>
        </div>
        {shown}
        <span style={{opacity: f % 30 < 15 ? 1 : 0}}>▍</span>
        {highlight && chars >= text.length ? (
          <div style={{marginTop: 20, background: '#f5d90a', color: '#111', fontWeight: 800, padding: '6px 12px', display: 'inline-block'}}>{highlight}</div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

/** CTA: كلمة واحدة ضخمة + سطر عربي أو إنجليزي تحتها (abdallah "EDITOR", kevin "EDIT") */
export const CTA: React.FC<{word: string; line: string; rtl?: boolean}> = ({word, line, rtl}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {stiffness: 120, damping: 24}});
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 420}}>
      <div style={{fontFamily: fonts.serif, fontStyle: 'italic', fontSize: 210, color: '#fff', transform: `scale(${s})`, textShadow: '0 8px 40px rgba(0,0,0,.6)'}}>{word}</div>
      <div style={{fontFamily: rtl ? fonts.arabic : fonts.sans, fontWeight: 800, fontSize: 60, color: '#fff', direction: rtl ? 'rtl' : 'ltr', opacity: interpolate(f, [8, 16], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>{line}</div>
    </AbsoluteFill>
  );
};
