import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {fonts} from '../fonts';

/**
 * مبادئ الحركة المستخدمة هنا:
 * - Ease-out للدخول (يبدأ سريع ويهدأ)، Ease-in للخروج، ولا شيء خطي (linear) إلا الدوران المستمر.
 * - Overshoot: الحركة تتجاوز الهدف قليلًا ثم ترجع (spring بـdamping منخفض) = حيوية.
 * - Stagger: العناصر تدخل واحدًا بعد الآخر بفارق 3-6 إطارات.
 * - مدة الحركة: 8-15 إطار (0.3-0.5 ث) للعناصر الصغيرة، 15-25 للكبيرة.
 */
export const EASE = {
  out: Easing.bezier(0.16, 1, 0.3, 1), // "expo out": أكثر منحنى مستخدم في الموشن الحديث
  inOut: Easing.bezier(0.65, 0, 0.35, 1),
  in: Easing.bezier(0.7, 0, 0.84, 0),
};

/** عدّاد أرقام يتصاعد (مثل $3,150 أو 100K مشاهدة). يبطئ في النهاية (ease-out) */
export const Counter: React.FC<{to: number; from?: number; frames?: number; prefix?: string; suffix?: string; size?: number; color?: string; decimals?: number}> = ({
  to, from = 0, frames = 40, prefix = '', suffix = '', size = 220, color = '#fff', decimals = 0,
}) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [0, frames], [from, to], {extrapolateRight: 'clamp', easing: EASE.out});
  const done = f >= frames;
  const {fps} = useVideoConfig();
  const bump = spring({frame: f - frames, fps, config: {damping: 8, stiffness: 300}});
  return (
    <div style={{fontFamily: fonts.display, fontSize: size, color, fontVariantNumeric: 'tabular-nums', transform: `scale(${done ? interpolate(bump, [0, 1], [1.15, 1]) : 1})`}}>
      {prefix}{v.toLocaleString('en-US', {minimumFractionDigits: decimals, maximumFractionDigits: decimals})}{suffix}
    </div>
  );
};

/** دائرة مرسومة باليد حول شيء (stroke يترسم). x,y,w,h بالبكسل */
export const DrawCircle: React.FC<{x: number; y: number; w: number; h: number; color?: string; frames?: number; stroke?: number}> = ({x, y, w, h, color = '#ff3b3b', frames = 18, stroke = 10}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, frames], [0, 1], {extrapolateRight: 'clamp', easing: EASE.out});
  // بيضاوي غير مكتمل قليلًا يتداخل مع نفسه = إحساس "مرسوم باليد"
  const d = `M ${w * 0.15} ${h * 0.2} C ${w * 0.5} ${-h * 0.15}, ${w * 1.08} ${h * 0.05}, ${w * 0.98} ${h * 0.55} C ${w * 0.9} ${h * 1.05}, ${w * 0.1} ${h * 1.05}, ${w * 0.02} ${h * 0.55} C ${-w * 0.03} ${h * 0.25}, ${w * 0.3} ${h * 0.02}, ${w * 0.62} ${h * 0.06}`;
  const L = (w + h) * 2.2;
  return (
    <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible'}} width={w} height={h}>
      <path d={d} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
    </svg>
  );
};

/** خط تحت كلمة يترسم (Underline highlight) */
export const DrawUnderline: React.FC<{x: number; y: number; w: number; color?: string; frames?: number}> = ({x, y, w, color = '#f5d90a', frames = 12}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, frames], [0, 1], {extrapolateRight: 'clamp', easing: EASE.out});
  return <div style={{position: 'absolute', left: x, top: y, height: 14, width: w * p, background: color, borderRadius: 8, transform: 'rotate(-1.5deg)'}} />;
};

