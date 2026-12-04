# Screen correction workflow
1. Extract representative frames. Order screen corner coordinates clockwise: top-left, top-right, bottom-right, bottom-left. Use actual pixel coordinates (not normalized). Check screen ratio; default 16:9 only if consistent with display.
2. Test a still with the included OpenCV script. For a fixed camera use the same coordinates across the shot; for moving camera track and verify every transition. Optical flow/RANSAC may fail on changing slides or occlusion; use manual keyframes as needed.
3. A rectified crop is ideal for a slide insert; it can contain the speaker if the screen is occluded. Do not pretend occluded pixels are recovered. Use source slide deck, another visible frame of identical slide, or keep source shot.
4. In-place repair: isolate foreground, replace the screen plane with a rectangular composited version, reconstruct uncovered background from clean plate, blend edges, preserve shadows and temporal stability. This is an advanced manual/tracked workflow, not automated by the still script.
5. QC: ensure screen text is not mirrored, ratio correct, face/hands intact, no edge flicker, no duplicated cursor or text, no altered medical values.
