# COMMANDS.md — أوامر مختبرة فعلًا

> كل أمر هنا **تم تشغيله واختباره** في 2 ديسمبر 2026 على فيديو تجريبي 1080×1920 (ffmpeg، Linux). PASS = اشتغل وطلع ملف صحيح. وفحصت بصريًا: الكابشن العربي، التكبير، الانتقالات، ومدد التسريع والتبطيء والتجميد. لإعادة الاختبار: `bash 09_code/tests/run.sh` داخل مجلد فيه `a.mp4` و `b.mp4`.

> المسارات نسبية لجذر المكتبة. `a.mp4` و `b.mp4` = فيديوهاتك.

## تحليل وقياس
### معلومات الفيديو (مقاس، مدة، كوديك) — **PASS**
```bash
ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate -of compact a.mp4
```

### كشف أماكن القطع (Scene detection) — **PASS**
```bash
ffmpeg -hide_banner -i a.mp4 -vf "select='gt(scene,0.3)',showinfo" -an -f null - 2>&1 | grep -o 'pts_time:[0-9.]*'
```

### ورقة لقطات (Contact sheet) كل ثانية — **PASS**
```bash
ffmpeg -y -loglevel error -i a.mp4 -vf "fps=1,scale=216:384,tile=6x4" -frames:v 1 sheet.jpg
```

### قياس الـLoudness — **PASS**
```bash
ffmpeg -hide_banner -i a.mp4 -af loudnorm=print_format=summary -vn -f null - 2>&1 | grep -E 'Input Integrated|Input True Peak'
```

### كشف الوقفات (أطول من 0.4ث) — **PASS**
```bash
ffmpeg -hide_banner -i a.mp4 -af silencedetect=n=-35dB:d=0.4 -vn -f null - 2>&1 | grep -o 'silence_[a-z]*: [0-9.]*' | head -6
```

## السرعة والوقت
### تسريع 2x (صورة وصوت) — **PASS**
```bash
ffmpeg -y -loglevel error -i a.mp4 -filter_complex "[0:v]setpts=PTS/2[v];[0:a]atempo=2[a]" -map "[v]" -map "[a]" fast.mp4
```

### تبطيء 0.5x مع توليد إطارات (minterpolate) — **PASS**
```bash
ffmpeg -y -loglevel error -t 2 -i a.mp4 -vf "setpts=2*PTS,minterpolate=fps=30:mi_mode=mci" -an slow.mp4
```

### Freeze frame: تجميد آخر إطار عند 2ث لمدة 1.5ث — **PASS**
```bash
ffmpeg -y -loglevel error -i a.mp4 -vf "trim=0:2,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=1.5" -an freeze.mp4
```

## الصورة والتلوين
### تطبيق LUT — **PASS**
```bash
ffmpeg -y -loglevel error -i a.mp4 -vf "lut3d=04_color/luts/02-teal-orange.cube" -c:a copy lut.mp4
```

### حبيبات فيلم (Film grain) — **PASS**
```bash
ffmpeg -y -loglevel error -t 3 -i a.mp4 -vf "noise=alls=12:allf=t+u" -an grain.mp4
```

### Vignette (تعتيم الأطراف) — **PASS**
```bash
ffmpeg -y -loglevel error -t 3 -i a.mp4 -vf "vignette=PI/4" -an vig.mp4
```

### Zoom punch-in 115% من الثانية 1 — **PASS**
```bash
ffmpeg -y -loglevel error -t 3 -i a.mp4 -vf "scale=w='iw*if(gte(t,1),1.15,1)':h=-2:eval=frame,crop=1080:1920" -an zoom.mp4
```

## الانتقالات
### انتقال Crossfade بين مقطعين — **PASS**
```bash
ffmpeg -y -loglevel error -t 4 -i a.mp4 -t 4 -i b.mp4 -filter_complex "[0:v][1:v]xfade=transition=fade:duration=0.5:offset=3.5[v]" -map "[v]" -an xf_fade.mp4
```

### انتقال Slide (بديل Whip) — **PASS**
```bash
ffmpeg -y -loglevel error -t 4 -i a.mp4 -t 4 -i b.mp4 -filter_complex "[0:v][1:v]xfade=transition=slideleft:duration=0.25:offset=3.75[v]" -map "[v]" -an xf_slide.mp4
```

