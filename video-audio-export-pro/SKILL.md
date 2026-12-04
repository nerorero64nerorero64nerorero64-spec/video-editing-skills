---
name: video-audio-export-pro
description: Clean and normalize voice audio and compress final videos to 1080p H.264 MP4, target file size, social platform delivery, faststart, and final technical quality checks.
---

# Video Audio Export Pro
Use after editorial decisions, not as a substitute for editing. Inspect source, choose portrait/landscape/square; do not stretch the image. Preserve frame rate by default and choose appropriate aspect ratio. Use `python scripts/export_video.py INPUT OUTPUT --aspect portrait --target-mb 85` for two-pass target size or omit target for CRF 23. Voice processing is gentle high-pass plus one-pass loudness normalization (-16 LUFS, -1.5 dBTP target); it cannot reliably remove all room echo. Optional mild spectral noise reduction only when needed; verify no artifacts. Preserve original source. Output MP4 H.264, AAC 128k, yuv420p, faststart. Inspect final output and report actual bytes, duration, dimensions and audio. Target size is approximate, not guaranteed; if the result exceeds hard upload cap lower target and re-encode, never misreport. Read `references/delivery.md` for captions and quality checks.
