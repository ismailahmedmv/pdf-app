import 'dart:typed_data';
import 'dart:ui';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/engine/pdfium_editor.dart';
import 'package:pdfrx/pdfrx.dart';

import 'engine_test_tools.dart';

void main() {
  setUpAll(pdfrxInitialize);

  test('Edit sends the bytes of a file once, and again only when the engine has let go of them', () async {
    int? kept;
    final sent = <bool>[];
    final editor = PdfiumEditor((method, request) async {
      final file = request['file']! as Map<String, Object?>;
      final number = file['number']! as int, hasBytes = file['bytes'] != null;
      sent.add(hasBytes);
      if (hasBytes) kept = number;
      if (kept != number) return {'isFileGone': true};
      return {
        'value': {'canEdit': false, 'isScan': false, 'lines': const <Object>[], 'pictures': const <Object>[]},
      };
    });
    final a = PdfFile(name: 'a.pdf', bytes: Uint8List(8)), b = PdfFile(name: 'b.pdf', bytes: Uint8List(8));
    Future<List<bool>> read(PdfFile file) async {
      sent.clear();
      await editor.readPageItems(file, 0);
      return [...sent];
    }

    expect(await read(a), [true]);
    expect(await read(a), [false]);
    expect(await read(a.withPassword('other')), [false]);
    expect(await read(b), [true], reason: 'as long, but another file');
    expect(await read(a), [true]);
    kept = null;
    expect(await read(a), [false, true]);
    expect(await read(a), [false]);
  });

  test('Edit reads the right file, whatever comes between', () async {
    final a = fixture('edit/browser.pdf'), b = fixture('edit/shared.pdf');
    Future<List<String>> lines(PdfFile file, [int page = 0]) async => [
      for (final line in (await pdfEditor.readPageItems(file, page)).lines) line.text,
    ];
    final ofA = await lines(a), ofB = await lines(b, 1);
    expect(ofA, isNot(ofB));
    Future<void> expectBoth() async {
      expect(await Future.wait([lines(a), lines(b, 1), lines(a)]), [ofA, ofB, ofA]);
    }

    await expectBoth();
    await pdfEditor.inspect(b);
    await expectBoth();
    final edits = [PageEdit(page: 0, removed: (await pdfEditor.readPageItems(a, 0)).lines.first.ids)];
    final changed = result(await pdfEditor.editPages(a, edits));
    expect(await lines(changed), ofA.sublist(1));
    await expectBoth();
    // The engine starts again, and has nothing any more.
    await PdfrxEntryFunctions.instance.stopBackgroundWorker();
    await expectBoth();
    expect((await pdfEditor.drawWithout(a, 0, {}, area: const Rect.fromLTWH(0, 0, 9, 9), scale: 1)).width, 9);
  });

  test('a kept file still needs its password', () async {
    final file = fixture('edit/locked.pdf', password: 'secret');
    expect((await pdfEditor.readPageItems(file, 0)).lines, hasLength(1));
    for (final (password, reason) in [
      ('wrong', PdfEditReason.wrongPassword),
      (null, PdfEditReason.needsPassword),
    ]) {
      await expectLater(
        pdfEditor.readPageItems(file.withPassword(password), 0),
        throwsA(isA<PdfEditException>().having((error) => error.reason, 'reason', reason)),
      );
    }
    expect((await pdfEditor.readPageItems(file, 0)).lines, hasLength(1));
  });
}
