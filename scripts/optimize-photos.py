"""Optimise owner photos for project pages into public/projects/<slug>/.

Run: python3 -I scripts/optimize-photos.py [project ...]     (default: every project below)
- sources are read from the repository (projects/<Name>/visualization, and the owner's own slide deck for pictures that exist only there)
- EXIF is dropped (no location or device data is deployed); orientation is applied first
- AVIF or WebP, whichever is smaller; widths are about 2x the largest display size
- diagrams and posters keep their text crisp (lossless WebP) and are never upscaled
- the video is re-encoded once (H.264, faststart) and served only when the reader presses play
- slides exported with white margins can be listed in `trim`: the margins are cut away (a small border is kept), and a source written "left:<file>" or "right:<file>" is one picture of a side-by-side pair, split at its white gap
- a project can also list stills and a silent clip of a video that is not in the repository (video_src), and the UN SDG icons (sdg)
- src/data/photo-manifest.json is merged: only the entries of the projects named on the command line are replaced
Sources are never modified or deployed. Anything the owner does not want public can be painted over in the copy with a `paint` entry in the project's config (none is used now).
"""
import json
import os
import subprocess
import sys
import zipfile
from io import BytesIO

from PIL import Image, ImageChops, ImageDraw, ImageOps

MANIFEST = "src/data/photo-manifest.json"

