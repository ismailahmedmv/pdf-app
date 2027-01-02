#!/usr/bin/env python3
"""Runs the parts of the full test of the shared app that need no person, and ends with one short list.

  python3 tool/full_test.py --before app-v1.0.0     compares pictures and speed with that version, commit or branch, and
                                                    updates from it
  python3 tool/full_test.py --only pictures,taps    some of the parts: code, files, pictures, taps, update, speed
  python3 tool/full_test.py --quick                 fewer taps, to try the script itself

PASS needs nothing. LOOK names something that only a person or an agent can judge. FAIL has the test and its first lines, and
the whole log is in build/full-test. The unit and screen tests run on GitHub for every change: this only asks whether they
passed. It needs what tool/check_saved_files.py needs, and Pillow. On Linux without a screen it uses xvfb-run.
RELEASING.md has the parts that nobody can script.
"""
import argparse
import json
import os
import platform
import random
import re
import shutil
import subprocess
import sys
import time
from pathlib import Path

sys.dont_write_bytecode = True

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "build" / "full-test"
PICTURE_TESTS = (
    "test/screens",
    "test/workspace/layout_test.dart",
    # Questions, lists and menus that only come up on the way.
    "test/edit/edit_answers_test.dart",
    "test/edit/edit_upgrades_test.dart",
    "test/home/kept_view_test.dart",
    "test/reader/reader_view_test.dart",
    "test/sign/details_test.dart",
    "test/workspace/arrivals_test.dart",
    "test/workspace/lock_question_test.dart",
)
# Slower than this, and by more than the second number in ms, is worth a look. One computer differs that much by itself.
SLOWER, MARGIN = 1.5, 300
MORE_MEMORY = 1.2


def git(*arguments):
    return subprocess.run(["git", "-C", ROOT, *arguments], capture_output=True, text=True).stdout.strip()


def read_events(lines):
    """What `flutter test --reporter json` says: how many tests passed, the failures with their first lines, and prints."""
    names, errors, failed, prints, passed = {}, {}, [], [], 0
    for line in lines:
        try:
            event = json.loads(line)
        except ValueError:
            continue
        if not isinstance(event, dict):
            continue
        kind = event.get("type")
        if kind == "testStart":
            names[event["test"]["id"]] = event["test"]["name"]
        elif kind == "print":
            prints.append(event["message"])
            if "EXCEPTION CAUGHT BY" in event["message"]:
                errors.setdefault(event["testID"], reason(event["message"]))
        elif kind == "error":
            errors.setdefault(event["testID"], event["error"])
        elif kind == "testDone" and not event.get("hidden"):
            if event["result"] == "success":
                passed += not event.get("skipped")
            else:
                failed.append(event["testID"])
        elif kind == "testDone" and event["result"] != "success":
            failed.append(event["testID"])
    return passed, [(names.get(test, "?"), errors.get(test, "no message")) for test in failed], prints


def reason(printed):
    """Of what a screen test prints when it fails, just the problem. The difference comes first, because the rest can be long."""
    text = re.split(r"The following [^\n]*:\n", printed.split("\nWhen the exception was thrown")[0], maxsplit=1)[-1]
    return "\n".join(sorted(text.splitlines(), key=lambda line: not line.lstrip().startswith("Which:")))


def flutter_test(name, *arguments, folder=ROOT, before=(), environment=None):
    """Runs tests with their whole output in a log. Returns the number that passed, the problems and what was printed."""
    OUT.mkdir(parents=True, exist_ok=True)
    log = OUT / f"{name}.log"
    command = [*before, "flutter", "test", "--reporter", "json", *arguments]
    with open(log, "w", encoding="utf-8") as out:
        code = subprocess.run(command, cwd=folder, stdout=out, stderr=subprocess.STDOUT, env={**os.environ, **(environment or {})}).returncode
    with open(log, encoding="utf-8", errors="replace") as lines:
        passed, failed, prints = read_events(lines)
    problems = [f"{test}\n{shorten(error)}" for test, error in failed]
    if not problems and (code or not passed):
        tail = log.read_text(encoding="utf-8", errors="replace").splitlines()[-5:]
        problems = [f"The tests did not run to their end:\n{shorten(chr(10).join(tail))}"]
    return passed, problems, prints


