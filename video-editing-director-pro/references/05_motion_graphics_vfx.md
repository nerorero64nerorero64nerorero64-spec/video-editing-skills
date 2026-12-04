# 05 · الموشن جرافيك والمؤثرات البصرية — الحالة: مُختبَر (2D)، VFX متقدم: جزئي
المصادر: 13-motion-graphics.md، 1maro.motion، Kurzgesagt، brancmotion.
## القواعد
- Easing: expo-out للدخول، in-out للحركة الطويلة · stagger 3–8 فريم بين العناصر · مدد: دخول 8–15 فريم، خروج أسرع.
- لا شيء يظهر "فجأة" بلا حركة، ولا شيء يتحرك بلا سبب.
- Spring (damping 12–16) للبطاقات والنصوص · Bezier مخصص للكاميرا.
- متحدث واحد بلا قطع: جرافيك جديد كل 2–3 ث قرب اليدين (brancmotion).
- رسوم فيكتور مسطحة + توهج + parallax = أسلوب Kurzgesagt.
- مؤثرات مختبرة: Glitch، Film grain، Light flash، Zoom punch، Whip، Parallax، Kinetic text، Counter، Draw circle/underline/arrow، Card3D.
- غير مبني بعد: Rotoscoping، Motion/Camera tracking، Text behind subject (تحتاج segmentation)، Light leaks حقيقية، Motion blur (@remotion/motion-blur مخطط).
## التطبيق
09_code/remotion/src/components (Motion, Effects, Kinetic, Beat, Backgrounds, Titles) · config/motion_presets.json.

## تعديل الشاشة/الشريحة المائلة (v1.2.0، مختبر على صورة صناعية: PSNR 49 dB)
- لا تطبّق homography على الإطار كله: يشوّه المحاضر.
- حدد 4 زوايا (TL,TR,BR,BL) بالبكسل → `09_code/tools/uploaded/rectify_screen.py` → إدراج مستقيم (cutaway أو split).
- كاميرا ثابتة: نفس الزوايا للقطة كلها؛ متحركة: keyframes يدوية وتحقق عند كل انتقال.
- المحاضر أمام الشاشة: matte/rotoscope وضعه فوقها، أو استعمل الشريحة الأصلية، أو اترك اللقطة. لا تخترع محتوى شريحة ولا قيماً طبية.
- الإصلاح الكامل في المكان (إعادة بناء الخلفية) خطة غير مؤتمتة.

## نوابض وتوقيت مقاسة (v1.3.0، media-production-skills + video-motion-craft)
- نسبة التخميد ζ = damping / (2√stiffness). presets: settle 170/26 (ζ≈1.0) · snappy 320/30 (≈0.84) · heavy 120/24 (≈1.1) · playful 180/17 فقط عند الطلب. **أقل من 0.55 = كرتوني.** (قوالبنا القديمة damping 14/stiffness 160 ≈ 0.55: أعلى مما يجب.)
- المدد بالإطارات @30: طاقة 5–9 · محتوى 9–15 · ثقل 15–24 · سينمائي 24–60. دخول واحد ≤24 إطاراً.
- التتابع: min(4, 15/N) إطار للعنصر، مجموع ≤15 إطاراً.
- كل دخول له مكوّن مكاني (لا opacity وحدها). لا حركة خطية على دخول/خروج. لا bounce/elastic.
- عنصر جديد على الشاشة كل ≤90 إطاراً، وأول حركة خلال أول 15 إطاراً.
- ضبابية الحركة فقط للحركات السريعة (≥30px/إطار)، 1–3 مرات في الفيلم، ولا تُطبَّق على نص يُقرأ.

## رسم يدوي بالكود (v1.8.0، مختبر: components/HandDrawn.tsx)
- خط مرسوم باليد: feTurbulence(baseFrequency 0.035) + feDisplacementMap(scale 4)، seed يتغير كل 3 إطارات = "boiling line" بإحساس 8–10 fps مثل الرسوم اليدوية.
- رأس قلم يتبع الرسم بدقة: @remotion/paths getLength + getPointAtLength + getTangentAtLength (الزاوية من atan2 للمماس)، والقلم يختفي عند p=0 أو 1.
- ترتيب الرسام: حدود ← تعبئة شفافة 20% بعد اكتمال الخط (12 إطار) ← النص.
- **خطأ مكتشف:** فلتر SVG على خط مستقيم (bbox عرضه 0) يخفيه كلياً لأن منطقة الفلتر بالنسبة للـbbox = 0. الحل: filterUnits="userSpaceOnUse" بمنطقة كبيرة.
