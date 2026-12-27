#!/bin/bash
# Tries the Swift app on somebody's own Mac, for an answer while GitHub has no free Mac:
#   mac_checks.sh look           only says whether this Mac can do it. Changes nothing
#   mac_checks.sh tests 11 8     the tests of ios-native.yml on an iPhone and an iPad, for these pull requests, or for main
#   mac_checks.sh pack main      packs the app for TestFlight as a release does, without signing or sending
#
# It does not replace the checks on GitHub: a merge and a release still wait for those. It needs no key and no password. A
# build for TestFlight is signed and sent only by release.yml, because the keys stay on GitHub.
#
# The Mac is shared with other projects. So this keeps its files in a folder of its own (~/pdf-app-checks), takes only
# simulators that exist and are off, leaves them off and without the app, and stops when there is little room. It never
# erases a simulator and never clears a cache. The tests themselves write to /tmp/shots and /tmp/made, which are moved to the
# folder. This runs with the old bash of macOS.
set -euo pipefail
export LC_ALL=en_US.UTF-8
repository=https://github.com/ismailahmedmv/pdf-app.git
home="${PDF_APP_CHECKS:-$HOME/pdf-app-checks}"
room=20 # GB that must be free before each step
stop() { echo "STOP: $*" >&2; exit 1; }
say() { echo "$(date '+%H:%M') $*"; }

device='' had_setting='' setting_changed='' locked='' made_tmp='' keep_app=''
app_id=io.github.ismailahmedmv.pdfapp
products="$home/build/Build/Products/Debug-iphonesimulator"

