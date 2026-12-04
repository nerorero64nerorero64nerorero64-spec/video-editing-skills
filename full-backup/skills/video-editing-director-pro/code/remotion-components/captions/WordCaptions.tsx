import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {fonts} from '../fonts';
import {palettes} from '../theme';
import {groupWords, Word} from './types';

export type CaptionStyle = 'pynkMono' | 'kevinSerif' | 'arabicBilingual' | 'glowBig';

const isLatin = (s: string) => /[A-Za-z]/.test(s) && !/[؀-ۿ]/.test(s);

// يدخل كل عنصر بحركة "pop" صغيرة
const usePop = (startSec: number) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: frame - startSec * fps, fps, config: {stiffness: 320, damping: 30, mass: 0.6}});
  return {scale: interpolate(s, [0, 1], [0.7, 1]), opacity: interpolate(s, [0, 0.4], [0, 1], {extrapolateRight: 'clamp'})};
};

const currentWord = (words: Word[], t: number) => words.find((w) => t >= w.start && t < w.end + 0.05);

/** 1) ستايل mr_pynk: كلمة واحدة، خط monospace صغير بحروف صغيرة، داخل صندوق أسود شفاف */
const PynkMono: React.FC<{words: Word[]; t: number}> = ({words, t}) => {
  const w = currentWord(words, t);
  const pop = usePop(w?.start ?? 0);
  if (!w) return null;
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 640}}>
      <div style={{fontFamily: fonts.mono, fontSize: 52, color: '#fff', textTransform: 'lowercase', background: 'rgba(0,0,0,0.72)', padding: '6px 18px', borderRadius: 6, transform: `scale(${pop.scale})`, opacity: pop.opacity}}>
        {w.text}
      </div>
    </AbsoluteFill>
  );
};

/** 2) ستايل kevinqvd: جملة أعلى يسار الشاشة، الكلام sans صغير، الكلمة المهمة serif مائل ضخم، لون ذهبي للتمييز */
const KevinSerif: React.FC<{words: Word[]; t: number}> = ({words, t}) => {
  const groups = groupWords(words, 6);
  const g = groups.find((gr) => t >= gr[0].start && t < gr[gr.length - 1].end + 0.25);
  if (!g) return null;
  return (
    <AbsoluteFill style={{padding: '170px 80px', alignItems: 'flex-start'}}>
      <div style={{display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', columnGap: 18, maxWidth: 900}}>
        {g.filter((w) => t >= w.start).map((w, i) => <KevinWord key={i} w={w} />)}
      </div>
    </AbsoluteFill>
  );
};
const KevinWord: React.FC<{w: Word}> = ({w}) => {
  const pop = usePop(w.start);
  const color = w.accent ? palettes.kevin.gold : '#fff';
  const base: React.CSSProperties = {color, opacity: pop.opacity, transform: `translateY(${(1 - pop.scale) * 60}px)`, textShadow: '0 4px 24px rgba(0,0,0,0.45)', display: 'inline-block'};
  return w.em ? (
    <span style={{...base, fontFamily: fonts.serif, fontStyle: 'italic', fontSize: 150, lineHeight: 1, width: '100%'}}>{w.text}</span>
  ) : (
    <span style={{...base, fontFamily: fonts.sans, fontWeight: 700, fontSize: 58}}>{w.text}</span>
  );
};

/** 3) ستايل abdallah.khraisat: كلمة واحدة بالأسفل، عربي عريض، والكلمة الإنجليزية serif مائل أزرق */
const ArabicBilingual: React.FC<{words: Word[]; t: number; light?: boolean}> = ({words, t, light}) => {
  const w = currentWord(words, t);
  const pop = usePop(w?.start ?? 0);
  if (!w) return null;
  const latin = isLatin(w.text);
  const style: React.CSSProperties = latin
    ? {fontFamily: fonts.serif, fontStyle: 'italic', fontSize: 110, color: palettes.abdallah.blue}
    : {fontFamily: fonts.arabic, fontWeight: 800, fontSize: 96, color: light ? '#111' : '#fff', direction: 'rtl'};
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 300}}>
      <div style={{...style, transform: `scale(${pop.scale})`, opacity: pop.opacity, textShadow: light ? 'none' : '0 4px 18px rgba(0,0,0,0.6)'}}>{w.text}</div>
    </AbsoluteFill>
  );
};

/** 4) ستايل raw.to.reel: كلمة واحدة عملاقة بحروف كبيرة، تدرج أزرق مع توهج */
const GlowBig: React.FC<{words: Word[]; t: number; maxWidth: number}> = ({words, t, maxWidth}) => {
  const w = currentWord(words, t);
  const pop = usePop(w?.start ?? 0);
  if (!w) return null;
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', paddingTop: 520}}>
      <div style={{fontFamily: fonts.display, fontSize: Math.min(190, maxWidth / (w.text.length * 0.5)), textTransform: 'uppercase', letterSpacing: 4,
        backgroundImage: 'linear-gradient(180deg,#e8f7ff 0%,#5ec8ff 55%,#1f6fd6 100%)', WebkitBackgroundClip: 'text', color: 'transparent',
        filter: `drop-shadow(0 0 22px ${palettes.rawToReel.glow}) drop-shadow(0 0 6px #fff)`, transform: `scale(${pop.scale})`, opacity: pop.opacity}}>
        {w.text}
      </div>
    </AbsoluteFill>
  );
};

/** مكوّن واحد لكل ستايلات الكابشن. offset = بداية الكابشن (بالثواني) داخل الـSequence */
export const WordCaptions: React.FC<{words: Word[]; style: CaptionStyle; light?: boolean; maxWidth?: number}> = ({words, style, light, maxWidth = 1000}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  if (style === 'pynkMono') return <PynkMono words={words} t={t} />;
  if (style === 'kevinSerif') return <KevinSerif words={words} t={t} />;
  if (style === 'arabicBilingual') return <ArabicBilingual words={words} t={t} light={light} />;
  return <GlowBig words={words} t={t} maxWidth={maxWidth} />;
};

/** أداة مساعدة: تحويل جملة إلى كلمات بتوقيت متساوٍ (للتجربة، أو عندما لا يتوفر تفريغ Whisper) */
export const evenWords = (sentence: string, start: number, wordSec = 0.35): Word[] =>
  sentence.split(/\s+/).filter(Boolean).map((raw, i) => {
    const em = raw.startsWith('*');
    const accent = raw.startsWith('^');
    const text = raw.replace(/^[*^]/, '');
    return {text, start: start + i * wordSec, end: start + (i + 1) * wordSec, em, accent};
  });
