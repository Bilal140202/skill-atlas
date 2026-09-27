import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

/**
 * Accessibility gate — WCAG 2.2 AA targets.
 * axe scan at cover, map (ink), specimens (paper) — zero serious/critical.
 */
for (const target of ["cover", "map", "specimens", "colophon"]) {
  test(`axe: #${target} free of serious/critical violations`, async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await page.locator(`#${target}`).scrollIntoViewIfNeeded();
    await page.waitForTimeout(900);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .include(`#${target}`)
      .analyze();
    const bad = results.violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical"
    );
    const summary = bad.map((v) => `${v.id}(${v.nodes.length})`).join(", ");
    expect(bad, summary || "clean").toHaveLength(0);
  });
}

test("skip link and landmarks exist", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('a[href="#thesis"]')).toHaveCount(1);
  await expect(page.locator("header")).toHaveCount(1);
  await expect(page.locator("main")).toHaveCount(1);
  await expect(page.locator("footer")).toHaveCount(1);
});

test("map has accessible text mirror", async ({ page }) => {
  await page.goto("/");
  const mirror = page.locator('[data-testid="map-jump-skillspector"]');
  await expect(mirror).toBeVisible();
  await mirror.scrollIntoViewIfNeeded();
  await expect(mirror).toContainText("SkillSpector");
});
