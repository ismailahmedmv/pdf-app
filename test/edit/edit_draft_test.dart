import 'dart:convert';

import 'package:flutter/painting.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/drafts/old_words.dart';
import 'package:pdf_app/edit/edit_session.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/tools/document_tools.dart';

import '../app_tester.dart';
import '../drafts/draft_tester.dart';
import 'edit_tester.dart' hide session;
import 'edit_tester.dart' as screen show session;

/// What the kept work of Edit says, and what it does not say. That it is safe on disk is in `password_draft_test.dart`.
void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  for (final (what, old, text, typed) in [
    ('the same', 'Salary 4500', 'Salary 4500', ''),
    ('one new number', 'Salary 4500 a month', 'Salary 5500 a month', '5'),
    ('words in the middle', 'Paid by Ibrahim', 'Paid late by Ibrahim', 'late'),
    ('something else', 'Salary 4500', 'Nothing', 'Nothing'),
    ('nothing', 'Salary 4500', '', ''),
    ('two in another order', 'Ahmed and Mariyam', 'Mariyam and Ahmed', ''),
    ('Dhivehi', 'މުސާރަ 4500 ރުފިޔާ', 'މުސާރަ 5500 ރުފިޔާ', '5'),
    // Both pictures begin with the same half.
    ('another small picture', 'Good 😀 day', 'Good 😁 day', '\uDE01'),
  ]) {
    test('of a line with $what only the new letters are kept', () {
      final parts = jsonDecode(jsonEncode(withoutOldWords(text, old))) as List<Object?>;
      expect(withOldWords(parts, old), text);
      expect(parts.whereType<String>().join(), typed, reason: '$parts');
    });
  }

  test('parts that make no sense give no line', () {
    for (final parts in [
      null,
      'Salary',
      [7],
      [null],
      [
        [0, 99],
      ],
      [
        [-1, 2],
      ],
      [
        [3, 2],
      ],
      [
        [0],
      ],
      [
        ['a', 'b'],
      ],
    ]) {
      expect(withOldWords(parts, 'Salary 4500'), isNull, reason: '$parts');
    }
  });

  group('in the session', () {
    late EditSession session;

    Future<PageLine> start() async {
      final file = AppTester.read('test/fixtures/edit/browser.pdf');
      final items = await pdfEditor.readPageItems(file, 0);
      session = EditSession(
        file: file,
        pageSizes: const [Size(595, 842)],
        onProblem: (problem) => fail('$problem'),
      )..enter(0);
      addTearDown(session.dispose);
      while (session.itemsOn(0) == null) {
        await Future<void>.delayed(const Duration(milliseconds: 5));
      }
      return items.lines.first;
    }

    Map<String, Object?> readBack() => jsonDecode(jsonEncode(session.draft!.content)) as Map<String, Object?>;

    test('a deleted line is only a number', () async {
      final line = await start();
      session
        ..edit(0, line)
        ..type('My own words', 0)
        ..delete();
      final kept = (readBack()['lines']! as List).single as Map;
      expect(kept.keys, ['page', 'id', 'was', 'isRemoved']);
      expect(kept['was'], isA<int>());
    });

    test('what was brought back can be undone and done again', () async {
      final line = await start();
      session
        ..edit(0, line)
        ..type('My own words', 0);
      final content = readBack();
      session.undo();
      await session.goOnWith((content: content, files: const []));
      session.undo();
      expect(session.hasChanges, isFalse);
      session.redo();
      expect(session.changedLines(0).single.text, 'My own words');
    });

    test('an unfinished line of another version, or of another page, is left out', () async {
      final line = await start();
      session
        ..edit(0, line)
        ..type('My own words', 0);
      final right = (readBack()['lines']! as List).single as Map<String, Object?>;
      session.undo();
      expect(session.hasChanges, isFalse);
      for (final wrong in [
        {...right, 'was': line.text, 'text': 'My own words'},
        {...right, 'text': 'My own words'},
        {...right, 'was': (right['was']! as int) ^ 1},
        {...right, 'id': 9999},
        {...right, 'page': 7},
        {...right, 'size': 'large'},
        {...right}..remove('was'),
        'a line',
      ]) {
        final draft = (
          content: {
            'lines': [wrong],
          },
          files: const <PdfFile>[],
        );
        // So that the person is told.
        await expectLater(session.goOnWith(draft), throwsFormatException, reason: '$wrong');
        expect(session.hasChanges, isFalse, reason: '$wrong');
      }
      await session.goOnWith((
        content: {
          'lines': [right],
        },
        files: const [],
      ));
      expect(session.changedLines(0).single.text, 'My own words');
    });
  });

  testWidgets('says when only some of the changes could be brought back', (tester) async {
    final device = DraftTester(tester);
    app = await device.start();
    Future<void> goOn(
      void Function(List<Object?> lines) spoil, {
      required int left,
      required String? says,
    }) async {
      app = await device.stopAndStart();
      final file = device.files.firstWhere((file) => file.path.endsWith('draft.json'));
      final json = jsonDecode(file.readAsStringSync()) as Map<String, Object?>;
      List<Object?>? lines;
      void look(Object? value) {
        if (value case {'lines': final List<Object?> found}) lines = found;
        if (value is Map) value.values.forEach(look);
      }

      look(json);
      spoil(lines!);
      file.writeAsStringSync(jsonEncode(json));
      await device.goOn();
      await app.until(() => app.controller.work?.hasChanges ?? false);
      expect(screen.session().changedLines(0), hasLength(left));
      final news = find.textContaining('could not be read');
      expect(news, says == null ? findsNothing : findsOneWidget);
      if (says != null) expect(find.text(says), findsOneWidget);
    }

    await app.open('edit/browser.pdf', tool: editTool);
    await app.until(() => screen.session().itemsOn(0) != null);
    for (final text in ['Ferry times', 'The boat']) {
      screen.session()
        ..edit(0, line(text))
        ..type('My own words', 0)
        ..finishEditing();
    }
    await device.hide();
    await goOn((_) {}, left: 2, says: null);
    await device.hide();
    await goOn(
      (lines) => (lines.first! as Map)['was'] = 1 + ((lines.first! as Map)['was'] as int),
      left: 1,
      says: 'Some of what you did in this tool could not be read. The rest is here.',
    );
  });
}
