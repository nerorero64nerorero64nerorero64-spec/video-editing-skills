// MoaDemo — قالب "آلية عمل دواء" 2.5D بالعربي (2026-12-02)
// المحتوى موثّق من نشرة أوميبرازول الرسمية (DailyMed setid 205652e1-7fbc-4b6a-bbd6-2fd346d812df، الأقسام 12.1 و12.2).
// قواعد مطبّقة: خلفية باهتة + الدواء لون تمييز واحد مشبع (AXS) · سلسلة zoom (عضو → خلية → مضخة) · نافذة تكبير callout (Alila)
// · جسيمات + عمق ميدان · بنية MOA: مشكلة → هدف → دواء → تأثير → نتيجة → مصدر وتنبيه.
import React from 'react';
import {AbsoluteFill, Easing, interpolate, Sequence, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {fonts} from './fonts';
import {Sfx, MusicBed} from './components/Effects';

const BG = '#efe4df'; // وردي-بيج باهت (أنسجة)
const TISSUE = '#e7c9c2';
const DRUG = '#12b5b0'; // لون الدواء الوحيد المشبع
const ACID = '#e2336b'; // H+
const INK = '#2a2024';
const ar: React.CSSProperties = {fontFamily: fonts.arabic, direction: 'rtl'};
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Particles: React.FC<{n?: number; color?: string}> = ({n = 40, color = '#fff'}) => {
  const f = useCurrentFrame();
  return (
    <>
      {Array.from({length: n}).map((_, i) => {
        const x = (i * 263) % 1080;
        const y = ((i * 431) % 1920) - ((f * (0.4 + (i % 5) * 0.15)) % 1920);
        const s = 4 + (i % 4) * 3;
        return <div key={i} style={{position: 'absolute', left: x, top: (y + 1920) % 1920, width: s, height: s, borderRadius: s, background: color, opacity: 0.35, filter: i % 3 ? 'blur(2px)' : 'none'}} />;
      })}
    </>
  );
};

const Label: React.FC<{text: string; sub?: string; delay?: number; top?: number}> = ({text, sub, delay = 0, top = 230}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - delay, fps, config: {stiffness: 170, damping: 26}});
  return (
    <div style={{position: 'absolute', top, right: 70, left: 70, textAlign: 'center', opacity: s, transform: `translateY(${(1 - s) * 30}px)`, ...ar}}>
      <div style={{display: 'inline-block', background: 'rgba(255,255,255,.88)', borderRadius: 28, padding: '18px 36px', boxShadow: '0 10px 30px rgba(0,0,0,.08)'}}>
        <div style={{color: INK, fontSize: 58, fontWeight: 800, lineHeight: 1.3}}>{text}</div>
        {sub && <div style={{color: '#6b5a60', fontSize: 34, fontWeight: 700, marginTop: 6, direction: 'ltr'}}>{sub}</div>}
      </div>
    </div>
  );
};

// 1) الخطاف
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const a = spring({frame: f, fps, config: {stiffness: 170, damping: 26}});
  const b = spring({frame: f - 25, fps, config: {stiffness: 170, damping: 26}});
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #3a1f2b, #140b10)', justifyContent: 'center', alignItems: 'center', ...ar}}>
      <div style={{fontSize: 150, transform: `scale(${a})`}}>🔥</div>
      <div style={{color: '#fff', fontSize: 92, fontWeight: 800, textAlign: 'center', lineHeight: 1.35, opacity: a, marginTop: 30}}>حموضة المعدة؟</div>
      <div style={{color: '#fff', fontSize: 64, fontWeight: 700, textAlign: 'center', lineHeight: 1.4, opacity: b, marginTop: 30, padding: '0 80px'}}>
        كيف يوقفها <span style={{color: DRUG}}>أوميبرازول</span>؟
      </div>
    </AbsoluteFill>
  );
};

