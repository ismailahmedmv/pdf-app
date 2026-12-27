"""The text for the stores, from the part "## What is new" of a record in releases/."""
import re
from pathlib import Path

import release_check
from store_call import Stop

# Google Play takes no more than 500 letters.
LONGEST = 500


def of(app, version, root=release_check.ROOT):
    text = (Path(root) / "releases" / f"{app}-{version}.md").read_text(encoding="utf-8")
    found = re.search(r"^## What is new[ \t]*\n(.*?)(?=^## |\Z)", text, re.MULTILINE | re.DOTALL)
    notes = found.group(1).strip() if found else ""
    if not notes:
        raise Stop(f"The record of {app} {version} has no text under '## What is new'")
    if len(notes) > LONGEST:
        raise Stop(f"'What is new' of {app} {version} has {len(notes)} letters, and the stores take {LONGEST}")
    return notes
