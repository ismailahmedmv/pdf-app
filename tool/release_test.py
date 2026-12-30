#!/usr/bin/env python3
"""Tests of the release scripts, with a stand-in for Google and Apple. Usage: python3 tool/release_test.py"""
import base64
import contextlib
import io
import json
import os
import subprocess
import sys
import tempfile
import threading
import unittest
import zipfile
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from unittest import mock

sys.dont_write_bytecode = True

import app_store
import play_store
import release
import release_check
import release_notes
from store_call import APP_ID, Stop


class Repository(unittest.TestCase):
    """A small copy of this repository, in a folder of its own."""

    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.root = Path(folder.name)
        self.git("init", "--quiet")
        for name in ("pubspec.yaml", "lib/core/app_info.dart", "ios-native/Config/App.xcconfig"):
            self.write(name, (release_check.ROOT / name).read_text(encoding="utf-8"))
        for app in ("app", "ios"):
            release.set_version(self.root, app, "1.0.0")
        self.commit()

    def git(self, *arguments):
        command = ["git", "-C", self.root, "-c", "user.name=Test", "-c", "user.email=test@example.invalid", *arguments]
        return subprocess.run(command, check=True, capture_output=True, text=True).stdout.strip()

    def write(self, path, text):
        file = self.root / path
        file.parent.mkdir(parents=True, exist_ok=True)
        file.write_text(text, encoding="utf-8")

    def commit(self):
        self.git("add", "--all")
        self.git("-c", "commit.gpgsign=false", "commit", "--quiet", "--allow-empty", "--message", "Change")
        return self.git("rev-parse", "HEAD")

    def fill_in(self, app="app", version="1.0.0", lines=(), notes="Faster."):
        release.prepare(self.root, (app,), version)
        reviewed = self.commit()
        name = f"releases/{app}-{version}.md"
        text = (self.root / name).read_text(encoding="utf-8").replace("## What is new\n", f"## What is new\n\n{notes}\n")
        words = {"Commit": reviewed, "Reviewer": "Somebody else", "Security review": "Pass", "Full test": "Pass", "Not checked": "Printers", "Systems": "Android, Mac"}
        for line, word in {**words, **dict.fromkeys(lines, "Nothing found")}.items():
            text = text.replace(f"\n{line}:\n", f"\n{line}: {word}\n")
        self.write(name, text)
        self.commit()


