#!/usr/bin/env python3
"""Fails when a version may not be released: its security review or its full test is missing, out of date or not passed.

Usage: python3 tool/release_check.py app        (or ios, for the Swift app)
       python3 tool/release_check.py --tag app-v1.0.0
RELEASING.md describes both. Their record is releases/app-1.0.0.md or releases/ios-1.0.0.md.
"""
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VERSIONS = {
    "app": ("pubspec.yaml", r"^version:\s*([\d.]+)"),
    "ios": ("ios-native/Config/App.xcconfig", r"^MARKETING_VERSION\s*=\s*([\d.]+)"),
}
FIELDS = ("Commit", "Reviewer", "Security review", "Full test", "Not checked")
RESULTS = ("Pass", "Pass with notes", "Block")
# The systems of the shared app. A record names those that were tested, and only they may go out with it.
SYSTEMS = ("Android", "Mac", "Windows", "Linux", "Web")
# What both apps are checked and released with. A change here needs a new look at both.
RELEASE_FILES = (
    ".github/workflows/checks.yml",
    ".github/workflows/ios-native.yml",
    ".github/workflows/keys.yml",
    ".github/workflows/release.yml",
    ".github/workflows/safety.yml",
    ".github/workflows/stores.yml",
    "tool/app_store.py",
    "tool/archive_apple.sh",
    "tool/release.py",
    "tool/release_check.py",
    "tool/release_notes.py",
    "tool/send_to_testflight.sh",
    "tool/store_call.py",
)


def git(root, *arguments):
    return subprocess.run(["git", "-C", root, *arguments], capture_output=True, text=True)


def version_of(root, app):
    file, pattern = VERSIONS[app]
    return re.search(pattern, (Path(root) / file).read_text(encoding="utf-8"), re.MULTILINE).group(1)


def belongs_to(app, path):
    """Whether a changed file can change this app. Guides cannot."""
    if path.endswith(".md"):
        return False
    if path in RELEASE_FILES:
        return True
    return path.startswith("ios-native/") == (app == "ios")


def problems(root, app, systems=()):
    """Why this version of the app may not go out. `systems` are those of the shared app that would get it."""
    record = Path(root) / "releases" / f"{app}-{version_of(root, app)}.md"
    if not record.exists():
        return [f"{record.name} is missing: nobody has reviewed and tested this version"]
    text = record.read_text(encoding="utf-8")
    fields = dict(re.findall(r"^([A-Z][a-z ]+):[ \t]*(\S.*?)[ \t]*$", text, re.MULTILINE))
    found = [f"{record.name} has no line that starts with '{name}:'" for name in FIELDS if name not in fields]
    if found:
        return found
    for name in ("Security review", "Full test"):
        if fields[name] not in RESULTS:
            return [f"{name} must be one of: {', '.join(RESULTS)}"]
        if fields[name] == "Block":
            return [f"{name} blocks this version"]
    if app == "app":
        tested = [system.strip() for system in fields.get("Systems", "").split(",") if system.strip()]
        unknown = [system for system in tested if system not in SYSTEMS]
        if unknown or not tested:
            return [f"{record.name} needs a line 'Systems:' with some of: {', '.join(SYSTEMS)}"]
        missing = [system for system in systems if system not in tested]
        if missing:
            return [f"{record.name} does not cover {', '.join(missing)}"]
    commit = fields["Commit"]
    if not re.fullmatch(r"[0-9a-f]{40}", commit):
        return ["The commit must be written in full, with 40 characters"]
    if git(root, "merge-base", "--is-ancestor", commit, "HEAD").returncode:
        return ["The reviewed commit is not part of this version"]
    # Without renames, so that a file that moved is seen under both names.
    changed = git(root, "diff", "--name-only", "--no-renames", "-z", commit, "HEAD")
    if changed.returncode:
        return [f"Git cannot compare with the reviewed commit: {changed.stderr.strip()}"]
    return [f"{path} changed after the review" for path in changed.stdout.split("\0") if path and belongs_to(app, path)]


def main():
    arguments = sys.argv[1:]
    tag = re.fullmatch(r"(app|ios)-v([\d.]+)", arguments[1]) if len(arguments) == 2 and arguments[0] == "--tag" else None
    app = tag.group(1) if tag else arguments[0] if len(arguments) == 1 else None
    if app not in VERSIONS:
        sys.exit(__doc__)
    found = problems(ROOT, app)
    if tag and tag.group(2) != version_of(ROOT, app):
        found.insert(0, f"The tag says {tag.group(2)}, but the app says {version_of(ROOT, app)}")
    for problem in found:
        print("PROBLEM:", problem)
    if found:
        sys.exit(1)
    print(f"The security review and the full test allow {app} {version_of(ROOT, app)}.")


if __name__ == "__main__":
    main()
