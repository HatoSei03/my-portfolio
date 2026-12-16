# Art request v2: living skyline and softer joins

Status: the site already works without any of this. Every asset below is optional and is picked up automatically
(skyline variants and overlays) or wired in a few minutes after delivery (joins). Nothing here is a placeholder on the live site.

## Status (2026-12-16)

Delivered and in use: J01 (`skyline-rain`), J02 (`skyline-dry`), J03 (`fx-birds`), J04 (`fx-ripple`), J05 (`fx-dust`), J06 (`fx-butterflies`),
K01 (`trunk-flare`, wide screens), K04 (`light-shafts`), K05 (`canopy-skirt`). K02 (`root-tips`) and K03 (`vault-roof`) are on hold while the owner
decides whether the mushroom network stays. `art-src/skyline-rain.png` is an earlier try and is not used (J01 is).
The skyline variants share one crop with D10 so they stack exactly; J03-J06 are cut into 4 equal cells and cropped to a common box.

## Cách dùng (Vietnamese, short)

1. Tạo tranh bằng Nano Banana (hoặc công cụ bạn đang dùng), gắn kèm ảnh tham chiếu ghi ở mỗi mục.
2. Dán **Common style block** ở dưới vào đầu mỗi prompt, rồi dán prompt riêng của asset.
3. Xuất PNG trong suốt, đặt đúng tên file (ví dụ `J01.png`) vào thư mục `art-src/` rồi báo mình. Mình chạy pipeline, kiểm tra kích thước và đưa vào web.
4. Làm theo thứ tự: **J01, J02** (đổi skyline theo thời tiết) → **J03, J04, J05** (chuyển động) → **K01-K03** (chỗ nối giữa các khu). J06, K04, K05 là tuỳ chọn.
5. Chong chóng trên skyline đã quay được từ tranh D10 có sẵn, bạn **không** cần vẽ thêm.

## Common style block (paste at the top of every prompt)

