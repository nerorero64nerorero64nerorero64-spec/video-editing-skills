import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

/**
 * تكبير مفاجئ (Zoom punch-in) على الكلمات المهمة بدل القطع. at = أرقام الإطارات داخل الـSequence.
 * يخفي القطعات القافزة ويعطي "ضربة" بصرية. ضع معه صوت pop أو hit.
 */
export const ZoomPunch: React.FC<{at: number[]; amount?: number; children: React.ReactNode}> = ({at, amount = 0.15, children}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  // كل ضربة ترفع التكبير وتبقى (مثل القص على لقطة أقرب)، مع ارتداد صغير
  const scale = at.reduce((acc, a) => acc + amount * spring({frame: f - a, fps, config: {stiffness: 260, damping: 22}}), 1);
  return <AbsoluteFill style={{transform: `scale(${scale})`}}>{children}</AbsoluteFill>;
};

/** دخول بسحب سريع (Whip pan) مع ضبابية حركة. dir: 1 من اليمين، -1 من اليسار */
export const WhipIn: React.FC<{frames?: number; dir?: 1 | -1; children: React.ReactNode}> = ({frames = 8, dir = 1, children}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, frames], [1, 0], {extrapolateRight: 'clamp', easing: (t) => 1 - Math.pow(1 - t, 3)});
  return <AbsoluteFill style={{transform: `translateX(${dir * p * 1080}px)`, filter: `blur(${p * 40}px)`}}>{children}</AbsoluteFill>;
};

/** خروج بسحب سريع في آخر إطارات المشهد. total = مدة المشهد بالإطارات */
export const WhipOut: React.FC<{total: number; frames?: number; dir?: 1 | -1; children: React.ReactNode}> = ({total, frames = 8, dir = -1, children}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [total - frames, total], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: (t) => t * t * t});
  return <AbsoluteFill style={{transform: `translateX(${dir * p * 1080}px)`, filter: `blur(${p * 40}px)`}}>{children}</AbsoluteFill>;
};

/** Glitch / انقسام RGB لعدد قليل من الإطارات (للمحتوى التقني). from/frames داخل الـSequence */
export const Glitch: React.FC<{from: number; frames?: number; children: React.ReactNode}> = ({from, frames = 8, children}) => {
  const f = useCurrentFrame();
  const on = f >= from && f < from + frames;
  if (!on) return <AbsoluteFill>{children}</AbsoluteFill>;
  const dx = (random(`g${f}`) - 0.5) * 60;
  const slice = random(`s${f}`) * 1700;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{transform: `translateX(${dx}px)`, filter: 'url(#none) saturate(2)', opacity: 1}}>{children}</AbsoluteFill>
      <AbsoluteFill style={{mixBlendMode: 'screen', opacity: 0.7, transform: `translateX(${-dx * 0.6}px)`, filter: 'sepia(1) saturate(8) hue-rotate(-50deg)'}}>{children}</AbsoluteFill>
      <AbsoluteFill style={{mixBlendMode: 'screen', opacity: 0.7, transform: `translateX(${dx * 0.6}px)`, filter: 'sepia(1) saturate(8) hue-rotate(160deg)'}}>{children}</AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: slice, height: 90, background: 'rgba(255,255,255,.15)', transform: `translateX(${dx * 2}px)`}} />
    </AbsoluteFill>
  );
};

export type Grade = 'none' | 'flat' | 'warmMuted' | 'tealOrange' | 'coolTech';
/**
 * تلوين (Color grade) بفلاتر CSS + طبقة soft-light. استعمل تلوينًا واحدًا للفيديو كله.
 * flat = شكل "قبل" الباهت | warmMuted = kevinqvd/mr_pynk | tealOrange = سينمائي | coolTech = raw.to.reel
 */
