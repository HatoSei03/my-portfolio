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


### 2026-12-16 · v0.2 · Weather-driven sun and sound, living skyline, softer joins (owner: sun hidden behind leaves, music per mode, name hard to read, skyline static, unused assets, joins look abrupt, UX flow not interesting)
**Repo:** moved to `HatoSei03/my-portfolio` so every commit is authored by the owner (no co-author trailers). History of the old repo is not carried over.
**Sun and clouds.** The sun sat behind the foliage. The three canopy layers now part around it when the pointer moves over the hero (touch: tap; first visit gets one automatic nudge), by a CSS transform only. Rain draws two storm clouds in front of the leaves; dry spell yellows the leaves and leaves the sun partly covered. The name and tagline have a cream outline (`paint-order: stroke fill`) so they no longer sink into the leaves.
**Sound.** `src/scripts/soundscape.ts`: Web Audio synthesis, no audio files, off until the Sound button is pressed, moods follow the weather (sun: bright chords and plucks; rain: lower chords, rain noise, drops; dry: open fifths, wind, rare chime). One 250 ms scheduling timer while on; suspended when the tab is hidden. Measured master level (headless, `?soundtest`): peak -21.7 / -17.3 / -21.5 dBFS, RMS -35 / -30.9 / -32.9 dBFS (sun / rain / dry). **Not judged by ear:** tone and taste need the owner's listening.
**Skyline.** Tints by weather use the skyline itself as a mask (opacity only). The pinwheel is cut out of the delivered D10 by `scripts/optimize-art.py` (guarded by the file hash) into a 4-frame strip that turns in 22.5 degree steps; position comes from the manifest. Slots for drawn variants (`skyline-rain`, `skyline-dry`) and overlays (birds, ripples, dust, butterflies) exist and stay hidden until their art arrives: prompts in `docs/ART_REQUEST_V2.md` (J01-J06, K01-K05). The overlay path was exercised once with temporary strips, which were then removed.
**Unused art now placed:** avatar-1 (hero hint), avatar-2 (walks in on the ground), avatar-3 (seed vault heading), letter and cv-leaf (contact gifts), weather-1/2 icons on the buttons, cloud-3, bot-sleep (shown while motion is paused).
**Joins.** The trunk sinks 15.5vw into the grass (ground has no background; the trunk section keeps room so cards no longer sit on the grass), the soil gradient meets the roots, the vault fades in from the roots and out into the end section, vault edges are masked. Several of my first rules lost to Astro's scoped CSS (same specificity, loaded earlier); found by reading computed styles, fixed with higher specificity.
**Measured (scripts/measure.mjs, 2026-12-16, headless Chromium, mobile 390 @2x; last of three runs):**
| Page | Requests | First load KB | After full scroll KB | JS KB gzip | gCO2e first view |
|---|---|---|---|---|---|
| Gate | 8 | 96 | 96 | 1.05 | 0.0146 |
| Reviewer | 6 | 108.3 | 108.3 | 0.87 | 0.0164 |
| Explorer | 34 | 349.5 | 619.1 | 4.85 | 0.053 |
| Low-carbon | 3 | 10.9 | 10.9 | 0 | 0.0017 |
| Design notes | 5 | 62.5 | 62.5 | 0.87 | 0.0095 |
Explorer first load went from 302.7 to 349.5 KB and JS from 2.54 to 4.85 KB gzip (the new art in view, sound and the leaf-parting handler; I did not split the increase by file). Still inside the budgets (500 KB first load, 3 MB total, 50 KB JS). One real waste found and fixed on the way: the skyline mask for the weather tint made the browser download `skyline-s` twice (22 KB); the tint layers now stay `display: none` until their weather is chosen (run 1 of 3 had 371.9 KB first load before that fix).
Idle main-thread busy time 10 s starting 14 s after load: Reviewer 0.01%, Low-carbon 0%, Explorer 0% (motion on) and 0% (paused). **First 8 s of Explorer: 3.03% (3.0 to 3.7% over three runs; v0.1 measured 1.68%).** The rise is probably the larger layers scaling when the leaves part, but I have not isolated it. Most elements moving at once on arrival: 9 to 12 over three runs (this run 12); with the skyline in view: 4 to 7 (this run 4). The brief says about 3, so this is still exceeded, and the count varies from run to run with load timing. Time-based animations still running after settling: 0; animated properties: opacity, transform.
Lighthouse mobile preset (13.8.0): Performance, Accessibility, Best practices all 100 on the five pages (Explorer LCP 1.4 s, TBT 0 ms, CLS 0). One earlier run gave Explorer Performance 99 with LCP 2.0 s; three repeats gave 100 and 1.4 s, so I treat it as run-to-run noise.
**Not done / doubtful:** not tested on a real phone, Safari or Firefox; sound untested in Safari (needs `webkitAudioContext` fallback, present but unverified); skyline weather variants and overlays wait for art; K-series joins not wired (need art); screen-reader and keyboard walkthrough by a person; Step 2 research and WSG checklist; content gaps (Draft notes) unchanged.


### 2026-12-16 · v0.3 · Delivered art wired in, weather for the whole tree (owner: new assets in art-src; chose "weather affects the whole tree"; skip re-measuring until the design is final)
**Art.** Checked J01-J06, K01, K04, K05: all have real alpha, 2172 x 724 (K04 1448 x 1086). K02, K03 skipped by the owner (mushroom network under review). `skyline-rain.png` was an earlier attempt and is not used. Pipeline: base, rain and dry skylines share one crop (union of what each draws) so they stack exactly; J03-J06 are cut into 4 equal cells and cropped to a common box; K01, K04, K05 become `trunk-flare`, `light-shafts`, `canopy-skirt`. Sizes (AVIF): skyline rain/dry 79/97 KB at 1800 px, fx strips 8-19 KB each, flare 38 KB, shafts 48 KB, skirt 51 KB (16 KB small).
**Page.** Drawn skylines replace the base while their weather is on; birds and butterflies (sun), ripples (rain) and a tumbleweed (dry) play once (at most 5 s) per weather change; leaf skirt hangs at the top of the trunk section and light shafts fall through it (stronger in a dry spell, gone in rain); the trunk flare joins trunk and grass on wide screens (cards now end above it).
**Weather for the whole tree.** New Weather button in the fixed controls (cycles Sunny, Rain, Dry spell from anywhere). Trunk, ground and roots get flat tints by opacity, rain makes the main root glow (the drawn root as a mask in pale gold), a dry spell lengthens the side roots; the bot has its own lines for trunk, ground, roots, vault and end in rain and dry; sound already followed the weather. The mushroom network is untouched.
**Not measured.** The owner asked to skip re-measuring until the UI/UX is final, so the numbers in Design notes and above are from before this round and the new art is not in them. Checked by eye only: desktop 1280 x 800 and mobile 390 x 844 screenshots, no console errors.

### 2026-12-16 · v0.3.1 · Layer order and joins, from the owner's review of the local build
**Order.** Storm clouds and the rain tile now sit right after the sky and before the three leaf layers, so they pass behind the canopy; the clouds moved into the open sky gap (left 12% and 54%, top 14% and 18%) so they still show. **Skyline.** Puddle ripples moved up (y 85 and 86 percent) so the skyline's `overflow: clip` no longer cuts them; the caption box has `padding-bottom: 3rem` on the figure (a margin collapsed out of the canopy and left a bare band). **Trunk.** `.trunkcol` is now absolutely placed with z-index 0 under the leaf skirt (z 1), so its flat top is inside the leaves; heading and cards are z 2. The heading `The trunk` got the cream halo of the hero title. **Seam found on the way.** E01 widens towards its bottom (462 to 533 of 540 px), so `repeat-y` left a step of about 17 css px per side at every tile joint; the old wide flare had been covering it. `trunk` and `trunk-s` are now the strip plus its vertical mirror (`mirror_tile` in `scripts/optimize-art.py`), so the repeat has no joint. Cost: trunk 47.4 to 75.4 KB, trunk-s 10.6 to 20.5 KB (AVIF). **Flare and walker.** K01 flare 51rem to 45rem (its trunk is then 14.8rem, the same as the visible trunk), and the trunk column fades out over its last 3.5rem to cross-fade into it. Walker `bottom` 25% to 45% so her feet are on the grass band. Checked by screenshot at 1280 x 800 and 390 x 844, no console errors. Not re-measured (owner's instruction), so the size increase above is not in the Design notes numbers.