class GateTest(Repository):
    def for_testers(self, app="app"):
        return release.tester_problems(self.root, app)

    def for_stores(self, step="start", app="app"):
        return release.store_problems(self.root, app, step)

    def test_prepare_raises_every_version_and_makes_empty_records(self):
        changed = release.prepare(self.root, ("app", "ios"), "1.1.0")
        self.assertEqual(len(changed), 5)
        self.assertEqual(release_check.version_of(self.root, "app"), "1.1.0")
        self.assertEqual(release_check.version_of(self.root, "ios"), "1.1.0")
        self.assertIn("appVersion = '1.1.0'", (self.root / "lib/core/app_info.dart").read_text())
        self.assertRegex((self.root / "pubspec.yaml").read_text(), r"(?m)^version: 1\.1\.0\+\d+$")
        self.assertEqual(release.prepare(self.root, ("app", "ios"), "1.1.0"), [])
        # An empty record is no review.
        self.assertTrue(self.for_testers())
        with self.assertRaises(Stop):
            release.prepare(self.root, ("app",), "1.0.9")

    def test_android_alone_goes_out_with_a_record_for_android(self):
        self.fill_in()
        name = self.root / "releases/app-1.0.0.md"
        name.write_text(name.read_text().replace("Systems: Android, Mac", "Systems: Android"))
        self.assertEqual(release.tester_problems(self.root, "app", release.SYSTEMS["android"]), [])
        for choice in ("app", "both"):
            self.assertIn("does not cover Mac", release.tester_problems(self.root, "app", release.SYSTEMS[choice])[0])
        self.assertIn("does not cover Mac", self.for_stores()[0])
        release.prepare(self.root, ("ios",), "1.0.0")
        self.assertNotIn("Systems", (self.root / "releases/ios-1.0.0.md").read_text())

    def test_testers_need_the_review_and_get_a_version_once(self):
        self.assertIn("nobody has", self.for_testers()[0])
        self.fill_in()
        self.assertEqual(self.for_testers(), [])
        self.git("tag", "app-v1.0.0")
        self.assertEqual(self.for_testers(), ["The testers already have app 1.0.0. Raise the version"])

    def test_the_next_version_waits_for_the_checks_after_the_last(self):
        self.fill_in()
        self.git("tag", "app-v1.0.0")
        self.git("tag", "app-v0.9.0")
        self.fill_in(version="1.0.1")
        self.assertEqual(len(self.for_testers()), 2)
        self.assertIn("After 30 minutes", self.for_testers()[0])
        record = self.root / "releases/app-1.0.0.md"
        text = record.read_text().replace("\nAfter 30 minutes:", "\nAfter 30 minutes: Starts everywhere")
        # An urgent fix goes on with the reason why a check was not done.
        record.write_text(text.replace("\nAfter 24 hours:", "\nAfter 24 hours: Stopped after 2 hours, repaired by 1.0.1"))
        self.assertEqual(self.for_testers(), [])
        self.git("tag", "live-app-v1.0.0")
        self.assertEqual(len(self.for_testers()), 2)
        self.assertIn("Live after 30 minutes", self.for_testers()[0])

    def test_stores_get_only_what_testers_had(self):
        self.fill_in()
        self.assertEqual(len(self.for_stores()), 3)
        self.fill_in(lines=release.AFTER)
        self.assertEqual(self.for_stores(), ["The testers did not have app 1.0.0"])
        self.git("tag", "app-v1.0.0")
        self.assertEqual(self.for_stores(), [])
        self.assertTrue(self.for_stores("halt"))
        self.git("tag", "live-app-v1.0.0")
        self.assertIn("already went", self.for_stores()[0])
        self.assertEqual(self.for_stores("halt"), [])
        self.assertEqual(len(self.for_stores("everyone")), 2)

    def test_stores_do_not_get_code_that_changed_after_the_testers(self):
        self.fill_in(lines=release.AFTER)
        self.git("tag", "app-v1.0.0")
        self.write("lib/main.dart", "new")
        self.commit()
        self.assertIn("lib/main.dart changed after the testers got it", self.for_stores())

    def test_stores_need_a_text(self):
        self.fill_in(lines=release.AFTER, notes="")
        self.git("tag", "app-v1.0.0")
        self.assertIn("What is new", self.for_stores()[0])
        self.fill_in(app="ios", notes="x" * 501)
        with self.assertRaises(Stop):
            release_notes.of("ios", "1.0.0", self.root)

    def test_a_job_that_was_left_out_is_not_a_job_that_passed(self):
        jobs = ["gate", "safety", "checks", "apple", "android"]
        needs = {job: {"result": "success"} for job in jobs}
        self.assertEqual(release.not_ready("both", "rehearsal", needs), [])
        self.assertEqual(release.not_ready("ios", "rehearsal", {**needs, "android": {"result": "skipped"}}), [])
        self.assertEqual(release.not_ready("both", "testers", needs), ["apple-key: missing", "google-key: missing"])
        self.assertEqual(release.not_ready("ios", "testers", {**needs, "apple-key": {"result": "success"}}), [])
        self.assertEqual(release.not_ready("android", "testers", {**needs, "google-key": {"result": "success"}}), [])
        without_apple = {**needs, "apple": {"result": "skipped"}}
        self.assertEqual(release.not_ready("android", "rehearsal", without_apple), [])
        self.assertEqual(release.not_ready("app", "rehearsal", without_apple), ["apple: skipped"])
        self.assertEqual(release.not_ready("android", "rehearsal", {**needs, "android": {"result": "skipped"}}), ["android: skipped"])
        for result in ("skipped", "cancelled", "failure"):
            self.assertEqual(release.not_ready("app", "rehearsal", {**needs, "safety": {"result": result}}), [f"safety: {result}"])
        del needs["checks"]
        self.assertEqual(release.not_ready("app", "rehearsal", needs), ["checks: missing"])

    def test_only_the_stores_that_get_something_need_an_environment(self):
        both = ["testflight", "play-testing"]
        expected = {"both": both, "app": both, "android": ["play-testing"], "ios": ["testflight"]}
        self.assertEqual({choice: release.tester_environments(choice) for choice in release.APPS}, expected)
        with self.assertRaises(Stop):
            release.main(["1.0.0", "android", "--to", "stores"])

    def test_environments_must_be_limited_to_main(self):
        about = {"protection_rules": [], "deployment_branch_policy": {"custom_branch_policies": True}}
        branches = {"branch_policies": [{"name": "main"}]}

        def problems(about, branches, **more):
            return release.environment_problems("x", ask=lambda path: branches if path.endswith("policies") else about, **more)

        self.assertEqual(problems(about, branches), [])
        self.assertIn("no environment", problems(None, None)[0])
        self.assertIn("not limited", problems({**about, "deployment_branch_policy": None}, branches)[0])
        self.assertIn("not limited", problems(about, {"branch_policies": [{"name": "main"}, {"name": "*"}]})[0])
        self.assertIn("yes", problems(about, branches, needs_yes=True)[0])
        self.assertEqual(problems({**about, "protection_rules": [{"type": "required_reviewers"}]}, branches, needs_yes=True), [])


