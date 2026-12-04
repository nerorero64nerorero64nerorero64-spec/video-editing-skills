#!/usr/bin/env bash
# تنظيف صوت الكلام + ضبط مستوى الصوت للسوشيال ميديا (-14 LUFS, -1 dBTP)
# الاستخدام:  ./clean-voice.sh input.mp4 output.mp4
# يحتاج ffmpeg. الصورة تُنسخ كما هي بدون إعادة ترميز.
set -euo pipefail
IN="$1"; OUT="$2"
TARGET_I=-14; TARGET_TP=-1; TARGET_LRA=7

# سلسلة المعالجة (ممارسة شائعة، عدّل الأرقام حسب صوتك):
# 1) highpass 80Hz: يشيل الهمهمة والصوت الغليظ من الطاولة والمكيف
# 2) afftdn: إزالة الضجيج الثابت (مروحة، مكيف). nr=12 خفيف، ارفعه لـ20 إذا الضجيج قوي
# 3) equalizer: -3dB عند 300Hz (يشيل "الكتمة") و +3dB عند 4kHz (وضوح الكلام)
# 4) deesser: يخفف حرف السين والشين الحاد
# 5) acompressor: ضغط 3:1 يقرّب الصوت العالي من الواطي
CHAIN="highpass=f=80,afftdn=nr=12:nf=-40,equalizer=f=300:t=q:w=1:g=-3,equalizer=f=4000:t=q:w=1.2:g=3,deesser=i=0.4,acompressor=threshold=-20dB:ratio=3:attack=10:release=120:makeup=4"

# 6) loudnorm على مرحلتين (أدق): المرحلة الأولى تقيس، الثانية تطبّق
M=$(ffmpeg -hide_banner -i "$IN" -af "$CHAIN,loudnorm=I=$TARGET_I:TP=$TARGET_TP:LRA=$TARGET_LRA:print_format=json" -vn -f null - 2>&1 | sed -n '/^{/,/^}/p')
get(){ echo "$M" | grep "\"$1\"" | sed 's/.*: "\(.*\)".*/\1/'; }
ffmpeg -hide_banner -loglevel error -y -i "$IN" -c:v copy \
  -af "$CHAIN,loudnorm=I=$TARGET_I:TP=$TARGET_TP:LRA=$TARGET_LRA:measured_I=$(get input_i):measured_TP=$(get input_tp):measured_LRA=$(get input_lra):measured_thresh=$(get input_thresh):offset=$(get target_offset):linear=true,aresample=48000" \
  -c:a aac -b:a 192k "$OUT"
echo "تم: $OUT"
ffmpeg -hide_banner -i "$OUT" -af loudnorm=print_format=json -vn -f null - 2>&1 | grep -E '"input_(i|tp)"'
