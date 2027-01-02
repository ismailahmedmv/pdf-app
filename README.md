# Candor PDF

A free PDF app for Android, iPhone and iPad, Mac, Windows, Linux and the web.

- **Read:** search with a list of what it has found, bookmarks, dark pages, one page at a time, and reading aloud.
- **Write:** fill in and sign forms, highlight, underline, draw and add notes. Keep your name and address for the next form,
  and save a copy whose answers nobody can change in a form field.
- **Edit:** type in a line that is on the page already, or delete a line or a picture.
- **Pages:** move, turn, delete, extract and crop them, and combine files.
- **Save:** make a file smaller, give it a password, or save its pages as pictures or text.
- **Scan** paper with a phone or a tablet, or make a PDF from pictures, in their own shape or on sheets of A4
  or US Letter. On Android you can share photos with the app, and hold its icon to scan, open or sign. On Windows and Linux,
  a right click on the icon opens or signs.
- **In English and Dhivehi.** The app asks which one at the first start.
- **Unfinished work** is still there when the app was stopped.
- **With the keyboard alone, or with a screen reader,** you can fill in, sign and save.

The iPhone and iPad app is written in Swift and lives in [`ios-native`](ios-native/README.md). The other systems share one
Flutter app, which the rest of this page is about.

The app is called Candor PDF. `dart run tool/set_app_name.dart "New Name"` changes the name in the Flutter app, and
`ios-native/Config/App.xcconfig` holds it for iPhone and iPad.

## Privacy

The [privacy policy](PRIVACY.md) says it all in one page. In short:

- Your PDFs stay on your device. There is no account, no upload and no advertising, and this app does no tracking.
- The Android app has no permission to use the internet, and the Mac app is not allowed to make connections.
- The web version loads everything from the site it is on, and nothing from other sites.
- A file from another place is never changed. The app saves copies. On iPhone and iPad, Save puts your changes in a PDF
  that is already kept in the app.
- Scanning on Android opens the scanner of Google Play services. It works on the device, but Google downloads it the
  first time and may count how often it is used. This app sends nothing.
- Only voices that work without the internet read aloud, so no text leaves the device.
- The last 10 files you opened are kept as private copies inside the app, and are left out of iCloud and Google backups.
  Files with a star stay until you remove them, up to 40 of them. Files over 100 MB are not kept. "What this
  app keeps" in the settings shows how much room everything takes and deletes each part of it. A switch there turns the
  list off and deletes the copies.
- Android and computers hand a shared file over as a copy inside the app. It stays for at least an hour, because the other
  app may still read it, and "What this app keeps" shows and deletes it.
- Work that you have not saved yet is kept inside the app too, in case the phone or computer stops it: the changed file,
  what you typed and placed, and a signature on it. It is deleted when you save, close or throw away the file. A file with
  a password stays locked, and what you typed and placed on it is locked with the same password. Neither the password nor the old words of a line, a comment or an answer that you change
  are written down beside it. Work on files over 300 MB is not kept. Work that you leave alone for 30 days is deleted. The home
  screen says so at least a week before, with a button to keep it. New files that were never saved, such as scans, stay
  until you save or delete them.
- Your name, address and other texts for the next form are kept inside the app, but only those that you ask it to remember.
  "What this app keeps" shows and deletes them. The web version keeps none.
- The app remembers the page where you stopped and your own bookmarks for up to 200 files, and whether you like dark
  pages or one page at a time. It keeps the page and the bookmarks by a number worked out from the contents of the file,
  without its name, and never in the PDF. Removing a file from the recent list removes them too, and clearing the list
  removes them for all files but the starred ones you keep. It also remembers that you have filled in or signed a file once,
  so that a hint for beginners stays away. When Android stops the app in the background, it keeps the number of the file in
  sight, so that the file opens again. On a computer it keeps the numbers of the files that are open, so that it can offer
  them the next time.
- The web version keeps no files. Your browser keeps the pages, bookmarks and choices until you clear its data for the
  site.

A file leaves the device only when you send it yourself, for example by sharing it or saving it to a cloud folder. A link
in a PDF opens outside the app, and only after the app has shown where it leads and you have said yes.

## Good to know

- Dark pages leave pictures in their own colours. A page that is one light picture, such as a scan, is shown dark as a
  whole. Printing, sharing and saving do not change with it.
- Bookmarks are for you alone. They follow their pages into the copies you save on this device, and do not go with a file
  that you share.
- Highlights, drawings and notes are ordinary PDF comments, so other apps show them too.
- A line that you edit gets the closest letters of your device. Bold and coloured words stay that way when you change
  the words around them. Underlines stay where they are. Its words stay in the file as text, so search and
  other apps can read them. Scanned pages are pictures, so their words cannot be edited.
- A line that you delete or change is gone from that page. If some of it stays, the app says so. The same words can also be
  in the name of the file, in its title, in a bookmark or on other pages, so look once more before you send something
  secret.
- Edit takes words and pictures off the page. Old ones can stay inside unusual nested drawings in the file, so do not use
  Edit to remove private details.
