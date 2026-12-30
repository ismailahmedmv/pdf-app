#!/usr/bin/env python3
"""Tries what only Android itself can show, on a running emulator with the app installed.

  python3 tool/try_android.py [emulator-5554]

A photo that another app hands over becomes a PDF, the app takes the name that was typed in the system's window for
saving, and the file in sight comes back after Android has stopped the app. So does a file that is chosen when Android
has stopped the app behind the window for it, and a file that is saved then leaves nothing empty behind. The shortcuts
on the app's icon start what they say. The tests in Dart have stand-ins for all of this. Ends in one line for each part, and with what was on the screen when one of them fails.
Uses only made-up files.
"""
import re
import subprocess
import sys
import time
import xml.etree.ElementTree as ET
from pathlib import Path

APP = "app.candorpdf"
PHOTO = Path(__file__).parent.parent / "test/arrange/sideways.jpg"
NAME = re.search(
    r'android:label="([^"]+)"',
    (Path(__file__).parent.parent / "android/app/src/main/AndroidManifest.xml").read_text(),
)[1]
PATIENCE = 60


class Phone:
    def __init__(self, name=None):
        self.start = ["adb", *(["-s", name] if name else [])]

    def run(self, *words, timeout=60):
        """The words go to a shell on the phone, so each is one word there only with quotes of its own."""
        done = subprocess.run([*self.start, "shell", *words], capture_output=True, text=True, timeout=timeout)
        return done.stdout + done.stderr

    def push(self, file, place):
        subprocess.run([*self.start, "push", str(file), place], check=True, capture_output=True, timeout=60)

    def nodes(self):
        self.run("rm", "-f", "/sdcard/screen.xml")
        self.run("uiautomator", "dump", "/sdcard/screen.xml")
        xml = self.run("cat", "/sdcard/screen.xml")
        try:
            return list(ET.fromstring(xml[xml.index("<") :]).iter("node"))
        except (ValueError, ET.ParseError):
            return []  # The screen was moving, or there is none yet.

    def screen(self):
        """What a screen reader would find, as (text, id, middle, app)."""
        return [part_of(node) for node in self.nodes()]

    def has_focus(self, text):
        """Whether the keys go to a part with this text in it."""
        focused = [node for node in self.nodes() if node.get("focused") == "true"]
        return any(inner.get("text") == text for node in focused for inner in node.iter() if inner is not node)

    def wait_for(self, *wanted, patience=PATIENCE, elsewhere=False):
        """Waits for a part of this app with one of these texts, and returns it. With `elsewhere` for one of another app,
        by its text or id."""
        ends = time.monotonic() + patience
        while True:
            parts = self.answer_for_others(self.screen())
            for text in wanted:
                if part := find([part for part in parts if (part[3] != APP) == elsewhere], text):
                    return part
            if time.monotonic() > ends:
                seen = "\n  ".join(f"{text!r} {name} ({app})" for text, name, _, app in parts if text or name)
                raise SystemExit(f"FAILED: nothing on the screen says {' or '.join(wanted)}. It shows:\n  {seen}")

    def answer_for_others(self, parts):
        """A phone that has just started can say that its own home screen does not respond, over the app. Like a person, this
        lets it go on, and returns what is on the screen then. The same about this app is a failure."""
        if not (button := find(parts, "android:id/aerr_wait")):
            return parts
        title = (find(parts, "android:id/alertTitle") or button)[0]
        if NAME in title:
            raise SystemExit(f"FAILED: the phone says: {title}")
        print(f"The phone said: {title}", flush=True)
        self.tap(button)
        return self.screen()

    def tap(self, part):
        self.run("input", "tap", *map(str, part[2]))
        time.sleep(1)

    def put_keyboard_away(self):
        """It moves the buttons when it comes and goes."""
        if "mInputShown=true" in self.run("dumpsys", "input_method"):
            self.run("input", "keyevent", "KEYCODE_BACK")
            time.sleep(2)

    def is_running(self):
        # Android 7 lists every program without -A, and none with it.
        return any(line.split()[-1:] == [APP] for line in self.run("ps; ps -A").splitlines())

    def stop_app(self):
        """As Android does when it needs the memory. It spares an app that has just left the screen."""
        for _ in range(12):
            # Without a user, Android 7 does not find the app.
            self.run("am", "kill", "--user", "0", APP)
            time.sleep(5)
            if not self.is_running():
                return
        raise SystemExit("FAILED: the phone did not stop the app, so nothing shows what comes back.")


