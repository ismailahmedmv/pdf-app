# PDF App

A free PDF app for Android, iPhone and iPad, Mac, Windows, Linux and the web. Read PDFs, fill in and sign them, and
arrange their pages.

The name is a working name. `dart run tool/set_app_name.dart "New Name"` changes it on all systems at once.

## Privacy

- Your PDFs stay on your device. There is no account, no upload, no advertising and no tracking.
- The Android app has no permission to use the internet, and the Mac app is not allowed to make connections.
- The web version loads everything from the site it is on, and nothing from other sites.
- Your original files are never changed. The app saves copies.
- The last 10 files you opened are kept as private copies inside the app, and are left out of iCloud and Google backups.
  Files with a star stay until you remove them, up to 40 of them. Files over 100 MB are not kept.
- The app remembers the page where you stopped and your own bookmarks for up to 200 files, and whether you like dark
  pages or one page at a time. It keeps the page and the bookmarks by a number worked out from the contents of the file,
  without its name, and never in the PDF. Removing a file from the recent list removes them too, and clearing the list
  removes them for all files but the starred ones you keep.
- The web version keeps no files. Your browser keeps the pages, bookmarks and choices until you clear its data for the
  site.

A file leaves the device only when you send it yourself, for example by sharing it or saving it to a cloud folder.

## Good to know

- Dark pages leave pictures in their own colours. A page that is one light picture, such as a scan, is shown dark as a
  whole. Printing, sharing and saving do not change with it.
- Bookmarks do not go with a file that you share, and a changed copy of a file starts without them.
- Pages that are extracted, or copied into another file, keep their answers, but can no longer be filled in. An
  extracted file has no password.
- A form that is there twice, as ordinary fields and in the old XFA format, becomes an ordinary form when it is changed.
  Forms that exist only as XFA cannot be changed.
- Form fields take the letters of Western Europe. For other scripts, such as Dhivehi and Arabic, the app offers to put
  the text on the page over the field when you save. The field itself then stays empty.
- Sums and scripts inside forms do not run.
- A password can have letters of Latin, Greek and Cyrillic, numbers and common signs. Not all PDF apps would accept others.
- A signature here is a picture. It is not a certificate signature.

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
| iPhone and iPad | `flutter build ipa` | a Mac with Xcode, and an Apple developer account |
| Mac | `flutter build macos` | a Mac with Xcode |
| Windows | `flutter build windows` | Visual Studio with "Desktop development with C++" |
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

`tool/icon/make_icons.py` draws every app icon again from the SVG files beside it.

To work on the code, read [AGENTS.md](AGENTS.md) first.

## Parts made by others

- [Flutter](https://github.com/flutter/flutter): BSD 3-Clause
- [pdfrx](https://github.com/espresso3389/pdfrx), which shows PDFs: MIT
- [PDFium](https://pdfium.googlesource.com/pdfium/), the PDF engine behind pdfrx: BSD 3-Clause and Apache 2.0, using the
  builds from [pdfium-binaries](https://github.com/bblanchon/pdfium-binaries)
- [Noto Sans Thaana and Noto Sans Arabic](https://github.com/notofonts), and
  [Dancing Script](https://github.com/googlefonts/DancingScript), the fonts in `assets/fonts`: SIL Open Font License 1.1
- [image](https://github.com/brendan-duncan/image), which stores photos as JPEG: MIT

The other packages are in `pubspec.yaml`. The app's About screen shows every licence.
