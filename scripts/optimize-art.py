"""Optimise art-src/ (owner-supplied, AI-generated, see AGENTS.md) into public/art/.

Run: python3 -I scripts/optimize-art.py [art-src-dir]
- splits contact sheets into cells by alpha projection, trims, resizes to display size @1.5-2x
- builds sprite strips for frame animations (feet anchored bottom-centre)
- removes the checkerboard that was baked into B02 (no real alpha)
- writes WebP (and AVIF when smaller by >15%); prints a size report for BUILD_LOG
Source files are never modified or deployed.
"""
import hashlib
import json
import os
import sys

import numpy as np
from PIL import Image, ImageFilter

SRC = sys.argv[1] if len(sys.argv) > 1 else "art-src"
OUT = "public/art"
os.makedirs(OUT, exist_ok=True)
report = {}


def load(name):
    return Image.open(os.path.join(SRC, name)).convert("RGBA")


def strip_checker(im):
    a = np.asarray(im.convert("RGB")).astype(int)
    mx, mn = a.max(2), a.min(2)
    neutral = (mx - mn) <= 4
    v = mx
    kill = neutral & ((v >= 248) | ((v >= 210) & (v <= 228)))
    alpha = np.where(kill, 0, 255).astype(np.uint8)
    am = Image.fromarray(alpha).filter(ImageFilter.MinFilter(3))  # shave halo
    out = im.convert("RGB").convert("RGBA")
    out.putalpha(am)
    return out


def bbox(im, thr=10):
    al = np.asarray(im.getchannel("A"))
    ys, xs = np.where(al > thr)
    if len(xs) == 0:
        return (0, 0, im.width, im.height)
    return (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)


def trim(im, pad=0):
    b = bbox(im)
    return im.crop((max(b[0] - pad, 0), max(b[1] - pad, 0), min(b[2] + pad, im.width), min(b[3] + pad, im.height)))


def runs(proj, gap):
    """indices of contiguous non-empty runs, merging gaps shorter than `gap`."""
    idx = np.where(proj)[0]
    if len(idx) == 0:
        return []
    out, s, p = [], idx[0], idx[0]
    for i in idx[1:]:
        if i - p > gap:
            out.append((s, p + 1))
            s = i
        p = i
    out.append((s, p + 1))
    return out


def cells(im, expect=None, gap_frac=0.012, thr=10):
    al = np.asarray(im.getchannel("A")) > thr
    out = []
    for (y0, y1) in runs(al.any(1), max(int(im.height * gap_frac), 3)):
        row = al[y0:y1]
        for (x0, x1) in runs(row.any(0), max(int(im.width * gap_frac), 3)):
            out.append(im.crop((x0, y0, x1, y1)))
    if expect is not None and len(out) != expect:
        print(f"  WARN expected {expect} cells, found {len(out)}", file=sys.stderr)
    return out


def grid_cells(im, cols, thr=10):
    """rows by alpha projection, columns as equal slices (for glyphs made of separate strokes)."""
    al = np.asarray(im.getchannel("A")) > thr
    out = []
    for (y0, y1) in runs(al.any(1), max(int(im.height * 0.012), 3)):
        w = im.width / cols
        for c in range(cols):
            out.append(trim(im.crop((int(c * w), y0, int((c + 1) * w), y1))))
    return out


def fit(im, w=None, h=None, box=None):
    if box:
        s = min(box[0] / im.width, box[1] / im.height)
    elif w:
        s = w / im.width
    else:
        s = h / im.height
    return im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.LANCZOS)


def save(im, name, q=80, flat=False):
    p = os.path.join(OUT, name + ".webp")
    im.save(p, "WEBP", quality=q, method=6, exact=False)
    size = os.path.getsize(p)
    pa = os.path.join(OUT, name + ".avif")
    im.save(pa, "AVIF", quality=max(q - 15, 40), speed=6)
    sa = os.path.getsize(pa)
    if sa < size * 0.85:
        report[name] = {"webp": size, "avif": sa, "use": "avif", "w": im.width, "h": im.height}
        os.remove(p)  # only the smaller format is deployed
    else:
        os.remove(pa)
        report[name] = {"webp": size, "use": "webp", "w": im.width, "h": im.height}