### 2026-12-16 · v0.4 · First full case study (Hai-Lin) and the case-study drawer (owner: "put the TEEP project in the web from the draft, and make the project open somewhere bigger and more impressive; the other projects will follow")
**Content.** The copy comes from the owner's `TEEP_project_draft.md` v5 (Part 2, already approved by the owner); the site adds nothing to it. `profile.yaml` now has the Hai-Lin summary, root card, highlight, research questions and the participation line in the same terms. Two claims stay worded as in the draft: pilot "partly run", and the interviews "informed the design but did not co-design it". The status strip (done, partly, next) is the honest summary at the top.
**Structure.** One Markdown file per project in `src/projects/` (small renderer in `src/lib/project.ts`, HTML is escaped, only a fixed syntax is allowed). The same file renders three ways: the Explorer drawer, the plain page `/projects/hailin/` (works without script, linked from Reviewer) and text-only notes inside a `<details>` in Low-carbon. Miva and SOICT keep the old short case-study block until their full text exists.
**Drawer.** A real link on the root card; with script, the page is fetched only when pressed and its `<article>` is shown in a modal `<dialog>` (focus trap, Esc, inert page behind, Back button closes it, `#project-hailin` opens it on load, backdrop click closes). Desktop: a 58 rem sheet from the right; under 52 rem: a bottom sheet. Only `transform` and `opacity` move, once; with Pause motion on it opens and closes instantly. Section chips mark where you are (IntersectionObserver) and move focus to the heading you jump to. Found and fixed on the way: the focus that `showModal()` gives the first control scrolled the off-screen sheet inside the dialog (fixed with `overflow: clip`).
**Photos and video.** `scripts/optimize-photos.py`: 6 photos to AVIF/WebP, EXIF dropped, about 260 KB in total, lazy-loaded; the ten-second model clip is re-encoded once (1198 to 487 KB) and starts only on Play, muted. The moodboard page of the lab deck is **not** reproduced: it contains photographs that are not the owner's; the design process is shown as text steps instead.
**Cost.** Project page HTML 9.4 KB gzip, fetched on demand; `project-nav` 0.6 KB gzip; the drawer code adds to the Explorer script. Not re-measured (owner's instruction), so none of this is in the Design notes totals; the new decision row says so.
**Not done.** Real-device and Safari/Firefox checks of the `<dialog>` animation; screen-reader pass; the other four projects (3DGS, JUJU, Miva, SIC) wait for the owner's drafts.

### 2026-12-16 · v0.4.1 · Hai-Lin case study, owner's review round
**Moodboard.** The owner supplied `moodboard.png` (transparent PNG, face covered) to replace the text steps of the design process, so the five text steps are gone and the tools are named in the sentence (as in the draft). It is shown as one wide print (AVIF with alpha, 138 KB). This reverses my earlier choice to leave the moodboard out; the choice was the owner's. The reference photos in it are not the owner's, so Credits carries a visible Draft note asking for their sources. **Personality.** Added: Hai-Lin's personality is modelled on the people of Taijiang, humorous and amiable (owner's words). **Video.** Caption is now "A motion of Hai-Lin in the scenario", with the length and the play-only note under it; the poster frame is taken at 3 s. **Photos.** `mentor.jpg` replaces the old supervisor photo; captions now name the event and Distinguished Prof. Cheng-Ta Yang in full; `working.jpg` (AccuRIG rigging) is added next to the render and the video. It was the only unused photo. **Widows.** The last two words of every paragraph, list item, caption and heading are joined with a no-break space at build time (`bind()` in `src/lib/project.ts`), names such as Hai-Lin never split at the hyphen, and `text-wrap: pretty` (all text) and `balance` (headings, captions, quote) cover the rest. A scan of the drawer at 1280 and 390 px finds no single-word last line apart from unbreakable DOI links on a phone. Photos in the page went from 260 to 440 KB in total (lazy-loaded). Not re-measured.