class StoreTest(unittest.TestCase):
    """`answers` maps "METHOD /path" to an answer, or to (status, answer). Everything else gets an empty answer."""

    def setUp(self):
        self.answers, self.calls = {}, []
        test = self

        class Handler(BaseHTTPRequestHandler):
            def handle_any(self):
                body = self.rfile.read(int(self.headers.get("Content-Length", 0)))
                with contextlib.suppress(ValueError):
                    body = json.loads(body)
                path = self.path.partition("?")[0]
                test.calls.append((f"{self.command} {path}", body))
                answer = test.answers.get(f"{self.command} {path}", {})
                if callable(answer):
                    answer = answer(body)
                status, answer = answer if isinstance(answer, tuple) else (200, answer)
                self.send_response(status)
                self.end_headers()
                self.wfile.write(json.dumps(answer).encode())

            do_GET = do_POST = do_PUT = do_PATCH = do_DELETE = handle_any

            def log_message(self, *_):
                pass

        server = HTTPServer(("127.0.0.1", 0), Handler)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        self.addCleanup(server.server_close)
        self.addCleanup(server.shutdown)
        self.address = f"http://127.0.0.1:{server.server_port}"
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.folder = Path(folder.name)
        self.use({"RELEASE_TEST_SERVER": self.address, "no_proxy": "127.0.0.1", **self.settings()})
        notes = mock.patch.object(release_notes, "of", lambda app, version: "Faster.")
        notes.start()
        self.addCleanup(notes.stop)
        self.log = io.StringIO()
        output = contextlib.redirect_stdout(self.log)
        output.__enter__()
        self.addCleanup(output.__exit__, None, None, None)

    def use(self, values):
        patch = mock.patch.dict(os.environ, values)
        patch.start()
        self.addCleanup(patch.stop)

    def sent(self, call):
        return [body for name, body in self.calls if name == call]


def message(*parts):
    """A protobuf message of texts and messages, to make a manifest as in a bundle."""

    def size(number):
        return bytes([number]) if number < 128 else bytes([number & 127 | 128]) + size(number >> 7)

    data = [(number, value.encode() if isinstance(value, str) else value) for number, value in parts]
    return b"".join(bytes([number << 3 | 2]) + size(len(value)) + value for number, value in data)


