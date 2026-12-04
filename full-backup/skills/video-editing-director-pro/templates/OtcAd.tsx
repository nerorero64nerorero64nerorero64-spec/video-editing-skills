// قالب إعلان دواء بدون وصفة (OTC) — نمط "مشهد حياة دافئ ← لقطة منتج بيضاء باردة" + سطر امتثال ظاهر.
// القواعد (STYLE: Pharma OTC ad): لا ادعاء شفاء مطلق، لا مقارنات غير موثقة، الاستعمالات من النشرة حرفياً،
// لا أرقام غير موجودة في النشرة، "استشر طبيبك أو الصيدلي" ظاهر، الدواء هو اللون المشبع الوحيد.
// المثال الافتراضي (تحقق 2026-12-03): DailyMed setid 0d67bb52-7ae3-439e-9e47-4e21eb0ca352، Uses: "temporarily relieves minor aches and pains due to: ... headache ..." و"temporarily reduces fever".
// يجب أن يراجع صيدلي النص قبل النشر، ويتبع قوانين الإعلان الدوائي المحلية.
import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig, Sequence} from 'remotion';
import {Sfx, MusicBed} from './components/Effects';
import {fonts} from './fonts';

export type OtcAdProps = {
  hook: string[]; // كلمات الخطّاف، تظهر كلمة كلمة
  problem: string;
  product: string;
  strength: string;
  uses: string[]; // من النشرة فقط
  warning: string;
  source: string;
  accent: string; // لون الدواء الوحيد المشبع
};

export const OTC_DEFAULTS: OtcAdProps = {
  hook: ['صداع', 'في', 'نص', 'يومك؟'],
  problem: 'الألم يوقف شغلك',
  product: 'اسم المنتج',
  strength: 'باراسيتامول 500 ملغ',
  uses: ['يخفف مؤقتاً الصداع والآلام البسيطة', 'يخفض الحرارة مؤقتاً'],
  warning: 'اقرأ النشرة ولا تتجاوز الجرعة · استشر طبيبك أو الصيدلي',
  source: 'المصدر: نشرة Acetaminophen 500 mg (DailyMed، Uses، 12/2025)',
  accent: '#1E88E5',
};
export const OTC_FRAMES = 450; // 15 ث @30

const C = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const SETTLE = {stiffness: 170, damping: 26};
const SNAPPY = {stiffness: 320, damping: 30};
const HEAVY = {stiffness: 120, damping: 24};
const ar: React.CSSProperties = {fontFamily: fonts.arabic, direction: 'rtl', fontWeight: 800, lineHeight: 1.35};
const CUT = 210; // لحظة الانتقال من الدافئ إلى الأبيض

/** خلفية: دافئ (كهرماني) قبل القطع ← أبيض بارد بعده، مع دفع كاميرا بطيء 1→1.12 */
const Backdrop: React.FC = () => {
  const f = useCurrentFrame();
  const warm = f < CUT;
  const push = interpolate(f, warm ? [0, CUT] : [CUT, OTC_FRAMES], [1, 1.12], {...C, easing: Easing.inOut(Easing.cubic)});
  return (
    <AbsoluteFill style={{background: warm ? 'radial-gradient(circle at 60% 35%, #ffcf8a 0%, #d9813f 45%, #5a2a12 100%)' : 'radial-gradient(circle at 50% 40%, #ffffff 0%, #eef3f8 55%, #cfd9e4 100%)', transform: `scale(${push})`}} />
  );
};

