"""Draws the flat layers of the icon as glass: the page lets the red through, and light falls from the top left.

The layers are flat so that Apple's Icon Composer can use them too, which adds its own glass.
"""
import io
import subprocess
from pathlib import Path

import numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt, gaussian_filter, map_coordinates

HERE = Path(__file__).resolve().parent
SIDE = 1024
Y, X = np.mgrid[0:SIDE, 0:SIDE].astype(np.float32)

# Top, bottom and the light in the upper left corner.
RED = ("#FF5548", "#8C0A22", "#FFA184")
DARK = ("#5A0D18", "#1C0308", "#8E2028")
SHADOW = "#3D0008"

# How each layer looks. `cover` is how much of its own colour hides what lies below.
LOOKS = {
    "page": dict(top="#FFFFFF", bottom="#FFF4F1", cover=0.76),
    "signature": dict(top="#B3122A", bottom="#B3122A", cover=0.92, edge=20, bend=0, shadow=0.05, shine=0.35),
    "pen": dict(top="#A30F28", bottom="#5E0717", cover=0.86),
    "nib": dict(top="#FFD45C", bottom="#FF9A2A", cover=0.94, edge=28),
}

# On the dark background the usual pen would be hard to see.
BRIGHT_PEN = dict(top="#F0525C", bottom="#B3122A", cover=0.86)


def colour(code):
    return np.array([int(code[i : i + 2], 16) for i in (1, 3, 5)], np.float32) / 255


def shape(path):
    """Where a layer is, from 0 to 1."""
    size = str(SIDE)
    png = subprocess.run(["rsvg-convert", "-w", size, "-h", size, path], capture_output=True, check=True).stdout
    return np.asarray(Image.open(io.BytesIO(png)).convert("RGBA"), np.float32)[..., 3] / 255


def background(colours):
    top, bottom, light = map(colour, colours)
    down = ((Y * 0.85 + X * 0.15) / SIDE)[..., None]
    near = 0.75 * np.exp(-((X - 300) ** 2 + (Y - 140) ** 2) / (2 * 387.5**2))[..., None]
    return (top * (1 - down) + bottom * down) * (1 - near) + light * near


def pane(below, mask, top, bottom, cover, edge=46, bend=46, shadow=0.28, shine=1.0):
    """The colours of one piece of glass, and the strength of its shadow."""
    inside = distance_transform_edt(mask > 0.5)
    height = gaussian_filter(np.sqrt(np.clip(1 - (1 - np.clip(inside / edge, 0, 1)) ** 2, 0, 1)), 2.5)
    slope_y, slope_x = np.gradient(height)
    steep = np.hypot(slope_x, slope_y) + 1e-6
    slope_x, slope_y = slope_x / steep, slope_y / steep
    shift = np.clip(steep * edge * 0.55, 0, 1) ** 1.5 * bend
    place = [Y + slope_y * shift, X + slope_x * shift]
    seen = np.stack(
        [
            map_coordinates(gaussian_filter(below[..., i], 14, mode="nearest"), place, order=1, mode="nearest")
            for i in range(3)
        ],
        -1,
    )

    rows = np.where(mask.max(1) > 0.5)[0]
    down = np.clip((Y - rows[0]) / (rows[-1] - rows[0]), 0, 1)
    tint = colour(top) * (1 - down[..., None]) + colour(bottom) * down[..., None]
    glass = seen * (1 - cover) + tint * cover

    # A bright rim towards the light, a weaker one opposite, and a soft sheen at the top.
    towards = slope_x * 0.55 + slope_y * 0.83
    lit, away = np.clip(towards, 0, 1), np.clip(-towards, 0, 1)
    rim = np.exp(-((np.maximum(inside - 1.5, 0) / 5) ** 2)) * (inside > 0)
    band = np.exp(-(((inside - 9) / 11) ** 2)) * (inside > 0)
    light = (rim * (0.95 * lit**1.3 + 0.6 * away**2 + 0.12) + band * 0.28 * lit) * shine
    light = np.clip(light + 0.16 * np.clip(1 - down * 1.7, 0, 1), 0, 1)[..., None]
    glass = glass * (1 - light) + light
    dark = (np.exp(-(((inside - 20) / 16) ** 2)) * away * 0.16)[..., None]
    glass = glass * (1 - dark) + colour(SHADOW) * dark
    return glass, np.roll(gaussian_filter(mask, 26), 22, 0) * shadow


def picture(values):
    return Image.fromarray((np.clip(values, 0, 1) * 255 + 0.5).astype(np.uint8))


def draw(folder="layers", colours=RED, **other_looks):
    """The whole icon as a full square, and the drawing alone on a transparent background."""
    looks = LOOKS | other_looks
    whole = background(colours)
    alone, opaque = np.zeros_like(whole), np.zeros((SIDE, SIDE, 1), np.float32)
    for path in sorted((HERE / folder).glob("*.svg")):
        mask = shape(path)
        glass, shadow = pane(whole, mask, **looks[path.stem.split("-")[1]])
        for part, colours_of_part in ((shadow, colour(SHADOW)), (mask, glass)):
            part = part[..., None]
            whole = whole * (1 - part) + colours_of_part * part
            alone = alone * (1 - part) + colours_of_part * part
            opaque = opaque * (1 - part) + part
    return picture(whole), picture(np.concatenate([alone / np.maximum(opaque, 1e-4), opaque], -1))
