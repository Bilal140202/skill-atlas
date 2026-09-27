/* Sample canvas pixels + element screenshot of the map wrap. */
const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.locator("#map").scrollIntoViewIfNeeded();
  await page.waitForTimeout(2500);
  const px = await page.evaluate(() => {
    const c = document.querySelector('[data-testid="map-canvas"]');
    const ctx = c.getContext("2d");
    const img = ctx.getImageData(0, 0, c.width, c.height).data;
    let nonBlack = 0;
    let sum = 0;
    for (let i = 0; i < img.length; i += 40) {
      const v = img[i] + img[i + 1] + img[i + 2];
      if (v > 30) nonBlack++;
      sum += v;
    }
    return { samples: img.length / 40, nonBlack, avg: (sum / (img.length / 40)).toFixed(2) };
  });
  console.log("PIXELS:", JSON.stringify(px));
  await page.locator('[data-testid="map-canvas-wrap"]').screenshot({
    path: "visual-tests/probe/map-wrap-only.png",
  });
  await browser.close();
})();
