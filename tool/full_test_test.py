#!/usr/bin/env python3
"""Tests of the scripts of the full test. Usage: python3 tool/full_test_test.py"""
import base64
import io
import json
import sys
import tarfile
import tempfile
import unittest
from pathlib import Path

sys.dont_write_bytecode = True

import full_test
import ios_test_log

PHONE = "iPhone 17 (0A1B2C3D-0000-1111-2222-333344445555) (Shutdown)"
PAD = "iPad Air (0A1B2C3D-0000-1111-2222-333344445556) (Shutdown)"


def log(*lines):
    return "\n".join(f"2026-01-02T03:04:05.1234567Z {line}" for line in lines)


class SharedAppTest(unittest.TestCase):
    def events(self, *events):
        return full_test.read_events([json.dumps(event) for event in events] + ["no event", "[1]"])

    def test_counts_tests_and_keeps_the_first_error(self):
        passed, failed, prints = self.events(
            {"type": "testStart", "test": {"id": 1, "name": "good"}},
            {"type": "testDone", "testID": 1, "result": "success", "hidden": False, "skipped": False},
            {"type": "testStart", "test": {"id": 2, "name": "bad"}},
            {"type": "error", "testID": 2, "error": "the reason"},
            {"type": "error", "testID": 2, "error": "what followed"},
            {"type": "print", "testID": 2, "message": "SPEED linux, 300 MB, open in ms: 40"},
            {"type": "testDone", "testID": 2, "result": "error", "hidden": False, "skipped": False},
            {"type": "testStart", "test": {"id": 3, "name": "left out"}},
            {"type": "testDone", "testID": 3, "result": "success", "hidden": False, "skipped": True},
        )
        self.assertEqual((passed, failed), (1, [("bad", "the reason")]))
        self.assertEqual(full_test.speeds(prints), {"300 MB, open in ms": 40})

    def test_a_file_that_does_not_load_is_a_failure(self):
        _, failed, _ = self.events(
            {"type": "testStart", "test": {"id": 1, "name": "loading a_test.dart"}},
            {"type": "error", "testID": 1, "error": "does not compile"},
            {"type": "testDone", "testID": 1, "result": "error", "hidden": True, "skipped": False},
        )
        self.assertEqual(failed, [("loading a_test.dart", "does not compile")])

    def test_says_only_what_became_much_slower(self):
        old = {"open in ms": 1000, "go in ms": 100, "memory in MB": 1000, "size in MB": 1}
        self.assertEqual(full_test.slower(old, {"open in ms": 1400, "go in ms": 350, "memory in MB": 1100, "size in MB": 9}), [])
        worse = full_test.slower(old, {"open in ms": 1600, "memory in MB": 1300, "new in ms": 9999})
        self.assertEqual(worse, ["open in ms: 1000 before, 1600 now", "memory in MB: 1000 before, 1300 now"])


class SwiftAppTest(unittest.TestCase):
    known = {"notes": ["iPhone, home: Text clipped | Search"], "times": {"iPhone, 300 MB, open": 2.0}}

    def test_a_good_run_needs_nothing(self):
        found = ios_test_log.read(
            log(
                PHONE,
                "Test Case '-[PDFAppTests.StressTests testALargeForm]' passed (1.0 seconds).",
                "AUDIT home: Text clipped | Search |  | 48 (1.0, 2.0, 3.0, 4.0)",
                "MEASURE 300 MB, open: 4.00 s, memory 900 MB",
                PAD,
                "Test Case '-[PDFAppTests.StressTests testALargeForm]' passed (1.0 seconds).",
            )
        )
        self.assertEqual(found["devices"], ["iPhone", "iPad"])
        self.assertEqual(ios_test_log.judge(found, self.known), ([], []))

    def test_failures_crashes_and_missing_devices_are_problems(self):
        found = ios_test_log.read(
            log(
                PHONE,
                "Test Case '-[PDFAppTests.StressTests testALargeForm]' failed (1.0 seconds).",
                "/Users/runner/work/A.swift:12: error: -[A testB] : something",
                "Restarting after unexpected exit, crash, or test timeout",
            )
        )
        problems, _ = ios_test_log.judge(found, self.known)
        self.assertEqual(len(problems), 5)
        self.assertIn("iPhone StressTests.testALargeForm failed", problems)
        self.assertIn("No test ran on the iPad", problems)

    def test_new_notes_and_slow_work_need_a_look(self):
        found = ios_test_log.read(log(PHONE, "AUDIT home: Contrast failed | 3 May at 6:38 AM |  | 1", "MEASURE 300 MB, open: 9.00 s, memory 9 MB"))
        _, looks = ios_test_log.judge(found, self.known)
        self.assertEqual(looks[0], "new note on accessibility: iPhone, home: Contrast failed | 0 month at 0:0")
        self.assertEqual(looks[1], "slower: iPhone, 300 MB, open, usually 2.0 s, now 9.0 s")

    def test_unpacks_the_pictures_of_the_log(self):
        packed = io.BytesIO()
        with tarfile.open(fileobj=packed, mode="w:gz") as pack:
            entry = tarfile.TarInfo("shots/iphone/home.jpg")
            entry.size = 4
            pack.addfile(entry, io.BytesIO(b"data"))
        text = base64.b64encode(packed.getvalue()).decode()
        lines = [f"PACK:{text[start : start + 40]}" for start in range(0, len(text), 40)]
        with tempfile.TemporaryDirectory() as folder:
            shots = ios_test_log.unpack(log("tar | sed 's/^/PACK:/'", *lines), Path(folder))
            self.assertEqual((shots / "iphone/home.jpg").read_bytes(), b"data")


try:
    from PIL import Image

    import compare_pictures
except ImportError:
    Image = None


@unittest.skipUnless(Image, "Pillow is not installed")
class PicturesTest(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.root = Path(folder.name)

    def draw(self, name, box=None):
        picture = Image.new("RGB", (100, 200), "white")
        if box:
            picture.paste("black", box)
        path = self.root / name
        path.parent.mkdir(parents=True, exist_ok=True)
        picture.save(path)

    def test_shows_only_what_changed(self):
        self.draw("before/same.png", (10, 50, 20, 60))
        self.draw("after/same.png", (10, 50, 20, 60))
        self.draw("before/clock.png")
        self.draw("after/clock.png", (0, 0, 100, 5))
        self.draw("before/moved.png", (10, 50, 20, 60))
        self.draw("after/moved.png", (12, 50, 22, 60))
        self.draw("before/gone.png")
        self.draw("after/new.png")
        changed, added, gone, sheets = compare_pictures.compare(self.root / "before", self.root / "after", self.root / "look", 0.05)
        self.assertEqual((changed, added, gone), (["moved.png"], ["new.png"], ["gone.png"]))
        self.assertEqual(len(sheets), 1)


if __name__ == "__main__":
    unittest.main()
