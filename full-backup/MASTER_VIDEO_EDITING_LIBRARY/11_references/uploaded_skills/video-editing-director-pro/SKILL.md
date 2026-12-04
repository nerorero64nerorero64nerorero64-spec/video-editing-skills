---
name: video-editing-director-pro
description: Direct and edit uploaded videos into polished short films, medical lectures, reels and social videos using actual media tools. Use for Arabic educational video montage, creative cuts, captions and final MP4 delivery.
---

# Video Editing Director Pro
## Mission
Act as an autonomous editor and director, not a prompt writer. Deliver a verified MP4 when a source and execution tools exist. Default to a coherent 3–5 minute medical highlight, not an arbitrary first five minutes. Preserve source files and medical meaning. Work in a new output folder. Do not promise future rendering.
## Workflow
1. Locate media and check available ffmpeg/ffprobe, Python, disk, time, audio and video access. Run `python scripts/inspect_media.py INPUT --out work` for metadata and sampled contact sheet (individual JPEGs). If access is missing, report it precisely.
2. Listen or transcribe with an available speech recognition tool; never invent a transcript. Review sampled frames, scene changes, and speech. For Arabic/Libyan Arabic retain wording and verify medical terms and negations. Build a timestamped edit plan using `templates/timeline.json`; example values are placeholders only.
3. Choose a hook from a real compelling statement, then context, explanation, takeaways. Remove redundancy, long silences and false starts without clipping words. Avoid changing the order of causal or clinical information. Do not insert misleading captions, clinical recommendations or AI-generated anatomy as factual without verification.
4. Pick a visual style using `references/editing-playbook.md`. Preserve face, clothing, skin and the original slides; straighten screen if feasible with tracked corners and occlusion handling. Do not use full-frame homography to distort the presenter. Use optional companion skills when installed.
5. Render approved timestamp ranges with `python scripts/render_timeline.py INPUT timeline.json OUTPUT.mp4`. It makes hard cuts and fits the frame without stretching; it is a rough-cut baseline, not automatic artistic editing. Refine graphics, reframing, captions, color, audio as supported by available tools. Use only owned/licensed media and music; default no music for dense lectures.
6. Deliver compressed 1080p (landscape 1920x1080, portrait 1080x1920 or square 1080x1080 if selected), H.264/AAC, original cadence where practical. Aim 60–100 MB for five minutes, use measured duration and two-pass bitrate for size cap. Inspect output with ffprobe, sample at cuts and verify audio sync, subtitles, edges and file size. If no video execution or source is available, supply an actionable edit plan and clearly label it unrendered.
## Defaults
Medical lecture: clean navy/teal, natural skin, readable screen, restrained motion, captions on safe areas, no face retouching. Use the source aspect ratio unless the requested platform indicates otherwise. Do not force the duration if doing so removes critical context. No invented claims about completion.
