# BUILD_LOG

Source of truth for the Design notes page. Every entry: date, change, reason, measured cost
(KB transferred, JS gzip KB, idle CPU, dropped frames). "n/a" = nothing shipped yet; never fill
numbers by estimate.

## Owner's request (verbatim)
The full original brief (Vietnamese) is kept unedited in [docs/REQUEST.md](docs/REQUEST.md)
(received 2026-12-15 14:43 UTC). Later owner feedback is quoted verbatim in the entries below.

## Decision table (feeds Design notes §3)
| Date | Feature / decision | Measured cost | Why kept | Alternatives dropped |
|---|---|---|---|---|
| — | — | — | — | — |

## Log

### 2026-12-15 · M0 · Step 0 tooling
- **REA**: verified npm `rea-agents@7.1.0` metadata points to github.com/morluto/rea and rea.tools
  (maintainer `morluto`). Ran `npx rea-agents@7.1.0 setup --client claude-code --yes`: added the REA
  MCP registration to the agent config (backup kept by setup) and the `reverse-engineer-anything`
  skill. MCP tools appear only after an agent restart, which this cloud session cannot do itself;
  the `rea` CLI works without restart and is the fallback for Step 2b. No REA call made on any origin yet.
- **Skills**: none of the owner's installed skills match. Public candidates listed in the M0 report;
  nothing installed. Primary references instead: MDN / Chrome docs (scroll-driven animations),
  WCAG 2.2, W3C WSG, CO2.js docs.
- **Repo**: git repo created; rules in `AGENTS.md` (`CLAUDE.md` points to it); this log.
- Cost: n/a (no site code yet).

### 2026-12-15 · M0 · Interview answer
- Hosting: owner chose **GitHub Pages** (decision card, 14:53 UTC). Green Web Foundation check pending before any hosting claim.
- Art: owner draws all illustrations themself (decision card, 14:53 UTC). ART BRIEF goes to the owner; clean placeholder shapes until real art arrives.
- Bot voice: warm, light humour (decision card, 14:53 UTC). Short lines; never upstages research content.
- Personal photo: one small compressed portrait on Reviewer only (decision card, 14:53 UTC). Owner to supply the photo.

### 2026-12-15 · M0 · Skills installed (owner: "cài các skill cần thiết")
- Vendored `addyosmani/web-quality-skills` @ afa8da9 (MIT) into `.claude/skills/` so it travels with the repo: accessibility, best-practices, core-web-vitals, performance, seo, web-quality-audit. Reviewed: Markdown + one read-only analyzer script.
- Not installed: individual-author scroll-driven-animation skills (could not verify); no sustainable-web/carbon skill found. Using MDN/Chrome docs and CO2.js directly.
- Repo moved to GitHub `HatoSei03/my_portfolio` (private), branch `m0-setup`.

### 2026-12-15 · M0 · Art received (owner: assets in art-src, read Art-brief.md)
- Read `Art-brief.md` (49 assets, 6 batches) and all 48 files in `art-src/`; mapping in `docs/ART_MAP.md`.
- Brief says the art is generated with Nano Banana 3 and post-processed, which contradicts the original brief Step 4.4 ("no AI-generated art") and the earlier "I draw it myself" answer. Raised with the owner; no art is committed or used until decided. Cost: n/a (not shipped).
- Pre-processing found: B02 and H04a have a checkerboard baked into the pixels; D06 is not a seamless tile.

### 2026-12-15 · M0 · Art decision
- Owner chose "use it, disclose AI in Design notes" (decision card, 15:22 UTC). AGENTS.md art rule updated: AI-generated art allowed with mandatory disclosure (model, owner-written prompts, selection, post-processing). Original rule remains in docs/REQUEST.md.

### 2026-12-15 · v0 · First full build (owner: "build gấp, làm v0 trước, fill ảnh sau, nội dung lấy từ CV")
**Stack decision: Astro (static) over 11ty.** Reason: built-in scoped CSS, per-page inline scripts, image/asset hashing and a trivial GitHub Pages workflow; ships 0 KB of framework JS. Cost: Node build step.
**Content**: all facts come from the owner's AISS CV and live in `src/data/profile.yaml`. Anything the CV does not contain is a visible "Draft" note (research statement, values, trade-offs/lessons per case study, co-design account, seed-bank memories). No weather markers, no memory scenes and no invented quotes were added. Lens tags per project are my reading of the CV; owner to confirm. Goal sentence and tagline are the recommended options pending the owner's card answers.
**Pages**: gate `/`, `/reviewer/`, `/explorer/`, `/low-carbon/`, `/design-notes/`. All have `noindex` while in draft.

