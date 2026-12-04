# Remotion Style Kit — قوالب الستايلات المتعلمة

مشروع Remotion جاهز يحوّل الستايلات التي تعلمناها من الفيديوهات السبعة إلى **قوالب برمجية** تقدر تعيد استخدامها.
Remotion = تصنع الفيديو بكود React بدل التايملاين. كل شيء (الكابشن، الحركة، الألوان) يُكتب مرة واحدة ويُعاد استخدامه.

## التشغيل على جهازك
1. ثبّت Node.js (نسخة 18 أو أحدث) من nodejs.org.
2. افتح الطرفية (Terminal) داخل هذا المجلد واكتب:
   ```
   npm install
   npm run studio
   ```
   سيفتح Remotion Studio في المتصفح: تشاهد كل قالب وتعدّل عليه مباشرة.
3. للرندر (إخراج الفيديو):
   ```
   npx remotion render src/index.ts Demo out/video.mp4
   ```

## استخدام فيديوك أنت
- ضع ملف الفيديو في مجلد `public` (مثلًا `public/me.mp4`).
- في الـStudio اختر Demo، ومن لوحة Props اكتب `mySrc: "me.mp4"`. أو من الطرفية:
  ```
  npx remotion render src/index.ts Demo out/video.mp4 --props='{"mySrc":"me.mp4"}'
  ```

## القوالب الموجودة (وأي حساب أُخذت منه)
| الملف | ماذا يفعل | المصدر |
|---|---|---|
| `captions/WordCaptions.tsx` → `pynkMono` | كلمة واحدة، monospace صغير، صندوق أسود | @mr_pynk |
| `captions/WordCaptions.tsx` → `kevinSerif` | جملة أعلى يسار، sans + كلمة مائلة ضخمة + ذهبي | @kevinqvd |
| `captions/WordCaptions.tsx` → `arabicBilingual` | عربي عريض + الإنجليزي أزرق مائل | @abdallah.khraisat |
| `captions/WordCaptions.tsx` → `glowBig` | كلمة عملاقة متوهجة بتدرج أزرق | @raw.to.reel |
| `components/SplitScreen.tsx` | شاشة منقسمة: `rounded` أو `blur` | mr_pynk / abdallah |
| `components/FlashTransition.tsx` | وميض أبيض-أزرق بين الأقسام | mr_pynk |
| `components/CommentHook.tsx` | Hook رد على تعليق + عنوان كروم | raw.to.reel |
| `components/BeforeAfter.tsx` | بطاقتان مائلتان قبل/بعد | raw.to.reel / kevinqvd |
| `components/Backgrounds.tsx` | ستارة خطوط زرقاء-بنفسجية، أسود بتوهج أصفر | raw.to.reel / abdallah |
| `components/Titles.tsx` | عنوان LED "SKILL of the week"، جملة ضخمة، بطاقة PROMPT تُكتب حرفًا حرفًا، CTA | الكل |

## الإضافات الجديدة (الدفعة الثانية)
| الملف | ماذا يفعل |
|---|---|
| `components/Effects.tsx` → `ZoomPunch` | تكبير مفاجئ على الكلمة المهمة بدل القطع |
| `components/Effects.tsx` → `WhipIn` / `WhipOut` | دخول/خروج بسحب سريع مع ضبابية حركة |
| `components/Effects.tsx` → `Glitch` | انقسام ألوان RGB لعدة إطارات |
| `components/Effects.tsx` → `ColorGrade` | تلوين جاهز: `flat` (قبل)، `warmMuted`، `tealOrange`، `coolTech`، مع حبيبات `grain` |
| `components/Effects.tsx` → `ProgressBar` | شريط تقدم أعلى الشاشة |
| `components/Effects.tsx` → `SafeZoneGuide` | يظهر بالأحمر الأماكن التي تغطيها أزرار تيك توك (للمعاينة فقط) |
| `components/Effects.tsx` → `Sfx` | مؤثر صوتي في إطار محدد: `whoosh`, `pop`, `hit`, `riser` |
| `components/Effects.tsx` → `MusicBed` | موسيقى خلفية تنخفض تلقائيًا 10 dB أثناء الكلام (Ducking) |
| `AdDemo.tsx` | إعلان 20 ث كامل بالصوت: Hook ← قبل ← بعد ← 3 مزايا ← CTA |

الأصوات في `public/sfx` صنعتها بنفسي بـffmpeg (بسيطة ومجانية بدون حقوق). للإعلانات الحقيقية استبدلها بأصوات أقوى من مكتبة مثل CapCut أو Artlist أو Epidemic Sound بنفس الأسماء.

