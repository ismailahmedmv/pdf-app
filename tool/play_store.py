#!/usr/bin/env python3
"""Signs the Android bundle and brings it to Google Play. Used by release.yml and stores.yml.

  play_store.py rehearse app.aab    look inside and sign a copy with a key made for the moment. Sends nothing
  play_store.py check               try the key and the way in, without changing anything
  play_store.py testers app.aab     sign with the real key and give it to the internal testers
  play_store.py start 1.0.0         give the version that the testers have to 10% of the people
  play_store.py everyone 1.0.0      give it to everybody
  play_store.py halt 1.0.0          stop giving it to more people

There is no Google key. GitHub vouches for the job, and Google answers with a pass for half an hour.
RELEASING.md, "Setting up once", lists the settings it reads.
"""
import base64
import os
import re
import shutil
import subprocess
import sys
import tempfile
import urllib.parse
import zipfile
from pathlib import Path

import release_check
import release_notes
from store_call import APP_ID, Stop, StoreError, call, give, next_build, setting

ALIAS = "upload"
API = f"androidpublisher/v3/applications/{APP_ID}"
FIRST_PART = 0.1
CONTACT = "base/assets/flutter_assets/assets/contact.txt"
SIGNATURE = r"META-INF/[^/]+\.(SF|RSA|DSA|EC)"


# What is in the bundle


def fields(data):
    """The fields of one protobuf message, as (number, value)."""
    at = 0

    def number():
        nonlocal at
        value = shift = 0
        while True:
            byte = data[at]
            at += 1
            value |= (byte & 127) << shift
            shift += 7
            if byte < 128:
                return value

    while at < len(data):
        tag = number()
        kind = tag & 7
        if kind == 0:
            yield tag >> 3, number()
            continue
        if kind not in (1, 2, 5):
            raise ValueError("not a protobuf message")
        size = {1: 8, 5: 4}.get(kind) or number()
        yield tag >> 3, data[at : at + size]
        at += size


def manifest(data):
    """The attributes of <manifest> and <application>. The form is XmlNode in Resources.proto of Android's aapt2."""
    found = {}

    def read(node, inside):
        element = dict(fields(node)).get(1)
        if element is None:
            return
        parts = list(fields(element))
        name = next(value for number, value in parts if number == 3).decode()
        if inside and name != "application":
            return
        for number, value in parts:
            if number == 4:
                attribute = dict(fields(value))
                found[f"{name}.{attribute[2].decode()}"] = attribute.get(3, b"").decode()
            elif number == 5 and not inside:
                read(value, True)

    read(data, False)
    return found


def look_inside(bundle):
    """Returns the version code and the version, and stops for anything but an unsigned release of this app."""
    with zipfile.ZipFile(bundle) as archive:
        names = archive.namelist()
        about = manifest(archive.read("base/manifest/AndroidManifest.xml"))
    extra = {name.split("/")[0] for name in names if "/" in name} - {"base", "BUNDLE-METADATA", "META-INF"}
    if extra:
        raise Stop(f"The bundle has parts that do not belong there: {', '.join(sorted(extra))}")
    if any(re.fullmatch(SIGNATURE, name) for name in names):
        raise Stop("The bundle is already signed")
    if about.get("manifest.package") != APP_ID:
        raise Stop(f"The bundle is not {APP_ID}")
    for flag in ("debuggable", "testOnly"):
        if about.get(f"application.{flag}", "false") != "false":
            raise Stop(f"The bundle is a test build ({flag})")
    code, version = int(about["manifest.versionCode"]), about["manifest.versionName"]
    expected = release_check.version_of(release_check.ROOT, "app")
    if version != expected:
        raise Stop(f"The bundle is version {version}, but the app says {expected}")
    print(f"Android {version} ({code}), {Path(bundle).stat().st_size / 1e6:.0f} MB")
    return code, version


