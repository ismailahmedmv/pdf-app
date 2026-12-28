#!/usr/bin/env python3
"""Reads the log of a test run of the Swift app on GitHub, and says in a few lines what needs a look.

  python3 tool/ios_test_log.py start                     starts the full test, which needs a free Mac at GitHub
  python3 tool/ios_test_log.py <run>                     reads that run, a full test or the checks of a change
  python3 tool/ios_test_log.py <run> --before <run>      and compares its pictures with those of an older run
  python3 tool/ios_test_log.py <run> --accept            the notes and times of this run are fine from now on

<run> is the number in the address of the run. PASS needs nothing, LOOK needs eyes, and FAIL has the lines that say why.
Pictures and crash reports are in build/ios-test/<run>. Comparing pictures needs Pillow. The known notes of Apple's
accessibility check, and the usual times, are in tool/ios_known.json.
"""
import argparse
import base64
import io
import json
import re
import subprocess
import sys
import tarfile
from pathlib import Path

sys.dont_write_bytecode = True

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "build" / "ios-test"
KNOWN = ROOT / "tool" / "ios_known.json"
# The Macs at GitHub are very uneven, so only a great difference says something.
SLOWER, MARGIN = 2.5, 3.0
# The clock of the device is at the top.
CLOCK = 0.05


def api(path, *arguments):
    done = subprocess.run(["gh", "api", f"repos/{repository()}/{path}", *arguments], capture_output=True)
    if done.returncode:
        sys.exit(f"GitHub does not answer: {done.stderr.decode(errors='replace').strip()}")
    return done.stdout


def repository():
    address = subprocess.run(["git", "-C", ROOT, "remote", "get-url", "origin"], capture_output=True, text=True).stdout
    return re.search(r"github\.com[:/](.+?)(?:\.git)?\s*$", address).group(1)


def the_job(jobs):
    """The job that tested the Swift app: it stands alone, or is a part of the checks or of a release."""
    found = [job for job in jobs if job["name"] == "test" or job["name"].endswith("iPhone and iPad / test")]
    return found[0] if found else None


def fetch(run):
    """The log of a run, or a sentence that says why there is none."""
    job = the_job(json.loads(api(f"actions/runs/{run}/jobs?per_page=100"))["jobs"])
    if not job:
        return None, "This run has not tested the Swift app"
    if job["status"] != "completed":
        return None, f"Not finished: {job['status']} since {job['started_at']}"
    if job["conclusion"] == "cancelled" and not job["steps"]:
        return None, f"GitHub had no free Mac. Try again: gh api -X POST repos/{repository()}/actions/runs/{run}/rerun-failed-jobs"
    return api(f"actions/jobs/{job['id']}/logs").decode("utf-8", errors="replace"), None


def without_numbers(text):
    """The same note on another day has other dates, times and sizes."""
    text = re.sub(r"\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\b", "month", text)
    return re.sub(r"\b[AP]M\b", "", re.sub(r"\d+", "0", text)).strip()


def read(log):
    """Everything in the log that counts. The devices are tested one after the other, and each starts with its name."""
    found = {"tests": {}, "errors": [], "crashes": [], "notes": set(), "times": {}, "devices": []}
    device = "?"
    for line in log.splitlines():
        line = re.sub(r"^\S+Z ", "", line)
        if line.startswith("PACK:") or "\x1b[" in line:
            continue
        if match := re.match(r"\s*(iPhone|iPad)\b.*\([0-9A-F-]{36}\)", line):
            device = match.group(1)
            found["devices"].append(device)
        elif match := re.match(r"Test Case '-\[\w+\.(\w+) (\w+)\]' (passed|failed|skipped)", line):
            found["tests"][f"{device} {match.group(1)}.{match.group(2)}"] = match.group(3)
        elif match := re.match(r"AUDIT ([\w ]+): (.+?) \| (.*?) \|", line):
            found["notes"].add(f"{device}, {match.group(1)}: {match.group(2)} | {without_numbers(match.group(3))}")
        elif match := re.match(r"MEASURE (.+?)[:,] (?:.*?(?:longest wait for a change|shown after) )?([\d.]+) s\b", line):
            if ", round " not in line:
                found["times"][f"{device}, {match.group(1)}"] = float(match.group(2))
        elif re.search(r"crash report|Restarting after|Fatal error|The app stopped after", line):
            found["crashes"].append(f"{device}: {line.strip()[:200]}")
        elif re.search(r"\berror: ", line):
            found["errors"].append(f"{device}: {re.sub(r'^/.*/', '', line.strip())[:300]}")
    return found


