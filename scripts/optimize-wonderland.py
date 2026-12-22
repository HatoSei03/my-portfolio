"""Optimise the "Thao in Wonderland" art (art-src/wonderland, owner-supplied, AI-generated, see AGENTS.md) into public/art/wl/.

Run: python3 -I scripts/optimize-wonderland.py [path/to/art-src/wonderland]
- the sheets are split into cells by alpha projection (see Art-brief-wonderland.md for what each sheet holds)
- frame animations become horizontal strips with a bottom-centre anchor, all frames at one scale
- writes WebP (or AVIF when smaller by >15%), PNG cursors, the share image and the favicon
- writes src/data/wl-manifest.json (sizes, frame counts), which src/lib/art.ts reads
The source files are never modified and are not deployed (they stay on the owner's machine).
"""
import json
import os
import sys

import numpy as np
from PIL import Image, ImageFilter

SRC = sys.argv[1] if len(sys.argv) > 1 else "art-src/wonderland"
OUT = "public/art/wl"
os.makedirs(OUT, exist_ok=True)
report = {}


def load(name):
    p = os.path.join(SRC, name)
    if not os.path.exists(p):  # the owner's file names are not always the same case
        p = os.path.join(SRC, name.lower())
    im = Image.open(p).convert("RGBA")
    # the generator leaves a faint tinted haze (alpha 1-23) where the sheet should be clear; stacked layers turn it into a pink veil
    a = np.array(im)
    a[a[..., 3] < 24] = 0
    return Image.fromarray(a)


def bbox(im, thr=10):
    al = np.asarray(im.getchannel("A"))
    ys, xs = np.where(al > thr)
    if len(xs) == 0:
        return (0, 0, im.width, im.height)
    return (int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1)


def trim(im):
    return im.crop(bbox(im))


def runs(proj, gap):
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


def cells(im, thr=10):
    """row-major list of the separate drawings on a sheet"""
    al = np.asarray(im.getchannel("A")) > thr
    out = []
    for (y0, y1) in runs(al.any(1), max(int(im.height * 0.012), 3)):
        for (x0, x1) in runs(al[y0:y1].any(0), max(int(im.width * 0.012), 3)):
            out.append(trim(im.crop((x0, y0, x1, y1))))
    return out


def split_touching(im, n, thr=10):
    """n drawings in one row whose sticker borders touch: cut at the n-1 emptiest columns near equal spacing"""
    al = (np.asarray(im.getchannel("A")) > thr).sum(0).astype(float)
    cuts, w = [0], im.width
    for k in range(1, n):
        c = int(w * k / n)
        lo, hi = max(c - w // (3 * n), 1), min(c + w // (3 * n), w - 1)
        cuts.append(lo + int(np.argmin(al[lo:hi])))
    cuts.append(w)
    return [trim(im.crop((cuts[i], 0, cuts[i + 1], im.height))) for i in range(n)]


def fit(im, w=None, h=None, box=None):
    if box:
        s = min(box[0] / im.width, box[1] / im.height)
    elif w:
        s = w / im.width
    else:
        s = h / im.height
    return im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.LANCZOS)


def save(im, name, q=80):
    p = os.path.join(OUT, name + ".webp")
    im.save(p, "WEBP", quality=q, method=6)
    size = os.path.getsize(p)
    pa = os.path.join(OUT, name + ".avif")
    im.save(pa, "AVIF", quality=max(q - 15, 40), speed=6)
    sa = os.path.getsize(pa)
    if sa < size * 0.85:
        os.remove(p)
        report[name] = {"avif": sa, "use": "avif", "w": im.width, "h": im.height}
    else:
        os.remove(pa)
        report[name] = {"webp": size, "use": "webp", "w": im.width, "h": im.height}


def wide(im, name, q=78, crop=None):
    """a scene layer: 1800 px wide, plus an 800 px variant for phones (srcset)"""
    if crop:
        im = im.crop(crop)
    save(fit(im, w=1800), name, q)
    save(fit(im, w=800), name + "-s", q)


