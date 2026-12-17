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
