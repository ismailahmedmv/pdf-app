# Guide to the native iPhone and iPad app

Written for a developer or a coding agent who starts here. The rules for the whole project are in the main folder: all
work on the device, no server, no account, few parts to maintain, our own words and artwork, and the placeholder name.

**Keep this file true.** Update it in the same pull request as the code.

## How it is laid out

| Folder | What it holds |
| --- | --- |
| `Config` | The name people see, the version and the app id (`App.xcconfig`), and `Info.plist` |
| `PDFApp/App` | Start, `AppState` (tabs, opening files, starting tools), keyboard shortcuts, colours and small shared views |
| `PDFApp/Files` | The app's folder, recent files, unsaved work, the search inside saved files, reading files from other apps, and Apple's own windows |
| `PDFApp/Home` | The four tabs, and the windows that open from them |
| `PDFApp/Reader` | `ReaderModel` holds one open PDF, its changes and undo. `PDFScreen` holds Apple's PDF view and the gestures |
| `PDFApp/Marks` | Comments, placed text and ticks, signatures, and the details that the person keeps for forms |
| `PDFApp/Tools` | Arrange, crop, combine, make smaller, password, save as pictures or text, recognise words |
| `PDFApp/Engine` | `PDFWork`: everything that makes a new PDF. `PageEditor`: changes words and pictures that are part of a page. No screen code |

Xcode picks up new files in these folders by itself. The project file doesn't list them.

## Layout of the screens

- **Phone:** Home, Files, Tools and Search at the bottom, with a plus button in the middle. While reading, a bar at the
  top and a quick bar at the bottom. A tap on the page hides both.
- **iPad:** the tabs are at the left. While reading, the quick bar floats at the left, All tools opens a panel at the
  left, and Comments, Contents, Pages and Bookmarks open a panel at the right.
- **A tool** replaces both bars. Done keeps the work. Close asks before it throws the work away. Leaving the PDF asks to save.

## Rules that are easy to break

- **A file from another place is never changed.** `FileReading.workingCopy` copies every file first. Save
  (`ReaderModel.saveNow`) writes over the app's own files only. It asks for a copy when the file came from another place,
  was signed with a certificate, has a password or limits that somebody else may have set, or was changed by another app since it
  was opened. `ReaderModel.mayReplace` decides, for "Replace" too.
- **The privacy policy and the contact page** in Settings lead to `PRIVACY.md` and the issues of this repository
  (`AppInfo`). The versions for testers and the store show a mail address instead: the release puts it in `ContactEmail` of
  the finished app. Never write it in this repository, a log or a picture. Don't move them, because installed apps keep the old addresses. Update `PRIVACY.md` with every change to
  what the app keeps.
- **Placed text is a `PlacedItem`**, which draws itself with Core Text, so that Dhivehi and Arabic are shaped correctly.
  It remembers how far the page was turned when it was placed (`turn`), so it turns along with the page. After saving and
  opening again it is an ordinary stamp that can be deleted but not edited. Arrange, Crop and Recognise words make their
  file from a copy without placed items (`workingCopy(placedItems: false)`), and `ReaderModel.replace` puts twins of them
  on the new pages. That is what keeps them editable.
- **A signature is a shape, not a picture.** `SignatureInk` holds the outline of what was drawn or typed, so it is sharp in every
  size, on the page and in the file. Only photos, names with small pictures in them and signatures kept by version 0.1.0 are made
  of dots. PDFKit draws a placed item with all dots of the screen, so a picture with a fixed number of them gets coarse when
  somebody zooms in, and a shape doesn't.
- **Unsaved work is written down by itself.** `ReaderModel.draftSoon` does it a few seconds after every change, and
  `leftTheScreen` when the app goes out of sight. Arrange and Crop take part through `coverDraft`. `Drafts` holds one file
  for each start of the app, which a save or a decision to leave removes. What an earlier start left behind stays there, out of
  backups and out of the Files app, and the app asks whether to open, save or delete it. Never move it to the app's folder without
  that yes: it can be somebody else's file. Opened work (`ReaderModel.recovered`) goes from there when it is saved, given up, or
  in a newer draft.
- **Working copies belong to a `WorkingFiles`,** which deletes their folder when nothing uses it any more. Hold on to it for as long as
  PDFKit or another app reads the file. Everything there is protected until the device is first unlocked. Full protection would stop
  a long save when the screen locks. `removeWorkingFolder` leaves files from every other place alone.
