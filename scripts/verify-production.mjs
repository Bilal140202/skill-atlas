/**
 * verify-production.mjs — clean-session verification of the LIVE deployment.
 * No dev server, no local state: fresh browser context against the Pages URL.
 * Checks: load, strata presence, real content, map canvas ink, jump nav,
 * console hygiene, reduced-motion plate, ticker, specimen data, links.
 */
import { chromium } from "playwright";
import { writeFileSync } from "fs";

const URL = "https://bilal140202.github.io/skill-atlas/";
const results = { date: new Date().toISOString(), url: URL, checks: [], errors: [] };

const check = (name, pass, detail = "") => {
  results.checks.push({ name, pass, detail });
  console.log(`${pass ? "✓" : "✗"} ${name}${detail ? " — " + detail : ""}`);
};

const browser = await chromium.launch();

/* ---- session 1: standard motion ---- */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => results.errors.push("pageerror: " + e.message));
  page.on("console", (m) => {
    if (m.type() === "error") results.errors.push("console: " + m.text());
  });

  const resp = await page.goto(URL, { waitUntil: "networkidle", timeout: 45000 });
  check("page 200", resp.status() === 200, `status ${resp.status()}`);
  await page.waitForTimeout(2400);

  check("cover title", (await page.getByTestId("cover-title").textContent()).includes("ATLAS"));
  check("ticker dated", (await page.getByTestId("ticker").first().textContent()).includes("COMPILED 2026-09-27"));

  await page.getByTestId("thesis").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1600);
  const thesis = await page.getByTestId("thesis").textContent();
  check("thesis numbers", thesis.includes("31,132") && thesis.includes("26.1%") && thesis.includes("5.2%"));
  check("source stamped", thesis.includes("fetched 2026-09-27"));

  await page.getByTestId("map").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1900);
  const ink = await page.evaluate(() => {
    const c = document.querySelector('[data-testid="map-canvas"]');
    if (!c) return -1;
    const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data;
    let n = 0;
    for (let i = 3; i < d.length; i += 40) if (d[i] > 0) n++;
    return n;
  });
  check("map canvas painted", ink > 200, `${ink} ink samples`);

  await page.getByTestId("map-jump-chisle").click();
  await page.waitForTimeout(2200);
  const landed = await page.evaluate(
    () => document.querySelector("#specimen-chisle").getBoundingClientRect().top < window.innerHeight
  );
  check("map jump descends", landed);

  const stars = await page.getByTestId("specimen-stars-skillspector").textContent();
  check("specimen stars", stars.trim() === "18,379", stars);

  const link = await page.getByTestId("specimen-link-skillspector").getAttribute("href");
  check("repo link", link === "https://github.com/NVIDIA/SkillSpector", link);

  await page.getByTestId("notes").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1200);
  check("field notes authored", (await page.getByTestId("notes").textContent()).includes("authored here"));

  await page.getByTestId("colophon").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1200);
  check("colophon register", (await page.getByTestId("colophon").textContent()).includes("How this"));

  check("zero console/page errors", results.errors.length === 0, `${results.errors.length} errors`);
  await ctx.close();
}

/* ---- session 2: reduced motion ---- */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: "networkidle", timeout: 45000 });
  await page.waitForTimeout(1500);
  const anim = await page.locator(".marquee-track").first().evaluate((el) => getComputedStyle(el).animationName);
  check("reduced motion: ticker static", /none/i.test(anim), anim);
  await page.getByTestId("anatomy").scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  const op = await page.locator(".anat-note").first().evaluate((el) => Number(getComputedStyle(el).opacity));
  check("reduced motion: anatomy plate visible", op > 0.9, `opacity ${op}`);
  await ctx.close();
}

/* ---- session 3: mobile ---- */
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  await page.goto(URL, { waitUntil: "networkidle", timeout: 45000 });
  await page.waitForTimeout(2000);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  check("mobile: no horizontal overflow", overflow <= 1, `${overflow}px`);
  await page.getByTestId("map").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1800);
  const inkM = await page.evaluate(() => {
    const c = document.querySelector('[data-testid="map-canvas"]');
    if (!c) return -1;
    const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data;
    let n = 0;
    for (let i = 3; i < d.length; i += 40) if (d[i] > 0) n++;
    return n;
  });
  check("mobile: map painted", inkM > 200, `${inkM} samples`);
  await ctx.close();
}

await browser.close();
results.passed = results.checks.filter((c) => c.pass).length;
results.failed = results.checks.filter((c) => !c.pass).length;
writeFileSync("/home/z/my-project/qa/production-verification.json", JSON.stringify(results, null, 2));
console.log(`\nRESULT: ${results.passed}/${results.checks.length} checks passed, ${results.failed} failed`);
if (results.failed > 0) process.exit(1);
