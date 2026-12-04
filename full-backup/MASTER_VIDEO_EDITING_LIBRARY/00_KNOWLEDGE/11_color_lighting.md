# 11 · تصحيح الألوان والإضاءة السينمائية — الحالة: مُختبَر
## القواعد (من قياسات المراجع)
- **Low-key** (سطوع 20–60/255) = سينمائي/فخامة/دراما · **High-key** (110–230) = UGC، تعليمي، استوديو نظيف.
- **Teal & orange** للتريلر والأكشن (R−B يتأرجح −27..+42).
- **Grade بلون المنتج/الفكرة** (Chanel أزرق، Apple دافئ ذهبي، Kurzgesagt بارد مشبع).
- **أبيض وأسود + تباين عالٍ + grain** = جدية (Nike).
- تشبع منخفض (0.1–0.3) لأسلوب "نظيف/واقعي"، عالٍ (0.6–0.9) للرسوم.
- لقطة واحدة بحرارة معاكسة كل فترة = كسر رتابة.
- إضاءة: نافذة/مصدر خلفي ساطع + ظلال على الوجه (الدحيح، Nike chiaroscuro).
## التطبيق
04_color/luts: 01-warm-muted، 02-teal-orange، 03-cool-tech، 04-film-fade، 05-flat-before (.cube 33³ مختبرة) + lut-comparison.jpg · FFmpeg lut3d، colorbalance، hue=s=0، vignette، noise · Remotion `ColorGrade`.

## 8 LUTs إضافية (v1.2.0) — 04_color/luts/uploaded_v1.2/
medical-clean، soft-warm، documentary-natural، cinema-teal-warm، social-pop، cool-tech-b، luxury-dark، monochrome-editorial. 17 نقطة SDR، لا تقص الأسود/الأبيض، **تأثيرها خفيف** (مقارنة: comparison.jpg). luxury-dark لا يحقق low-key وحده (اخفض exposure قبله). لا تستعمل أبيض وأسود على صور سريرية أو شرائح ملوّنة بالرمز. لا تطبّق LUT SDR على لقطات log/HDR بلا تحويل.
