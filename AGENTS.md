# AGENTS.md — project rules for the AISS portfolio site

These rules apply to every contributor (human or agent). They come from the owner's
brief (see `docs/REQUEST.md`, verbatim, Vietnamese). If a rule here and the brief
disagree, the brief wins; update this file.

## North star
One-sentence goal: **TODO (confirmed in Step 1 interview)**. Every design decision
is checked against it. Primary reader: an AISS professor with little time.

## Working principles
1. Goal first. Check decisions against the one-sentence goal.
2. Borrow the *feeling* of references, never their code, assets, images or text.
3. Every motion must have a job (content or navigation). If it can't say what it serves, cut it.
4. Ship early: a running build and a preview deploy from the first milestone.
5. Measure before fixing (bytes, CPU, dropped frames, Lighthouse). Do not guess.
6. If something fights Chrome, Safari or Firefox for too long, drop it. Big ideas go on their own branch.
7. Never invent content about the owner (projects, numbers, awards, quotes). Use a visible `TODO:` placeholder and ask.
8. No greenwashing: only claim what was measured or actually done.

Language: site content English by default; code, file names, commit messages in English.

## Motion rules (mandatory)
1. Motion only for: interaction feedback / state, wayfinding and depth while scrolling, storytelling through the companion bot and weather. No infinite decorative loops.
2. Frame animation: 3–6 frames per cycle, 6–8 fps, CSS `steps()` on a sprite sheet. Loops are finite (stop after a few cycles or ≤ 5 s) or run only while in view / being interacted with.
3. Animate only `transform` and `opacity`. Never animate layout (top/left/width/height). No blur, shadow, filter or mix-blend on moving layers. Use `will-change` sparingly.
4. Scroll effects: CSS scroll-driven animations (`animation-timeline`) with an IntersectionObserver fallback. No scroll-jacking, no smooth-scroll libraries.
5. No autoplay video/GIF/Lottie. No idle `requestAnimationFrame` loops. Pause when the tab is hidden or the element is off-screen.
6. One page-wide "Pause motion" control, keyboard operable. Under `prefers-reduced-motion`, show static frames and disable parallax. Verify WCAG 2.2.2 and 2.3.3.
7. Sound is off by default and plays only after the user turns it on.
8. At most ~3 animated elements on screen at once.

## Technical rules
- Static site (Astro or 11ty; choice and reason recorded in BUILD_LOG), light TypeScript, CSS. No Three.js, WebGL or physics engines.
- Content lives in data (Markdown/YAML) with a changelog.
- Fonts: one handwritten display font (WOFF2, subset incl. Vietnamese) + system font for body. Self-hosted.
- No trackers, cookies or third-party CDNs. Check green hosting (Green Web Foundation).
- Budgets (measure, then propose changes with reasons): entry page ≤ ~500 KB transferred; JS ≤ ~50 KB gzip; full Explorer lazy-loaded by scroll, total ≤ ~3 MB; CPU ~0 when no animation runs.
- Tools: Playwright (screenshots, tests), CO2.js (gCO₂e per SWDM v4), Chrome DevTools (Performance, Paint flashing, FPS meter).
- Art: the owner decided (2026-12-15) to use AI-generated illustration (ChatGPT, corrected by the owner on 2026-12-22; prompts written by the owner, then selected and post-processed). This replaces the original "no AI art" rule and comes with a duty to disclose: the Credits on Low-carbon must name the tool, say the prompts were the owner's, and describe the selection and post-processing; never present the art as hand-drawn. Still no tracing or redrawing of third-party reference images, and no third-party artwork fed into the generator. Memory-window scenes (H04) are used only if they match real events. Sources in `/art-src` (never deployed). One shared tileable paper-grain texture (made by code). Full credits.
- Persistence: mode choice in `localStorage`, always inside `try/catch`.

## Sustainable HCI and accessibility (non-negotiable)
- WCAG 2.2 AA: contrast, full keyboard navigation, visible focus, alt text and text alternatives for illustrations, touch targets ≥ 44 px, mobile-first (test at ~375 px, no horizontal scroll).
- Two modes, Explorer and Low-carbon; each shows all five projects. On the site, Low-carbon is called "Light path" (owner, 2026-12-22); the address stays `/low-carbon/`. Reviewer mode is hidden for now (owner, 2026-12-22; `src/pages/_reviewer.astro` says how to bring it back). Low-carbon is the semantic HTML version that works without JS or animation.
- Use the W3C WSG checklist for UX design, media, animation, hosting; record each item as done / partial / not done.
- Sustainable Interaction Design (Blevis 2007): reuse and renewal (content as data, changelog) and explain the resource impact of the design itself.
- Targets: Lighthouse mobile ≥ 90 for Performance and Accessibility; also test with 4× CPU throttling.

## Design notes page (private since 2026-12-22)
Owner's decision, on a mentor's advice: the notes are not public. `src/pages/_design-notes.astro` is not built. The public site keeps only a short
"Why there is a low-carbon version" with its sources, and the credits, on Low-carbon. The list below applies to the private notes.
1. "Informed by": Blevis (2007) Sustainable Interaction Design; W3C Web Sustainability Guidelines (state clearly: a Draft Note, not a W3C Recommendation); WCAG 2.2; Sustainable Web Design Model v4. Say "informed by", never "compliant with" draft documents.
2. Real measurements: size per mode; gCO₂e per view (state it is an estimate from transferred bytes and does not fully reflect CPU/GPU); CPU/frame results; Lighthouse scores.
3. Decision and trade-off table: feature, measured cost, why kept, alternatives dropped.
4. Limitations: what is not done or not measured.
5. Credits: inspirations, libraries, fonts, artist(s), licences.
All numbers come from BUILD_LOG.md and real measurements, never estimates filled in by hand.

## Portfolio criteria (AISS)
- Up to 5 works. Every file in `src/projects/` has a `brief:` with background, contribution, skills (each with what the author did) and outcome; it must be understandable on its own. Order of the works: `works` in `src/lib/project.ts`.
- After the portfolio is submitted, do not change the published site until the committee has decided: the rules say an updated page leads to rejection.

## Logging
Every design decision goes into `BUILD_LOG.md`: change, reason, measured cost (KB, CPU).

## Milestones
M0 interview, brief, tools, repo, ART BRIEF · M1 shell + tokens + 3-mode gate + Reviewer, deployed ·
M2 Explorer canopy/trunk/roots placeholders + scroll effects · M3 mycelium + seed bank + bot + case studies ·
M4 real art, frame animation, budget fixes · M5 a11y, perf, cross-browser, Design notes, launch, README.
Each milestone: preview deploy, mobile + desktop screenshots, real numbers; then a 3-line summary,
what is NOT done or doubtful, and ask the owner what to change. Treat each owner reply as a bug report.
