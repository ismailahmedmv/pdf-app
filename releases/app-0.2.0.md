# The shared app 0.2.0

Commit: 91038ca4440d7f16be4fc0cdbe88d94f9c947aa8
Reviewer: four Claude Opus helpers (security, everyday use, movement, speed), all separate from those that wrote the code. Security and everyday use looked again after each round of repairs, movement twice, and speed once. Security passed the commit above, and everyday use the one before it, 04f45b9
Security review: Pass with notes
Full test: Pass with notes
Not checked: any real phone or tablet, camera and scanner, printing, sharing, TalkBack, and photos in the HEIC format
Systems: Android

After 30 minutes: Build 0.2.0 (2), sent on 31 December 2026 at 05:20 UTC, is the tested one, and every check passed. No problem was reported here. Nobody has told us yet how it runs on a real phone.
After 24 hours: Written on 1 January 2027 at 05:35 UTC. The scans of the tag found no leaked key and no known hole, and no problem was reported here. We found one fault ourselves: in Edit, a date or number beside Dhivehi words could turn around when another word of the line was changed. It is explained, the only tester was told, and the repair (pull request 39) comes with the next version. Not checked: the crash reports of the store, which only the owner can read, and a try on a real phone, which nobody has reported yet.
Live after 30 minutes:
Live after 24 hours:

This record is for the Android test version only. Mac, Windows, Linux and the web need their own full test first, and are not
released with it.

## What is new

New: Edit. Change or delete the words that are already on a page, and delete pictures. Links open in your browser after a question. Photos that you share become a PDF, also on A4 pages. Hold the icon to scan, open or fill in a PDF. A file that you were reading opens again after Android stopped the app. Also many repairs, above all for Dhivehi.

## What was tested

Everything ran on the commit above.

Works:

- 1,224 tests of the PDF engine, 206 tests of what fits on the screens in light, dark, large text and Dhivehi, and the
  whole suite and the code check at GitHub. Of 358 pictures, 37 changed since 0.1.0 and 18 are new. All of those were
  looked at.
- 1,422 saved files opened in three other PDF programs without a problem.
- An update from 0.1.0, played through by a script on a computer: open files, places, settings, the signature and seven
  kinds of unfinished work were still there.
- Random taps, 2,000 in each of three runs, on the phone, tablet and computer layouts. Earlier runs found two faults, which
  are repaired, and the same taps pass now.
- The app started and was tried out on Android 7 and Android 16 emulators.
- 20,800 lines of Dhivehi, written by two programs in two fonts, are read letter for letter, so a change leaves the other
  words of a line alone.
- A PDF of 1,000 pages and one of 300 MB, on a computer: as quick as 0.1.0, and no more memory.

Fixed: what the reviews and the tests found before this commit. The most serious were in Edit, which is new in this version:
a change could move the words of the column or the table cell beside it, take a box to tick for a letter, or put vowel signs
of a Dhivehi line on the wrong letter.

Still broken, and too small to stop a test version:

- A number that is changed in a right-aligned column keeps its left edge instead of its right one, and a longer one can be
  refused.
- On the smallest phones with the largest letters, one message in Edit is cut until it is pushed.
- In rare files, an unseen copy of a deleted line stays, and the app does not say so.
- Very large files need a lot of memory.

Not tested, and why:

- Real devices, the camera, printing, sharing and TalkBack: only emulators were used. So also not the update on a phone
  itself.
- Files from Word, and Dhivehi fonts other than Noto Sans Thaana and FreeSerif: there were none to try.
- The icon next to others: the stores could not be opened from the test computer. It has to be compared before a store
  release.
- The Dhivehi words of the app: no fluent speaker has read them yet. That has to happen before a store release.

## Rollback

Not in the stores yet. For the testers: send a corrected version with a higher number. Version 0.1.0 cannot come back over
this one, because Google never takes a lower number. See RELEASING.md.
