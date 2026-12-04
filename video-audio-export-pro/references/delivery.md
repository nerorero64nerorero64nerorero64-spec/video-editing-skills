# Delivery guide
- 1080p horizontal 1920×1080; vertical 1080×1920; square 1080×1080. Preserve composition; padding may be needed rather than cutting off slide or presenter.
- Five minutes at 60–100 decimal MB corresponds approximately to 1.6–2.67 Mbps total before overhead. Subtract audio and container allowance to set video bitrate. Text-heavy slides may need a larger file.
- CRF is a quality target, not a size target. Two pass is more appropriate when a file size limit matters.
- Use two-pass loudnorm analysis for tighter loudness accuracy when possible; script uses one-pass normalization and cannot promise measured compliance. Measure final loudness separately with `ffmpeg -i OUTPUT -af loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json -f null -`.
- Subtitles: use verified transcript, UTF-8 SRT/ASS, Arabic shaping support and installed font. Never invent transcripts. Review right-to-left display and technical terms; place captions clear of slide. Provide separate SRT if requested.
- Inspect: `ffprobe -v error -show_format -show_streams -of json OUTPUT`; decode test: `ffmpeg -v error -i OUTPUT -f null -`.
- Check at least start, middle, end and cuts; verify sync and text legibility. No music unless licensed and useful.
