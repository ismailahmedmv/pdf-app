#!/usr/bin/env python3
"""Fails when a release apk may use the internet or cannot run on phones with 16 KB memory pages.

Usage: python3 tool/check_apk.py app-release.apk
Reads the permissions with aapt2 from the Android SDK (ANDROID_HOME).
"""
import os
import re
import struct
import subprocess
import sys
import zipfile
from pathlib import Path

PAGE = 16 * 1024
ELF_LOAD = 1


def aapt2():
    """The newest one in the Android SDK."""
    tools = Path(os.environ["ANDROID_HOME"], "build-tools").glob("*/aapt2")
    return max(tools, key=lambda path: [int(part) for part in re.findall(r"\d+", path.parent.name)])


def permission_problems(apk):
    dump = subprocess.run([aapt2(), "dump", "permissions", apk], capture_output=True, text=True, check=True).stdout
    asked = re.findall(r"uses-permission[^:]*: name='([^']+)'", dump)
    print("Permissions:", ", ".join(asked) or "none")
    # AndroidX adds one private permission in the app's own name, which allows nothing outside the app.
    return [
        f"{name} is not allowed"
        for name in asked
        if not name.endswith(".DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION")
    ]


def segment_alignments(library):
    """The alignment of each loadable part of a 64-bit little-endian library."""
    if library[:6] != b"\x7fELF\x02\x01":
        raise ValueError("not a 64-bit library")
    table = struct.unpack_from("<Q", library, 32)[0]
    entry_size, count = struct.unpack_from("<HH", library, 54)
    for index in range(count):
        entry = table + index * entry_size
        if struct.unpack_from("<I", library, entry)[0] == ELF_LOAD:
            yield struct.unpack_from("<Q", library, entry + 48)[0]


def page_size_problems(apk):
    """Only 64-bit libraries matter: no 32-bit phone has 16 KB pages."""
    problems = []
    checked = 0
    with zipfile.ZipFile(apk) as archive, open(apk, "rb") as raw:
        for item in archive.infolist():
            if not re.fullmatch(r"lib/(arm64-v8a|x86_64)/.+\.so", item.filename):
                continue
            checked += 1
            smallest = min(segment_alignments(archive.read(item)))
            print(f"{item.filename}: {smallest // 1024} KB")
            if smallest < PAGE:
                problems.append(f"{item.filename} is built for {smallest // 1024} KB pages")
            if item.compress_type == zipfile.ZIP_STORED:
                raw.seek(item.header_offset + 26)
                name_length, extra_length = struct.unpack("<HH", raw.read(4))
                if (item.header_offset + 30 + name_length + extra_length) % PAGE:
                    problems.append(f"{item.filename} does not start on a 16 KB boundary in the apk")
    return problems if checked else ["no 64-bit libraries found"]


def main():
    apk = sys.argv[1]
    problems = permission_problems(apk) + page_size_problems(apk)
    for problem in problems:
        print("PROBLEM:", problem)
    sys.exit(1 if problems else 0)


if __name__ == "__main__":
    main()