- Cropping hides the edges of a page. The hidden part stays in the file, so do not use it to remove private details.
- Making a file smaller makes its pictures less sharp. A file without large pictures hardly gets smaller.
- Pages that are extracted, or copied into another file, keep their answers, but can no longer be filled in. An
  extracted file has no password. When the owner limits a file, its pages go into another file only with the owner
  password, and the new file has no limits.
- The app tells you when pages of a file are damaged or part of it is missing. It cannot find every kind of damage.
- When the owner limits what may be done with a file, a lock beside its name says what is allowed. The owner password
  lifts the limits while the file is open. A file that may only be printed in low quality needs that password for printing.
- Changing a file takes five to eight times its size in memory. On Android and Linux the app asks first when less is free.
- On Windows, "Open PDFs from File Explorer" in the settings puts the app into the "Open with" list. Turn it off before you
  delete the app, or its entry stays in Windows.
- The most important of these points are also in the app, in the settings.
- The Dhivehi texts were written by a computer. If you read Dhivehi, please help to correct them: they are all in
  `lib/words/words_dv.arb`.
- Putting a signature on hundreds of pages at once takes a while when you save.
- A form that is there twice, as ordinary fields and in the old XFA format, becomes an ordinary form when it is changed.
  Forms that exist only as XFA cannot be changed.
- Form fields take the letters of Western Europe. For other scripts, such as Dhivehi and Arabic, the app offers to put
  the text on the page over the field when you save. The field itself then stays empty.
- Sums and scripts inside forms do not run.
- Locking the answers keeps them from being changed in the form fields. Someone with a PDF editor can still change a page, as
  with any PDF. Fields for certificate signatures stay.
- A password can have letters of Latin, Greek and Cyrillic, numbers and common signs. Not all PDF apps would accept others.
- A signature here is a picture. It is not a certificate signature.
- Scanning is for phones and tablets. On Android it needs Google Play services and about 1.7 GB of memory. A scan is a
  picture: it has no text to search or to read aloud.
- Reading aloud uses the voices of your device. Few devices, if any, have one for Dhivehi. It does not work on Linux.

## Build

Install [Flutter](https://docs.flutter.dev/get-started/install) 3.50.4, then:

```sh
flutter pub get
flutter analyze
flutter test
flutter run
```

| System | Command | Needs |
| --- | --- | --- |
| Android | `flutter build apk` | Android SDK |
| iPhone and iPad | See [`ios-native`](ios-native/README.md) | a Mac with Xcode, and an Apple developer account |
| Mac | `flutter build macos` | a Mac with Xcode and CocoaPods |
| Windows | `flutter build windows` | Visual Studio with "Desktop development with C++", and `nuget` on the `PATH` |
| Linux | `flutter build linux` | `clang cmake ninja-build pkg-config libgtk-3-dev` |
| Web | `flutter build web --no-web-resources-cdn` | nothing more |

The first build downloads PDFium from GitHub and checks it against a known checksum. Building therefore needs the
internet, but the finished app does not.

For the web, always use `--no-web-resources-cdn`, also with `flutter run`. It puts Flutter's own drawing engine and font
into the app; the page blocks fetching them from another site.

The Android build is signed with test keys. A store release needs its own signing key.

On Linux, the build puts a menu entry and icons in the `share` folder next to the program. Copy that folder's contents
to `~/.local/share`, and put `pdf_app` on your `PATH`, to get the app in the menu and in "Open with".

After a change in `lib/engine/pdfium`, run `dart run tool/build_engine_worker.dart`. It builds the same code for the web.
`test/engine_web/run.mjs` tests it in Chrome.

`flutter test integration_test -d <device>` uses the real app on a phone, simulator or computer. GitHub does this on
every system for each change.

`tool/icon/make_icons.py` draws every app icon again from the flat layers beside it, and the pictures for the stores.

To work on the code, read [AGENTS.md](AGENTS.md) first.

## Licence

The code of this app is under the [MIT licence](LICENSE). Parts made by others keep their own.

## Parts made by others

- [Flutter](https://github.com/flutter/flutter): BSD 3-Clause
- [pdfrx](https://github.com/espresso3389/pdfrx), which shows PDFs: MIT
- [PDFium](https://pdfium.googlesource.com/pdfium/), the PDF engine behind pdfrx: BSD 3-Clause and Apache 2.0, using the
  builds from [pdfium-binaries](https://github.com/bblanchon/pdfium-binaries)
- [Noto Sans Thaana and Noto Sans Arabic](https://github.com/notofonts), and
  [Dancing Script](https://github.com/googlefonts/DancingScript), the fonts in `assets/fonts`: SIL Open Font License 1.1
- [image](https://github.com/brendan-duncan/image), which stores photos as JPEG: MIT
- [flutter_tts](https://github.com/dlutton/flutter_tts), which reaches the voices of the system: MIT
- [ML Kit document scanner](https://developers.google.com/ml-kit/vision/doc-scanner), only in the Android app: not open
  source, used under Google's ML Kit terms

The other packages are in `pubspec.yaml`. The app's About screen shows every licence, except those of the parts inside
Google's scanner.
