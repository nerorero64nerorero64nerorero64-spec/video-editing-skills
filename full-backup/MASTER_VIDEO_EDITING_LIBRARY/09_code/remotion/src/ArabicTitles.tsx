// عناوين عربية متحركة مستوحاة من أنماط عناوين Mixkit (الحركة فقط). قواعد العربي:
// حرّك كلمات كاملة لا حروفاً (تقسيم الحروف يكسر الاتصال)، الدخول من اليمين (بداية القراءة)، خط Cairo 800.
// النوابض بنسب تخميد ثابتة (media-production-skills): settle 170/26 ≈ ζ1.0 · snappy 320/30 ≈ ζ0.84 · heavy 120/24 ≈ ζ1.1
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {fonts} from '../fonts';

export const SPRINGS = {
  settle: {stiffness: 170, damping: 26, mass: 1},
  snappy: {stiffness: 320, damping: 30, mass: 1},
  heavy: {stiffness: 120, damping: 24, mass: 1},
};
const C = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ar: React.CSSProperties = {fontFamily: fonts.arabic, direction: 'rtl', fontWeight: 800, lineHeight: 1.3};
type P = {dur: number; accent?: string; ink?: string};

const useSp = (delay: number, cfg: keyof typeof SPRINGS) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - delay, fps, config: SPRINGS[cfg]});
};
// ملاحظة RTL: في direction:rtl يصبح flex-start = اليمين. لا تستعمل flex-end لمحاذاة العربي يميناً.
// الخروج: يتسارع ويختفي في آخر ~8 إطارات (الخروج ≈ 75% من الدخول)
const useExit = (dur: number, n = 8) => {
  const f = useCurrentFrame();
  return Easing.in(Easing.poly(4))(interpolate(f, [dur - n, dur], [0, 1], C));
};

/** كلمة تصعد من داخل قناع (masked rise). */
const Rise: React.FC<{text: string; delay: number; size: number; color: string; out?: number; dir?: 1 | -1}> = ({text, delay, size, color, out = 0, dir = 1}) => {
  const s = useSp(delay, 'settle');
  return (
    <span style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', paddingBottom: size * 0.12}}>
      <span style={{display: 'inline-block', fontSize: size, color, transform: `translateY(${dir * ((1 - s) * 105 + out * 105)}%)`}}>{text}</span>
    </span>
  );
};

/** 1) لوور ثيرد عريض: شريط لون يمتد من اليمين ثم الاسم يصعد من القناع، والخروج بالعكس. */
export const BoldLowerThird: React.FC<P & {title: string; sub: string}> = ({dur, title, sub, accent = '#8B3DFF', ink = '#fff'}) => {
  const bar = useSp(0, 'snappy');
  const out = useExit(dur);
  return (
    <AbsoluteFill style={{...ar, justifyContent: 'flex-end', alignItems: 'flex-start', padding: '0 80px 470px'}}>
      <div style={{height: 14, width: 420 * bar * (1 - out), background: accent, borderRadius: 7, marginBottom: 18}} />
      <Rise text={title} delay={4} size={110} color={ink} out={out} />
      <Rise text={sub} delay={9} size={50} color="#e9e2ff" out={out} />
    </AbsoluteFill>
  );
};

/** 2) ثلث سفلي بسيط: خط يُرسم من المنتصف، العنوان يصعد فوقه والعنوان الفرعي ينزل تحته (اتجاهان متعاكسان). */
export const SplitLineThird: React.FC<P & {title: string; sub: string}> = ({dur, title, sub, accent = '#FF3D9A', ink = '#fff'}) => {
  const line = useSp(0, 'snappy');
  const out = useExit(dur);
  return (
    <AbsoluteFill style={{...ar, justifyContent: 'center', alignItems: 'center', paddingTop: 500}}>
      <Rise text={title} delay={5} size={96} color={ink} out={out} />
      <div style={{height: 8, width: 760 * line * (1 - out), background: accent, borderRadius: 4, margin: '6px 0 4px'}} />
      <Rise text={sub} delay={8} size={46} color={ink} out={out} dir={-1} />
    </AbsoluteFill>
  );
};

