// مكتبة انتقالات مستوحاة من أنماط Mixkit (حركة فقط، بدون أي ملف من Mixkit) + قانون الوصلة من media-production-skills (MIT):
// المحور نفسه، الاتجاه نفسه، السرعة متطابقة عند القطع، والقطع في منتصف الحركة.
// كل لقطة = طبقة خلفية ضبابية من نفس الفيديو + الطبقة الأمامية، فأي تكبير/تدوير/إزاحة لا يكشف حواف سوداء ("edge blur" مثل Mixkit).
import React from 'react';
import {AbsoluteFill, Easing, OffthreadVideo, interpolate, random, staticFile, useCurrentFrame} from 'remotion';

export type TType = 'push' | 'pull' | 'whip' | 'whipUp' | 'spin' | 'light' | 'glitch' | 'liquid' | 'split' | 'stripes' | 'cut';

export const TRANSITION_LABELS: Record<TType, string> = {
  push: 'زووم للداخل', pull: 'زووم للخارج', whip: 'سحب جانبي', whipUp: 'سحب لأعلى', spin: 'دوران',
  light: 'تسريب ضوء', glitch: 'تشويش رقمي', liquid: 'مسح سائل', split: 'تقسيم الإطار', stripes: 'شرائط مائلة', cut: 'قطع',
};

const C = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const W = 1080, H = 1920;
// طول جزء الخروج/الدخول بالإطارات (30fps). الخروج ≈ 75% من الدخول.
export const SEAM: Record<TType, {exit: number; entry: number}> = {
  push: {exit: 6, entry: 15}, pull: {exit: 6, entry: 15}, whip: {exit: 8, entry: 10}, whipUp: {exit: 8, entry: 10},
  spin: {exit: 7, entry: 12}, light: {exit: 10, entry: 12}, glitch: {exit: 4, entry: 5}, liquid: {exit: 9, entry: 9},
  split: {exit: 0, entry: 14}, stripes: {exit: 9, entry: 9}, cut: {exit: 0, entry: 0},
};

type Tf = {x: number; y: number; s: number; r: number; blur: number; op: number};
const ID: Tf = {x: 0, y: 0, s: 1, r: 0, blur: 0, op: 1};

// خروج: يتسارع (in) ويموت على آخر إطار. g = عدد الإطارات المتبقية حتى القطع (0 = آخر إطار)
const exitTf = (t: TType, g: number): Tf => {
  const n = SEAM[t].exit;
  if (n === 0 || g >= n) return ID;
  const p = interpolate(n - g, [0, n], [0, 1], C);
  const e5 = Easing.in(Easing.poly(5))(p), e4 = Easing.in(Easing.poly(4))(p);
  switch (t) {
    case 'push': return {...ID, s: 1 + 0.2 * e4, blur: 10 * e4, op: 1 - 0.85 * p};
    case 'pull': return {...ID, s: 1 - 0.2 * e4, blur: 10 * e4, op: 1 - 0.85 * p};
    case 'whip': return {...ID, x: -0.12 * W * e5 * 3, blur: 18 * e5};
    case 'whipUp': return {...ID, y: -0.12 * H * e5 * 3, blur: 18 * e5};
    case 'spin': return {...ID, r: 12 * e4, s: 1 + 0.15 * e4, blur: 12 * e4};
    default: return ID;
  }
};
// دخول: يبدأ بنفس سرعة الخروج ويتباطأ (out). f = الإطار من بداية اللقطة
const entryTf = (t: TType, f: number): Tf => {
  const n = SEAM[t].entry;
  if (n === 0 || f >= n) return ID;
  const p = interpolate(f, [0, n], [0, 1], C);
  const o5 = Easing.out(Easing.poly(5))(p), ex = Easing.out(Easing.exp)(p);
  // D_entry = D_exit * T_entry / T_exit حتى تتطابق السرعة n·D/T على الجانبين
  switch (t) {
    case 'push': return {...ID, s: 0.75 + 0.25 * ex, blur: 10 * (1 - ex), op: 0.15 + 0.85 * ex};
    case 'pull': return {...ID, s: 1.25 - 0.25 * ex, blur: 10 * (1 - ex), op: 0.15 + 0.85 * ex};
    case 'whip': return {...ID, x: 0.36 * W * (10 / 8) * (1 - o5), blur: 18 * (1 - o5)};
    case 'whipUp': return {...ID, y: 0.36 * H * (10 / 8) * (1 - o5), blur: 18 * (1 - o5)};
    case 'spin': return {...ID, r: -12 * (1 - o5), s: 1.15 - 0.15 * o5, blur: 12 * (1 - o5)};
    default: return ID;
  }
};

