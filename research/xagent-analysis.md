# xthread-agent — Existing Systems Analysis

> Task ID 1 · Research-only analysis of the owner's X/Twitter harvesting repo.
> All quotes verified against the live repo via GitHub API / raw.githubusercontent.com on this run.

## 0. Name discrepancy (important)

The task referred to a repo named **`xagent`**. **`https://api.github.com/repos/Bilal140202/xagent` returns 404** ("Not Found") even when queried with the owner's own token, and no repo named `xagent` appears in the owner's public repo list. The actual counterpart to `ytagent` is **`Bilal140202/xthread-agent`** — "An agentic X/Twitter thread media harvester for cloud-based AI agents — no login, no API keys, no br[owser]" — created 2026-09-20, i.e. clearly the intended subject. Everything below analyzes `xthread-agent`; the requested `xagent` repo **does not exist under that name (verified 404)**.

## 1. Metadata (verified via API)

| Field | Value |
|---|---|
| Full name | `Bilal140202/xthread-agent` |
| Description | "An agentic X/Twitter thread media harvester for cloud-based AI agents — no login, no API keys, no browser. Thread walk -> metadata decode -> CDN delivery." |
| Language | Python (3.9+, stdlib only) |
| Stars / Forks | 0 / 0 |
| License | MIT (`LICENSE`: "MIT License / Copyright (c) 2026") |
| Created | 2026-09-20T03:16:45Z |
| Pushed | 2026-09-24T05:23:05Z |
| Default branch | `main` |
| Topics | agents, ai-agents, cli, harvester, media-downloader, no-auth, python, threads, twitter, x |
| Size | ~92 KB |

## 2. Dependency manifest

**None exists — by design.** The repo tree contains no `requirements.txt`, no `pyproject.toml`, no `package.json`. The README badges this as "**stdlib only**" and the Constraints state:

> "4. **stdlib only.** Single file, no pip installs, Python 3.9+."

Imports in `xthread-agent.py` confirm: `json, os, re, sys, time, argparse, urllib.error, urllib.parse, urllib.request, datetime, pathlib`. Tests run on stdlib `unittest` ("110 offline tests, ~1s"); CI (`.github/workflows/ci.yml`) runs "the same suite on Python 3.9–3.13 on every push and PR; live endpoints are deliberately never probed from CI."

## 3. Purpose & constraints

> "**One goal:** the calling agent gives us an X status URL; we return the thread's content and media, on disk, with a machine-readable manifest. Everything else is implementation."

Constraints (README §"Constraints (non-negotiable)"):

> "1. **No login. No cookies. No OAuth. No browser.** Public content only.
> 2. **No GUI. No interactive prompts.** 100% non-interactive CLI.
> 3. **No LLM at runtime.** Deterministic state machine.
> 4. **stdlib only.** Single file, no pip installs, Python 3.9+.
> 5. **Logs on stderr, data on stdout.** Always pipe-safe.
> 6. **Files stay under the output directory.** Media URLs are restricted to
>    X's CDN hosts; remote IDs are validated before use in filenames."

The key structural insight, stated in the README §"No-login architecture":

> "X's authentication wall guards *discovery* APIs, while the CDN serves whatever URL a decoder already resolved."

I.e. **authentication burden sits in front of discovery, not delivery** — a finding directly reusable for any media-acquisition design.

## 4. Architecture (verified from `xthread-agent.py`, v3.1.0)

Single-file pipeline, five deterministic stages, all sharing one `ERRORS` sink that gets snapshotted into the final envelope:

```
0. NORMALIZE + VALIDATE  → bare status id   (normalize_input)
1. THREAD WALK           → unrollnow.com candidate IDs (resolve_thread_ids)
2. METADATA DECODE       → api.fxtwitter.com, vxtwitter fallback (fetch_tweet)
3. CHAIN RECONSTRUCTION  → replying_to_status self-reply chain (reconstruct_thread)
4. CDN DOWNLOAD          → video/pbs.twimg.com, atomic .part+rename (download)
5. thread_manifest.json  → enveloped result, schema_version 3.0 (_write_manifest)
```

