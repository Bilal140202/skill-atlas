/**
 * capture-videos.mjs — real-browser verification videos for THE SKILL ATLAS.
 * Desktop 1280x720 + mobile 412x915. WebM → MP4 via ffmpeg (inline).
 * All interactions are real: scroll descent, map drag/hover, jump clicks,
 * anatomy scrub pass, specimen links, header navigation.
 */
import { chromium } from "playwright";
import { mkdirSync, readdirSync, statSync, renameSync } from "fs";
import { execSync } from "child_process";

const BASE = process.env.BASE_URL || "http://localhost:3000";
const OUT = "/home/z/my-project/qa/videos";
mkdirSync(OUT, { recursive: true });

const settle = (page, ms = 700) => page.waitForTimeout(ms);

async function lenisScroll(page, selector, immediate = false) {
  await page.evaluate(
    ({ sel, immediate }) => {
      const lenis = window.__lenis;
      const el = document.querySelector(sel);
      if (!el) return;
      if (lenis) lenis.scrollTo(el, { immediate });
      else el.scrollIntoView();
    },
    { selector, immediate }
  );
}

async function capture({ name, viewport, touch }) {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({
    viewport,
    hasTouch: touch,
    isMobile: touch,
    deviceScaleFactor: 1,
    reducedMotion: "no-preference",
    recordVideo: { dir: OUT, size: viewport },
  });
  const page = await ctx.newPage();

  // 1. load — cover: kinetic type settles, contour field live
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await settle(page, 2400);

  // 2. slow descent into thesis — scrub reveal + counters
  for (let i = 0; i < 6; i++) {
    await page.mouse.wheel(0, 320);
    await settle(page, 240);
  }
  await settle(page, 900);

  // 3. the map — hover a node (desktop), drag another, open dossier via list
  await lenisScroll(page, "#map");
  await settle(page, 1100);
  if (!touch) {
    // hover toward a node position (center-ish), then drag a node
    const box = await page.getByTestId("map-canvas").boundingBox();
    if (box) {
      // hover sweep across the map to trip hover states
      await page.mouse.move(box.x + box.width * 0.42, box.y + box.height * 0.4);
      await settle(page, 500);
      await page.mouse.move(box.x + box.width * 0.55, box.y + box.height * 0.55, { steps: 8 });
      await settle(page, 400);
      // drag: press at node area and move
      await page.mouse.move(box.x + box.width * 0.45, box.y + box.height * 0.62);
      await page.mouse.down();
      await page.mouse.move(box.x + box.width * 0.6, box.y + box.height * 0.35, { steps: 12 });
      await page.mouse.up();
      await settle(page, 700);
    }
  }
  await page.getByTestId("map-jump-skillspector").click();
  await settle(page, 1500);

  // 4. anatomy — scrub through the dissection
  await lenisScroll(page, "#anatomy", true);
  await settle(page, 700);
  for (let i = 0; i < 7; i++) {
    await page.mouse.wheel(0, 420);
    await settle(page, 320);
  }
  await settle(page, 800);

  // 5. specimens — pass two dossiers, hover a repo link
  await lenisScroll(page, "#specimen-reticle", true);
  await settle(page, 900);
  await page.getByTestId("specimen-link-reticle").hover().catch(() => {});
  await settle(page, 700);
  await lenisScroll(page, "#specimen-xthread-agent", true);
  await settle(page, 900);

  // 6. field notes + colophon — end of descent
  await lenisScroll(page, "#notes", true);
  await settle(page, 1000);
  await lenisScroll(page, "#colophon", true);
  await settle(page, 1200);

  // 7. return to cover via header (desktop) / home button
  await page.getByTestId("header-home").click();
  await settle(page, 1400);

  await ctx.close();
  await browser.close();

  // transcode newest webm → mp4
  const files = readdirSync(OUT)
    .filter((f) => f.endsWith(".webm"))
    .map((f) => ({ f, t: statSync(`${OUT}/${f}`).mtimeMs }))
    .sort((a, b) => b.t - a.t);
  const newest = files[0]?.f;
  if (newest) {
    const mp4 = `${OUT}/${name}.mp4`;
    execSync(
      `ffmpeg -y -i "${OUT}/${newest}" -c:v libx264 -preset medium -crf 23 -pix_fmt yuv420p -movflags +faststart "${mp4}"`,
      { timeout: 110000, stdio: "pipe" }
    );
    execSync(`rm -f "${OUT}/${newest}"`);
    console.log(`captured ${name}.mp4`);
  }
}

await capture({ name: "desktop", viewport: { width: 1280, height: 720 }, touch: false });
await capture({ name: "mobile", viewport: { width: 412, height: 915 }, touch: true });
console.log("done");