# Each photo: (name, source, output width (never upscaled), quality, mode)
# mode RGBA keeps a transparent background; a source "pptx:<member>" is read from the project's slide deck.
PROJECTS = {
    "hailin": {
        "src": "projects/TEEP/visualization",
        "photos": [
            ("hailin", "HaiLin.jpg", 620, 80, "RGB"),
            ("moodboard", "moodboard.png", 1400, 82, "RGBA"),
            ("presentation", "presentation.jfif", 960, 74, "RGB"),
            ("lab", "in_lab.jfif", 720, 72, "RGB"),
            ("rigging", "working.jpg", 720, 72, "RGB"),
            ("appa-roundtable", "conference.jfif", 1100, 72, "RGB"),
            ("appa-group", "lab.jfif", 900, 72, "RGB"),
            ("appa-prof", "mentor.jpg", 720, 74, "RGB"),
        ],
        # name -> flat background colour: crop the transparent frame, flatten, lossless WebP
        "diagrams": {"state-machine": ("state_machine.png", (248, 245, 255))},
        "video": {"src": "HaiLin_model.mp4", "name": "hailin-model", "poster": "hailin-poster", "poster_at": 3, "crf": 30, "scale": None, "audio": "40k"},
    },
    "miva": {
        "src": "projects/Miva/visualization",
        "pptx": "projects/Miva/refs/Presentation.pptx",
        "photos": [
            ("miva-hero", "pptx:ppt/media/image10.png", 480, 80, "RGBA"),
            ("miva-half", "pptx:ppt/media/image16.png", 760, 80, "RGBA"),
            ("miva-globe", "pptx:ppt/media/image9.png", 560, 80, "RGBA"),
            ("miva-story-1", "pptx:ppt/media/image20.png", 900, 72, "RGB"),
            ("miva-story-2", "pptx:ppt/media/image24.png", 900, 72, "RGB"),
            ("miva-story-3", "pptx:ppt/media/image27.png", 900, 72, "RGB"),
            ("miva-story-4", "pptx:ppt/media/image30.png", 900, 72, "RGB"),
            ("miva-poster", "Poster Design.png", 700, 82, "RGB"),
            ("miva-team-poster", "team_poster.jfif", 760, 74, "RGB"),
            ("miva-pitch-1", "pitching1.jfif", 900, 70, "RGB"),
            ("miva-pitch-2", "pitching2.jfif", 900, 70, "RGB"),
            ("miva-pitch-3", "pitching3.jfif", 900, 70, "RGB"),
            ("miva-team", "team.jfif", 800, 74, "RGB"),
            ("miva-usyd", "USYD.jfif", 700, 72, "RGB"),
            ("miva-teams", "with other teams.jfif", 800, 72, "RGB"),
        ],
        # the same poster at full size, opened only when the reader asks for it (small text)
        "full": [("miva-poster-full", "Poster Design.png", 1125, 88)],
        "video": {"src": "Miva_outro.mp4", "name": "miva-outro", "poster": "miva-outro-poster", "poster_at": 9, "crf": 30, "scale": 960, "audio": "64k"},
    },
    "logit": {
        "src": "projects/LOGiT/visualization",
        "photos": [
            ("logit-logo", "LOGit.png", 420, 84, "RGBA"),
            ("logit-club", "Take photo with GDSC-HCMUS.jpg", 1000, 74, "RGB"),
        ],
        # white background of a flat logo -> transparent, so it sits on the page paper
        "cut": ["LOGit.png"],
        # The UN SDG icons, resized only (lossless, square, whole icon, never upscaled). The first file that exists is used:
        # the official download (E-WEB-Goal-NN.png, from the UN communications material page), else the 112 px copy from the owner's pitch deck.
        "sdg": {
            "sdg-3": ["projects/LOGiT/sdg/E-WEB-Goal-03.png", "projects/LOGiT/sdg/deck-goal-03.png"],
            "sdg-11": ["projects/LOGiT/sdg/E-WEB-Goal-11.png", "projects/LOGiT/sdg/deck-goal-11.png"],
        },
        # Stills of the owner's demo video (4K, not in the repository: 200 MB). crop = x, y, w, h in source pixels.
        "video_src": "projects/LOGiT/refs/finaloffinal.mp4",
        "frames": [("logit-login", 40.0, (220, 20, 3540, 1964), 1100, 78)],
        # silent excerpts of the two phones, each from one or more stretches (seconds) of the demo; served only when the reader presses play
        "clips": [
            {"name": "logit-patient", "poster": "logit-patient-poster", "segments": [(47.5, 55.0), (77.0, 83.0), (110.0, 117.0)], "poster_at": 49.0},
            {"name": "logit-doctor", "poster": "logit-doctor-poster", "segments": [(72.0, 78.0), (82.5, 87.0)], "poster_at": 73.0},
            {"name": "logit-both", "poster": "logit-both-poster", "segments": [(57.0, 63.0), (90.0, 108.0)], "poster_at": 58.0},
        ],
        "clip_crop": (840, 20, 2160, 1964), "clip_width": 800, "clip_fps": 15, "clip_crf": 28,
    },
    "3dgs": {
        # Figures of the thesis and the SOICT 2025 paper (the owner's slides and exports, 1920x1080 with white margins).
        # The source folder is projects/3DGS/figures (not deployed); every picture is shown as an AI-generated room, never as a photograph.
        "src": "projects/3DGS/figures",
        "trim": ["fig1_pipeline.png", "fig2_panorama_comparison.png", "thesis_spa_baseline_vs_depth.png", "thesis_playroom_baseline_vs_depth.png", "thesis_laundry_baseline_vs_depth.png"],
        "photos": [
            # the right-hand picture of a baseline | depth-guided pair, used on its own as the page picture
            ("3dgs-hero", "right:thesis_spa_baseline_vs_depth.png", 640, 74, "RGB"),
            ("3dgs-pipeline", "fig1_pipeline.png", 1200, 84, "RGB"),
            ("3dgs-mismatch", "thesis_object_mismatch_oneshot.png", 1024, 72, "RGB"),
            ("3dgs-panoramas", "fig2_panorama_comparison.png", 1300, 80, "RGB"),
            ("3dgs-spa", "thesis_spa_baseline_vs_depth.png", 1100, 70, "RGB"),
            ("3dgs-playroom", "thesis_playroom_baseline_vs_depth.png", 1100, 70, "RGB"),
            ("3dgs-laundry", "thesis_laundry_baseline_vs_depth.png", 1100, 70, "RGB"),
        ],
        "video": {"src": "clip_baseline_vs_ours.mp4", "name": "3dgs-compare", "poster": "3dgs-compare-poster", "poster_at": 8, "crf": 28, "scale": None, "audio": "40k"},
    },
    "juju": {
        "src": "projects/JUJU/visualization",
        "photos": [
            ("juju-logo", "JUJU.png", 440, 84, "RGBA"),
            ("juju-pitch", "pitching.jpg", 1000, 72, "RGB"),
            ("juju-organisers", "hackathon.jfif", 800, 72, "RGB"),
            ("juju-table", "during_hackathon.jfif", 620, 72, "RGB"),
            ("juju-group", "all team.jfif", 1000, 72, "RGB"),
        ],
        # The demo video (2560x1440, not in the repository: 364 MB) shows the app in a white portrait panel (x 956-1603, y 78-1320)
        # over third-party aerial footage. Only the inside of the panel is cropped, so none of that footage is used.
        "video_src": "projects/JUJU/refs/Demo_JUJU.mp4",
        "clips": [
            {"name": "juju-plan", "poster": "juju-plan-poster", "segments": [(65.0, 69.0), (77.0, 84.0), (88.0, 98.0)], "poster_at": 82.0},
            {"name": "juju-explore", "poster": "juju-explore-poster", "segments": [(16.0, 20.0), (22.0, 27.0), (44.0, 49.0)], "poster_at": 23.0},
            {"name": "juju-quiz", "poster": "juju-quiz-poster", "segments": [(52.5, 57.0), (57.5, 62.0)], "poster_at": 53.5},
            {"name": "juju-chat", "poster": "juju-chat-poster", "segments": [(126.0, 131.0), (134.0, 143.0)], "poster_at": 141.0},
            {"name": "juju-translate", "poster": "juju-translate-poster", "segments": [(146.0, 160.0)], "poster_at": 158.0},
        ],
        "clip_crop": (960, 84, 640, 1230), "clip_width": 420, "clip_fps": 10, "clip_crf": 33,
    },
}