رندر الإعلان التجريبي:
```
npx remotion render src/index.ts AdDemo out/ad.mp4
```

## الإضافات الجديدة (الجولة الثالثة)
| الملف | ماذا يفعل |
|---|---|
| `captions/KaraokeCaptions.tsx` | كابشن كاريوكي: الجملة ظاهرة والكلمة المنطوقة داخل صندوق ملوّن. يدعم العربي |
| `components/Kinetic.tsx` | Kinetic typography: `maskUp`، `scaleSlam`، `slideSide`، `stretch` (للإنجليزي فقط) |
| `components/SpeedRamp.tsx` | تغيير سرعة اللقطة على درجات (مثل 1x ← 2x ← 4x ← 2x ← 0.5x ← 1x) |
| `fonts.ts` | خطوط عربية إضافية: Tajawal، IBM Plex Sans Arabic، Readex Pro، Almarai |
| `Round3Demo.tsx` | عرض 17 ث: مقارنة الخطوط العربية، الكاريوكي، Kinetic، Speed ramp |

ملفات التلوين LUT موجودة في مجلد منفصل: `/mnt/project-files/luts/`. طبّقها بعد الرندر:
```
ffmpeg -i out/video.mp4 -vf lut3d=../luts/02-teal-orange.cube -c:a copy out/video-graded.mp4
```

## الإضافات الجديدة (الجولة 7: موشن جرافيك)
| `components/Motion.tsx` | ماذا يفعل |
|---|---|
| `EASE` | منحنيات حركة جاهزة (expo out للدخول، in للخروج) |
| `Counter` | عدّاد أرقام يتصاعد ويبطئ في النهاية ($3,150، 100K) |
| `DrawCircle` / `DrawUnderline` | دائرة وخط كأنهم مرسومين باليد حول/تحت كلمة |
| `DrawArrow` | سهم منحني يترسم ويشير لعنصر |
| `LowerThird` | اسم + صفة بشريط ملون، يدعم العربي |
| `Card3D` | بطاقة تميل بمنظور ثلاثي الأبعاد (لعرض شاشة تطبيق أو منتج) |
| `Parallax` | طبقات تتحرك بسرعات مختلفة لإحساس العمق |
عرضها كلها: `Round7Demo` → `round7-demo.mp4`.

## الإضافات الجديدة (الجولة 8: المونتاج على الإيقاع)
1. احسب الضربات من موسيقاك: `python3 ../tools/beats.py music.mp3 --out src/data/my.beats.json`
2. استخدم `components/Beat.tsx`:
   - `BeatCuts`: قطع بين لقطاتك كل 1 أو 2 أو 4 ضربات.
   - `BeatPulse`: نبضة تكبير صغيرة على كل ضربة.
   - `BeatFlash`: فلاش أبيض على الضربات القوية.
   - `BeatShake`: اهتزاز كاميرا خفيف على الضربات القوية.
العرض: `Round8Demo` → `round8-demo.mp4`.

## كتابة الكابشن
أسهل طريقة: `evenWords('جملتك هنا', بداية_بالثواني, مدة_الكلمة)`.
- ضع `*` قبل الكلمة لتصير **مائلة ضخمة**: `'i can add fancy *captions'`
- ضع `^` قبل الكلمة لتأخذ **لون التمييز**: `'like ^this.'`

للتوقيت الحقيقي مع صوتك: فرّغ الصوت بـWhisper (Remotion عنده حزمة `@remotion/install-whisper-cpp`) وحوّل الناتج إلى قائمة `{text, start, end}`.

## ملاحظات
- المقاس 1080×1920 (9:16) و30 إطار/ثانية، مثل كل الفيديوهات المرجعية.
- الخطوط محفوظة في `public/fonts` (Inter, Instrument Serif, JetBrains Mono, Cairo, Anton, Silkscreen) فيشتغل بدون إنترنت. هي بدائل مجانية قريبة، وليست بالضرورة نفس خطوط الحسابات الأصلية.
- `round8-demo.mp4` مونتاج على الإيقاع.
- `round7-demo.mp4` عرض الموشن جرافيك.
- `round3-demo.mp4` عرض الجولة الثالثة.
- `ad-demo.mp4` إعلان تجريبي 20 ثانية بالصوت.
- `demo.mp4` فيديو تجريبي 24 ثانية مرسوم بمجسّم بدل شخص حقيقي، فقط لإظهار القوالب.
- ترخيص Remotion: مجاني للأفراد والشركات الصغيرة (3 موظفين أو أقل)، والشركات الأكبر تحتاج ترخيص شركة.
