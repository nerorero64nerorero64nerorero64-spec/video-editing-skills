// ديمو: 9 انتقالات + 6 عناوين عربية (أنماط Mixkit مُعاد بناؤها بالكود، لقطات من فيديوهات صاحب المشروع)
import React from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, spring} from 'remotion';
import {Shot, CutOverlay, TType, SEAM, needsOverlay, TRANSITION_LABELS} from './components/Transitions';
import {BoldLowerThird, SplitLineThird, RhombusTitle, DropTitle, GlitchTitle, AccentBanner, SPRINGS} from './components/ArabicTitles';
import {Sfx, MusicBed} from './components/Effects';
import {fonts} from './fonts';

const L = 40; // طول كل لقطة في قسم الانتقالات
const CLIPS = ['c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'c0'];
const TYPES: TType[] = ['push', 'whip', 'light', 'glitch', 'spin', 'liquid', 'split', 'pull', 'stripes'];
export const TRANS_END = CLIPS.length * L; // 400
const TL = 66; // طول كل عنوان
const TITLE_CLIPS = ['c2', 'c5', 'c7', 'c1', 'c3', 'c6'];
export const MIXKIT_DEMO_FRAMES = TRANS_END + TITLE_CLIPS.length * TL + 20;

const Label: React.FC<{text: string}> = ({text}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - 2, fps, config: SPRINGS.snappy});
  return (
    <div style={{position: 'absolute', top: 230, right: 70, fontFamily: fonts.arabic, direction: 'rtl', fontWeight: 800, fontSize: 46, color: '#fff', background: 'rgba(10,8,20,.72)', padding: '10px 30px', borderRadius: 40, transform: `translateX(${(1 - s) * 60}px)`, opacity: s}}>
      {text}
    </div>
  );
};

const TitleBg: React.FC<{clip: string}> = ({clip}) => (
  <AbsoluteFill>
    <OffthreadVideo src={staticFile(`clips/${clip}.mp4`)} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(7px) brightness(0.6)', transform: 'scale(1.05)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,.1), rgba(0,0,0,.45))'}} />
  </AbsoluteFill>
);

export const MixkitDemo: React.FC = () => {
  const sfx: React.ReactNode[] = [];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {CLIPS.map((c, i) => {
        const inT: TType = i === 0 ? 'cut' : TYPES[i - 1];
        const outT: TType = i === CLIPS.length - 1 ? 'cut' : TYPES[i];
        return (
          <Sequence key={i} from={i * L} durationInFrames={L}>
            <Shot src={`clips/${c}.mp4`} len={L} inT={inT} outT={outT} prevSrc={i > 0 ? `clips/${CLIPS[i - 1]}.mp4` : undefined} prevLen={L} />
            {i > 0 ? <Label text={TRANSITION_LABELS[inT]} /> : null}
          </Sequence>
        );
      })}
      {TYPES.map((t, i) => {
        const cut = (i + 1) * L;
        sfx.push(<Sfx key={'s' + i} at={Math.max(0, cut - (t === 'light' ? 8 : 3))} name={t === 'glitch' ? 'hit' : t === 'light' ? 'riser' : 'whoosh'} volume={t === 'light' ? 0.5 : 0.8} />);
        return needsOverlay(t) ? (
          <Sequence key={'o' + i} from={cut - SEAM[t].exit} durationInFrames={SEAM[t].exit + SEAM[t].entry}>
            <CutOverlay type={t} />
          </Sequence>
        ) : null;
      })}
      {/* قسم العناوين */}
      {TITLE_CLIPS.map((c, i) => (
        <Sequence key={'t' + i} from={TRANS_END + i * TL} durationInFrames={TL}>
          <TitleBg clip={c} />
        </Sequence>
      ))}
      <Sequence from={TRANS_END} durationInFrames={TL}><BoldLowerThird dur={TL} title="فارميدكس" sub="مونتاج وإخراج" /></Sequence>
      <Sequence from={TRANS_END + TL} durationInFrames={TL}><SplitLineThird dur={TL} title="مونتاج احترافي" sub="ريلز · إعلانات · فيديو طبي" /></Sequence>
      <Sequence from={TRANS_END + 2 * TL} durationInFrames={TL}><RhombusTitle dur={TL} words={['كل', 'فيديو', 'يستاهل', 'لمسة']} key_="إخراج" /></Sequence>
      <Sequence from={TRANS_END + 3 * TL} durationInFrames={TL}><DropTitle dur={TL} kicker="قبل وبعد" title="المونتاج" /></Sequence>
      <Sequence from={TRANS_END + 4 * TL} durationInFrames={TL}><GlitchTitle dur={TL} title="فارميدكس" /></Sequence>
      <Sequence from={TRANS_END + 5 * TL} durationInFrames={TL + 20}><AccentBanner dur={TL + 20} title="كلمني على واتساب" sub="0912591010" /></Sequence>
      {sfx}
      {[0, 1, 2, 3, 4, 5].map((i) => <Sfx key={'tp' + i} at={TRANS_END + i * TL + 2} name={i === 3 ? 'hit' : i === 4 ? 'hit' : 'pop'} volume={0.6} />)}
      <MusicBed speech={[]} baseDb={-12} />
    </AbsoluteFill>
  );
};