def part_of(node):
    left, top, right, bottom = map(int, re.findall(r"-?\d+", node.get("bounds", "[0,0][0,0]")))
    text = node.get("text") or node.get("content-desc") or ""
    return text, node.get("resource-id", ""), ((left + right) // 2, (top + bottom) // 2), node.get("package", "")


def find(parts, wanted):
    """An exact text or id comes before a line of a longer text."""
    for part in parts:
        if wanted in part[:2] or wanted.lower() == part[0].lower():
            return part
    return next((part for part in parts if wanted in part[0].splitlines()), None)


def address_of_photo(phone):
    """Tells the phone about the photo, and returns the address that a gallery would hand over."""
    place = "/sdcard/Pictures/Receipt.jpg"
    phone.run("mkdir", "-p", "/sdcard/Pictures")
    phone.push(PHOTO, place)
    for _ in range(20):
        phone.run("am", "broadcast", "-a", "android.intent.action.MEDIA_SCANNER_SCAN_FILE", "-d", f"file://{place}")
        phone.run("content", "call", "--uri", "content://media/", "--method", "scan_volume", "--arg", "external_primary")
        time.sleep(2)
        rows = phone.run(
            "content", "query", "--uri", "content://media/external/images/media", "--projection", "_id:_display_name"
        )
        if found := re.search(r"_id=(\d+), _display_name=Receipt\.jpg", rows):
            return f"content://media/external/images/media/{found[1]}"
    raise SystemExit(f"FAILED: the phone does not list the photo.\n{rows}")


def open_from_icon(phone):
    phone.run("monkey", "-p", APP, "-c", "android.intent.category.LAUNCHER", "1")


def press_icon(phone):
    """Holds the app's icon, among all the apps, until its shortcuts come."""
    phone.run("input", "keyevent", "KEYCODE_HOME")
    time.sleep(2)
    phone.run("input", "swipe", "500", "1500", "500", "300", "300")
    (x, y) = map(str, phone.wait_for(NAME, elsewhere=True)[2])
    phone.run("input", "swipe", x, y, x, y, "1500")


def start_shortcut(phone, name, label):
    """Android 7.0 shows no shortcuts, but the app has to start in the same way."""
    if int(phone.run("getprop", "ro.build.version.sdk")) >= 25:
        press_icon(phone)
        phone.tap(phone.wait_for(label, elsewhere=True))
    else:
        phone.run("am", "start", "-n", f"{APP}/.MainActivity", "-a", f"{APP}.shortcut.{name}")


def hand_over(phone, action, *words):
    said = phone.run("am", "start", "-n", f"{APP}/.MainActivity", "-a", f"android.intent.action.{action}", *words)
    if "Error" in said or "Exception" in said:
        raise SystemExit(f"FAILED: the phone does not hand the photo over.\n{said}")


def open_downloads(phone):
    """In the window for saving. Android 7 begins with a list of recent files, where nothing can be saved."""
    phone.wait_for("android:id/title", elsewhere=True)
    if not find(phone.screen(), "Recent"):
        return
    phone.tap(phone.wait_for("Show roots", elsewhere=True))
    phone.tap(phone.wait_for("Downloads", elsewhere=True))
    # The list stays open over the field for the name. A tap beside it, in the dark part above Save, closes it.
    (right, _) = phone.wait_for("android:id/button1", elsewhere=True)[2]
    phone.run("input", "tap", str(right), "900")
    time.sleep(1)
    # The keyboard is there already and covers the field, until the field is tapped.
    phone.put_keyboard_away()


def field_for_name(phone):
    """In the window for saving. The files in its list have the same id, and are above the field."""
    while True:
        phone.wait_for("android:id/title", elsewhere=True)
        if fields := [part for part in phone.screen() if part[1] == "android:id/title"]:
            return max(fields, key=lambda part: part[2][1])


def choose(phone, name, is_taken):
    """A file in the list of the system's window."""
    phone.tap(phone.wait_for(name, elsewhere=True))
    time.sleep(3)
    if is_taken():
        return
    # Android 7 does not take the taps of a script here, but it takes keys.
    for key in ("DOWN", "UP", "UP", "DOWN", "DOWN"):
        phone.run("input", "keyevent", f"KEYCODE_DPAD_{key}")
        time.sleep(1)
        if phone.has_focus(name):
            phone.run("input", "keyevent", "KEYCODE_ENTER")
            time.sleep(3)
            if is_taken():
                return
    phone.wait_for(f"{name}, taken by the window", patience=0)  # Fails, and shows the screen.


def type_name(phone, name):
    """Into the window for saving. It moves for a while after it has come, and then a tap goes past the field."""
    for _ in range(5):
        time.sleep(2)
        phone.tap(field_for_name(phone))
        phone.run("input", "keyevent", "KEYCODE_MOVE_END")
        phone.run("input", "keyevent", *["KEYCODE_DEL"] * 30)
        phone.run("input", "text", name)
        if field_for_name(phone)[0] == name:
            return
    raise SystemExit(f"FAILED: the window for saving does not take the name {name}.")


def main():
    phone = Phone(*sys.argv[1:])
    for scale in ("window_animation_scale", "transition_animation_scale", "animator_duration_scale"):
        phone.run("settings", "put", "global", scale, "0")
    photo = address_of_photo(phone)

    open_from_icon(phone)
    phone.tap(phone.wait_for("English", patience=180))

    # Opening gives the app the right to read the photo, which the shell cannot give with a photo that is only sent.
    hand_over(phone, "VIEW", "-t", "application/octet-stream", "-d", photo, "--grant-read-uri-permission")
    phone.tap(phone.wait_for("Same shape as the photo"))
    phone.wait_for("Receipt")
    print("A photo that another app opens here becomes a PDF.", flush=True)

    phone.tap(phone.wait_for("Save"))
    open_downloads(phone)
    type_name(phone, "Lease")
    phone.put_keyboard_away()
    phone.tap(phone.wait_for("android:id/button1", "Save", elsewhere=True))
    phone.wait_for("Lease")
    print("The app takes the name that was typed while saving.", flush=True)

    # Time for the list of recent files.
    time.sleep(5)
    phone.run("input", "keyevent", "KEYCODE_HOME")
    phone.stop_app()
    open_from_icon(phone)
    phone.wait_for("Lease")
    print("The file in sight comes back after the phone has stopped the app.", flush=True)

    phone.run("input", "keyevent", "KEYCODE_BACK")
    phone.tap(phone.wait_for("Open a PDF"))
    phone.wait_for("Lease.pdf", elsewhere=True)
    # The icon would close the window, so the person stays in it.
    phone.stop_app()
    choose(phone, "Lease.pdf", lambda: not find([part for part in phone.screen() if part[3] != APP], "Lease.pdf"))
    # The title. The list on the home screen has the whole name.
    phone.wait_for("Lease")
    print("A file opens although the phone stopped the app while it was chosen.", flush=True)

    start_shortcut(phone, "open", "Open a PDF")
    phone.wait_for("Lease.pdf", elsewhere=True)
    phone.run("input", "keyevent", "KEYCODE_BACK")
    phone.wait_for("Lease")
    print("A shortcut on the icon works while the app is open.", flush=True)

    phone.run("input", "keyevent", "KEYCODE_HOME")
    phone.stop_app()
    start_shortcut(phone, "sign", "Fill in and sign")
    phone.wait_for("Browse this device")
    phone.run("input", "keyevent", "KEYCODE_BACK")
    phone.wait_for("Open a PDF")
    print("And it starts the app.", flush=True)

    hand_over(phone, "SEND", "-t", "image/jpeg", "--eu", "android.intent.extra.STREAM", photo)
    phone.tap(phone.wait_for("Full A4 page"))
    phone.wait_for("Receipt")
    print("A photo that another app sends becomes a PDF.", flush=True)

    phone.tap(phone.wait_for("Save"))
    open_downloads(phone)
    phone.stop_app()
    type_name(phone, "Later")
    phone.put_keyboard_away()
    phone.tap(phone.wait_for("android:id/button1", "Save", elsewhere=True))
    phone.wait_for("Not saved")
    if not any("Later.pdf was not saved" in text for text, *_ in phone.screen()):
        raise SystemExit("FAILED: the app does not say which file was not saved.")
    if "Later" in (files := phone.run("ls", "/sdcard/Download")):
        raise SystemExit(f"FAILED: an empty file is left behind.\n{files}")
    print("A file that cannot be saved any more is told, and leaves no empty file behind.", flush=True)

    before = phone.run("md5sum", "/sdcard/Download/Lease.pdf")
    phone.tap(phone.wait_for("OK"))
    phone.tap(phone.wait_for("Go on with Receipt.pdf"))
    phone.tap(phone.wait_for("Save"))
    open_downloads(phone)
    phone.stop_app()
    phone.put_keyboard_away()
    choose(phone, "Lease.pdf", lambda: field_for_name(phone)[0] == "Lease.pdf")
    phone.tap(phone.wait_for("android:id/button1", "Save", elsewhere=True))
    if ok := find([part for part in phone.screen() if part[3] != APP], "OK"):
        phone.tap(ok)  # Newer phones ask before they replace a file.
    phone.wait_for("Not saved")
    if phone.run("md5sum", "/sdcard/Download/Lease.pdf") != before:
        raise SystemExit("FAILED: the file that was to be replaced is not as it was.")
    print("The file that it was to replace stays as it was.", flush=True)


if __name__ == "__main__":
    main()
