"""Optimise owner photos for project pages into public/projects/<slug>/.

Run: python3 -I scripts/optimize-photos.py [project ...]     (default: every project below)
- sources are read from the repository (projects/<Name>/visualization, and the owner's own slide deck for pictures that exist only there)
- EXIF is dropped (no location or device data is deployed); orientation is applied first
- AVIF or WebP, whichever is smaller; widths are about 2x the largest display size
- diagrams and posters keep their text crisp (lossless WebP) and are never upscaled
- the video is re-encoded once (H.264, faststart) and served only when the reader presses play
- src/data/photo-manifest.json is merged: only the entries of the projects named on the command line are replaced
Sources are never modified or deployed. Anything that must not be public (a contact line on a poster) is painted over in the copy.
"""
import json
import os
import subprocess
import sys
import zipfile
from io import BytesIO

from PIL import Image, ImageOps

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
        # the poster carries a personal contact line: painted over with the footer colour in the web copy
        "paint": {"Poster Design.png": [((750, 1912, 1010, 1956), (253, 244, 247))]},
        "video": {"src": "Miva_outro.mp4", "name": "miva-outro", "poster": "miva-outro-poster", "poster_at": 9, "crf": 30, "scale": 960, "audio": "64k"},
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


def opener(cfg):
    deck = zipfile.ZipFile(cfg["pptx"]) if cfg.get("pptx") else None

    def open_src(f):
        if f.startswith("pptx:"):
            return Image.open(BytesIO(deck.read(f[5:])))
        im = Image.open(os.path.join(cfg["src"], f))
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
