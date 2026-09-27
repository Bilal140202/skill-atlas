# ytagent — Existing Systems Analysis

> Task ID 1 · Research-only analysis of `Bilal140202/ytagent` (public GitHub).
> All quotes verified against the live repo via GitHub API / raw.githubusercontent.com on this run.
> Repo inspected: https://github.com/Bilal140202/ytagent (branch `main`).

## 1. Metadata (verified via API)

| Field | Value |
|---|---|
| Full name | `Bilal140202/ytagent` |
| Description | "An agentic YouTube downloader for cloud-based AI agents. Multi-method fallback chain. No cookies, no browser, no LLM at runtime." |
| Language | Python (3.11+) |
| Stars / Forks | 2 / 0 |
| License | MIT (`LICENSE`: "MIT License / Copyright (c) 2026 Bilal140202") |
| Created | 2026-07-29T23:17:47Z |
| Pushed | 2026-08-04T22:09:46Z (repo `updated_at` 2026-08-31) |
| Default branch | `main` |
| Published as | PyPI package **`ytagent-cli`** v0.3.0 (name `ytagent` was taken on PyPI) |
| Size | ~245 KB, 45 tracked files |

Not accessible issues: none; repo fully public and readable.

## 2. Purpose & constraints

The README frames a very tight contract — this is a *library for machines, not humans*:

> "**One goal:** the calling agent gives us a YouTube URL; we return a path to a verified, playable video file on disk. Everything else is implementation."

Non-negotiable constraints (README §"Constraints (non-negotiable)"):

> "1. **No cookies. No OAuth. No browser sessions.** Public videos only.
> 2. **No GUI. No interactive prompts.** 100% non-interactive CLI.
> 3. **No LLM at runtime.** Deterministic state machine.
> 4. **Fallback is mandatory.** Walk the chain on failure.
> 5. **Verification is mandatory.** Every download passes 6 checks.
> 6. **Files stay under the project directory.**"

The motivating problem is the datacenter-IP wall: "when running on datacenter IPs, YouTube blocks them with 'Sign in to confirm you're not a bot' (`LOGIN_REQUIRED`)" (README §"Why this exists").

## 3. Dependency manifest (`pyproject.toml`, verified)

```toml
dependencies = [
    "yt-dlp>=2026.07.04",
    "requests>=2.32",
    "python-magic>=0.4.27",
    "click>=8.1",
    "rich>=13.7",
    "bgutil-ytdlp-pot-provider>=1.3.0",
    "pysocks>=1.7.1",
]
```

Dev extras: pytest/pytest-cov/pytest-mock/responses/ruff/mypy. Tooling config present for ruff (line-length 100), mypy, and pytest with an `e2e` marker ("marks end-to-end tests that hit real YouTube").
**Notable gap:** `pyproject.toml` declares `testpaths = ["tests"]`, but the repo tree contains **no `tests/` directory** — only `fixtures/` (`valid_5s.mp4`, `truncated.mp4`, `not_a_video.txt`). The committed test suite is effectively absent; UNKNOWN — not determinable from repo whether tests were removed or never pushed.

Runtime assumptions (README §Requirements): "ffmpeg and ffprobe on PATH", "Node.js and npm on PATH (for the BGutil POT provider — auto-installed on first run)", "git on PATH (for the BGutil clone)". Deployment target is a headless Linux cloud box (`apt install ffmpeg nodejs npm git`).

## 4. Architecture (verified from source)

Five cooperating roles (README architecture diagram + `src/ytagent/` tree):

```
CLI (click) → Orchestrator → [Truth Agent | Verifier | 13 Methods registry]
```

### 4.1 Orchestrator (`src/ytagent/orchestrator.py`)

Docstring states the invariants:

> "Key invariants:
>   - Never raises.
>   - Never asks the user a question.
>   - Verifier gates every success.
>   - Each method gets a clean temp dir.
>   - Final file is atomically moved via os.replace."

The loop: resolve URL → `to_video_id()` (input validation in `utils/ids.py`) → ask Truth Agent for a ranked method list → for each method: run in `.tmp/<video_id>/<method>/` under a **hard timeout**, on success hand the file to the Verifier, and only on verifier pass move it to `downloads/<video_id>.mp4`:

