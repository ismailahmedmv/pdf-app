# Shared app 0.1.0

Commit: f4939ea749a421e18100bff27db4cb0a2f861ec7
Reviewer: four reviews by Claude Fable (security, critic, animations, speed) and one by Claude Opus of the last change to the release scripts, which did not write the code
Security review: Pass with notes
Full test: Pass with notes
Not checked: any real phone or tablet, camera and scanner, printing, sharing, TalkBack, and an update from an earlier version, because this is the first one

After 30 minutes:
After 24 hours:
Live after 30 minutes:
Live after 24 hours:

This record is for the first Android test version only. Mac, Windows, Linux and the web need their own full test first, and are not released with it.

## What is new

The first test version. Read, comment on, fill in and sign PDF files, arrange and crop pages, combine files, make them smaller, set passwords and scan paper. In English and Dhivehi. Everything stays on your device.

## What was tested

The tests ran on commit 7f0cce623ef94f020ec8d3da44eb65e174acdcec. Since then only guides, records and the scripts that send a release have changed, and the change to the scripts was reviewed. The app is the same.

Works:

- 793 tests of the PDF engine, 140 tests of screens and layouts with pictures in light, dark, large text and Dhivehi, and the code check.
- 927 saved files opened in three other PDF programs without a problem.
- Random taps, 2,000 in each of three runs, on the phone, tablet and computer layouts.
- The app started and was tried out on Android 7 and Android 16 emulators.
- A PDF of 1,000 pages and one of 300 MB, on a computer.

Fixed: what the reviews and the tests found before this commit.

Still broken: nothing known that stops a test version. Very large files need a lot of memory.

Not tested, and why:

- Real devices, the camera, printing, sharing and TalkBack: only emulators were used.
- The icon next to others: the stores could not be opened from the test computer. It has to be compared before a store release.
- The Dhivehi words: no fluent speaker has read them yet. That has to happen before a store release.

## Rollback

The first version on a track cannot be halted. Send a corrected one with a higher number to the same testers, and ask them to stop using this one. See RELEASING.md.
