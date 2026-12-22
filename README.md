# Le Ngoc Thao: portfolio in AI for sustainability (v0)

A small static site (Astro) for an AISS application, offered in two modes (a third, Reviewer, is hidden for now):
**Explorer** (scroll from the canopy to the roots) and **Low-carbon** (text only). Rules: [AGENTS.md](AGENTS.md).
Decisions and measured costs: [BUILD_LOG.md](BUILD_LOG.md) and `src/pages/_design-notes.astro` (private, not built).

```sh
npm install
npm run dev        # local dev server
npm run build      # static output in dist/
npm run art        # optimise art-src/ into public/art (needs Python + Pillow; sources are not committed)
npm run measure    # size, idle CPU, frame pacing, CO2.js estimate -> src/data/measurements.json
scripts/lighthouse.sh   # Lighthouse per page -> src/data/lighthouse.json
```

Content lives in `src/data/profile.yaml`. Items marked `todo` render as visible "Draft" notes.
Each full case study is one Markdown file in `src/projects/` (see `hailin.md` for the allowed syntax). It becomes the Explorer drawer, the page `/projects/<slug>/` and the text-only notes in Low-carbon. To add one: copy the file, set `id` to the matching id in `profile.yaml`, put the photos in `projects/<Name>/visualization`, add a block for the project in `PROJECTS` in `scripts/optimize-photos.py` and run `python3 -I scripts/optimize-photos.py <project>` (the manifest is merged, so other projects are not touched). Photo originals stay out of the deployed site.
Deploy: Vercel (Hobby, free; framework preset Astro, no env vars needed: `VERCEL` makes the base path `/`). The old GitHub Pages workflow was removed because Pages is not used.
Illustrations are AI-generated (Nano Banana 3, prompts by the author) and disclosed in the Credits on the Low-carbon page.

Local preview: install Node.js 22 LTS, then `npm install` once and `npm run dev` (http://localhost:4321/). On Windows, `dev.cmd` does the same and also copes with an older Node earlier in PATH. `npm run build` then `npm run preview` shows the exact production build.