/** الخطّاف: كلمات كاملة تدخل من اليمين بنابض سريع (stagger 4 إطارات) */
const Hook: React.FC<{words: string[]}> = ({words}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const out = Easing.in(Easing.poly(4))(interpolate(f, [80, 90], [0, 1], C));
  return (
    <AbsoluteFill style={{...ar, justifyContent: 'center', alignItems: 'center', padding: '0 80px'}}>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: '0 26px', justifyContent: 'center', fontSize: 132, color: '#fff', textShadow: '0 8px 40px rgba(60,20,0,.55)'}}>
        {words.map((w, i) => {
          const s = spring({frame: f - 4 - i * 4, fps, config: SNAPPY});
          return <span key={i} style={{display: 'inline-block', opacity: Math.min(1, s * 2) * (1 - out), transform: `translateX(${(1 - s) * 80 - out * 120}px)`}}>{w}</span>;
        })}
      </div>
    </AbsoluteFill>
  );
};

/** المشكلة: رأس مبسّط وحلقات ألم نابضة (رمز، لا تشريح) + الجملة */
const Problem: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: SETTLE});
  const t = spring({frame: f - 10, fps, config: SETTLE});
  const out = Easing.in(Easing.poly(4))(interpolate(f, [110, 120], [0, 1], C));
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: 1 - out}}>
      <svg width={560} height={560} viewBox="-280 -280 560 560" style={{transform: `scale(${0.85 + 0.15 * s})`, opacity: s, marginTop: -260}}>
        {[0, 1, 2].map((k) => {
          const p = ((f + k * 15) % 45) / 45;
          return <circle key={k} cx={40} cy={-95} r={40 + p * 150} fill="none" stroke="#ffe3c2" strokeWidth={10 * (1 - p)} opacity={1 - p} />;
        })}
        <circle cx={0} cy={-40} r={120} fill="#3b1a0a" opacity={0.85} />
        <rect x={-70} y={60} width={140} height={150} rx={60} fill="#3b1a0a" opacity={0.85} />
      </svg>
      <div style={{...ar, position: 'absolute', top: 1180, fontSize: 92, color: '#fff', textShadow: '0 6px 30px rgba(60,20,0,.6)', opacity: t, transform: `translateY(${(1 - t) * 40}px)`}}>{text}</div>
    </AbsoluteFill>
  );
};

/** وميض ضوء يخفي القطع (0.3 ث) */
const Flash: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 5, 10], [0, 1, 0], C);
  return <AbsoluteFill style={{background: '#fff', opacity: o}} />;
};

/** لقطة المنتج: علبة 2.5D بلون الدواء فقط، تدور قليلاً ثم تثبت، ظل ناعم */
const Packshot: React.FC<{product: string; strength: string; accent: string}> = ({product, strength, accent}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: HEAVY});
  const end = spring({frame: f - 160, fps, config: SETTLE});
  const rot = interpolate(f, [0, 60], [-28, -14], {...C, easing: Easing.out(Easing.cubic)}) + Math.sin(f / 30) * 1.5;
  return (
    <AbsoluteFill style={{justifyContent: 'flex-start', alignItems: 'center', paddingTop: 330, perspective: 1600}}>
      <div style={{position: 'relative', width: 420, height: 560, transformStyle: 'preserve-3d', transform: `translateY(${(1 - s) * 220 + end * 180}px) rotateY(${rot * (1 - end)}deg) rotateX(${6 * (1 - end)}deg) scale(${(0.8 + 0.2 * s) * (1 + 0.25 * end)})`, opacity: Math.min(1, s * 2)}}>
        {/* الوجه الأمامي */}
        <div style={{...ar, position: 'absolute', inset: 0, borderRadius: 18, background: `linear-gradient(160deg, #ffffff 0%, #f4f7fb 60%, #e6edf5 100%)`, boxShadow: 'inset -26px 0 30px -10px rgba(20,40,70,.18), inset 0 0 0 2px rgba(0,0,0,.05), 0 30px 60px rgba(20,40,70,.18)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: 'translateZ(70px)', overflow: 'hidden'}}>
          <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 150, background: accent}} />
          <div style={{position: 'absolute', top: 42, fontSize: 58, color: '#fff'}}>{product}</div>
          <div style={{marginTop: 120, fontSize: 36, color: '#23344a', whiteSpace: 'nowrap'}}>{strength}</div>
          <div style={{marginTop: 26, width: 90, height: 90, borderRadius: 45, border: `10px solid ${accent}`}} />
        </div>
      </div>
      <div style={{position: 'absolute', top: 960, width: 520, height: 50, borderRadius: '50%', background: 'rgba(20,40,70,.25)', filter: 'blur(18px)', opacity: s * (1 - end)}} />
    </AbsoluteFill>
  );
};

