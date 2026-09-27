/**
 * generate-assets.mjs — OG image + favicon set, rendered from the brand frame.
 * Original assets (asset-strategy.md A-03/A-04). Run: node scripts/generate-assets.mjs
 */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "fs";

const OUT = "/home/z/my-project/public";
mkdirSync(OUT, { recursive: true });

const frame = (w, h, label) => `<!DOCTYPE html>
<html><head><style>
  @font-face { font-family: SG; src: url('file:///home/z/my-project/public/fonts/space-grotesk-latin-wght-normal.woff2') format('woff2'); font-weight: 300 700; }
  @font-face { font-family: JBM; src: url('file:///home/z/my-project/public/fonts/jetbrains-mono-latin-400-normal.woff2') format('woff2'); }
  * { margin:0; box-sizing:border-box; }
  html,body { width:${w}px; height:${h}px; overflow:hidden; }
  body { background:#0B0B0C; color:#F4F1EA; font-family:SG,sans-serif; position:relative; }
  .meta { position:absolute; inset:0; padding:${Math.round(h * 0.055)}px; display:flex; flex-direction:column; justify-content:space-between; }
  .row { display:flex; justify-content:space-between; font-family:JBM; font-size:${Math.round(h * 0.026)}px; letter-spacing:0.14em; color:rgba(244,241,234,0.62); text-transform:uppercase; }
  h1 { font-size:${Math.round(w * 0.105)}px; line-height:0.95; letter-spacing:-0.025em; font-weight:500; }
  .amber { color:#FFB000; }
  .wave { position:absolute; inset:0; }
  .freq { font-family:JBM; font-size:${Math.round(h * 0.03)}px; letter-spacing:0.1em; color:#FFB000; }
  .rule { height:1px; background:rgba(244,241,234,0.14); margin-top:${Math.round(h * 0.03)}px; }
</style></head>
<body>
  <svg class="wave" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" xmlns="http://www.w3.org/2000/svg">
    ${[0.9, 0.34, 0.16].map((alpha, li) => {
      const amp = [70, 30, 14][li] * (h / 630);
      const k = [0.011, 0.0178, 0.0068][li];
      const ph = [0, 1.4, 0.6][li];
      let d = "";
      for (let x = 0; x <= w; x += 4) {
        const env = Math.pow(Math.sin(Math.PI * (x / w)), 0.6);
        const y = h * 0.52 + Math.sin(x * k + ph) * amp * env + Math.sin(x * k * 2.7 + ph * 1.3) * amp * 0.18 * env;
        d += (x === 0 ? "M" : "L") + x + " " + y.toFixed(1) + " ";
      }
      const color = li === 2 ? "rgba(244,241,234," + alpha + ")" : "rgba(255,176,0," + alpha + ")";
      const sw = li === 0 ? 2 : 1;
      return `<path d="${d}" stroke="${color}" stroke-width="${sw}"/>`;
    }).join("")}
    ${Array.from({ length: Math.floor(w / 72) }, (_, i) => `<line x1="${72 * (i + 1)}" y1="${h * 0.52 - 7}" x2="${72 * (i + 1)}" y2="${h * 0.52 + 7}" stroke="rgba(244,241,234,0.10)"/>`).join("")}
    <line x1="0" y1="${h * 0.52}" x2="${w}" y2="${h * 0.52}" stroke="rgba(244,241,234,0.16)"/>
  </svg>
  <div class="meta">
    <div class="row"><span>SIG/NOISE — PORTFOLIO INSTRUMENT</span><span>BILAL ANSARI</span></div>
    <div>
      <p class="freq">${label}</p>
      <h1>SIGNAL FROM<br/><span class="amber">NOISE.</span></h1>
      <div class="rule"></div>
    </div>
  </div>
</body></html>`;

const browser = await chromium.launch();
try {
  // OG 1200x630
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(frame(1200, 630, "89.1 — 103.3 — 107.7 MHZ"), { waitUntil: "networkidle" });
  await page.waitForTimeout(250);
  await page.screenshot({ path: `${OUT}/og.png`, type: "png" });
  await page.close();

  // Favicon 512 (square crop of the identity)
  const page2 = await browser.newPage({ viewport: { width: 512, height: 512 } });
  await page2.setContent(frame(512, 512, "SIG/NOISE"), { waitUntil: "networkidle" });
  await page2.waitForTimeout(250);
  await page2.screenshot({ path: `${OUT}/icon-512.png`, type: "png" });
  await page2.close();

  // SVG favicon (waveform glyph)
  const svgFavicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#0B0B0C"/><path d="M4 32 Q10 12 16 32 T28 32 T40 32 T52 32 T64 32" stroke="#FFB000" stroke-width="3" fill="none" stroke-linecap="round"/><line x1="4" y1="32" x2="60" y2="32" stroke="rgba(244,241,234,0.25)"/></svg>`;
  writeFileSync(`${OUT}/favicon.svg`, svgFavicon);

  console.log("assets written:", OUT);
} finally {
  await browser.close();
}