export const ColorGrade: React.FC<{grade: Grade; grain?: boolean; children: React.ReactNode}> = ({grade, grain, children}) => {
  const f = useCurrentFrame();
  const filters: Record<Grade, string> = {
    none: 'none',
    flat: 'saturate(0.35) contrast(0.8) brightness(1.08)',
    warmMuted: 'saturate(0.75) sepia(0.18) contrast(1.06)',
    tealOrange: 'saturate(0.95) contrast(1.12)',
    coolTech: 'saturate(0.8) contrast(1.08) brightness(0.95)',
  };
  const overlay: Partial<Record<Grade, string>> = {
    tealOrange: 'linear-gradient(180deg, rgba(255,140,60,.35) 0%, rgba(0,110,130,.45) 100%)',
    coolTech: 'linear-gradient(180deg, rgba(60,90,255,.35) 0%, rgba(120,60,200,.35) 100%)',
    warmMuted: 'linear-gradient(180deg, rgba(255,190,120,.18) 0%, rgba(40,30,20,.2) 100%)',
  };
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{filter: filters[grade]}}>{children}</AbsoluteFill>
      {overlay[grade] ? <AbsoluteFill style={{background: overlay[grade], mixBlendMode: 'soft-light'}} /> : null}
      {grain ? (
        <AbsoluteFill style={{opacity: 0.12, mixBlendMode: 'overlay'}}>
          <svg width="100%" height="100%"><filter id={`n${f}`}><feTurbulence type="fractalNoise" baseFrequency="0.9" seed={f % 50} /></filter><rect width="100%" height="100%" filter={`url(#n${f})`} /></svg>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};

/** شريط تقدم أعلى الشاشة: يحفز المشاهد يكمل للنهاية */
export const ProgressBar: React.FC<{color?: string}> = ({color = '#f5d90a'}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  return <div style={{position: 'absolute', top: 0, left: 0, height: 10, width: `${(f / durationInFrames) * 100}%`, background: color, boxShadow: `0 0 12px ${color}`}} />;
};

/** دليل المنطقة الآمنة (للمعاينة فقط): الأحمر = تغطيه أزرار تيك توك/ريلز. لا تضع نصًا فيه */
export const SafeZoneGuide: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: '15%', background: 'rgba(255,0,0,.25)'}} />
    <div style={{position: 'absolute', top: 0, right: 0, bottom: 0, width: 140, background: 'rgba(255,0,0,.2)'}} />
    <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 130, background: 'rgba(255,0,0,.15)'}} />
  </AbsoluteFill>
);

/** مؤثر صوتي في إطار محدد. name: whoosh | pop | hit | riser (ملفات في public/sfx) */
export const Sfx: React.FC<{at: number; name: 'whoosh' | 'pop' | 'hit' | 'riser'; volume?: number}> = ({at, name, volume = 1}) => (
  <Sequence from={at} layout="none"><Audio src={staticFile(`sfx/${name}.wav`)} volume={volume} /></Sequence>
);

/**
 * موسيقى خلفية مع Ducking: تنخفض تلقائيًا أثناء الكلام.
 * speech = فترات الكلام بالإطارات [[بداية, نهاية], ...]. duckDb = كم تنخفض (6-12 dB موصى به).
 */
export const MusicBed: React.FC<{src?: string; speech: [number, number][]; baseDb?: number; duckDb?: number}> = ({src = 'sfx/music-bed.wav', speech, baseDb = -8, duckDb = 10}) => {
  const {fps} = useVideoConfig();
  const attack = Math.round(0.06 * fps), release = Math.round(0.4 * fps);
  const volumeAt = (f: number) => {
    let duck = 0;
    for (const [s, e] of speech) {
      const d = f < s ? interpolate(f, [s - attack, s], [0, 1], {extrapolateLeft: 'clamp'}) : f <= e ? 1 : interpolate(f, [e, e + release], [1, 0], {extrapolateRight: 'clamp'});
      duck = Math.max(duck, d);
    }
    const db = baseDb - duck * duckDb;
    return Math.pow(10, db / 20);
  };
  return <Audio src={staticFile(src)} volume={volumeAt} />;
};
