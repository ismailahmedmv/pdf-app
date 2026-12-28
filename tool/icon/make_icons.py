#!/usr/bin/env python3
"""Draws the app icon in every size each system needs, from the flat layers beside this script.

glass.py turns the layers into glass. `layers_small` has a thicker pen for sizes up to 64 pixels.

Needs rsvg-convert (Debian and Ubuntu package librsvg2-bin), Pillow, NumPy and SciPy.
"""
import io
import json
import struct
from functools import cache
from pathlib import Path

from PIL import Image, ImageDraw

import glass

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
APP_ID = "io.github.ismailahmedmv.pdfapp"
SIDE = glass.SIDE
SMALL = 64

ANDROID = ROOT / "android/app/src/main/res"
ANDROID_DENSITIES = {"mdpi": 1, "hdpi": 1.5, "xhdpi": 2, "xxhdpi": 3, "xxxhdpi": 4}
# Android shows a circle or another shape cut from the middle. Only the middle 66 of 108 units are always in sight.
ANDROID_ZOOM = 0.65


@cache
def drawing(small):
    return glass.draw("layers_small" if small else "layers")


def full_square(size):
    return drawing(size <= SMALL)[0].resize((size, size), Image.LANCZOS)


def rounded(size, margin, radius):
    """The full square cut to a rounded one. The margin and radius are parts of 108."""
    big = 4 * SIDE
    mask = Image.new("L", (big, big))
    edge = big * margin / 108
    ImageDraw.Draw(mask).rounded_rectangle((edge, edge, big - 1 - edge, big - 1 - edge), big * radius / 108, fill=255)
    inner = round(SIDE * (1 - 2 * margin / 108))
    icon = Image.new("RGB", (SIDE, SIDE))
    icon.paste(drawing(size <= SMALL)[0].resize((inner, inner), Image.LANCZOS), ((SIDE - inner) // 2,) * 2)
    icon.putalpha(mask.resize((SIDE, SIDE), Image.LANCZOS))
    return icon.resize((size, size), Image.LANCZOS)


def tile(size):
    return rounded(size, 3, 22)


def mac(size):
    return rounded(size, 10.5, 19.5)  # Apple's icons keep an empty margin.


def middle(image, size, zoom=ANDROID_ZOOM):
    """The drawing made smaller, on a transparent square."""
    inner = round(SIDE * zoom)
    square = Image.new("RGBA", (SIDE, SIDE))
    square.paste(image.resize((inner, inner), Image.LANCZOS), ((SIDE - inner) // 2,) * 2)
    return square.resize((size, size), Image.LANCZOS)


def one_colour():
    image = Image.new("RGBA", (SIDE, SIDE), "white")
    image.putalpha(glass.picture(glass.shape(HERE / "one_colour.svg")))
    return image


def save(image, path):
    path.parent.mkdir(parents=True, exist_ok=True)
    image.save(path, optimize=True)


def save_apple_set(folder, draw):
    for image in json.loads((folder / "Contents.json").read_text())["images"]:
        size = float(image["size"].split("x")[0]) * int(image["scale"][0])
        save(draw(round(size)), folder / image["filename"])


def save_swift_app_set(folder):
    """The Swift app also has a dark icon, and a grey one that the system tints."""
    save(full_square(SIDE), folder / "icon.png")
    dark = glass.draw("layers", glass.DARK, pen=glass.BRIGHT_PEN)[0]
    save(dark, folder / "icon_dark.png")
    save(dark.convert("L").convert("RGB"), folder / "icon_tinted.png")


def save_windows_icon(path):
    """Older parts of Windows cannot read small PNG images in an ico file, so only the largest is PNG."""
    sizes = [16, 20, 24, 32, 40, 48, 64, 256]
    offset = 6 + 16 * len(sizes)
    entries, contents = b"", b""
    for size in sizes:
        single = io.BytesIO()
        tile(size).save(single, "ICO", sizes=[(size, size)], bitmap_format="png" if size == 256 else "bmp")
        entry, content = single.getvalue()[6:18], single.getvalue()[22:]
        entries += entry + struct.pack("<I", offset + len(contents))
        contents += content
    path.write_bytes(struct.pack("<HHH", 0, 1, len(sizes)) + entries + contents)


def main():
    for density, scale in ANDROID_DENSITIES.items():
        folder = ANDROID / f"mipmap-{density}"
        save(tile(round(48 * scale)), folder / "ic_launcher.png")
        save(middle(drawing(False)[1], round(108 * scale)), folder / "ic_launcher_foreground.png")
        save(middle(one_colour(), round(108 * scale)), folder / "ic_launcher_monochrome.png")

    # The App Store refuses icons with transparent parts.
    save_apple_set(ROOT / "ios/Runner/Assets.xcassets/AppIcon.appiconset", full_square)
    save_apple_set(ROOT / "macos/Runner/Assets.xcassets/AppIcon.appiconset", mac)
    save_swift_app_set(ROOT / "ios-native/PDFApp/Resources/Assets.xcassets/AppIcon.appiconset")

    save_windows_icon(ROOT / "windows/runner/resources/app_icon.ico")

    for size in (48, 128, 256, 512):
        save(tile(size), ROOT / f"linux/packaging/icons/{size}x{size}/{APP_ID}.png")

    web = ROOT / "web"
    save(tile(32), web / "favicon.png")
    save(full_square(180), web / "icons/apple-touch-icon.png")
    for size in (192, 512):
        save(tile(size), web / f"icons/Icon-{size}.png")
        # Browsers may cut this one to a circle that is 80 percent as wide.
        whole = glass.picture(glass.background(glass.RED)).convert("RGBA")
        whole.alpha_composite(middle(drawing(False)[1], SIDE, 0.86))
        save(whole.convert("RGB").resize((size, size), Image.LANCZOS), web / f"icons/Icon-maskable-{size}.png")

    # Pictures to upload by hand. The stores cut the corners themselves.
    save(full_square(1024), HERE / "store/app_store_1024.png")
    save(full_square(512), HERE / "store/google_play_512.png")
    save(full_square(300), HERE / "store/microsoft_store_300.png")


if __name__ == "__main__":
    main()
