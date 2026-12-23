---
# One file per project. The Explorer drawer, the page /projects/<slug>/ and the Low-carbon text all render this file.
# Facts and numbers here come from the SOICT 2025 paper and the B.Sc. thesis, through the owner's project draft (3DGS_project_draft.md v2, 2026-12-19), Part B.
# The page reports the paper's results only. Nothing is added by the site. The id is the one of the profile root, so the root gets its "Read the case study" button.
id: soict
slug: 3dgs
kicker: "SOICT 2025 paper (Springer) · B.Sc. thesis"
title: 3DGS
subtitle: Text-driven 3D interior scene generation, from a sentence in English or Vietnamese to a room you can look around in
lede: >-
  My B.Sc. thesis, extended into a paper at SOICT 2025: a pipeline that turns a short text prompt (English or
  Vietnamese) into a 3D interior scene that can be viewed from any angle. I improved how the starting panorama is
  chosen, added depth guidance to 3D Gaussian Splatting, and made the slowest step faster. The results are machine
  scores. No people took part in the evaluation.
tags: [ai]
facts:
  - [When, "2024 – 2025"]
  - [Where, "Faculty of Information Technology, University of Science, VNU-HCM"]
  - [Role, "First and corresponding author; main contributor, working with one teammate"]
  - [Supervisor, "Assoc. Prof. Quoc-Ngoc Ly"]
  - [Team, "Ngoc-Thao Le and Cat-Thanh Hoang-Le"]
  - [Paper, "Text-Driven 3D Interior Scene Generation Using 3D Gaussian Splatting. SOICT 2025, Springer, pp. 97–110. doi:10.1007/978-981-92-2597-2_8"]
  - [Thesis, "Graded 9.8/10, the highest score in the Computer Vision committee at the August 2025 thesis defence session"]
# the short version, in the order AISS asks for: background, contribution, skills needed (and what I did), outcome
brief:
  background: >-
    Making a 3D model of a room usually needs special software and many hours of work. Newer methods can create a 3D room from one sentence, but
    objects are often broken or repeated, surfaces can look rough, and the process is slow. I set out to improve an existing pipeline.
  contribution: "Main author. I designed and ran the experiments, changed the code and wrote the paper. My teammate reviewed related work and helped with the documentation."
  skills:
    - [Generative AI and 3D reconstruction, "Improved how the starting panorama is chosen and added depth guidance to 3D Gaussian Splatting."]
    - [Programming and optimisation, "Rewrote parts of the inpainting code, which made that step 35% faster (122 to 80 seconds)."]
    - [Quantitative evaluation, "Tested the changes on 50 prompts for 34 room types, and reported the score that became worse as well."]
    - [Academic writing, "Wrote the paper as first and corresponding author."]
  outcome: "A peer-reviewed paper at SOICT 2025 (Springer) and a thesis graded 9.8/10. The scores improved, except one (LPIPS). No people took part in the evaluation."
status:
  - { label: Panorama selection (Best-of-N), state: done, note: "Better text match and far fewer broken edges, at a cost in time" }
  - { label: Depth-guided 3D Gaussian Splatting, state: done, note: "Closer to the training views; LPIPS slightly worse" }
  - { label: Faster inpainting step, state: done, note: "122 to 80 seconds" }
  - { label: Peer-reviewed paper, state: done, note: "SOICT 2025, Springer, pp. 97–110" }
  - { label: Evaluation with people, state: none, word: "Not done", note: "All results are machine scores" }
  - { label: Results for English and Vietnamese separately, state: none, word: "Not done", note: "No table splits them" }
