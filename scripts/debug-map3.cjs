/* Tall viewport so #map is visible at load; sample pixels over time. */
const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1400, height: 4400 } });
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  for (let i = 0; i < 4; i++) {
    await page.waitForTimeout(900);
    const px = await page.evaluate(() => {
      const c = document.querySelector('[data-testid="map-canvas"]');
      if (!c) return { found: false };
      const img = c.getContext("2d").getImageData(0, 0, c.width, c.height).data;
      let nonBlack = 0;
      for (let j = 0; j < img.length; j += 40) {
        if (img[j] + img[j + 1] + img[j + 2] > 30) nonBlack++;
      }
      return { found: true, nonBlack, w: c.width, h: c.height };
    });
    console.log(`t+${(i + 1) * 0.9}s:`, JSON.stringify(px));
  }
  const grid = await page.evaluate(() => {
    const wrap = document.querySelector('[data-testid="map-canvas-wrap"]');
    const aside = document.querySelector('[data-testid="map-dossier"]');
    return {
      wrapW: wrap?.getBoundingClientRect().width,
      asideW: aside?.getBoundingClientRect().width,
      asideText: aside?.textContent?.slice(0, 60),
      wrapDisplay: wrap ? getComputedStyle(wrap.parentElement).gridTemplateColumns : null,
    };
  });
  console.log("GRID:", JSON.stringify(grid));
  await browser.close();
})();