def unpack(log, folder):
    """The pictures and files that the job put into its log as text."""
    packed = "".join(re.findall(r"^\S+Z PACK:(.*)$", log, re.MULTILINE)).replace("\r", "")
    folder.mkdir(parents=True, exist_ok=True)
    if packed:
        with tarfile.open(fileobj=io.BytesIO(base64.b64decode(packed))) as pack:
            pack.extractall(folder, filter="data")
    return folder / "shots"


def judge(found, known):
    """Failures, and what needs a look."""
    failed = [name for name, state in found["tests"].items() if state == "failed"]
    problems = [f"{name} failed" for name in failed] + found["crashes"] + found["errors"][:8]
    for device in ("iPhone", "iPad"):
        if not any(name.startswith(device) and state == "passed" for name, state in found["tests"].items()):
            problems.append(f"No test ran on the {device}")
    looks = [f"new note on accessibility: {note}" for note in sorted(found["notes"] - set(known["notes"]))]
    for name, seconds in found["times"].items():
        usual = known["times"].get(name)
        if usual is not None and seconds > usual * SLOWER and seconds - usual > MARGIN:
            looks.append(f"slower: {name}, usually {usual} s, now {seconds} s")
    return problems, looks


def report(run, before, accept):
    log, why = fetch(run)
    if log is None:
        print(f"NOT RUN  {why}")
        return 2
    found = read(log)
    known = json.loads(KNOWN.read_text(encoding="utf-8")) if KNOWN.exists() else {"notes": [], "times": {}}
    problems, looks = judge(found, known)
    if accept and not problems:
        known["notes"] = sorted(set(known["notes"]) | found["notes"])
        known["times"] = dict(sorted({**known["times"], **found["times"]}.items()))
        KNOWN.write_text(json.dumps(known, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
        looks = []

    folder = OUT / str(run)
    shots = unpack(log, folder)
    taken = "no pictures"
    if shots.exists():
        taken = f"{sum(1 for _ in shots.rglob('*.jpg'))} pictures"
        if before:
            import compare_pictures

            old_log, why = fetch(before)
            if old_log is None:
                looks.append(f"The older run: {why}")
            else:
                changed, added, gone, _ = compare_pictures.compare(unpack(old_log, OUT / str(before)), shots, folder / "look", CLOCK)
                # Random taps end somewhere else every time.
                gone = [name for name in gone if "/random-" not in name]
                taken += f", {len(changed)} changed and {len(added)} new"
                if changed or added:
                    looks.append(f"Look at the changed pictures: {folder / 'look'}")
                if gone:
                    looks.append(f"{len(gone)} pictures are gone: {', '.join(gone[:5])}")
        else:
            looks.append(f"Look at the pictures, or compare them with --before: {shots}")

    passed = sum(state == "passed" for state in found["tests"].values())
    print(f"{'FAIL' if problems else 'LOOK' if looks else 'PASS'}  Swift app, run {run}: {passed} tests passed on {' and '.join(found['devices'])}, {taken}")
    for line in problems[:12] + looks[:20]:
        print(f"  {line}")
    if len(looks) > 20:
        print(f"  and {len(looks) - 20} more")
    return 1 if problems else 0


def start():
    branch = subprocess.run(["git", "-C", ROOT, "branch", "--show-current"], capture_output=True, text=True).stdout.strip()
    api("actions/workflows/full-test-ios.yml/dispatches", "-X", "POST", "-f", f"ref={branch or 'main'}")
    print("Started. The run is the newest one of 'Full test of the iPhone and iPad app' at GitHub.")


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("run")
    parser.add_argument("--before")
    parser.add_argument("--accept", action="store_true")
    options = parser.parse_args()
    if options.run == "start":
        return start()
    if not options.run.isdigit():
        parser.error("The run is a number, or `start`")
    sys.exit(report(options.run, options.before, options.accept))


if __name__ == "__main__":
    main()