def sprite(frames, name, box, q=80):
    """frames share one scale and a bottom-centre anchor; returns horizontal strip."""
    mw = max(f.width for f in frames)
    mh = max(f.height for f in frames)
    s = min(box[0] / mw, box[1] / mh)
    fr = [f.resize((max(1, round(f.width * s)), max(1, round(f.height * s))), Image.LANCZOS) for f in frames]
    cw = max(f.width for f in fr)
    ch = max(f.height for f in fr)
    sheet = Image.new("RGBA", (cw * len(fr), ch), (0, 0, 0, 0))
    for i, f in enumerate(fr):
        sheet.alpha_composite(f, (i * cw + (cw - f.width) // 2, ch - f.height))
    save(sheet, name, q)
    if name in report:
        report[name].update({"frames": len(fr), "frame_w": cw, "frame_h": ch})


def cell_files(im, name, n, box, q=80, expect=None):
    cs = cells(im, expect=expect or n)
    for i, c in enumerate(cs[:n]):
        save(fit(trim(c), box=box), f"{name}-{i + 1}", q)


# The pinwheel on the skyline turns (4-fold symmetric head, rotated in 22.5 degree steps). It is cut out of the delivered D10
# so no new art is needed: the head becomes a 4-frame strip, the stem stays in the base skyline. Guarded by the file hash,
# because the hub position below is measured on this exact D10; a re-drawn skyline skips the step (and keeps its static pinwheel).
PIN = {"sha": "642722fad948", "hub": (1372.5, 421.9), "half": 54, "canvas": 72, "stem_from": 22, "stem_half": 5, "stem_half_low": 9, "stem_low_from": 30, "stem_dx": 1}


def split_pinwheel(im):
    digest = hashlib.sha1(open(os.path.join(SRC, "D10.png"), "rb").read()).hexdigest()[:12]
    if digest != PIN["sha"]:
        print("  NOTE D10 differs from the measured one: the pinwheel stays static", file=sys.stderr)
        return None
    hx, hy = PIN["hub"]
    ix, iy, r = round(hx), round(hy), PIN["half"]
    a = np.array(im)
    yy, xx = np.mgrid[0 : im.height, 0 : im.width]
    box = (abs(xx - ix) <= r) & (abs(yy - iy) <= r)
    half = np.where(yy - iy < PIN["stem_low_from"], PIN["stem_half"], PIN["stem_half_low"])  # the stem is wider apart from the petals lower down
    stem = (abs(xx - (ix + PIN["stem_dx"])) <= half) & (yy >= iy + PIN["stem_from"])
    head_mask = box & ~stem
    head = np.where(head_mask[..., None], a, 0).astype(np.uint8)
    base = a.copy()
    base[head_mask, 3] = 0
    cv = PIN["canvas"]  # petals swing out to about 1.4x their resting reach when turned by 45 degrees, so the frames get a larger canvas
    head_im = Image.new("RGBA", (2 * cv, 2 * cv), (0, 0, 0, 0))
    head_im.paste(Image.fromarray(head).crop((ix - r, iy - r, ix + r, iy + r)), (cv - r, cv - r))
    hub = (cv + hx - ix, cv + hy - iy)
    frames = [head_im.rotate(-22.5 * k, resample=Image.BICUBIC, center=hub) if k else head_im for k in range(4)]
    return Image.fromarray(base), frames


def main():
    only = os.environ.get("ONLY")  # e.g. ONLY=d01,skyline : cheap partial run (manifest is merged, not replaced)
    if only:
        wanted = set(only.split(","))
        global save
        _save = save
        def save(im, name, q=80, flat=False):
            if name in wanted or name.rsplit("-", 1)[0] in wanted:
                _save(im, name, q, flat)
    # gate cards (3 modes)
    cell_files(load("B01.png"), "gate", 3, (320, 320))
    # reviewer header tree (checkerboard removed)
    save(fit(trim(strip_checker(load("B02.png"))), w=900), "tree", 80)
    # bot sprites
    sprite(cells(load("C02.png"), 4), "bot-idle", (320, 320))
    sprite(cells(load("C03.png"), 4), "bot-walk", (180, 216))
    sprite(cells(load("C05.png"), 6), "bot-faces", (180, 216), q=66)
    save(fit(trim(load("C06.png")), box=(320, 320)), "bot-sleep", 80)
    # icons
    sprite(grid_cells(load("G02.png"), 3), "icons", (64, 64))
    sprite(cells(load("G03.png"), 3), "sparkles", (56, 56))
    sprite(cells(load("G04.png"), 3), "hint", (96, 128))
    # canopy
    for n in ("D01", "D02", "D03", "D09"):
        save(fit(load(n + ".png"), w=1600), n.lower(), 78)
        save(fit(load(n + ".png"), w=800), n.lower() + "-s", 76)  # mobile variant (srcset)
    cell_files(load("D04.png"), "cloud", 3, (600, 280))
    cell_files(load("D08.png"), "leaf", 3, (96, 96))
    save(fit(trim(load("D05.png")), box=(300, 300)), "sun", 80)
    cell_files(load("D07.png"), "storm", 2, (720, 360))
    d10 = load("D10.png")
    # the weather variants share one canvas with D10 (same crop), so they stack exactly in the page; the box is the union of what each draws
    variants = [(fn, nm) for fn, nm in (("J01.png", "skyline-rain"), ("J02.png", "skyline-dry")) if os.path.exists(os.path.join(SRC, fn))]
    vim = {nm: load(fn) for fn, nm in variants}
    boxes = [bbox(d10)] + [bbox(v) for v in vim.values()]
    bb = (min(b[0] for b in boxes), min(b[1] for b in boxes), max(b[2] for b in boxes), max(b[3] for b in boxes))
    cut = split_pinwheel(d10)
    base = cut[0] if cut else d10
    sky = base.crop(bb)
    save(fit(sky, w=1800), "skyline", 80)
    save(fit(sky, w=800), "skyline-s", 78)
    if cut:
        k = 1800 / sky.width
        fw = round(cut[1][0].width * k)
        sprite(cut[1], "fx-pinwheel", (fw, fw))
        if "fx-pinwheel" in report:  # where the head sits, as fractions of the skyline, so the page never hand-types it
            report["fx-pinwheel"].update({"cx": round((PIN["hub"][0] - bb[0]) / sky.width, 4), "cy": round((PIN["hub"][1] - bb[1]) / sky.height, 4), "wpct": round(fw / 1800 * 100, 2)})
    for nm, v in vim.items():
        vc = v.crop(bb)
        save(fit(vc, w=1800), nm, 80)
        save(fit(vc, w=800), nm + "-s", 78)
    # J03-J06 arrive as a wide canvas with 4 equal cells; cut the cells, then crop every frame to the union of what is drawn,
    # so all frames keep the same size and the same anchor. Display width in px (x1.5 for the export) sets the size.
    for fn, nm, n, wpx in (("J03.png", "fx-birds", 4, 162), ("J04.png", "fx-ripple", 4, 126), ("J05.png", "fx-dust", 4, 162), ("J06.png", "fx-butterflies", 4, 90)):
        if os.path.exists(os.path.join(SRC, fn)):
            im = load(fn)
            cw = im.width // n
            fr = [im.crop((i * cw, 0, (i + 1) * cw, im.height)) for i in range(n)]
            bbs = [bbox(f) for f in fr]
            u = (min(b[0] for b in bbs), min(b[1] for b in bbs), max(b[2] for b in bbs), max(b[3] for b in bbs))
            sprite([f.crop(u) for f in fr], nm, (wpx, 4000))
    # joins between parts of the tree (docs/ART_REQUEST_V2.md part 2)
    if os.path.exists(os.path.join(SRC, "K01.png")):
        save(fit(trim(load("K01.png")), w=1200), "trunk-flare", 78)
    if os.path.exists(os.path.join(SRC, "K04.png")):
        save(fit(trim(load("K04.png")), w=900), "light-shafts", 72)
    if os.path.exists(os.path.join(SRC, "K05.png")):
        sk = trim(load("K05.png"))
        save(fit(sk, w=1800), "canopy-skirt", 78)
        save(fit(sk, w=800), "canopy-skirt-s", 76)
    # trunk and ground
    # E01 widens towards its bottom, so a plain repeat-y shows a step at every seam. The tile is the
    # strip plus its vertical mirror: both ends of the tile are the same row, so the repeat is seamless.
    def mirror_tile(im):
        out = Image.new("RGBA", (im.width, im.height * 2))
        out.paste(im, (0, 0))
        out.paste(im.transpose(Image.FLIP_TOP_BOTTOM), (0, im.height))
        return out
    save(mirror_tile(fit(trim(load("E01.png")), w=480)), "trunk", 76)
    save(mirror_tile(fit(trim(load("E01.png")), w=180)), "trunk-s", 78)  # mobile column is ~56 css px wide
    save(fit(trim(load("E04.png")), w=1800), "ground", 78)
    save(fit(trim(load("E04.png")), w=800), "ground-s", 76)
    # roots
    save(fit(trim(load("F01.png")), h=1400), "root-main", 78)
    cell_files(load("F02.png"), "root-side", 8, (320, 160))
    for nm, fn in (("bloom-a", "F03a.png"), ("bloom-b", "F03b.png")):
        cs = cells(load(fn), 6)
        sprite(cs[:3], nm + "-1", (192, 192))
        sprite(cs[3:], nm + "-2", (192, 192))
    cell_files(load("F04.png"), "weather", 3, (128, 128))
    save(fit(trim(load("F05.png")), box=(96, 96)), "worm", 80)
    # mycelium
    cell_files(load("M01.png"), "node", 6, (128, 128))
    cell_files(load("M02.png"), "lens", 6, (96, 96))
    # vault and seeds
    save(fit(load("H01.png"), w=1600), "vault", 76)
    save(fit(load("H01.png"), w=800), "vault-s", 74)
    cell_files(load("H02.png"), "seed", 8, (128, 192))
    sprite(cells(load("H03.png"), 4), "seed-open", (250, 330))
    # end
    save(fit(trim(load("I01.png")), h=560), "vine", 78)
    save(fit(trim(load("I02.png")), box=(480, 480)), "letter", 80)
    save(fit(trim(load("I03.png")), box=(240, 240)), "cv-leaf", 80)
    cs = cells(load("C08.png"), 3)
    for i, c in enumerate(cs):
        save(fit(trim(c), box=(240, 320)), f"avatar-{i + 1}", 80)
    # share image and favicon
    og = Image.open(os.path.join(SRC, "G05.png")).convert("RGB").resize((1200, 675), Image.LANCZOS).crop((0, 22, 1200, 652))
    og.save(os.path.join(OUT, "og.jpg"), "JPEG", quality=80, optimize=True, progressive=True)
    report["og"] = {"jpg": os.path.getsize(os.path.join(OUT, "og.jpg")), "use": "jpg"}
    g6 = fit(trim(load("G06.png"), pad=20), box=(512, 512))
    sq = Image.new("RGBA", (512, 512), (0, 0, 0, 0))
    sq.alpha_composite(g6, ((512 - g6.width) // 2, (512 - g6.height) // 2))
    sq.resize((180, 180), Image.LANCZOS).save("public/apple-touch-icon.png", optimize=True)
    sq.resize((64, 64), Image.LANCZOS).save("public/favicon.png", optimize=True)

    # rain tile: seamless 400x400 from the delivered drops, wrapped on both axes
    drops = [fit(trim(c), box=(64, 96)) for c in cells(load("D06.png"), 6)]
    rng = np.random.default_rng(7)
    tile = Image.new("RGBA", (400, 400), (0, 0, 0, 0))
    for i in range(14):
        d = drops[i % len(drops)]
        x, y = int(rng.integers(0, 400)), int(rng.integers(0, 400))
        for ox in (-400, 0):
            for oy in (-400, 0):
                tile.paste(d, (x + ox, y + oy), d)
    save(tile, "rain", 80)

    total = sum(v[v["use"]] for v in report.values())
    report["_total_bytes"] = total
    mp = "src/data/art-manifest.json"
    if only and os.path.exists(mp):
        merged = json.load(open(mp)); merged.update(report); report.clear(); report.update(merged)
        report.pop("_total_bytes", None)
    total = sum(v[v["use"]] for v in report.values())
    report["_total_bytes"] = total
    json.dump(report, open(mp, "w"), indent=1, sort_keys=True)
    print(f"{len(report) - 1} assets, total {total / 1024:.0f} KB")


main()
