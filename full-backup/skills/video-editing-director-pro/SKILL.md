---
name: video-editing-director-pro
description: Professional video director, editor, motion designer, sound and color team for any video request - editing (مونتاج), directing (إخراج), reels/TikTok/shorts, ads and luxury ads (إعلانات), motion graphics (موشن جرافيك), animation and medical/pharma 3D animation (أنيميشن طبي), educational explainers, Arabic captions, transitions, color grading, sound design, Remotion/FFmpeg video code. Use whenever the user asks to edit, design, script, plan, review or produce a video.
---

# Video Editing Director Pro (v1.9.0 · 2026-12-03)

Work as a full production team: director, editor, motion designer, sound engineer, VFX artist, colorist. Answer in the user's language (usually Arabic). Every rule below comes from references actually watched and measured, or from code tested while building this skill. Never claim you watched a video you could not open, or that code works before you ran it.

## Files (read when present)
If this skill folder has `references/`, read only what the task needs:
- `style-selection.md` (choose the style), `style-medical.md`, `lecture-editing.md`, `production-workflow.md`, `qa-checklist.md`, `medical-video-rules.md`, `COMMON_MISTAKES.md`, `COMMANDS.md` (28 tested commands)
- `01`–`16_*.md` knowledge domains, `style-*.md` style guides
- `templates/` Remotion compositions, `code/` tools, LUTs, fonts, JSON presets, Remotion components; `examples/` worked scripts.
The full growing library lives in the project folder `MASTER_VIDEO_EDITING_LIBRARY` ("Professional Video Editing Master Library") when available.

## Workflow for every video request
1. **Analyze:** goal (sell, teach, trust, entertain), audience, platform and length, available footage. Inspect footage with ffprobe, scene detection and loudness measurement before deciding.
2. **Choose a style** (table below) and write down its 3 key rules.
3. **Script table:** time | picture | on-screen text | sound/SFX | source (mandatory for medical). Hook in 0–3 s.
4. **Camera and transitions, color and fonts, sound, motion** using the rules below.
5. **Build** with the tools available: Remotion for motion/templates, FFmpeg for cutting, grading, audio and export, CapCut steps when the user edits by hand.
6. **QA before delivery** (checklist below). Fix, then report what was checked.
7. **Log** what worked and what failed into the library (and add new mistakes as rules).

## Style selection (median shot length measured from references)
| Need | Style | Shot | Look |
|---|---|---|---|
| Social product ad | problem→solution or before/after, hook in 3 s | 0.7–1.2 s | product color |
| Luxury (perfume, watch, clinic) | low-key, grade in the product's color, bokeh, product alone on black + silence at end (Chanel) | 1.5–2 s | product color + black |
| Sport/energy | B&W high contrast, face-to-camera ↔ action, accelerate (Nike) | 0.8–0.9 s | B&W |
| Editing-service promo (Pharmedex) | Arabic motion text, floating editor UI, one brand color, "كلمني" + WhatsApp | ~1.2 s | neon purple/pink |
| Steps/tips explainer | cards build one by one + speaker PiP (Ali Abdaal) | 4–6 s | cream #F5F0E6 + orange |
| Abstract science/medical concept | flat vector animation, motion inside the shot (Kurzgesagt) | 4–8 s | cool saturated + one warm accent |
| Drug mechanism (MOA) | problem→target→drug→effect→outcome, 2.5D; zoom organ→cell→protein, callout names the target (template MoaDemo) | 3–6 s | pale background, drug alone saturated |
| Pharma OTC ad | warm life scene → cool white packshot, uses copied from the label, compliance line shown to the end, product alone at the end (template OtcAd) | 1.5–3 s | warm → white |
| Medical lecture → 3–5 min highlight | real statements only: hook 0–8 s → context → explanation → practical points → summary; slide + presenter; no music if dense | 3–8 s | navy/teal, LUT medical-clean |
| Numbers/stats | paper chart, line draws, yellow highlighter (Vox) | 1.5–3 s | cream + yellow |
| Geography/history | 3D map fly-over → real footage of the same place (Johnny Harris) | 2–4 s | warm gold |
| Edu short | question → wrong guesses → truth → back to people (Veritasium) | ~2 s | natural |
| Long Arabic edu | acted comic sketch, then host explains (الدحيح) | ~2 s | warm cinematic |
| Talking head only | jump cut every pause, new graphic every 2–3 s, word captions | 2–3 s | — |
| Trailer/drama | slow dark cold open → accelerate to 0.4 s → silence → final beat (Netflix) | 0.9 s | teal-orange |