def shorten(text, lines=6, width=200):
    kept = [line.rstrip()[:width] for line in text.splitlines() if line.strip(" ═\t")]
    return "\n".join(f"    {line}" for line in kept[:lines])


def result(problems, good, looks=()):
    if problems:
        return "FAIL", [f"{len(problems)} failed", *problems[:5]]
    return ("LOOK", [good, *looks]) if looks else ("PASS", [good])


def code(options):
    """The code check here, and the tests that GitHub ran for this commit."""
    done = subprocess.run(["flutter", "analyze", "--no-pub"], cwd=ROOT, capture_output=True, text=True)
    if done.returncode:
        return "FAIL", ["flutter analyze:", shorten(done.stdout)]
    looks = []
    if git("status", "--porcelain", "--untracked-files=no"):
        looks.append("There are changes here that are not committed")
    commit = git("rev-parse", "HEAD")
    place = re.search(r"github\.com[:/](.+?)(?:\.git)?$", git("remote", "get-url", "origin"))
    if not place or not shutil.which("gh"):
        return result([], "code check", [*looks, "Look at GitHub whether every check passed"])
    asked = subprocess.run(
        ["gh", "api", f"repos/{place.group(1)}/commits/{commit}/check-runs?per_page=100&check_name=Everything%20passed", "--jq", ".check_runs[].conclusion"],
        capture_output=True,
        text=True,
    )
    if "success" not in asked.stdout.split():
        looks.append(f"GitHub has no green 'Everything passed' for {commit[:7]}")
    return result([], "code check" if looks else "code check, and every check at GitHub", looks)


def files(options):
    """The engine tests, and their files in three other programs."""
    saved = OUT / "saved"
    shutil.rmtree(saved, ignore_errors=True)
    saved.mkdir(parents=True)
    passed, problems, _ = flutter_test("engine", "test/engine", environment={"ENGINE_TEST_OUTPUT": str(saved)})
    done = subprocess.run([sys.executable, ROOT / "tool/check_saved_files.py", saved], capture_output=True, text=True)
    lines = (done.stdout or done.stderr).strip().splitlines()
    if done.returncode:
        problems += [line[:300] for line in lines if line.startswith("PROBLEM")] or [shorten(done.stderr)]
    return result(problems, f"{passed} engine tests; {lines[-1] if lines else 'no files'} in qpdf, Poppler and MuPDF")


def other_version(options):
    """A folder with the version to compare with, which stays for the next run."""
    # Git would take a name with a dash in front for an option.
    commit = "" if options.before.startswith("-") else git("rev-parse", "--verify", f"{options.before}^{{commit}}")
    if not commit:
        sys.exit(f"There is no version {options.before}")
    folder = OUT / f"version-{commit[:12]}"
    if not (folder / "pubspec.yaml").exists():
        git("worktree", "prune")
        done = subprocess.run(["git", "-C", ROOT, "worktree", "add", "--detach", folder, commit], capture_output=True, text=True)
        if done.returncode:
            sys.exit(done.stderr)
    subprocess.run(["flutter", "pub", "get"], cwd=folder, check=True, capture_output=True)
    return folder


def make_pictures(name, folder):
    shutil.rmtree(folder / "build/screens", ignore_errors=True)
    tests = [test for test in PICTURE_TESTS if (folder / test).exists()]
    return flutter_test(name, *tests, "--dart-define=screens=true", folder=folder)


def pictures(options):
    """Every screen in every look must fit. Only the pictures that changed need eyes."""
    import compare_pictures

    passed, problems, _ = make_pictures("pictures", ROOT)
    made = compare_pictures.pictures(ROOT / "build/screens")
    good = f"{passed} tests of what fits, {len(made)} pictures"
    sheets = OUT / "look"
    shutil.rmtree(sheets, ignore_errors=True)
    if not options.before:
        compare_pictures.draw_sheets([(name, [("", path)]) for name, path in made.items()], sheets, "all")
        return result(problems, good, [f"Nothing to compare with, so look at all of them: {sheets}"])
    old = other_version(options)
    if not (old / "build/screens").exists():
        make_pictures("pictures-before", old)
    changed, added, gone, _ = compare_pictures.compare(old / "build/screens", ROOT / "build/screens", sheets)
    good += f", {len(changed)} changed and {len(added)} new since {options.before}"
    looks = [f"Look at the changed ones: {sheets}"] if changed or added else []
    if gone:
        looks.append(f"{len(gone)} pictures are gone: {', '.join(gone[:5])}")
    return result(problems, good, looks)


