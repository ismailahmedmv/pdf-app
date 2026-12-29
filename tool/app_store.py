#!/usr/bin/env python3
"""Sends a version that is in TestFlight to Apple's review, and stops it. Used by stores.yml.

  app_store.py start ios 1.0.0    the Swift app for iPhone and iPad
  app_store.py start mac 1.0.0    the shared app for the Mac
  app_store.py halt ios 1.0.0     pause the release in parts
  app_store.py check              try the key, and give the workflow the next build numbers. Changes nothing

After Apple's yes the version comes out by itself: an update over 7 days, the first version for everybody at once.
The page in the store (texts, pictures, price, privacy, age) must exist already. Needs ASC_KEY_ID, ASC_ISSUER_ID and
ASC_KEY_P8.
"""
import base64
import json
import os
import subprocess
import sys
import tempfile
import time
import urllib.parse
from pathlib import Path

import release_check
import release_notes
from store_call import APP_ID, Stop, call, give, next_build, setting

SYSTEMS = {"ios": ("IOS", "ios"), "mac": ("MAC_OS", "app")}
PUBLIC = ("READY_FOR_DISTRIBUTION", "REPLACED_WITH_NEW_VERSION", "READY_FOR_SALE")
OPEN = ("PREPARE_FOR_SUBMISSION", "DEVELOPER_REJECTED", "REJECTED", "METADATA_REJECTED", "INVALID_BINARY")


def plain(data):
    return base64.urlsafe_b64encode(data).rstrip(b"=")


def raw_signature(der):
    """OpenSSL writes two numbers in DER. A web token has them as 32 bytes each."""
    first = 4 + der[3]
    numbers = der[4:first], der[first + 2 : first + 2 + der[first + 1]]
    return b"".join(number.lstrip(b"\0").rjust(32, b"\0") for number in numbers)


def sign_in():
    key_id = setting("ASC_KEY_ID", r"[A-Z0-9]{10}")
    issuer = setting("ASC_ISSUER_ID", r"[0-9a-fA-F-]{36}")
    key = setting("ASC_KEY_P8", r"-----BEGIN PRIVATE KEY-----.+-----END PRIVATE KEY-----").replace("\r", "")
    now = int(time.time())
    head = {"alg": "ES256", "kid": key_id, "typ": "JWT"}
    claims = {"iss": issuer, "iat": now, "exp": now + 900, "aud": "appstoreconnect-v1"}
    text = b".".join(plain(json.dumps(part).encode()) for part in (head, claims))
    with tempfile.TemporaryDirectory() as folder:
        file = Path(folder, "key.p8")
        with open(os.open(file, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600), "w", encoding="ascii") as out:
            out.write(key + "\n")
        signed = subprocess.run(["openssl", "dgst", "-sha256", "-sign", file], input=text, capture_output=True)
    if signed.returncode:
        raise Stop("ASC_KEY_P8 is not a working key")
    return b".".join([text, plain(raw_signature(signed.stdout))]).decode()


class Store:
    def __init__(self, token):
        self.token = token
        self.home = os.environ.get("RELEASE_TEST_SERVER") or "https://api.appstoreconnect.apple.com"

    def ask(self, method, path, body=None):
        secrets = [os.environ.get("ASC_KEY_ID"), os.environ.get("ASC_ISSUER_ID")]
        return call(method, f"{self.home}/v1/{path}", self.token, body, secrets).get("data")

    def find(self, path, **filters):
        """`filter_app` becomes `filter[app]`, and two underscores become a dot."""
        named = {
            f"filter[{name[7:].replace('__', '.')}]" if name.startswith("filter_") else name: value
            for name, value in filters.items()
        }
        return self.ask("GET", f"{path}?{urllib.parse.urlencode(named)}")

    def create(self, kind, attributes, **links):
        data = {"type": kind, "relationships": {name: {"data": thing(item)} for name, item in links.items()}}
        if attributes:
            data["attributes"] = attributes
        return self.ask("POST", kind, {"data": data})

    def change(self, item, **attributes):
        return self.ask("PATCH", f"{item['type']}/{item['id']}", {"data": {**thing(item), "attributes": attributes}})


def thing(item):
    return {"type": item["type"], "id": item["id"]}


def state_of(version):
    return version["attributes"].get("appVersionState") or version["attributes"].get("appStoreState")


def find_app(store):
    apps = store.find("apps", filter_bundleId=APP_ID)
    if not apps:
        raise Stop("The app does not exist in App Store Connect yet, or the key may not see it")
    return next(app for app in apps if app["attributes"]["bundleId"] == APP_ID)


def versions_of(store, app, platform):
    return store.find(f"apps/{app['id']}/appStoreVersions", filter_platform=platform, limit=200)