/** سهم يترسم من نقطة لنقطة ثم يظهر رأسه (للإشارة لزر أو عنصر في الشاشة) */
export const DrawArrow: React.FC<{from: [number, number]; to: [number, number]; color?: string; frames?: number; bend?: number}> = ({from, to, color = '#fff', frames = 16, bend = 120}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, frames], [0, 1], {extrapolateRight: 'clamp', easing: EASE.out});
  const [x1, y1] = from, [x2, y2] = to;
  const cx = (x1 + x2) / 2 + bend, cy = (y1 + y2) / 2 - bend;
  const L = Math.hypot(x2 - x1, y2 - y1) * 1.4;
  const ang = Math.atan2(y2 - cy, x2 - cx);
  const head = (a: number) => `${x2 - 40 * Math.cos(ang + a)},${y2 - 40 * Math.sin(ang + a)}`;
  return (
    <svg style={{position: 'absolute', inset: 0, overflow: 'visible'}} width={1080} height={1920}>
      <path d={`M${x1},${y1} Q${cx},${cy} ${x2},${y2}`} fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
      {p > 0.95 ? <polyline points={`${head(0.5)} ${x2},${y2} ${head(-0.5)}`} fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /> : null}
    </svg>
  );
};

/** Lower third: اسم + صفة يدخلان بشريط ملون (للتعريف بشخص أو منتج). rtl للعربي */
export const LowerThird: React.FC<{name: string; title: string; color?: string; rtl?: boolean; hold?: number}> = ({name, title, color = '#f5d90a', rtl, hold = 90}) => {
  const f = useCurrentFrame();
  const inP = interpolate(f, [0, 14], [0, 1], {extrapolateRight: 'clamp', easing: EASE.out});
  const outP = interpolate(f, [hold, hold + 10], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE.in});
  const p = inP * (1 - outP);
  const side: React.CSSProperties = rtl ? {right: 60} : {left: 60};
  return (
    <div style={{position: 'absolute', bottom: 520, ...side, direction: rtl ? 'rtl' : 'ltr', fontFamily: rtl ? fonts.arabic : fonts.sans}}>
      <div style={{display: 'flex', alignItems: 'stretch', gap: 18}}>
        <div style={{width: 12, background: color, borderRadius: 6, transform: `scaleY(${p})`}} />
        <div style={{overflow: 'hidden'}}>
          <div style={{fontWeight: 800, fontSize: 72, color: '#fff', transform: `translateX(${(1 - p) * (rtl ? 100 : -100)}%)`, textShadow: '0 4px 20px rgba(0,0,0,.6)'}}>{name}</div>
          <div style={{fontWeight: 700, fontSize: 40, color, transform: `translateX(${(1 - interpolate(f, [5, 19], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: EASE.out}) * (1 - outP)) * (rtl ? 100 : -100)}%)`}}>{title}</div>
        </div>
      </div>
    </div>
  );
};

/** بطاقة ثلاثية الأبعاد تميل وتدور ببطء (لعرض شاشة تطبيق أو صورة منتج) */
export const Card3D: React.FC<{children: React.ReactNode; w?: number; h?: number; frames?: number}> = ({children, w = 760, h = 1200, frames = 120}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {stiffness: 170, damping: 26}});
  const rotY = interpolate(f, [0, frames], [-18, 12]);
  const rotX = interpolate(s, [0, 1], [35, 8]);
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', perspective: 1800}}>
      <div style={{width: w, height: h, borderRadius: 40, overflow: 'hidden', transform: `rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${interpolate(s, [0, 1], [0.6, 1])})`,
        boxShadow: `${-rotY * 2}px 60px 120px rgba(0,0,0,.65)`, border: '2px solid rgba(255,255,255,.15)'}}>{children}</div>
    </AbsoluteFill>
  );
};

/** Parallax: طبقات تتحرك بسرعات مختلفة (البعيد أبطأ) = إحساس عمق من صورة ثابتة */
export const Parallax: React.FC<{layers: {node: React.ReactNode; depth: number}[]; distance?: number}> = ({layers, distance = 300}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const t = interpolate(f, [0, durationInFrames], [0, 1], {easing: EASE.inOut});
  return (
    <AbsoluteFill>
      {layers.map((l, i) => (
        <AbsoluteFill key={i} style={{left: -500, width: 2080, transform: `translateX(${-t * distance * l.depth}px) scale(${1 + l.depth * 0.08 * t})`}}>{l.node}</AbsoluteFill>
      ))}
    </AbsoluteFill>
  );
};
