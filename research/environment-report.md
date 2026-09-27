# Environment Report — Phase 0 Discovery

Date: 2026-09-24 · Probed, not assumed. Every capability below was verified by executing it.

## Discovered capabilities

| Capability | Status | Evidence |
|---|---|---|
| OS | Debian GNU/Linux 13 (trixie), kernel 5.10.134, x86_64 | `uname -a`, `/etc/os-release` |
| Node.js | v24.21.0 | `node -v` |
| npm | 11.19.0 (no pnpm/yarn) | `npm -v` |
| Python | 3.12.14 + pip 25.0.1 (venv) | `python3 --version` |
| Git | 2.47.3 | `git --version` |
| FFmpeg | 7.1.5 (system) + Playwright's bundled ffmpeg-1011 | `ffmpeg -version` |
| Playwright | CLI 1.63.0; Chromium 1200 + 1243 cached (incl. headless_shell) | `npx playwright --version`, `~/.cache/ms-playwright` |
| Network | npm registry 200; raw.githubusercontent.com 200; GitHub API working (token verified, scopes: repo, workflow, admin:org, project, write:packages) | curl probes |
| GitHub push access | Verified as user `Bilal140202` (Ansari Mohammad Bilal) | `GET /user` |
| CPU / RAM / Disk | 2 vCPU · 4.1 GiB RAM · 9.3 GB free | `nproc`, `free -h`, `df -h` |
| GPU | **None** (`/dev/dri` absent) → headless Chromium uses SwiftShader for GL | `ls /dev/dri` |

## Limitations and fallback strategies

| Limitation | Impact | Fallback |
|---|---|---|
| No GPU | WebGL runs on SwiftShader (slow, software raster) in CI browsers; real mobile GPUs unaffected in production | Use **Canvas 2D** as primary rendering path for generative visuals (60 fps achievable, no GL context). WebGL only as optional progressive enhancement with capability probe + fallback. Never make GL required. |
| 2 vCPU / 4 GB | `next build` and parallel visual tests must be serialized | Run builds alone; cap Playwright workers at 1–2; prefer static export to skip heavy SSR |
| googlefonts root returned 404 | API root always 404s (endpoint-specific), but **self-hosting is the safer route** | Download WOFF2 files once into `/public/fonts` (via raw/fastly endpoints), self-host → zero runtime font CDN dependency, no FOUC |
| Headless video | Playwright records WebM | Convert WebM→MP4 with FFmpeg for the video-understanding review pipeline |
| No send/deploy platform guaranteed | Hosting target unknown | Deploy statically to **GitHub Pages** (repo has `workflow` scope) + provide repo; verify live URL from clean session |

## Recommended execution strategy

1. **Rendering:** Canvas 2D generative visuals + GSAP/ScrollTrigger + Lenis. This is GPU-agnostic, mobile-safe, reduced-motion-friendly.
2. **Framework:** Next.js (App Router) with `output: 'export'` static export → trivially deployable to GitHub Pages; fast on 2 vCPU.
3. **Fonts:** self-hosted WOFF2 (display + mono), `font-display: swap`, preloaded.
4. **Media:** self-hosted/generated assets only (SVG/canvas/PNG/WebP) → no external CDN risk; provenance ledger maintained.
5. **QA:** Playwright (Chromium) — E2E, screenshots at 9 viewports, desktop + mobile WebM video capture → FFmpeg transcode → vision review.
6. **Delivery:** GitHub repo `Bilal140202/<name>` + GitHub Pages live URL + local preview.
