#!/usr/bin/env python3
"""Tests of release_check.py. Usage: python3 tool/release_check_test.py"""
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

sys.dont_write_bytecode = True

import release_check


class ReleaseCheckTest(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.root = Path(folder.name)
        self.git("init", "--quiet")
        self.write("pubspec.yaml", "name: pdf_app\nversion: 1.2.0+7\n")
        self.write("ios-native/Config/App.xcconfig", "MARKETING_VERSION = 1.3.0\n")
        self.write("lib/main.dart", "one")
        self.reviewed = self.commit()

    def git(self, *arguments):
        command = ["git", "-C", self.root, "-c", "user.name=Test", "-c", "user.email=test@example.invalid", *arguments]
        return subprocess.run(command, check=True, capture_output=True, text=True).stdout.strip()

    def write(self, path, text):
        file = self.root / path
        file.parent.mkdir(parents=True, exist_ok=True)
        file.write_text(text, encoding="utf-8")

    def commit(self):
        self.git("add", "--all")
        self.git("-c", "commit.gpgsign=false", "commit", "--quiet", "--message", "Change")
        return self.git("rev-parse", "HEAD")

    def review(self, name="app-1.2.0", result="Pass", test="Pass", commit=None, missing="Printers", systems="Systems: Android, Mac"):
        lines = [
            "# Record",
            "",
            f"Commit: {commit or self.reviewed}",
            "Reviewer: Somebody else",
            f"Security review: {result}",
            f"Full test: {test}",
            f"Not checked: {missing}",
            systems if name.startswith("app") else "",
            "",
        ]
        self.write(f"releases/{name}.md", "\n".join(lines))
        self.commit()

    def problems(self, app="app"):
        return release_check.problems(self.root, app)

    def test_allows_a_reviewed_version(self):
        self.review()
        self.review(name="ios-1.3.0", result="Pass with notes")
        self.assertEqual(self.problems(), [])
        self.assertEqual(self.problems("ios"), [])

    def test_stops_without_a_review_of_this_version(self):
        self.review(name="app-1.1.0")
        self.assertIn("nobody has", self.problems()[0])

    def test_stops_on_a_block_and_on_an_unknown_result(self):
        self.review(result="Block")
        self.assertEqual(self.problems(), ["Security review blocks this version"])
        self.review(test="Block")
        self.assertEqual(self.problems(), ["Full test blocks this version"])
        self.review(result="Looks fine")
        self.assertIn("must be one of", self.problems()[0])

    def test_only_the_systems_of_the_record_may_go_out(self):
        self.review()
        self.assertEqual(release_check.problems(self.root, "app", ("Android",)), [])
        self.assertEqual(release_check.problems(self.root, "app", release_check.SYSTEMS), ["app-1.2.0.md does not cover Windows, Linux, Web"])
        for line in ("", "Systems:", "Systems: Android, Phone"):
            self.review(systems=line)
            self.assertIn("needs a line 'Systems:'", self.problems()[0])

    def test_a_changed_release_script_counts_for_both_apps(self):
        for path in release_check.RELEASE_FILES:
            self.assertTrue((release_check.ROOT / path).exists(), path)
            self.assertTrue(release_check.belongs_to("app", path) and release_check.belongs_to("ios", path))
        self.assertFalse(release_check.belongs_to("ios", "tool/play_store.py"))

    def test_stops_when_a_line_is_empty(self):
        self.review(missing="")
        self.assertIn("Not checked", self.problems()[0])

    def test_stops_when_the_app_changed_after_the_review(self):
        self.review()
        self.write("lib/main.dart", "two")
        self.commit()
        self.assertEqual(self.problems(), ["lib/main.dart changed after the review"])

    def test_sees_a_file_that_moved_between_the_apps(self):
        self.review()
        self.git("mv", "lib/main.dart", "ios-native/main.dart")
        self.commit()
        self.assertEqual(self.problems(), ["lib/main.dart changed after the review"])

    def test_leaves_guides_and_the_other_app_alone(self):
        self.review()
        self.write("AGENTS.md", "New words")
        self.write("ios-native/PDFApp/App.swift", "new")
        self.commit()
        self.assertEqual(self.problems(), [])

    def test_stops_for_a_commit_that_is_not_in_the_version(self):
        self.review(commit="0" * 40)
        self.assertIn("not part of", self.problems()[0])
        self.review(commit=self.reviewed[:8])
        self.assertIn("in full", self.problems()[0])


if __name__ == "__main__":
    unittest.main()