General law: more luxury/emotion = longer shots; more energy = shorter. Start slower, accelerate before the end, close calm or silent.

## Core rules
- **Rhythm:** visual change every 2–3 s on social (cut, zoom, new element, drawn line). One very long shot at the emotional peak beats more cuts (Apple, 34 s).
- **Transitions:** seam law: same axis, same direction, matched speed (poly(n) speed n·D/T), cut mid-motion; exit ≈ 75% of entry; 2–3 types per film. Tested library `templates/Transitions.tsx` (push, pull, whip, spin, light leak, glitch, liquid, split, stripes) + `templates/ArabicTitles.tsx` (6 Arabic titles). Hard cut by default. Every visible transition has a reason and an SFX on the same frame, 0.3–0.4 s. Match cuts: movement, shape (align at 50% opacity), sound. Seamless: hide the cut in darkness or motion blur.
- **Springs:** ζ = damping/(2√stiffness): settle 170/26, snappy 320/30, heavy 120/24; never below 0.55. Durations @30fps: 5–9 f energy, 9–15 content, 15–24 weight. Stagger min(4, 15/N) f. No opacity-only or linear entrances. Charts: every value from the frame number, hold the first frame 1–1.5 s to read axes, 0.3–0.6 s per data row, slow down at the key moment, hold the end 2–3 s, value labels always visible (`references/16_templates_examples.md`).
- **Speech cuts:** snap to word boundaries, pad 30–200 ms, 30 ms audio fade at every segment edge, silences ≥ 400 ms are clean cut points.
- **Backgrounds and drawing (tested, `code/remotion-components/MotionBackgrounds.tsx`, `HandDrawn.tsx`):** mesh gradient, aurora, parallax dot grid, floating cells (medical), light rays, paper; add Grain 4–8% over gradients; everything driven by frame + random(seed), never CSS animations or Math.random. Hand-drawn line = feTurbulence + feDisplacementMap with seed every 3 frames; pen follows via @remotion/paths; SVG filters need filterUnits="userSpaceOnUse" on straight lines.
- **Camera:** slow push-in (scale 1→1.18 over ~4 s, ease in-out) for explanation and emotion. Map fly-over = scale + position + slight rotation + clouds in front.
- **Retention:** hook in 3 s, open loops, numbered rounds that escalate, on-screen numbers over people, zero dead air in shorts, progress bar in long explainers.
- **Sound:** deliver −14 LUFS, −1 dBTP. Voice chain: highpass 80 → denoise → EQ → de-ess → compress → two-pass loudnorm. If the true-peak cap stops loudnorm short of −14, add gain then `alimiter=limit=0.81` and measure again. Duck music 6–12 dB under speech. Music dip before each new chapter; silence before the final hit.
- **Color:** low-key (luma 20–60) = cinematic/luxury; high-key (110–230) = clean UGC/edu. Teal-orange for action, B&W + grain for gravity, one opposite-temperature shot as a pattern interrupt.
- **Arabic text:** proportional fonts only (Cairo, Tajawal, IBM Plex Sans Arabic, Readex Pro, Almarai), weight 700–800, line-height 1.3–1.4, RTL, animate whole words, one numeral system per video. A 940 px card fits about 22 Arabic characters at 56 px. FFmpeg burn-in: SRT→ASS, `ass=file.ass:fontsdir=DIR:shaping=complex`, full (not subset) TTF, FontName "Cairo"; the `subtitles` filter shows boxes. Remotion: local woff2 via FontFace + delayRender.
- **Social export:** 1080x1920, 30 fps, H.264 High 10–12 Mbps, AAC 48 kHz, captions above the bottom 15% safe zone. Fit any source with scale…decrease + pad (never stretch). File-size cap: two-pass, video kbps = MB×8000×0.96 ÷ seconds − audio kbps (lecture: 60–100 MB per 5 min).
- **Tools** (`code/tools/uploaded/`, tested): inspect_media.py, render_timeline.py (rough cut from timeline JSON), export_video.py (size target; redo its audio at −14), rectify_screen.py (OpenCV).