def taps(options):
    """Random taps in each layout. The numbers are new each time, and in the result, so that a failure can be repeated."""
    count = 120 if options.quick else 2000
    seeds = random.sample(range(10_000, 1_000_000), 1 if options.quick else 3)
    problems = []
    for seed in seeds:
        _, found, _ = flutter_test(f"taps-{seed}", "test/random_taps_test.dart", f"--dart-define=taps={count}", f"--dart-define=seed={seed}")
        problems += [f"seed {seed}: {problem}" for problem in found]
    return result(problems, f"{count} each on phone, tablet and computer, seeds {', '.join(map(str, seeds))}")


def update(options):
    """This version goes on with everything that the one before has left."""
    import update_test

    return update_test.update(options)


def speeds(prints):
    """The numbers of integration_test/speed.dart, by name."""
    found = {}
    for line in prints:
        match = re.match(r"SPEED \w+, (.+): (\d+)$", line)
        if match:
            found[match.group(1)] = int(match.group(2))
    return found


def slower(old, new):
    worse = []
    for name, value in new.items():
        if name not in old or "size in MB" in name:
            continue
        if "memory" in name:
            bad = value > old[name] * MORE_MEMORY
        else:
            bad = value > old[name] * SLOWER and value - old[name] > MARGIN
        if bad:
            worse.append(f"{name}: {old[name]} before, {value} now")
    return worse


def speed(options):
    """A PDF of 1,000 pages and one of 300 MB in the real app, on this computer."""
    system = {"Darwin": "macos", "Windows": "windows"}.get(platform.system(), "linux")
    screen = ["xvfb-run", "--auto-servernum"] if system == "linux" and not os.environ.get("DISPLAY") else []

    def measure(name, folder):
        return flutter_test(name, "integration_test/speed.dart", "-d", options.device or system, folder=folder, before=screen)

    if options.before:
        # The first run on a computer opens the file in up to twice the time, whatever the version. So it does not count.
        measure("speed-warm-up", ROOT)
    _, problems, prints = measure("speed", ROOT)
    now = speeds(prints)
    good = ", ".join(f"{name} {value}" for name, value in now.items() if re.search(r"open in|turn a page|memory", name))
    if not options.before:
        return result(problems, good, ["Nothing to compare with"])
    _, _, prints = measure("speed-before", other_version(options))
    before = speeds(prints)
    if not before:
        return result(problems, good, [f"{options.before} could not be measured: {OUT / 'speed-before.log'}"])
    return result(problems, good, slower(before, now))


PARTS = {"code": code, "files": files, "pictures": pictures, "taps": taps, "update": update, "speed": speed}


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--before")
    parser.add_argument("--only")
    parser.add_argument("--quick", action="store_true")
    parser.add_argument("--device", help="where the speed is measured, from `flutter devices`")
    options = parser.parse_args()
    wanted = options.only.split(",") if options.only else [name for name in PARTS if options.before or name != "update"]
    unknown = [name for name in wanted if name not in PARTS]
    if unknown:
        parser.error(f"There is no part {', '.join(unknown)}")
    if "update" in wanted and not options.before:
        parser.error("The part update needs --before")

    print(f"Full test of the shared app, {git('rev-parse', '--short', 'HEAD')}")
    failed = False
    # One after the other, because two runs of `flutter test` in one folder disturb each other.
    for name in wanted:
        start = time.monotonic()
        try:
            state, lines = PARTS[name](options)
        except (OSError, ImportError, subprocess.SubprocessError) as problem:
            state, lines = "FAIL", [f"could not run: {problem}"]
        failed |= state == "FAIL"
        print(f"{state}  {name} ({round((time.monotonic() - start) / 60)} min): {lines[0]}", flush=True)
        for line in lines[1:]:
            print(f"  {line}", flush=True)
    left = [name for name in PARTS if name not in wanted]
    if left:
        print(f"NOT RUN  {', '.join(left)}")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
