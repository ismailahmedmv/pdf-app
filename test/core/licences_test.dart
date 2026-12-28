import 'dart:convert';
import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/licences.dart';

import '../app_tester.dart';

void main() {
  setUpAll(() async {
    await AppTester.prepare();
    registerLicences();
  });

  test('every text in the folder of licences can be read and says what it is for', () async {
    final texts = <String, List<String>>{};
    await for (final entry in LicenseRegistry.licenses) {
      final text = entry.paragraphs.map((paragraph) => paragraph.text).join('\n');
      for (final part in entry.packages) {
        texts.putIfAbsent(part, () => []).add(text);
      }
    }
    final files = Directory('assets/licences').listSync(recursive: true).whereType<File>();
    expect(files, isNotEmpty);
    for (final file in files) {
      final [part, name] = file.path.split(RegExp(r'[/\\]')).sublist(2);
      expect(texts[part], contains(startsWith('$name\n')), reason: 'Add its folder to pubspec.yaml');
    }
    expect(texts['Dancing Script'], isNotEmpty);
    final engine = texts['pdfium']!.join('\n');
    for (final needed in ['The PDFium Authors', 'Apache License', 'FreeType Project', 'Benoit Blanchon']) {
      expect(engine, contains(needed));
    }
  });

  test('the licences are those of the PDFium that is in the app', () {
    final list = File('.dart_tool/package_config.json');
    final packages = jsonDecode(list.readAsStringSync())['packages'] as List;
    for (final (package, file, version, folder) in [
      ('pdfium_dart', 'lib/src/pdfium_archive_integrity.dart', 'chromium%2F8230', 'pdfium'),
      ('pdfium_flutter', 'darwin/pdfium_flutter.podspec', 'chromium-8125', 'pdfium'),
      ('printing', 'windows/CMakeLists.txt', 'PDFIUM_VERSION "5200"', 'printing'),
    ]) {
      final root = packages.firstWhere((known) => known['name'] == package)['rootUri'] as String;
      expect(
        File.fromUri(list.absolute.uri.resolve('$root/$file')).readAsStringSync(),
        contains(version),
        reason:
            'It has another PDFium now. Put the LICENSE and the licenses of its download from pdfium-binaries into '
            'assets/licences/$folder, then change the version here. Of the texts for PDFium, rust-library.html is needed '
            'only when `strings` finds library/core/src in one of the libraries.',
      );
    }
  });

  for (final (what, size) in [('phone', phone), ('tablet', tablet)]) {
    testWidgets('the page on a $what shows them', (tester) async {
      final app = await AppTester.start(tester, size: size);
      await app.tapButton('Settings and about');
      await app.tap(find.text('Licences'));
      await app.until(() => find.text('pdfium').evaluate().isNotEmpty);
      await app.picture('licences $what');
      await app.tapText('pdfium');
      await app.until(() => find.text('abseil.txt').evaluate().isNotEmpty);
      await app.picture('licences pdfium $what');
      expect(tester.takeException(), isNull);
    });
  }
}
