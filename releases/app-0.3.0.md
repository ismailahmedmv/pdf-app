# The shared app 0.3.0

Commit: 551fc7efc8de43a10b11e7f7cc4f8235bf214bb1
Reviewer: independent reviewers that did not write the code — security by Gemini 4 Neon (Pass on 551fc7e) and Claude Opus 5.6 (Pass with notes on 7823ed6 before review-only fixes); everyday-use critic by Gemini 4 Neon (all 23 changed/new picture sheets on 551fc7e) and Claude Opus 5.6 (on 7823ed6); movement and animations by Gemini 4 Neon (on 551fc7e) and Claude Sonnet 5.6 (on 7823ed6); speed and memory by Muse Ember 1.1 (on 551fc7e) and Claude Sonnet 5.6 (on 7823ed6)
Security review: Pass with notes
Full test: Pass with notes
Not checked: any real Android phone or tablet, real camera and scanner, printing, sharing, TalkBack, real-device IME/rotation, native Dhivehi speaker review of new wording, and dark/Dhivehi picture captures for a few new dialogs
Systems: Android

After 30 minutes:
After 24 hours:
Live after 30 minutes:
Live after 24 hours:

This record is for the Android test version only. Mac, Windows, Linux and the web need their own full test first, and are not released with it.

## What is new

Edit keeps bold words and colours, right-aligned numbers keep their right edge, lists ask before deleting a marker, and Edit warns when a line hits the next column or a page can't change. Search shows a results list. Save and share can lock form answers, and forms can remember details you ask to keep. Photos to PDF adds US Letter and a white edge. Unfinished work on password files is encrypted on your device, with layout and Dhivehi fixes.

## What was tested

Everything ran on the commit above (full test run 53281300976).

Works:

- 1,359 engine tests, and 1,543 saved files opened in qpdf, Poppler, and MuPDF with 0 problems.
- 362 layout tests and 506 pictures (193 changed and 26 new since `app-v0.2.0`, across 23 sheets); all 23 sheets and 20 full-size pictures inspected.
- Random taps: 2,000 each on phone, tablet, and computer layouts (seeds 686542, 644307, 430203) without failure.
- Update from `app-v0.2.0`: open files, places, settings, signature, and all 8 kinds of unfinished work (scan, comments, answers, arranged, cropped, secret, opened, edited) kept.
- Speed vs `app-v0.2.0` (Linux debug build, zero regressions by the test thresholds): 1,000 pages open 939→792 ms, turn a page 166→117 ms, memory 973→1005 MB; 300 MB open 4636→4912 ms, turn a page 7991→7942 ms, memory 3118→2908 MB.
- Android API 24 and API 36 try-outs green on GitHub; Gitleaks 8.30.1 and OSV-Scanner 2.8.1 clean; PDFium `chromium/8230` and Flutter `3.50.4` / Dart `3.14.4` checked against known fixes.

Fixed: Edit shared-picture deletion bug (data loss when another page uses the picture for letters), right-aligned numbers in Edit, `<`/`>` and Hebrew-in-brackets ordering, Dhivehi reading direction, keyboard-safe `Your details` menu, non-jumping search results list with clipping below the header, tablet side-panel switching and phone-width rotation, distinct search-results icon and single-line Dhivehi match count, encrypted resumed-draft password rotation, and form-locking memory/time limits.

Still broken (small):

- Screen-only form fields become printable when answers are locked, and screen readers can miss locked answers.
- Minor layout polish: on very short screens an inline Edit warning lets the `Plain` chip clip sharply at the horizontal scroller edge; the search results header has no divider above scrolled rows; the 7-button phone bottom bar is tight on 390px screens.
- Pre-existing limits noted in `AGENTS.md`: equal-width whole numbers keep their left edge; in rare files an unseen copy of deleted words or pictures can stay inside nested drawings.

Not tested, and why:

- Real Android phones/tablets, camera, printing, sharing, TalkBack, real-device IME/rotation, and a real-device update from 0.2.0 (GitHub runners have no real hardware).
- Native Dhivehi speaker review of the new wording (required before a store release).
- App icon comparison against the stores (cannot be checked from CI; before a store release).
- Dark-theme and Dhivehi picture captures for a few new dialogs/menus, and empty/loading states.

## Rollback

Stop at once if a document is lost, damaged, or changed; the app sends data or leaks a file, password, or key; it fails to start or a core step fails; an update loses files, bookmarks, or settings; three people report the same crash or crashes rise clearly; a leaked key or serious weakness is found; or a store warns about it.

Not in the public store yet. For Google Play internal testing, send a corrected version with a higher version code (Google never accepts a lower number). See `RELEASING.md`.