/** الاستعمالات: بطاقات تبني واحدة واحدة (stagger 10 إطارات)، علامة صح بلون الدواء */
const Uses: React.FC<{uses: string[]; accent: string}> = ({uses, accent}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill style={{...ar, justifyContent: 'flex-start', alignItems: 'center', paddingTop: 1060, gap: 22}}>
      {uses.map((u, i) => {
        const s = spring({frame: f - i * 10, fps, config: SETTLE});
        const o = Easing.in(Easing.poly(4))(interpolate(f, [115 + i * 3, 123 + i * 3], [0, 1], C));
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, background: '#fff', borderRadius: 26, padding: '20px 34px', boxShadow: '0 10px 30px rgba(20,40,70,.12)', fontSize: 46, color: '#1b2a3d', opacity: s * (1 - o), transform: `translateX(${(1 - s) * 70 - o * 90}px)`, maxWidth: 940}}>
            <svg width={46} height={46} viewBox="0 0 46 46"><circle cx={23} cy={23} r={23} fill={accent} /><path d="M13 24 l7 7 l13 -15" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={40} strokeDashoffset={40 * (1 - s)} /></svg>
            <span>{u}</span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/** سطر الامتثال والمصدر: فوق منطقة الأمان السفلية (15%)، يبقى حتى النهاية */
const Compliance: React.FC<{warning: string; source: string}> = ({warning, source}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: SETTLE});
  return (
    <AbsoluteFill style={{...ar, justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 300, opacity: s}}>
      <div style={{fontSize: 38, color: '#fff', background: '#22324a', borderRadius: 18, padding: '16px 36px', textAlign: 'center', maxWidth: 940}}>
        {warning.split(' · ').map((l, i) => <div key={i}>{l}</div>)}
      </div>
      <div style={{fontSize: 26, color: '#55657a', fontWeight: 700, marginTop: 14}}>{source}</div>
    </AbsoluteFill>
  );
};

export const OtcAd: React.FC<Partial<OtcAdProps>> = (p) => {
  const P = {...OTC_DEFAULTS, ...p};
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <Backdrop />
      <Sequence from={0} durationInFrames={90}><Hook words={P.hook} /></Sequence>
      <Sequence from={90} durationInFrames={120}><Problem text={P.problem} /></Sequence>
      <Sequence from={CUT} durationInFrames={OTC_FRAMES - CUT}><Packshot product={P.product} strength={P.strength} accent={P.accent} /></Sequence>
      <Sequence from={CUT + 45} durationInFrames={OTC_FRAMES - CUT - 45}><Uses uses={P.uses} accent={P.accent} /></Sequence>
      <Sequence from={CUT + 90} durationInFrames={OTC_FRAMES - CUT - 90}><Compliance warning={P.warning} source={P.source} /></Sequence>
      <Sequence from={CUT - 5} durationInFrames={10}><Flash /></Sequence>
      <Sfx at={4} name="pop" volume={0.6} />
      <Sfx at={90} name="whoosh" volume={0.6} />
      <Sfx at={CUT - 14} name="riser" volume={0.5} />
      <Sfx at={CUT + 6} name="hit" volume={0.5} />
      <Sfx at={CUT + 45} name="pop" volume={0.5} />
      <Sfx at={CUT + 55} name="pop" volume={0.5} />
      <Sfx at={368} name="whoosh" volume={0.5} />
      <MusicBed speech={[]} baseDb={-12} />
    </AbsoluteFill>
  );
};
