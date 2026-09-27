/* Capture full-page + per-strata screenshots for visual review. */
const { chromium } = require("playwright");

const VIEWPORTS = [
  { name: "1920x1080", width: 1920, height: 1080 },
  { name: "390x844", width: 390, height: 844 },
];

const STRATA = [
  { id: "cover", label: "01-hero" },
  { id: "thesis", label: "02-thesis" },
  { id: "map", label: "03-map" },
  { id: "anatomy", label: "04-anatomy" },
  { id: "specimens", label: "05-specimens" },
  { id: "notes", label: "06-notes" },
  { id: "colophon", label: "07-colophon" },
];

(async () => {
  const browser = await chromium.launch();
  for (const vp of VIEWPORTS) {
    const page = await browser.newPage({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 1,
    });
    await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
    await page.waitForTimeout(2200);

    for (const s of STRATA) {
      const el = page.locator(`#${s.id}`);
      try {
        await el.scrollIntoViewIfNeeded({ timeout: 4000 });
      } catch {}
      await page.waitForTimeout(1400);
      await page.screenshot({
        path: `visual-tests/probe/${vp.name}-${s.label}.png`,
      });
      console.log(`shot: ${vp.name}-${s.label}`);
    }
    await page.close();
  }
  await browser.close();
})();