Measured (scripts/measure.mjs, headless Chromium no GPU, 390x844@2x, fresh cache, text gzip-estimated; 2026-12-15 15:55 UTC):
| Page | Requests | First load KB | After full scroll KB | JS KB gzip | gCO2e first view (CO2.js SWD v4, bytes only) |
|---|---|---|---|---|---|
| Gate | 8 | 94.9 | 94.9 | 0.61 | 0.0144 |
| Reviewer | 6 | 107.3 | 107.3 | 0.43 | 0.0163 |
| Explorer | 23 | 303.8 | 553.5 | 1.51 | 0.0461 |
| Low-carbon | 3 | 10.8 | 10.8 | 0.43 | 0.0016 |
| Design notes | 5 | 60.3 | 60.3 | 0.43 | 0.0092 |
Idle main-thread busy time (10 s, no input): Reviewer 0.01%, Low-carbon 0.01%, Explorer 0.06% (motion on) / 0.02% (paused). Explorer end-to-end scroll: p95 frame 16.7 ms, 0 frames over 33 ms, at 1x and at 4x CPU slowdown (headless; limited evidence).
Lighthouse mobile preset: Reviewer/Gate/Explorer/Design notes Performance 96, Low-carbon 100, Accessibility 100 and Best practices 100 everywhere (an earlier run scored Performance 100; the figure varies by run).
Contrast: 12 text/background pairs computed, 0 below 4.5:1.

Decisions and their measured cost (full table is generated on the Design notes page):
- **AVIF for all illustration**: 79 art files, 1.46 MB total after optimisation, from 53.2 MB of delivered source PNG/GIF. Cost: needs AVIF-capable browsers (Safari 16.4+).
- **Mobile srcset variants (800 px) for wide scenes**: Explorer first load 502.7 KB -> 303.8 KB. Cost: 8 extra files.
- **Self-hosted Patrick Hand subset (Latin + Vietnamese)**: 27.5 KB WOFF2 vs 149.1 KB TTF. Low-carbon uses system fonts (no font request).
- **Paper grain generated by code**: 21.1 KB PNG, one static overlay, no blend modes.
- **Frame animation via sprite strips + steps()**: bot idle+walk sprites about 76 KB; idle CPU unchanged within noise (0.06% vs 0.02%).
- **Scroll-driven animations in CSS** (parallax, reveal) with IntersectionObserver fallback for the reveal; no scroll library.
- **Rain**: runs 5 s after a click, then stops. Dropped: ambient looping weather.
- **Controls**: Pause motion and Hide bot moved to a fixed corner cluster (the three-row sticky bar cost about 160 px of a 844 px phone screen).
- **Not built (by rule)**: Three.js/WebGL/physics, autoplay video, YouTube/Vimeo embeds, third-party fonts, trackers.

Art received and used (AI-generated per owner decision, disclosed on Design notes): B01, B02 (checkerboard removed), C02, C03, C05, C06, D01-D05, D07, D09, D10, E01, E04, F01-F05, G02-G06, H01-H03, I01-I03, M01, M02, C08 (processed, not yet placed), plus a code-made rain tile and grain. Not used in v0: H04 memory scenes (need real events), C04, C07 (CSS bubble instead), E02, E03, D08, M03, C01.

Not done / open: owner photos and videos; Safari/Firefox testing; keyboard and screen-reader walkthrough by a person; W3C WSG checklist; Green Web Foundation check; real Pages deployment (needs Pages enabled by the owner and the branch merged to main); Step 2 reference research (adamperlis, horanny) and REA use; content gaps listed above.

### 2026-12-15 · Hosting change
- Owner: GitHub Pages needs a paid plan for a private repo, so deploy on Vercel instead (static, hosted by Vercel, no owner machine needed). `astro.config.mjs` now uses base `/` when `VERCEL` is set and `/my_portfolio` otherwise; verified both builds. The Pages workflow stays for later use. Green-hosting status of Vercel not verified: no claim made on Design notes.