// 2+3) المعدة ← الخلية الجدارية ← المضخات تفرز الحمض ← الدواء يثبطها
const Cell: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  // zoom: معدة (0–60) ثم دخول للخلية
  const zoom = interpolate(f, [30, 75], [1, 6], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const stomachOpacity = interpolate(f, [55, 75], [1, 0], clamp);
  const cellIn = interpolate(f, [60, 85], [0, 1], clamp);
  const drugArrive = interpolate(f, [210, 260], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const blocked = f > 262;
  const pumps = [250, 540, 830];
  return (
    <AbsoluteFill style={{background: BG, ...ar}}>
      {/* طبقة خلفية ضبابية (عمق ميدان) */}
      <AbsoluteFill style={{filter: 'blur(14px)', opacity: 0.6}}>
        {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{position: 'absolute', left: -120 + i * 280, top: 1450 + (i % 2) * 120, width: 360, height: 300, borderRadius: '50%', background: TISSUE}} />)}
      </AbsoluteFill>
      {/* المعدة */}
      <AbsoluteFill style={{opacity: stomachOpacity, transform: `scale(${zoom})`, transformOrigin: '600px 980px'}}>
        <svg width={1080} height={1920}>
          <path d="M420 640 C 300 700, 300 1000, 470 1120 C 620 1230, 860 1180, 860 980 C 860 860, 720 860, 660 920 C 610 970, 560 900, 560 800 C 560 700, 520 620, 420 640 Z" fill="#e9a6a6" stroke="#b86a74" strokeWidth={10} />
          <circle cx={600} cy={980} r={26} fill="none" stroke={INK} strokeWidth={5} strokeDasharray="8 8" />
        </svg>
      </AbsoluteFill>
      <Sequence durationInFrames={70}><Label text="المعدة" sub="Stomach" /></Sequence>
      {/* الخلية الجدارية */}
      <AbsoluteFill style={{opacity: cellIn}}>
        <svg width={1080} height={1920}>
          {/* تجويف المعدة أعلى، الخلية أسفل */}
          <rect x={0} y={0} width={1080} height={900} fill="#f6efe9" />
          <path d="M0 900 Q 270 860 540 900 T 1080 900 L1080 1920 L0 1920 Z" fill={TISSUE} />
          <ellipse cx={540} cy={1400} rx={150} ry={110} fill="#d9a9b3" opacity={0.7} />
          {pumps.map((x, i) => (
            <g key={i}>
              <rect x={x - 45} y={860} width={90} height={90} rx={22} fill="#9d7f8c" />
              <rect x={x - 18} y={835} width={36} height={40} rx={10} fill="#7d6370" />
            </g>
          ))}
        </svg>
        {/* أيونات H+ تخرج من المضخات */}
        {pumps.flatMap((x, i) =>
          Array.from({length: 5}).map((_, k) => {
            const start = 100 + k * 22 + i * 7;
            const period = 110;
            const local = (f - start) % period;
            const visible = f > start && (!blocked || f - start < period * Math.floor((262 - start) / period) + period);
            const p = local / period;
            const stopFade = blocked ? interpolate(f, [262, 285], [1, 0], clamp) : 1;
            if (!visible) return null;
            return (
              <div key={`${i}-${k}`} style={{position: 'absolute', left: x - 22 + Math.sin(k * 2 + p * 6) * 40, top: 820 - p * 520, width: 44, height: 44, borderRadius: 44, background: ACID, color: '#fff', fontSize: 24, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: (1 - p) * stopFade, fontFamily: fonts.sans, direction: 'ltr'}}>H⁺</div>
            );
          })
        )}
        {/* جزيئات الدواء تصل وترتبط */}
        {pumps.map((x, i) => {
          const d = interpolate(drugArrive, [i * 0.15, i * 0.15 + 0.7], [0, 1], clamp);
          return (
            <div key={i} style={{position: 'absolute', left: x - 30 + (1 - d) * (i - 1) * 300, top: 1500 - d * 690, width: 60, height: 60, borderRadius: 16, background: DRUG, boxShadow: `0 0 30px 6px ${DRUG}99`, transform: `rotate(${(1 - d) * 180}deg)`, opacity: d > 0 ? 1 : 0}} />
          );
        })}
        {blocked && pumps.map((x, i) => (
          <div key={i} style={{position: 'absolute', left: x - 38, top: 740, color: '#c0392b', fontSize: 70, fontWeight: 800, opacity: interpolate(f, [270 + i * 5, 280 + i * 5], [0, 1], clamp), fontFamily: fonts.sans}}>✕</div>
        ))}
        {/* نافذة تكبير (callout) على مضخة */}
        {f > 150 && f < 215 && (() => {
          const s = spring({frame: f - 150, fps, config: {stiffness: 120, damping: 24}});
          return (
            <>
              <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
                <rect x={790} y={820} width={80} height={140} fill="none" stroke={INK} strokeWidth={4} />
                <line x1={790} y1={820} x2={120} y2={1110} stroke={INK} strokeWidth={3} opacity={s} />
                <line x1={870} y1={960} x2={620} y2={1470} stroke={INK} strokeWidth={3} opacity={s} />
              </svg>
              <div style={{position: 'absolute', left: 120, top: 1110, width: 500, height: 360, background: '#fff', border: `4px solid ${INK}`, borderRadius: 24, transform: `scale(${s})`, transformOrigin: 'top left', padding: 26, boxSizing: 'border-box'}}>
                <div style={{color: INK, fontSize: 42, fontWeight: 800}}>مضخة البروتون</div>
                <div style={{color: '#6b5a60', fontSize: 30, fontWeight: 700, direction: 'ltr', textAlign: 'right'}}>H⁺/K⁺-ATPase</div>
                <div style={{color: INK, fontSize: 34, fontWeight: 700, marginTop: 18, lineHeight: 1.4}}>آخر خطوة في<br />إنتاج حمض المعدة</div>
              </div>
            </>
          );
        })()}
      </AbsoluteFill>
      <Particles n={30} />
      <Sequence from={85} durationInFrames={125}><Label text="الخلية الجدارية تفرز الحمض" sub="Gastric parietal cell" top={200} /></Sequence>
      <Sequence from={215} durationInFrames={110}><Label text={'أوميبرازول يثبّط المضخة'} sub="Proton-pump inhibitor" top={200} /></Sequence>
    </AbsoluteFill>
  );
};

