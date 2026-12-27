# Guide for whoever works on this next

Written for a developer or a coding agent who has seen nothing but this repository. [README.md](README.md) says what the
app does and how to build it. This file says how it is put together, which rules keep it working, and what is left.

**Keep this file true.** When a piece of work ends, or stops halfway, update it in the same pull request.

## Where things stand

Version 0.1.0, not released anywhere. Last updated on 27 December 2026. It is made for Android 7, iOS 15, macOS 12 and
Windows 10, and later versions of each. The oldest Android version comes from Flutter's own default, so check it after
upgrading Flutter.

| Part | State |
| --- | --- |
| Read: scroll, zoom, search, contents, bookmarks, dark pages, one page at a time, passwords, print, share | Done |
| Comment: highlight, underline, strike through, draw, notes | Done |
| Arrange: move, turn, delete, extract, combine, add photos | Done |
| Crop, make smaller, passwords, pages as pictures or text | Done |
| Fill in and sign: form fields, text, ticks, dates, signatures | Done |
| Scan paper on phones and tablets, and read aloud | Written. Only tested with stand-ins for the camera and the voices |
| Builds for Android, iPhone and iPad, Mac, Windows, Linux and web | Pass on GitHub |
| A separate app for iPhone and iPad, in Swift | In `ios-native`, with its own guide. It takes the place of the Flutter app there, so the iOS parts of the Flutter app get nothing new |
| Automatic try-out on emulators, simulators and desktops | Has passed on every system |
| Real phones and tablets, printers, screen readers | Not tried |
| Saved files opened in other PDF apps, such as Apple Preview | Not tried. PDFium, Poppler, MuPDF, qpdf and pypdf read them correctly |
| Safari and Firefox | Not tried. Chrome works |
| Scans for leaked keys and known holes in libraries | Run on every change. See [RELEASING.md](RELEASING.md) |
| Release from one command | `tool/release.py`. Packing for TestFlight and Google Play is rehearsed. Sending waits for accounts and keys. See [RELEASING.md](RELEASING.md) |
| Packages for the Microsoft Store and the Snap Store, store pages | Not started |

## What the app must stay

- Everything happens on the device. No server, account, advert, tracking or paid service.
- Little upkeep: few packages, versions held by `pubspec.lock`, and the PDF engine behind one interface so that it can be
  replaced.
- The person's original file is never changed. The app saves copies.
- Our own code, words and artwork. Do not copy from other PDF apps.
- The name is a placeholder. Use `tool/set_app_name.dart`, and do not put another name in this repository before the
  owner says that it is cleared. The id `io.github.ismailahmedmv.pdfapp` is permanent once the app is in a store.
- The repository is public. Keep secrets, keys, email addresses and private links out of files, commits and pull requests.

## How the code is laid out

| Folder | What it holds |
| --- | --- |
| `lib/workspace` | The open files. `workspace.dart` holds the tabs, `working_file.dart` one file with its versions for undo, `file_view.dart` the screen around it, and `tool_frame.dart` the screen of a tool |
| `lib/home` | First screen: recent files, the tools and settings |
| `lib/reader` | Reading, on top of the `pdfrx` viewer. `reading_session.dart` holds the page, the bookmarks and the choices |
| `lib/comment` | Highlights, drawings and notes. `comment_session.dart` holds the work and undo |
| `lib/arrange` | The page grid. `arrange_model.dart` holds the order, selection and undo, with no screen code |
| `lib/sign` | Filling in and signing. `sign_session.dart` holds the answers, placed items and undo |
| `lib/crop`, `lib/shrink`, `lib/protect`, `lib/export` | One small tool each |
| `lib/tools` | The list of all tools, and parts that several of them use |
| `lib/engine` | Everything that changes a PDF. `pdf_editor.dart` is the interface the screens use |
| `lib/engine/pdfium` | The code behind it, which calls PDFium. The web worker is built from the same source |
| `lib/scan` | Scanning paper. The system's own scanner is opened by `PaperScanner.kt` and `PaperScanner.swift` |
| `lib/read_aloud` | Reading aloud. `read_aloud_session.dart` holds the place, `reading_text.dart` finds the sentences |
| `lib/files` | Choosing, saving, sharing and printing, recent files, and files that the system hands over. `reading_memory.dart` keeps the reading choices, last page and bookmarks as small JSON files, or in the browser's local storage |
| `lib/core` | Name, theme, opening a document with its password |
| `tool` | Scripts for the name, the icons, the web worker, the Android check and releases. `release.py` is where a release starts |

There are three layouts, chosen by `ScreenKind` in `lib/core/theme.dart`. A phone has bars at the top and the bottom. A
tablet adds panels at the sides. A computer has a row of open files, the open tool in a panel at the left, and lists at
the right. A narrow window on a computer looks like a phone, but keeps its row of files.

A tool that works on the pages builds a `ToolFrame` and hands it a `ToolWork`, which has the undo steps and makes the
changed file. A tool with only choices to make builds a `PanelTool`. Both reach the open file through
`FileController.of(context)`. Work on a file becomes a new version of its `WorkingFile` and is on disk only after Save. A
tool that moves, adds or deletes pages hands over a `PageWork`, so that bookmarks can follow their pages.