### 4.1 Input normalization (`normalize_input`)

Accepts x.com/twitter.com (incl. `mobile.`/`www.`, `/statuses/`, `/photo/<n>`, `/video/<n>`, query strings, `x.com/i/web/status/<id>`) and bare numeric IDs (`\d{1,25}`); rejects everything else with a stable error code: `"unsupported host '{host}' — expected x.com or twitter.com status URL"`. Returns `{status_id, canonical_url, input}`.

### 4.2 Thread walker (`resolve_thread_ids`) — candidates, not truth

```python
url = f"https://unrollnow.com/status/{root_id}"
raw = http_get(url, timeout=WALK_TIMEOUT, max_bytes=WALK_MAX_BYTES)...
ids = re.findall(r"status/(\d{15,25})", raw)
ids += re.findall(r"\b(21\d{17,22})\b", raw)  # bare snowflake-ish ids
```

Hard-won lessons documented in the docstring:

> "UnrollNow embeds the raw page conversation plus same-author recommendations; both tweet IDs and media (amplify) IDs appear. A later FixTweet 404 on an ID is the signal that the ID was a media ID (**404 = filter, not failure**), and chain reconstruction (downstream) excludes recommendations.
> The root ID is ALWAYS present in the returned list (prepended if the walk missed it — e.g. short legacy IDs that the extraction regex cannot see)."

Caps: `MAX_CANDIDATES = 50` ("Cap without ever dropping the root"). Walker failure degrades gracefully: "thread walk failed ({e}); falling back to root only" + `E_WALKER_UNAVAILABLE` recorded; zero candidates → `E_WALKER_EMPTY` ("page layout change? — degrading to root only"). The manifest exposes `degraded_to_root_only: true` so callers can tell.

### 4.3 Decoder with a fallback slot (`fetch_tweet`)

Primary decoder `api.fxtwitter.com/status/<id>`, `tries = 3`, linear backoff `time.sleep(2 * attempt)`. Critical nuance encoded in code (matches `docs/endpoint-matrix.md`: "404 arrives BOTH as 200-body `code:404` AND as real HTTP 404 (verify both paths!)"):

```python
if data.get("code") == 404:
    return None, "unavailable"  # media id or unavailable — filter silently
...
except urllib.error.HTTPError as e:
    if e.code in (404, 451):
        ...
        return None, "unavailable"   # never retry-worthy
```

Fallback decoder `api.vxtwitter.com` is used "**ONLY when the primary decoder fails network-side — a clean FixTweet 404 is trusted as a filter signal**". `_normalize_vxtweet` maps the vxtwitter shape onto the FixTweet subset and fills missing fields with explicit nulls: "Fields the fallback does not provide become explicit nulls (honest subset)". Accepted payloads are id-validated: "decoder returned a bogus tweet id — rejected" if `_safe_id(tw.get("id"))` fails. Both slots failing → `E_DECODE_FAILED` recorded with subject=tid.

### 4.4 Chain reconstruction (`reconstruct_thread`) — trust decoded metadata, not page order

> "Chain membership is decided by `replying_to_status`, NOT by page order:
>   - walk UP from the requested root to the true thread start (fetching missing ancestors through the decoder, same author only),
>   - walk DOWN through self-replies whose parent is already in the chain.
> Decoded tweets that never chain (same-author recommendations, other replies) are excluded."

Ancestor walk is capped (`MAX_ANCESTORS = 25`), reuses already-decoded tweets ("Reuse an already-decoded ancestor before spending a network call"), and stops honestly when ancestry can't be verified: "cannot verify ancestry — stop honestly" / "crossed out of the self-reply chain". Down-walk takes "first-seen candidate order; linear chain approximation" — branching threads are out of scope by design (README Limitations: "Threads where the author branches into multiple replies get the first-seen branch").

### 4.5 Media fetcher (`download`) — the most defensive code in either repo