### 2026-12-16 · v0.4.2 · Hai-Lin case study: state machine, My role, supervisor photo, certificate
**State machine.** The owner's `state_machine.png` replaces the numbered list of seven states. The image has a transparent frame, so `optimize-photos.py` crops it to the opaque area, flattens it onto the diagram's own lavender and saves a lossless WebP (1920 x 794, 34 KB), because thin text turns soft in lossy AVIF. The text above it now walks through the transitions (idle, greeting with HD < 3 m and timeout, introduction, normal and distressed state, decision, feedback, farewell), so Low-carbon, which strips figures, and screen-reader users still get the content. Because the diagram has small labels, the figure (`zoom: true`) pans sideways on screens under 52 rem and links to the full-size image in a new tab. **Typo in the owner's image:** the second state reads "Cablization"/"Cabliration"; it should be "Calibration". I did not edit the image.
**My role.** Rewritten from the owner's points: from the proposal to the Unity prototype, set-up of the experiment and interviews; weekly lab presentations with feedback from the supervisor and lab members; learning from the other members' psychology experiments (deepfakes, cold pressor test) to grow in experimental design. I assumed the professor who gave feedback is Prof. Yang. The factual bullet list is unchanged.
**Supervisor photo.** The portrait is no longer enlarged; it sits as a polaroid with its caption beside it (`layout: side`), so it is about as tall as the two landscape photos above it. On a phone the caption goes below.
**Certificate.** `Certificate_VCMXTEEP_Ngoc_Thao_Le_signed.png` is added at the end of "Also during TEEP" (AVIF, 52 KB, EXIF dropped). Its alt text only restates what the certificate says. It names the lab "Visual Cognition Modeling Lab", while the rest of the site uses "Visual Cognition and Modeling Lab"; to be settled by the owner. The `Cheng-Ta` name is also kept unbroken. Not re-measured (owner's instruction).

### 2026-12-16 · v0.4.3 · Walker and flare on the grass, My role wording, sound that follows the visit
**Grass.** The walker (`bottom` 45% to 52%) and the trunk flare (`bottom` 22% to 42%) now stand in the green band of the ground art instead of on the soil line below it. The trunk column ends 4.19vw higher too (it is calibrated to where the flare turns opaque), and the walker has `z-index: 2` so that at 832 to 900 px, where the flare reaches her, she stays in front of it. Checked at 840, 1280 and 1600 px and at 390 px: no seam, no console errors.
**My role.** Feedback is now "I improved the design step by step through it" (not "changed the design based on what I heard"), and the lab members' experiments are named "deepfake detection and the cold pressor test". **To check with the owner:** "deepfake detection" is my guess at the academic term; the owner only wrote "deepfake".
**Sound.** I could not make the drawer itself cut the sound (tested: the output stays on while it is open and after it closes). What did cut it: every full page (the case-study page, Reviewer, the gate) is a new document and its audio died with the old one, and the control was only on the Explorer, hidden behind the drawer. Now: (1) one control, `SoundControl.astro`, on every page except Low-carbon (silent on purpose) and in the drawer bar; (2) `src/scripts/sound-control.ts` keeps on/off, volume, weather mood and chord number in `sessionStorage`, so the music carries on in the same tab (a 0.2 s dip before a page opens, a fade-in on the next, the chord progression continues; gone when the tab closes, so a new visit starts silent); (3) volume slider (squared taper) and the M key; (4) browsers that do not let audio start on a new page without a tap show "Tap to resume sound" and start with the first tap or key; (5) the synthesiser is its own chunk, fetched only when sound is on (control script about 2 KB gzip on every page); (6) the weather you chose is restored when you return to the Explorer, so the picture and the music agree. Tested in Chromium: on, volume, rain mood, drawer, case-study page, Reviewer, Low-carbon (silent), Explorer again (rain restored), gate, M to switch off; the tap-to-resume path; the back-forward cache path is written but only tested by reading. **Not tested:** Safari, Firefox, a real phone, how it sounds. Not re-measured (owner's instruction). The probe used in tests now reads the final output (after the volume), so the old dBFS numbers in Design notes are from before the volume stage.
**Seen on the way (not caused by this change).** Chromium headless sometimes logs "Transition was aborted because of invalid state" on a page change (cross-document view transition); it also happened on the build before this change, 1 run in 4. Not investigated.

### 2026-12-17 · v0.4.4 · Miva case study; certificate removed; grass and flare nudges
**Certificate.** Removed from the Hai-Lin page and from `public/` at the owner's request (it carries the supervisor's signature). The image was live for about 12 hours and is still in the git history of the public repository (commit `3f0e215`); removing it from history would need a force-push, which I have not done. The owner's original file was never committed.
**Grass.** Walker `left` 14% to 16.8% (beside the big leaf), flare `bottom` 42% to 46% with the trunk column raised by the same amount (5.03vw in all against the first version).
**Miva.** New `src/projects/miva.md` from Part 2 of the owner's draft (v5); the text is the draft's, only split into sections with figures. `profile.yaml` was corrected as the draft asked: no "user research" (desk research and speculative design), the participatory line now says no community took part, the participatory lens is removed from the Miva highlight and node (the draft says the project was not participatory). Pictures: all nine files of `projects/Miva/visualization` (poster, 3 pitch photos, 2 team photos, 2 Sydney photos, outro video) plus, from the owner's own slide deck, the character, the half creature / half machine picture, the globe of linked Mivas and the four storyboard frames (the draft lists slides 2 and 7 as approved). Not used: the OzCHI logo, a langur cut-out and a forest point-cloud figure in the deck, which are not the owner's. `scripts/optimize-photos.py` now handles several projects (merged manifest, slide-deck sources, a lossless path for text-heavy pictures, a paint-over list). **The poster's contact line (the owner's university email) is painted over in the web copy.** The full-size poster (193 KB) opens in a new tab only when asked for. Video: 13 s, 960 x 540, 1.25 MB, sound on but only on Play, poster frame at 9 s. New figure options: `open` (full-size link), `sound`, `size: xl`, `transparent`; new status state `none` ("Not built", shown for the working system). A photo of students from other teams is included because the owner asked for the whole folder; I asked the owner to confirm they are fine with it. A visible Draft note asks for the sources of the storyboard backgrounds.
**Sound and video.** While a video with sound plays, the music steps aside (0.4 s) and returns (1 s) when it pauses, ends or its drawer is closed; checked in Chromium with the Miva video. Not re-measured (owner's instruction). Total image weight of the Miva page about 1.0 MB lazy-loaded, plus the video on demand.

### 2026-12-17 · v0.4.5 · Miva: drawing explained correctly, one pitch strip, wording for the AISS panel
**Drawing.** The picture of Miva in two halves is the owner's own drawing: the left half is Miva as people meet it (its interface), the right half is a see-through view of the inside with the sensors. The old "half creature, half machine" caption and sentence are replaced; the alt text describes both halves. **Poster.** The owner asked to keep the university email on the poster, so the paint-over entry is gone and `miva-poster` and `miva-poster-full` are rebuilt from the original (only those two files changed). The `paint` option stays in the script, unused. **Pitch photos.** The three pitch photos are now one print with one caption (new `strip:` figure in `src/lib/project.ts`: a row on screens from 44 rem, stacked on narrower ones; each photo keeps its own alt text).
**Wording review (Miva only).** Removed the sentence about which university won the prize (not about the owner's work, and it reads like sour grapes); the page says "Finalist, one of four" and nothing else. The blunt "we did not build a system and we did not do user research" is now a scope statement: the aim was an artefact that opens a discussion, the method was desk research and design work inside the team, the concept was not built or tested with users or communities, so no claim is made about its effect; the status line reads "Prototype and testing: Miva stays a concept". New section "Working as a team": the desk research and ideation were shared, the owner designed the character and the teammates gave feedback. It is named collaborative design inside the team and explicitly **not** participatory design (co-design), because no users or local people took part; the site uses "co-design" only in that strict sense (as the Taijiang line already did). The `pd` (participatory) lens is removed from the Miva teammates node. Other edits: "imagined" added where the design intent is described (talks with trees and animals, four functions); Mr Hai Chìa is now "according to a 2023 news report", "His story showed us" (the source is an article); "When only one side can speak, the ecosystem usually loses" is softened; "her" is gone (the page uses no pronoun for Miva); British "artefact" throughout. Not changed: the owner's draft file still has the old sentences. Not re-measured (owner's instruction).

### 2026-12-17 · v0.4.6 · LOGiT case study with the SDG icons
**LOGiT.** New `src/projects/logit.md` from Part 2 of the owner's draft (v3), plus facts from the team's pitch deck (the two SDGs, the three news references), the demo video and the GDSC-HCMUS post (Top 4). Sections: problem, Sustainable Development Goals, my role, what we built, what we planned next, the Demo Day, what I learned, credits and sources. Wording follows the Miva review: the personas are called assumed and "not built from interviews", the unbuilt features say "never built", no "Led" (the leader was Võ Minh Khôi), no AI tag, no claim about reduced overcrowding. I added one bullet the draft's answer to Q7 supports: product management (task division; the leader stepped in when needed). The roots card for LOGiT now links to the case study.
**Pictures.** Logo (white background made transparent), the club group photo (credited to GDSC-HCMUS), a wide login frame, six frames of the two phones side by side taken from the 4K demo video, and a 24-second silent excerpt (162 KB, plays only on request). About 330 KB in all, lazy-loaded. Not re-measured (owner's instruction).
**SDG icons.** Goals 3 and 11 in a new `:::sdg` block (whole icon, no crop, recolour, tilt or shadow, as the UN guidelines ask; the page says it was not approved by the UN). **I could not download the official files:** after the owner allowed www.un.org and sdgs.un.org, the UN site still answered 403 from this cloud environment (CloudFront), and I stopped there instead of working around it. The icons now come from the owner's pitch deck (112 px, shown at 100 px). To swap in the official ones, put `E-WEB-Goal-03.png` and `E-WEB-Goal-11.png` into `projects/LOGiT/sdg/` and run `python3 -I scripts/optimize-photos.py logit`; the script prefers them.
**Components.** `strip:` figures now swipe sideways on screens under 44 rem (they stacked before), which also applies to the Miva pitch strip; the reel is a focusable region. Status steps accept `word:` to override the state word ("Not done").
**Profile.** The two corrections from the CV review that the owner confirmed (item 2, LOGiT: Top 4, product manager; item 3: "user research" out of the methods, "field observation" in) were only in a copy under `edits/` in the project files, not in git; applied here.
**Watch.** `projects/LOGiT/refs/finaloffinal.mp4` is 200 MB; GitHub refuses files over 100 MB, so do not commit it (the script reads it from disk and its outputs are committed). The demo app shows photos of real people as sample avatars (the video is the owner's); the group photo shows about fourteen people (the owner's draft asks for it; consent not confirmed).

### 2026-12-17 · v0.4.7 · LOGiT: "What we built" with video instead of stills
The owner found the stills taken from the demo video too soft (the 4K file is an upscaled recording, so the app text is soft at any size). The two strips of six stills and the single excerpt are gone. Each group of the section now has its text first and a silent clip right under it: patients (health articles, symptom on a body figure, reminders; 20 s), doctors (diagnosis and record, alert; 10 s) and both sides (QR connection, appointment request, messages, booking; 24 s). The clips show both phones at a larger size than the strips did (about 33 rem wide on a desktop), 800 px wide, 15 fps, 120 to 250 KB each, and start only when the reader presses play. The login frame with the "Patient" and "Doctor" labels stays as a still. `optimize-photos.py` now cuts a clip from several stretches of the source video (`clips`, `segments`). I did not claim which phone is the patient's beyond the login frame, because the demo swaps the accounts between phones in places. Not re-measured (owner's instruction).

### 2026-12-18 · v0.4.8 · JUJU case study
**JUJU.** New `src/projects/juju.md` from Part 2 of the owner's draft (v4), plus facts from the organisers' slide in the owner's photo (over 610 participants, over 43 countries; 15 final teams from 13 countries). Sections: where it came from, the problem (with the McKinsey and Accenture surveys), my role, what we built (five silent phone clips, each with its text), what we tested and what we did not, at the final in Jeju (pitch photo and three photos), what I learned, credits and sources. The draft's blunt "What we did not do" is now a scope statement: no study with other travellers, our own use in Jeju is not neutral, hand-checked itineraries are a sanity check and not an evaluation, personas are assumptions. "Sustainable" is kept only as local economy and culture; the overtourism question is in the lessons. The profile root for JUJU is corrected as the draft asked: team leader, prompts and retrieval for the planner and chatbot, interface; no claim that the owner built the photo translation (Khôi) or the chat assistant (Kiệt).
**Clips.** Cropped from `Demo_JUJU.mp4` (2560x1440, 364 MB, not in git: GitHub refuses files over 100 MB) to the inside of the white app panel only (x 960-1600, y 84-1314), so none of the third-party aerial footage around it ("Mesmerizing Time") is used. Plan 21 s (322 KB), explore 14 s (289 KB), quiz 9 s (75 KB), chat 14 s (50 KB), translate 14 s (56 KB); 420 px wide, 10 fps, silent, loaded only when the reader presses play. Posters 6-47 KB. Photos about 250 KB. About 1.2 MB in all, lazy-loaded. Not re-measured (owner's instruction).
**Components.** Figures accept `layout: phone` (a portrait clip with its caption beside it, stacked under 34 rem).
**Open with the owner.** (1) The deck lists an online souvenir shop under "Future plan", while the owner's answer says the marketplace was built: the page follows the owner and carries a visible draft note. (2) Where the place photos in the app screens came from, whether the shops and vouchers in the demo are sample data, and who took the pitch and group photos (the pitch photo was shot on a Nikon D850 and looks like an event photographer's work). (3) The group photo shows dozens of people (consent). (4) The CV line for JUJU needs the same correction as the profile (item 6 of the CV corrections). (5) Huy's full name.

### 2026-12-18 · v0.4.9 · JUJU: the owner's answers
**Marketplace.** The owner confirmed that the app holds data on real local stores and Jeju specialty products and that the demo shows it, so the draft note about the deck's "Online Souvenir Shop" is gone. The bullet now says the store data is real and the vouchers in the demo are samples, and that the voucher-for-advertising exchange is the design (the owner's feature notes describe it as the model, not as measured use).
**Photos.** The pitch photo and the group photo are the organisers' (owner's answer): both captions and the credits say so, and the group photo stays. One draft note is left, about where the place photos in the app screens came from.
**Team.** The fourth member of the qualifying rounds is Bui Quoc Huy (written as the owner typed it, no diacritics).

### 2026-12-19 · v0.4.10 · 3DGS case study (SOICT 2025 paper and thesis)
**3DGS.** New `src/projects/3dgs.md` from Part B of the owner's draft (v2). The page reports the paper's results only, with the paper's own caveats: LPIPS got worse (0.151 to 0.165); the depth term moved texture errors in the laundry room instead of removing them; Best-of-N makes the panorama step about six times slower (3.1 to 19.1 s) and the faster inpainting step (122 to 80 s, 35%) only offsets that; PSNR and SSIM compare the 3D model with the images it was trained on, which the pipeline itself made, so they show fidelity to the input and not realism; no table splits English and Vietnamese. No users took part, and the page says so in the lede, the status list and the reflection. The page is not tagged `sustain` (no sustainability outcome, no greenwashing); the reflection links the GPU-time trade-off to the AISS question and the project to the Hai-Lin study. The id is `soict`, so the profile root and the Reviewer highlight get their buttons; the page address is `/projects/3dgs/`.
**Pictures.** Six figures from the thesis and the paper plus the 12-second side-by-side clip (baseline vs depth-guided, silent, labelled, 242 KB, plays only on request). The slides had white margins, so the pipeline gained `trim` (cut the margins) and a `left:` / `right:` source (one picture of a side-by-side pair, used for the page picture). About 440 KB in all; the pipeline diagram and the panorama comparison pan sideways on small screens and open at full size. Every room carries "AI-generated room, not a photograph". Sources are read from `projects/3DGS/figures` (not in git yet; a temporary link was used and removed). Not re-measured (owner's instruction).
**Profile (Part D of the draft).** The SOICT highlight said "led a team of two" and "cut processing time by 35% against the baselines". It now says main contributor working with one teammate, gives the panorama and depth numbers including the worse LPIPS, says the 35% is the inpainting step, and replaces the empty "why this matters" draft note with the honest statement that no users took part. The timeline root says the same in one line.
**Open with the owner.** (1) Two figures are from the Springer paper: please confirm that the publisher allows them here (a visible draft note is on the page). (2) The CV line for the paper probably carries the same two overstatements. (3) The thesis grade line (9.8/10, highest in the Computer Vision committee, August 2025) is from the owner's answer; please keep a document that shows it.

### 2026-12-20 · v0.4.11 · Only the five projects; the mushroom network and the seed vault hidden
**What is hidden (owner's request).** The roots list on the Explorer and the timeline on the Low-carbon page now show only the five main projects (Hai-Lin, Miva, the SOICT/3DGS paper, JUJU, LOGiT). Seven other entries are commented out in `src/data/profile.yaml` with `  # ` in front of each line: Peace Ambassador (apcc), ASEAN delegate (asean), Science Film Festival (film), Scholarships and training (scholar), S:Tour (stour), Smart Interior Consultant (interior), Vice President of the Student Activities Board (sab). The two sections "The mushroom network" and "The seed vault" are gone from the Explorer, and their text editions ("Network", "Seed bank") from Low-carbon; the gate text on the first page no longer promises them. I read "other events" as every root that is not one of the five projects, scholarships included; say so if the scholarships entry should stay.
**How to bring them back.** Roots: remove the `# ` prefix of a line. Sections: in `src/pages/explorer.astro` and `src/pages/low-carbon.astro`, delete the two marker lines of each `{/* HIDDEN ... END OF HIDDEN SECTIONS */}` block; the gate text in `src/pages/index.astro` has the old sentence in a comment. The Explorer scripts for the lenses and seeds now check that their section exists, so the page works either way. The network and seed-bank data stay in `profile.yaml`.
**Checked.** Chromium, 1280 and 390 wide: five roots with five case-study buttons, five rail dots (the rail follows the sections that exist), no horizontal overflow, no console errors, a case study still opens from a link. The roots section now ends straight into "Back up, or say hello" with a plain change from soil brown to teal; the soft art join that was planned between the parts (K02, K03) is not needed. The art files of the two sections stay in `public/` but nothing loads them. Not re-measured (owner's instruction).

### 2026-12-20 · v0.4.12 · The trunk hidden; the skyline now moves continuously
**Why the skyline looked uneven.** Each part ran once and then stopped, each on its own schedule: the four sparkles twinkled one time (delays 0.2 to 2.3 s), the pinwheel turned 5 times (4 s) in four hard steps (5 pictures a second), the butterflies and birds flew across once (5 s, after waits of 1.8 and 3 s) with wings at three different speeds. After about 6 seconds the whole picture was still, and while it ran, some parts moved and others did not.
**What it does now.** All parts loop for as long as the skyline is on screen (a class is set by an IntersectionObserver and removed when it scrolls away, so it costs nothing elsewhere). Transform and opacity only. The four sparkles share one 2.8 s cycle, evenly spaced and already under way (negative delays). The pinwheel is one picture turning smoothly and steadily (3.2 s a turn in sun, 5.2 s in rain, 1.8 s in the dry wind) instead of four stepped pictures. Birds, butterflies and dust each fly across in a 12 s cycle (7.2 s of flight with fade in and out, then a pause), with a gentle bob, already mid-flight when you arrive. All wings flap at one steady 8 pictures a second. Checked in Chromium: sun, rain and dry weather, "Rustle leaves" (it restarts the sparkles and the loops carry on), Pause motion (no animation left running), 1280 and 390 wide, no console errors.
**The trunk.** "The trunk: questions, values, skills" is commented out of the Explorer (`explorer.astro`) with its art (the trunk, the light shafts, the skirt, and the trunk's foot in the ground art, which floated over the skyline without it). The same text on the Low-carbon page (research question, methods, technical skills, languages, the statement and values drafts) is commented out too, so the two editions still match; the research interests line stays. The skyline caption had grass over it once the trunk was gone, so its bottom padding grew. To bring the trunk back, delete the marker lines of the three `HIDDEN` comments (two in `explorer.astro`, one in `low-carbon.astro`) and set the figure padding back to 3rem in `explorer-extra.css`. Not re-measured (owner's instruction).

### 2026-12-20 · v0.5.0-proto · Explorer v2 prototype at /explorer-v2/ (owner's choice: "A + the colours of B")
A separate page; the current Explorer is untouched. Three parts: (1) a bright morning with the tree and a tiny glowing door (a button; it "breathes"); knocking makes the morning grow around the door while you shrink, then you are in the trunk; (2) the fall: a tall section with a fixed window, where one scroll value drives the light from morning gold through dusk pink and violet to night indigo, rings of the trunk rush up and the five project pictures and leaves float up past you at different speeds, with three hand-lettered lines; (3) night: five rooms, one per project, each a round glowing window in its own colour with a plate and an "Open the door" link, fireflies, and a lantern (a hole in a dark layer) that follows the pointer or the last touch and rests on the room in view until the reader moves. A soft chime on the door and on each room, only when sound is on. Motion only on transform and opacity (the sky gradient is set by script per frame); Pause motion and reduced motion give a static page. Script 1.3 KB gzip. Checked in Chromium at 1280 and 390: no overflow, no console errors. Uses only existing art; the new scenes need the owner's prompts (AGENTS.md). Not re-measured.

### 2026-12-21 · v0.5.1-proto · "Thao in Wonderland" at /explorer-v2/, built from the owner's new art
**Story (owner's script, Claude Doc "Thao in Wonderland: kịch bản Explorer").** (0) The gate: a pop-up book opens (the cover turns, the hills, Thao and Seed bot stand up from the page and wave, "Hi, I'm Thao. I collect questions."); two doors, "Explore with me" and "The light path" (Low-carbon), plus "In a hurry? The 60-second version". (1) The canopy: Thao under three paper layers of leaves; three question bubbles pop into a question; Seed bot hugs a glowing seed next to a stump with a little door; the canopy grows around the door while you shrink. (2) The fall: earth walls rush up, the sky goes from morning cream through peach and lilac to a plum night, the things from the five projects float up, Seed bot falls with its leaves spinning, three lines. (3) The hall of doors: each project is a root door in its own colour with the cracked seed it grew from above it and a glowing root thread; hover or focus opens the door, Seed bot knocks before you go in, a sprout marks the doors you have visited; each card has the door's question, the room picture, the dates and the title. The five roots run on as glowing lines into (5) the seed garden at dawn: the five project sprouts, a form to plant your own question with one of six seeds (it grows in the bed; Seed bot waters it), a "Send it to Thao" e-mail with the question filled in, Thao waving goodbye, letter and CV, butterflies, and Seed bot smiling on a leaf until it fades.
**Owner's decisions (2026-12-21).** Seed bot stays the guide, with lilac leaves; pastel day and matching night shades; fonts pair A; the 60-second line stays; questions are kept by the free, server-free way: in the reader's browser (localStorage, last 8) and sent only if the reader chooses to e-mail them. No prompts needed, an art brief instead (`Art-brief-wonderland.md`), in the paper-cut picture-book style of thesillybunny.co without its 3D, AR or trackers.
**Art.** 50 sheets from `art-src/wonderland` on the owner's machine (not in git; the old set moved to `art-src/old-version` there). New `scripts/optimize-wonderland.py` cuts them into 122 files in `public/art/wl/` (about 1.6 MB in all, each section loaded lazily) and `src/data/wl-manifest.json`: sheets are split by transparency (the five root doors touch, so they are cut at the emptiest columns), animations become strips at one scale with the feet anchored, the walls are mirrored so they repeat without a seam, and the faint tinted haze the generator left in "transparent" areas (alpha under 24) is cleared. Two cursors (a lilac arrow, a seed over links). The share image (`og.jpg`) and the favicon now come from the new set (G09, G08) for the whole site. Not drawn: S07 (Seed bot on a leaf) is the proud face on the leaf V05.
**Type.** Fraunces (SOFT 100, WONK 1, opsz 72, weights 500-800 and italic 400-700, instanced with fontTools from the Fontsource files) and Nunito (variable), self-hosted under `public/fonts/` with their OFL licences: 33 + 42 + 39 KB.
**Rules kept.** Motion only on transform and opacity (the fall's sky gradient is set per frame by script); Pause motion and reduced motion give a still book (checked: 0 animations running after Pause); sound off until switched on (soft chimes then); no libraries, no third-party hosts; the seed pouch in the corner shows how many KB the page has loaded, counted by the browser, and leads to the light path. Script 2.5 KB gzip. All draft words (bubble questions, door questions, fall lines, Seed bot lines) are in `profile.yaml` under `wonderland:` for the owner to rewrite.
**Checked.** Chromium at 1280 and 390: no horizontal overflow, no console errors; bubble pop, planting (stored, e-mail link filled), Pause motion. Not tested: Safari, Firefox, real phones, screen readers. Not re-measured (owner's instruction). The current Explorer at /explorer/ is unchanged.

## 2026-12-21 · v0.5.2-proto (Explorer v2 polish after review)
- Gate: real book flip (cover turns over the spine, book slides to centre); words and doors beside the book on wide screens so both fit a 578 px window; Thao, tree and Seed bot stand on one ground line with contact shadows and paper tabs; "In a hurry" text sits inside the sign board.
- Canopy: every bubble pops the same way (swell, six sparkles) and forms again; Thao says the question in a speech bubble next to her, tinted by the bubble colour; Seed bot and the stump stand apart on a grass strip, no overlap with text.
- Fall: one Seed bot falls and lands (squash), says the hall line; the floor rises to the hall colour so the seam is gone; the second bot in the hall header removed. Falling things are now links with labels, spread over the whole fall; clicking one scrolls to that project's door and lights it.
- Hall: roots laid out as a column (shell, thread at least 2.5 rem, door) so doors never touch the shell; doors wrap centred.
- Hidden cases: motion off shows the open book, a static row of labelled things and the landed bot; pouch smaller on mobile with a tooltip; page links clear the pouch.
- Checked in Chromium at 968x578, 1280, 768, 390, 320 and reduced motion: no horizontal overflow, no console errors. Not re-measured (Lighthouse/measure.mjs), as asked earlier.

## 2026-12-21 · v0.6.0 (Wonderland becomes the Explorer, one look for the whole site)
- Routes: the Wonderland page is now /explorer/. The previous Explorer is kept as src/pages/_explorer-v1.astro (underscore: not built) until the owner decides to delete it. Project pages link to their door (#door-slug).
- Header: one line at every width (the name shortens to "Thao" under 23 rem); lilac active state; the old weather and bot controls are gone with the old Explorer.
- Theme: site tokens moved to the Wonderland palette (paper #fffbf5, plum ink #3e3552, lilac accents, link violet #5a3fb0 at about 7:1); Fraunces Soft for headings and Nunito for text on all pages; pill buttons with a pressed shadow; plum footer. Patrick Hand is no longer loaded.
- Reviewer: picture-book hero (Thao sitting, Seed bot, meadow), cards in each project's door colour with its room picture, leaf bullets, CV and letter end links. Still plain HTML that works without script or motion.
- Gate: Seed bot greets, the three cards use the sign, the big door and the leaf door.
- Low-carbon: same palette and rounded shapes with CSS only; still no images, scripts or web fonts (checked: only the CSS file and favicon load).
- Fixes found on the way: "In a hurry? The 60-second version" pointed to Low-carbon, now to Reviewer; two highlight bullets showed "[object Object]" because of an unquoted colon in profile.yaml; long links on the Hai-Lin page overflowed at 320 px.
- Checked in Chromium at 1280, 390 and 320 on every page: no horizontal overflow, no console errors. Not re-measured (Lighthouse/measure.mjs), as asked earlier.

## 2026-12-21 · v0.6.1 (second art batch in the Explorer)
- New owner art cut by scripts/optimize-wonderland.py (new `extras()` step, also runnable alone with WL_ONLY=extras): B05c endpaper (19 KB), B06 pop-up tree (13 KB), K02b lilac and peach pop frames (21 KB each), R05 rim of the hole (31 KB), R06 arch (64 KB + 800 px variant), S11 Seed bot landing (17 KB), T05 Thao talking (47 KB), V03b-f five more growths (about 27 KB each).
- Gate: the cover shows the endpaper while it turns, then fades so the left page with Thao shows; the tree is the new pop-up with its paper tab.
- Canopy: each bubble pops with its own colour frames (blue, lilac, peach) plus the sparkles; Thao (T05) points up at rest and talks for two seconds after a pop.
- Fall: the first moments fall through the rim of the hole; Seed bot lands with the three S11 frames.
- Hall: the arch (darkened to the night palette, faded at both ends) carries the fall's walls into the hall's roof.
- Garden: each planted question grows in the colour of its seed, during the planting and in the bed afterwards.
- Checked in Chromium at 968x578, 1280, 768, 390, 320 and reduced motion: no horizontal overflow, no console errors. Not re-measured, as asked earlier.

## 2026-12-22 · v0.6.2 (content review as an AISS committee)
**Why.** Owner's request: read the whole site as the AISS professors and improve the content, more academic and professional but still in the owner's voice.
- Overclaims removed from the first lines: "I design VR and AI with local communities" and "working with the people and places" contradicted the project pages, which say that people informed the design and did not co-design it.
- `site.goal` was an internal brief ("so they read my full application as a strong fit") shown to the committee. It is now a neutral description for search engines and link previews. Reviewer opens with "In 60 seconds" (`site.summary`).
- Highlights: what was done first, the limit once, no repeated disclaimers. "The only difference is how they are delivered" is gone, because the agent also uses gaze, the participant's name and feelings.
- "How I work with people" is now a short line of what each project missed, from LOGiT to Hai-Lin. The "co-design account will be added" draft note is gone: there was no co-design to report.
- New on Reviewer and Low-carbon: "What I want to study next" (`direction`; shows a Draft note until `confirmed: true`) and "Skills, and where I used them" (`skills_by_evidence`).
- Explorer: new words for one bubble, two fall lines, four doors and the hall line.
- Project pages: LOGiT no longer says every later project started with fieldwork (Miva did not); Hai-Lin treats the pilot reaction as a possible novelty effect; Miva cites the WHO fact sheet and two papers already listed on the OzCHI poster; one JUJU sentence toned down.
- Design notes: a plain warning that all numbers and several decisions describe the Explorer before the redesign. They still need to be measured again.
**Cost.** Text only, not re-measured.

## 2026-12-22 · v0.6.3 (new CV, "What I want to study next")
- `direction` confirmed by the owner and rewritten at the owner's request: it starts from what people in Taijiang said, names one practical first study, and says what AISS would add. The Draft note is gone.
- `public/cv/CV_LeNgocThao_AISS.pdf` replaced with the version of 2026-12-22 (two pages, AISS rule). It now agrees with the site on Miva (no user research), LOGiT (product manager, Top 4), JUJU (no claim to the photo translation) and the 35% (one step only). Each project opens with the question it started from.

## 2026-12-22 · v0.6.4 (the owner's own questions are back)
- Owner's request: keep the original research questions, which are more academic. The two research questions in `questions` now have their own section on Reviewer and Low-carbon, word for word. The four door questions and the third bubble are back to the earlier wording. The proposed question in `direction` and two rhetorical questions in the highlights are removed.
- CV: Hai-Lin is dated May to June 2026 with no claim of remote work; each project opens with the original question; Vietnam Datathon describes the final app, not the early proposal. The owner's role, confirmed by the owner: team leader, business analyst, model fine-tuning.
- CV, second pass: every project now runs from problem to solution to outcome in fewer words. The research questions stay on Hai-Lin and Miva; the door questions are no longer in the CV.
- CV and site now use the same project titles, the same problem statements and the same spelling (Vietnam). The LOGiT page explains why patients bypass local clinics; worry as a reason is marked as the team's own reading.
- Source dates checked against project dates (owner's request). LOGiT: the 2026 article was replaced by a 2019 study, and the VietnamPlus date corrected to 2022. JUJU: the Accenture report was removed, because it came out two days before the final. Miva: dates added to two articles.

## 2026-12-22 · v0.6.2 (the scenes follow their own logic)
- Book: the cover was one flat rectangle that turned and then faded into the left page. Now two leaves turn on the spine in one 3D space: the cover (back: the endpaper, cut to the board of B05a) and the first page (back: the left page). Nothing fades. New parts book-in, book-pl, book-pr (42 + 16 + 17 KB) replace endpaper (19 KB). The book opens only when its pictures are decoded.
- Canopy to fall: Seed bot waits beside Thao; touching it or the stump makes it run in, the screen darkens, then lightens on the hole seen from above; it hops in and one 2 s scroll follows (any wheel, touch or key stops it). Reduced motion jumps straight to the fall.
- Garden: eight fixed places filled from the left; a new seed grows in its own place and Seed bot waters it from the free side. The white dashes under the sprouts were a class name clash (.tag) and are gone. Planted questions can be read by keyboard and touch.
- Gate: the wooden sign is replaced by a third door with a clock face, drawn in code (ClockDoor.astro, no download) until the owner's art B07 arrives; also used for Reviewer on the mode page. At 390 px the gate no longer runs past the right edge.
- Art brief: batch 3 (B07, K03b, R07, S12, S13).
- Checked frame by frame in Chromium at 1280x720 and 390x844; layout at 968x578, 768, 320 and reduced motion. Not re-measured, as asked earlier.

## 2026-12-22 · v0.6.3 (batch 3 of the owner's art)
- Book: the turning left page was cut out of B05a by colour, which lost its curved corners. It is now the owner's own drawing (B09), with its corners and page edges whole. The corner of the right page lifts first (B08), then the page turns. The endpaper is the redrawn B05c. New book-in, book-pl, book-pr and book-curl.
- Canopy to fall: Seed bot runs with its own frames (S13), the door opens on a hole in the floor (K03b), and after the dark moment the same hole is seen from above inside the stump (R07). Seed bot peeks, leaps and drops in (S12), then the falling frames take over.
- Reduced motion: the run, the jump and R07 are not shown; the third line of the fall is now dark, because cream on lilac was hard to read.
- Still missing: B07, so the clock door stays drawn in code.
- Book filmed frame by frame at 1280x720; run and jump at 1280x720, 968x578 and 390x844; layout at 768, 320 and reduced motion: no sideways scroll, no console errors. Not re-measured, as asked earlier.

## 2026-12-22 · v0.6.4 (the clock door)
- The clock door drawn in code is replaced by the owner's B07 (door-clock, 14 KB), at the gate and on the mode page. On hover, keyboard focus or press the door opens and the hand goes once around the dial (1.6 s). The painted hand is covered in the picture and redrawn as a moving part, narrowed with the door when it stands open.
- Mode page: the Reviewer card now opens its door too; the old rule skipped it.
- Reduced motion: the door still opens, the hand stays still.
- Checked in Chromium at 1280x720, 968x578, 390x844, 320x640 and reduced motion: no sideways scroll, no console errors. Not re-measured, as asked earlier.

## 2026-12-22 · v0.6.5 (the spine)
- Open book: the left half was its own drawing with its own curve, so the cover edge, page edge, both hills and page stack jumped at the spine. Every moving part (B05c, B08, B09) is now bent, column by column, onto the lines of the painted spread (B05a), takes its light, and shares its rim near the spine.
- Closed book: the inside showed past the cover's round corner and as a thin strip along the spine. It is now clipped behind the cover until the cover stands on edge.
- `WL_STEP=book` rebuilds only the book parts. Checked frame by frame at 1280x720 (2x), and at 768, 390 and with reduced motion: no sideways scroll, no console errors. Not re-measured, as asked earlier.

## 2026-12-22 · v0.6.6 (from the grass into the ground, for readers who only scroll)
- Before: grass, a full-width city strip and the purple burrow met in two straight cuts, and the city lay under the ground. Now the city stands far off behind the hill (paler, behind the leaves), and below the grass the ground is cut open: layers of paper earth with roots and stones (SoilCut.astro, drawn in code, no download) that end in the colour of the burrow (R07).
- The burrow is dark at first and comes to light as it scrolls in (`--e`, opacity only). The way in through the stump is unchanged.
- The hint above the stump sits on its own paper label, so it stays readable in front of the city.
- Reduced motion: the soil's wavy foot hangs over the still fall page.
- Checked by scrolling at 1900x900, 1280x720, 968x578, 768x1024, 390x844, 320x640 and with reduced motion: no sideways scroll, no console errors. Not re-measured, as asked earlier.

## 2026-12-22 · v0.6.7 (grass and roots grow where they should)
- Grass follows the edge of the ground, leans with its slope and has its foot in the earth; no tuft on a path. Each tuft has its own fine roots right under it.
- The big root sits under the tree stump at every width (a small script moves it when the layout changes); roots branch from their parent, thin out to a point and show only inside the earth. Stones lie inside one layer.
- Checked at 2400, 1900, 1280, 968, 768, 390, 320 px and with reduced motion: no sideways scroll, no console errors. Not re-measured, as asked earlier.

## 2026-12-22 · v0.6.8 (new tagline, AISS language)
- Tagline and intro chosen by the owner: "Small questions, deep roots." They no longer name VR or HCI.
- The programme's recurring terms (AISS site, Tallinn, Lusófona, Tampere) were compared with the site and the CV. They were added only where a project gives evidence. New section "Where my work meets AISS" on Reviewer and Low-carbon: each core area, what I have done, and what I still need to learn.

## 2026-12-22 · v0.6.9 (the guide lines of the Explorer)
- Owner's request: shorter lines with more meaning, playing on wonder, wonders, wonderful. The path now reads "I wonder…" (canopy), "Small wonders" (the five doors), "Your turn to wonder." (garden), "Stay wonder-full." (goodbye).
- "Pop a bubble" was said three times on one screen; now once. Text only, no change to art or motion.
- Checked at 1280x800 and 390x844 with reduced motion: no sideways scroll, no page errors.

## 2026-12-22 · v0.6.10 (music and small sounds)
- Owner's request: use the uploaded track as the background music, replay it at the end, start at a moderate volume, and add cute, fairy-like sounds to the interactions.
- Music: "Bring Me The Sky" by Scott Buckley, CC BY 4.0, credited in Design notes with the changes made. `scripts/prepare-music.sh` shortens the silence at both ends, brings loud and quiet parts closer (the original goes from very quiet to very loud) and writes Opus (1.85 MB) and AAC (2.81 MB, only for browsers without Ogg Opus). It replaces the generated soundscape. The raw MP3 is not in the repository.
- It loops, starts with the slider at 50% (about -28 LUFS by calculation), and carries on from the same place on the next page. Still off until the reader presses Sound or M; nothing is downloaded before that. Low-carbon stays silent.
- Effects: made in code from notes in the key of the track, no files. Buttons and links, hover on doors, bubbles, Seed bot running, the stump door, falling and landing, knocking, picking a seed, planting, watering, growing. They follow the same switch and volume. A limiter keeps music and effects together from clipping.
- Mode page at 375 px: the header was 5 px too wide; fixed.
- `measure.mjs`: its sound part follows the new player, but has not been run.
- Checked in Chromium: loop, volume, on and off, page change, every effect gives output, full volume peaks at about -2 dBFS, also with reduced motion; no page errors. Not checked: Safari, Firefox, and how it sounds to a listener. Not re-measured, as asked earlier.

## 2026-12-22 · v0.6.11 (title, greeting, quieter effects)
- Title: "Wonderland" hangs like a garland, letter by letter, "Thao in" sits in its dip and a leafy vine follows below (drawn in code, no download, no motion). More air between the lines; the clouds behind the words are fainter. Screen readers get the plain title.
- Greeting: printed straight on the left page in three lines, sized with the book, no box. Text as the owner wrote it: "Nice to meet you, I'm Thao. I wonder a lot…"
- Falling things: only the picture turns; its label stays level and is larger.
- Fix: after sound was switched off and on again, effects stayed silent. The "not twice in a row" check compared times with the old audio clock; a new clock starts at 0. The times are now cleared.
- Effects play on click, only for things that move. Hover sounds are left on the doors, the letter and the CV; Seed bot's run, fall and landing keep theirs.
- Checked in Chromium at 1900, 1280, 968, 768, 390, 320 px and with reduced motion: no sideways scroll, no page errors; every tested effect sounds after off and on, also when switched quickly. Not re-measured, as asked earlier.

## 2026-12-22 · v0.6.12 (Reviewer hidden, five projects in both modes)
- Owner's decision: hide Reviewer for now. Fewer choices are easier for the committee, and that page showed only three of the five projects.
- Hidden, not deleted: the page is `src/pages/_reviewer.astro` (its first lines say how to bring it back). Its links in the header, start page, Explorer (the clock door), case studies and Low-carbon are commented out and marked "Reviewer hidden". Old links to /reviewer/ go to the start page.
- Low-carbon: "Three pieces of evidence" is replaced by "Five projects, newest first", all five in the same form (what it was, my role, summary, full notes to open). The text comes from the project files; nothing new was written.
- Only on Low-carbon after this step: research questions, participatory design, "Where my work meets AISS", what I want to study next, skills, publication (four of them moved into the Explorer too in v0.6.13).
- Design notes, AGENTS.md, README and the measuring scripts follow the change; the old Reviewer numbers stay, labelled as hidden.
- Checked in Chromium at 1280 and 390 px on every page: no broken internal links, no sideways scroll, no page errors. Not re-measured, as asked earlier.

## 2026-12-22 · v0.6.13 (four more parts in the Explorer)
- Owner's request: both modes show "How I am learning participatory design", "Where my work meets AISS", "What I want to study next" and "Skills, and where I used them". Low-carbon already had them; the Explorer now has them between the five doors and the seed garden (`src/components/Grown.astro`).
- Participatory design: a stem that climbs from LOGiT to Hai-Lin, one sprout per project; "Next" is a seed that is not planted yet. AISS: four cards, a filled half for what is done and a dashed half for what is still to learn. Study next: a letter beside Thao, with the key it speaks about. Skills: four cards; each project label leads back to that project's door.
- Words come from `profile.yaml`, the same source as Low-carbon, so the two modes cannot drift apart. New images on the page: Thao sitting, the key and three leaves (about 28 KB, loaded when near); the rest is reused.
- Checked in Chromium at 1900, 1280, 768, 390, 320 px and with reduced motion: no sideways scroll, no page errors. Not re-measured, as asked earlier.

### 2026-12-22 · v0.6.14 · Next study starts in Vietnam; AISS section and skills say what was done
- **Owner's feedback**: the plan is not to go back to Taijiang. The next study starts in a local setting in Vietnam (perhaps Cát Tiên)
  with systematic co-design; Taijiang only if there is a chance, with the lab. "Where my work meets AISS" underrated the work, and the
  skills were incomplete (personas also belong to JUJU).
- **Change**: `participatory` (Next), `direction`, `fit` and `skills_by_evidence` rewritten; three lines in `hailin.md` aligned; skill cards
  go from four to six groups, so the grid is three columns wide. CV skills updated to match. Every claim comes from a project page or the CV.
- Cost: text and one CSS value only; page size not measured again.

### 2026-12-22 · v0.6.15 · JUJU: the owner pitched at the final
- **Owner's words**: "mình pitch ở JUJU". Added to the JUJU role list and credits, the skills list and the CV.
- Cost: text only; page size not measured again.

### 2026-12-22 · v0.6.16 · AISS section and skills: only the five main projects
- **Owner's words**: "những event, projects không thuộc 5 projects chính thì không cần list vào". Removed Vietnam Datathon, S:Tour, the ASEAN
  team, the film festival and the tutoring job from `fit` and `skills_by_evidence`. They stay in the CV. The JUJU page keeps S:Tour, because
  JUJU grew out of it.
- Cost: text only; page size not measured again.

### 2026-12-22 · v0.6.17 · Speculative design is a research skill
- **Owner's words**: "là của research mà". Moved from the Design card back to the Research card.
- Cost: text only; page size not measured again.

### 2026-12-22 · v0.6.18 · Skills: LOGiT presented, app MVPs, tools grouped by purpose
- **Owner's words**: "Presenting to juries and research groups: có logit luôn. Prototyping không có liên quan đến MVP của app juju, logit sao?
  Tools and languages trình bày chưa logic". LOGiT added to presenting (also on its page), JUJU and LOGiT MVPs added to prototyping, tools
  sorted by what they are for, and Vietnamese and English moved to the communication card. CV updated to match.
- Cost: text and one bold label only; page size not measured again.

### 2026-12-22 · v0.6.19 · Tools and AI skills completed with the owner
- **Owner's request**: add AccuRIG, VR headsets, NumPy, pandas, Matplotlib, Canva, Spline, Docker, Vercel, prompting and AI agents; order the
  programming languages by proficiency ("Python, C++, Dart, C#"). Wording agreed before the edit. "Juries" became "judges".
- **Web** row says "with AI agent support", because agents helped to write that code. Versions of Meta Quest are not named (not remembered).
- CV updated to match. Cost: text only; page size not measured again.

### 2026-12-22 · v0.6.20 · Design notes private; Low-carbon explains itself; music credit
- **Owner's words**: the mentor advised "không nên để design note public trên web, chỉ nên giữ cho riêng mình"; the reason for a low-carbon version
  should be explained briefly on that page, with the related frameworks and papers. Credit line for the music given by the owner.
- **Change**: the notes moved to `_design-notes.astro` (not built); `/design-notes/` now redirects to `/low-carbon/#why`. Low-carbon has "Why there
  is a low-carbon version" (four sources, each checked) and "Credits" (music, AI illustrations, fonts, code). The Explorer shows the music credit
  at the end. Footer link "Design notes" became "Credits".
- **Measured** (headless Chromium, 390x844 @2x, fresh cache, text gzip-estimated, until the network is idle):
  Low-carbon 37.5 KB in 3 requests; Explorer 1,047.3 KB in 63 requests at first and 1,459.5 KB in 95 requests after scrolling to the end.

### 2026-12-22 · v0.6.21 · Correct tool in the art credit
- **Owner's correction**: the site illustrations were made with ChatGPT, not Nano Banana 3 (the tool planned in the art brief). Credits, README and
  AGENTS.md corrected. Hai-Lin (Nano Banana 2, Hyper3D, AccuRIG) is a different artwork and is unchanged.
- Cost: text only.

### 2026-12-22 · v0.6.22 · Seed pouch explains itself; "Low-carbon" is now "Light path"
- **Owner's words**: "khi hover vào chỗ đo dung lượng, chưa có sự giải thích nào. Low carbon nên đổi thành tên nhất quán với the light path".
- **Change**: a small card opens on hover and on keyboard focus and says what the number means; it replaces the browser's slow `title` hint. The
  mode is called "Light path" in the top bar, on the start page and on its own page. The address `/low-carbon/` stays, so links keep working.
- Cost: one CSS transition (opacity, transform), no new files.

### 2026-12-22 · v0.6.23 · Seed pouch: a heavier page shrinks the plant; how the data is counted
- **Owner's words**: "dung lượng càng nặng là càng high-carbon chứ? Nếu ghi plant grows thì nó lại mang nghĩa tích cực quá không? Ở light path hay
  thông tin tooltip chưa giải thích cách tính dung lượng này".
- **Change**: the five pouch pictures now run from the flower to the empty pouch (same files, reverse order; steps at 900, 1200, 1500 and 1800 KB). The card and the Light path page say
  how the number is counted and how data relates to carbon.
- **Numbers**: CO2.js, Sustainable Web Design Model v4, global-average grid: 1,047.3 KB = 0.159 g CO2e; 37.5 KB = 0.006 g CO2e. Estimates from bytes only.

### 2026-12-22 · v0.6.24 · A seed pouch on the Light path too
- **Owner's words**: "update seedpouch cho tab light path luôn, để thấy sự khác biệt".
- **Change**: the same pouch, always in flower, with 39 KB. It is an inline drawing (SVG) and the card opens with CSS only, so the page still has no
  image files and no scripts; "no images" became "no image files". The number is fixed (`KB` in `low-carbon.astro`) and must be measured again when the
  text changes a lot. On narrow screens the pouch is a small card in the text, where it covers nothing and needs no hover.
- **Measured**: 38.6 KB in 3 requests (headless Chromium, fresh cache, text gzip-estimated), before 37.8 KB.

### 2026-12-22 · v0.6.25 · How heavy is a normal website? A comparison, and a corrected number
- **Owner's words**: "bổ sung thêm bình thường 1 website bao nhiêu data, để cho thấy mode explorer của tôi không quá nặng, tôi cũng đã cố gắng tối ưu nhưng
  vẫn đảm bảo UI UX thu hút, aesthetic". Added to the Light path page and, in one line, to the pouch card.
- **Source**: HTTP Archive, Web Almanac 2025, chapter 14: median home page 2,559 KB (mobile) and 2,862 KB (desktop), July 2025. One sentence of that chapter
  says 2,362 KB for mobile; the two figures, the rounded text (2.6 MB) and the growth rate agree on 2,559, so that one is used.
- **Correction**: the "1.4 MB after scrolling" of v0.6.20 was too low, because the test scrolled faster than the pictures could load. Measured again with bytes
  really sent (gzip server, Chrome DevTools `encodedDataLength`, slow scroll, fresh cache): 390x844 @2x 1,059 KB first, 1,671 KB at the end; 1376x768 1,222 KB
  first, 1,876 KB at the end. The number in the pouch agrees within 1%.

### 2026-12-23 · v0.6.26 · Structured by the AISS portfolio criteria
- **Owner's request**: structure the information by the programme's criteria, so the committee can follow the portfolio. Alumni told the owner that a website link is accepted.
- Every work now opens with the same card, "At a glance": background, my contribution, the skills the project needed with what I did for each, outcome (`brief:` in `src/projects/*.md`, `Brief.astro`). It is on the project pages and, as text, on Low-carbon. The words are shortened from the full studies; nothing new is claimed, and what was not tested is said.
- Start page: "Five works at a glance", with role and skills per work. Project pages say "Work 1 of 5" and lead to the next work.
- Fixed: two elements shared one id on the Hai-Lin page.
- Source of the criteria: aissprogram.eu/application-procedure and tlu.ee/en/dt/aiss, read 2026-12-23.
- Checked in Chromium at 1280, 390 and 320 px: 7 pages, no broken internal links, no sideways scroll, no page errors. Not re-measured, as asked earlier.

### 2026-12-23 · v0.6.27 · One start button in the Explorer; footer keeps only Credits
- **Owner's words**: "trong tab explorer lại có cửa explorer nữa thì không logic"; "footer chỉ giữ credits thôi"; "Trong credits có ghi phần music rồi, không cần ghi ở ngoài nữa".
- **Change**: the Explorer door on the gate is now a "Start the story" button; the leaf door to the Light path stays, smaller. The Explorer's door is only on the start page. The footer lost CV and Contact, which stay at the end of the Explorer and on the Light path. The music line and the second Credits link at the end of the Explorer are gone; the full music credit (title, artist, licence, changes) stays in Credits, one click away in the footer.
- Cost: one picture less on the first screen of the Explorer. Not re-measured, as asked earlier.

### 2026-12-23 · v0.6.28 · The first visit to the Explorer: right order, less lag
- **Owner's words**: "khi tôi check qua web incognito thì tab explorer khá lag, nó xuất hiện các object trong sách trước cả việc lật trang sách"; the committee will probably look only once, so the first visit must not go wrong.
- **Cause**: the opening ran on fixed delays and started after 3 s at most, ready or not. The inside of the book could be painted before its cover, and the pop-ups could rise before the page had landed. While scrolling, every step rewrote variables on the whole page.
- **Order**: each step now waits for the one before it. The closed book appears when its cover is ready, opens when every picture inside is ready, and the pop-ups rise when the last leaf has landed. If a picture is missing, it is tried once more and then left out; the order stays. If the tab is in the background, the book waits for the reader.
- **Loading**: cover, book pictures and fonts go first; pictures further down load two screens ahead of the reader once the book is open.
- **Scrolling**: the fall updates only itself and only when something changes; loops rest while out of sight. In the fall, on a computer slowed 4 times: typical frame 33 ms before, 17 ms after; slowest 5 % 83 ms before, 17 to 33 ms after (headless Chromium, 1280x720).
- `vercel.json`: art, fonts and music may stay in the browser for a day, hashed files for a year.
- Checked in Chromium only: 0.4 to 50 Mbps, slow computer, phone size, a dropped and a missing picture, pausing halfway, reduced motion, starting at once. Never a pop-up before the page had landed. Not checked in Safari, Firefox or on a real phone. `measure.mjs` and Lighthouse not run, as asked earlier.

### 2026-12-23 · v0.6.29 · "Next" is about learning research
- **Owner's words**: the next step should be about "học research sâu hơn để có thể kiểm chứng các giả thiết mà tôi từng đặt ra, hoặc tìm ra hướng đi tốt hơn cho
  sustainability", together with residents who help define the problem, shape the agent and judge the result.
- **Change**: the "Next" card now says what the author wants to learn (deeper research), what for (test the hypotheses or find a better direction) and with whom. One matching sentence in "What I want
  to study next".
- **Sizes corrected**: the "At a glance" cards (v0.6.26) took the Light path past 40 KB, so "under 40 KB" became "about 40 KB" and the pouch says 41 KB.
  Measured (gzip server, `encodedDataLength`, slow scroll): Light path 41 KB; Explorer 1,028 KB then 1,641 KB (390x844 @2x), 1,192 KB then 1,845 KB (1376x768).

### 2026-12-23 · v0.6.30 · "Next": learn first, then bring it home
- **Owner's decision**: not "start in Vietnam", but learn and practise first, then return to Vietnam with that experience. The "Next" card has the wording the
  owner approved; the Hai-Lin page no longer says where the next study begins. The second paragraph of "What I want to study next" is still being discussed.
- Cost: text only.

### 2026-12-23 · v0.6.31 · A shorter "Next" card
- **Owner's words**: "nội dung Next đang bị dài, không được súc tích như các cột mốc trước đó". Cut from 52 to 30 words, from the owner's own draft.
- Cost: text only.

### 2026-12-23 · v0.6.32 · "What I want to study next" is a short bridge
- **Owner's decision**: the study plan belongs in the motivation video, not in the portfolio. The section keeps the Taijiang paragraph and one closing line. The Cát Tiên plan moves to the video and interview; what is still to learn stays in "How my work fits AISS".
- Owner's wording: "the key I have been looking for" replaces "the key I am missing".
- Cost: text only, shorter.