> Hand-drawn gouache / wax-crayon look, flat colour fills with a little paper grain, slightly wobbly dark-brown outline
> (about 2-3 px at display size, #3F2A20), no gradients, no glow, no blur, no soft shadows, no text or letters.
> Palette only: light leaf #A9C27E, olive #5E7F3A, forest #2F5D3A, paper cream #F4ECD8, cheek pink #F2B8A8, mustard #D9A93B,
> earth brown #6B4A38, deep brown #3F2A20, vault teal #23403A, navy #3A3A66, plus the muted blue-greys already used in the skyline
> (#4F6F86, #3C4A78). At most 16 flat colours. Transparent background (real alpha, no checkerboard, no white box). sRGB PNG.
> Warm, calm, curious mood. Same drawing style as the reference image.

Reference images to attach to every request: `art-src/refs/anchor.png` (style) and, where named below, `art-src/D10.png`.

## Part 1: skyline that follows the weather

The skyline (D10, 2172 x 724 px) is shown below the hero. The weather buttons (Sunny, Rain, Dry spell) change the sky; the skyline
should change with them. Today the code tints D10 blue or amber as a stand-in. Delivering J01 and J02 replaces the tint automatically.

### J01 `skyline-rain` (priority 1)
Canvas: exactly 2172 x 724 px, same framing as D10. Attach D10 as the layout reference.

Prompt:
> Redraw the attached green-city skyline illustration with exactly the same silhouette, building shapes, positions, leaf ring above
> the central tower and canvas size, but in rainy weather. Buildings in cooler blue-grey tones (#4F6F86 and #3C4A78 for shaded walls,
> cream walls slightly greyer). Windows glow warm mustard yellow (#D9A93B) because it is dim. Roof gardens look fresh and saturated.
> Add rainwater-collecting details: leaf-shaped gutters, small barrels under downspouts, a few puddles along the base line.
> The pinwheel flower on the right turns its petals slightly downward. Do not draw rain streaks, clouds or sky: the page adds those.
> Transparent background. [Common style block]

### J02 `skyline-dry` (priority 1)
Canvas: exactly 2172 x 724 px, same framing as D10.

Prompt:
> Redraw the attached green-city skyline illustration with exactly the same silhouette, building shapes, positions, leaf ring and
> canvas size, but during a dry spell. Walls in warm sand and ochre, rooftop plants yellow-olive and a little wilted, the leaf ring
> in drier greens and mustard. Add drought-smart details: cream shade sails over terraces, a round water tank, solar panels on two
> roofs, cracked pale-brown ground along the base line, a few small drought-tolerant plants. Do not draw sky, sun, haze or heat shimmer.
> Transparent background. [Common style block]

### J03 `fx-birds` (priority 2): sunny weather
Sprite strip, 4 frames in one row (4 x 1), every frame the same size 320 x 160 px, birds facing right, bottom-centre anchored.
The code flies it across the sky once (5 s) when the skyline comes into view, and again when the visitor presses Sunny.

Prompt:
> A sprite strip of 4 equal frames side by side on one transparent canvas (1280 x 160 px). In every frame, the same small flock of
> three simple birds (swallow-like, cream body, brown wing tips) flying to the right, with wings up, level, down, level, so the strip loops.
> Same size and same position in each frame, only the wings change. No ground, no sky. [Common style block]

### J04 `fx-ripple` (priority 2): rain
Sprite strip 4 x 1, each frame 240 x 120 px, ripple centred. Two of them sit on the puddles along the base of the skyline.

Prompt:
> A sprite strip of 4 equal frames side by side (960 x 120 px) showing one raindrop ripple on a puddle seen from a low angle:
> frame 1 a tiny ring, frame 2 a wider ring, frame 3 two thin rings, frame 4 almost gone. Blue-grey outline (#3C4A78), cream
> highlights, flat colour, centred in each frame, transparent background. [Common style block]

### J05 `fx-dust` (priority 2): dry spell
Sprite strip 4 x 1, each frame 280 x 200 px. Rolls along the ground line once (5 s) when Dry spell is chosen.

Prompt:
> A sprite strip of 4 equal frames side by side (1120 x 200 px) of a small round tumbleweed of dry twigs rolling to the right with a
> tiny puff of sand behind it. The tumbleweed rotates a quarter turn per frame so the strip loops. Earth brown and mustard, flat colour,
> same size and position in every frame, transparent background. [Common style block]

### J06 `fx-butterflies` (optional): sunny weather
Sprite strip 4 x 1, each frame 240 x 180 px.

Prompt:
> A sprite strip of 4 equal frames side by side (960 x 180 px): two small butterflies (one pink #F2B8A8, one mustard #D9A93B,
> brown outline) fluttering close together, wings open, half, closed, half. Same size and position in each frame, transparent
> background. [Common style block]

## Part 2: softer joins between the parts of the tree

Today the joins are made with CSS (colour blends, a trunk that sinks into the grass). These pieces would replace the blends with
drawn overlaps. They are wired after delivery, and each is independent, so deliver any subset.

### K01 `trunk-flare` (priority 3): trunk meets ground
Canvas 1800 x 420 px, transparent. The bottom of a huge trunk widening into buttress roots that grip the grass line, tufts of
clover on both sides. The trunk part is centred and about 540 px wide at the top edge, where it must match the width and colour of
the existing trunk (E01); the top 40 px must be plain trunk so it can be overlapped seamlessly. Attach E01 and E04 as references.

Prompt:
> The base of the giant tree trunk from the attached reference, widening into 3 buttress roots that dive into the grass; moss on one
> side, clover and grass tufts around it, a little exposed soil. Top edge is plain bark. Wide landscape composition on a transparent
> background. [Common style block]

### K02 `root-tips` (priority 3): roots meet the mushroom network
Canvas 1800 x 300 px, transparent. Fine root tips and hairs hanging down from the top edge (the top edge is flat deep brown #3F2A20
for the first 30 px so it can be overlapped on the roots section), tips thinning into pale threads, with 3 tiny glowing white
thread ends (flat mustard dots) where they meet fungus. Mushroom-network palette (teal #23403A behind, cream threads).

Prompt:
> A wide strip of tree-root tips growing downward from a flat deep-brown top edge, thick brown roots splitting into pale thread-like
> hairs, a few thread ends tipped with tiny mustard dots, transparent background below. Hand-drawn, flat colour. [Common style block]

### K03 `vault-roof` (priority 3): mushroom network meets the seed vault
Canvas 1800 x 260 px, transparent. Hanging roots, two small teal-lit mushroom caps and a few dangling seed pods (closed, brown) along
the ceiling of a cave; top edge flat teal #23403A for the first 30 px. Attach H01 (vault scene) as the colour reference.

Prompt:
> The ceiling of an underground seed cave seen from inside: flat teal top edge, thin roots hanging down, two small glowing mushrooms
> growing sideways from the ceiling, three closed brown seed pods dangling on threads. Warm mustard light dots. Transparent
> background below the hanging parts. [Common style block]

### K04 `light-shafts` (optional): canopy to trunk
Canvas 1200 x 900 px, transparent. Four or five flat, slightly skewed light wedges in paper cream #F4ECD8 (solid fill, the page
sets the opacity to 20-30%), widening downward, with tiny dust-dots. No gradients.

Prompt:
> Four flat cream-coloured wedges of sunlight shining down through leaves, each slightly different in width, with a few tiny
> floating dust specks, on a transparent background. Solid flat fills only, no gradients and no glow. [Common style block]

### K05 `canopy-skirt` (optional): hero to trunk
Canvas 1800 x 260 px, transparent. A hanging fringe of leaves and two vine tips that overlaps the top of the trunk section, using the
same leaf shapes and greens as the canopy layers (D01-D03). Top edge plain leaf mass.

Prompt:
> The lower edge of a tree canopy seen from below: a wavy fringe of leaves in light leaf and olive green with a few hanging vine
> tips, plain leafy mass along the top edge, transparent background beneath. [Common style block]

## Technical checklist (for the pipeline, not for the prompt)

| File | Display size | Format | Frames | Used as |
|---|---|---|---|---|
| J01.png | up to 1200 px wide | transparent PNG 2172 x 724 | 1 | `skyline-rain`, replaces the blue tint |
| J02.png | up to 1200 px wide | transparent PNG 2172 x 724 | 1 | `skyline-dry`, replaces the amber tint |
| J03.png | about 108 px wide | strip 4 x 1, 320 x 160 per frame | 4 | `fx-birds`, sun only |
| J04.png | about 84 px wide | strip 4 x 1, 240 x 120 per frame | 4 | `fx-ripple`, rain only |
| J05.png | about 108 px wide | strip 4 x 1, 280 x 200 per frame | 4 | `fx-dust`, dry only |
| J06.png | about 60 px wide | strip 4 x 1, 240 x 180 per frame | 4 | `fx-butterflies`, sun only |
| K01-K05 | full width | transparent PNG, sizes above | 1 | wired after delivery |

Rules the animation follows (same as `AGENTS.md`): frame animation uses `steps()`; each overlay plays at most 5 s and only after the
skyline is in view or the weather button is pressed; only `transform` and `opacity` are animated; Pause motion and
`prefers-reduced-motion` show the still first frame. Each frame strip is kept under about 25 KB after conversion.

Before sending, check: every frame is the same size, the subject sits in the same place in each frame, the background is truly
transparent, and there is no text in the image. If a result is close but not right, send it anyway with a note: I can crop, align
and recolour in the pipeline.
