---
name: cinematic-video-styles
description: Apply creative video editing styles, cinematic color grading, LUTs, subtitle aesthetics and visual presets for social videos and medical lectures.
---

# Cinematic Video Styles
Choose a style based on footage and audience; medical default is medical-clean. Review exposure and white balance before applying a LUT; LUTs are original synthetic SDR looks, not camera log conversion LUTs. Do not use on HDR/log without a correct input transform. Preserve slide text and skin. Review first/middle/last shots and avoid clipping. Use `references/style-catalog.md` to choose among eight styles. Each includes a real 17-point .cube LUT. Apply using `python scripts/apply_look.py INPUT OUTPUT --style medical-clean`. This grades color only; follow the associated editorial style separately. For mixed lighting, grade per shot. Keep original files. If execution is not available, state that no render occurred.