- **A list that can't be read is never written over.** `Library` takes the recent files one by one, puts a damaged list aside, and
  writes nothing while the list is there but can't be read.
- **A form and attached files are lost with the password,** because PDFKit can only take it off by moving the pages.
  `PDFWork.unlocked` refuses that until the person has said yes. Files can be attached to the PDF in two ways, and to a page as a paperclip. The copy for the printer needs no question.
- **The person's details are kept only when they ask for it** (`DetailsStore`), in the window for text in "Fill in and sign" or in the
  row over the keyboard in a field of a form (`FieldDetails`). Settings shows and deletes them.
  None goes by itself: a full list refuses the next one, and putting one in takes away nothing that was typed. Like the signature,
  they can't be read while the device is locked.
- **The search inside saved files keeps nothing on the disk.** `SavedTexts` reads copies away from the screen and holds the words in
  memory until the person leaves the Search tab. It finds words in the same way as PDFKit (`WordSearch`), so that the reader can
  go on with the match that was chosen. Only one page at a time is read. A file stays in memory only when it was read to its end,
  and the files that were read first go when there is no more room. Locked and damaged files are counted and not searched, and so is one with more words than any book.
- **It is written away from the screen.** PDFKit can't write a document that changes, so everything in `ReaderModel` that
  changes one calls `waitForDraft` first. PDFKit changes forms by itself, so those are written on the main thread.
- **Save, Share and a copy are made in the same queue** (`ReaderModel.fileToSend`). The file is finished in a working folder
  first, and `Library.replace` or `Library.save(copyOf:)` then puts a copy in its place. On an iPhone's disk such a copy
  takes no room. Keep that order: a full device must fail before anything in the app's folder has changed.
- **What `PDFWork` makes stays on the disk.** It gives back `Data` that is read from there when it is needed, because
  whole copies of a long PDF don't fit in memory. Don't use `dataRepresentation`.
- **Limits that the owner of a file set must stay.** Pages may only go into another file, and protection may only change,
  when `PDFWork.mayChangeProtection` says so. PDFKit itself forgets limits when it writes, so `PDFWork.write` sets them
  again, with a new owner's password that nobody has. Open protected files with `PDFDocument.open(with:)`, not `unlock`,
  so that the password is known when a copy is written.
- **PDFKit can't change what is on a page, so Edit does it in the file.** PDFKit writes a plain copy, `SavedFile` takes it
  apart, `LineText` reads the words from the places of the letters, `PageInstructions` finds the instruction that wrote a line and takes only that out, and Core Text makes the new line
  as a small PDF whose text and fonts go on top. So the new words are real text, which search finds and Edit can change
  again. `SavedFile` reads only the plain form that PDFKit writes: never give it somebody's file.
  PDFKit can't take a password off without losing a form, so a file that has both can't be edited. These files,
  `PageLines`, `UnseenCopies`, `PageLinks` and `LetterNames`, and nothing else in the app, read raw PDF. They need no Apple parts besides `Packing`, so they can be tried on Linux.
- **A line that was changed in the app for the other systems is a picture here.** Its words and look are in the mark around it,
  `/EditedLine`, and the words also in unseen text with a font of its own. `WrittenLine` reads the mark, so that the line can be
  typed in again. PDFKit leaves the mark out of its copy, so it comes from the original page, like the letters of Dhivehi, and the
  picture in the same place is the line, with the unseen words that start where the mark had them. `EditLine.picture` is its number.
  When the picture goes, all of that goes, also the font, which says which letters they were. The mark is
  written by `written_line.dart`, so change both.
- **`PageLines` decides what a line is.** A page has only pieces of text at places. Columns, table cells and boxes to tick
  stay apart: it looks at rules and colours between them, at the room, and at what the rows above and below do. The shared
  app has the same rules in `page_lines.dart`, so change both. Lines come in the order in which the page draws them.
- **The lines around a line count too** (`LineWay`, which is `waysOf` in the shared app). A number in a column that ends at the right keeps
  that end (`EditLine.endsInColumn`), and a line with more English than Dhivehi letters goes from right to left among lines that do.
