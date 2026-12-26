#!/usr/bin/env python3
"""Draws the app icon in every size each system needs, from the SVG files beside this script.

Needs rsvg-convert (Debian and Ubuntu package librsvg2-bin) and Pillow.
"""
import io
import json
import re
import struct
import subprocess
from pathlib import Path

from PIL import Image

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
TEAL = "#0B6E69"
APP_ID = "io.github.ismailahmedmv.pdfapp"

ANDROID = ROOT / "android/app/src/main/res"
ANDROID_DENSITIES = {"mdpi": 1, "hdpi": 1.5, "xhdpi": 2, "xxhdpi": 3, "xxxhdpi": 4}


def page(file="page.svg"):
    """The drawing without its outer svg tag. It fills the middle of a 108 by 108 square."""
    return re.search(r"<svg[^>]*>(.*)</svg>", (HERE / file).read_text(), re.S)[1]


def svg(shape="", drawing="", zoom=1.0):
    """The drawing, enlarged around the centre, on top of a background shape."""
    move = 54 * (1 - zoom)
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108">'
        f'{shape}<g transform="translate({move} {move}) scale({zoom})">{drawing}</g></svg>'
    )


def rounded(margin, radius):
    side = 108 - 2 * margin
    return f'<rect x="{margin}" y="{margin}" width="{side}" height="{side}" rx="{radius}" fill="{TEAL}"/>'


FULL_SQUARE = svg(f'<rect width="108" height="108" fill="{TEAL}"/>', page(), 1.35)
ROUNDED = svg(rounded(3, 22), page(), 1.45)
MAC = svg(rounded(10.5, 19.5), page(), 1.25)  # Apple's icons keep an empty margin.
MASKABLE = svg(f'<rect width="108" height="108" fill="{TEAL}"/>', page(), 1.15)
ADAPTIVE = svg("", page())  # Android cuts and moves this, so it stays small.
ADAPTIVE_ONE_COLOUR = svg("", page("page_one_colour.svg"))


def draw(source, size):
    png = subprocess.run(
        ["rsvg-convert", "-w", str(size), "-h", str(size)], input=source.encode(), capture_output=True, check=True
    ).stdout
    return Image.open(io.BytesIO(png)).convert("RGBA")


def save(source, size, path, transparent=True):
    path.parent.mkdir(parents=True, exist_ok=True)
    image = draw(source, size)
    (image if transparent else image.convert("RGB")).save(path, optimize=True)


def save_apple_set(folder, source, transparent):
    for image in json.loads((folder / "Contents.json").read_text())["images"]:
        size = float(image["size"].split("x")[0]) * int(image["scale"][0])
        save(source, round(size), folder / image["filename"], transparent)


def save_windows_icon(path):
    """Older parts of Windows cannot read small PNG images in an ico file, so only the largest is PNG."""
    sizes = [16, 20, 24, 32, 40, 48, 64, 256]
    offset = 6 + 16 * len(sizes)
    entries, contents = b"", b""
    for size in sizes:
        single = io.BytesIO()
        draw(ROUNDED, size).save(single, "ICO", sizes=[(size, size)], bitmap_format="png" if size == 256 else "bmp")
        entry, content = single.getvalue()[6:18], single.getvalue()[22:]
        entries += entry + struct.pack("<I", offset + len(contents))
        contents += content
    path.write_bytes(struct.pack("<HHH", 0, 1, len(sizes)) + entries + contents)


def main():
    for density, scale in ANDROID_DENSITIES.items():
        folder = ANDROID / f"mipmap-{density}"
        save(ROUNDED, round(48 * scale), folder / "ic_launcher.png")
        save(ADAPTIVE, round(108 * scale), folder / "ic_launcher_foreground.png")
        save(ADAPTIVE_ONE_COLOUR, round(108 * scale), folder / "ic_launcher_monochrome.png")

    # The App Store refuses icons with transparent parts.
    save_apple_set(ROOT / "ios/Runner/Assets.xcassets/AppIcon.appiconset", FULL_SQUARE, transparent=False)
    save_apple_set(ROOT / "macos/Runner/Assets.xcassets/AppIcon.appiconset", MAC, transparent=True)

    save_windows_icon(ROOT / "windows/runner/resources/app_icon.ico")

    for size in (48, 128, 256, 512):
        save(ROUNDED, size, ROOT / f"linux/packaging/icons/{size}x{size}/{APP_ID}.png")

    web = ROOT / "web"
    save(ROUNDED, 32, web / "favicon.png")
    save(FULL_SQUARE, 180, web / "icons/apple-touch-icon.png", transparent=False)
    for size in (192, 512):
        save(ROUNDED, size, web / f"icons/Icon-{size}.png")
        save(MASKABLE, size, web / f"icons/Icon-maskable-{size}.png", transparent=False)


if __name__ == "__main__":
    main()
