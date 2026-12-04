#!/usr/bin/env bash
# تصدير فيديو عمودي جاهز لتيك توك وريلز وشورتس من ملف واحد
# الاستخدام:  ./export-social.sh input.mp4 output.mp4 [lut.cube]
# 1080x1920، 30fps، H.264 High، ~12 Mbps، AAC 48kHz، Fast Start، صوت -14 LUFS
set -euo pipefail
IN="$1"; OUT="$2"; LUT="${3:-}"
VF="scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,format=yuv420p"
[ -n "$LUT" ] && VF="lut3d=$LUT,$VF"
ffmpeg -hide_banner -loglevel error -y -i "$IN" \
  -vf "$VF" \
  -c:v libx264 -profile:v high -preset slow -b:v 12M -maxrate 16M -bufsize 24M -g 15 -bf 2 -flags +cgop \
  -af "loudnorm=I=-14:TP=-1:LRA=7,aresample=48000" -c:a aac -b:a 192k -ac 2 \
  -movflags +faststart "$OUT"
echo "تم: $OUT"
ffprobe -v error -show_entries stream=codec_name,profile,width,height,r_frame_rate,sample_rate,bit_rate -of compact "$OUT"
