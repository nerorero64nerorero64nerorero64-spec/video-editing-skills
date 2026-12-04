---
name: screen-perspective-repair
description: Correct tilted presentation screens and camera perspective in lecture videos using planar corner tracking, screen inserts and occlusion-aware compositing without distorting the presenter.
---

# Screen Perspective Repair
A tilted screen behind a person is not safely corrected by warping the whole frame. Inspect source frames and determine if camera is fixed, moving, or screen is occluded. For an unobstructed screen, annotate four corners TL, TR, BR, BL and rectify the screen as a separate insert with `scripts/rectify_screen.py`. For changing camera angle, track corner positions and inspect keyframes; use original slide deck if available. If the speaker passes in front, use a foreground matte/rotoscope and composite the presenter above the screen; do not erase hands or body. If reliable masking is not possible, use a separate full-screen slide cutaway or retain original angle. Correcting an actual background screen in place requires reconstructing missing background, and is not supplied as an automatic script. No fake slide content. Read `references/screen-workflow.md` and inspect output. For a general camera roll correction use a small rotation and safe crop only after checking presenter geometry. Deliver edited video only if rendered and reviewed.
