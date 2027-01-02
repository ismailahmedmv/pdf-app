/// After an update the app still has everything that the version before has kept, and goes on with each unfinished work.
///
/// `tool/update_test.py` runs this with what an older version has left. Without that, as with all other tests, this version
/// first leaves everything for itself, so that both halves stay in order between releases.
library;

import 'dart:convert';
import 'dart:io';

import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/scan/scan_review.dart';
import 'package:pdf_app/sign/sign_session.dart';
import 'package:pdf_app/sign/signature_art.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/words/words.dart';

import '../app_tester.dart';
import '../comment/comment_tester.dart';
import '../drafts/draft_tester.dart';
import '../engine/engine_test_tools.dart';
import 'leave.dart';
import 'update_tester.dart';

const _folder = String.fromEnvironment('left');

void main() {
  final left = LeftBehind(_folder.isEmpty ? Directory.systemTemp.createTempSync('left') : Directory(_folder));
  setUpAll(AppTester.prepare);
  tearDownAll(() {
    if (_folder.isEmpty) left.folder.deleteSync(recursive: true);
  });

  if (_folder.isEmpty) leaveAll(left);

  Map<String, Object?> works() => left.read()['works']! as Map<String, Object?>;

  Future<void> isAsBefore(UpdateTester device, Object? before) async {
    final now = jsonDecode(jsonEncode(await device.describe())) as Map<String, Object?>;
    final then = before! as Map<String, Object?>;
    // There may be new settings, and new things that the version before has not kept.
    expect(
      {for (final key in then.keys) key: now[key]},
      {
        ...then,
        'settings': {...now['settings']! as Map, ...then['settings']! as Map},
      },
    );
  }

  testWidgets('files with their places, settings and the signature are still there', (tester) async {
    final notes = left.read();
    final device = UpdateTester(tester);
    var app = await device.startWith(left.phone);
    await isAsBefore(device, notes['phone']);
    // They count, and are not only stored.
    expect(app.words.localeName, 'dv');
    await app.tapText(app.words.filesTab);
    await app.tap(find.textContaining('read.pdf'));
    await app.until(() => app.names.isNotEmpty);
    final reading = app.controller.file.reading;
    expect((reading.page, reading.bookmarkOn(2)?.name, reading.darkPages), (3, 'Drawing', true));

    app = await device.startWith(left.private);
    await isAsBefore(device, notes['private']);
    await device.goOn('private.pdf');
    expect(device.turns, [1, 0, 0]);
    expect(app.workspace.recentFiles.files, isEmpty);
  });

  testWidgets('offers the files that were open on a computer', variant: onComputer, (tester) async {
    if (left.read()['version'] == '0.1.0') return markTestSkipped('That version forgets them');
    final app = await UpdateTester(tester).startWith(left.computer, size: computer);
    await app.tapText(app.words.openLastFiles(2));
    await app.until(() => app.workspace.tabs.length == 2);
    expect([for (final tab in app.workspace.tabs) tab.file.file.name], ['one.pdf', 'two.pdf']);
    expect(app.controller.file.file.name, 'two.pdf');
  });

  final checked = <String>{};

  /// Goes on with the work of this [kind], looks at it with [check], puts it into the file, saves that and hands it to
  /// [checkFile]. Then nothing of it is left to go on with.
  void goesOn(
    String kind,
    DocumentTool? tool, {
    bool hasPassword = false,
    Future<void> Function(UpdateTester device)? check,
    required Future<void> Function(UpdateTester device, PdfFile saved) checkFile,
  }) {
    checked.add(kind);
    testWidgets('goes on with $kind', (tester) async {
      final notes = works()[kind] as Map<String, Object?>?;
      if (notes == null) return markTestSkipped('That version had no such tool');
      final name = notes['name']! as String;
      final device = UpdateTester(tester);
      final app = await device.startWith(left.phone);
      readingMemory.changeSettings((old) => old.copyWith(language: AppLanguage.english)).ignore();
      await app.settle();
      await device.goOn(name);
      if (hasPassword) {
        expect(device.isAsked, isTrue);
        await tester.enterText(find.byType(TextField), password);
        await app.tapText('Open');
      }
      await app.until(() => app.names.isNotEmpty && app.controller.tool == tool);
      expect((app.controller.file.file.name, app.controller.tool), (name, tool));
      expect(app.controller.file.isNew, kind == 'scan');
      if (notes['work'] case final work?) {
        await app.until(() => '${describeWork(app.controller.work!)}' == '$work');
        expect(describeWork(app.controller.work!), work);
      }
      await check?.call(device);

      if (tool == scanReviewTool) {
        await app.tapText('Save as PDF');
      } else {
        if (tool != null) await app.tapText('Done');
        await app.until(() => app.controller.tool == null);
        await app.saveCopy();
        final question = find.text(app.words.lockAnswersTitle);
        await app.until(() => app.files.saved != null || question.evaluate().isNotEmpty);
        if (question.evaluate().isNotEmpty) await app.chooseLock();
      }
      await app.until(() => app.files.saved != null);
      await checkFile(device, app.files.saved!);
      expect(tester.takeException(), isNull);

      await device.wait();
      final others = await device.unfinishedNow();
      expect(others, hasLength(works().length - 1));
      expect(others, isNot(contains(name)));
    });
  }

  goesOn(
    'scan',
    scanReviewTool,
    checkFile: (device, saved) async => expect(await _turns(device, saved), [0, 1]),
  );

  goesOn(
    'comments',
    commentTool,
    checkFile: (device, saved) async {
      final comments = await device.app.comments(saved);
      final texts = [for (final comment in comments) comment.text];
      expect(texts, containsAll(['Words of my own', 'Half a thought']));
      expect(texts, isNot(contains('Look\nhere')));
      expect(texts, isNot(contains('Plain')));
      bool has(CommentKind kind, int page) =>
          comments.any((comment) => comment.kind == kind && comment.page == page);
      expect((has(CommentKind.highlight, 1), has(CommentKind.drawing, 0)), (true, true));
    },
  );

  final places = <Rect>[];
  goesOn(
    'answers',
    signTool,
    check: (device) async {
      final app = device.app;
      final session = app.controller.work! as SignSession;
      places
        ..clear()
        ..addAll([for (final item in session.items) item.rect]);
      // The signature that the app keeps can be used.
      await app.tapButton('Add a signature');
      expect(find.text('Your signature'), findsOneWidget);
      await app.tap(find.widgetWithText(FilledButton, 'Use it again'));
      await app.until(() => session.signature is DrawnSignature);
      expect(session.signature!.size, const Size(200, 50));
      session.chooseTool(null);
      await app.settle();
    },
    checkFile: (device, saved) async {
      final before = AppTester.read('test/fixtures/form.pdf');
      final fields = (await device.tester.runAsync(() => pdfEditor.readFields(saved)))!;
      expect(fields.any((field) => field.value == 'Aishath'), isTrue);
      expect(fields.any((field) => field.kind == PdfFieldKind.checkBox && field.isChecked), isTrue);
      await device.tester.runAsync(() async {
        final (without, withThem) = (await draw(before), await draw(saved));
        for (final place in places) {
          expect(withThem.differsIn(place, without), isTrue, reason: '$place');
        }
        await expectSameOutside(before, saved, 0, [...places, for (final field in fields) field.rect]);
      });
    },
  );

  goesOn(
    'arranged',
    arrangeTool,
    checkFile: (device, saved) async {
      expect(await _turns(device, saved), [0, 1, 0, 0, 0, 0]);
      // The first page is turned, so PDFium reads its lines in another order.
      expect(await device.tester.runAsync(() => texts(saved)), [
        for (final title in ['Alpha page 2', 'Alpha page 1', 'Alpha page 3', 'Beta page 1', 'Beta page 2'])
          contains(title),
        isEmpty,
      ]);
    },
  );

  goesOn(
    'cropped',
    cropTool,
    checkFile: (device, saved) async {
      final reading = device.app.controller.file.reading;
      expect([for (final mark in reading.bookmarks) (mark.page, mark.name)], [(2, 'Start')]);
      await device.tester.runAsync(() async {
        final guide = AppTester.read('test/reader/guide.pdf');
        final (before, after) = (await titles(guide), await sizes(saved));
        expect(await titles(saved), [before[2], before[0], before[1]]);
        final whole = (await sizes(guide)).first;
        expect(after.first, whole);
        for (final size in after.skip(1)) {
          expect(size.width, closeTo(whole.width * 0.8, 1.5));
          expect(size.height, closeTo(whole.height * 0.6, 1.5));
        }
      });
    },
  );

  goesOn(
    'secret',
    commentTool,
    hasPassword: true,
    checkFile: (device, saved) async {
      expect(saved.password, password);
      expect(await _needsPassword(device, saved), isTrue);
      expect(await _turns(device, saved), [1, 0, 0]);
      final comments = await device.app.comments(saved);
      expect([for (final comment in comments) (comment.kind, comment.page)], [(CommentKind.highlight, 1)]);
    },
  );

  goesOn(
    'opened',
    null,
    hasPassword: true,
    checkFile: (device, saved) async {
      expect(await _needsPassword(device, saved), isFalse);
      await device.tester.runAsync(() async {
        final form = await titles(AppTester.read('test/fixtures/form.pdf'));
        expect(await titles(saved), form.skip(1));
      });
    },
  );

  goesOn(
    'edited',
    editTool,
    checkFile: (device, saved) async {
      final text = (await device.tester.runAsync(() => texts(saved)))!.first;
      expect(text, contains('Boat times today'));
      expect(text, isNot(contains('Ferry times')));
    },
  );

  test('there is a test here for each work that was left', () {
    expect(works().keys.where((kind) => !checked.contains(kind)), isEmpty);
  });
}

Future<List<int>> _turns(UpdateTester device, PdfFile file) async => (await device.tester.runAsync(
  () => withDocument(file, (document) async => [for (final page in document.pages) page.rotation.index]),
))!;

Future<bool> _needsPassword(UpdateTester device, PdfFile file) async => (await device.tester.runAsync(
  () => pdfEditor
      .inspect(PdfFile(name: file.name, bytes: file.bytes))
      .then((_) => false, onError: (Object _) => true),
))!;

extension on Drawing {
  /// Whether anything in [area] looks different from [other].
  bool differsIn(Rect area, Drawing other) {
    for (var y = area.top.ceil(); y < area.bottom; y++) {
      for (var x = area.left.ceil(); x < area.right; x++) {
        if (!isLike(x, y, other, x, y)) return true;
      }
    }
    return false;
  }
}
