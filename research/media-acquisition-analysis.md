# Media Acquisition Layer — Synthesis from ytagent + xthread-agent

> Task ID 1 · Cross-repo synthesis. Evidence for every principle cited here lives in
> `research/ytagent-analysis.md` and `research/xagent-analysis.md` (both quote real source).
> Repos: `Bilal140202/ytagent` (YouTube, Python, MIT, ★2) and `Bilal140202/xthread-agent`
> (X/Twitter, Python stdlib-only, MIT, ★0 — the repo the plan called "xagent"; `xagent` itself 404s).

## 1. The shared skeleton both repos converge on

Independently, both systems arrived at the same pipeline shape:

```
input normalize/validate
        →  source resolution (discovery)        [transcript_probe / UnrollNow walk]
        →  adapter chain (decode / download)    [13 methods / FixTweet+vxtwitter+twimg]
        →  validation gate                      [6-layer Verifier / Content-Length+atomic]
        →  atomic promotion to final location   [os.replace]
        →  machine-readable envelope            [JSON stdout, attempts[], errors[], schema]
```

This validates the target architecture for our web project: **source resolver → adapter chain → validation → cache → registry**. The two repos cover the first three stages well and the last two only implicitly — that's exactly where our layer should add value.

## 2. Principles to adopt (with provenance)

### 2.1 Uniform adapter contract + registry (ytagent)
A method is "a callable: download(video_id, out_dir, opts) -> MethodResult. It never raises. It writes only inside out_dir" (`src/ytagent/methods/base.py`). One registry, 13 interchangeable entries. **Adopt:** every source adapter returns the same structured result `{ok, path, reason, bytes, duration_ms}`; failures carry human- and machine-readable reasons; adapters are sandboxed to their own temp dir.

### 2.2 Ordered fallback with adaptive re-ranking (ytagent)
Static tier order (`transcript_probe` → 5 yt-dlp variants → innertube_direct → cobalt → cobalt_community → piped → invidious → socks5_farm → github_actions_farm) is refined at runtime by the Truth Agent: demote after `DEMOTION_THRESHOLD = 3` consecutive failures, promote when `success_ratio > 0.5`; state persisted atomically to `truth.json` with append-only `observations.jsonl` (`src/ytagent/agents/truth.py`, `state.py`). **Adopt:** per-source success stats persisted beside the cache so later runs try proven adapters first — cheap, no LLM, deterministic.

### 2.3 Validation before promotion — never trust a 200 (both)
ytagent's Verifier: size ≥ 1 MB, magic-byte sniffing (with explicit HTML-error-page rejection `_HTML_PREFIXES`), ffprobe JSON, duration > 0, stream presence, MP4 moov-atom walk (`src/ytagent/agents/verifier.py`). xthread-agent: Content-Length match, empty-body rejection, transfer deadline vs slow-drip, `.part` + `os.replace` ("a file is either fully written or absent", `xthread-agent.py download()`). **Adopt:** a file that "downloaded" is not acquired until validated; unverifiable-but-plausible files are quarantined with a reason, not served.

### 2.4 Discovery ≠ delivery — treat decoders as untrusted (xthread-agent)
"X's authentication wall guards *discovery* APIs, while the CDN serves whatever URL a decoder already resolved" (README). Consequence in code: media URLs are restricted to `https://*.twimg.com` (`_media_url_allowed`), remote IDs sanitized before touching the filesystem (`_safe_id`: "only plain digits survive"), response bodies capped (20 MB walk / 5 MB decode: "a malicious/broken source must not exhaust memory"), decoded IDs re-validated ("decoder returned a bogus tweet id — rejected"). **Adopt:** any URL or ID that comes from a third-party payload must pass scheme/host allowlists and byte/size caps before it can cause a fetch or a write.

### 2.5 Candidate data vs verified membership (xthread-agent)
The walker's output is "treated strictly as *candidates*. Chain membership is decided by `replying_to_status` from the decoder — never by page order" (README; implemented in `reconstruct_thread`). **Adopt:** resolver outputs are hypotheses; a second, authoritative metadata step must confirm membership/order before anything is cached as canonical.

### 2.6 Honest, structured failure telemetry (both)
Stable error codes (`E_DECODE_FAILED`, `E_ROOT_UNAVAILABLE`, …), a shared error sink snapshotted into the envelope, tri-state status `ok/partial/empty`, `degraded_to_root_only` flags, `downloadable: false` + reason for un-downloadable media, per-attempt records with reasons and trace ids. The MCP wrapper even encodes "honest results over fake success": "exit 1, status 'empty' → isError: false (honest negative result)". **Adopt:** our acquisition API should never fake success or silently drop; every asset is present/absent/partial with machine-readable causes.

### 2.7 Preflight probes and two-phase verification of expensive resources (ytagent)
`transcript_probe` runs first ("Preflight reachability check"); each free SOCKS5 proxy must pass a two-phase test (watch-page playability **and** innertube `streamingData` present) before being used for a real download (`socks5_farm.py`). **Adopt:** cheap reachability/health probes before expensive transfers; probe criteria should check the actual capability, not just TCP reachability.

### 2.8 Politeness and bounded resource use (xthread-agent)
`DECODE_SLEEP = 0.6` s between calls, `MAX_CANDIDATES = 50`, `MAX_ANCESTORS = 25`, per-stage timeouts, transfer deadline. **Adopt:** global rate budgets per source, hard caps on items per run, deadlines per transfer — predictable worst-case behavior.