// 4) النتيجة (أرقام من نشرة الدواء)
const Result: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const rows = [
    ['يبدأ المفعول', 'خلال ساعة'],
    ['أقصى مفعول', 'خلال ساعتين'],
    ['مدة التثبيط', 'حتى ٧٢ ساعة'],
  ];
  return (
    <AbsoluteFill style={{background: BG, ...ar}}>
      <div style={{position: 'absolute', top: 260, right: 80, left: 80, color: INK, fontSize: 70, fontWeight: 800}}>النتيجة: حمض أقل</div>
      {rows.map(([k, v], i) => {
        const s = spring({frame: f - 10 - i * 14, fps, config: {stiffness: 170, damping: 26}});
        return (
          <div key={i} style={{position: 'absolute', top: 520 + i * 260, right: 80, left: 80, height: 210, background: '#fff', borderRadius: 30, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 50px', opacity: s, transform: `translateX(${(1 - s) * -80}px)`, boxShadow: '0 12px 30px rgba(0,0,0,.06)'}}>
            <div style={{color: '#6b5a60', fontSize: 46, fontWeight: 700}}>{k}</div>
            <div style={{color: DRUG, fontSize: 58, fontWeight: 800}}>{v}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', bottom: 330, right: 80, left: 80, color: '#6b5a60', fontSize: 32, fontWeight: 700, lineHeight: 1.5, opacity: interpolate(f, [50, 65], [0, 1], clamp)}}>
        لأن ارتباطه بالمضخة طويل، رغم أن عمره في الدم أقل من ساعة
      </div>
    </AbsoluteFill>
  );
};

// 5) المصدر والتنبيه
const Source: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 12], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: '#140b10', justifyContent: 'center', alignItems: 'center', opacity: o, ...ar}}>
      <div style={{color: '#fff', fontSize: 64, fontWeight: 800, textAlign: 'center', lineHeight: 1.4, padding: '0 80px'}}>استشر طبيبك أو الصيدلي<br />قبل استخدام أي دواء</div>
      <div style={{color: '#b9a9af', fontSize: 30, fontWeight: 700, textAlign: 'center', lineHeight: 1.6, marginTop: 60, padding: '0 90px'}}>
        المصدر: نشرة أوميبرازول الرسمية (DailyMed)، آلية العمل والديناميكا الدوائية
        <br />فيديو تعليمي، وليس بديلاً عن الاستشارة الطبية
      </div>
    </AbsoluteFill>
  );
};

export const MoaDemo: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Sequence durationInFrames={90}><Hook /></Sequence>
    <Sequence from={90} durationInFrames={330}><Cell /></Sequence>
    <Sequence from={420} durationInFrames={150}><Result /></Sequence>
    <Sequence from={570} durationInFrames={120}><Source /></Sequence>
    <Sfx at={0} name="hit" volume={0.6} />
    <Sfx at={88} name="whoosh" />
    <Sfx at={120} name="riser" volume={0.4} />
    <Sfx at={240} name="pop" volume={0.6} />
    <Sfx at={305} name="pop" volume={0.6} />
    <Sfx at={352} name="hit" volume={0.7} />
    <Sfx at={418} name="whoosh" />
    {[430, 444, 458].map((a) => <Sfx key={a} at={a} name="pop" volume={0.5} />)}
    <MusicBed speech={[]} baseDb={-12} />
  </AbsoluteFill>
);
