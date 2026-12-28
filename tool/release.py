#!/usr/bin/env python3
"""Takes a version to the testers, and later to the stores. Run it again after each step: it goes on where it is.

  python3 tool/release.py 1.0.0                 both apps, to the testers
  python3 tool/release.py 1.0.0 app             only the shared app (or ios, for the Swift app)
  python3 tool/release.py 1.0.0 android         only the shared app on Android, to the testers
  python3 tool/release.py 1.0.0 --to rehearsal  everything except signing and sending
  python3 tool/release.py 1.0.0 --to stores     to everybody. The owner is asked for one yes on GitHub

The first run raises the version and makes the records. After the full test and the security review, the next run starts
the workflow on GitHub, which checks all of it again. RELEASING.md describes the whole way.

For the workflows: gate, ready, version. They are described at their functions.
"""
import json
import os
import re
import subprocess
import sys
from pathlib import Path

import release_check
import release_notes
from store_call import Stop

ROOT = release_check.ROOT
REPOSITORY = "ismailahmedmv/pdf-app"
# "android" is the shared app without its other systems. It needs the same records and checks.
APPS = {"both": ("app", "ios"), "app": ("app",), "android": ("app",), "ios": ("ios",)}
# What each choice sends the shared app to.
SYSTEMS = {"both": release_check.SYSTEMS, "app": release_check.SYSTEMS, "android": ("Android",), "ios": ()}
# Every place that holds the version of an app.
PLACES = {
    "app": (("pubspec.yaml", r"^(version: )([\d.]+)"), ("lib/core/app_info.dart", r"^(const appVersion = ')([\d.]+)")),
    "ios": (("ios-native/Config/App.xcconfig", r"^(MARKETING_VERSION = )([\d.]+)"),),
}
RECORD = """# {title} {version}

Commit:
Reviewer:
Security review:
Full test:
Not checked:
{systems}
After 30 minutes:
After 24 hours:
Live after 30 minutes:
Live after 24 hours:

## What is new

## What was tested

## Rollback
"""
AFTER = ("After 30 minutes", "After 24 hours")
LIVE = tuple("Live a" + line[1:] for line in AFTER)


def numbers(version):
    return tuple(map(int, version.split(".")))


def tags(root, start):
    """The versions that have a tag like app-v1.0.0, the newest first."""
    found = release_check.git(root, "tag", "--list", f"{start}-v*").stdout.split()
    versions = [tag.removeprefix(f"{start}-v") for tag in found]
    return sorted((version for version in versions if re.fullmatch(r"\d+\.\d+\.\d+", version)), key=numbers, reverse=True)


def missing_lines(root, app, version, lines):
    """The checks after a release that nobody wrote down. Any words count, also why a check was not done."""
    record = Path(root, "releases", f"{app}-{version}.md")
    text = record.read_text(encoding="utf-8") if record.exists() else ""
    return [
        f"{record.name} does not say what was found under '{line}:'"
        for line in lines
        if not re.search(rf"^{line}:[ \t]*\S", text, re.MULTILINE)
    ]


def tester_problems(root, app, systems=()):
    version = release_check.version_of(root, app)
    sent, live = tags(root, app), tags(root, f"live-{app}")
    found = list(release_check.problems(root, app, systems))
    if version in sent:
        found.append(f"The testers already have {app} {version}. Raise the version")
    if sent and version not in sent:
        found += missing_lines(root, app, sent[0], AFTER)
    if live:
        found += missing_lines(root, app, live[0], LIVE)
    return found


