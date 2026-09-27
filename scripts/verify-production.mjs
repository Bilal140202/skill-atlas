/**
 * verify-production.mjs — clean-session verification of the LIVE deployment
 * (brief §51 "Final URL tested from a clean session"). No cache, fresh context.
 */
import { chromium } from "playwright";
import { writeFileSync } from "fs";

const URL = "https://bilal140202.github.io/skill-atlas/";
const results = { url: URL, time: new Date().toISOString(), checks: {}, errors: [] };
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
page.on("pageerror", (e) => results.errors.push(String(e)));
page.on("requestfailed", (r) => results.errors.push("REQ FAILED: " + r.url()));
page.on("response", (r) => {
  if (r.status() >= 400) results.errors.push(`HTTP ${r.status()}: ${r.url()}`);
});

await page.goto(URL, { waitUntil: "networkidle", timeout: 60000 });
results.checks.title = await page.title();
results.checks.h1 = await page.locator("h1").innerText();
results.checks.canvas = await page.locator("#hero canvas").isVisible();
await page.waitForTimeout(2600);
results.checks.bootGone = (await page.locator(".sn-boot").count()) === 0;

// tuner scrub on live site
await page.mouse.move(720, 400);
await page.mouse.wheel(0, 1300);
await page.waitForTimeout(800);
results.checks.liveStatusAfterScroll = await page.locator("#tuner-status").innerText();

// overlay
await page.locator('a[href="#station/xthread-agent"]').first().click();
await page.waitForTimeout(1200);
results.checks.overlayTitle = await page.locator('[role="dialog"] h2').innerText();
await page.keyboard.press("Escape");

// screenshot evidence
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(600);
await page.screenshot({ path: "/home/z/my-project/qa/live-desktop.png" });

// mobile pass
const mctx = await browser.newContext({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true });
const mp = await mctx.newPage();
await mp.goto(URL, { waitUntil: "networkidle", timeout: 60000 });
await mp.waitForTimeout(2600);
results.checks.mobileH1 = await mp.locator("h1").innerText();
await mp.getByRole("button", { name: "MENU" }).click();
await mp.waitForTimeout(700);
results.checks.mobileMenuOpen = await mp.locator("#sn-menu").isVisible();
await mp.screenshot({ path: "/home/z/my-project/qa/live-mobile-menu.png" });
await mctx.close();

results.checks.pageErrors = results.errors.length;
writeFileSync("/home/z/my-project/qa/production-verification.json", JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));
await browser.close();