leave_simulator() {
  [ -n "$device" ] || return 0
  # Off means that somebody else shut it down, so there is nothing to put back.
  if [[ "$(xcrun simctl list devices | grep "$device")" == *Booted* ]]; then
    for app in "$products"/*.app; do
      [ -d "$app" ] && [ -z "$keep_app" ] || continue
      xcrun simctl uninstall "$device" "$(plutil -extract CFBundleIdentifier raw "$app/Info.plist")" 2> /dev/null || true
    done
    if [ -n "$setting_changed" ]; then
      if [ -n "$had_setting" ]; then
        xcrun simctl spawn "$device" defaults write com.apple.keyboard.preferences DidShowContinuousPathIntroduction "$had_setting" || true
      else
        xcrun simctl spawn "$device" defaults delete com.apple.keyboard.preferences DidShowContinuousPathIntroduction || true
      fi
    fi
    xcrun simctl shutdown "$device" || true
  fi
  device='' setting_changed='' had_setting='' keep_app=''
}

leave() {
  leave_simulator
  if [ -n "$made_tmp" ]; then rm -rf /tmp/shots /tmp/made; fi
  if [ -n "$locked" ]; then rmdir "$home/busy" 2> /dev/null || true; fi
}
trap leave EXIT
trap 'exit 130' INT TERM

enough_room() {
  local free
  free="$(df -g "$HOME" | awk 'NR == 2 { print $4 }')"
  [ "$free" -ge "$room" ] || stop "Only $free GB are free, and this needs $room. Nothing was deleted."
}

# A simulator of this kind that is off, because a running one may belong to another project. The tests passed on the models that
# GitHub uses, and some tap at fixed places. So it is one of those if there is one, or else one of about the same size.
simulator() {
  xcrun simctl list devices available --json | python3 -c '
import json, re, sys
usual = {"iPhone": "iPhone 16e", "iPad": "iPad Air 11-inch (M3)"}[sys.argv[1]]
models = {"iPhone": r"iPhone 1[4-7](e| Pro)?", "iPad": r"iPad (Air|Pro) 11-inch.*|iPad \(A16\)"}
found = []
for system, devices in json.load(sys.stdin)["devices"].items():
    version = re.search(r"\.iOS-(\d+)-(\d+)", system)
    if version and version[1] == "26":
        found += [(d["name"] == usual, int(version[2]), d["name"], d["udid"]) for d in devices
                  if re.fullmatch(models[sys.argv[1]], d["name"]) and d["state"] == "Shutdown"]
if found:
    same, version, name, udid = max(found)
    print(udid, f"{name}, iOS 26.{version}" + ("" if same else f" (GitHub uses {usual}, so look twice at a failed tap)"))' "$1"
}

look() {
  [ "$(uname)" = Darwin ] || stop "This needs a Mac."
  xcodebuild -version > /dev/null 2>&1 || stop "Xcode is missing, or its licence was not accepted. The owner of the Mac does that."
  enough_room
  # The tests press the keys on the screen, and with this setting the open Simulator app hides them.
  if pgrep -xq Simulator && [ "$(defaults read com.apple.iphonesimulator ConnectHardwareKeyboard 2> /dev/null)" != 0 ]; then
    stop "The Simulator app is open and may use the keyboard of the Mac. Ask the owner to close it. This changes no setting."
  fi
  say "$(xcodebuild -version | tr '\n' ' ')on macOS $(sw_vers -productVersion), $(df -g "$HOME" | awk 'NR == 2 { print $4 }') GB free"
  for kind in iPhone iPad; do
    found="$(simulator "$kind")"
    [ -n "$found" ] || stop "There is no fitting $kind simulator that is off, with iOS 26. This does not add one."
    say "$kind: ${found#* }"
  done
}

prepare() {
  if [ -e "$home" ] && [ ! -e "$home/.made-by-mac-checks" ]; then stop "$home exists and is not from this script."; fi
  mkdir -p "$home/results"
  touch "$home/.made-by-mac-checks"
  mkdir "$home/busy" 2> /dev/null || stop "Another run is going on. If not, remove the empty folder $home/busy."
  locked=1
  [ -d "$home/code/.git" ] || git clone --quiet "$repository" "$home/code"
}

# Takes the newest code of a pull request, by its number, or of a branch.
take() {
  local from
  case "$1" in '' | *[!0-9]*) from="refs/heads/$1" ;; *) from="refs/pull/$1/head" ;; esac
  git -C "$home/code" fetch --quiet --tags origin "$from"
  git -C "$home/code" checkout --quiet --force --detach FETCH_HEAD
  git -C "$home/code" clean --quiet -dffx
  commit="$(git -C "$home/code" rev-parse --short=7 HEAD)"
  results="$home/results/$(date '+%Y%m%d-%H%M%S')-$1-$commit"
  mkdir -p "$results"
  rm -rf "$home/build"
}

xcode() { nice -n 5 xcodebuild "$@" -derivedDataPath "$home/build"; }

build() {
  xcode build-for-testing -project PDFApp.xcodeproj -scheme PDFApp -destination 'generic/platform=iOS Simulator' \
    CODE_SIGNING_ALLOWED=NO -quiet > "$results/build.log" 2>&1
}

# The check of the translations stands in ios-native.yml, so this takes it from there.
translations() {
  sed -n "/python3 - <<'END'/,/^ *END\$/p" ../.github/workflows/ios-native.yml | sed '1d;$d;s/^          //' |
    sed "s|/tmp/texts|$home/build/texts|g" > "$results/translations.py"
  [ -s "$results/translations.py" ] || { echo "ios-native.yml has no check of the translations"; return 1; }
  # This step does not take -derivedDataPath, so the setting of Xcode names the folder.
  nice -n 5 xcodebuild -exportLocalizations -project PDFApp.xcodeproj -localizationPath "$home/build/texts" -exportLanguage dv \
    -IDECustomDerivedDataLocation="$home/build" CODE_SIGNING_ALLOWED=NO > "$results/texts.log" 2>&1 && python3 "$results/translations.py"
}

try_on() {
  local kind="$1" found language status=0
  found="$(simulator "$kind")"
  [ -n "$found" ] || { echo "No $kind simulator is off any more"; return 1; }
  device="${found%% *}"
  say "$kind: ${found#* }"
  xcrun simctl bootstatus "$device" -b > /dev/null || return 1
  if xcrun simctl get_app_container "$device" "$app_id" > /dev/null 2>&1; then
    echo "The app is on this simulator already. The tests would empty its files, so they did not start."
    keep_app=1
    return 1
  fi
  language="$(xcrun simctl spawn "$device" defaults read -g AppleLanguages 2> /dev/null | tr -d ' "()\n')" || language=''
  case "$language" in
    '' | en*) ;;
    *) echo "This simulator speaks $language, and the tests need English."; return 1 ;;
  esac
  had_setting="$(xcrun simctl spawn "$device" defaults read com.apple.keyboard.preferences DidShowContinuousPathIntroduction 2> /dev/null)" || had_setting=''
  setting_changed=1
  xcrun simctl spawn "$device" defaults write com.apple.keyboard.preferences DidShowContinuousPathIntroduction -bool true || true
  # The same limits as on GitHub: 48 minutes in all, and 4 for a test.
  nice -n 5 perl -e 'alarm shift; exec @ARGV' 2880 xcodebuild test-without-building -project PDFApp.xcodeproj -scheme PDFApp \
    -destination "id=$device" -derivedDataPath "$home/build" -parallel-testing-enabled NO \
    -test-timeouts-enabled YES -default-test-execution-time-allowance 240 -maximum-test-execution-time-allowance 300 \
    > "$results/$kind.log" 2>&1 || status=1
  leave_simulator
  grep -E "Test Case.*failed|error:" "$results/$kind.log" | sort -u | head -40 || true
  local passed
  passed="$(grep -cE 'Test Case.*passed' "$results/$kind.log" || true)"
  say "$kind: $passed tests passed"
  [ "$passed" -gt 0 ] || status=1
  return "$status"
}

for_devices() {
  local app="$home/build/Build/Products/Release-iphoneos/PDFApp.app"
  xcode build -project PDFApp.xcodeproj -scheme PDFApp -configuration Release -destination 'generic/platform=iOS' \
    CODE_SIGNING_ALLOWED=NO -quiet > "$results/devices.log" 2>&1 && plutil -lint "$app/PrivacyInfo.xcprivacy" "$app/Info.plist"
}

failed=0
# Runs one part, and writes down how it ended.
part() {
  local name="$1" answer=passed
  shift
  enough_room
  say "$name"
  "$@" || { answer=FAILED; failed=1; }
  echo "$name: $answer" >> "$results/summary.txt"
  [ "$answer" = passed ]
}

start_summary() {
  {
    echo "Asked for: $1. Commit: $(git -C "$home/code" rev-parse HEAD)"
    echo "$(xcodebuild -version | tr '\n' ' ')on macOS $(sw_vers -productVersion), a Mac that is not GitHub's"
  } > "$results/summary.txt"
}

tests() {
  for folder in /tmp/shots /tmp/made; do
    [ ! -e "$folder" ] || stop "$folder exists already and may belong to somebody. Look at it first."
  done
  for wanted in "$@"; do
    enough_room
    take "$wanted"
    start_summary "$wanted"
    cd "$home/code/ios-native"
    if part Build build; then
      part Translations translations || true
      made_tmp=1
      for kind in iPhone iPad; do
        part "$kind" try_on "$kind" || true
        leave_simulator
      done
      for folder in shots made; do
        if [ -e "/tmp/$folder" ]; then mv "/tmp/$folder" "$results/$folder"; fi
      done
      made_tmp=''
    else
      grep -E 'error:' "$results/build.log" | sort -u | head -40 || tail -n 30 "$results/build.log"
    fi
    part "Build for real devices" for_devices || true
    cd "$home"
    rm -rf "$home/build"
    echo
    cat "$results/summary.txt"
    echo "Logs and pictures: $results"
    echo
  done
}

pack_it() {
  DERIVED_DATA="$home/build" tool/archive_apple.sh ios "$home/build/ios.xcarchive" 1 && tool/send_to_testflight.sh --check ios "$home/build/ios.xcarchive"
}

pack() {
  enough_room
  take "$1"
  start_summary "$1"
  cd "$home/code"
  [ -x tool/archive_apple.sh ] || stop "This code has no release script yet."
  mkdir -p "$home/build"
  part "Pack for TestFlight, not signed and not sent" pack_it || true
  cd "$home"
  rm -rf "$home/build"
  cat "$results/summary.txt"
}

case "${1:-}" in
  look) look ;;
  tests)
    shift
    [ $# -gt 0 ] || stop "Say which pull requests, such as: tests 11 8"
    look
    prepare
    tests "$@"
    ;;
  pack)
    [ $# = 2 ] || stop "Say which branch or pull request, such as: pack main"
    look
    prepare
    pack "$2"
    ;;
  *) sed -n '2,/^set /p' "$0" | sed '$d;s/^# \{0,1\}//'; exit 2 ;;
esac
exit $failed
