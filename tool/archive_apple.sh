#!/bin/bash
# Makes an archive for the App Store that Apple has not signed yet. Needs a Mac, and no key:
#   tool/archive_apple.sh ios App.xcarchive 12    the Swift app for iPhone and iPad
#   tool/archive_apple.sh mac App.xcarchive 12    the shared app for the Mac
# The last word is the build number. DERIVED_DATA can name a folder for what Xcode makes on the way. tool/send_to_testflight.sh signs and sends the archive.
set -euo pipefail
cd "$(dirname "$0")/.."
system=${1:?ios or mac}
archive=${2:?where to put the archive}
build=${3:?the build number}
log="$(mktemp)"
trap 'rm -f "$log"' EXIT

make_archive() {
  rm -rf "$archive"
  if ! xcodebuild archive -configuration Release -archivePath "$archive" ${DERIVED_DATA:+-derivedDataPath "$DERIVED_DATA"} \
    "$@" > "$log" 2>&1; then
    grep -E 'error:' "$log" | sort -u | head -40 >&2 || true
    tail -n 30 "$log" >&2
    exit 1
  fi
}

case "$system" in
  ios)
    # A signature of nobody, because Apple refuses parts that had none in the archive.
    make_archive -project ios-native/PDFApp.xcodeproj -scheme PDFApp -destination 'generic/platform=iOS' \
      CURRENT_PROJECT_VERSION="$build" CODE_SIGNING_ALLOWED=NO
    app="$(ls -d "$archive"/Products/Applications/*.app)"
    codesign --force --sign - "$app"
    ;;
  mac)
    # Release.entitlements reach the app through the signature of nobody that the project already asks for.
    flutter build macos --release --config-only --build-number="$build"
    make_archive -workspace macos/Runner.xcworkspace -scheme Runner -destination 'generic/platform=macOS'
    ;;
  *)
    echo "Say ios or mac." >&2
    exit 2
    ;;
esac
