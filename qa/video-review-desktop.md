**Defect Report: THE SKILL ATLAS (Desktop Recording)**

| TIMESTAMP | SEVERITY | SCREEN/AREA | OBSERVATION | LIKELY ROOT CAUSE |
| :--- | :--- | :--- | :--- | :--- |
| **00:11–00:13** | **P2** | Specimen Dossiers (Reticle / UI-Skills) | During the rapid scroll-through of specimen cards, the layout briefly breaks. The large background numerals (e.g., "02", "04") and the main headlines ("RETICLE", "UI-SKILLS") overlap and collide with the metadata fields (e.g., "VERDICTS," "EVIDENCE GRANULARITY") and field notes, creating a momentary unreadable mess before settling. | Insufficient vertical spacing or margin between specimen sections during high-velocity scrolling; z-index or positioning logic failing to properly separate the static background numerals from the scrolling content layer. |
| **00:19–00:21** | **P2** | Anatomy Chapter (SKILL.md Dissection) | As the view scrolls into the "03 — ANATOMY" section, there is a harsh, jarring flash of a solid grey/white screen that completely obscures the content for a fraction of a second before the layered document (LAYER:MATTER, LAYER:INSCRIPTION, etc.) fades or snaps into view. | Missing or improperly timed entry transition/animation; the section's background container likely renders at full opacity before its child elements (the document layers) are ready, causing an ugly "flash of unstyled content" (FOUC) or a hard cut instead of a smooth reveal. |

VERDICT: Visually striking and conceptually tight editorial experience, but marred by jarring layout collisions during fast navigation and an unfinished transition effect in the anatomy chapter that breaks immersion.
DEFECT COUNT: 2
---

## Pass 2 — after fixes (node visibility), frame-level verification of new claims

Verified on re-recorded desktop.mp4 by extracting frames with ffmpeg and inspecting PNGs directly.

| Claim (vision pass 2) | Timestamp | Verdict | Frame evidence |
|---|---|---|---|
| P2 specimen layout collision (numerals/headlines overlapping) | 11.5s / 12.5s | **REJECTED — false positive** | d2-11.5.png, d2-12.5.png: SkillSpector dossier fully clean; giant index numeral is the intended 8%-opacity watermark behind content (design system: creative-direction-v2.md); next dossier's "02" begins below the rule — normal document flow |
| P2 grey/white flash obscuring anatomy content | 19.5–20.5s | **REJECTED — recording artifact** | d2-19.5.png, d2-20.5.png: frames show clean Reticle dossier with OPEN cursor state; the "flash" is the capture script's instant `immediate:true` jump between strata — real scrolling gets the designed bg morph; no FOUC present |

Fixed in pass 1 and re-verified: map node visibility (fill rgba(234,231,222,0.07), stroke 1.6, center mark, label 0.85) — confirmed in d-map-v2.png extracted from re-recorded video.