const combine = (a: Tf, b: Tf): Tf => ({x: a.x + b.x, y: a.y + b.y, s: a.s * b.s, r: a.r + b.r, blur: Math.max(a.blur, b.blur), op: a.op * b.op});

const Vid: React.FC<{src: string; startFrom?: number; style?: React.CSSProperties}> = ({src, startFrom = 0, style}) => (
  <OffthreadVideo src={staticFile(src)} startFrom={startFrom} muted style={{width: '100%', height: '100%', objectFit: 'cover', ...style}} />
);

// التشويش: إزاحة RGB + شرائح أفقية، حتمي (random بالبذرة)
const GlitchLayer: React.FC<{src: string; startFrom: number; amt: number; seed: string}> = ({src, startFrom, amt, seed}) => {
  const dx = (random(seed + 'x') - 0.5) * 90 * amt;
  const bands = Array.from({length: 6}).map((_, i) => ({top: random(seed + 't' + i) * H, h: 40 + random(seed + 'h' + i) * 160, off: (random(seed + 'o' + i) - 0.5) * 260 * amt}));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{mixBlendMode: 'screen', transform: `translateX(${dx}px)`, filter: 'sepia(1) saturate(9) hue-rotate(-60deg)', opacity: 0.8 * amt}}><Vid src={src} startFrom={startFrom} /></AbsoluteFill>
      <AbsoluteFill style={{mixBlendMode: 'screen', transform: `translateX(${-dx}px)`, filter: 'sepia(1) saturate(9) hue-rotate(150deg)', opacity: 0.8 * amt}}><Vid src={src} startFrom={startFrom} /></AbsoluteFill>
      {bands.map((b, i) => (
        <AbsoluteFill key={i} style={{clipPath: `inset(${b.top}px 0 ${Math.max(0, H - b.top - b.h)}px 0)`, transform: `translateX(${b.off}px)`}}><Vid src={src} startFrom={startFrom} /></AbsoluteFill>
      ))}
    </AbsoluteFill>
  );
};