### انتقال دائرة تنفتح — **PASS**
```bash
ffmpeg -y -loglevel error -t 4 -i a.mp4 -t 4 -i b.mp4 -filter_complex "[0:v][1:v]xfade=transition=circleopen:duration=0.5:offset=3.5[v]" -map "[v]" -an xf_circle.mp4
```

### انتقال وميض أبيض (fadewhite) — **PASS**
```bash
ffmpeg -y -loglevel error -t 4 -i a.mp4 -t 4 -i b.mp4 -filter_complex "[0:v][1:v]xfade=transition=fadewhite:duration=0.4:offset=3.6[v]" -map "[v]" -an xf_flash.mp4
```

## الصوت والقطع
### J-cut: صوت المقطع الثاني يبدأ قبل صورته بـ0.7ث — **PASS**
```bash
ffmpeg -y -loglevel error -t 4 -i a.mp4 -t 4 -i b.mp4 -filter_complex "[0:v][1:v]concat=n=2:v=1:a=0[v];[0:a]atrim=0:3.3,afade=t=out:st=3.0:d=0.3[a0];[1:a]atrim=0:4.7,adelay=3300|3300[a1];[a0][a1]amix=inputs=2:normalize=0[a]" -map "[v]" -map "[a]" jcut.mp4
```

### L-cut: صوت المقطع الأول يستمر 0.7ث فوق صورة الثاني — **PASS**
```bash
ffmpeg -y -loglevel error -t 4 -i a.mp4 -t 4 -i b.mp4 -filter_complex "[0:v][1:v]concat=n=2:v=1:a=0[v];[0:a]apad=pad_dur=1,atrim=0:4.7,afade=t=out:st=4.4:d=0.3[a0];[1:a]atrim=0.7:4,adelay=4700|4700[a1];[a0][a1]amix=inputs=2:normalize=0[a]" -map "[v]" -map "[a]" lcut.mp4
```

### Ducking: الموسيقى تنخفض تحت الكلام (sidechain) — **PASS**
```bash
ffmpeg -y -loglevel error -i a.mp4 -i 05_audio/sfx/music-bed.wav -filter_complex "[1:a]volume=0.6[m];[0:a]asplit=2[v1][v2];[m][v1]sidechaincompress=threshold=0.03:ratio=8:attack=30:release=400[md];[v2][md]amix=inputs=2:normalize=0[a]" -map 0:v -map "[a]" -c:v copy -shortest duck.mp4
```

### إضافة مؤثر صوتي عند 2.5ث — **PASS**
```bash
ffmpeg -y -loglevel error -i a.mp4 -i 05_audio/sfx/whoosh.wav -filter_complex "[1:a]adelay=2500|2500[s];[0:a][s]amix=inputs=2:normalize=0[a]" -map 0:v -map "[a]" -c:v copy sfx.mp4
```

## الكابشن
### حرق كابشن عربي من SRT (يتطلب shaping=complex وإلا تختفي حروف مثل ال و ج) — **PASS**
```bash
printf '1\n00:00:00,500 --> 00:00:02,500\nمرحبا بكم في المونتاج\n' > t.srt && ffmpeg -y -loglevel error -i t.srt t.ass && sed -i 's/^Style: Default,[^,]*,[0-9]*,\([^,]*\),\([^,]*\),\([^,]*\),\([^,]*\),0/Style: Default,Cairo,18,\1,\2,\3,\4,1/; s/,0,2,10,10,10,/,2,2,10,10,40,/' t.ass && ffmpeg -y -loglevel error -t 3 -i a.mp4 -vf "ass=t.ass:fontsdir=07_fonts/ttf:shaping=complex" -an srt.mp4
```

## سكربتات جاهزة
### تصدير جاهز للسوشيال (سكربت) — **PASS**
```bash
bash 09_code/tools/export-social.sh a.mp4 exported.mp4
```

### تنظيف الصوت + -14 LUFS (سكربت) — **PASS**
```bash
bash 09_code/tools/clean-voice.sh a.mp4 voice.mp4
```