def put_in_contact(bundle, address):
    """Writes the address that Settings shows into the bundle. Everybody can read this repository, its logs and the files of
    its runs, so the address goes in here, after the last file that others can download. Nothing else in the bundle changes."""
    made = f"{bundle}.new"
    with zipfile.ZipFile(bundle) as old:
        if old.namelist().count(CONTACT) != 1 or old.read(CONTACT).strip():
            raise Stop(f"{CONTACT} is missing from the bundle, or something is in it already")
        with zipfile.ZipFile(made, "w") as new:
            for entry in old.infolist():
                new.writestr(entry, address.encode() if entry.filename == CONTACT else old.read(entry))
    os.replace(made, bundle)


def contact_address():
    """The address, or nothing. Never says what is in the setting."""
    if not os.environ.get("CONTACT_EMAIL", "").strip():
        print("::warning::CONTACT_EMAIL is missing, so Settings shows the public page for problems and no address.")
        return ""
    return setting("CONTACT_EMAIL", r"[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+")


# Signing


def java_tool(name):
    return str(Path(os.environ["JAVA_HOME"], "bin", name)) if os.environ.get("JAVA_HOME") else name


def sign(bundle, keystore, password):
    """Google checks this signature, and then signs with the key that phones see."""
    # Java reads the password from its environment, so that no command line shows it.
    environment = {name: value for name, value in os.environ.items() if not name.startswith(("ANDROID_KEYSTORE", "PLAY_", "CONTACT_"))}
    signed = subprocess.run(
        [java_tool("jarsigner"), "-keystore", keystore, "-storepass:env", "PASSWORD", "-keypass:env", "PASSWORD"]
        + ["-sigalg", "SHA256withRSA", "-digestalg", "SHA-256", bundle, ALIAS],
        env={**environment, "PASSWORD": password},
        capture_output=True,
        text=True,
    )
    if signed.returncode:
        if "password was incorrect" in signed.stdout or "Cannot recover key" in signed.stdout:
            raise Stop("ANDROID_KEYSTORE_PASSWORD is not the password of that key file")
        if "Certificate chain not found" in signed.stdout:
            raise Stop(f'The key file has no key called "{ALIAS}"')
        raise Stop("jarsigner could not sign the bundle")
    # jarsigner also ends well for a file that it left without a signature.
    with zipfile.ZipFile(bundle) as archive:
        if not any(re.fullmatch(SIGNATURE, name) for name in archive.namelist()):
            raise Stop("jarsigner did not sign the bundle")
    print("Signed")


def sign_with_the_real_key(bundle, folder):
    password = setting("ANDROID_KEYSTORE_PASSWORD", r".+")
    try:
        key = base64.b64decode(os.environ.get("ANDROID_KEYSTORE_BASE64", ""))
    except ValueError:
        key = b""
    # A Java key file starts with FEEDFEED, and a PKCS 12 one with 30.
    if not key.startswith((b"\xfe\xed\xfe\xed", b"\x30")):
        raise Stop("ANDROID_KEYSTORE_BASE64 is missing or is not a key file in base64")
    keystore = Path(folder, "upload.jks")
    with open(os.open(keystore, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600), "wb") as file:
        file.write(key)
    sign(bundle, keystore, password)


def rehearse(bundle):
    look_inside(bundle)
    with tempfile.TemporaryDirectory() as folder:
        copy = shutil.copy(bundle, folder)
        # An address that belongs to nobody.
        put_in_contact(copy, "nobody@example.invalid")
        keystore = Path(folder, "rehearsal.jks")
        subprocess.run(
            [java_tool("keytool"), "-genkeypair", "-keystore", keystore, "-storepass", "rehearsal", "-keypass", "rehearsal"]
            + ["-alias", ALIAS, "-keyalg", "RSA", "-keysize", "2048", "-validity", "1", "-dname", "CN=Rehearsal"],
            check=True,
            capture_output=True,
        )
        sign(copy, keystore, "rehearsal")
    print("Rehearsed with a key that no longer exists. Nothing was sent.")


# Google


def google(address):
    """Where a Google service answers. A test puts a stand-in there."""
    return os.environ.get("RELEASE_TEST_SERVER") or f"https://{address}.googleapis.com"