def store_problems(root, app, step, systems=("Android", "Mac")):
    version = release_check.version_of(root, app)
    is_live = version in tags(root, f"live-{app}")
    if step == "halt":
        return [] if is_live else [f"{app} {version} did not go to the stores"]
    if step == "everyone":
        return missing_lines(root, app, version, LIVE) if is_live else [f"{app} {version} did not go to the stores"]
    found = release_check.problems(root, app, systems) + missing_lines(root, app, version, AFTER)
    if is_live:
        found.append(f"{app} {version} already went to the stores")
    if version not in tags(root, app):
        return [*found, f"The testers did not have {app} {version}"]
    changed = release_check.git(root, "diff", "--name-only", "--no-renames", "-z", f"{app}-v{version}", "HEAD").stdout
    found += [f"{path} changed after the testers got it" for path in changed.split("\0") if path and release_check.belongs_to(app, path)]
    try:
        release_notes.of(app, version, root)
    except (Stop, FileNotFoundError) as problem:
        found.append(str(problem))
    return found


# On GitHub


def github(path):
    answer = subprocess.run(["gh", "api", f"repos/{REPOSITORY}/{path}"], capture_output=True, text=True)
    return json.loads(answer.stdout) if answer.returncode == 0 else None


def environment_problems(name, needs_yes=False, ask=github):
    """GitHub makes an environment that does not exist, open to every branch. So look before a job names one."""
    about = ask(f"environments/{name}")
    if not about:
        return [f"There is no environment called {name} on GitHub yet. RELEASING.md, 'Setting up once'"]
    if needs_yes and not any(rule["type"] == "required_reviewers" for rule in about.get("protection_rules", [])):
        return [f"The environment {name} does not ask the owner for a yes"]
    if (about.get("deployment_branch_policy") or {}).get("custom_branch_policies"):
        branches = ask(f"environments/{name}/deployment-branch-policies") or {}
        if [branch["name"] for branch in branches.get("branch_policies", [])] == ["main"]:
            return []
    return [f"The environment {name} is not limited to the branch main"]


def tester_environments(choice):
    return (["testflight"] if choice != "android" else []) + (["play-testing"] if "app" in APPS[choice] else [])


def gate(choice, step):
    """gate CHOICE STEP: whether this may go on. A step is keys, rehearsal, testers, start, everyone or halt."""
    found = []
    for app in APPS[choice] if step != "keys" else ():
        found += tester_problems(ROOT, app, SYSTEMS[choice]) if step in ("rehearsal", "testers") else store_problems(ROOT, app, step)
    if step != "rehearsal":
        if os.environ.get("GITHUB_REF") != "refs/heads/main":
            found.append("Releases are made from the branch main only")
        if step in ("keys", "testers"):
            found += [problem for name in tester_environments(choice) for problem in environment_problems(name)]
        else:
            found += environment_problems("stores")
            found += environment_problems("owner-yes", needs_yes=True) if step == "start" else []
    for problem in found:
        print(f"::{'warning' if step == 'rehearsal' else 'error'}::{problem}")
    if found and step != "rehearsal":
        sys.exit(1)
    print("Only a rehearsal, so it goes on anyway." if found else "Everything that must come first is done.")


def not_ready(choice, step, needs):
    """Which jobs did not succeed. A job that was left out counts, because `needs` alone lets it pass."""
    wanted = ["gate", "safety", "checks"]
    if choice != "android":
        wanted += ["apple", "apple-key"] if step == "testers" else ["apple"]
    if "app" in APPS[choice]:
        wanted += ["android", "google-key"] if step == "testers" else ["android"]
    return [f"{job}: {needs.get(job, {}).get('result', 'missing')}" for job in wanted if needs.get(job, {}).get("result") != "success"]


def ready(choice, step):
    """ready CHOICE STEP: whether every check and every package succeeded. NEEDS holds the results of the jobs."""
    found = not_ready(choice, step, json.loads(os.environ["NEEDS"]))
    for problem in found:
        print(f"::error::Not finished: {problem}")
    if found:
        sys.exit(1)
    print("Every check passed and every package is made.")


# For a person or an agent


def set_version(root, app, version):
    for name, pattern in PLACES[app]:
        file = Path(root, name)
        text, count = re.subn(pattern, rf"\g<1>{version}", file.read_text(encoding="utf-8"), flags=re.MULTILINE)
        if count != 1:
            raise Stop(f"{name} does not look as expected")
        file.write_text(text, encoding="utf-8")


