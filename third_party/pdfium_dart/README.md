# pdfium_dart, with a newer PDFium

A copy of the package [pdfium_dart](https://pub.dev/packages/pdfium_dart) 0.4.5 (MIT, see `LICENSE`), which brings build
8125 of PDFium. This copy brings build 8230. `dependency_overrides` in the app's `pubspec.yaml` puts it in the package's
place, also for `pdfrx`.

## What was changed

- `lib/src/pdfium_archive_integrity.dart`: the release and its 13 checksums.
- `pubspec.yaml`: without the parts for tests, for making the bindings and for the package's own workspace.
- The tests, tools and change list of the package are left out.

The bindings in `lib/src/pdfium_bindings.dart` are the package's own. Their functions and structures were compared with the
headers of build 8230, and all that the app and `pdfrx` call are the same.

## The licence texts

`assets/licences/pdfium` has every text from the `licenses` folder of the downloads but one: `rust-library.html`. The builds
are made with Rust turned on, but the libraries for Linux (x64), Android (arm64) and Windows (x64) of build 8230 have none
of it in them. This prints nothing for them, and many lines for a program that has:

```sh
strings libpdfium.so | grep -E 'library/(core|std|alloc)/src|RUST_BACKTRACE'
```

Look again with every other build. When it prints something, that text belongs into the folder too.

## Going back to the normal package

Do it as soon as a version of `pdfium_dart` brings build 8230 or newer. Its version is in the same file of the package.

1. Delete this folder, the `dependency_overrides` in `pubspec.yaml` and the line about `third_party` in
   `analysis_options.yaml`.
2. Run `flutter pub upgrade pdfium_dart pdfium_flutter pdfrx`.
3. `test/core/licences_test.dart` fails then, and says what to do with the licence texts. See also "The licence texts" above.

## Taking a newer build before that

1. Change `pdfiumRelease` and the checksums. The file says which command lists them.
2. Compare the headers in the `include` folder of the old and the new download. When a function that the app calls has
   changed, the bindings must change too.
3. Do step 3 above, and run `flutter test test/engine`.

## Where this build is not used

- The Mac app takes PDFium from `pdfium_flutter`, and the web version from `pdfrx`. Both are older.
- Printing on Windows and Linux uses a PDFium of its own, from the package `printing`.