```python
def download(url: str, dest: Path, tries: int = 3) -> bool:
    """Resumable CDN fetch (skip-if-exists), streamed to a .part file and
    atomically renamed — a file is either fully written or absent."""
    if not _media_url_allowed(url):
        log(f"[err] refusing non-CDN media URL: {url}")
```

Layered safety, each quoted from source:
- **Host allowlist (SSRF guard)**: `_media_url_allowed` requires `scheme == "https"` and `hostname.endswith(".twimg.com")` — because "media URLs come from third-party decoder payloads and must never be able to make this tool fetch local files or internal network resources".
- **Filename safety**: `_safe_id` — "Remote tweet IDs are used in filenames — only plain digits survive"; orchestrator: "remote-controlled ids must never reach the filesystem".
- **Skip-if-exists** (`dest.stat().st_size > 0`), so reruns don't refetch.
- **Content-Length verification**: "truncated transfer: got {size}, expected {expected} bytes" → retry; empty body rejected ("empty response body").
- **Transfer deadline** against slow-drip servers: `if time.time() - started > DOWNLOAD_TIMEOUT: raise IOError("transfer deadline exceeded (slow drip)")`.
- **Atomic promotion**: `os.replace(part, dest)`; `.part` cleaned up after final failure; error recorded as `E_DOWNLOAD_FAILED` with subject=url.
- **Response body caps** globally: `WALK_MAX_BYTES = 20 MB`, `DECODE_MAX_BYTES = 5 MB` — "a malicious/broken source must not exhaust memory".
- **Politeness**: `DECODE_SLEEP = 0.6` s between decoder calls, per-stage timeouts (`WALK_TIMEOUT 40s`, `DECODE_TIMEOUT 30s`, `DOWNLOAD_TIMEOUT 180s`).

HLS-only videos are honestly reported, never silently dropped: README §Media — "Videos that genuinely have no mp4 variant are reported with `downloadable: false` and a `reason` (`hls_only`)". `_best_mp4_variant` implements the variant-selection fallback ("m3u8-only videos fall back to the highest-bitrate mp4 in formats[]").

### 4.6 Envelope contract (`harvest`, `_write_manifest`)

Manifest written atomically ("the manifest is never half-written" via `.part` + `os.replace`; note: unlike other stages, `_write_manifest` re-raises on `OSError` after recording `E_MANIFEST_WRITE_FAILED`). Envelope = `{schema_version: "3.0", source, request, status, thread{...}, posts[], errors[], metadata{counts, duration_sec}}` with `status ∈ {ok, partial, empty}` ("ok (posts, no errors), partial (posts but something degraded — see errors), or empty (nothing harvested)"). A JSON Schema (draft-07) ships at `schema/thread-result.schema.json`. Exit codes: "0 = at least one post harvested, 1 = nothing harvested / error, 2 = usage error"; `--json` summary on stdout, logs on stderr.

### 4.7 MCP server (`mcp_server.py`) — agent-host integration without deps

> "stdlib only — no `mcp` package, no pip installs. The MCP stdio transport is newline-delimited JSON-RPC 2.0; that is simple enough to implement faithfully in ~200 lines.
> The core CLI stays the single source of truth. This server never reimplements the pipeline: every tool call shells out to `xthread-agent.py` as a subprocess (argument list, never a shell) and returns its manifest. Process isolation also means a hung network call is bounded by a hard timeout + process kill."

Tools: `extract_thread`, `lookup_status` (metadata-only), `read_manifest` ("Returns an existing thread_manifest.json verbatim (refuses any other filename)"), `get_schema`. Honest error policy: "exit 1, status 'empty' → isError: false (honest negative result)". Timeouts env-configurable (`XTHREAD_MCP_EXTRACT_TIMEOUT`, default 900 s).

## 5. Acquisition strategy summary

