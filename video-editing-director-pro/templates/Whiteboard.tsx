// قالب سبورة طبية (write-on): الرسم يُخطّ بالقلم (strokeDashoffset مع pathLength=1)، والنص العربي يظهر كلمات كاملة (لا رسم حروف: يكسر الاتصال).
// ترتيب الكشف (edit-master/hermes): العقد ← الوصلات ← الأسماء؛ العنصر النشط كامل والباقي 0.35؛ ثبات كل خطوة 0.5–1.5 ث.
// الخطوات props: كل خطوة {at, paths[], label, color}. المحتوى الافتراضي: آلية أوميبرازول من نشرة DailyMed (12.1):
// تثبيط H+/K+-ATPase (مضخة البروتون) في الخلية الجدارية = آخر خطوة في إفراز الحمض.
import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Sfx, MusicBed} from './components/Effects';
import {fonts} from './fonts';

export type WBStep = {at: number; dur?: number; paths: string[]; label?: string; lx?: number; ly?: number; color?: string; width?: number; ltr?: string};
export type WhiteboardProps = {title: string; steps: WBStep[]; takeaway: string; source: string; ink: string; accent: string};

const C = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const SETTLE = {stiffness: 170, damping: 26};
const ar: React.CSSProperties = {fontFamily: fonts.arabic, direction: 'rtl', fontWeight: 800, lineHeight: 1.3};
export const WB_FRAMES = 390; // 13 ث

const INK = '#1d2430';
const ACID = '#e2336b';
const DRUG = '#12a7a2';
export const WB_DEFAULTS: WhiteboardProps = {
  title: 'ليش أوميبرازول يقلل الحموضة؟',
  ink: INK,
  accent: DRUG,
  steps: [
    // 1) الخلية الجدارية (عقدة)
    {at: 30, dur: 40, paths: ['M190 760 C190 600 330 560 540 560 C750 560 890 600 890 760 L890 1120 C890 1230 780 1270 540 1270 C300 1270 190 1230 190 1120 Z'], label: 'الخلية الجدارية', lx: 540, ly: 1320, width: 8},
    // 2) المضخة (عقدة) على الغشاء العلوي
    {at: 90, dur: 25, paths: ['M480 600 a60 60 0 1 0 120 0 a60 60 0 1 0 -120 0'], label: 'مضخة البروتون', lx: 300, ly: 690, color: ACID, width: 10},
    // 3) الحمض يخرج (وصلات: أسهم)
    {at: 140, dur: 30, paths: ['M540 530 L540 380', 'M515 410 L540 375 L565 410', 'M470 520 L400 400', 'M395 440 L398 395 L440 410', 'M610 520 L680 400', 'M640 410 L682 395 L685 440'], label: 'حمض', ltr: 'H+', lx: 540, ly: 330, color: ACID, width: 8},
    // 4) الدواء يصل ويرتبط (عقدة جديدة بلون الدواء)
    {at: 210, dur: 30, paths: ['M540 1000 L540 690', 'M515 720 L540 685 L565 720', 'M500 1040 l40 -40 l40 40 l-40 40 Z'], label: 'أوميبرازول', lx: 540, ly: 1130, color: DRUG, width: 9},
    // 5) إيقاف المضخة (علامة X)
    {at: 265, dur: 18, paths: ['M470 530 L610 670', 'M610 530 L470 670'], color: INK, width: 14},
  ],
  takeaway: 'المضخة توقفت = حمض أقل',
  source: 'المصدر: نشرة أوميبرازول (DailyMed 12.1)',
};

/** مسار يُخطّ بالقلم مع رأس قلم صغير في آخره (القلم = دائرة على نهاية الخط بالتقريب عبر dashoffset) */
const Stroke: React.FC<{d: string; p: number; color: string; width: number; dim: number}> = ({d, p, color, width, dim}) => (
  <path d={d} pathLength={1} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={1} strokeDashoffset={1 - p} opacity={p > 0 ? dim : 0} />
);