def save(im, out, name, q, report, project):
    p = os.path.join(out, name + ".webp")
    im.save(p, "WEBP", quality=q, method=6)
    pa = os.path.join(out, name + ".avif")
    im.save(pa, "AVIF", quality=max(q - 15, 40), speed=6)
    sw, sa = os.path.getsize(p), os.path.getsize(pa)
    use = "avif" if sa < sw * 0.85 else "webp"
    os.remove(p if use == "avif" else pa)
    report[name] = {"p": project, "use": use, "w": im.width, "h": im.height, "bytes": sa if use == "avif" else sw}


def save_diagram(im, out, name, bg, report, project):
    """Crop to the opaque area, flatten onto bg and save a lossless WebP."""
    im = im.convert("RGBA")
    box = im.getchannel("A").point(lambda a: 255 if a >= 250 else 0).getbbox()
    im = im.crop(box)
    flat = Image.new("RGBA", im.size, bg + (255,))
    flat.alpha_composite(im)
    p = os.path.join(out, name + ".webp")
    flat.convert("RGB").save(p, "WEBP", lossless=True, method=6)
    report[name] = {"p": project, "use": "webp", "w": flat.width, "h": flat.height, "bytes": os.path.getsize(p)}


def trim_white(im, pad=10):
    """Cut the white margins around the content (anything that differs from white by more than 12 levels)."""
    im = im.convert("RGB")
    box = ImageChops.difference(im, Image.new("RGB", im.size, (255, 255, 255))).convert("L").point(lambda v: 255 if v > 12 else 0).getbbox()
    if not box:
        return im
    return im.crop((max(box[0] - pad, 0), max(box[1] - pad, 0), min(box[2] + pad, im.width), min(box[3] + pad, im.height)))


