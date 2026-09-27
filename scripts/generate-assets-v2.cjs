/* Regenerate brand assets for THE SKILL ATLAS:
   og.png (1200x630), icon-512.png, favicon.svg — atlas identity, bone/ink/acid. */
const { chromium } = require("playwright");
const fs = require("fs");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  const html = `<!doctype html>
  <html><head><style>
    @font-face { font-family: g; src: url("../public/fonts/space-grotesk-latin-wght-normal.woff2") format("woff2"); font-weight: 300 700; }
    @font-face { font-family: m; src: url("../public/fonts/jetbrains-mono-latin-400-normal.woff2") format("woff2"); }
    @font-face { font-family: s; src: url("../public/fonts/instrument-serif-italic-latin-400.woff2") format("woff2"); font-style: italic; }
    * { margin: 0; box-sizing: border-box; }
    body { width: 1200px; height: 630px; background: #eae7de; color: #131311; font-family: g; overflow: hidden; position: relative; }
    .grain { position: absolute; inset: 0; background-image: radial-gradient(rgba(19,19,17,0.08) 1px, transparent 1px); background-size: 4px 4px; }
    .frame { position: absolute; inset: 22px; border: 1px solid rgba(19,19,17,0.35); }
    .top { position: absolute; top: 22px; left: 22px; right: 22px; display: flex; justify-content: space-between; padding: 14px 18px; border-bottom: 1px solid rgba(19,19,17,0.25); font-family: m; font-size: 13px; letter-spacing: 0.14em; }
    .big { position: absolute; left: 40px; top: 168px; font-size: 148px; line-height: 0.9; font-weight: 500; letter-spacing: -0.04em; }
    .serif { position: absolute; left: 42px; top: 436px; font-family: s; font-style: italic; font-size: 34px; color: #2b2b27; }
    .acid { position: absolute; right: 40px; top: 470px; width: 330px; border-top: 3px solid #131311; padding-top: 14px; font-family: m; font-size: 14px; line-height: 1.7; letter-spacing: 0.08em; }
    .dot { display: inline-block; width: 10px; height: 10px; background: #ff4b1f; border-radius: 50%; margin-right: 8px; }
    .reticle { position: absolute; right: 84px; top: 150px; }
    .bott { position: absolute; bottom: 22px; left: 22px; right: 22px; border-top: 1px solid rgba(19,19,17,0.25); padding: 14px 18px 0; display: flex; justify-content: space-between; font-family: m; font-size: 12px; letter-spacing: 0.14em; color: #55534b; }
  </style></head><body>
    <div class="grain"></div>
    <div class="frame"></div>
    <div class="top"><span>FIELD GUIDE N°07</span><span>COMPILED 2026-09-27</span></div>
    <svg class="reticle" width="120" height="120" viewBox="0 0 120 120" fill="none">
      <circle cx="60" cy="60" r="40" stroke="#131311" stroke-width="1.5"/>
      <line x1="60" y1="4" x2="60" y2="34" stroke="#131311" stroke-width="1.5"/>
      <line x1="60" y1="86" x2="60" y2="116" stroke="#131311" stroke-width="1.5"/>
      <line x1="4" y1="60" x2="34" y2="60" stroke="#131311" stroke-width="1.5"/>
      <line x1="86" y1="60" x2="116" y2="60" stroke="#131311" stroke-width="1.5"/>
      <circle cx="60" cy="60" r="5" fill="#d7ff3f" stroke="#131311" stroke-width="1.5"/>
    </svg>
    <div class="big">THE SKILL<br/>ATLAS</div>
    <div class="serif">a field guide to the machines that teach machines</div>
    <div class="acid"><span class="dot"></span>SEVEN SPECIMENS<br/>CATALOGUED · MAPPED<br/>DISSECTED</div>
    <div class="bott"><span>SKILLSPECTOR — RETICLE — CHISLE — UI-SKILLS — ANTI-SLOP — YTAGENT — XTHREAD-AGENT</span><span>N°01–07</span></div>
  </body></html>`;
  require("fs").writeFileSync("scripts/tmp-og.html", html);
  await page.goto("file:///home/z/my-project/scripts/tmp-og.html", { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
  await page.screenshot({ path: "public/og.png" });

  /* icon 512 */
  await page.setViewportSize({ width: 512, height: 512 });
  const html2 = `<!doctype html>
  <html><head><style>
    @font-face { font-family: g; src: url("../public/fonts/space-grotesk-latin-wght-normal.woff2") format("woff2"); font-weight: 300 700; }
    * { margin: 0; box-sizing: border-box; }
    body { width: 512px; height: 512px; background: #131311; color: #eae7de; font-family: g; display: flex; align-items: center; justify-content: center; position: relative; overflow: hidden; }
    .frame { position: absolute; inset: 18px; border: 1px solid rgba(234,231,222,0.3); }
    .t { font-size: 92px; font-weight: 500; letter-spacing: -0.04em; line-height: 0.94; text-align: left; }
    .acid { color: #d7ff3f; }
    .cross { position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); }
  </style></head><body>
    <div class="frame"></div>
    <svg class="cross" width="200" height="200" viewBox="0 0 200 200" fill="none" opacity="0.9">
      <circle cx="100" cy="100" r="66" stroke="#d7ff3f" stroke-width="2"/>
      <line x1="100" y1="10" x2="100" y2="52" stroke="#d7ff3f" stroke-width="2"/>
      <line x1="100" y1="148" x2="100" y2="190" stroke="#d7ff3f" stroke-width="2"/>
      <line x1="10" y1="100" x2="52" y2="100" stroke="#d7ff3f" stroke-width="2"/>
      <line x1="148" y1="100" x2="190" y2="100" stroke="#d7ff3f" stroke-width="2"/>
    </svg>
    <div class="t"><span class="acid">SA</span><br/>—07</div>
  </body></html>`;
  require("fs").writeFileSync("scripts/tmp-icon.html", html2);
  await page.goto("file:///home/z/my-project/scripts/tmp-icon.html", { waitUntil: "networkidle" });
  await page.waitForTimeout(300);
  await page.screenshot({ path: "public/icon-512.png" });
  await browser.close();

  /* favicon.svg — crosshair plate */
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="#131311"/>
  <rect x="4" y="4" width="56" height="56" fill="none" stroke="#eae7de" stroke-opacity="0.35" stroke-width="1.5"/>
  <circle cx="32" cy="32" r="14" fill="none" stroke="#d7ff3f" stroke-width="2.5"/>
  <line x1="32" y1="8" x2="32" y2="18" stroke="#d7ff3f" stroke-width="2.5"/>
  <line x1="32" y1="46" x2="32" y2="56" stroke="#d7ff3f" stroke-width="2.5"/>
  <line x1="8" y1="32" x2="18" y2="32" stroke="#d7ff3f" stroke-width="2.5"/>
  <line x1="46" y1="32" x2="56" y2="32" stroke="#d7ff3f" stroke-width="2.5"/>
  <circle cx="32" cy="32" r="3.5" fill="#ff4b1f"/>
</svg>`;
  fs.writeFileSync("public/favicon.svg", svg);
  console.log("assets regenerated:", fs.statSync("public/og.png").size, fs.statSync("public/icon-512.png").size, fs.statSync("public/favicon.svg").size);
})();
