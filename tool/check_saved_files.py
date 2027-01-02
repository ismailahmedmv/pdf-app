#!/usr/bin/env python3
"""Opens the files that the engine tests made in three other PDF programs, and fails when one has trouble with them.

  mkdir /tmp/saved
  ENGINE_TEST_OUTPUT=/tmp/saved flutter test test/engine
  python3 tool/check_saved_files.py /tmp/saved

Needs qpdf, poppler-utils and mupdf-tools. A file with a password has it beside it, in a file that ends in .password.
"""
import re
import shutil
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

PROGRAMS = ("qpdf", "pdfinfo", "pdftotext", "mutool")


def run(*command):
    done = subprocess.run(command, capture_output=True, text=True, errors="replace", timeout=120)
    return done.returncode, done.stdout, done.stderr


def complaints(text):
    """Without the line that MuPDF prints for every file on Debian and Ubuntu, and a fault that a sample has on purpose."""
    known = ("ICC support is not available", "999 0 R", "xref num 999", "... repeated")
    return "\n".join(line for line in text.splitlines() if line.strip() and not any(part in line for part in known))


def only_lists_missing(code, err):
    """Whether qpdf only warns, which is its code 3, of pages without /Resources. Some samples have none from the start, and
    qpdf says so since 12.3. The engine tests compare how the pages look, so they see when the app itself loses a list."""
    lines = [line for line in err.splitlines() if line.strip() and "operation succeeded with warnings" not in line]
    return code == 3 and bool(lines) and all(line.endswith("Resources is missing or invalid; repairing") for line in lines)


def problems(file):
    secret = file.with_suffix(".password")
    password = secret.read_text(encoding="utf-8") if secret.exists() else ""
    found = []

    code, out, err = run("qpdf", f"--password={password}", "--check", file)
    if code and not only_lists_missing(code, err):
        found.append(f"qpdf: {(err or out).strip()[-300:]}")
    code, pages, _ = run("qpdf", f"--password={password}", "--show-npages", file)

    # Its commands cut a password off after 32 letters.
    if len(password) > 32:
        return found + mupdf_problems(file, password)
    keys = ("-opw", password, "-upw", password)
    code, out, err = run("pdfinfo", *keys, file)
    counted = re.search(r"^Pages:\s+(\d+)", out, re.MULTILINE)
    if code or not counted:
        found.append(f"Poppler: {err.strip()[-300:]}")
    elif counted.group(1) != pages.strip():
        found.append(f"Poppler sees {counted.group(1)} pages and qpdf {pages.strip()}")
    code, _, err = run("pdftotext", *keys, file, "-")
    if code or complaints(err):
        found.append(f"Poppler, text: {complaints(err)[-300:]}")
    return found + mupdf_problems(file, password)


def mupdf_problems(file, password):
    # Draws every page, without keeping the pictures.
    code, _, err = run("mutool", "draw", "-q", "-p", password, "-r", "40", "-F", "pgm", "-o", "/dev/null", file)
    if code or complaints(err):
        return [f"MuPDF: {complaints(err)[-300:]}"]
    return []


def main():
    files = sorted(Path(sys.argv[1]).glob("*.pdf")) if len(sys.argv) == 2 else []
    missing = [name for name in PROGRAMS if not shutil.which(name)]
    if not files or missing:
        sys.exit(f"Nothing was checked. Missing: {', '.join(missing) or 'the files'}\n{__doc__}")
    with ThreadPoolExecutor() as pool:
        results = list(pool.map(problems, files))
    for file, found in zip(files, results):
        for problem in found:
            print(f"PROBLEM: {file.name}: {problem}")
    bad = sum(1 for found in results if found)
    print(f"{len(files)} files, {bad} with problems")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
