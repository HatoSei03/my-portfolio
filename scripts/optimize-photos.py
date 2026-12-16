"""Optimise owner photos for project pages into public/projects/<slug>/.

Run: python3 -I scripts/optimize-photos.py [photo-dir]   (default: projects/TEEP/visualization)
- EXIF is dropped (no location or device data is deployed); orientation is applied first
- AVIF or WebP, whichever is smaller; widths are about 2x the largest display size
- the video is re-encoded once (H.264, faststart) and served only when the reader presses play
Sources are never modified or deployed.
"""
import json
import os
import subprocess
import sys

from PIL import Image, ImageOps

SRC = sys.argv[1] if len(sys.argv) > 1 else "projects/TEEP/visualization"
SLUG = "hailin"
OUT = f"public/projects/{SLUG}"
os.makedirs(OUT, exist_ok=True)

# name, source file, output width (never upscaled), quality, mode (RGBA keeps the transparent background)
PHOTOS = [
    ("hailin", "HaiLin.jpg", 620, 80, "RGB"),
    ("moodboard", "moodboard.png", 1400, 82, "RGBA"),
    ("presentation", "presentation.jfif", 960, 74, "RGB"),
    ("lab", "in_lab.jfif", 720, 72, "RGB"),
    ("rigging", "working.jpg", 720, 72, "RGB"),
    ("appa-roundtable", "conference.jfif", 1100, 72, "RGB"),
    ("appa-group", "lab.jfif", 900, 72, "RGB"),
    ("appa-prof", "mentor.jpg", 720, 74, "RGB"),
    ("state-machine", "state_machine.png", 1920, 100, "RGB"),
    ("certificate", "Certificate_VCMXTEEP_Ngoc_Thao_Le_signed.png", 1400, 80, "RGB"),
]
# Diagrams: crop the transparent frame, flatten onto the diagram's own background, keep text crisp (lossless WebP).
DIAGRAMS = {"state-machine": (248, 245, 255)}
report = {}


def save(im, name, q):
    p = os.path.join(OUT, name + ".webp")
    im.save(p, "WEBP", quality=q, method=6)
    pa = os.path.join(OUT, name + ".avif")
    im.save(pa, "AVIF", quality=max(q - 15, 40), speed=6)
    sw, sa = os.path.getsize(p), os.path.getsize(pa)
    use = "avif" if sa < sw * 0.85 else "webp"
    os.remove(p if use == "avif" else pa)
    report[name] = {"use": use, "w": im.width, "h": im.height, "bytes": sa if use == "avif" else sw}


def save_diagram(im, name, bg):
    """Crop to the opaque area, flatten onto bg and save a lossless WebP."""
    im = im.convert("RGBA")
    box = im.getchannel("A").point(lambda a: 255 if a >= 250 else 0).getbbox()
    im = im.crop(box)
    flat = Image.new("RGBA", im.size, bg + (255,))
    flat.alpha_composite(im)
    p = os.path.join(OUT, name + ".webp")
    flat.convert("RGB").save(p, "WEBP", lossless=True, method=6)
    report[name] = {"use": "webp", "w": flat.width, "h": flat.height, "bytes": os.path.getsize(p)}


def main():
    for name, f, w, q, mode in PHOTOS:
        im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, f)))
        if name in DIAGRAMS:
            save_diagram(im, name, DIAGRAMS[name])
            continue
        im = im.convert(mode)
        if im.width > w:
            im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        save(im, name, q)
    mp4 = os.path.join(SRC, "HaiLin_model.mp4")
    if os.path.exists(mp4):
        out = os.path.join(OUT, "hailin-model.mp4")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", mp4, "-c:v", "libx264", "-crf", "30", "-preset", "slow",
                        "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "40k", "-movflags", "+faststart", out], check=True)
        poster = os.path.join("/tmp", "hailin-poster.png")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "3", "-i", mp4, "-frames:v", "1", poster], check=True)
        save(Image.open(poster).convert("RGB"), "hailin-poster", 74)
        report["hailin-model-video"] = {"use": "mp4", "bytes": os.path.getsize(out), "w": 576, "h": 1024}
    json.dump(report, open("src/data/photo-manifest.json", "w"), indent=1, sort_keys=True)
    print(f"{sum(v['bytes'] for v in report.values()) / 1024:.0f} KB in {len(report)} files")
    for k, v in sorted(report.items()):
        print(f"  {k:20s} {v['use']:5s} {v['bytes'] / 1024:6.0f} KB")


main()