### 2.9 Living endpoint matrix (xthread-agent)
`docs/endpoint-matrix.md` records each surface, its status (✅/⚠️/❌), its **failure signature** ("HTTP 200 + empty/`no results` payload", "Cloudflare 403", "HTTP 429 after a few calls"), and a maintenance protocol with last-verified dates. ytagent's research blog does the same narratively (49 KB `docs/research-blog.md`). **Adopt:** ship an endpoint/source matrix as part of the acquisition layer's documentation and monitoring — failure *signatures* are what make alerts actionable.

### 2.10 Machine-first contracts (both)
"Logs on stderr, data on stdout. Always pipe-safe" (xthread); `--json` envelope with attempts and trace_id (ytagent); JSON Schema for the manifest; `agent-instructions` self-documentation; MCP stdio wrapper implemented with subprocess isolation and hard timeouts (`mcp_server.py`). **Adopt:** the acquisition layer must be drivable end-to-end by an agent with zero human help, with a versioned schema for results.

## 3. Cache & registry: filling the gap both repos leave open

Neither repo has a real cache/registry: ytagent keeps only learned method rankings (`truth.json`) and re-downloads per call; xthread-agent has skip-if-exists in one output directory ("skip-if-exists, never hits network" is even unit-tested) plus a manifest, but no content-addressed store and no cross-run metadata registry. For our layer:

- **Cache key**: canonical source URL / platform ID (+ content hash after validation) so a re-request short-circuits to the validated file — generalize xthread's skip-if-exists across runs and directories.
- **Registry**: the envelope/manifest pattern (xthread's `thread_manifest.json`, schema_versioned, atomic write) promoted to a persistent index: asset id → source adapters tried, adapter that succeeded, validation verdicts, checksum, license/provenance, timestamps. This is ytagent's `observations.jsonl` idea applied to *assets* instead of *methods*.
- **Freshness/staleness**: neither repo handles it (ytagent's truth.json has no TTL — flagged as unknown/weakness); our registry should timestamp and re-validate lazily.

## 4. Weaknesses to explicitly avoid

1. **Disabled TLS verification.** ytagent defaults `make_session(..., verify=False)` ("some cloud MITM proxies break cert chains") and its CI workflow uses `--no-check-certificates`. Never ship this; fix cert chains instead.
2. **Untrusted egress paths.** ytagent's `socks5_farm` routes media through random free proxies ("unreliable and die within minutes", 0.2–2% success). Interesting as a last-resort tier, unacceptable as a default; if used at all, content must be re-validated and never trusted for integrity/privacy.
3. **Hardcoded endpoint rot.** ytagent hardcodes 10 Cobalt instances, static innertube client versions/keys, and leaves `TEST_VIDEO_ID = "dQw4w9WgXcQ"  # placeholder` in code; xthread mitigates with the endpoint-matrix + fallback slots. Keep endpoint lists in config, with live refresh where a directory exists (cobalt.directory pattern) and last-verified dates.
4. **Silent data corruption.** Both repos get this mostly right (atomic writes, truncation checks); the residual gaps — ytagent can't kill timed-out yt-dlp threads ("its output file will be ignored"), xthread can't resume by byte range ("the retry restarts the file") — argue for resumable ranged downloads in our layer for large media.
5. **Rigid validation heuristics.** ytagent's 1 MB floor rejects legitimate small media; make thresholds media-type aware and configurable.
6. **Single points of failure.** xthread has one discovery source and admits "functionality degrades (root-only harvest, or `empty`)"; ytagent's strongest bypass tiers each depend on one company's goodwill (Cobalt relays, GitHub runners). Our layer should have ≥2 independent resolvers per source class and measure per-source health.
7. **Missing/fragmented test suites.** ytagent's repo has pytest config + fixtures but **no committed tests directory**; xthread's 110 offline tests with mocked `urlopen` is the model to copy — network code testable offline, CI never probes live endpoints ("live endpoints are deliberately never probed from CI").
8. **Half-finished logic left in mainline.** e.g. ytagent's unused `succ = ... # placeholder` in the promotion path. Keep the adaptive logic small and covered by tests.
9. **Concurrency blind spots.** xthread: "One run at a time per output directory. Concurrent runs can interleave." Our cache/registry must handle concurrent acquisition (locks or atomic key-scoped writes).

## 5. Recommended reference design (distilled)

```
Resolver registry (per platform):
  normalize_input → preflight probe → resolver adapters (ranked by learned stats)
  → candidate set  ──(never trusted as final)──►
Verifier/metadata step: confirm membership/completeness from authoritative metadata
Fetcher: host-allowlisted URLs, byte caps, deadline, ranged resume, .part→os.replace
Validator: type-aware (magic bytes, ffprobe/moov or image decode, size bounds, checksum)
Cache: content-addressed store, skip-if-exists, TTL/lazy revalidation
Registry: schema-versioned envelope per job + persistent asset index + observations.jsonl
Interface: JSON on stdout / logs on stderr / exit codes / JSON Schema / optional MCP wrapper
Ops: endpoint matrix with failure signatures + last-verified dates + alerting
```

Both repos prove this design works under real datacenter-IP adversarial conditions; ytagent's README reports "9 out of 10 downloaded successfully via the SOCKS5 proxy farm and Invidious `local=true` methods" on a blocked batch, and xthread-agent ships a dated end-to-end verification pass ("all ✅ rows confirmed from the same datacenter IP class", 2026-09-24). The synthesis above keeps what worked and fixes what didn't (TLS, resume, cache, concurrency, tests).