def split_pair(im, side, pad=6):
    """Split a trimmed side-by-side pair at the widest white gap in its middle third and return the left or the right picture."""
    im = trim_white(im, 0)
    g = im.convert("L").point(lambda v: 255 if v < 243 else 0)
    cols = [g.crop((x, 0, x + 1, im.height)).getbbox() is None for x in range(im.width)]
    best, run, start = (0, 0), 0, 0
    for x in range(im.width // 3, 2 * im.width // 3):
        if cols[x]:
            if run == 0:
                start = x
            run += 1
            if run > best[0]:
                best = (run, start)
        else:
            run = 0
    mid = best[1] + best[0] // 2
    half = im.crop((0, 0, mid, im.height)) if side == "left" else im.crop((mid, 0, im.width, im.height))
    return trim_white(half, pad)


def opener(cfg):
    deck = zipfile.ZipFile(cfg["pptx"]) if cfg.get("pptx") else None

    def open_src(f):
        if f.startswith("pptx:"):
            return Image.open(BytesIO(deck.read(f[5:])))
        if f.startswith(("left:", "right:")):
            side, name = f.split(":", 1)
            return split_pair(Image.open(os.path.join(cfg["src"], name)), side)
        im = Image.open(os.path.join(cfg["src"], f))
        if f in cfg.get("trim", []):
            im = trim_white(im)
        if f in cfg.get("cut", []):
            im = im.convert("RGBA")
            ImageDraw.floodfill(im, (0, 0), (255, 255, 255, 0), thresh=40)
        for box, colour in cfg.get("paint", {}).get(f, []):
            im = im.convert("RGB")
            im.paste(colour, box)
        return im
    return open_src


def run(project, cfg, report):
    out = f"public/projects/{project}"
    os.makedirs(out, exist_ok=True)
    open_src = opener(cfg)
    for name, f, w, q, mode in cfg["photos"]:
        im = ImageOps.exif_transpose(open_src(f)).convert(mode)
        if im.width > w:
            im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        save(im, out, name, q, report, project)
    for name, f, w, q in cfg.get("full", []):
        im = ImageOps.exif_transpose(open_src(f)).convert("RGB")
        if im.width > w:
            im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        save(im, out, name, q, report, project)
    for name, (f, bg) in cfg.get("diagrams", {}).items():
        save_diagram(ImageOps.exif_transpose(open_src(f)), out, name, bg, report, project)
    for name, files in cfg.get("sdg", {}).items():
        f = next((x for x in files if os.path.exists(x)), None)
        if not f:
            print(f"skipped {name}: none of {files} found")
            continue
        print(f"{name}: from {f}")
        im = Image.open(f).convert("RGBA")
        if im.width > 320:
            im = im.resize((320, round(im.height * 320 / im.width)), Image.LANCZOS)
        p = os.path.join(out, name + ".webp")
        im.save(p, "WEBP", lossless=True, method=6)
        report[name] = {"p": project, "use": "webp", "w": im.width, "h": im.height, "bytes": os.path.getsize(p)}
    vsrc = cfg.get("video_src")
    if vsrc and os.path.exists(vsrc):
        for name, at, (cx, cy, cw, ch), w, q in cfg.get("frames", []):
            png = f"/tmp/{name}.png"
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(at), "-i", vsrc, "-frames:v", "1", "-vf", f"crop={cw}:{ch}:{cx}:{cy},scale={w}:-2", png], check=True)
            save(Image.open(png).convert("RGB"), out, name, q, report, project)
        cx, cy, cw, ch = cfg.get("clip_crop", (0, 0, 0, 0))
        for c in cfg.get("clips", []):
            dst = os.path.join(out, c["name"] + ".mp4")
            args = ["ffmpeg", "-v", "error", "-y"]
            for a0, b0 in c["segments"]:
                args += ["-ss", str(a0), "-t", str(b0 - a0), "-i", vsrc]
            n = len(c["segments"])
            parts = [f"[{i}:v]crop={cw}:{ch}:{cx}:{cy},scale={cfg['clip_width']}:-2,fps={cfg['clip_fps']},setpts=PTS-STARTPTS[v{i}]" for i in range(n)]
            parts.append("".join(f"[v{i}]" for i in range(n)) + f"concat=n={n}:v=1:a=0[v]")
            args += ["-filter_complex", ";".join(parts), "-map", "[v]", "-c:v", "libx264", "-crf", str(cfg["clip_crf"]), "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart", dst]
            subprocess.run(args, check=True)
            poster = f"/tmp/{c['poster']}.png"
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(c["poster_at"]), "-i", vsrc, "-frames:v", "1", "-vf", f"crop={cw}:{ch}:{cx}:{cy},scale={cfg['clip_width']}:-2", poster], check=True)
            save(Image.open(poster).convert("RGB"), out, c["poster"], 76, report, project)
            report[c["name"] + "-video"] = {"p": project, "use": "mp4", "bytes": os.path.getsize(dst), "w": cfg["clip_width"], "h": round(cfg["clip_width"] * ch / cw)}
    elif vsrc:
        print(f"skipped the video stills: {vsrc} not found")
    v = cfg.get("video")
    if v:
        mp4 = os.path.join(cfg["src"], v["src"])
        if os.path.exists(mp4):
            dst = os.path.join(out, v["name"] + ".mp4")
            args = ["ffmpeg", "-v", "error", "-y", "-i", mp4]
            if v["scale"]:
                args += ["-vf", f"scale={v['scale']}:-2"]
            args += ["-c:v", "libx264", "-crf", str(v["crf"]), "-preset", "slow", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", v["audio"], "-movflags", "+faststart", dst]
            subprocess.run(args, check=True)
            poster = os.path.join("/tmp", v["poster"] + ".png")
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(v["poster_at"]), "-i", mp4, "-frames:v", "1", poster], check=True)
            pim = Image.open(poster).convert("RGB")
            save(pim, out, v["poster"], 74, report, project)
            probe = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", dst], capture_output=True, text=True, check=True).stdout.strip().split(",")
            report[v["name"] + "-video"] = {"p": project, "use": "mp4", "bytes": os.path.getsize(dst), "w": int(probe[0]), "h": int(probe[1])}


def main():
    wanted = sys.argv[1:] or list(PROJECTS)
    old = json.load(open(MANIFEST)) if os.path.exists(MANIFEST) else {}
    # entries written before projects were tagged belong to hailin
    for k, v in old.items():
        v.setdefault("p", "hailin")
    report = {k: v for k, v in old.items() if v["p"] not in wanted}
    mine = {}
    for project in wanted:
        run(project, PROJECTS[project], mine)
    report.update(mine)
    json.dump(report, open(MANIFEST, "w"), indent=1, sort_keys=True)
    print(f"{sum(v['bytes'] for v in mine.values()) / 1024:.0f} KB in {len(mine)} files ({', '.join(wanted)})")
    for k, v in sorted(mine.items()):
        print(f"  {k:20s} {v['use']:5s} {v['w']:5d}x{v['h']:<5d} {v['bytes'] / 1024:6.0f} KB")


main()
