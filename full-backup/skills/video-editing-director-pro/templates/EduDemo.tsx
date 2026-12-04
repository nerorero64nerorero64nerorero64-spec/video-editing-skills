// EduDemo — قالب تعليمي عربي يجمع 4 ستايلات مدروسة (2026-12-02):
// 1) Veritasium: سؤال + تخمين خاطئ  2) Ali Abdaal: بطاقات تُبنى + PiP
// 3) Vox: رسم بياني على ورق + تظليل أصفر  4) Kurzgesagt: كوكب متوهج + مدار + push-in
import React from 'react';
import {AbsoluteFill, Easing, interpolate, Sequence, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {fonts} from './fonts';
import {FlashTransition} from './components/FlashTransition';
import {Sfx, MusicBed} from './components/Effects';

const CREAM = '#F5F0E6';
const INK = '#1c1a17';
const ACCENT = '#E8743B'; // برتقالي Ali Abdaal
const HILITE = '#F7D44A'; // أصفر Vox
const ar: React.CSSProperties = {fontFamily: fonts.arabic, direction: 'rtl'};

const pop = (f: number, fps: number, delay = 0) => spring({frame: f - delay, fps, config: {stiffness: 320, damping: 30}});

// 1) الخطاف: سؤال + تخمين خاطئ يُشطب
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const q = pop(f, fps, 0);
  const wrong = pop(f, fps, 30);
  const strike = interpolate(f, [55, 70], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return (
    <AbsoluteFill style={{background: '#0f1115', justifyContent: 'center', alignItems: 'center', ...ar}}>
      <div style={{color: '#fff', fontSize: 96, fontWeight: 800, textAlign: 'center', lineHeight: 1.35, padding: '0 80px', transform: `scale(${0.8 + 0.2 * q})`, opacity: q}}>
        ليش رواد الفضاء<br />يطفون في المحطة؟
      </div>
      <div style={{marginTop: 80, position: 'relative', opacity: wrong, transform: `translateY(${(1 - wrong) * 40}px)`}}>
        <div style={{color: '#ff6b6b', fontSize: 64, fontWeight: 700}}>«لأنه ما فيه جاذبية»</div>
        <div style={{position: 'absolute', top: '52%', right: 0, height: 8, background: '#ff3b3b', width: `${strike * 100}%`, borderRadius: 4}} />
      </div>
      <div style={{position: 'absolute', bottom: 360, color: '#9aa0a6', fontSize: 44, fontWeight: 700, opacity: interpolate(f, [70, 85], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>
        غلط ❌ … خلّينا نشوف
      </div>
    </AbsoluteFill>
  );
};

// 2) بطاقات تُبنى تدريجياً + نافذة المتحدث (PiP)
const Cards: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const items = ['الجاذبية في المحطة ٩٠٪ تقريباً', 'المحطة نفسها تسقط باستمرار', 'السقوط الحر = انعدام الوزن'];
  const pip = pop(f, fps, 0);
  return (
    <AbsoluteFill style={{background: CREAM, ...ar}}>
      <div style={{position: 'absolute', top: 170, left: 70, width: 300, height: 380, borderRadius: 36, overflow: 'hidden', transform: `scale(${pip})`, boxShadow: '0 20px 50px rgba(0,0,0,.18)', background: 'linear-gradient(160deg,#c9b8a6,#8d7b6a)'}}>
        <div style={{position: 'absolute', bottom: 0, width: '100%', textAlign: 'center', color: '#fff', fontSize: 30, fontWeight: 700, padding: 16}}>فيديو المتحدث</div>
      </div>
      <div style={{position: 'absolute', top: 230, right: 80, color: INK, fontSize: 70, fontWeight: 800, width: 560, lineHeight: 1.3}}>السر في ٣ نقاط</div>
      {items.map((t, i) => {
        const s = pop(f, fps, 20 + i * 22);
        return (
          <div key={i} style={{position: 'absolute', top: 640 + i * 300, right: 70, left: 70, height: 250, background: '#fff', borderRadius: 32, boxShadow: '0 14px 40px rgba(0,0,0,.08)', border: i === 2 && f > 110 ? `4px solid ${ACCENT}` : '4px solid transparent', opacity: s, transform: `translateY(${(1 - s) * 60}px)`, padding: '36px 44px'}}>
            <div style={{display: 'inline-block', background: '#FBE3D4', color: ACCENT, fontSize: 34, fontWeight: 800, padding: '4px 22px', borderRadius: 40}}>الجزء {['١', '٢', '٣'][i]}</div>
            <div style={{color: INK, fontSize: 56, fontWeight: 800, marginTop: 22, lineHeight: 1.35}}>{t}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// 3) رسم بياني على ورق + خط يُرسم + تظليل أصفر
const Chart: React.FC = () => {
  const f = useCurrentFrame();
  const pts = [[0, 120], [80, 125], [160, 300], [240, 520], [320, 690], [400, 780], [480, 800], [560, 805], [640, 808], [720, 810]];
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]},${900 - p[1]}`).join(' ');
  const len = 1800;
  const draw = interpolate(f, [10, 70], [len, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
  const hl = interpolate(f, [70, 85], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  return (
    <AbsoluteFill style={{background: CREAM, ...ar}}>
      <div style={{position: 'absolute', top: 220, right: 80, left: 80, color: INK, fontSize: 62, fontWeight: 800, lineHeight: 1.3}}>سرعة المحطة لما تطلع للمدار</div>
      <div style={{position: 'absolute', top: 320, right: 80, color: '#6b6459', fontSize: 36, fontWeight: 700}}>كم/ساعة · توضيحي</div>
      <svg width={1080} height={1100} style={{position: 'absolute', top: 480, left: 0}}>
        <g transform="translate(180,40)">
          <rect x={300 * hl > 0 ? 300 : 300} y={0} width={420 * hl} height={900} fill={HILITE} opacity={0.55} />
          {[0, 225, 450, 675, 900].map((y) => <line key={y} x1={0} x2={720} y1={y} y2={y} stroke="#d8d0c2" strokeWidth={2} />)}
          <path d={d} fill="none" stroke={INK} strokeWidth={7} strokeDasharray={len} strokeDashoffset={draw} strokeLinejoin="round" />
        </g>
      </svg>
      <div style={{position: 'absolute', top: 470, left: 560, color: INK, fontSize: 48, fontWeight: 800, opacity: hl}}>≈ ٢٨٬٠٠٠</div>
      <div style={{position: 'absolute', bottom: 320, right: 80, left: 80, color: INK, fontSize: 46, fontWeight: 700, opacity: hl, lineHeight: 1.4}}>بهالسرعة تسقط حول الأرض… وما توصل لها أبداً</div>
    </AbsoluteFill>
  );
};

// 4) كوكب متوهج + مدار + push-in بطيء + الجواب
const Planet: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const push = interpolate(f, [0, 120], [1, 1.18], {easing: Easing.inOut(Easing.cubic)});
  const orbit = interpolate(f, [0, 120], [0, Math.PI * 1.6]);
  const ans = pop(f, fps, 30);
  const ox = 540 + Math.cos(orbit) * 400;
  const oy = 820 + Math.sin(orbit) * 140;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #2a1d6b 0%, #120b33 55%, #07051a 100%)', ...ar}}>
      <AbsoluteFill style={{transform: `scale(${push})`}}>
        {Array.from({length: 60}).map((_, i) => <div key={i} style={{position: 'absolute', left: (i * 173) % 1080, top: (i * 311) % 1920, width: 4, height: 4, borderRadius: 4, background: '#fff', opacity: 0.3 + ((i * 7) % 10) / 15}} />)}
        <div style={{position: 'absolute', left: 290, top: 570, width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%, #6fe3ff, #1d7bd8 55%, #0b2f73)', boxShadow: '0 0 120px 30px rgba(80,180,255,.45)'}} />
        <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <ellipse cx={540} cy={820} rx={400} ry={140} fill="none" stroke="#ffd166" strokeWidth={4} strokeDasharray="14 14" opacity={0.8} />
        </svg>
        <div style={{position: 'absolute', left: ox - 22, top: oy - 22, width: 44, height: 44, borderRadius: 10, background: '#ffd166', boxShadow: '0 0 30px 8px rgba(255,209,102,.7)'}} />
      </AbsoluteFill>
      <div style={{position: 'absolute', bottom: 380, right: 70, left: 70, textAlign: 'center', color: '#fff', fontSize: 74, fontWeight: 800, lineHeight: 1.35, opacity: ans, transform: `scale(${0.85 + 0.15 * ans})`}}>
        الجواب: هم <span style={{color: '#ffd166'}}>يسقطون</span><br />طول الوقت!
      </div>
    </AbsoluteFill>
  );
};

export const EduDemo: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Sequence durationInFrames={95}><Hook /></Sequence>
    <Sequence from={95} durationInFrames={145}><Cards /></Sequence>
    <Sequence from={240} durationInFrames={120}><Chart /></Sequence>
    <Sequence from={360} durationInFrames={120}><Planet /></Sequence>
    <Sequence from={88} durationInFrames={14}><FlashTransition /></Sequence>
    <Sequence from={353} durationInFrames={14}><FlashTransition /></Sequence>
    <Sfx at={0} name="pop" />
    <Sfx at={55} name="hit" volume={0.7} />
    <Sfx at={92} name="whoosh" />
    {[115, 137, 159].map((a) => <Sfx key={a} at={a} name="pop" volume={0.6} />)}
    <Sfx at={236} name="whoosh" />
    <Sfx at={310} name="pop" volume={0.6} />
    <Sfx at={340} name="riser" volume={0.6} />
    <Sfx at={390} name="hit" />
    <MusicBed speech={[]} baseDb={-14} />
  </AbsoluteFill>
);