def secrets():
    account, provider = os.environ.get("PLAY_SERVICE_ACCOUNT", "").strip(), os.environ.get("PLAY_WORKLOAD_PROVIDER", "").strip()
    return [account, provider, account.partition("@")[2].partition(".")[0], *re.findall(r"projects/(\d+)", provider)]


def sign_in():
    provider = setting("PLAY_WORKLOAD_PROVIDER", r"projects/\d+/locations/global/workloadIdentityPools/[\w-]+/providers/[\w-]+")
    account = setting("PLAY_SERVICE_ACCOUNT", r"[\w-]+@[\w-]+\.iam\.gserviceaccount\.com")
    audience = urllib.parse.quote(f"https://iam.googleapis.com/{provider}", safe="")
    hide = secrets()
    try:
        word = call(
            "GET",
            f"{os.environ['ACTIONS_ID_TOKEN_REQUEST_URL']}&audience={audience}",
            os.environ["ACTIONS_ID_TOKEN_REQUEST_TOKEN"],
            secrets=hide,
        )["value"]
        exchange = {
            "audience": f"//iam.googleapis.com/{provider}",
            "grantType": "urn:ietf:params:oauth:grant-type:token-exchange",
            "requestedTokenType": "urn:ietf:params:oauth:token-type:access_token",
            "scope": "https://www.googleapis.com/auth/cloud-platform",
            "subjectTokenType": "urn:ietf:params:oauth:token-type:jwt",
            "subjectToken": word,
        }
        first = call("POST", f"{google('sts')}/v1/token", body=exchange, secrets=hide)["access_token"]
        wish = {"scope": ["https://www.googleapis.com/auth/androidpublisher"], "lifetime": "1800s"}
        address = f"{google('iamcredentials')}/v1/projects/-/serviceAccounts/{account}:generateAccessToken"
        return call("POST", address, first, wish, hide)["accessToken"]
    except KeyError:
        raise Stop("GitHub gave this job no way to prove who it is (permission id-token)") from None
    except StoreError as error:
        raise Stop(f"Google did not let this job in ({error}). Run tool/setup_play.sh again, then wait five minutes") from None


class Edit:
    """One set of changes. Google Play changes nothing before `commit`."""

    def __init__(self, token):
        self.token = token
        self.home = google("androidpublisher")
        try:
            self.path = f"{API}/edits/{self.ask('POST', f'{API}/edits', {})['id']}"
        except StoreError as error:
            raise Stop(
                f"Google Play did not open the app ({error}). The app must exist in Play Console with a first bundle that was "
                "uploaded by hand, and the service account needs its permissions there"
            ) from None

    def ask(self, method, path, body=None):
        return call(method, f"{self.home}/{path}", self.token, body, secrets())

    def get(self, what):
        return self.ask("GET", f"{self.path}/{what}")

    def track(self, *names):
        """The releases of a track, and the name that Google uses for it."""
        tracks = {track["track"]: track.get("releases", []) for track in self.get("tracks").get("tracks", [])}
        name = next((name for name in names if name in tracks), names[0])
        return name, tracks.get(name, [])

    def put(self, name, releases):
        self.ask("PUT", f"{self.path}/tracks/{name}", {"track": name, "releases": releases})

    def commit(self):
        # Without this wish Google would take back a review that is under way.
        self.ask("POST", f"{self.path}:commit?changesInReviewBehavior=ERROR_IF_IN_REVIEW", b"")


def release_of(releases, version):
    """The newest release of this version. Its name is made by `testers`."""
    found = [release for release in releases if re.fullmatch(re.escape(version) + r" \(\d+\)", release.get("name", ""))]
    return max(found, key=lambda release: max(map(int, release["versionCodes"])), default=None)


def used_builds(edit):
    return [item["versionCode"] for item in edit.get("bundles").get("bundles", [])]