class PlayTest(StoreTest):
    API = f"/androidpublisher/v3/applications/{APP_ID}/edits"

    @classmethod
    def setUpClass(cls):
        folder = tempfile.TemporaryDirectory()
        cls.addClassCleanup(folder.cleanup)
        keystore = Path(folder.name, "real.jks")
        subprocess.run(
            [play_store.java_tool("keytool"), "-genkeypair", "-keystore", keystore, "-storepass", "correct horse", "-alias", "upload"]
            + ["-keyalg", "RSA", "-keysize", "2048", "-dname", "CN=Test"],
            check=True,
            capture_output=True,
        )
        cls.keystore = base64.b64encode(keystore.read_bytes()).decode()

    def settings(self):
        return {
            "ANDROID_KEYSTORE_BASE64": self.keystore,
            "ANDROID_KEYSTORE_PASSWORD": "correct horse",
            "PLAY_WORKLOAD_PROVIDER": "projects/123456/locations/global/workloadIdentityPools/github/providers/pdf-app",
            "PLAY_SERVICE_ACCOUNT": "uploads@some-project.iam.gserviceaccount.com",
            "ACTIONS_ID_TOKEN_REQUEST_URL": f"{self.address}/github?version=1",
            "ACTIONS_ID_TOKEN_REQUEST_TOKEN": "word",
        }

    def setUp(self):
        super().setUp()
        self.version = release_check.version_of(release_check.ROOT, "app")
        self.answers = {
            "GET /github": {"value": "github"},
            "POST /v1/token": {"access_token": "first"},
            f"POST /v1/projects/-/serviceAccounts/{os.environ['PLAY_SERVICE_ACCOUNT']}:generateAccessToken": {"accessToken": "pass"},
            f"POST {self.API}": {"id": "7"},
            f"GET {self.API}/7/bundles": {"bundles": [{"versionCode": 101}]},
            f"GET {self.API}/7/tracks": {"tracks": [{"track": "internal"}, {"track": "production"}]},
            f"POST /upload{self.API}/7/bundles": {"versionCode": 102},
        }

    def bundle(self, code=102, package=APP_ID, extra=()):
        application = message((3, "application"))
        attributes = [("package", package), ("versionCode", str(code)), ("versionName", self.version)]
        parts = [(4, message((2, name), (3, value))) for name, value in attributes]
        file = self.folder / "app.aab"
        with zipfile.ZipFile(file, "w") as archive:
            root = message((3, "manifest"), *parts, (5, message((1, application))))
            archive.writestr("base/manifest/AndroidManifest.xml", message((1, root)))
            archive.writestr(play_store.CONTACT, "\n")
            for name in extra:
                archive.writestr(name, "x")
        return str(file)

    def on_tracks(self, production=(), internal=None):
        tested = {"name": "1.0.1 (102)", "versionCodes": ["102"], "status": "completed"}
        tracks = [{"track": "internal", "releases": [internal or tested]}, {"track": "production", "releases": list(production)}]
        self.answers[f"GET {self.API}/7/tracks"] = {"tracks": tracks}

    def committed(self):
        return len(self.sent(f"POST {self.API}/7:commit"))

    def test_testers_get_a_signed_bundle_on_the_internal_track(self):
        bundle = self.bundle()
        play_store.testers(bundle)
        put = self.sent(f"PUT {self.API}/7/tracks/internal")
        release_ = {"name": f"{self.version} (102)", "versionCodes": ["102"], "status": "completed"}
        self.assertEqual(put, [{"track": "internal", "releases": [release_]}])
        self.assertEqual(self.committed(), 1)
        with zipfile.ZipFile(bundle) as archive:
            self.assertTrue(any(name.endswith(".RSA") for name in archive.namelist()))
        self.assertFalse([name for name, _ in self.calls if "tracks/production" in name])

    def test_an_app_that_was_never_published_gets_a_draft(self):
        self.answers[f"POST {self.API}/7:commit"] = lambda _: (
            (400, {"error": {"message": "Only releases with status draft may be created on draft app."}}) if self.committed() == 1 else {}
        )
        play_store.testers(self.bundle())
        self.assertEqual([put["releases"][0]["status"] for put in self.sent(f"PUT {self.API}/7/tracks/internal")], ["completed", "draft"])
        self.assertIn("::warning::", self.log.getvalue())

    def test_nothing_is_sent_when_the_bundle_or_a_key_is_wrong(self):
        wrong = [self.bundle, lambda: self.bundle(package="other.app"), lambda: self.bundle(extra=["META-INF/A.RSA"])]
        self.answers[f"GET {self.API}/7/bundles"] = {"bundles": [{"versionCode": 102}]}
        for make in [*wrong, lambda: self.bundle(extra=["other/dex/classes.dex"])]:
            with self.assertRaises(Stop):
                play_store.testers(make())
        for name in ("ANDROID_KEYSTORE_PASSWORD", "ANDROID_KEYSTORE_BASE64"):
            with mock.patch.dict(os.environ, {name: "very wrong"}), self.assertRaises(Stop) as stop:
                play_store.testers(self.bundle())
            self.assertIn(name, str(stop.exception))
            self.assertNotIn("very wrong", str(stop.exception))
        self.assertEqual(self.committed(), 0)
        self.assertFalse(self.sent(f"POST /upload{self.API}/7/bundles"))

    def test_the_log_does_not_name_the_account(self):
        words = "uploads@some-project.iam.gserviceaccount.com may not use project 123456"
        self.answers[f"POST {self.API}"] = (403, {"error": {"message": words}})
        with self.assertRaises(Stop) as stop:
            play_store.testers(self.bundle())
        self.assertIn("403: … may not use project …", str(stop.exception))

    def test_the_workflow_hears_whether_there_is_a_signed_bundle_to_keep(self):
        output = self.folder / "output"
        self.answers[f"POST {self.API}"] = (404, {"error": {"message": f"Package not found: {APP_ID}."}})
        with mock.patch.dict(os.environ, {"GITHUB_OUTPUT": str(output)}):
            with mock.patch.dict(os.environ, {"ANDROID_KEYSTORE_PASSWORD": "very wrong"}), self.assertRaises(Stop):
                play_store.testers(self.bundle())
            self.assertFalse(output.exists())
            with self.assertRaises(Stop) as stop:
                play_store.testers(self.bundle())
        self.assertIn("by hand", str(stop.exception))
        self.assertEqual(output.read_text(), "signed=yes\n")

    def test_trying_the_key_changes_nothing(self):
        play_store.main(["check"])
        edits = [name for name, _ in self.calls if "/edits" in name]
        self.assertEqual(edits, [f"POST {self.API}", f"GET {self.API}/7/bundles", f"DELETE {self.API}/7"])
        self.answers[f"POST {self.API}"] = (404, {"error": {"message": "Package not found"}})
        play_store.main(["check"])
        self.assertIn("::warning::", self.log.getvalue())
        self.answers[f"POST {self.API}"] = (403, {"error": {"message": "The caller does not have permission"}})
        with self.assertRaises(Stop):
            play_store.main(["check"])
        self.answers["POST /v1/token"] = (400, {"error_description": "The given credential is rejected by the attribute condition."})
        with self.assertRaises(Stop) as stop:
            play_store.main(["check"])
        self.assertIn("did not let this job in (400: The given credential is rejected", str(stop.exception))
        with mock.patch.dict(os.environ, {"ANDROID_KEYSTORE_PASSWORD": "very wrong"}), self.assertRaises(Stop) as stop:
            play_store.main(["check"])
        self.assertIn("ANDROID_KEYSTORE_PASSWORD", str(stop.exception))

    def test_the_contact_address_is_only_in_the_bundle(self):
        def inside(bundle):
            with zipfile.ZipFile(bundle) as archive:
                self.assertIsNone(archive.testzip())
                return {name: archive.read(name) for name in archive.namelist() if not name.startswith("META-INF/")}

        extra = ["base/dex/classes.dex", "base/lib/arm64-v8a/libapp.so"]
        before = inside(self.bundle(extra=extra))
        with mock.patch.dict(os.environ, {"CONTACT_EMAIL": " somebody@example.invalid\n"}):
            play_store.testers(self.bundle(extra=extra))
        self.assertEqual(inside(self.folder / "app.aab"), {**before, play_store.CONTACT: b"somebody@example.invalid"})
        self.assertNotIn("somebody", self.log.getvalue())
        self.assertNotIn("CONTACT_EMAIL", self.log.getvalue())
        # A version without an address goes out too.
        play_store.testers(self.bundle(extra=extra))
        self.assertEqual(inside(self.folder / "app.aab"), before)
        self.assertIn("::warning::CONTACT_EMAIL is missing", self.log.getvalue())
        sent = self.committed()
        with mock.patch.dict(os.environ, {"CONTACT_EMAIL": "somebody at example"}), self.assertRaises(Stop) as stop:
            play_store.testers(self.bundle())
        self.assertNotIn("somebody", str(stop.exception))
        self.assertEqual(self.committed(), sent)
        filled = self.bundle()
        play_store.put_in_contact(filled, "somebody@example.invalid")
        with self.assertRaises(Stop):
            play_store.put_in_contact(filled, "other@example.invalid")

    def test_the_next_build_is_one_higher_than_any_at_google(self):
        def number(**more):
            output = self.folder / "output"
            output.write_text("")
            with mock.patch.dict(os.environ, {"GITHUB_OUTPUT": str(output), **more}):
                play_store.main(["check"])
            return output.read_text()

        self.assertEqual(number(), "build=102\n")
        self.assertEqual(number(LOWEST_BUILD="150"), "build=150\n")
        for wrong in ("0", "x", "-1", "1\nios=9"):
            with self.assertRaises(Stop):
                number(LOWEST_BUILD=wrong)
        self.answers[f"GET {self.API}/7/bundles"] = {}
        self.assertEqual(number(), "build=1\n")
        self.answers[f"POST {self.API}"] = (404, {"error": {"message": "Package not found"}})
        self.assertEqual(number(), "build=1\n")

    def test_a_rehearsal_leaves_the_bundle_alone_and_calls_nobody(self):
        bundle = self.bundle()
        before = Path(bundle).read_bytes()
        play_store.rehearse(bundle)
        self.assertEqual(Path(bundle).read_bytes(), before)
        self.assertEqual(self.calls, [])

    def test_an_update_goes_to_a_part_of_the_people_and_then_to_all(self):
        old = {"name": "1.0.0 (101)", "versionCodes": ["101"], "status": "completed"}
        self.on_tracks([old])
        play_store.start("1.0.1")
        part = self.sent(f"PUT {self.API}/7/tracks/production")[0]["releases"]
        self.assertEqual((part[0]["status"], part[0]["userFraction"], part[0]["versionCodes"]), ("inProgress", 0.1, ["102"]))
        self.assertEqual(part[1], old)
        self.on_tracks(part)
        play_store.change_rollout("1.0.1", "halt")
        play_store.change_rollout("1.0.1", "everyone")
        halted, everyone = [put["releases"] for put in self.sent(f"PUT {self.API}/7/tracks/production")[1:]]
        self.assertEqual((halted[0]["status"], halted[0]["userFraction"], halted[1]), ("halted", 0.1, old))
        self.assertEqual([(item["status"], "userFraction" in item) for item in everyone], [("completed", False)])

    def test_a_first_release_goes_to_everybody(self):
        self.on_tracks()
        play_store.start("1.0.1")
        first = self.sent(f"PUT {self.API}/7/tracks/production")[0]["releases"]
        self.assertEqual([(item["status"], "userFraction" in item) for item in first], [("completed", False)])

    def test_stores_do_not_get_what_testers_did_not_have(self):
        self.on_tracks(internal={"name": "1.0.1 (102)", "versionCodes": ["102"], "status": "draft"})
        for version in ("1.0.1", "1.0.2"):
            with self.assertRaises(Stop):
                play_store.start(version)
        self.on_tracks([{"name": "1.0.0 (101)", "versionCodes": ["101"], "status": "inProgress", "userFraction": 0.1}])
        with self.assertRaises(Stop):
            play_store.start("1.0.1")
        self.assertEqual(self.committed(), 0)