A change to a PDF goes from a screen to `pdfEditor`, then as plain numbers, text and bytes to another isolate, or to a web
worker in the browser. `engine_request.dart` runs it there and returns new bytes or a message fit to show. A problem with
form fields also carries their ids. A problem that a screen can solve carries a `PdfEditReason`, which the engine gives by
its name in `EngineFailure`.

## Rules that are easy to break

- **Do not change pages with `pdfrx`.** Version 3.9.1 saves the wrong pages after reordering on native systems, and it
  cannot fill in forms. Use `lib/engine`.
- **After any change in `lib/engine/pdfium`, run `dart run tool/build_engine_worker.dart`** and commit
  `web/engine_worker.js`. A test fails if you forget.
- **Placed text is a picture.** Flutter shapes Dhivehi and Arabic correctly and PDFium does not, so text goes on the page
  as a picture. Form fields have the same limit: people can type anything, but saving stops when fields cannot show the
  letters, and the app offers to move the text onto the page. The check is in `lib/engine/pdfium/form_filler.dart`, and
  `lib/sign/field_text.dart` works out the place and size.
- **A field with a solid background covers what is on the page.** When something is placed over one, saving draws the
  field's look on the page and hides the field, so other apps no longer offer it for filling in.
- **Do not swap a picture through PDFium's page objects.** PDFium then writes the whole page again and loses its
  gradients and patterns. `saved_file.dart` swaps objects in the saved file instead, and the page stays as it was.
- **PDFium ends the whole app on some pages it cannot read.** Ask `canRead` in `open_pdf.dart` before moving pages. It also
  refuses, without an error, to delete such a page, so `document_arranger.dart` copies the others to a new file instead.
- **Never leave work without a question.** A window that holds work sets `canPop` to false in its `PopScope`. Then the way
  back asks, and so does a file that another app sends.
- **PDFium remembers fonts for as long as a document is open.** To check that a page still looks the same after a change,
  copy it to a fresh document before drawing it.
- **Passwords are added by our own code.** PDFium can only take one away. `password_writer.dart` lets it do that,
  `pdf_rewriter.dart` then locks every string and stream of that plain file, and `protection.dart` and `aes.dart` hold
  the method of the PDF 2.0 standard. This counts on PDFium saving plain files with nothing packed together, so run
  `test/engine/password_test.dart` after an upgrade.
- **Changing a password would lift the author's limits.** `hasLimits` in `open_pdf.dart` keeps that from happening
  without the owner password. Keep it in front of any new way to save a file without its password.
- **The web version may not load anything from another site.** Build with `--no-web-resources-cdn`; the page's
  Content-Security-Policy blocks the rest.
- **The Android app has no internet permission and the Mac app no network access.** The builds check this. Google's
  scanner library can bring in the internet and network state permissions, so `AndroidManifest.xml` removes both.
- **Read aloud only with voices that work offline.** Others send the text to a server. Each `Speaker` leaves them out.
- **Main buttons stay in sight.** Keep Save, Done and "Add to the page" outside scrolling lists. They were once out of
  reach in a small window or behind the keyboard.
- **GitHub builds run only while the repository is public**, because the minutes are then free. Keep that condition on
  every job, and do not use larger machines, which always cost money.

## The icon

A glass page with a pen, on red. The owner chose it on 27 December 2026. Do not edit the finished pictures: change the
layers in `tool/icon` and run `python3 tool/icon/make_icons.py`, which also draws the icons of the Swift app. The
background on Android is `drawable/ic_launcher_background.xml`. The flat layers in `tool/icon/layers` can go into Apple's
Icon Composer on a Mac, which adds Apple's own glass. That has not been done. The colours inside the app are still teal.

## Checking a change

```sh
dart format lib test integration_test tool
flutter analyze
flutter test
flutter test integration_test -d linux   # or macos, windows, or a device from `flutter devices`
```

On Linux without a screen, the last one is `xvfb-run flutter test integration_test -d linux`. For the engine in Chrome,
see the top of `test/engine_web/run.mjs`. `test/fixtures/engine/make_fixtures.py` makes the sample PDFs for the engine tests.

On GitHub, `checks.yml` runs on every pull request and on `main`. The phones go first: the Swift app on iPhone and iPad
(`ios-native.yml`), and the shared app on Android. Mac, Windows, Linux and the web start only when the phones have passed.
`build.yml` checks and builds the shared app, and `try-out.yml` uses the real app. A newer push ends the older checks of the
same branch. Merge only when "Everything passed" is green, and the scans too. The finished apps are kept for five days at the
bottom of each Checks run.

Three failures there are not faults in the app. "The job was not acquired by Runner" means that GitHub had no free Mac, and
"429 Too Many Requests" means that a download server was busy. Run those jobs again later. The
simulator of an iPhone sometimes never starts the app, so the try-out ends that wait after 20 minutes and tries once more.
Android 7 sometimes hung while adb handed the app over, so the try-out makes adb copy the file first. If the app is still not
installed after 12 minutes, the phone starts again for one more try, and the log says so in a warning.