Three tiers, deliberately narrow: **one discovery source** (UnrollNow) → **one primary + one fallback decoder** (FixTweet, vxtwitter) → **first-party CDN delivery** (twimg, no auth). The living `docs/endpoint-matrix.md` documents every surface with its failure signature ("HTTP 200 + empty/`no results` payload" for guest GraphQL; "Cloudflare 403" for mirrors; "HTTP 429 after a few calls" for syndication timelines) and a maintenance protocol ("Re-verify a row… update the row and the 'last verified' line at the top… Keep the matrix impersonal"). The README's 2026 toolbox autopsy explains why gallery-dl, yt-dlp, Nitter, and direct scraping are dead for this use case.

## 6. Reusable concepts (for our media-acquisition layer)

1. **Discovery/decode/delivery separation** — pick sources per stage with independent fallback slots instead of one monolithic extractor.
2. **Untrusted-source hardening**: host allowlist on media URLs, byte caps on responses, digit-only filename components, id validation of decoded payloads, dual-shape 404 handling.
3. **Atomic file discipline end-to-end**: `.part` + `os.replace` for both media and manifest; skip-if-exists idempotency; Content-Length sanity check; empty-body rejection.
4. **Honest telemetry**: stable `E_*` error codes, shared error sink → envelope `errors[]`, `ok/partial/empty` status, `degraded_to_root_only` flag, honest nulls for missing fallback fields, `downloadable: false` + reason for un-downloadable media.
5. **Politeness as first-class config**: sleeps, candidate caps, ancestor caps, per-stage timeouts — bounded, predictable load.
6. **Candidate-vs-membership separation**: a discovery source may lie (recommendations mixed into thread pages); membership must be decided from verified metadata (`replying_to_status`), never page order. This is a *data-validation* principle, not just a Twitter quirk.
7. **Contract-first machine interface**: JSON envelope + JSON Schema + exit-code semantics + MCP wrapper + `agent.md` "operating manual"; the subprocess CLI stays the single source of truth.
8. **Living endpoint matrix** with failure signatures and a maintenance protocol — operational knowledge that survives endpoint rot.
9. **Zero-dependency portability** (stdlib-only, 3.9–3.13 CI) with offline-tested network code via `unittest.mock` patching of `urlopen`.

## 7. Weaknesses / risks (evidence-backed)

1. **Single points of failure upstream.** Discovery has **one** source (UnrollNow; failure degrades to root-only) and decode has effectively two (FixTweet primary, vxtwitter fallback). README admits: "If UnrollNow or FixTweet change or gate datacenter IPs, functionality degrades… The fallback decoder slot mitigates but does not eliminate this."
2. **Third-party dependency on free services** means ToS/availability risk out of the owner's control; the README's Limitations section is explicit that "'Publicly accessible' ≠ 'officially supported'."
3. **No byte-range resume** — "A slow-drip CDN transfer is cut off at the transfer deadline; the retry restarts the file rather than resuming by byte range" (wasteful for large videos).
4. **Linear chains only**; branching reply trees and cross-author threads are out of scope; retweet URLs resolve to the original post (documented).
5. **No concurrency safety**: "One run at a time per output directory. Concurrent runs can interleave."
6. **No packaged install surface** (no pyproject/requirements) — fine for a single-file agent, awkward for library reuse.
7. **Manifest write failure raises** (`raise` after recording `E_MANIFEST_WRITE_FAILED`) — unlike the rest of the pipeline's swallow-and-record style; a crash mid-harvest loses the in-memory envelope.
8. **Discovery relies on regex over scraped HTML** (`re.findall(r"status/(\d{15,25})", raw)`) — brittle to upstream layout changes (mitigated by root-guarantee + degrade-to-root behavior).
9. **No local cache/registry of harvested assets** beyond the output directory + manifest; repeated queries to the same thread refetch decode metadata (media files themselves are skip-if-exists).

## 8. License & reuse

MIT (LICENSE verified: "MIT License / Copyright (c) 2026"). Single-file, stdlib-only MIT code is trivially reusable; the defensive-fetcher and envelope patterns are the highest-value extraction targets.
