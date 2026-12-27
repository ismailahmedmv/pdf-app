"""What play_store.py and app_store.py share: calling a store, and texts that may stand in a public log."""
import json
import os
import re
import urllib.error
import urllib.request

APP_ID = "io.github.ismailahmedmv.pdfapp"


class Stop(Exception):
    """Something that ends the release, in words for a person."""


class StoreError(Stop):
    """The store said no."""


def setting(name, pattern):
    """A setting from the environment. Says which one is wrong, never what is in it."""
    value = os.environ.get(name, "").strip()
    if not re.fullmatch(pattern, value, re.DOTALL):
        raise Stop(f"{name} is missing or is not what it should be. RELEASING.md, 'Setting up once', says what goes there.")
    return value


def private(text, secrets=()):
    """The words of a store without what names the account, because everybody can read the log."""
    for secret in secrets:
        if secret:
            text = text.replace(secret, "…")
    text = re.sub(r"[\w.+%-]+@[\w-]+\.[\w.-]+", "…", text)
    return " ".join(re.sub(r"\d{9,}", "…", text).split())


def reason(text):
    """The explanation in an answer of Google or Apple."""
    try:
        answer = json.loads(text)
        if "errors" in answer:
            return "; ".join(error.get("detail") or error.get("title", "") for error in answer["errors"])
        return answer.get("error_description") or answer["error"]["message"]
    except (ValueError, KeyError, TypeError, AttributeError):
        return "no reason given"


def call(method, url, token=None, body=None, secrets=()):
    """Sends a dict as JSON or bytes as they are, and returns the answer."""
    request = urllib.request.Request(url, method=method)
    if token:
        request.add_header("Authorization", f"Bearer {token}")
    if isinstance(body, dict):
        request.data = json.dumps(body).encode()
        request.add_header("Content-Type", "application/json")
    elif body is not None:
        request.data = body
        request.add_header("Content-Type", "application/octet-stream")
    try:
        with urllib.request.urlopen(request, timeout=900) as answer:
            text = answer.read()
    except urllib.error.HTTPError as error:
        why = private(reason(error.read().decode(errors="replace")), secrets)
        raise StoreError(f"{error.code}: {why}") from None
    except (urllib.error.URLError, TimeoutError) as error:
        raise StoreError(f"no answer ({private(str(error), secrets)})") from None
    return json.loads(text) if text else {}