/** لقطة واحدة تعرف انتقال دخولها وخروجها. len = طولها بالإطارات. prevSrc مطلوب لـ split (اللقطة السابقة تبقى تحت). */
export const Shot: React.FC<{src: string; len: number; inT: TType; outT: TType; prevSrc?: string; prevLen?: number}> = ({src, len, inT, outT, prevSrc, prevLen = 0}) => {
  const f = useCurrentFrame();
  const g = len - 1 - f;
  const tf = combine(entryTf(inT, f), exitTf(outT, g));
  const fg: React.CSSProperties = {transform: `translate(${tf.x}px, ${tf.y}px) rotate(${tf.r}deg) scale(${tf.s})`, filter: tf.blur > 0.3 ? `blur(${tf.blur}px)` : undefined, opacity: tf.op};
  const glitchAmt = Math.max(inT === 'glitch' && f < SEAM.glitch.entry ? 1 - f / SEAM.glitch.entry : 0, outT === 'glitch' && g < SEAM.glitch.exit ? 1 - g / SEAM.glitch.exit : 0);
  // split: ثلاث شرائح عمودية من اللقطة الجديدة تدخل بالتناوب فوق السابقة
  const splitOn = inT === 'split' && f < SEAM.split.entry + 4 && prevSrc;
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: 'scale(1.35)', filter: 'blur(28px) brightness(0.8)'}}><Vid src={src} /></AbsoluteFill>
      {splitOn ? (
        <>
          <AbsoluteFill><Vid src={prevSrc!} startFrom={prevLen} /></AbsoluteFill>
          {[0, 1, 2].map((i) => {
            const p = Easing.out(Easing.poly(5))(interpolate(f - i * 2, [0, SEAM.split.entry], [0, 1], C));
            const dir = i % 2 === 0 ? 1 : -1;
            return (
              <AbsoluteFill key={i} style={{clipPath: `inset(0 ${W - (i + 1) * (W / 3)}px 0 ${i * (W / 3)}px)`, transform: `translateY(${dir * H * (1 - p)}px)`}}>
                <Vid src={src} />
              </AbsoluteFill>
            );
          })}
        </>
      ) : (
        <AbsoluteFill style={fg}>
          {glitchAmt > 0 ? <GlitchLayer src={src} startFrom={0} amt={glitchAmt} seed={'g' + f + src} /> : null}
          <AbsoluteFill style={{opacity: glitchAmt > 0 ? 0.55 : 1}}><Vid src={src} /></AbsoluteFill>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/** طبقات تُوضع فوق القطع نفسه (تبدأ قبله بـ exit إطار وتنتهي بعده بـ entry إطار). القطع مخفي عند ذروة التغطية. */
export const CutOverlay: React.FC<{type: TType; colors?: string[]}> = ({type, colors = ['#8B3DFF', '#FF3D9A', '#ffffff']}) => {
  const f = useCurrentFrame();
  const n = SEAM[type].exit, m = SEAM[type].entry, T = n + m;
  if (type === 'light') {
    // تسريب ضوء دافئ + دوائر بوكيه، ذروة شبه بيضاء على إطار القطع
    const a = interpolate(f, [0, n, T], [0, 0.95, 0], {...C, easing: Easing.inOut(Easing.sin)});
    const drift = interpolate(f, [0, T], [-120, 160]);
    return (
      <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen', opacity: a}}>
        <AbsoluteFill style={{background: `radial-gradient(circle at ${30 + drift / 20}% 35%, #fff7e0 0%, #ffcf7a 28%, rgba(255,120,60,.6) 55%, rgba(0,0,0,0) 80%)`}} />
        {Array.from({length: 14}).map((_, i) => {
          const x = random('bx' + i) * W + drift * (0.5 + random('bs' + i));
          const y = random('by' + i) * H;
          const r = 60 + random('br' + i) * 160;
          return <div key={i} style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,240,210,.9) 0%, rgba(255,200,140,.35) 55%, rgba(0,0,0,0) 72%)'}} />;
        })}
      </AbsoluteFill>
    );
  }
  if (type === 'liquid') {
    // كتلة سائلة بلون البراند تمسح من اليمين لليسار (اتجاه القراءة العربية): تغطي بالكامل على القطع ثم تنسحب بنفس الاتجاه
    const p = interpolate(f, [0, n - 1], [0, 1], {...C, easing: Easing.in(Easing.poly(3))});
    const q = interpolate(f, [n + 1, T], [0, 1], {...C, easing: Easing.out(Easing.poly(3))});
    const lead = W + 100 - (W + 400) * p; // الحافة الأمامية (يسار الكتلة)
    const tail = W + 300 - (W + 600) * q; // الحافة الخلفية تلحق بها
    const wave = (edge: number, ph: number) => Array.from({length: 13}).map((_, i) => `${edge + Math.sin(i * 0.9 + ph + f * 0.5) * 70},${(i * H) / 12}`).join(' ');
    const left = wave(lead, 0), right = wave(f < n ? W + 400 : tail, 2).split(' ').reverse().join(' ');
    return (
      <AbsoluteFill style={{pointerEvents: 'none'}}>
        <svg width={W} height={H}><polygon points={`${left} ${right}`} fill={colors[0]} /></svg>
      </AbsoluteFill>
    );
  }
  if (type === 'stripes') {
    // شرائط مائلة متعددة الألوان تدخل من الحافة وتختفي في المنتصف
    const p = interpolate(f, [0, n], [0, 1], {...C, easing: Easing.in(Easing.poly(3))});
    const q = interpolate(f, [n, T], [0, 1], {...C, easing: Easing.out(Easing.poly(3))});
    return (
      <AbsoluteFill style={{pointerEvents: 'none', overflow: 'hidden'}}>
        {Array.from({length: 10}).map((_, i) => {
          // عند القطع: مراكز الشرائط من −620 إلى 2080 (العرض 360 > التباعد 300) فتغطي الإطار كله رغم الميل 28°
          const x = -800 + i * 300 + (1 - p) * 2600 - q * 2900;
          return <div key={i} style={{position: 'absolute', top: -600, left: x, width: 360, height: H + 1200, background: colors[i % colors.length], transform: 'rotate(28deg)'}} />;
        })}
      </AbsoluteFill>
    );
  }
  return null;
};

/** نوع الانتقال يحتاج طبقة فوق القطع؟ */
export const needsOverlay = (t: TType) => t === 'light' || t === 'liquid' || t === 'stripes';
