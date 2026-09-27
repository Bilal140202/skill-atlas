import { chromium } from "playwright";

const browser = await chromium.launch();
const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(1500);

const info = await page.evaluate(() => {
  const el = document.getElementById("work");
  return {
    hasWork: !!el,
    bootCount: document.querySelectorAll(".sn-boot").length,
    scrollHeight: document.documentElement.scrollHeight,
    innerHeight: window.innerHeight,
    lenisActive: document.documentElement.classList.contains("lenis-active"),
    bodyOverflow: getComputedStyle(document.body).overflow,
    htmlScrollBehavior: getComputedStyle(document.documentElement).scrollBehavior,
  };
});
console.log("INFO:", JSON.stringify(info));
try {
  await page.locator("#work").scrollIntoViewIfNeeded({ timeout: 4000 });
  console.log("scrollIntoView OK");
} catch (e) {
  console.log("scrollIntoView FAILED");
  // try manual
  await page.evaluate(() => document.getElementById("work")?.scrollIntoView());
  await page.waitForTimeout(300);
}
const y = await page.evaluate(() => window.scrollY);
console.log("scrollY after manual:", y);
console.log("ERRORS:", JSON.stringify(errors, null, 2));
await browser.close();