```python
verify_result = self.verifier.verify(Path(result.path))
if verify_result.ok:
    # SUCCESS. Move file to final location.
    ext = Path(result.path).suffix or ".mp4"
    final = out_dir / f"{video_id}{ext}"
```

Every attempt (success or failure) is recorded into an `Attempt` dataclass (`method`, timestamps, `ok`, `reason`, `verify_reason`, `bytes_downloaded`, `duration_ms`) and fed back to the Truth Agent as an `Observation`. Per-method timeout is enforced by running the callable in a daemon thread and `thread.join(timeout=timeout_s)`; if it is still alive, a failure result is returned ("method timed out after {timeout_s}s").

### 4.2 Method contract & registry (`src/ytagent/methods/base.py`, `__init__.py`)

A method is "a callable: `download(video_id, out_dir, opts) -> MethodResult`. It never raises. It writes only inside `out_dir`. It respects `opts['timeout']`." The registry maps 13 names to wrapped module functions:

```python
METHOD_REGISTRY: dict[str, MethodFn] = {
    transcript_probe.NAME:       _wrap(transcript_probe),
    ytdlp_default.NAME:          _wrap(ytdlp_default),
    ...
    socks5_farm.NAME:            _wrap(socks5_farm),
    github_actions_farm.NAME:    _wrap(github_actions_farm),
}
```

Adding a method = one module with `NAME` + `download()` + one registry line. Clean extensibility point.

### 4.3 Truth Agent (`src/ytagent/agents/truth.py`) — learned fallback ordering

Static baseline `DEFAULT_METHODS` (13 tiers) plus adaptive re-ranking persisted in `state/truth.json` with an append-only audit log `state/observations.jsonl`:

> "After 3 consecutive failures, demotes by rank += 1 (cap 9). A success resets consecutive_failures and may promote by rank -= 1 (floor 0)."

Constants: `DEMOTION_THRESHOLD = 3`, `MAX_RANK = 12`, `MIN_RANK = 0`. Sorting: `known.sort(key=lambda m: (m["rank"], -m.get("success_ratio", 0)))`.

### 4.4 Verifier (`src/ytagent/agents/verifier.py`) — 6-layer integrity gate

> "1. Existence & size (>= 1 MB)  2. Magic bytes (mp4, webm, matroska, mp3, ...)  3. ffprobe probe (exit 0, parse JSON)  4. Duration > 0  5. At least one video or audio stream  6. moov atom sanity (MP4 only)
> Fail-fast: as soon as one check fails, return without running later checks. Never raises. Read-only."

Implementation details worth copying:
- `MIN_SIZE_BYTES = 1_000_000` — "Anything smaller is almost certainly an error page or a truncated header".
- Magic-byte table plus explicit **HTML error-page detection**: `_HTML_PREFIXES = [b"<!DOCTYPE", b"<html", b"<HTML", b"<?xml"]` → "file is HTML, not video".
- MP4 moov-atom walk parses top-level box sizes (including 64-bit `size==1` extension) to detect truncation.
- Graceful degradation: if ffprobe is unavailable, non-MP4 containers may be "accepted on magic bytes alone"; MP4 still requires the moov check.
- `verify_quick()` (checks 1–4) exists "Used for in-progress polling".

### 4.5 State primitives (`src/ytagent/state.py`)

`atomic_write_json` (mkstemp in same dir → `os.fsync` → `os.replace`), `atomic_read_json` (returns default on corrupt JSON — "corrupt or unreadable, using default"), `append_jsonl`. All "never raise" wrappers.

## 5. Acquisition strategy — the 13-method fallback chain

README tier table (abridged, verified against method modules):

