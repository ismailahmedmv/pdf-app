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
from types import SimpleNamespace
from unittest import mock

sys.dont_write_bytecode = True

import check_saved_files
import full_test
import ios_test_log
import update_test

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

    def test_says_why_a_screen_test_failed(self):
        printed = "══╡ EXCEPTION CAUGHT BY FLUTTER TEST FRAMEWORK ╞══\nThe following TestFailure was thrown running a test:\n"
        printed += "Expected: <2>\n  Actual: <1>\n   Which: is less\n\nWhen the exception was thrown, this was the stack:\n#4 main"
        _, failed, _ = self.events(
            {"type": "testStart", "test": {"id": 1, "name": "bad"}},
            {"type": "print", "testID": 1, "message": printed},
            {"type": "error", "testID": 1, "error": "Test failed. See exception logs above."},
            {"type": "testDone", "testID": 1, "result": "error", "hidden": False, "skipped": False},
        )
        self.assertEqual(failed, [("bad", "   Which: is less\nExpected: <2>\n  Actual: <1>")])

    def test_says_only_what_became_much_slower(self):
        old = {"open in ms": 1000, "go in ms": 100, "memory in MB": 1000, "size in MB": 1}
        self.assertEqual(full_test.slower(old, {"open in ms": 1400, "go in ms": 350, "memory in MB": 1100, "size in MB": 9}), [])
        worse = full_test.slower(old, {"open in ms": 1600, "memory in MB": 1300, "new in ms": 9999})
        self.assertEqual(worse, ["open in ms: 1000 before, 1600 now", "memory in MB: 1000 before, 1300 now"])


class OptionsTest(unittest.TestCase):
    def test_no_version_is_taken_for_an_option_of_git(self):
        with mock.patch.object(full_test, "git") as git, self.assertRaisesRegex(SystemExit, "no version --output=x"):
            full_test.other_version(SimpleNamespace(before="--output=x"))
        git.assert_not_called()

    def test_every_test_that_takes_pictures_is_there(self):
        for test in full_test.PICTURE_TESTS:
            self.assertTrue((full_test.ROOT / test).exists(), test)


class SavedFilesTest(unittest.TestCase):
    def test_lets_only_the_warning_about_missing_lists_pass(self):
        missing = "WARNING: a.pdf, object 3 0 at offset 133: kid 0 (from 0) Resources is missing or invalid; repairing\n"
        end = "qpdf: operation succeeded with warnings\n"
        self.assertTrue(check_saved_files.only_lists_missing(3, missing + end))
        self.assertFalse(check_saved_files.only_lists_missing(3, missing + "WARNING: a.pdf: file is damaged\n" + end))
        self.assertFalse(check_saved_files.only_lists_missing(2, missing))
        self.assertFalse(check_saved_files.only_lists_missing(3, end))


class UpdateTest(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.old, self.out = Path(folder.name, "old"), Path(folder.name, "out")
        (self.out / "left").mkdir(parents=True)

    def update(self, leaves=(), finds=(), own=""):
        """The result when the tests of the old and the new version have these problems, and which tests ran."""
        ran = []

        def flutter_test(name, test, define, folder=full_test.ROOT):
            ran.append((test, folder))
            left = Path(define.removeprefix("--dart-define=left="))
            self.assertEqual(left.exists(), test == update_test.FIND)
            left.mkdir(exist_ok=True)
            (left / "left.json").write_text('{"works": {"scan": {}, "answers": {}}}')
            return 1, list(finds if test == update_test.FIND else leaves), []

        with mock.patch.multiple(
            full_test, OUT=self.out, flutter_test=flutter_test, other_version=lambda options: self.old, git=lambda *_: own
        ):
            state, lines = update_test.update(SimpleNamespace(before="v1"))
        return state, lines, ran

    def test_the_old_version_leaves_and_the_new_one_looks(self):
        state, lines, ran = self.update()
        self.assertEqual((state, len(lines)), ("PASS", 1))
        self.assertIn("scan, answers", lines[0])
        self.assertEqual(ran, [(update_test.LEAVE, self.old), (update_test.FIND, full_test.ROOT)])

    def test_says_what_is_gone(self):
        self.assertEqual(self.update(finds=["the signature"])[:2], ("FAIL", ["1 failed", "the signature"]))

    def test_looks_at_nothing_when_the_old_version_could_not_leave_it(self):
        state, lines, ran = self.update(leaves=["no scan"])
        self.assertEqual((state, lines[1:], len(ran)), ("FAIL", ["no scan"], 1))

    def test_only_a_version_without_a_test_gets_the_one_from_here(self):
        self.update(own=update_test.LEAVE)
        self.assertFalse(self.old.exists())
        self.update()
        self.assertEqual((self.old / update_test.LEAVE).read_text(), (full_test.ROOT / update_test.LEAVE).read_text())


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