/** 3) جملة تُحمَّل كلمتين كلمتين ثم تنتهي بمعيّن صلب عليه الكلمة الأهم. */
export const RhombusTitle: React.FC<P & {words: string[]; key_: string}> = ({dur, words, key_, accent = '#FF3D9A'}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const out = useExit(dur);
  const pairs: string[] = [];
  for (let i = 0; i < words.length; i += 2) pairs.push(words.slice(i, i + 2).join(' '));
  const per = 12;
  const shapeAt = pairs.length * per + 2;
  const shape = spring({frame: f - shapeAt, fps, config: SPRINGS.heavy});
  const activePair = Math.min(pairs.length - 1, Math.floor(f / per));
  return (
    <AbsoluteFill style={{...ar, justifyContent: 'center', alignItems: 'center', opacity: 1 - out}}>
      {f < shapeAt ? (
        <div key={activePair} style={{fontSize: 104, color: '#fff', textShadow: '0 6px 30px rgba(0,0,0,.45)', transform: `translateY(${(1 - spring({frame: f - activePair * per, fps, config: SPRINGS.snappy})) * 50}px)`}}>
          {pairs[activePair]}
        </div>
      ) : (
        <div style={{position: 'relative', width: 520, height: 520, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{position: 'absolute', inset: 70, background: accent, transform: `rotate(45deg) scale(${shape})`, borderRadius: 18}} />
          <div style={{position: 'relative', fontSize: 120, color: '#111', transform: `scale(${0.8 + 0.2 * shape})`, opacity: shape}}>{key_}</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/** 4) عنوان يسقط من الأعلى (scale + blur slam ثم يثبت حاداً) مع عنوان صغير فوقه. */
export const DropTitle: React.FC<P & {kicker: string; title: string}> = ({dur, kicker, title, accent = '#F7D44A'}) => {
  const f = useCurrentFrame();
  const k = useSp(0, 'snappy');
  const d = useSp(6, 'heavy');
  const blur = interpolate(f, [6, 18], [16, 0], {...C, easing: Easing.out(Easing.poly(5))});
  const out = useExit(dur);
  return (
    <AbsoluteFill style={{...ar, justifyContent: 'center', alignItems: 'center'}}>
      <div style={{fontSize: 56, color: accent, marginBottom: 40, opacity: k * (1 - out), transform: `translateY(${(1 - k) * 30}px)`}}>{kicker}</div>
      <div style={{fontSize: 170, color: '#fff', lineHeight: 1.2, filter: `blur(${blur}px)`, transform: `translateY(${(1 - d) * -260 - out * 200}px) scale(${1.5 - 0.5 * d})`, opacity: Math.min(1, d * 3) * (1 - out)}}>{title}</div>
    </AbsoluteFill>
  );
};

/** 5) نص بتشويش ملوّن وتكسّر: نسخ سماوي/وردي مزاحة + شرائح، تهدأ خلال ~12 إطاراً ثم ومضة صغيرة قبل الخروج. */
export const GlitchTitle: React.FC<P & {title: string}> = ({dur, title}) => {
  const f = useCurrentFrame();
  const amt = Math.max(interpolate(f, [0, 12], [1, 0], C), interpolate(f, [dur - 10, dur - 6, dur - 2], [0, 0.8, 1], C));
  const dx = (random('gx' + f) - 0.5) * 70 * amt;
  const base: React.CSSProperties = {position: 'absolute', fontSize: 150, whiteSpace: 'nowrap'};
  const bands = [0.22, 0.5, 0.76].map((y, i) => ({y, off: (random('gb' + i + f) - 0.5) * 120 * amt}));
  const word = (style: React.CSSProperties, k: string) => <div key={k} style={{...base, ...style}}>{title}</div>;
  return (
    <AbsoluteFill style={{...ar, justifyContent: 'center', alignItems: 'center', opacity: f > dur - 2 ? 0 : 1}}>
      <div style={{position: 'relative', width: 1000, height: 220, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
        {word({color: '#00E5FF', transform: `translateX(${dx}px)`, mixBlendMode: 'screen', opacity: amt}, 'c')}
        {word({color: '#FF2E88', transform: `translateX(${-dx}px)`, mixBlendMode: 'screen', opacity: amt}, 'm')}
        {bands.map((b, i) => word({color: '#fff', clipPath: `inset(${b.y * 100}% 0 ${100 - b.y * 100 - 18}% 0)`, transform: `translateX(${b.off}px)`}, 'b' + i))}
        {word({color: '#fff', opacity: 1 - amt * 0.6}, 'w')}
      </div>
    </AbsoluteFill>
  );
};

/** 6) بانر بعنوان كبير وعنوان فرعي وحد صلب بلون التمييز على جهة البداية (يمين في العربي). */
export const AccentBanner: React.FC<P & {title: string; sub: string}> = ({dur, title, sub, accent = '#8B3DFF'}) => {
  const box = useSp(0, 'snappy');
  const t = useSp(5, 'settle');
  const s2 = useSp(10, 'settle');
  const out = useExit(dur);
  return (
    <AbsoluteFill style={{...ar, justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 460}}>
      <div style={{display: 'flex', flexDirection: 'row', clipPath: `inset(0 0 0 ${(1 - box + out) * 100}%)`, background: 'rgba(12,10,20,.82)', borderRadius: 18, overflow: 'hidden'}}>
        <div style={{width: 18, background: accent}} />
        <div style={{padding: '26px 44px 30px'}}>
          <div style={{fontSize: 86, color: '#fff', transform: `translateX(${(1 - t) * 60}px)`, opacity: t}}>{title}</div>
          <div style={{fontSize: 48, color: '#d9ccff', fontWeight: 700, direction: 'ltr', textAlign: 'right', transform: `translateX(${(1 - s2) * 60}px)`, opacity: s2}}>{sub}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