### كشف BPM والضربات (سكربت) — **PASS**
```bash
python3 -I 09_code/tools/beats.py 05_audio/sfx/music-bed.wav --out beats.json
```

## ملاحظات مهمة اكتشفتها أثناء الاختبار
- **الكابشن العربي المحروق بـffmpeg**: فلتر `subtitles` العادي أظهر مربعات بدل حروف (ال، ج) مع خطي Cairo و Tajawal. الحل: حوّل SRT إلى ASS واستخدم فلتر `ass` مع **`shaping=complex`**. خط DejaVu Sans اشتغل بدونها لأنه يحتوي أشكال الحروف الجاهزة.
- ملفات woff2 لا تعمل مع ffmpeg/libass: استخدم ملفات TTF من `07_fonts/ttf/`.
- عند تشغيل ffmpeg داخل حلقة `while read` أضف `</dev/null` وإلا يأكل ffmpeg باقي الأسطر.
- `minterpolate` (تبطيء بتوليد إطارات) بطيء وقد يشوّه الحركة السريعة؛ التصوير بـ60fps أفضل.

## Remotion (مختبر)
```bash
cd 09_code/remotion && npm install
npx remotion studio
npx remotion render src/index.ts AdDemo out/ad.mp4
# في بيئة بدون Chrome: --browser-executable=/path/to/chrome-headless-shell
```
التراكيب المختبرة: Demo، AdDemo، Round3Demo، Round7Demo، Round8Demo. كلها رُندرت وفُحصت بصريًا، والفيديوهات في `10_demo_videos/`.

## إضافات v1.2.0 (من المهارات المرفوعة، مختبرة 2026-12-02)
### 25 · تصدير بحجم ملف محدد (مرورين)
```bash
# kbps_video = MB*8000*0.96/DUR - 128   (مثال: 6 MB / 33.4 ث → 5.78 MB فعلياً)
ffmpeg -i IN -c:v libx264 -preset slow -b:v ${K}k -pass 1 -an -f null /dev/null
ffmpeg -i IN -c:v libx264 -preset slow -b:v ${K}k -pass 2 -c:a aac -b:a 128k -movflags +faststart OUT.mp4
```
### 26 · ملاءمة أي فيديو لإطار بلا مط (حواف)
`-vf "scale=W:H:force_original_aspect_ratio=decrease:force_divisible_by=2,pad=W:H:(ow-iw)/2:(oh-ih)/2,setsar=1"`
### 27 · قص خشن من JSON
`python3 09_code/tools/uploaded/render_timeline.py IN timeline.json OUT.mp4` (timeline: {"aspect":"portrait","segments":[{"start":0,"end":12}]})
### 28 · تعديل شريحة مائلة (OpenCV)
`pip install opencv-python-headless` ثم `python3 09_code/tools/uploaded/rectify_screen.py frame.png corners.json out.png` (الزوايا TL,TR,BR,BL بالبكسل)

## إضافات v1.6.0 (مختبرة 2026-12-03)
```bash
# فحص جودة كامل قبل التسليم (يخرج بكود 1 عند الفشل) + لوحة لقطات
python3 -I 09_code/tools/uploaded/qa_video.py final.mp4 --w 1080 --h 1920 --fps 30 --dur 15 --max-mb 50 --sheet sheet.jpg
#   --allow-silence للفيديو الصامت عمداً. تنبيه: blackdetect يعتبر الخلفيات الداكنة جداً (#0f1222) سوداء؛ تحقق بالعين.
# مرحلة إنهاء لأي رندر Remotion: مدى tv + yuv420p + faststart + loudnorm ديناميكي
ffmpeg -i in.mp4 -vf "scale=in_range=full:out_range=tv,format=yuv420p" -c:v libx264 -profile:v high -crf 16 -preset medium \
  -af "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000" -c:a aac -b:a 192k -movflags +faststart out.mp4 </dev/null
# إذا بقي أقل من −15 LUFS: أعد على الصوت فقط
ffmpeg -i out.mp4 -c:v copy -af "volume=1.7dB,loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000" -c:a aac -b:a 192k -movflags +faststart out2.mp4 </dev/null
```
