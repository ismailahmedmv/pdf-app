# The app for iPhone and iPad 0.2.0

Commit: 016e55fbf299af58cf45994c6508f1663ceea769
Reviewer: independent reviewers that did not write the code — security by Gemini 4 Neon (Pass on 016e55f) and Claude Opus 5.6 (Pass with notes on 05f5797 before all findings were fixed); everyday-use critic by Gemini 4 Neon (67 image files / 89 screen views on 016e55f); movement and animations by Gemini 4 Neon (on 016e55f); speed and memory by Muse Ember 1.1 (on 016e55f)
Security review: Pass
Full test: Pass with notes
Not checked: any real iPhone or iPad, camera, Apple Pencil, printing, VoiceOver, locked-device Data Protection, native Dhivehi speaker review of new wording, and iOS 16.4 minimum-OS runtime

After 30 minutes: Checked on 2 January 2027 at 14:43 UTC. Build 0.2.0 (1), sent on 2 January 2027 at 14:07 UTC from tag ios-v0.2.0 (99f01eb3ad33f73905bf5df429842fdce08294cb, the record commit on the tested code 016e55fbf299af58cf45994c6508f1663ceea769), is the tested one, and every release check passed. "Try the keys" then reported the next build for 0.2.0 as (2), so App Store Connect has build (1). No problems had been reported on GitHub. Nobody has reported trying 0.2.0 (1) on a real iPhone or iPad yet, including the update from 0.1.0 and a real-device signature check.
After 24 hours:
Live after 30 minutes:
Live after 24 hours:

## What is new

Typed and drawn signatures are now sharp at any zoom (choose "Make a new one" once for 0.1.0 signatures). Edit warns when a line hits the next column, flags pages that can't change, and re-edits lines from Android or computers. Search adds a results list and searches all saved PDFs on your device. Forms can remember details you ask to keep, Crop supports a frame per page, and unsaved work stays private until you choose what to do.

## What was tested

Works:

- All unit and UI tests on iPhone and iPad simulators (`checks.yml` run `53292957282`, 164 screen pictures) and all 26 long tests (`full-test-ios.yml` run `53292981148`, 20 pictures): 1,000-page PDF (open 0.14s iPhone / 0.03s iPad), 300 MB PDF (open 1.30s iPhone / 0.77s iPad; four changes 7.23–11.20s iPhone / 6.56–8.08s iPad, 345/330 MB footprint), 100 MB form autosave, crash recovery (4-option private prompt), concurrent use, leaving/returning while drawing, and 3 random-tap runs per device without crash.
- 67 image files (89 screen views) inspected by an independent reviewer, including all 30 brand-new `0.2.0` screens across light, dark, large text, Dhivehi RTL, iPhone, and iPad, plus both full-test comparison sheets. All 403 Dhivehi strings and format specifiers checked for coverage.
- All 4 new accessibility audit notes checked and confirmed benign (occluded iPad sidebar title behind opaque Reader + stock SwiftUI Settings section footer Dynamic Type).
- Gitleaks 8.30.1 and OSV-Scanner 2.8.1 clean on PR and `main` (Apple system frameworks only, no third-party Swift packages, `ITSAppUsesNonExemptEncryption` remains `false`).

Fixed:

- Pixelated typed/drawn signatures converted to sharp vector shapes (4x zoom edge blur reduced 0.35→0.09 iPhone, 0.37→0.09 iPad in simulator).
- Orange search highlight now moves cleanly to the active match on iPhone and iPad.
- Edit warns on column overlap, immediately flags uneditable pages, and re-edits lines edited on Android/computers.
- Password removal now warns when forms or attachments would be lost.
- Temp files and saved details use iOS Data Protection and cleanup on launch; recovered drafts stay private until the user decides.
- Atomic library saves and damaged `recent.json` preservation; memory/resource bounds in cross-file search and Edit; `PRIVACY.md` updated for iOS saved form details.

Still broken, small:

- Pre-existing 100 MB form autosave takes ~9.09s on iPhone simulator (identical to 0.1.0 baseline `52393404771`; `ios_known.json` has iPhone/iPad baselines swapped).
- Pre-existing: any save on iOS drops hidden words of an Android-edited line; Edit's nested drawings can still keep old words/pictures (`README.md` notes not to use Edit for redaction).
- Minor polish items from Movement/Critic reviews: cancelled drag gestures in Crop/DrawingPad can retain start state; iPad side-panel resize can slightly tuck Page 1 heading under top bar; iPad landscape `Signature -> Type` keyboard covers ink dots until scrolled; Edit picture Delete button uses plain primary colour; form-field keyboard bar `"Keep for the next form"` doesn't live-update while typing; iPad Split View with both All Tools and Search Results open is tight.

Not tested, and why:

- Real iPhone and iPad devices (including visually confirming signature sharpness on hardware, Apple Pencil, camera scanner, AirPrint, VoiceOver, locked-device Data Protection, and iOS 16.4 runtime): simulators only on GitHub runners.
- Update from TestFlight 0.1.0 on a real device (verify during 30-minute post-release check).
- Native Dhivehi speaker review of wording and App Store icon comparison (required before App Store public release).

## Rollback

Stop at once if a document is lost, damaged, or changed; the app sends data or leaks a file, password, or key; it fails to start or a core step fails; an update loses files, bookmarks, or settings; three people report the same crash or crashes rise clearly; a leaked key or serious weakness is found; or Apple warns about it.

End the test of this build in TestFlight and send a corrected build with a higher number. See `RELEASING.md`.
