# Shared app 0.1.0

Commit: f6f21109ea09af160e16991da5fd6ace1fdbc7e6
Systems: Android
Reviewer: four reviews by Claude Fable (security, critic, animations, speed) and three by Claude Opus of everything that changed since, all separate helpers which did not write the code
Security review: Pass with notes
Full test: Pass with notes
Not checked: any real phone or tablet, camera and scanner, printing, sharing, TalkBack, and an update from an earlier version, because this is the first one

After 30 minutes: Build 0.1.0 (1), sent on 29 December 2026 at 21:01 UTC, is the tested one, and every check passed. Nobody has told us yet how it runs on a real phone.
After 24 hours: Written on 30 December 2026 at 21:10 UTC. The scans of the tag found no leaked key and no known hole, and no problem was reported here. Not checked: the crash reports of the store, which only the owner can read, and a try on a real device, which nobody has reported yet.
Live after 30 minutes:
Live after 24 hours:

This record is for the first Android test version only. Mac, Windows, Linux and the web need their own full test first, and are not released with it. The build of the Mac app was not checked on this commit, only on the one before.

## What is new

The first test version. Read, comment on, fill in and sign PDF files, arrange and crop pages, combine files, make them smaller, set passwords and scan paper. In English and Dhivehi. Everything stays on your device.

## What was tested

The tests ran on commit ffd7e91352dfffc1c7b428c3567f5a7e189a8b6c. After it, only the iPhone and iPad app and the release scripts with their guide changed, and that was reviewed. The saved files were checked shortly before, on commit aee1558; the PDF engine is the same.

Works:

- 793 tests of the PDF engine, 188 tests of what fits on the screens in light, dark, large text and Dhivehi, and the code check. Of the 304 new or changed pictures, about a third were looked at by eye.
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
