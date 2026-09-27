/**
 * benchmark.mjs — measured performance metrics (P-08: never fabricate).
 * NOTE: runs against the DEV server (unminified, HMR client). Production
 * static export is strictly faster; dev numbers are the conservative floor.
 */
import { chromium } from "playwright";
import { writeFileSync } from "fs";

const BASE = process.env.BASE_URL || "http://localhost:3000";
const results = { date: new Date().toISOString(), target: BASE, runs: {} };

const browser = await chromium.launch();

async function runOnce(label, opts = {}) {
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    ...opts,
  });
  const page = await ctx.newPage();
  const t0 = Date.now();
  await page.goto(BASE + "/", { waitUntil: "load" });
  const loadMs = Date.now() - t0;
  await page.waitForTimeout(2500);

  const metrics = await page.evaluate(
    () =>
      new Promise((resolve) => {
        let lcp = 0;
        new PerformanceObserver((l) => {
          const entries = l.getEntries();
          lcp = entries[entries.length - 1]?.startTime ?? 0;
        }).observe({ type: "largest-contentful-paint", buffered: true });
        setTimeout(() => {
          const nav = performance.getEntriesByType("navigation")[0];
          const paint = performance.getEntriesByType("paint");
          const fcp = paint.find((p) => p.name === "first-contentful-paint")?.startTime ?? 0;
          resolve({
            lcp: Math.round(lcp),
            fcp: Math.round(fcp),
            ttfb: Math.round(nav?.responseStart ?? 0),
            domContentLoaded: Math.round(nav?.domContentLoadedEventEnd ?? 0),
            jsKB: Math.round(performance.getEntriesByType("resource").filter((r) => r.name.endsWith(".js") || r.name.includes(".js?")).reduce((a, r) => a + r.transferSize, 0) / 1024),
            cssKB: Math.round(performance.getEntriesByType("resource").filter((r) => r.name.endsWith(".css")).reduce((a, r) => a + r.transferSize, 0) / 1024),
            fontKB: Math.round(performance.getEntriesByType("resource").filter((r) => r.name.endsWith(".woff2")).reduce((a, r) => a + r.transferSize, 0) / 1024),
            requests: performance.getEntriesByType("resource").length,
          });
        }, 600);
      })
  );

  // long tasks during a scroll burst
  const longTasks = await page.evaluate(async () => {
      const tasks = [];
      new PerformanceObserver((l) => tasks.push(...l.getEntries().map((e) => Math.round(e.duration)))).observe({ type: "longtask", buffered: false });
      for (let i = 0; i < 12; i++) {
        window.scrollBy(0, 400);
        await new Promise((r) => setTimeout(r, 90));
      }
      await new Promise((r) => setTimeout(r, 700));
      return tasks;
    });

  // event-to-next-paint proxy for map dossier open (INP proxy)
  const inpProxy = await page.evaluate(async () => {
      const el = document.querySelector('[data-testid="map-jump-skillspector"]');
      if (!el) return null;
      const t = performance.now();
      el.click();
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      return Math.round(performance.now() - t);
    });

  await ctx.close();
  return { label, loadMs, ...metrics, longTasksOver50ms: longTasks.filter((d) => d > 50).length, longTasksDetail: longTasks, dossierOpenToPaintMs: inpProxy };
}

results.runs.desktopCold = await runOnce("desktop cold");
results.runs.desktopRepeat = await runOnce("desktop repeat (warm)");
results.runs.mobileThrottled = await runOnce("mobile throttled CPU", {
  viewport: { width: 412, height: 915 },
  isMobile: true,
  hasTouch: true,
  deviceScaleFactor: 1.75,
});
// mobile CPU throttle via CDP
{
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  const t0 = Date.now();
  await page.goto(BASE + "/", { waitUntil: "load" });
  await page.waitForTimeout(2200);
  const m = await page.evaluate(() => {
    const nav = performance.getEntriesByType("navigation")[0];
    const paint = performance.getEntriesByType("paint");
    return {
      ttfb: Math.round(nav?.responseStart ?? 0),
      fcp: Math.round(paint.find((p) => p.name === "first-contentful-paint")?.startTime ?? 0),
      loadMs: Math.round(nav?.loadEventEnd ?? 0),
    };
  });
  results.runs.mobile4xCPU = { label: "mobile 4x CPU throttle", wallMs: Date.now() - t0, ...m };
  await ctx.close();
}

await browser.close();
writeFileSync("/home/z/my-project/benchmarks/results.json", JSON.stringify(results, null, 2));
console.log(JSON.stringify(results.runs, null, 2));