| Tier | Method | Strategy |
|---|---|---|
| 0 | `transcript_probe` | Preflight reachability check (returns ok with `path=None`; orchestrator treats it as "preflight passed" and continues) |
| 1–5 | `ytdlp_default/jsless/ios/single_file/audio_only` | yt-dlp with `android_vr`/`visionos` clients + BGutil POT provider; audio-only as "Audio-only salvage" |
| 6 | `innertube_direct` | "Hand-rolled POST to `/youtubei/v1/player`", client rotation |
| 7 | `cobalt` | Self-hosted Cobalt sidecar (`docker-compose.sidecars.yml` provided) |
| 8 | `cobalt_community` | Public Cobalt relays — "Bypasses datacenter IP block" |
| 9 | `piped` | Piped API with 4-instance rotation |
| 10 | `invidious` | `local=true` proxy — "Invidious to proxy the googlevideo stream through its own IP" |
| 11 | `socks5_farm` | Free SOCKS5 proxy discovery (50 parallel) |
| 12 | `github_actions_farm` | "Remote download on GitHub runners + WARP" |

### 5.1 `innertube_direct.py` — client rotation inside one method

Three hardcoded client configs (`tvhtml5`, `android`, `ios` with static api keys and versions, e.g. `"clientVersion": "7.20241201.14.00"`), tried in sequence: `for client_key in ("tvhtml5", "android", "ios")`. It prefers muxed MP4 (`formats` with both video+audio), falls back to adaptive, sorts "key=lambda f: f.get('bitrate', 0), reverse=True", and streams to disk in 1 MB chunks via `_stream_to_file`. Distinct failure reasons at every step (`playability={status} ({reason})`, "stream URL missing (likely needs signature deciphering)", "stream download produced 0 bytes").

### 5.2 `socks5_farm.py` — parallel proxy probing with a two-phase test

Pulls lists from three GitHub sources ("TheSpeedX/PROXY-List", "monansans/proxy-list", "hookzof/socks5_list"), tests up to `MAX_PROXIES_TO_TEST = 200` proxies with `PARALLEL_TESTS = 50` threads. The docstring is candid: "**PROVEN to work**: approximately 0.2-2% of tested free SOCKS5 proxies successfully bypass YouTube's datacenter IP block." The two-phase test:

> "1. Fetch the watch page and check playabilityStatus is OK (not LOGIN_REQUIRED)
> 2. POST to the innertube player API to confirm stream URLs are returned
> Only proxies that pass BOTH phases are considered working."

Phase 2 extracts `visitorData` from the page and posts an `ANDROID_VR` client payload; it requires `pdata.get("streamingData")` to be present. On success it re-runs yt-dlp "through that proxy" with `player_client=["android_vr", "web"]` and `use_bgutil=False` ("don't need BGutil when proxy handles the IP block"). First working proxy wins and remaining futures are cancelled.

### 5.3 `github_actions_farm.py` — compute offloading as a fallback tier

The most exotic tier: trigger `workflow_dispatch` on `Bilal140202/ytagent` (`.github/workflows/yt-download-farm.yml`), poll `/actions/runs` until completion, then "Download the artifact ZIP, extract the video file". The workflow runs yt-dlp on GitHub's runners "with Cloudflare WARP installed" (`warp-cli mode proxy`, `--proxy http://127.0.0.1:40000`), with an inline fallback "Fallback without WARP", then `ffprobe` verification and `actions/upload-artifact@v4` (retention 7 days). The method requires "A GitHub token with `actions` and `contents` scope" via `opts.get("github_token")`. Polling uses `POLL_INTERVAL = 10` and `DEFAULT_WAIT_TIMEOUT = 300` ("Latency: ~30-90 seconds").

### 5.4 Retry/error handling (shared layer, `src/ytagent/utils/net.py`)

```python
retry = Retry(
    total=retries, connect=retries, read=retries, status=retries,
    backoff_factor=backoff,
    status_forcelist=(429, 500, 502, 503, 504),
    allowed_methods=frozenset(["GET", "POST", "HEAD"]),
    raise_on_status=False,
)
```

`safe_request()` "Never raises. Caller must check `is None` and inspect status codes." Sessions default to `verify: bool = False` — see weaknesses. A `cobalt_community` example of instance-rotation-with-live-refresh: it pulls `https://cobalt.directory/api/working?type=api` and prepends the known no-JWT relay, falling back to `DEFAULT_INSTANCES` (10 hardcoded hosts) if the directory is unreachable.

## 6. Machine-facing contract