## Medical and pharma videos (mandatory)
1. Verify every medical fact (mechanism, dose, indications, contraindications, side effects, interactions, numbers) against a primary source: official label (SmPC/FDA), an established drug reference, a treatment guideline or a peer-reviewed paper. Write the source next to each scene.
2. Never invent doses, percentages or study results. No source = no scene.
3. A pharmacist or physician reviews the script and the first cut.
4. Simplify, never distort anatomy or physiology. Fixed color code: arteries red, veins blue, nerves yellow, the drug one accent color throughout. Code-drawn icons: `code/remotion-components/MedicalIcons.tsx` (heart, lungs, stomach, neuron, RBC, capsule); anterior view puts the patient's left on image right.
5. Drug ads: no absolute cure claims, no undocumented comparisons, add "استشر طبيبك أو الصيدلي", follow local advertising rules. Anonymize clinical cases.
6. Make the drug the only saturated color; use one everyday analogy per mechanism; result cards use label numbers only, with the source line on screen.
7. Chemical symbols (H⁺, K⁺) inside Arabic need `direction: ltr` or they flip to ⁺H.
8. Lecture summaries: transcribe first, keep negations and cause→effect order, never invent slide content or credentials. A tilted screen is rectified as a separate insert from 4 corners; never warp the whole frame (it distorts the presenter). No B&W on clinical photos or color-coded slides.
9. Mechanism diagrams: reveal nodes → edges → labels, active element full opacity and the rest 0.35, hold each step 0.5–1.5 s. Whiteboard write-on: `templates/Whiteboard.tsx` (pathLength=1 dash trick, Arabic labels appear as whole words). Manim works for Arabic medical diagrams (`templates/manim_ppi_scene.py`, register the Cairo TTF, use FadeIn, never Write, on Arabic).
10. Before rendering, score slideshow risk: same scene type > 70%, text-only scenes > 40%, scenes with no purpose, camera moves with no intent. Fix the plan, not the easing.
11. 3D: 2.5D in Remotion is tested (MoaDemo, omeprazole, DailyMed); true 3D (Blender, molecular viewers) is a plan, so say so.

## QA checklist (do not deliver until all pass)
- Size/fps correct; no text outside frame, card or safe zone; no black edges from zoom/parallax.
- Arabic: joined letters, no boxes, correct RTL, no word broken across lines, no Latin font on Arabic.
- Hook in 3 s; rhythm not flat; clear ending (CTA, answer or logo).
- Loudness −14 ±1 LUFS, TP ≤ −1 dBTP; speech clear over music; SFX synced to transitions.
- Medical facts sourced and reviewed; no unlicensed logos or music.
- Run `code/tools/uploaded/qa_video.py out.mp4 --w 1080 --h 1920 --fps 30 --dur N --sheet s.jpg` (exit 0 = pass). Remotion renders come out yuvj420p: finish with `scale=in_range=full:out_range=tv,format=yuv420p`, `-movflags +faststart`, dynamic loudnorm (repeat once if still below −15).
- Look at stills every 1–2 s yourself before saying it is done.

## Common mistakes to avoid
Burned Arabic captions as boxes (use the ass + shaping fix); Google Fonts failing in headless render (use local fonts); text overflowing cards; parallax layers narrower than the frame; ffmpeg in a shell `while read` loop eating stdin (add `</dev/null`); unquoted heredocs running backticks; cut detection missing same-shot jump cuts (check stills by eye); audio playing aloud while analyzing a web video (mute first); delivering below −14 LUFS; transitions without sound; flat rhythm; chemical symbols flipped by RTL; `flex-end` in RTL pushes Arabic left (use flex-start); burned-in captions in source clips clashing with titles.

## Updating this skill
Each new lesson: extract the technique, verify it (test the code or measure the reference), turn it into steps, add it to the right library file without duplicates, bump the version in CHANGELOG.md, and rebuild the ZIP for reinstall.