hero: hero
figures:
  hero:
    photo: 3dgs-hero
    alt: "A render of an AI-generated spa room from the depth-guided 3D scene: a curved white massage table with a dark base, a purple rug with a grey mat and a cushion, and a wall unit of dark wooden shelves under a softly lit ceiling."
    caption: "A room built by the pipeline, seen from inside the 3D scene. AI-generated room, not a photograph."
    tilt: 1.5
  mismatch:
    photo: 3dgs-mismatch
    wide: true
    alt: "A 360-degree panorama of a bedroom in which the same large bed appears twice, once on the left and once on the right."
    caption: "One-shot generation can repeat objects: this bedroom panorama has two beds. From the thesis. AI-generated room, not a photograph."
    tilt: -0.5
  pipeline:
    photo: 3dgs-pipeline
    zoom: true
    label: "The pipeline diagram"
    openLabel: "Open the diagram at full size"
    alt: "Diagram: a text prompt becomes a selected 360-degree panorama, then several perspective views, and then a 3D scene built with depth-guided Gaussian Splatting."
    caption: "The pipeline: a prompt becomes a selected panorama, then several ordinary views, then a 3D scene. Figure from the paper."
    tilt: 0.4
  panoramas:
    photo: 3dgs-panoramas
    zoom: true
    label: "Three panoramas for each of two prompts"
    openLabel: "Open the comparison at full size"
    alt: "Panoramas of a bedroom (top row, English prompt) and a kitchen (bottom row, Vietnamese prompt) made by three methods, with the prompt under each row. Yellow circles mark broken or repeated objects in the one-shot and Flux2Pano results."
    caption: "One-shot (FastScene), Best-of-N and Flux2Pano for one English and one Vietnamese prompt. Circles mark broken or repeated objects. Figure from the paper. AI-generated rooms, not photographs."
    tilt: -0.4
  spa:
    photo: 3dgs-spa
    wide: true
    alt: "Two renders of a spa room. In the left one, a yellow circle marks a rough dark edge under the massage bed. The right one is smoother there."
    caption: "Baseline on the left, depth-guided on the right. The circle marks a rough edge under the massage bed that is smoother with depth guidance. From the thesis. AI-generated room, not a photograph."
    tilt: 0.4
  playroom:
    photo: 3dgs-playroom
    wide: true
    alt: "Two renders of a playroom. In the left one, a yellow circle marks a distorted green chair and table. In the right one they are more solid, though both renders still show some artefacts."
    caption: "Baseline on the left, depth-guided on the right. The chair and table are more solid with depth guidance, but both renders still show artefacts. From the thesis. AI-generated room, not a photograph."
    tilt: -0.4
  laundry:
    photo: 3dgs-laundry
    wide: true
    alt: "Two renders of a laundry room with stacked washing machines. A yellow circle marks a grainy area on one machine in the left render and on another machine in the right render."
    caption: "Baseline on the left, depth-guided on the right. Here the depth term moves the texture error rather than removing it. From the thesis. AI-generated room, not a photograph."
    tilt: 0.3
  compare:
    video: 3dgs-compare
    poster: 3dgs-compare-poster
    wide: true
    alt: "A silent side-by-side video of a camera moving around a massage table in two 3D reconstructions of the same AI-generated spa room. The left half is labelled Baseline (FastScene), the right half Ours (depth-regularized)."
    caption: "Moving through the generated spa scene: baseline (left) and depth-regularised 3D Gaussian Splatting (right). The two camera paths are similar but not identical. AI-generated room, not a photograph."
    note: "12 seconds, no sound. It starts only when you press play."
    tilt: -0.3
---

## The problem

Making a 3D model of a room usually needs special software and many hours of work. Recent methods can create a 3D room from a sentence, but they still have clear problems. Objects are often broken or repeated in the 360° image that the 3D scene is built from. Surfaces can look rough, and small "floating" pieces appear in empty space. The process is also slow. There was also no shared set of test prompts for indoor scenes, so methods were hard to compare fairly.

@fig mismatch

## My role

I was the main author and did most of the work. I designed and ran the experiments, wrote the code changes, and wrote the paper. My teammate, Cat-Thanh Hoang-Le, reviewed related work and background and helped me write the documentation. Our supervisor was Assoc. Prof. Quoc-Ngoc Ly.

## Method

