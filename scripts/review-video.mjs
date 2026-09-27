/**
 * review-video.mjs — vision QA of verification recordings (spec §36).
 * Sends the MP4 as a base64 data URL via createVision.
 * Usage: node scripts/review-video.mjs <video.mp4> <out.json> <label>
 */
import ZAI from "z-ai-web-dev-sdk";
import { readFileSync, writeFileSync } from "fs";

const [videoPath, outPath, label] = process.argv.slice(2);

const prompt = `You are a ruthless senior QA reviewer watching a ${label} screen recording of "THE SKILL ATLAS" — an award-target editorial website styled as a naturalist's field atlas: bone-paper background with ink text on the cover (huge "THE SKILL ATLAS" headline, animated topographic ridge lines, a black stats ticker at bottom), then a dark ink stratum with a physics-driven map of seven colored circles labeled 01–07 (SkillSpector, Reticle, Chisle, ui-skills, anti-slop, ytagent, xthread-agent), a dark "anatomy" chapter where a SKILL.md document pulls apart into five layers, a paper "specimens" chapter with large dossier spreads, a dark "field notes" chapter (ytagent / xthread-agent plates), and a paper colophon ending with a giant ghosted "SKILL ATLAS" wordmark and a black ticker.

The ${label} recording shows: load with the cover settling, scroll into the thesis chapter with large statistics, the interactive map (hover/drag of node circles, a dossier panel updates, a click descends to a specimen), the anatomy chapter scrolling through the exploded document layers, specimen dossiers passing by, field notes plates, the colophon, and a jump back to the cover.

Report ONLY defects you can actually SEE in the video. For each: approximate TIMESTAMP in seconds, SEVERITY (P0 unusable / P1 major experience defect / P2 visible quality problem / P3 polish), SCREEN/AREA, OBSERVATION, likely ROOT CAUSE. Inspect carefully for: jank or stutter, flicker, white/empty flashes, broken or overlapping layout, cropped or colliding text, unreadable contrast, elements hidden under the fixed header, scroll glitches, dead zones, unfinished-looking areas, cursor issues, awkward pacing, the map rendering empty or nodes missing. Do NOT invent problems; if a moment looks correct, skip it. End with: "VERDICT:" one line overall + "DEFECT COUNT:" number.`;

const zai = await ZAI.create();
const b64 = readFileSync(videoPath).toString("base64");
const response = await zai.chat.completions.createVision({
  messages: [
    {
      role: "user",
      content: [
        { type: "text", text: prompt },
        { type: "video_url", video_url: { url: `data:video/mp4;base64,${b64}` } },
      ],
    },
  ],
  thinking: { type: "enabled" },
});

const content = response.choices[0]?.message?.content ?? "NO CONTENT";
writeFileSync(outPath, content);
console.log(content);
