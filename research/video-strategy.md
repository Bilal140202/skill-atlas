# Video Strategy (runtime + verification)

## Runtime decision: the site ships NO video
Rationale (evidence): freefrontend corpus (Jul 2026) — "embedding massive video files just to display subtle moving backgrounds kills mobile load speeds"; our generative canvas IS the moving medium at ~0 KB media cost. Scroll-scrubbed video explicitly rejected: seeking accuracy + memory on mobile + encode cost vs. a canvas that achieves the same scrub natively. No silent downgrade — this is the designed path, not a fallback.

## Verification video pipeline (brief §35–37 — mandatory)

1. **Capture**: Playwright `recordVideo` (context-level, webm, 960×1080 mobile / 1280×720 desktop) driving scripted real interactions: load → hero idle → station tuning → scroll choreography → nav → detail page → menu → footer.
2. **Transcode**: FFmpeg → H.264 MP4 (yuv420p, faststart) for review + archival.
3. **Review**: video-understanding pass per brief §36 — defect log with TIMESTAMP/SEVERITY/AREA/OBSERVATION/ROOT CAUSE/FIX/RETEST in /qa/video-review-{desktop,mobile}.md.
4. **Iterate**: fix → rebuild → re-record → compare (loop until no P0–P2).
5. **Archive**: final MP4s in /qa/videos/, linked from delivery package.

Encode settings: `-crf 23 -preset medium -movflags +faststart -pix_fmt yuv420p`, 24fps constant (readable for review).