def prepare_version(store, app, platform, versions, version):
    """The page of this version in App Store Connect, new or taken over from one that never went out."""
    same = next((item for item in versions if item["attributes"]["versionString"] == version), None)
    if same and state_of(same) not in OPEN:
        raise Stop(f"Version {version} is already at Apple ({state_of(same)})")
    unfinished = same or next((item for item in versions if state_of(item) in OPEN), None)
    wish = {"versionString": version, "releaseType": "AFTER_APPROVAL"}
    if unfinished:
        return store.change(unfinished, **wish)
    return store.create("appStoreVersions", {"platform": platform, **wish}, app=app)


def submit(store, app, platform, page):
    waiting = store.find("reviewSubmissions", filter_app=app["id"], filter_platform=platform, filter_state="READY_FOR_REVIEW")
    submission = waiting[0] if waiting else store.create("reviewSubmissions", {"platform": platform}, app=app)
    items = store.find(f"reviewSubmissions/{submission['id']}/items", include="appStoreVersion")
    inside = [(item["relationships"].get("appStoreVersion", {}).get("data") or {}).get("id") for item in items]
    if not inside:
        store.create("reviewSubmissionItems", None, reviewSubmission=submission, appStoreVersion=page)
    elif inside != [page["id"]]:
        raise Stop("Something else already waits to be sent to Apple. Look at it in App Store Connect first")
    store.change(submission, submitted=True)
    # Apple can say yes to this and still send it back at once.
    if store.ask("GET", f"reviewSubmissions/{submission['id']}")["attributes"]["state"] == "READY_FOR_REVIEW":
        raise Stop("Apple did not accept the version for review. App Store Connect says why")


def start(system, version):
    platform, record = SYSTEMS[system]
    notes = release_notes.of(record, version)
    store = Store(sign_in())
    app = find_app(store)
    builds = store.find(
        "builds",
        filter_app=app["id"],
        filter_preReleaseVersion__version=version,
        filter_preReleaseVersion__platform=platform,
        filter_processingState="VALID",
        filter_expired="false",
        sort="-uploadedDate",
        limit=1,
    )
    if not builds:
        raise Stop(f"TestFlight has no build of version {version} that is ready")
    versions = versions_of(store, app, platform)
    is_update = any(state_of(item) in PUBLIC for item in versions)
    page = prepare_version(store, app, platform, versions, version)
    store.ask("PATCH", f"appStoreVersions/{page['id']}/relationships/build", {"data": thing(builds[0])})
    if is_update:
        # Apple takes neither of these for a first version.
        for text in store.find(f"appStoreVersions/{page['id']}/appStoreVersionLocalizations", limit=200):
            store.change(text, whatsNew=notes)
        if not store.ask("GET", f"appStoreVersions/{page['id']}/appStoreVersionPhasedRelease"):
            store.create("appStoreVersionPhasedReleases", {"phasedReleaseState": "INACTIVE"}, appStoreVersion=page)
    submit(store, app, platform, page)
    print(f"Sent {system} {version}, build {builds[0]['attributes']['version']}, to Apple's review.")


def halt(system, version):
    platform, _ = SYSTEMS[system]
    store = Store(sign_in())
    versions = versions_of(store, find_app(store), platform)
    page = next((item for item in versions if item["attributes"]["versionString"] == version), None)
    phases = page and store.ask("GET", f"appStoreVersions/{page['id']}/appStoreVersionPhasedRelease")
    if not phases or phases["attributes"]["phasedReleaseState"] != "ACTIVE":
        raise Stop(f"{system} {version} is not being released in parts, so there is nothing to pause")
    store.change(phases, phasedReleaseState="PAUSED")
    print("Paused. People can still update by hand.")


def next_build_of(store, app, system):
    """iPhone and iPad count from 1 again with each version. The Mac may not: there Apple wants a higher number than ever."""
    platform, record = SYSTEMS[system]
    version = release_check.version_of(release_check.ROOT, record)
    only = {"filter_preReleaseVersion__version": version} if system == "ios" else {}
    builds = store.find(
        "builds", filter_app=app["id"], filter_preReleaseVersion__platform=platform, **only, sort="-uploadedDate", limit=200
    )
    # A build that was sent by hand may be called 1.2.3.
    build = next_build(int(item["attributes"]["version"].split(".")[0]) for item in builds)
    print(f"The next build for {system} is {version} ({build}).")
    return build


def check():
    setting("APPLE_TEAM_ID", r"[A-Z0-9]{10}")
    store = Store(sign_in())
    app = find_app(store)
    for system in SYSTEMS:
        give(system, next_build_of(store, app, system))
    print("Apple let the key in, and it sees the app. Only signing a build shows whether its role is Admin.")


def main(arguments):
    steps = {"start": start, "halt": halt}
    if arguments == ["check"]:
        check()
        return
    if len(arguments) != 3 or arguments[0] not in steps or arguments[1] not in SYSTEMS:
        sys.exit(__doc__)
    steps[arguments[0]](*arguments[1:])


if __name__ == "__main__":
    try:
        main(sys.argv[1:])
    except Stop as problem:
        sys.exit(f"::error::App Store: {problem}")