The pipeline builds on an existing method, FastScene, and has two stages:

1. **Text to images.** A diffusion model (Diffusion360) creates a 360° panorama from the prompt. The panorama is then turned into many normal "perspective" views, and an inpainting step (PNVI) fills the gaps.
2. **Images to 3D.** The views are used to train a 3D Gaussian Splatting model, which can be rendered in real time from any angle. Real-time rendering is useful for VR scenes, but this project did not include a VR study.

@fig pipeline

I made three changes:

- **Choosing a better panorama (Best-of-N).** Instead of keeping the first panorama, the system creates four with different random seeds. It then keeps the one with the best balance of two scores: how well it matches the text (CLIP score) and how smoothly its edges join (discontinuity score).
- **Depth guidance for 3D Gaussian Splatting.** I added estimated depth maps (Depth Anything V2) as an extra training signal, so the model keeps walls, floors and furniture in the right place.
- **A faster inpainting step.** I rewrote parts of the PNVI code, with caching, mixed-precision inference, tighter loops and simpler file input and output.

To test the system, we wrote 50 prompts in both English and Vietnamese, covering 34 room types, from living rooms to mudrooms.

## What I found

### Panorama choice

Best-of-N matched the text better (CLIP 55.69 to 60.03) and had far fewer broken edges (discontinuity 111.48 to 45.24). It also beat a newer model, Flux2Pano, on both scores. The cost is time: this step went from 3.1 to 19.1 seconds.

@fig panoramas

### Speed

The inpainting step went from 122 to 80 seconds (35% faster). This saving offsets the extra time that Best-of-N adds.

### Depth guidance

Rendered views were closer to the training views (PSNR 26.42 to 27.43 dB; SSIM 0.878 to 0.897), and surfaces looked smoother, with fewer floating pieces. However, LPIPS became worse (0.151 to 0.165). In some scenes, such as the laundry room, the depth term moved texture errors to another place instead of removing them.

@fig spa

@fig playroom

@fig laundry

@fig compare

### What the scores do and do not show

These scores compare the 3D model with the same images it was trained on, which the pipeline itself created. They show that the 3D model is more faithful to its input. They do not show that the rooms look more real to people. We also did not report results separately for English and Vietnamese prompts, so I cannot say that the system works equally well in both languages.

## Reflection

This project taught me how to run a fair experiment: start from a clear baseline, change one part at a time, and report the results that go against you as well as the ones that support you. It also showed me what is missing. I can say that the system scores better, but no person ever looked at these rooms and told me whether they were useful, believable or easy to change. I hoped the tool could help non-experts picture a space, but I never tested that hope.

The trade-off in Best-of-N also stayed with me. Better quality cost more GPU time, and I had to recover that time somewhere else. When I now think about AI for sustainable societies, I see the same question at a bigger scale: who gains from a better model, and what does it cost to run?

My current work moves in this direction. In the Hai-Lin VR study I use the same skills in 3D and generative AI, but I now measure how people respond, not only how the model performs.

## Credits and sources

:::refs
- Le, N.-T., Hoang-Le, C.-T. and Ly, Q.-N. Text-Driven 3D Interior Scene Generation Using 3D Gaussian Splatting. SOICT 2025, Springer, pp. 97–110. [doi:10.1007/978-981-92-2597-2_8](https://doi.org/10.1007/978-981-92-2597-2_8)
:::

**Credits.** Ngoc-Thao Le (first and corresponding author), Cat-Thanh Hoang-Le, and Quoc-Ngoc Ly (supervisor). The pipeline builds on FastScene and uses Diffusion360, PNVI and Depth Anything V2. Flux2Pano is the model we compared against.

**Images.** The pipeline diagram and the panorama comparison are figures from the paper. The other pictures are from the thesis. The video was cut from our own screen recordings of the two scenes in a 3D viewer, cropped to the viewer. Every room on this page was generated by AI, and none is a photograph. {{draft: confirm that the publisher allows the two figures from the paper to be shown here}}
