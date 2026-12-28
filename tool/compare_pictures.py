#!/usr/bin/env python3
"""Compares the pictures of two versions, so that only those that changed need a look.

  python3 tool/compare_pictures.py <folder before> <folder after> <folder for the result>

Puts the changed ones side by side, before and after, on sheets in the last folder. Needs Pillow.
"""
import sys
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw

KINDS = (".png", ".jpg")
# A letter that is drawn a little differently is no change, and neither is the noise of a JPEG.
STEP = 32
SHARE = 0.0005
ACROSS = 6
CELL = (300, 460)


def pictures(folder):
    folder = Path(folder)
    return {str(path.relative_to(folder)): path for path in sorted(folder.rglob("*")) if path.suffix in KINDS}


def differs(before, after, top=0.0):
    """Whether two pictures differ. The part `top` of the height is left out, because a clock can be there."""
    with Image.open(before) as one, Image.open(after) as two:
        one, two = one.convert("RGB"), two.convert("RGB")
    if one.size != two.size:
        return True
    width, height = one.size
    box = (0, int(height * top), width, height)
    difference = ImageChops.difference(one.crop(box), two.crop(box))
    red, green, blue = difference.split()
    strongest = ImageChops.lighter(ImageChops.lighter(red, green), blue).histogram()
    return sum(strongest[STEP:]) > SHARE * width * (box[3] - box[1])


def draw_sheets(rows, folder, start):
    """Each of `rows` is a name and its pictures. They become one or more sheets, as few as possible."""
    folder = Path(folder)
    folder.mkdir(parents=True, exist_ok=True)
    cells = [(f"{name} ({kind})" if kind else name, path) for name, shown in rows for kind, path in shown]
    made = []
    size = ACROSS * 3
    for number, first in enumerate(range(0, len(cells), size), 1):
        small = []
        for name, path in cells[first : first + size]:
            with Image.open(path) as picture:
                picture = picture.convert("RGB")
            picture.thumbnail((CELL[0] - 8, CELL[1] - 24))
            small.append((name.replace(".png", "").replace(".jpg", "")[-48:], picture))
        lines = [small[at : at + ACROSS] for at in range(0, len(small), ACROSS)]
        # Wide pictures need less height.
        heights = [max(picture.height for _, picture in line) + 24 for line in lines]
        sheet = Image.new("RGB", (ACROSS * CELL[0], sum(heights)), "white")
        for index, line in enumerate(lines):
            upper = sum(heights[:index])
            for column, (name, picture) in enumerate(line):
                sheet.paste(picture, (column * CELL[0] + 4, upper + 20))
                ImageDraw.Draw(sheet).text((column * CELL[0] + 4, upper + 4), name, fill="black")
        made.append(folder / f"{start}-{number}.jpg")
        sheet.save(made[-1], quality=85)
    return made


def compare(before, after, result, top=0.0):
    """Returns the names that changed, are new and are gone, and the sheets to look at."""
    old, new = pictures(before), pictures(after)
    changed = [name for name in new if name in old and differs(old[name], new[name], top)]
    added = [name for name in new if name not in old]
    gone = [name for name in old if name not in new]
    rows = [(name, [("before", old[name]), ("after", new[name])]) for name in changed] + [(name, [("new", new[name])]) for name in added]
    return changed, added, gone, draw_sheets(rows, result, "changed")


def main():
    if len(sys.argv) != 4:
        sys.exit(__doc__)
    changed, added, gone, sheets = compare(*sys.argv[1:])
    print(f"{len(changed)} changed, {len(added)} new, {len(gone)} gone")
    for sheet in sheets:
        print(f"LOOK: {sheet}")
    for name in gone:
        print(f"GONE: {name}")


if __name__ == "__main__":
    main()
