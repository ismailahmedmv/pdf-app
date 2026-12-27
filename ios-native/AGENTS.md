# Guide to the native iPhone and iPad app

Written for a developer or a coding agent who starts here. The rules for the whole project are in the main folder: all
work on the device, no server, no account, few parts to maintain, our own words and artwork, and the placeholder name.

**Keep this file true.** Update it in the same pull request as the code.

## How it is laid out

| Folder | What it holds |
| --- | --- |
| `Config` | The name people see, the version and the app id (`App.xcconfig`), and `Info.plist` |
| `PDFApp/App` | Start, `AppState` (tabs, opening files, starting tools), colours and small shared views |
| `PDFApp/Files` | The app's folder, recent files, reading files from other apps, and Apple's own windows |
| `PDFApp/Home` | The four tabs, and the windows that open from them |
| `PDFApp/Reader` | `ReaderModel` holds one open PDF, its changes and undo. `PDFScreen` holds Apple's PDF view and the gestures |
| `PDFApp/Marks` | Comments, placed text and ticks, signatures |
| `PDFApp/Tools` | Arrange, crop, combine, make smaller, password, save as pictures or text |
| `PDFApp/Engine` | `PDFWork`: everything that makes a new PDF. Plain functions without screen code |

Xcode picks up new files in these folders by itself. The project file doesn't list them.

## Layout of the screens

- **Phone:** Home, Files, Tools and Search at the bottom, with a plus button in the middle. While reading, a bar at the
  top and a quick bar at the bottom. A tap on the page hides both.
- **iPad:** the tabs are at the left. While reading, the quick bar floats at the left, All tools opens a panel at the
  left, and Comments, Contents, Pages and Bookmarks open a panel at the right.
- **A tool** replaces both bars. Done keeps the work. Close asks before it throws the work away. Leaving the PDF asks to save.

## Rules that are easy to break

- **The original is never changed.** `FileReading.workingCopy` copies every file first. Only "Replace", which the person
  must confirm, writes over a file, and only over one of the app's own.
- **Placed text is a `PlacedItem`**, which draws itself with Core Text, so that Dhivehi and Arabic are shaped correctly.
  After saving and opening again it is an ordinary stamp that can be deleted but not edited.
- **Never save while dark pages are on.** `DarkPage` turns the colours round as the page is drawn. Use
  `DarkPage.withoutDark` around anything that makes a file or a picture.
- **To make PDFKit draw an annotation again, take it off the page and put it back.** `ReaderModel.change` does this.
- **`PDFWork.arrange` moves pages out of the documents it is given.** Give it fresh copies.
- **One finger marks and two fingers scroll** in Highlight and Draw. `setScrollTouches` arranges this on the scroll view
  inside Apple's PDF view. If a new iOS changes that view, look there first.
- **`PlacedItem.draw` runs in two kinds of space.** For the screen, pictures and thumbnails PDFKit does not apply the
  turn or the origin of the page. When it saves, it does. `PlacedItem.saving` tells them apart.
- **PDFKit's own `go(to:)` stops in the wrong place** when pages differ in size. Use `PDFScreen.show`.
- **A window can open only after the one before it has closed.** That is why some actions wait about half a second.

## Checking a change

```sh
xcodebuild test -project PDFApp.xcodeproj -scheme PDFApp -destination 'platform=iOS Simulator,name=iPhone 17'
```

On GitHub, `ios-native.yml` does this on an iPhone and an iPad. The try-out keeps a picture of every screen, and the unit
tests keep the PDFs that they make. Both are printed in the log as lines that start with `PACK:`. To unpack them:

```sh
grep -oE 'Z PACK:.*' log.txt | sed 's/Z PACK://' | base64 -d | tar xz
```

Without a Mac, `swiftc -frontend -parse` in the `swift` image from Docker finds spelling mistakes in the code only.

Two traps in the try-out: a form field on a page doesn't report that it has the keyboard, so the test presses the keys on
the screen. And a tap in the middle of a page of `turned.pdf` can hit a field that has no border.

## Known limits

- **A whole PDF is held in memory while it is changed.** Very large scans, of several hundred MB, may be too much for an
  old device. Writing to files instead of `Data` in `PDFWork` would solve it.
- **PDFKit rewrites the whole file**, so a certificate signature is lost in the changed copy. The app warns about it.
- **The strength of a password is PDFKit's choice** and may differ between versions of iOS. There is no setting for it.
- **Cropping hides, it doesn't remove.** The crop screen says so.
- **Bookmarks are kept in the app**, not in the PDF.
- **Dark pages turn photos into negatives.**
- **There is no Dhivehi voice in iOS as far as we know**, so Read aloud skips those pages and says so.
- **On an iPad the top of the page can slide a little under the bar** when a panel or the keyboard opens.

## What is left

1. Try it on a real iPhone and iPad: finger and pencil drawing, the scanner, printing, sharing, VoiceOver, a large file.
   None of this can be tested in a simulator or was tried yet.
2. Open saved files in other PDF apps on other systems.
3. Try the oldest system it supports, iOS 16.4. GitHub's Macs only have newer ones.
4. App Store: a developer account, signing, screenshots, texts and a privacy page. All need the owner.

Improvements that a review suggested, none of them approved yet: save unfinished work by itself, also in Arrange and Crop;
wrap long typed text at the edge of the page; let the Apple Pencil draw while a finger scrolls; VoiceOver actions to move and
resize a placed item; keyboard shortcuts on the iPad; recognise the words in scans on the device; the app itself in
Dhivehi; keep placed text editable after Arrange and Crop.

Changes to what the app does need the owner's yes first. So do merging, releases and anything that costs money.
