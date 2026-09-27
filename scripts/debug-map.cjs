/* Debug the AtlasMap canvas state in a live page. */
const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
  const errors = [];
  page.on("console", (m) => {
    if (m.type() === "error" || m.type() === "warning") errors.push(`${m.type()}: ${m.text()}`);
  });
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.locator("#map").scrollIntoViewIfNeeded();
  await page.waitForTimeout(2500);
  const info = await page.evaluate(() => {
    const c = document.querySelector('[data-testid="map-canvas"]');
    const w = document.querySelector('[data-testid="map-canvas-wrap"]');
    if (!c || !w) return { found: false };
    const cr = c.getBoundingClientRect();
    const wr = w.getBoundingClientRect();
    return {
      found: true,
      canvasW: c.width, canvasH: c.height,
      cssW: cr.width, cssH: cr.height,
      wrapW: wr.width, wrapH: wr.height,
      styleW: c.style.width, styleH: c.style.height,
    };
  });
  console.log("CANVAS INFO:", JSON.stringify(info, null, 2));
  console.log("ERRORS:", errors.slice(0, 12).join("\n") || "none");
  await browser.close();
})();
