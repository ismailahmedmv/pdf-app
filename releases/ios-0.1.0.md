# iPhone and iPad app 0.1.0

Commit: be7884e645a84ac85cfa4ae20a3dd5391e162463
Reviewer: four reviews by Claude Fable (security, critic, animations, speed), which did not write the code
Security review: Pass with notes
Full test: Pass with notes
Not checked: any real iPhone or iPad, camera, Pencil, printing, VoiceOver, and an update from an earlier version, because this is the first one

After 30 minutes:
After 24 hours:
Live after 30 minutes:
Live after 24 hours:

## What is new

The first test version. Read, comment on, fill in and sign PDF files, arrange and crop pages, combine files, make them smaller, set passwords and scan paper. In English and Dhivehi. Everything stays on your device.

## What was tested

The tests ran on commit 5312ad96d6651f2c9058f0b845ab6827c432deee. Since then only the icon and one test have changed, and both were reviewed.

Works:

- 80 tests each on the iPhone and iPad simulators.
- 128 screen pictures: light, dark, large text, Dhivehi and sideways.
- 32 made files, opened in three other PDF programs. Three locked ones were checked only for their protection.
- On both simulators: a PDF of 1,000 pages, one of 300 MB, and unsaved work that comes back after the app is ended by force.
- On both: files used and saved hundreds of times at once, leaving and coming back 25 times while drawing, and 706 random taps in the last run, without a crash.

Fixed: what the reviews and the tests found before this commit.

Still broken, small:

- A page change in a 300 MB file takes about 10 seconds, and writing unsaved work of a very large form can stop the screen for some seconds.
- Some small words in the bars grow only partly with the text size, and some grey words have slightly too little contrast.

Not tested, and why:

- Real devices, the camera, Pencil, printing and VoiceOver: only simulators were used.
- The icon next to others: the stores could not be opened from the test computer. It has to be compared before a store release.
- The Dhivehi words: no fluent speaker has read them yet. That has to happen before a store release.

## Rollback

End the test of this build in TestFlight and send a corrected one with a higher number. See RELEASING.md.
