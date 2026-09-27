import { test, expect } from "@playwright/test";
import fs from "fs";
import path from "path";

/**
 * Visual matrix — 9 viewports × 7 strata + horizontal-overflow audit.
 * Screenshots land in visual-tests/<w>xh>/<nn>-<stratum>.png
 */

const VIEWPORTS: [number, number][] = [
  [1920, 1080],
  [1440, 900],
  [1280, 800],
  [1024, 768],
  [768, 1024],
  [414, 896],
  [390, 844],
  [375, 812],
  [320, 690],
];

const STRATA: [string, string][] = [
  ["cover", "01-hero"],
  ["thesis", "02-thesis"],
  ["map", "03-map"],
  ["anatomy", "04-anatomy"],
  ["specimens", "05-specimens"],
  ["notes", "06-notes"],
  ["colophon", "07-colophon"],
];

for (const [w, h] of VIEWPORTS.slice(0, 5)) {
  test(`matrix ${w}x${h}`, async ({ page }) => {
    test.skip(test.info().project.name === "mobile", "desktop matrix");
    await runMatrix(page, w, h);
  });
}

for (const [w, h] of VIEWPORTS.slice(5)) {
  test(`matrix ${w}x${h}`, async ({ page }) => {
    test.skip(test.info().project.name !== "mobile", "mobile matrix");
    await runMatrix(page, w, h);
  });
}

async function runMatrix(
  page: import("@playwright/test").Page,
  w: number,
  h: number
) {
  await page.setViewportSize({ width: w, height: h });
  await page.goto("/", { waitUntil: "networkidle" });
  await page.waitForTimeout(1800);

  const dir = path.join("visual-tests", `${w}x${h}`);
  fs.mkdirSync(dir, { recursive: true });

  for (const [id, label] of STRATA) {
    await page.locator(`#${id}`).scrollIntoViewIfNeeded();
    await page.waitForTimeout(1200);
    /* horizontal overflow audit at every stratum */
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow, `horizontal overflow at ${w}x${h} #${id}`).toBeLessThanOrEqual(1);
    await page.screenshot({ path: path.join(dir, `${label}.png`) });
  }

  /* SSR content safety net */
  expect(await page.locator("#cover").count()).toBe(1);
}

test("favicon + og exist", async () => {
  expect(fs.existsSync("public/favicon.svg")).toBe(true);
  expect(fs.existsSync("public/og.png")).toBe(true);
  expect(fs.existsSync("public/icon-512.png")).toBe(true);
});
