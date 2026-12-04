// خلفيات متحركة بالكود (HTML/CSS/SVG داخل Remotion). كلها حتمية: كل قيمة من رقم الإطار + random(seed)، فلا وميض بين الرندرات.
// قواعد: الخلفية تتحرك أبطأ من المحتوى (دورة 6–20 ث)، تباين منخفض تحت النص، حبيبات 4–8% تمنع الـbanding في التدرجات بعد ضغط H.264.
import React from 'react';
import {AbsoluteFill, random, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';

const TAU = Math.PI * 2;

/** 1) Mesh gradient: 4 بقع ملونة ضخمة مضبّبة تدور ببطء (نمط Apple/Stripe). */
export const MeshGradient: React.FC<{colors?: string[]; base?: string; period?: number}> = ({colors = ['#7b2ff7', '#f107a3', '#00c2ff', '#ffb800'], base = '#0b0820', period = 12}) => {
  const f = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const t = (f / fps / period) * TAU;
  return (
    <AbsoluteFill style={{background: base, overflow: 'hidden'}}>
      {colors.map((c, i) => {
        const a = t + (i * TAU) / colors.length;
        const x = width * (0.5 + 0.32 * Math.cos(a * (i % 2 ? 1 : -1)));
        const y = height * (0.5 + 0.28 * Math.sin(a * 0.8 + i));
        const r = width * (0.55 + 0.1 * Math.sin(a * 1.3));
        return <div key={i} style={{position: 'absolute', left: x - r / 2, top: y - r / 2, width: r, height: r, borderRadius: '50%', background: c, filter: `blur(${width * 0.12}px)`, opacity: 0.75, mixBlendMode: 'screen'}} />;
      })}
    </AbsoluteFill>
  );
};

/** 2) Aurora: أشرطة تدرج مائلة تتموج (sin) بشفافية ومزج screen. */
export const Aurora: React.FC<{colors?: string[]; base?: string}> = ({colors = ['#00ffa3', '#00b3ff', '#8a2be2'], base = '#03101a'}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: base, overflow: 'hidden'}}>
      {colors.map((c, i) => {
        const y = 25 + i * 18 + 6 * Math.sin(f / 40 + i * 1.7);
        const sk = -18 + 8 * Math.sin(f / 55 + i);
        return <div key={i} style={{position: 'absolute', left: '-30%', width: '160%', top: `${y}%`, height: '22%', background: `linear-gradient(90deg, transparent, ${c}, transparent)`, filter: 'blur(60px)', opacity: 0.55 + 0.2 * Math.sin(f / 30 + i), transform: `skewY(${sk}deg)`, mixBlendMode: 'screen'}} />;
      })}
    </AbsoluteFill>
  );
};

/** 3) شبكة نقاط بعمق (parallax): 3 طبقات بسرعات مختلفة، الأقرب أكبر وأسرع. */
export const DotGrid: React.FC<{color?: string; base?: string; speed?: number}> = ({color = '#ffffff', base = '#101425', speed = 1}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: base, overflow: 'hidden'}}>
      {[{s: 40, r: 1.5, v: 0.3, o: 0.18}, {s: 70, r: 2.5, v: 0.7, o: 0.3}, {s: 120, r: 4, v: 1.4, o: 0.45}].map((L, i) => (
        <AbsoluteFill key={i} style={{backgroundImage: `radial-gradient(${color} ${L.r}px, transparent ${L.r + 0.5}px)`, backgroundSize: `${L.s}px ${L.s}px`, backgroundPosition: `0px ${-f * L.v * speed}px`, opacity: L.o}} />
      ))}
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 50%, transparent 30%, ${base} 85%)`}} />
    </AbsoluteFill>
  );
};

/** 4) جسيمات طبية عائمة (خلايا/بوكيه): دوائر بحواف ناعمة، مواقع من random(seed)، حركة صعود + تمايل. */
export const FloatingCells: React.FC<{n?: number; color?: string; base?: string; seed?: string}> = ({n = 26, color = '#ff6b8a', base = 'radial-gradient(circle at 50% 40%, #2a0f1e, #0d0510)', seed = 'cells'}) => {
  const f = useCurrentFrame();
  const {width, height} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: base, overflow: 'hidden'}}>
      {Array.from({length: n}).map((_, i) => {
        const r = 30 + random(seed + 'r' + i) * 120;
        const depth = r / 150; // الأكبر = الأقرب = أسرع وأقل حدة
        const x = random(seed + 'x' + i) * width + 30 * Math.sin(f / (40 + i) + i);
        const y = ((random(seed + 'y' + i) * (height + 400) - f * (0.6 + depth * 1.6)) % (height + 400) + height + 400) % (height + 400) - 200;
        return (
          <div key={i} style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: `radial-gradient(circle at 35% 35%, ${color}cc, ${color}33 55%, transparent 70%)`, border: `2px solid ${color}55`, filter: `blur(${depth * 6}px)`, opacity: 0.35 + 0.4 * (1 - depth)}} />
        );
      })}
    </AbsoluteFill>
  );
};

/** 5) أشعة ضوء (god rays): conic-gradient يدور ببطء + توهج مركزي. */
export const LightRays: React.FC<{color?: string; base?: string}> = ({color = '#ffd27a', base = '#140d05'}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: base, overflow: 'hidden'}}>
      <AbsoluteFill style={{background: `repeating-conic-gradient(from ${f * 0.15}deg at 50% -10%, ${color}22 0deg 6deg, transparent 6deg 14deg)`, filter: 'blur(6px)'}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 0%, ${color}66, transparent 60%)`}} />
    </AbsoluteFill>
  );
};

/** 6) ورق/سبورة: لون ورق + شبكة + بقع ظل خفيفة (vignette). */
export const Paper: React.FC<{base?: string; line?: string; grid?: number}> = ({base = '#fbfaf6', line = '#ece9e0', grid = 90}) => (
  <AbsoluteFill style={{background: base}}>
    <AbsoluteFill style={{backgroundImage: `linear-gradient(${line} 2px, transparent 2px), linear-gradient(90deg, ${line} 2px, transparent 2px)`, backgroundSize: `${grid}px ${grid}px`, opacity: 0.6}} />
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, transparent 55%, rgba(80,60,20,.10) 100%)'}} />
  </AbsoluteFill>
);

/** حبيبات فيلم فوق أي خلفية (SVG feTurbulence؛ seed يتغير كل إطارين = حبيبات حيّة). يمنع banding التدرجات. */
export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.06}) => {
  const f = useCurrentFrame();
  const seed = Math.floor(f / 2);
  return (
    <AbsoluteFill style={{opacity, mixBlendMode: 'overlay', pointerEvents: 'none'}}>
      <svg width="100%" height="100%">
        <filter id={`g${seed}`}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={seed} stitchTiles="stitch" /></filter>
        <rect width="100%" height="100%" filter={`url(#g${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};

/** دخول خلفية: تتلاشى من الأسود مع scale 1.06→1 (يُستعمل عند تغيير الخلفية بين المشاهد). */
export const BgIn: React.FC<{frames?: number; children: React.ReactNode}> = ({frames = 12, children}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, frames], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{opacity: p, transform: `scale(${1.06 - 0.06 * p})`}}>{children}</AbsoluteFill>;
};