def prepare(root, apps, version):
    """Raises the version and makes the empty records. Returns the files that it changed."""
    behind = [app for app in apps if release_check.version_of(root, app) != version]
    for app in behind:
        if numbers(version) < numbers(release_check.version_of(root, app)):
            raise Stop(f"{app} already is version {release_check.version_of(root, app)}, which is higher")
    changed = []
    for app in behind:
        set_version(root, app, version)
        changed += [name for name, _ in PLACES[app]]
    for app in apps:
        record = Path(root, "releases", f"{app}-{version}.md")
        if not record.exists():
            record.parent.mkdir(exist_ok=True)
            title = {"app": "The shared app", "ios": "The app for iPhone and iPad"}[app]
            record.write_text(RECORD.format(title=title, version=version, systems="Systems:\n" if app == "app" else ""), encoding="utf-8")
            changed.append(f"releases/{record.name}")
    return changed


def start_on_github(choice, to):
    file, inputs = ("stores.yml", {"step": "start"}) if to == "stores" else ("release.yml", {"to": to})
    command = ["gh", "api", "-X", "POST", f"repos/{REPOSITORY}/actions/workflows/{file}/dispatches", "-f", "ref=main"]
    for name, value in {"app": choice, **inputs}.items():
        command += ["-f", f"inputs[{name}]={value}"]
    page = f"https://github.com/{REPOSITORY}/actions/workflows/{file}"
    if subprocess.run(command, capture_output=True).returncode:
        print(f"GitHub did not take the start from here. Press 'Run workflow' at {page}")
        print("Choose: " + ", ".join(f"{name} = {value}" for name, value in {"app": choice, **inputs}.items()))
        sys.exit(1)
    print(f"Started. Follow it at {page}")


def main(arguments):
    if arguments[:1] == ["version"] and len(arguments) == 2 and arguments[1] in release_check.VERSIONS:
        print(release_check.version_of(ROOT, arguments[1]))
        return
    if arguments[:1] == ["gate"] and len(arguments) == 3 and arguments[1] in APPS:
        if arguments[2] not in ("keys", "rehearsal", "testers", "start", "everyone", "halt"):
            sys.exit(__doc__)
        gate(arguments[1], arguments[2])
        return
    if arguments[:1] == ["ready"] and len(arguments) == 3 and arguments[1] in APPS and arguments[2] in ("rehearsal", "testers"):
        ready(arguments[1], arguments[2])
        return
    to = "testers"
    if "--to" in arguments[:-1]:
        at = arguments.index("--to")
        to = arguments[at + 1]
        arguments = arguments[:at] + arguments[at + 2 :]
    choice = arguments[1] if len(arguments) == 2 else "both"
    good = len(arguments) in (1, 2) and re.fullmatch(r"\d+\.\d+\.\d+", arguments[0])
    if not good or choice not in APPS or to not in ("rehearsal", "testers", "stores"):
        sys.exit(__doc__)
    if choice == "android" and to == "stores":
        raise Stop("The stores get the shared app as a whole. Send a version with `app` to the testers first")

    if to != "rehearsal":
        # What was sent is known from the tags, and GitHub makes those.
        if release_check.git(ROOT, "fetch", "--quiet", "--tags", "origin").returncode:
            print("Could not get the newest tags, so this may not know what was sent already. GitHub checks it again.")
        changed = prepare(ROOT, APPS[choice], arguments[0])
        if changed:
            print("Changed:", ", ".join(changed))
            print("Merge this. Then do the full test and the security review on that commit, write them in the records,")
            print("merge those, and run the same command again.")
            return
        found = []
        for app in APPS[choice]:
            found += tester_problems(ROOT, app, SYSTEMS[choice]) if to == "testers" else store_problems(ROOT, app, "start")
        for problem in found:
            print("STILL TO DO:", problem)
        if found:
            sys.exit(1)
    start_on_github(choice, to)


if __name__ == "__main__":
    try:
        main(sys.argv[1:])
    except Stop as problem:
        sys.exit(f"::error::{problem}")