class AppStoreTest(StoreTest):
    def settings(self):
        make = ["openssl", "genpkey", "-algorithm", "EC", "-pkeyopt", "ec_paramgen_curve:P-256"]
        self.key = subprocess.run(make, check=True, capture_output=True, text=True).stdout
        return {"ASC_KEY_ID": "ABCDE12345", "ASC_ISSUER_ID": "12345678-1234-1234-1234-123456789012", "ASC_KEY_P8": self.key}

    def setUp(self):
        super().setUp()
        self.answers = {
            "GET /v1/apps": {"data": [{"type": "apps", "id": "1", "attributes": {"bundleId": APP_ID}}]},
            "GET /v1/builds": {"data": [{"type": "builds", "id": "2", "attributes": {"version": "102"}}]},
            "GET /v1/apps/1/appStoreVersions": {"data": []},
            "POST /v1/appStoreVersions": {"data": self.page("new", "1.0.1", "PREPARE_FOR_SUBMISSION")},
            "GET /v1/appStoreVersions/new/appStoreVersionLocalizations": {
                "data": [{"type": "appStoreVersionLocalizations", "id": "en"}]
            },
            "GET /v1/reviewSubmissions": {"data": []},
            "POST /v1/reviewSubmissions": {"data": {"type": "reviewSubmissions", "id": "5"}},
            "GET /v1/reviewSubmissions/5/items": {"data": []},
            "GET /v1/reviewSubmissions/5": {"data": {"attributes": {"state": "WAITING_FOR_REVIEW"}}},
        }

    def page(self, number, version, state):
        attributes = {"versionString": version, "appVersionState": state}
        return {"type": "appStoreVersions", "id": number, "attributes": attributes}

    def submitted(self):
        return [body["data"]["attributes"] for body in self.sent("PATCH /v1/reviewSubmissions/5")]

    def test_the_pass_is_signed_so_that_apple_can_read_it(self):
        for _ in range(20):  # The two numbers of a signature are sometimes shorter.
            head, claims, signature = app_store.sign_in().split(".")
            raw = base64.urlsafe_b64decode(signature + "==")
            self.assertEqual(len(raw), 64)
            numbers = [int.from_bytes(part, "big") for part in (raw[:32], raw[32:])]
            whole = b"".join(b"\x02" + bytes([len(part)]) + part for part in (n.to_bytes(n.bit_length() // 8 + 1, "big") for n in numbers))
            files = {name: self.folder / name for name in ("key", "signature", "text")}
            files["key"].write_text(self.key)
            files["signature"].write_bytes(b"\x30" + bytes([len(whole)]) + whole)
            files["text"].write_text(f"{head}.{claims}")
            check = ["openssl", "dgst", "-sha256", "-prverify", files["key"], "-signature", files["signature"], files["text"]]
            subprocess.run(check, check=True, capture_output=True)

    def test_a_first_version_goes_to_review_without_what_apple_refuses(self):
        app_store.start("ios", "1.0.1")
        self.assertEqual(self.sent("PATCH /v1/appStoreVersions/new/relationships/build"), [{"data": {"type": "builds", "id": "2"}}])
        item = self.sent("POST /v1/reviewSubmissionItems")[0]["data"]["relationships"]
        self.assertEqual(item["appStoreVersion"]["data"]["id"], "new")
        self.assertEqual(self.submitted(), [{"submitted": True}])
        self.assertFalse(self.sent("POST /v1/appStoreVersionPhasedReleases"))
        self.assertFalse(self.sent("PATCH /v1/appStoreVersionLocalizations/en"))

    def test_an_update_has_a_text_and_comes_in_parts(self):
        self.answers["GET /v1/apps/1/appStoreVersions"] = {"data": [self.page("old", "1.0.0", "READY_FOR_DISTRIBUTION")]}
        app_store.start("mac", "1.0.1")
        created = self.sent("POST /v1/appStoreVersions")[0]["data"]["attributes"]
        self.assertEqual((created["platform"], created["versionString"]), ("MAC_OS", "1.0.1"))
        text = self.sent("PATCH /v1/appStoreVersionLocalizations/en")[0]["data"]["attributes"]
        self.assertEqual(text, {"whatsNew": "Faster."})
        self.assertEqual(len(self.sent("POST /v1/appStoreVersionPhasedReleases")), 1)

    def test_a_page_that_never_went_out_is_used_again(self):
        self.answers["GET /v1/apps/1/appStoreVersions"] = {"data": [self.page("new", "1.0.0", "REJECTED")]}
        self.answers["PATCH /v1/appStoreVersions/new"] = {"data": self.page("new", "1.0.1", "REJECTED")}
        app_store.start("ios", "1.0.1")
        self.assertFalse(self.sent("POST /v1/appStoreVersions"))
        self.assertEqual(self.sent("PATCH /v1/appStoreVersions/new")[0]["data"]["attributes"]["versionString"], "1.0.1")

    def test_trying_the_key_only_looks(self):
        with self.assertRaises(Stop):
            app_store.main(["check"])
        with mock.patch.dict(os.environ, {"APPLE_TEAM_ID": "ABCDE12345"}):
            app_store.main(["check"])
            self.assertEqual([name for name, _ in self.calls], ["GET /v1/apps", "GET /v1/builds", "GET /v1/builds"])
            self.answers["GET /v1/apps"] = {"data": []}
            with self.assertRaises(Stop):
                app_store.main(["check"])

    def test_iphones_count_from_1_with_each_version_and_macs_do_not(self):
        output = self.folder / "output"
        asked = []
        find = app_store.Store.find

        def listen(store, path, **filters):
            asked.append(filters)
            return find(store, path, **filters)

        def builds(*versions):
            return {"data": [{"type": "builds", "id": "2", "attributes": {"version": version}} for version in versions]}

        with (
            mock.patch.dict(os.environ, {"APPLE_TEAM_ID": "ABCDE12345", "GITHUB_OUTPUT": str(output)}),
            mock.patch.object(app_store.Store, "find", listen),
        ):
            # Apple lists the newest first, and 9 is not higher than 10.
            for answer, expected in ((builds(), 1), (builds("9", "10", "2.1"), 11)):
                output.write_text("")
                self.answers["GET /v1/builds"] = answer
                app_store.main(["check"])
                self.assertEqual(output.read_text(), f"ios={expected}\nmac={expected}\n")
        ios, mac = asked[1:3]
        version = release_check.version_of(release_check.ROOT, "ios")
        self.assertEqual((ios["filter_preReleaseVersion__platform"], ios["filter_preReleaseVersion__version"]), ("IOS", version))
        self.assertEqual(mac["filter_preReleaseVersion__platform"], "MAC_OS")
        self.assertNotIn("filter_preReleaseVersion__version", mac)

    def test_nothing_is_submitted_when_something_is_wrong(self):
        wrong = {
            "GET /v1/builds": {"data": []},
            "GET /v1/apps/1/appStoreVersions": {"data": [self.page("new", "1.0.1", "IN_REVIEW")]},
            "GET /v1/reviewSubmissions/5/items": {"data": [{"relationships": {"appStoreVersion": {"data": {"id": "other"}}}}]},
        }
        for call, answer in wrong.items():
            with mock.patch.dict(self.answers, {call: answer}), self.assertRaises(Stop):
                app_store.start("ios", "1.0.1")
        self.assertEqual(self.submitted(), [])

    def test_apple_sending_it_back_at_once_is_a_failure(self):
        self.answers["GET /v1/reviewSubmissions/5"] = {"data": {"attributes": {"state": "READY_FOR_REVIEW"}}}
        with self.assertRaises(Stop):
            app_store.start("ios", "1.0.1")

    def test_halt_pauses_only_what_is_running(self):
        self.answers["GET /v1/apps/1/appStoreVersions"] = {"data": [self.page("new", "1.0.1", "READY_FOR_DISTRIBUTION")]}
        with self.assertRaises(Stop):
            app_store.halt("ios", "1.0.1")
        phases = {"type": "appStoreVersionPhasedReleases", "id": "9", "attributes": {"phasedReleaseState": "ACTIVE"}}
        self.answers["GET /v1/appStoreVersions/new/appStoreVersionPhasedRelease"] = {"data": phases}
        app_store.halt("ios", "1.0.1")
        change = self.sent("PATCH /v1/appStoreVersionPhasedReleases/9")[0]["data"]["attributes"]
        self.assertEqual(change, {"phasedReleaseState": "PAUSED"})


if __name__ == "__main__":
    unittest.main()