def check():
    """Tries the key and the way into Google Play, and gives the workflow the next build number. Changes nothing there."""
    with tempfile.TemporaryDirectory() as folder:
        trial = Path(folder, "trial.zip")
        with zipfile.ZipFile(trial, "w") as archive:
            archive.writestr("trial", "trial")
        sign_with_the_real_key(str(trial), folder)
    token = sign_in()
    print("Google let this job in.")
    try:
        edit = Edit(token)
    except Stop as problem:
        # Google also says this about an app that never had a bundle.
        if "(404: " not in str(problem):
            raise
        print(f"::warning::{problem}. If no bundle was ever uploaded, this can be normal.")
        give("build", next_build([]))
        return
    # Google never takes a number twice, also not for another version. Its users see only the version.
    build = next_build(used_builds(edit))
    edit.ask("DELETE", edit.path)
    give("build", build)
    print(f"The next build is {release_check.version_of(release_check.ROOT, 'app')} ({build}).")
    print("Google Play opened the app. Nothing was changed.")


def testers(bundle):
    code, version = look_inside(bundle)
    if address := contact_address():
        put_in_contact(bundle, address)
    with tempfile.TemporaryDirectory() as folder:
        sign_with_the_real_key(bundle, folder)
    # From here on, release.yml keeps the signed bundle for the owner if Google does not take it.
    give("signed", "yes")
    edit = Edit(sign_in())
    used = used_builds(edit)
    if used and code <= max(used):
        raise Stop(f"Google Play already has build {max(used)}, and this is {code}. Start a new release, which takes the next number")
    # Google's guide calls this track "qa", and its answers say "internal". Never name another one here.
    name, _ = edit.track("internal", "qa")
    edit.ask("POST", f"upload/{edit.path}/bundles?uploadType=media", Path(bundle).read_bytes())
    release = {"name": f"{version} ({code})", "versionCodes": [str(code)], "status": "completed"}
    try:
        edit.put(name, [release])
        edit.commit()
        print("The internal testers get it from Google Play.")
    except StoreError as error:
        if "draft app" not in str(error):
            raise
        edit.put(name, [{**release, "status": "draft"}])
        edit.commit()
        print(
            "::warning::Google Play still counts this as an app that was never published, so the build waits as a draft. "
            "Play Console, Testing, Internal testing, Edit release, Save and publish gives it to the testers."
        )


def start(version):
    edit = Edit(sign_in())
    tested = release_of(edit.track("internal", "qa")[1], version)
    if not tested or tested["status"] != "completed":
        raise Stop(f"The internal testers do not have version {version}")
    _, live = edit.track("production")
    release = {
        "name": tested["name"],
        "versionCodes": tested["versionCodes"],
        "releaseNotes": [{"language": "en-US", "text": release_notes.of("app", version)}],
    }
    before = [old for old in live if old["status"] == "completed"]
    if any(old["status"] in ("inProgress", "halted") for old in live):
        raise Stop("Another version is still being given out in parts. Finish that one first")
    # Google cannot give out a first release in parts.
    release.update({"status": "inProgress", "userFraction": FIRST_PART} if before else {"status": "completed"})
    edit.put("production", [release, *before])
    edit.commit()
    print(f"Sent {tested['name']} to Google for {'10% of the people' if before else 'everybody, because it is the first'}.")


def change_rollout(version, step):
    edit = Edit(sign_in())
    _, live = edit.track("production")
    release = release_of(live, version)
    if not release:
        raise Stop(f"Google Play is not giving out version {version}")
    others = [old for old in live if old is not release]
    if step == "everyone":
        release = {name: value for name, value in release.items() if name != "userFraction"}
        edit.put("production", [{**release, "status": "completed"}])
    else:
        edit.put("production", [{**release, "status": "halted"}, *others])
    edit.commit()
    print("Everybody gets it now." if step == "everyone" else "Stopped. Nobody else gets it.")


def main(arguments):
    steps = {
        "rehearse": rehearse,
        "testers": testers,
        "start": start,
        "everyone": lambda version: change_rollout(version, "everyone"),
        "halt": lambda version: change_rollout(version, "halt"),
    }
    if arguments == ["check"]:
        check()
        return
    if len(arguments) != 2 or arguments[0] not in steps:
        sys.exit(__doc__)
    steps[arguments[0]](arguments[1])


if __name__ == "__main__":
    try:
        main(sys.argv[1:])
    except Stop as problem:
        sys.exit(f"::error::Google Play: {problem}")