def sprite(frames, name, box=None, scale=None, q=80):
    """all frames at one scale, anchored bottom-centre, in one horizontal strip"""
    mw, mh = max(f.width for f in frames), max(f.height for f in frames)
    s = scale if scale else min(box[0] / mw, box[1] / mh)
    fr = [f.resize((max(1, round(f.width * s)), max(1, round(f.height * s))), Image.LANCZOS) for f in frames]
    cw, ch = max(f.width for f in fr), max(f.height for f in fr)
    sheet = Image.new("RGBA", (cw * len(fr), ch), (0, 0, 0, 0))
    for i, f in enumerate(fr):
        sheet.alpha_composite(f, (i * cw + (cw - f.width) // 2, ch - f.height))
    save(sheet, name, q)
    report[name].update({"frames": len(fr), "frame_w": cw, "frame_h": ch})


def mirror(im):
    out = Image.new("RGBA", (im.width, im.height * 2))
    out.paste(im, (0, 0))
    out.paste(im.transpose(Image.FLIP_TOP_BOTTOM), (0, im.height))
    return out


def each(cs, names, box, q=80):
    for c, n in zip(cs, names):
        save(fit(c, box=box), n, q)


def main():
    # shared: clouds (day and night), speech bubbles, sparkles, the seed pouch that measures what the page has loaded
    each(cells(load("G04.png")), [f"cloud-{i}" for i in range(1, 5)], (420, 240))
    each(cells(load("G04n.png")), [f"ncloud-{i}" for i in range(1, 5)], (420, 240))
    each(cells(load("G05.png")), ["bubble-say", "bubble-think"], (600, 300))
    each(cells(load("G06.png")), ["star-1", "star-2", "star-3", "dot-1", "dot-2"], (56, 56))
    each(cells(load("G07.png")), [f"pouch-{i}" for i in range(1, 6)], (112, 112))
    # icons: pause, play, sound on, sound off, light path, close, back to top; then the two cursors
    ic = cells(load("G02.png"))
    each(ic[:7], ["ic-pause", "ic-play", "ic-sound", "ic-mute", "ic-light", "ic-close", "ic-up"], (72, 72))
    for c, n in ((ic[7], "cursor"), (ic[8], "cursor-seed")):
        cur = fit(c, box=(32, 32))
        canvas = Image.new("RGBA", (32, 32), (0, 0, 0, 0))
        canvas.alpha_composite(cur, (0, 0))
        canvas.save(os.path.join(OUT, n + ".png"), optimize=True)
        report[n] = {"png": os.path.getsize(os.path.join(OUT, n + ".png")), "use": "png", "w": 32, "h": 32}

    # 0. the gate: a pop-up book in a pastel morning
    wide(load("B01a.png"), "hills", crop=(0, 255, 1672, 941))
    wide(load("B01b.png"), "meadow", crop=(0, 689, 1672, 941))
    # the tree alone (cut above the hills), to stand up from the book's page like a pop-up
    save(fit(trim(load("B06.png")), box=(420, 420)), "tree")  # B06: the tree as a pop-up with its paper tab
    save(fit(trim(load("K04.png")), box=(320, 320)), "sun")
    save(fit(trim(load("B05a.png")), w=1400), "book", 80)
    save(fit(trim(load("B05a.png")), w=700), "book-s", 78)
    save(fit(trim(load("B05b.png")), h=900), "cover", 80)
    sprite(cells(load("B02.png")), "door-big", box=(420, 540))
    sprite(cells(load("B03.png")), "door-leaf", box=(240, 300))
    each(cells(load("B04.png")), ["sign-1", "sign-2", "ticket"], (560, 240))
    th = cells(load("T02.png"))
    sprite(th, "thao-wave", box=(300, 420))
    bw = cells(load("S02.png"))
    sprite(bw[:4], "bot-wave", box=(200, 220))
    sprite(bw[4:], "bot-pot", box=(200, 220))
    # Seed bot: faces, idle, walk, carry the seed, fall, knock, water; the night version
    sprite(cells(load("S00a.png")), "bot-faces", box=(200, 220), q=74)
    sb = cells(load("S00b.png"))
    sprite(sb[:4], "bot-idle", box=(200, 220))
    sprite(sb[4:], "bot-walk", box=(200, 220))
    sc = cells(load("S04.png"))
    sprite(sc[:4], "bot-carry", box=(200, 220))
    sprite(sc[4:], "bot-fall", box=(200, 220))
    sprite(cells(load("S06.png")), "bot-knock", box=(220, 220))
    sprite(cells(load("S08.png")), "bot-water", box=(300, 220))
    save(fit(trim(load("S10.png")), box=(240, 300)), "bot-night")
    save(fit(trim(load("T03.png")), box=(420, 420)), "thao-sit")
    save(fit(trim(load("T04.png")), box=(300, 420)), "thao-bye")

    # 1. the canopy: three layers that share one canvas so they stack exactly
    for f, n in (("K01a.png", "canopy-back"), ("K01b.png", "canopy-mid"), ("K01c.png", "canopy-front")):
        wide(load(f), n, crop=(0, 0, 1672, 560))
    kb = cells(load("K02.png"))
    each(kb[:3], ["qb-blue", "qb-lilac", "qb-peach"], (200, 200))
    sprite(kb[3:], "qb-pop", box=(220, 220))
    wide(trim(load("K05.png")), "city")

    # 2. the fall: the earth walls (left and right strips), day and night, and the things that float up
    for f, n in (("R01.png", "wall"), ("R01n.png", "nwall")):
        im = load(f)
        # the strip plus its vertical mirror: both ends of the tile are the same row, so repeat-y has no seam
        save(mirror(fit(im.crop((0, 0, 402, 1024)), w=300)), n + "-l", 76)
        save(mirror(fit(im.crop((1106, 0, 1536, 1024)), w=320)), n + "-r", 76)
    each(cells(load("R02.png")), ["thing-vr", "thing-sketch", "thing-ticket", "thing-stetho", "thing-room", "thing-leaf"], (240, 240))

    # 3. the hall of doors: the hall, five root doors (closed and open, one scale for all), seed shells, room pictures
    hall = Image.open(os.path.join(SRC, "H01.png")).convert("RGB")
    save(fit(hall, w=1800), "hall", 74)
    save(fit(hall, w=800), "hall-s", 72)
    rows = cells(load("H02.png"))  # two rows, five doors each (borders touch)
    top, bot = split_touching(rows[0], 5), split_touching(rows[1], 5)
    s = 380 / max(d.height for d in top + bot)
    for i, nm in enumerate(["hailin", "miva", "3dgs", "juju", "logit"]):
        sprite([top[i], bot[i]], f"door-{nm}", scale=s)
    each(cells(load("H03.png")), [f"shell-{n}" for n in ["hailin", "miva", "3dgs", "juju", "logit"]], (120, 120))
    ra, rb = cells(load("H05a.png")), cells(load("H05b.png"))
    each(ra + rb, [f"room-{n}" for n in ["hailin", "miva", "3dgs", "juju", "logit"]], (820, 360))
    each(cells(load("H06.png")), ["mark-sprout", "mark-wonder", "leaf-a", "leaf-b", "leaf-c", "leaf-d"], (96, 96))
    save(fit(cells(load("H08.png"))[0], box=(140, 180)), "key")

    # 5. the seed garden: the bed at dawn, the tray and its seeds, five sprouts, growing, a leaf to sit on, letter, CV, can, butterfly
    wide(load("V01.png"), "bed", crop=(0, 627, 1672, 941))
    save(fit(trim(load("V02a.png")), w=900), "tray")
    each(cells(load("V02b.png")), [f"seed-{i}" for i in range(1, 7)], (112, 112))
    each(cells(load("V04.png")), [f"sprout-{n}" for n in ["hailin", "miva", "3dgs", "juju", "logit"]], (180, 180))
    sprite(cells(load("V03.png")), "grow", box=(240, 300))
    each(cells(load("V05.png")), ["leaf-seat", "letter", "cv", "can"], (360, 300))
    bf = cells(load("V08.png"))
    sprite([bf[1], bf[0], bf[2], bf[3]], "butterfly", box=(110, 90))

    # share image and favicon (the owner's new identity: Seed bot with lilac leaves)
    og = Image.open(os.path.join(SRC, "G09.png")).convert("RGB")
    og = og.resize((1200, round(og.height * 1200 / og.width)), Image.LANCZOS)
    top_y = max(0, (og.height - 630) // 2)
    og.crop((0, top_y, 1200, top_y + 630)).save("public/art/og.jpg", "JPEG", quality=80, optimize=True, progressive=True)
    g8 = fit(trim(load("G08.png")), box=(480, 480))
    sq = Image.new("RGBA", (512, 512), (0, 0, 0, 0))
    sq.alpha_composite(g8, ((512 - g8.width) // 2, (512 - g8.height) // 2))
    sq.resize((180, 180), Image.LANCZOS).save("public/apple-touch-icon.png", optimize=True)
    sq.resize((64, 64), Image.LANCZOS).save("public/favicon.png", optimize=True)

    extras()

    total = sum(v[v["use"]] for v in report.values())
    report["_total_bytes"] = total
    json.dump(report, open("src/data/wl-manifest.json", "w"), indent=1, sort_keys=True)
    print(f"{len(report) - 1} files, total {total / 1024:.0f} KB")


def steady(v, ok, lo, hi):
    """a line across the page, one height per column: gaps filled, small bumps smoothed, level beyond lo and hi (the round corner, the spine)"""
    x = np.arange(len(v))
    v = np.interp(x, x[ok], v[ok])
    v = np.array([np.median(v[max(0, k - 4):k + 5]) for k in x])
    pad = np.pad(v, 6, mode="reflect", reflect_type="odd")
    v = np.convolve(pad, np.ones(13) / 13, "valid")
    v[:lo], v[hi:] = v[lo], v[hi]
    return v


def page_lines(a):
    """the lines that must meet at the spine, for a left half: page top, both hills, foot of the meadow, foot of the page stack"""
    r, g, bl = (a[..., k].astype(int) for k in range(3))
    on = (a[..., 3] > 200) & ~((bl > g + 12) & (bl > r - 25))
    h, w = on.shape
    low = np.arange(h)[:, None] > h * 0.6
    hill, sea = on & low & (g > r + 1) & (g > bl + 6), on & low & (g > r + 18)
    first = lambda m: (m.argmax(0), m.any(0))
    last = lambda m: (h - m[::-1].argmax(0), m.any(0))
    return [steady(v.astype(float), ok, 110, w - 3) for v, ok in (first(on), first(hill), first(sea), last(sea), last(on))]


def board_lines(a):
    on = a[..., 3] > 128
    return [steady(v.astype(float), on.any(0), 60, a.shape[1] - 3) for v in (on.argmax(0), len(on) - on[::-1].argmax(0))]


def bend(a, have, want):
    """moves each column up and down so that its lines land on the wanted ones; between two lines it stretches evenly"""
    h, w = a.shape[:2]
    f = a.astype(np.float32)
    f[..., :3] *= f[..., 3:] / 255
    out = np.zeros_like(f)
    y = np.arange(h, dtype=float)
    for x in range(w):
        t, s = [v[x] for v in want], [v[x] for v in have]
        src = np.interp(y, [t[0] - 200, *t, t[-1] + 200], [s[0] - 200, *s, s[-1] + 200])
        for c in range(4):
            out[:, x, c] = np.interp(src, y, f[:, x, c], left=0, right=0)
    out[..., :3] /= np.maximum(out[..., 3:], 1) / 255
    return np.clip(out, 0, 255).astype("uint8")


def relight(a, ref, page):
    """gives the page the soft light of the spread, so its shade runs on across the spine"""
    m = (a[..., 3] > 250) & page
    def soft(v):
        big = np.pad(v.astype(np.float32), 40, mode="symmetric")       # mirrored at the spine, so the edge keeps its own shade
        k = np.exp(-0.5 * (np.arange(-30, 31) / 10) ** 2)
        for ax in (0, 1):
            big = np.apply_along_axis(np.convolve, ax, big, k / k.sum(), "same")
        return big[40:-40, 40:-40]
    n = soft(m)
    out = a.astype(np.float32)
    for c in range(3):
        want, have = soft(ref[..., c] * m), soft(a[..., c] * m)
        light = np.where(n > 0.05, want / np.maximum(have, 1), 1)
        near = np.clip((np.arange(a.shape[1]) - 90) / 130, 0, 1)       # the outer edge lies elsewhere in the spread: only the overall colour there
        out[..., c] *= light * near + np.median(light[150:500, 200:500]) * (1 - near)
    return np.clip(out, 0, 255).astype("uint8")


def book_parts():
    """the moving parts of the opening book, each on the canvas of its half of the spread (B05a), so every edge lines up:
    book-in = the cover's inside (B05c), book-pr / book-curl = the turning page, flat and with its corner lifted (B08), book-pl = its back (B09)"""
    b = fit(trim(load("B05a.png")), w=1400)
    half = b.width // 2
    # where the pages lie on each half: everything opaque that is not the lilac board
    px = np.asarray(b).astype(int)
    r, g, bl, al = px[..., 0], px[..., 1], px[..., 2], px[..., 3]
    page = (al > 200) & ~((bl > g + 12) & (bl > r - 25))

    def area(m):
        xs, ys = np.where(m.mean(0) > 0.5)[0], np.where(m.mean(1) > 0.3)[0]
        return int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1

    def place(im, box):
        c = Image.new("RGBA", (half, b.height), (0, 0, 0, 0))
        c.alpha_composite(im.resize((box[2] - box[0], box[3] - box[1]), Image.LANCZOS), box[:2])
        return c

    left, right = area(page[:, :half]), area(page[:, half:])
    left = (left[0] - 18, left[1], left[2], left[3])                   # out to the cream line of the board, so no strip of endpaper shows beside the page
    spread = np.asarray(b)
    want_l, want_r = page_lines(spread[:, :half]), page_lines(spread[:, half:][:, ::-1])

    # the board without its sticker outline (the spread has none), except along the spine, where it is cut straight
    e = trim(load("B05c.png"))
    pad = Image.new("RGBA", (e.width + 30, e.height + 40), (0, 0, 0, 0))
    pad.paste(e, (0, 20))
    pad.paste(e.crop((e.width - 1, 0, e.width, e.height)).resize((30, e.height)), (e.width, 20))
    grown = Image.new("L", (pad.width + 20, pad.height), 0)
    grown.paste(pad.getchannel("A"), (20, 0))
    pad.putalpha(grown.filter(ImageFilter.MinFilter(21)).crop((20, 0, 20 + pad.width, pad.height)).filter(ImageFilter.GaussianBlur(0.8)))
    e = trim(pad.crop((0, 0, e.width, pad.height)))
    e = np.asarray(place(e, (0, 0, half + 10, b.height)))              # a little past the spine, so no gap shows there
    e = bend(e, board_lines(e), board_lines(spread[:, :half])).astype(np.float32)
    # near the spine the rim of the board turns into the spread's own, so both halves share one edge there
    k = np.clip((np.arange(half) - (half - 110)) / 80, 0, 1)
    m = np.where(~page[:, :half] | (spread[:, :half, 3] <= 200), k * k * (3 - 2 * k), 0)
    m = np.asarray(Image.fromarray((m * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(1.2)))[..., None] / 255
    save(Image.fromarray((e * (1 - m) + spread[:, :half] * m).astype("uint8")), "book-in")
    for im, n in zip(split_touching(trim(load("B08.png")), 2), ("book-pr", "book-curl")):
        a = np.asarray(place(im, right))[:, ::-1]
        if n == "book-pr":
            have = page_lines(a)                                       # the curled page is the same drawing, so it takes the same bend
        save(Image.fromarray(bend(a, have, want_r)[:, ::-1]), n)
    # the back of the page: without the cut edge along the spine, in the light of the spread
    p = trim(load("B09.png"))
    a = np.asarray(place(p.crop((0, 0, round(p.width * 0.975), p.height)), left))
    a = bend(a, page_lines(a), want_l)
    save(Image.fromarray(relight(a, spread[:, :half], page[:, :half])), "book-pl")


def quarters(im):
    """four poses drawn on four equal quarters of a sheet (speed lines and all), kept at their place in the quarter"""
    q = im.width // 4
    fr = [im.crop((i * q, 0, (i + 1) * q, im.height)) for i in range(4)]
    bs = [bbox(f, 100) for f in fr]
    return fr, bs


def clock_door():
    """B07: closed and ajar, cut with the same box so the frame of the door stays put. The painted hand is covered with clean clock face,
    because ClockDoor.astro draws it as a moving part."""
    im = load("B07.png")
    fr = []
    for x0, (cx, cy) in ((130, (393, 370)), (847, (1060, 375))):
        w, h = 28, 100                                                 # the area around the hand
        box = (cx - w, cy - h, cx + w, cy + 28)
        # above the hub: the face below the hub, turned over; around the hub: the face to its left
        clean = Image.new("RGBA", (2 * w, h + 28))
        clean.paste(im.crop((cx - w, cy + 24, cx + w, cy + h)).transpose(Image.FLIP_TOP_BOTTOM), (0, 0))
        clean.paste(im.crop((cx - w - 48, cy - 26, cx + w - 48, cy + 28)), (0, h - 26))
        m = Image.new("L", clean.size, 0)
        m.paste(255, (4, 0, 2 * w - 4, h + 24))
        im.paste(clean, box[:2], m.filter(ImageFilter.GaussianBlur(1.5)))
        fr.append(im.crop((x0, 75, x0 + 530, 922)))
    sprite(fr, "door-clock", box=(240, 384))


def story():
    """the third batch (2026-12-22): Seed bot runs into the hollow stump and jumps down the hole"""
    k = cells(load("K03.png"))
    inside = trim(load("K03b.png"))                                    # the open stump: hollow, with the edge of a hole on its floor
    sprite([k[0], inside.resize(k[0].size, Image.LANCZOS)], "stump", box=(330, 330))
    fr, bs = quarters(load("S13.png"))                                 # running: one shared crop, so the body does not jump about
    y0, y1 = min(x[1] for x in bs), max(x[3] for x in bs)
    sprite([f.crop((0, y0, f.width, y1)) for f in fr], "bot-run", box=(300, 230))
    fr, bs = quarters(load("S12.png"))                                 # peeking, leaping, surprised, seen from above
    sprite([f.crop(x) for f, x in zip(fr, bs)], "bot-jump", box=(220, 260))
    clock_door()
    save(fit(load("R07.png").convert("RGBA"), w=1500), "hollow", 74)    # the stump's floor seen from above


def extras():
    """the second batch (2026-12-21): endpaper, landing, talking Thao, pop frames, the hole's rim, the hall arch, five more growths"""
    book_parts()
    story()
    kb = cells(load("K02b.png"))                                       # lilac row then peach row: ball, cracking, burst
    sprite(kb[:3], "qb-pop-lilac", box=(220, 220))
    sprite(kb[3:], "qb-pop-peach", box=(220, 220))
    save(fit(trim(load("R05.png")), box=(640, 640)), "rim", 72)         # the hole seen from above, start of the fall
    wide(load("R06.png"), "arch")                                      # the walls bending into the hall's roof
    sprite(cells(load("S11.png")), "bot-land", box=(220, 240))         # stretch, squash, stand
    sprite(cells(load("T05.png")), "thao-talk", box=(300, 420))        # pointing up, explaining, talking
    for i, f in enumerate(["V03b.png", "V03c.png", "V03d.png", "V03e.png", "V03f.png"], start=2):
        sprite(cells(load(f)), f"grow-{i}", box=(240, 300))             # same frames as "grow", one per seed colour


if __name__ == "__main__" and os.environ.get("WL_ONLY") == "extras":
    # quick run of the second batch only, merged into the existing manifest
    report.update(json.load(open("src/data/wl-manifest.json")))
    report.pop("endpaper", None)
    if os.environ.get("WL_STEP") == "book":                            # only the parts of the opening book
        book_parts()
    elif os.environ.get("WL_STEP") == "story":                         # only the book and the third batch
        book_parts()
        story()
    else:
        save(fit(trim(load("B06.png")), box=(420, 420)), "tree")
        extras()
    report["_total_bytes"] = sum(v[v["use"]] for k, v in report.items() if k != "_total_bytes")
    json.dump(report, open("src/data/wl-manifest.json", "w"), indent=1, sort_keys=True)
    print({k: report[k] for k in ["door-clock", "stump", "bot-run", "bot-jump", "hollow", "book-curl", "tree", "book-in", "book-pl", "book-pr", "qb-pop-lilac", "qb-pop-peach", "rim", "arch", "bot-land", "thao-talk", "grow-2", "grow-6"]})
else:
    main()