When GitHub has no free Mac, `tool/mac_checks.sh tests 11` tries the Swift app of pull request 11 on a Mac that the owner lends.
Ask the owner first. It is an earlier answer and replaces no check on GitHub, before a merge or a release.

`safety.yml` looks for leaked keys in every commit, and for known holes in the libraries of both apps. When it fails,
[RELEASING.md](RELEASING.md) says what to do.

## After every finished piece of work

Look at the work four times, each time as somebody else:

1. **An outside reviewer** who has not seen it before: what is wrong, unclear or unproven?
2. **A professional developer:** faults, missing tests, needless code, speed, and the rules above.
3. **The owner:** does it do what was asked, cost nothing to run, need little upkeep and bring no legal or store trouble?
4. **The person who has to sell it:** would a new user understand it and want it, and does every text say only what is true?

Fix bugs and clear faults at once, with a test, and look again. Do not build the other ideas. Send the owner one short
list, the best first, with what each gives the users. New features and visible redesigns wait for the owner's choice, with a
mockup where it helps.

## Releasing

`python3 tool/release.py 1.0.0` starts a release, and says what is still to do. [RELEASING.md](RELEASING.md) has the steps:
the scans, the full test, a security review by somebody who did not write the code, and the checks after 30 minutes and 24
hours. The script refuses to go on without them. Testers get a version without a yes of the owner. The public never does:
the owner gives that yes on GitHub, and an agent never presses it.

After a change to one of the release scripts, run `python3 tool/release_test.py`.

## Known limits

- The screens go by the limits that an author has put on a file. The engine itself does not check them all.
- A file whose pages have a `UserUnit`, as very large drawings do, gets less small than it could.
- Work that is not saved is lost when the system stops the app.
- When pages of a form are deleted, PDFium cannot always remove their answers from the form's hidden data. The app then
  asks whether to keep the form or to leave the answers out, which makes the copy an ordinary PDF without fields.
- PDFium spoils packed document information (XMP metadata) when it saves, and in a file with a password it writes that
  part unlocked. Only `setPassword` repairs the first. The others in `lib/engine` still have both.
- Passwords can have letters of Latin, Greek and Cyrillic. The standard's rules for right-to-left scripts refuse most
  Dhivehi words, and apps differ in how strictly they follow them, so the app refuses such passwords.
- One undo removes everything typed into a form field, not one word.
- Making a file smaller leaves some pictures as they are: black-and-white ones, those with a list of colours or with
  colours for printing (CMYK), and those that are also in a note or a pattern.
- Cropping hides the rest of a page. It is still in the file.
- Placing text, ticks and signatures needs a tap or a click. It cannot be done with a keyboard or a screen reader yet.
- PDFium gives the letters of many Arabic and Dhivehi words in the wrong order. `inReadingOrder` in
  `lib/read_aloud/reading_text.dart` repairs this for reading aloud. Search does not use it yet, so it misses such words.
- `flutter_tts` has no Swift package and uses the old Kotlin plugin. Flutter warns that later versions will refuse both.
  Then replace it behind `Speaker` in `lib/read_aloud/speaker.dart`.
- The limits that people notice are under "Good to know" in the README.

## What is left, in order

1. Try the app on a real Android phone, an iPhone, an iPad, a Mac and a Windows computer. Include large, scanned, damaged
   and password-protected files, Dhivehi and Arabic text, printing, sharing, reading aloud, and a screen reader.
   Scan once with a release build on Android 14 or later, where the scanner has never run without the internet permission.
2. Open saved, filled-in, signed and commented files in other PDF apps, Apple Preview and Safari.
3. Ask the owner which name and which licence to use. Without a licence, others may look at this code but not reuse it.
4. Prepare the stores: "Setting up once" in [RELEASING.md](RELEASING.md), an installer package for Windows, a Snap for Linux,
   a privacy policy, pictures and texts.

Reviews of the app also suggested these changes, the most useful first. The owner has not chosen any yet.

1. Keep work that is not saved when the system stops the app, and offer to go on with it.
2. Show the app itself in Dhivehi, from right to left.
3. After Done, offer to save a copy or to share it.
4. Accept a PDF that another app sends as a file of an unknown type.
5. On computers: open PDFs that are dropped on the window, a full menu on the Mac, and the name of the file in the title.
6. Let the owner of a restricted file enter the owner password to lift its limits.
7. Look for damaged pages when a file is opened, and say so.
8. Move a placed item to another page, and sign in the same place on several pages.
9. Tap a drawing to choose it, a setting to keep no recent files, and less memory for undo on phones.
10. Place text, ticks and signatures with a keyboard or a screen reader.
11. On Windows, add the app to the "Open with" list. This needs an installer or the Microsoft Store.

Changes to what the app does need the owner's yes first. So do releases and anything that costs money.
