#!/usr/bin/env python3
"""Updates the shared app from an older version on this computer, and says whether everything is still there.

  python3 tool/update_test.py --before app-v1.0.0

The code of that version runs test/update/leave.dart, which uses the app as a person does over some days and leaves files,
settings, a signature and unfinished work of every tool in a folder. Then test/update/find_test.dart starts this version on
that folder, looks for all of it, goes on with each work and looks into the finished file. It takes about three minutes and
ends with PASS or FAIL. The whole logs are in build/full-test, beside the folder `left`.
"""
import argparse
import json
import shutil
import sys

sys.dont_write_bytecode = True

import full_test

LEAVE = "test/update/leave.dart"
FIND = "test/update/find_test.dart"


def give_leave_test(version, folder):
    """Each version has its own, which knows all that it keeps. Only 0.1.0 has none, and gets the one from here."""
    if full_test.git("ls-tree", "--name-only", f"{version}^{{commit}}", LEAVE):
        return
    for name in (LEAVE, "test/update/update_tester.dart"):
        (folder / name).parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(full_test.ROOT / name, folder / name)


def update(options):
    """What the version before has left must still be there, and of use."""
    left = full_test.OUT / "left"
    shutil.rmtree(left, ignore_errors=True)
    old = full_test.other_version(options)
    give_leave_test(options.before, old)
    _, problems, _ = full_test.flutter_test("update-before", LEAVE, f"--dart-define=left={left}", folder=old)
    if problems:
        return "FAIL", [f"{options.before} could not leave everything, so nothing was looked at", *problems[:5]]
    _, problems, _ = full_test.flutter_test("update", FIND, f"--dart-define=left={left}")
    works = ", ".join(json.loads((left / "left.json").read_text(encoding="utf-8"))["works"])
    return full_test.result(problems, f"files, places, settings and signature of {options.before}, and its unfinished work: {works}")


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--before", required=True, help="the version that people have now: a tag, commit or branch")
    state, lines = update(parser.parse_args())
    print(f"{state}  {lines[0]}")
    for line in lines[1:]:
        print(f"  {line}")
    sys.exit(1 if state == "FAIL" else 0)


if __name__ == "__main__":
    main()