### 2026-12-15 · v0.1 · Interface and motion pass (owner: "UI/UX chưa thú vị, animation bị đứng, hãy enhance; chưa cần bận tâm nội dung")
**Why animations looked stuck (found by reading the code, not guessed):**
1. Flowers: the resting transform was already the last frame and the `strip-once` keyframes only had a `to` frame, so the animation went from the last frame to the last frame. Nothing moved. Fixed with an explicit `strip-play` (from frame 0 to last).
2. Content reveals were tied to the scroll position (`animation-timeline: view()`), so a half-shown block froze whenever scrolling paused. Now each block reveals once by time (IntersectionObserver adds a class, CSS transition 0.7 to 0.9 s, transform and opacity only).
3. Sprites inside a plain `<span>` had no width (inline element), which only showed once the bot sprite moved into a wrapper; `.sprite` is now `display:block`.
4. If the OS asks for reduced motion, the site starts with motion off (by design). A notice with a "Turn motion on" button now says so, in case that is why the owner saw still frames.

**Added (all finite, transform/opacity only, off when Pause motion or reduced motion):** hero entrance (title, hand-drawn underline, sun rising), twinkling sparkles, a breeze that sways two leaf layers and lets three leaves drift (auto once at about 3.4 s, replays on the Breeze button), flowers that open on arrival with a spring pop and sparkle burst, side roots that grow from the spine to each card, depth rail with a worm that follows scroll and dots per section, mushroom network that condenses toward "Thao" when a lens is picked (with a live status line), seeds standing on the shelves of the vault image with glow on hover, bot with six faces that follow the section, hops when it speaks and walks only while scrolling, leaf-shaped skill chips, hand-drawn card corners, cross-document view transition (off when motion is off), print safety.
**Also fixed:** Low-carbon now ships 0 scripts (v0 still carried a small inline script although the page says "no scripts"); mobile top bar fits one row (was two); graph labels readable on phones; Design notes said GitHub Pages, now says Vercel.
**Right-sized art:** bot-faces 61 -> 29 KB, bot-walk 36 -> 24 KB, sun 20 -> 14 KB, vine 36 -> 15 KB, seed-open 42 -> 33 KB (sizes were set for larger display sizes than used). New: leaf-1..3, sparkles (about 9 KB together).

Measured (scripts/measure.mjs, same method as v0 except the scroll step is slower so more lazy images load; 2026-12-15 17:00 UTC):
| Page | Requests | First load KB | After full scroll KB | JS KB gzip | gCO2e first view |
|---|---|---|---|---|---|
| Gate | 8 | 96.0 | 96.0 | 1.05 | 0.0146 |
| Reviewer | 6 | 108.3 | 108.3 | 0.87 | 0.0164 |
| Explorer | 29 | 302.7 | 560.2 | 2.54 | 0.0459 |
| Low-carbon | 3 | 10.9 | 10.9 | 0 | 0.0017 |
| Design notes | 5 | 61.8 | 61.8 | 0.87 | 0.0094 |
v0 Explorer was 303.8 first load (same, with more motion and a bigger bot sprite replaced by right-sized art). v0 "after full scroll" 553.5 was measured with a faster scroll and is not strictly comparable.
Idle main-thread busy time, 10 s starting 12 s after load: Reviewer 0%, Low-carbon 0%, Explorer 0% (motion on) and 0% (paused). First 8 s of Explorer with motion on: 1.68% on average (the entrance choreography). Time-based animations still running at 12 s: 0; scroll-linked animations: 3 (canopy depth drift). Animated properties seen: opacity and transform only (plus the individual `translate` property on hover). Most elements moving at once: 10 (7 illustration elements in view). **Deviation from the brief (about 3 at once):** exceeded during the first seconds; text lines and layers count as elements. Reduced from 25 by grouping sky and hero text into single animated blocks and spacing sparkles and leaves.
Explorer end-to-end scroll: p95 frame 16.7 ms, 0 frames over 33 ms at 1x and 4x CPU slowdown (headless, no GPU, limited evidence).
Lighthouse mobile preset (13.8.0): Performance 100, Accessibility 100, Best practices 100 on all five pages (Explorer LCP 1.4 s, TBT 30 ms, CLS 0).

Not done / doubtful: no real-device test (phone, Safari, Firefox); the motion has not been judged by a human on a real screen yet, only by headless screenshots and timing; AVIF art still needs a recent browser; the bot bubble can cover a few lines of text for 6 s after each section change (it can be hidden); Step 2 reference research and W3C WSG checklist still not done; content gaps (Draft notes) unchanged; site still `noindex`.
