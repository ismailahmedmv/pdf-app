#!/bin/bash
# Signs an archive of tool/archive_apple.sh with the certificate that Apple keeps, and sends it to TestFlight:
#   tool/send_to_testflight.sh --check ios App.xcarchive    only looks at it. Needs no key
#   tool/send_to_testflight.sh ios App.xcarchive            or mac
# Needs ASC_KEY_ID, ASC_ISSUER_ID, ASC_KEY_P8 and APPLE_TEAM_ID. RELEASING.md, "Setting up once", says where they come from.
# CONTACT_EMAIL is the address that Settings shows. It may be missing.
set -euo pipefail
cd "$(dirname "$0")/.."
stop() { echo "::error::$*"; exit 1; }

check=
if [ "${1:-}" = --check ]; then check=1; shift; fi
system=${1:?ios or mac}
archive=${2:?the archive}

# The archive comes from a computer that ran the code of others, and the key works for every app of the team.
# So look first whether it holds this app and nothing else.
[ "$(find "$archive/Products" -mindepth 2 -maxdepth 2 | wc -l | tr -d ' ')" = 1 ] || stop "The archive must hold one app."
app="$(find "$archive/Products/Applications" -mindepth 1 -maxdepth 1 -name '*.app')"
if [ "$system" = ios ]; then name=ios; info="$app/Info.plist"; else name=app; info="$app/Contents/Info.plist"; fi
[ -f "$info" ] || stop "There is no app for $system in the archive."
read_info() { plutil -extract "$1" raw "$info"; }
[ "$(read_info CFBundleIdentifier)" = io.github.ismailahmedmv.pdfapp ] || stop "The archive holds another app."
version="$(read_info CFBundleShortVersionString)"
expected="$(python3 tool/release.py version "$name")"
[ "$version" = "$expected" ] || stop "The archive is version $version, but the app says $expected."
codesign --verify --deep --strict "$app" || stop "A part of the app has no signature."
if [ "$system" = mac ]; then
  [ -n "$(read_info LSApplicationCategoryType 2> /dev/null)" ] || stop "The Mac app does not say its category."
  rights="$(codesign --display --entitlements - --xml "$app" 2> /dev/null)"
  grep -q com.apple.security.app-sandbox <<< "$rights" || stop "The Mac app is not in the sandbox."
  if grep -q com.apple.security.network <<< "$rights"; then stop "The Mac app may use the network."; fi
fi
# The address stands in the app only. Everybody can read this repository, its logs and the files of its runs, so it goes in
# here, after the last file that others can download. A change breaks the signature, so the app gets a new one for now.
# Apple's follows.
put_in_contact() {
  plutil -replace ContactEmail -string "$2" "$1/${info#"$app/"}"
  if ! codesign --force --sign - --preserve-metadata=identifier,entitlements,flags "$1" 2> /dev/null ||
    ! codesign --verify --deep --strict "$1"; then
    stop "The app cannot be signed again after the contact address was put in."
  fi
}

help="$(xcodebuild -help 2>&1)"
for option in app-store-connect destination signingStyle teamID manageAppVersionAndBuildNumber; do
  grep -q -- "$option" <<< "$help" || stop "This Xcode no longer knows the export option $option."
done
echo "$system $version ($(read_info CFBundleVersion)), made with $(read_info DTSDKName)"
if [ -n "$check" ]; then
  # Rehearsed on a copy, with an address that belongs to nobody.
  trial="$(mktemp -d)"
  trap 'rm -rf "$trial"' EXIT
  ditto "$app" "$trial/Trial.app"
  before="$(codesign --display --entitlements - --xml "$app" 2> /dev/null)"
  put_in_contact "$trial/Trial.app" nobody@example.invalid
  [ "$(codesign --display --entitlements - --xml "$trial/Trial.app" 2> /dev/null)" = "$before" ] ||
    stop "The app loses its entitlements when the contact address is put in."
  echo "Ready to sign and send. Nothing was sent."
  exit 0
fi

# Say which one is wrong, never what is in it.
[[ ${ASC_KEY_ID:-} =~ ^[A-Z0-9]{10}$ ]] || stop "ASC_KEY_ID is missing or is not the ID of a key."
[[ ${ASC_ISSUER_ID:-} =~ ^[0-9a-fA-F-]{36}$ ]] || stop "ASC_ISSUER_ID is missing or is not an issuer ID."
[[ ${APPLE_TEAM_ID:-} =~ ^[A-Z0-9]{10}$ ]] || stop "APPLE_TEAM_ID is missing or is not the ID of a team."
umask 077
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
printf '%s\n' "${ASC_KEY_P8:-}" | tr -d '\r' > "$work/key.p8"
unset ASC_KEY_P8
openssl pkey -in "$work/key.p8" -noout 2> /dev/null ||
  stop "ASC_KEY_P8 is missing or incomplete. It is the whole text of the .p8 file, with its first and last line."

if [ -z "${CONTACT_EMAIL:-}" ]; then
  echo "::warning::CONTACT_EMAIL is missing, so Settings shows the public page for problems and no address."
elif [[ $CONTACT_EMAIL =~ ^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$ ]]; then
  put_in_contact "$app" "$CONTACT_EMAIL"
else
  stop "CONTACT_EMAIL does not look like an address."
fi
unset CONTACT_EMAIL

cat > "$work/options.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>method</key><string>app-store-connect</string>
  <key>destination</key><string>upload</string>
  <key>signingStyle</key><string>automatic</string>
  <key>teamID</key><string>$APPLE_TEAM_ID</string>
  <key>manageAppVersionAndBuildNumber</key><false/>
</dict></plist>
PLIST

# Everybody can read the log, so it shows only what went wrong, without names, addresses and IDs.
if ! xcodebuild -exportArchive -archivePath "$archive" -exportPath "$work/export" -exportOptionsPlist "$work/options.plist" \
  -allowProvisioningUpdates -authenticationKeyPath "$work/key.p8" -authenticationKeyID "$ASC_KEY_ID" \
  -authenticationKeyIssuerID "$ASC_ISSUER_ID" > "$work/log" 2>&1; then
  { grep -iE 'error|ITMS-|suggestion' "$work/log" || tail -n 20 "$work/log"; } |
    sed -E -e 's/(Distribution|Development|Developer|Installer|Profile): [^"()]*/\1: … /g' -e 's/([Tt]eam) "[^"]*"/\1 "…"/g' \
      -e 's/[[:alnum:]._%+-]+@[[:alnum:].-]+/…/g' -e "s/$ASC_KEY_ID/…/g" -e "s/$ASC_ISSUER_ID/…/g" -e "s/$APPLE_TEAM_ID/…/g" |
    awk '!seen[$0]++ && ++n <= 40'
  if grep -qiE 'cloud signing permission|cloud-managed distribution' "$work/log"; then
    stop "The key needs the role Admin. Apple does not sign for the App Store with a lower one."
  elif grep -qi agreement "$work/log"; then
    stop "The owner has to accept Apple's new agreement in App Store Connect first."
  fi
  stop "Apple did not take the build."
fi
echo "Sent. Testers get it in TestFlight when Apple has looked through it, usually within half an hour."
