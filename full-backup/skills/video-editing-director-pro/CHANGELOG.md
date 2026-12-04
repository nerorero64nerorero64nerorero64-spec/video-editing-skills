# CHANGELOG — Professional Video Editing Master Library
## v1.9.0 — 2026-12-03 (رسومات طبية بالكود)
- MedicalIcons.tsx: 6 أيقونات طبية SVG بكود ألوان ثابت واتجاه تشريحي صحيح + medical-icons-demo.mp4 (11.8ث، qa_video PASS). قواعد في 03، COMMON_MISTAKES 35–36.
## v1.8.0 — 2026-12-03 (HTML والخلفيات والرسم)
- MotionBackgrounds.tsx: 6 خلفيات متحركة بالكود + Grain + BgIn. HandDrawn.tsx: خط يدوي مهتز + قلم يتبع الرسم + تعبئة لاحقة. ديمو backgrounds-drawing-demo.mp4 (15ث، qa_video PASS).
- قواعد في 13 و05؛ COMMON_MISTAKES 32–34.
## v1.7.0 — 2026-12-03 (سبورة طبية)
- قالب Whiteboard.tsx (write-on بالخط، عربي بكلمات كاملة، ترتيب كشف عقد←أسهم←أسماء) + whiteboard-ppi-demo.mp4 (13ث، −14.7 LUFS، qa_video PASS). المحتوى: آلية أوميبرازول من نشرة DailyMed 12.1.
## v1.6.0 — 2026-12-03 (فحص جودة آلي + إعلان دواء OTC)
- qa_video.py (فكرة video-qa، MIT، كود جديد): فحص كامل بأمر واحد. كشف في ديموهات المكتبة 8 بصيغة yuvj420p و5 تحت −14 LUFS ومدة Mixkit الحقيقية 27.2ث؛ صُلّحت كلها وأعيد فحصها (PASS).
- قالب OtcAd.tsx + otc-ad-demo.mp4 (15ث، −14.7 LUFS): استعمالات باراسيتامول من نشرة DailyMed (تحقق 2026-12-03)، سطر امتثال، نهاية المنتج وحده.
- COMMON_MISTAKES 28–31، أوامر الإنهاء في COMMANDS، قسم القالب في 02 والأداة في 15.
## v1.5.0 — 2026-12-03 (بيانات + نوابض)
- data-animation-skills: قواعد تحريك الرسوم البيانية والإنفوجرافيك وتحويل العرض التقديمي لفيديو (00_KNOWLEDGE/16_templates_examples.md).
- إصلاح النوابض المرتدة في القوالب القديمة (22 موضعاً في 13 ملفاً) إلى settle 170/26 · snappy 320/30 · heavy 120/24؛ ZoomPunch 260/22 (ζ≈0.68). أُبقي Overshoot في Motion.tsx مقصوداً. tsc نظيف؛ لم يُعد رندر الديموهات.
## v1.4.0 — 2026-12-03 (قراءة معمّقة)
- Manim: مُثبت ومختبر بالعربي (Pango + Cairo)؛ قالب 08_templates/manim/ppi_scene.py + manim-ppi-arabic-demo.mp4؛ قاعدة: لا Write مع العربي.
- OpenMontage (AGPL، أفكار فقط): فحص خطر العرض التقديمي على 6 محاور + قواعد المراجع (08).
- edit-master وhermes (MIT): ترتيب كشف المخططات وتوقيتاتها، توقيت السبورة على الكلام، الـ paper edit (02).
## v1.2.2 — 2026-12-03 (محاضرة القولون العصبي v3 — رفض النسخة الثابتة)
- صاحب المشروع رفض النسخة "الثابتة": لازم تغيير بصري كل 2–5ث. الحل: تقسيم كل مقطع كلام إلى ~3.6ث وتدوير 4 أوضاع (واسعة/قريبة/مقسومة شاشة+محاضر/شاشة كاملة) + Punch-in 7% وMotion blur أفقي 4 إطارات عند كل قطع.
- رسوم طبية 2D بـOpenCV مرتبطة بجمل المحاضر (إنذار، محور الدماغ-الأمعاء، انقباض سريع/بطيء، فرط حساسية، توتر) في لوحة HUD، والشاشة تنتقل فوق أثناءها.
- كلمات مفتاحية ضخمة بـASS (\fscx40→118→100) بألوان: ذهبي/سماوي/أحمر للتنبيه.
- غير منفذ لقلة الرصيد/الأدوات: 3D، Rotoscoping، Tracking حقيقي، ترجمة كلمة بكلمة (التفريغ اللهجي غير دقيق).
## v1.3.0 — 2026-12-02 (Mixkit + 54 مستودعاً)
- Mixkit: ترخيص مجاني تجاري؛ 24 انتقالاً و8 عناوين حُللت؛ Transitions.tsx (10 أنواع) + ArabicTitles.tsx (6) + mixkit-transitions-titles-demo.mp4 (−14.2 LUFS).
- مراجعة 4 مستودعات (REVIEW.md دفعة 2) وفرز ~50 ZIP (BATCH3_TRIAGE.md).
- قواعد جديدة: قانون الوصلة (09)، نوابض ζ ومدد بالإطارات (05)، عناوين عربية وRTL flex (12)، قص الكلام 30ms fade وحدود الكلمات (06)، COMMON_MISTAKES 23–26.
## v1.2.1 — 2026-12-03 (مونتاج محاضرة القولون العصبي — دروس مستفادة)
- المصدر كان HDR (HLG/BT.2020): لازم tonemap (zscale+tonemap=hable) قبل أي تلوين، وإلا تطلع الصورة باهتة.
- تصحيح ميلان الشاشة: Homography من 4 زوايا الشاشة (OpenCV) على الإطار كامل؛ الكاميرا ثابتة فما احتجنا Tracking، والمحاضر ما تشوّه لأن الميلان كان دوران ~2.5° تقريباً.
- إزالة السلك والفيش: Clean plate (median لإطارات كل 12ث) + inpaint، ثم نعوّض فقط حيث ما فيش المحاضر (فرق عن الـplate + MORPH_OPEN حتى ما يعتبر السلك المتحرك شخص). يبقى أثر خفيف على الإزار والأرضية.
- التفريغ العربي بدون HuggingFace: نموذج sherpa-onnx whisper-medium int8 من GitHub releases + silero_vad. لازم set_option('max_tokens_per_second','25') وإلا يقص الجمل، ولا تقرأ result.tokens (يسبب UnicodeDecodeError في العربي).
- قص الصمت عبر مقاطع VAD (حشوة 0.12/0.22ث ودمج الفجوات < 0.35ث) + تبديل الزوم 1.0/1.28 كل ~7ث يخفي الـjump cuts.
- الموسيقى أصلية مولّدة بـnumpy، والـducking بمتوسط متحرك cumsum (np.convolve بنواة كبيرة بطيء جداً).
- صاحب المشروع: الترجمة الكاملة مش شرط؛ يكفي عناوين ومصطلحات.
## v1.2.0 — 2026-12-02 (التعلم من 5 مهارات مرفوعة)
- مراجعة واختبار: video-editing-director-pro (نسختك)، video-audio-export-pro، cinematic-video-styles، screen-perspective-repair، والحزمة → 11_references/uploaded_skills/REVIEW.md.
- جديد: مونتاج المحاضرة الطبية الطويلة (02)، تعديل الشاشة المائلة (05 + أداة)، حواجز أمان التقنيات (09)، 8 LUTs (11)، 4 أدوات (15)، COMMANDS 25–28، COMMON_MISTAKES 20–22.
- مرفوض: صوت loudnorm مرور واحد −16 (قيس −16.8)، رفع مهارتين بنفس الاسم، luxury-dark كبديل low-key.
## v1.1.0 — 2026-12-02 (الطبي والصيدلاني)
- 4 مراجع طبية شوهدت عبر المتصفح: AXS Studio (ADC MOA 3D)، Alila (مضادات حيوية 2D)، Osmosis (مثبطات ACE سبورة)، إعلان باراسيتامول (مولّد بالذكاء الاصطناعي) → 11_references/web/medical/.
- قالب MoaDemo (أوميبرازول، موثق من نشرة DailyMed 12.1/12.2) + moa-demo.mp4 + لقطات المراجعة.
- 01_styles/medical/STYLE_GUIDE.md · تحديث 02 و03 و16 · COMMON_MISTAKES 16–18 · المهارة v1.1.0.
## v1.0.0 — 2026-12-02
- إعادة تسمية المكتبة: **Professional Video Editing Master Library** (المجلد: MASTER_VIDEO_EDITING_LIBRARY).
- 00_KNOWLEDGE: 16 مجالاً (سينمائي، طبي/تعليمي، أنيميشن طبي 3D [stub]، إعلانات وفخامة، موشن، ريلز، سرد، انتباه، انتقالات وكاميرا، صوت، ألوان، خطوط، تصميم مشاهد، قواعد المحترفين، أكواد، قوالب).
- COMMON_MISTAKES.md (15 خطأ وقاعدة) · مهارة video-editing-director-pro v1.0 · نسخ ZIP في /mnt/project-files/backups/.
## v0.4 — 2026-12-02 (التعليمي)
- 5 مراجع تعليمية (Kurzgesagt، Ali Abdaal، Johnny Harris، Veritasium، الدحيح) + Vox · 01_styles/educational/STYLE_GUIDE.md · قالب EduDemo + edu-demo.mp4.
## v0.3 — 2026-12-02 (مراجع الويب)
- المتصفح المدمج على جهاز صاحب المشروع + tools/browser-video-analyzer.js · 12 مرجعاً (Apple، Nike، Netflix، Chanel، Vox، MrBeast، Shorts، TikTok عربي).
## v0.2 — 2026-12-02 (المرحلة 1)
- بنية المكتبة 01–12 + config/7 JSON · COMMANDS.md 24 أمراً PASS · إصلاح الكابشن العربي المحروق · 5 STYLE_GUIDE من رفعيات صاحب المشروع.
## v0.1 — 2026-12-02
- تحليل 7 فيديوهات مرفوعة، أدلة 08–14، 5 LUTs، أدوات الصوت والتصدير والإيقاع، Remotion kit + 5 ديمو.