- `ytagent download <url> --json` → "Returns clean JSON on stdout (all logs go to stderr)" with `ok`, `video_id`, `final_path`, `method_used`, `attempts[]`, `trace_id` (README).
- `ytagent agent-instructions` prints "a complete 10-step guide … An AI agent reading ONLY this output can download any public YouTube video without asking a human a single question."
- Extensive agent-facing docs: `CLAUDE.md` (16 KB "Master orientation"), `agents.md` (role prompts), `techstack.md`, `phases.md`, `plan.md`, `skills.md`, and a 49 KB `docs/research-blog.md`.

## 7. Reusable concepts (for our media-acquisition layer)

1. **Named-method registry + uniform result contract** (`MethodResult{ok, path, reason, bytes, duration_ms, method}`) — adapters are interchangeable and independently measurable.
2. **Verification gate before promotion** — a method claiming success is not trusted until ffprobe/magic-bytes/moov pass; bad files are deleted, the attempt is recorded, the chain continues.
3. **Learned ordering (Truth Agent)** — `truth.json` ranking + append-only `observations.jsonl` is a poor-man's bandit: demote after 3 consecutive failures, promote when `success_ratio > 0.5`.
4. **Per-attempt telemetry**: trace_id, per-attempt timestamps/reasons/byte counts; final JSON envelope lists every attempt with its failure reason.
5. **Atomic file discipline**: per-method temp dir → verify → `os.replace` into final location; `state.py` shows the same pattern for JSON.
6. **Preflight probe tier** (`transcript_probe`) to fail fast when the IP is blocked before spending time on heavy methods.
7. **Hard per-method timeout** via thread-join even though the underlying process can't be cleanly killed ("its output file will be ignored").
8. **Egress-diversity mindset**: direct → client-rotation → relay services → proxy farm → offloaded compute (CI runners). Each tier attacks a different failure mode of the previous tier.
9. **Agent-first documentation**: `agent-instructions`, JSON-only stdout, explicit non-negotiable constraints.

## 8. Weaknesses / risks (evidence-backed)

1. **TLS verification globally disabled.** `utils/net.py`: `verify: bool = False` with comment "Default False to match yt-dlp's --no-check-certificates (some cloud MITM proxies break cert chains)"; `socks5_farm._fetch_proxy_list` uses `requests.get(url, timeout=10, verify=False)`; the workflow runs `yt-dlp --no-check-certificates`. MITM-able downloads on an untrusted network.
2. **Untrusted proxy paths.** `socks5_farm` routes full video traffic through random free proxies (0.2–2% success, "unreliable and die within minutes") — privacy/integrity risk and non-deterministic latency.
3. **Hardcoded rot-prone endpoints**: 10 Cobalt community instances, 3 proxy-list URLs, static innertube client versions/keys, and `TEST_VIDEO_ID = "dQw4w9WgXcQ"  # placeholder — replace with any stable public video ID` left in code.
4. **Dead code / half-finished logic in Truth Agent**: `succ = sum(1 for _ in range(m["attempts"]))  # placeholder` (result unused) inside the promotion branch of `record_observation`.
5. **Test suite missing from the repo** despite pytest config and fixtures (see §3) — regression safety currently depends on the `self-test` CLI hitting live YouTube.
6. **Verifier floor is rigid**: `MIN_SIZE_BYTES = 1_000_000` rejects any legitimate video under 1 MB (short clips).
7. **Auth-gated tier inside a "no credentials" tool**: `github_actions_farm` requires a GitHub token passed via opts and writes workflow artifacts to the public repo; the default `DEFAULT_GITHUB_OWNER/REPO` is hardcoded to the author's repo.
8. **Timeout threads can't kill yt-dlp** — acknowledged in `_run_with_timeout` docstring ("The yt-dlp process may continue in the background for a bit").
9. **`success_ratio` promotion is approximate** and only promotes one rank per success; no persistence TTL, so stale truth.json rankings can linger (UNKNOWN — not determinable from repo whether any expiry exists; none found in code).

## 9. License & reuse

MIT (LICENSE verified: "MIT License / Copyright (c) 2026 Bilal140202"). Code, concepts, and the architecture pattern are reusable with attribution; no patent or usage restrictions beyond the license.
