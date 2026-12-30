# iPhone and iPad app 0.1.0

Commit: f6f21109ea09af160e16991da5fd6ace1fdbc7e6
Reviewer: four reviews by Claude Fable (security, critic, animations, speed) and three by Claude Opus of everything that changed since, all separate helpers which did not write the code
Security review: Pass with notes
Full test: Pass with notes
Not checked: any real iPhone or iPad, camera, Pencil, printing, VoiceOver, and an update from an earlier version, because this is the first one

After 30 minutes: Build 0.1.0 (1), sent on 29 December 2026 at 20:22 UTC, is the tested one, and every check passed. Nobody has told us yet how it runs on a real device.
After 24 hours: Written on 30 December 2026 at 21:10 UTC. The scans of the tag found no leaked key and no known hole, and no problem was reported here. Not checked: the crash reports of the store, which only the owner can read, and a try on a real device, which nobody has reported yet.
Live after 30 minutes:
Live after 24 hours:

## What is new

The first test version. Read, comment on, fill in and sign PDF files, arrange and crop pages, combine files, make them smaller, set passwords and scan paper. In English and Dhivehi. Everything stays on your device.

## What was tested

The tests ran on commit 7e418b4c2c85338003f98a49372f9903c492e280, the long ones from a branch that only adds how they start. Since then only the release scripts and their guide have changed, and that change was reviewed. The app is the same.

Works:

- 181 tests on the iPhone and iPad simulators, and 26 long ones.
- 154 screen pictures: light, dark, large text, Dhivehi and sideways. About half of the changed ones were looked at by eye.
- 33 made files, opened in three other PDF programs. Three locked ones were checked only for their protection.
- On both simulators: a PDF of 1,000 pages, one of 300 MB, and unsaved work that comes back after the app is ended by force.
- On both: files used and saved hundreds of times at once, leaving and coming back 25 times while drawing, and 837 random taps, without a crash.

Fixed: what the reviews and the tests found before this commit.

Still broken, small:

- A page change in a 300 MB file takes about 10 seconds, and writing unsaved work of a very large form can stop the screen for some seconds.
- Some small words in the bars grow only partly with the text size, and some grey words have slightly too little contrast.
- A Dhivehi answer in a form looks empty in a program that draws the answers itself and has no Dhivehi letters. It is in the file, and other programs show it.

Not tested, and why:

- Real devices, the camera, Pencil, printing and VoiceOver: only simulators were used.
- The icon next to others: the stores could not be opened from the test computer. It has to be compared before a store release.
- The Dhivehi words: no fluent speaker has read them yet. That has to happen before a store release.

## Rollback

End the test of this build in TestFlight and send a corrected one with a higher number. See RELEASING.md.