- **`LineText` decides what a line says**, from the places of its letters and the order in which they are drawn. A vowel sign
  of Dhivehi goes with the letter drawn beside it. Office programs say at each place which letters a shape stands for
  (`/ActualText`), and that wins over the font's list when it is the same letter. Brackets are turned in pairs, and wide room
  becomes several spaces. Numbers, their signs and brackets follow the rules of Unicode for two directions (UAX #9): a date
  with "-" is seen turned round after Dhivehi and Arabic words, but not after Hebrew ones. "<" and ">" beside a number are no brackets and go with the line. In a line from right to left a file without
  `/ActualText` says what they look like, so they are turned, or the line would look different when it is written again. `dhivehi.txt`, `signs.txt` and
  `numbers.txt` in `test/fixtures/edit` say how the samples must read.
- **PDFKit's copy forgets letters.** A shape that stands for a letter and its vowel sign is not in the lists of letters of the
  copy, and `/ActualText` is gone. So `OriginalPage` reads the original page through Core Graphics, and `PageInstructions`
  takes the letters from the same places there. Without it, no Dhivehi from office programs can be read. Test such files
  with the copy that PDFKit writes: the tests keep it as `edit-dhivehi-office.pdf`.
- **`OriginalPage.Source` is the file as it was opened.** `ReaderModel.source` follows the document through Done, arranging,
  undo and redo, so the letters stay known. Anything that puts Edit's changes into another copy, as unfinished work does,
  gets the same source: with another one the lines can have other numbers. `PageEdit.starts` holds where each changed line
  began, and a copy where a line begins elsewhere is refused.
- **A line that grows gets smaller letters, down to 70%.** What doesn't fit then is not added (`EditLine.hasRoom`).
  `EditLine.meets` says what it has met, for the warning above the keyboard: words in the next column, or a drawn line such as the
  side of a cell, which doesn't stop it.
- **Edit says at once what it can't do.** `PageEditor.canChange` tries a change on each page that comes in sight, and
  `EditablePage.problem` has the reason for the bar and for a tap.
- **A line takes its unseen copies and its links along** (`UnseenCopies`, `PageLinks`). A link stays only on words or an
  address that the new line still has, or when it leads to a page of the file. Comments and form fields are never touched.
- **A small file can be made to hang the app.** Everything that compares many things with many others in these files has a
  limit and then gives up with `Damaged`. Keep that, and `testFilesMadeToHangTheAppAreRefused`. Count before you read: a list, a
  string or a stream can be most of a file. `Resources` reads each object once, also for the fonts, because thousands of names can
  stand for it.
  `OriginalPage` lets the system unpack only the instructions and the lists of letters, because that can't be stopped halfway.
- **A file goes from the inbox only when it was opened from there** (`Library.adopt`). Another one can have the same name.
- **While Edit is open, the PDF itself doesn't change.** `EditTool` holds what is gone and new for each page, and
  `DarkPage.standIn` shows a file with only that page in its place. Done makes one new version and one step to undo.
- **Give a new document its delegate before anything asks for a page.** Otherwise its pages aren't `DarkPage`, and can't be
  shown dark or edited.
- **Links ask first**, and only web and mail addresses open (`PDFScreen.mayOpen`).
- **Things move with `glides`**, which keeps still for people who asked their device for less movement.
- **Every text that people see goes through the word list.** `Text("…")` does that by itself. A plain `String` needs
  `String(localized: "…")`. Then add the Dhivehi to `Resources/dv.lproj/Localizable.strings`. The build on GitHub fails
  when a translation is missing. Dhivehi turns the screens round, but the page, the crop area and the signature pad stay
  left to right.
- **Never save while dark pages are on.** `DarkPage` turns the colours round as the page is drawn. Use
  `DarkPage.withoutDark` around anything that makes a file or a picture. It also leaves out Edit's
  stand-in, because PDFKit draws a page to write it.
- **To make PDFKit draw an annotation again, take it off the page and put it back.** `ReaderModel.change` does this.
- **`PDFWork.arrange` moves pages out of the documents it is given.** Give it fresh copies.
- **One finger marks and two fingers scroll** in Highlight and Draw. Once a Pencil has been used, the Pencil marks and one
  finger scrolls, until the person chooses otherwise. `setTouches` arranges this on the scroll view
  inside Apple's PDF view. If a new iOS changes that view, look there first.
- **Keyboard shortcuts are menus** (`AppCommands`). iPadOS keeps Command F from the menus of an app, so that
  one is on the button that people see. Escape, Delete and the arrows are in `PDFScreen.keyCommands`. Don't use hidden buttons: XCUITest, and maybe VoiceOver, finds hidden buttons and
  takes them for the real ones. `ReaderModel.isInFront` keeps them away from a PDF behind a window.
- **`PlacedItem.draw` runs in two kinds of space.** For the screen, pictures and thumbnails PDFKit does not apply the
  turn or the origin of the page. When it saves, it does. `PlacedItem.saving` tells them apart.
- **PDFKit's own `go(to:)` stops in the wrong place** when pages differ in size. Use `PDFScreen.show`.
- **A window can open only after the one before it has closed.** That is why some actions wait about half a second.

## Checking a change

On the owner's Mac, leave this to GitHub and open a draft pull request: see "The owner's rules" in [the main guide](../AGENTS.md).

```sh
xcodebuild test -project PDFApp.xcodeproj -scheme PDFApp -destination 'platform=iOS Simulator,name=iPhone 17'
```

On GitHub, `ios-native.yml` does this on an iPhone and an iPad. The try-out keeps a picture of every screen, and the unit
tests keep the PDFs that they make. Both are in the log as text. Don't read the log by hand:

```sh
python3 tool/ios_test_log.py <run>                  # failures and crashes in a few lines, and unpacks the pictures
python3 tool/ios_test_log.py <run> --before <run>   # and shows only the pictures that changed
```

`StressTests` and `FullTests` run only in the full test before a release: `python3 tool/ios_test_log.py start`.

Without a Mac, `swiftc -frontend -parse` in the `swift` image from Docker finds spelling mistakes in the code only.

Two traps in the try-out: a form field on a page doesn't report that it has the keyboard, so the test presses the keys on
the screen. And a tap in the middle of a page of `turned.pdf` can hit a field that has no border.

## Known limits

- **A whole PDF is held in memory while it is changed.** Very large scans, of several hundred MB, may be too much for an
  old device. Writing to files instead of `Data` in `PDFWork` would solve it.
- **PDFKit rewrites the whole file**, so a certificate signature is lost in the changed copy. The app warns about it.
- **The strength of a password is PDFKit's choice** and may differ between versions of iOS. There is no setting for it.
- **Cropping hides, it doesn't remove.** The crop screen says so.
- **Edit changes one line at a time.** The warning about the next column doesn't see words inside nested drawings, or cells
  that are only coloured in. The whole line gets one look and one of the app's fonts, and nothing after it moves
  along. Slanted lines and text inside nested drawings are left alone, also unseen words there. Signs, such as boxes to tick, can only be deleted. Deleted words
  also leave what the file says to screen readers, and a deleted picture takes its recognised words along and leaves the
  file if nothing else uses it. But old words can still be elsewhere, such as in contents or attachments, so never call
  this a way to black something out. `test/fixtures/edit` holds the sample files that both apps are tested with.
- **After the app has saved a file from an office program, the Dhivehi in it can no longer be edited,** because PDFKit drops the
  letters. In the same way, a line that was changed in the other app can then only be deleted, and search doesn't
  find it any more, because PDFKit drops its unseen words with every save. Until the file is closed, both can still be edited. A few lines that mix Dhivehi and English still read in the wrong order.
- **Whole numbers that are all as wide as each other** don't show on which side they are aligned, so they keep their left end.
- **Bookmarks are kept in the app**, not in the PDF.
- **Recognise words uses PDFKit's own way** (`saveTextFromOCROption`), on the device. It can't read Dhivehi.
- **The Dhivehi texts were written by an AI.** Someone who speaks it well must read them through before a store release.
- **Dark pages turn photos into negatives.**
- **There is no Dhivehi voice in iOS as far as we know**, so Read aloud skips those pages and says so.
- **On an iPad the top of the page can slide a little under the bar** when a panel or the keyboard opens.

## What is left

1. Try the rest on a real iPhone and iPad: the pencil, the scanner, printing, VoiceOver and a large file. None of this can be
   tested in a simulator. Opening, a note, a signature, saving and sharing were tried on a real device and work. A typed signature
   looked coarse there, and is a shape since then. That repair has not been seen on a device yet. Neither has the protection of
   the kept details while the device is locked, which a simulator doesn't have.
2. Open saved files in other PDF apps on other systems.
3. Try the oldest system it supports, iOS 16.4. GitHub's Macs only have newer ones.
4. The second test version, 0.2.0. Everything after 72c4d2b needs a security review and a full test first, and both go in
   `releases/ios-0.2.0.md`. Sending it needs no yes.
5. App Store: screenshots, texts and the answers that the store asks for. The account, the signing and TestFlight work.

What the owner has to choose, what needs no question, and the ideas that are not chosen yet are in
[the main guide](../AGENTS.md), under "The owner's rules" and "Waiting for the owner".