export const Whiteboard: React.FC<Partial<WhiteboardProps>> = (props) => {
  const P = {...WB_DEFAULTS, ...props};
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const last = P.steps[P.steps.length - 1];
  const doneAt = last.at + (last.dur ?? 30);
  // الخطوة النشطة = آخر خطوة بدأت؛ قبل النهاية الكل يرجع كامل
  const active = P.steps.reduce((a, s, i) => (f >= s.at ? i : a), -1);
  const allOn = f > doneAt + 20;
  const t = spring({frame: f, fps, config: SETTLE});
  const k = spring({frame: f - doneAt - 25, fps, config: SETTLE});
  // دفع كاميرا خفيف يتبع الخطوة النشطة (ورقة السبورة تتحرك، لا قطع)
  const zoom = interpolate(f, [0, WB_FRAMES], [1, 1.08], {...C, easing: Easing.inOut(Easing.cubic)});
  return (
    <AbsoluteFill style={{background: '#fbfaf6'}}>
      {/* ملمس ورق: خطوط شبكة خفيفة */}
      <AbsoluteFill style={{backgroundImage: 'linear-gradient(#ece9e0 2px, transparent 2px), linear-gradient(90deg, #ece9e0 2px, transparent 2px)', backgroundSize: '90px 90px', opacity: 0.6}} />
      <div style={{...ar, position: 'absolute', top: 150, width: '100%', textAlign: 'center', fontSize: 66, color: P.ink, opacity: t, transform: `translateY(${(1 - t) * 30}px)`}}>{P.title}</div>
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: '50% 45%'}}>
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', top: 140}}>
          {P.steps.map((s, i) => {
            const n = s.paths.length;
            const dur = s.dur ?? 30;
            const dim = allOn || i === active ? 1 : 0.35;
            return (
              <g key={i}>
                {s.paths.map((d, j) => {
                  const a = s.at + (j * dur) / n;
                  const p = interpolate(f, [a, a + dur / n], [0, 1], {...C, easing: Easing.inOut(Easing.quad)});
                  return <Stroke key={j} d={d} p={p} color={s.color ?? P.ink} width={s.width ?? 8} dim={dim} />;
                })}
              </g>
            );
          })}
        </svg>
        {P.steps.map((s, i) => {
          if (!s.label) return null;
          const ls = spring({frame: f - s.at - (s.dur ?? 30) + 4, fps, config: SETTLE});
          const dim = allOn || i === active ? 1 : 0.35;
          return (
            <div key={i} style={{...ar, position: 'absolute', left: (s.lx ?? 540) - 300, top: (s.ly ?? 0) + 140 - 40, width: 600, textAlign: 'center', fontSize: 50, color: s.color ?? P.ink, opacity: ls * dim, transform: `translateY(${(1 - ls) * 20}px)`}}>
              {s.label}{s.ltr ? <span style={{direction: 'ltr', unicodeBidi: 'isolate', marginRight: 14}}>{s.ltr}</span> : null}
            </div>
          );
        })}
      </AbsoluteFill>
      <div style={{...ar, position: 'absolute', top: 1560, width: '100%', textAlign: 'center', opacity: k}}>
        <span style={{fontSize: 64, color: '#fff', background: P.accent, padding: '12px 36px', borderRadius: 20, display: 'inline-block', transform: `scale(${0.9 + 0.1 * k})`}}>{P.takeaway}</span>
        <div style={{fontSize: 28, color: '#6b7280', fontWeight: 700, marginTop: 22}}>{P.source}</div>
      </div>
      {P.steps.map((s, i) => <Sfx key={i} at={s.at} name={i === P.steps.length - 1 ? 'hit' : 'pop'} volume={0.45} />)}
      <Sfx at={doneAt + 25} name="whoosh" volume={0.5} />
      <MusicBed speech={[]} baseDb={-14} />
    </AbsoluteFill>
  );
};
