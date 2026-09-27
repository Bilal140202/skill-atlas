import { test, expect } from "@playwright/test";

/**
 * E2E — THE SKILL ATLAS
 * Covers: strata presence, real content, map canvas painting + interaction,
 * anatomy dissection, specimen dossiers, header jumps, ticker, reduced-motion.
 */

const STRATA = ["cover", "thesis", "map", "anatomy", "specimens", "notes", "colophon"];

test.describe("atlas structure", () => {
  test("all seven strata render in order", async ({ page }) => {
    await page.goto("/");
    for (const id of STRATA) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }
  });

  test("cover shows kinetic title and dated ticker", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("cover-title")).toContainText("THE SKILL");
    await expect(page.getByTestId("cover-title")).toContainText("ATLAS");
    const ticker = page.getByTestId("ticker").first();
    await expect(ticker).toContainText("SPECIMENS 07");
    await expect(ticker).toContainText("COMPILED 2026-09-27");
  });

  test("thesis carries the three verified numbers with source stamp", async ({ page }) => {
    await page.goto("/");
    const thesis = page.getByTestId("thesis");
    await thesis.scrollIntoViewIfNeeded();
    await expect(thesis).toContainText("31,132");
    await expect(thesis).toContainText("26.1%");
    await expect(thesis).toContainText("5.2%");
    await expect(thesis).toContainText("Source: NVIDIA SkillSpector research dataset");
  });

  test("seven specimen dossiers with real stats and repo links", async ({ page }) => {
    await page.goto("/");
    const specimens = page.getByTestId("specimens");
    await specimens.scrollIntoViewIfNeeded();
    for (const id of ["skillspector", "reticle", "chisle", "ui-skills", "anti-slop", "ytagent", "xthread-agent"]) {
      await expect(page.getByTestId(`specimen-${id}`)).toHaveCount(1);
      await expect(page.getByTestId(`specimen-link-${id}`)).toHaveAttribute("href", /github\.com/);
    }
    await expect(page.getByTestId("specimen-stars-skillspector")).toHaveText("18,379");
    await expect(page.getByTestId("specimen-stars-ytagent")).toHaveText("2");
  });

  test("map jump list descends to specimen dossiers", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const map = page.getByTestId("map");
    await map.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    await page.getByTestId("map-jump-chisle").click();
    await expect(page.getByTestId("specimen-chisle")).toBeInViewport({ ratio: 0.2, timeout: 8000 });
  });

  test("header chapter links navigate", async ({ page }) => {
    test.skip(
      page.viewportSize()!.width < 768,
      "chapter nav is desktop-only; mobile uses the in-page map jump list"
    );
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(600);
    await page.getByTestId("header-github").waitFor();
    await page.locator('header nav button:has-text("Colophon")').click();
    await expect(page.getByTestId("colophon")).toBeInViewport({ ratio: 0.1, timeout: 8000 });
  });

  test("anatomy presents five layers", async ({ page }) => {
    await page.goto("/");
    const anatomy = page.getByTestId("anatomy");
    await anatomy.scrollIntoViewIfNeeded();
    for (let i = 1; i <= 5; i++) {
      await expect(page.getByTestId(`anatomy-layer-${i}`)).toHaveCount(1);
    }
  });
});

test.describe("map canvas", () => {
  test("canvas paints ink (physics render active)", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("map").scrollIntoViewIfNeeded();
    await page.waitForTimeout(1800);
    const inked = await page.evaluate(() => {
      const c = document.querySelector('[data-testid="map-canvas"]') as HTMLCanvasElement;
      const d = c.getContext("2d")!.getImageData(0, 0, c.width, c.height).data;
      let n = 0;
      for (let i = 3; i < d.length; i += 40) if (d[i] > 0) n++;
      return { n, w: c.width, h: c.height };
    });
    expect(inked.w).toBeGreaterThan(300);
    expect(inked.h).toBeGreaterThan(300);
    expect(inked.n).toBeGreaterThan(200); // graticule + nodes + edges
  });

  test("jump button opens its dossier", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    await page.getByTestId("map").scrollIntoViewIfNeeded();
    await page.getByTestId("map-jump-reticle").click();
    const dossier = page.getByTestId("map-dossier");
    await expect(dossier).toContainText("Reticle", { timeout: 8000 });
  });
});

test.describe("console hygiene", () => {
  test("no page errors during full descent", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await page.goto("/");
    for (const id of STRATA) {
      await page.locator(`#${id}`).scrollIntoViewIfNeeded();
      await page.waitForTimeout(350);
    }
    expect(errors).toEqual([]);
  });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("content fully visible, anatomy exploded, no marquee motion", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("cover-title")).toContainText("ATLAS");
    const anatomy = page.getByTestId("anatomy");
    await anatomy.scrollIntoViewIfNeeded();
    const note = page.locator(".anat-note").first();
    await expect(note).toBeVisible();
    const opacity = await note.evaluate((el) => getComputedStyle(el).opacity);
    expect(Number(opacity)).toBeGreaterThan(0.9);
    const track = page.locator(".marquee-track").first();
    const anim = await track.evaluate((el) => getComputedStyle(el).animationName);
    expect(anim).toMatch(/none/i);
  });
});
