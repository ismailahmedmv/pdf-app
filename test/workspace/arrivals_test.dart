import 'dart:convert';
import 'dart:typed_data';

import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/files/incoming_files.dart';
import 'package:pdf_app/main.dart';
import 'package:pdf_app/reader/reader_view.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/words/words.dart';

import '../app_tester.dart';
import '../files/fake_incoming.dart';

/// Starts the app with files that come from outside.
Future<(AppTester, FakeIncoming)> _start(
  WidgetTester tester, {
  Size size = phone,
  double text = 1,
  bool isDark = false,
  bool inDhivehi = false,
}) async {
  final app = await AppTester.start(tester, size: size, text: text, isDark: isDark, inDhivehi: inDhivehi);
  final incoming = FakeIncoming();
  await tester.pumpWidget(const SizedBox());
  await tester.pumpWidget(
    RepaintBoundary(
      key: const ValueKey('screen'),
      child: PdfApp(workspace: app.workspace, incomingFiles: incoming),
    ),
  );
  await app.settle(4);
  return (app, incoming);
}

/// The start of a photo that says it has 40,000 by 40,000 pixels.
final _hugePhoto = Uint8List.fromList([
  ...[0, 0, 0, 12, ...ascii.encode('ftypheic')],
  ...[0, 0, 0, 20, ...ascii.encode('ispe'), 0, 0, 0, 0, 0, 0, 0x9c, 0x40, 0, 0, 0x9c, 0x40],
]);

PdfFile _pdf(String name) => AppTester.read('test/fixtures/$name.pdf');

void main() {
  setUpAll(AppTester.prepare);

  List<String> names(AppTester app) => [for (final tab in app.workspace.tabs) tab.file.file.name];

  testWidgets('says which files are not PDFs, and keeps the open one', (tester) async {
    final (app, incoming) = await _start(tester);
    incoming.add(_pdf('beta'));
    await app.settle();
    incoming.addTogether([], refused: const [RefusedFile('letter.docx', Refusal.notPdf)]);
    await app.settle();
    expect(find.text('This file cannot be opened'), findsOneWidget);
    expect(find.textContaining('letter.docx is not a PDF or a picture'), findsOneWidget);
    await app.picture('refused phone');
    await app.tapText('OK');
    expect(names(app), ['beta.pdf']);
    expect([for (final file in app.workspace.recentFiles.files) file.name], isNot(contains('letter.docx')));
    expect(tester.takeException(), isNull);
  });

  for (final (what, size, text, isDark) in [
    ('small phone', smallPhone, 2.0, false),
    ('tablet', tablet, 1.0, true),
  ]) {
    testWidgets('names a few of many files that are not PDFs on a $what', (tester) async {
      final (app, incoming) = await _start(tester, size: size, text: text, isDark: isDark);
      const shown = 5;
      incoming.addTogether(
        [],
        refused: [
          for (final reason in Refusal.values)
            RefusedFile('A long name of a file ${reason.name}.bin', reason),
          const RefusedFile('', Refusal.unreadable),
        ],
      );
      await app.settle();
      expect(find.text('Some files cannot be opened'), findsOneWidget);
      expect(find.text('${Refusal.values.length + 1 - shown} more files cannot be opened.'), findsOneWidget);
      await app.picture('refused $what');
      expect(tester.takeException(), isNull);
      await app.tapText('OK');
      expect(find.byType(AlertDialog), findsNothing);
    });
  }

  testWidgets('several files on a phone: opens the first, combines them, or neither', (tester) async {
    final (app, incoming) = await _start(tester, size: smallPhone, text: 2);
    Future<void> send() async {
      incoming.addTogether([_pdf('beta'), _pdf('form')]);
      await app.settle();
      expect(find.text('2 PDFs came together'), findsOneWidget);
    }

    await send();
    await app.picture('several small phone');
    await tester.tapAt(const Offset(4, 4));
    await app.settle();
    expect(names(app), isEmpty);
    tester.view.physicalSize = phone;
    tester.platformDispatcher.textScaleFactorTestValue = 1;
    await send();
    await app.tapText('Open the first');
    expect(names(app), ['beta.pdf']);
    await send();
    await app.tapText('Combine them');
    expect(find.text('Combine files'), findsOneWidget);
    expect([find.text('beta.pdf').evaluate().length, find.text('form.pdf').evaluate().length], [1, 1]);
    expect(tester.takeException(), isNull);
  });

  testWidgets('several files on a computer open beside each other', variant: onComputer, (tester) async {
    final (app, incoming) = await _start(tester, size: computer);
    incoming.addTogether(
      [_pdf('beta'), _pdf('form')],
      refused: const [RefusedFile('song.mp3', Refusal.notPdf)],
    );
    await app.settle(20);
    expect(names(app), ['beta.pdf', 'form.pdf']);
    expect(find.textContaining('song.mp3 is not a PDF or a picture'), findsOneWidget);
    // The message has the keyboard, and then the file.
    expect(ModalRoute.of(primaryFocus!.context!)!.isFirst, isFalse);
    await app.tapText('OK');
    expect(primaryFocus!.context!.findAncestorWidgetOfExactType<ReaderView>(), isNotNull);
    // Something with work in it asks first, once for all of them.
    app.files.chosen = [_pdf('beta'), _pdf('form')];
    app.workspace.show(null);
    await app.settle();
    await app.tapText('Join files');
    incoming.addTogether([_pdf('locked'), _pdf('beta')]);
    await app.settle();
    expect(find.text('Open 2 files?'), findsOneWidget);
    await app.tapText('Not now');
    expect(names(app), ['beta.pdf', 'form.pdf']);
  });

  testWidgets('pictures become a new PDF, when the person wants that', variant: onComputer, (tester) async {
    final (app, incoming) = await _start(tester, size: computer);
    final picture = AppTester.read('test/arrange/sideways.jpg');
    for (final answer in ['Cancel', 'Same shape as the photo']) {
      expect(names(app), isEmpty);
      incoming.addTogether([], pictures: [picture]);
      await app.settle();
      expect(find.text('Make a PDF from this picture?'), findsOneWidget);
      await app.tapText(answer);
      await app.settle(20);
    }
    expect(names(app), ['sideways.pdf']);
    expect(app.workspace.active!.file.isNew, isTrue);
    incoming.addTogether([], pictures: [picture, picture]);
    await app.settle();
    expect(find.text('Make a PDF from these 2 pictures?'), findsOneWidget);
    await app.picture('pictures computer');
    expect(tester.takeException(), isNull);
  });

  testWidgets('photos that are shared with a phone become a PDF with the pages that the person wants', (
    tester,
  ) async {
    final (app, incoming) = await _start(tester);
    final photo = AppTester.read('test/arrange/sideways.jpg');
    for (final answer in ['Cancel', 'Same shape as the photo']) {
      expect(names(app), isEmpty);
      incoming.addTogether([], pictures: [photo]);
      await app.until(() => find.text('How should the pages look?').evaluate().isNotEmpty);
      await app.picture('photo pages');
      await app.tapText(answer);
    }
    await app.until(() => app.workspace.tabs.isNotEmpty);
    expect(names(app), ['sideways.pdf']);
    expect((app.workspace.active!.file.isNew, app.controller.tool), (true, null));
    Size sizeOf(int index) {
      final page = app.controller.file.document.pages[index];
      return Size(page.width, page.height);
    }

    expect(sizeOf(0).shortestSide, lessThan(590));

    // Several come in the order in which they were sent, ready to be arranged.
    incoming.addTogether(
      [],
      pictures: [
        photo,
        photo,
        photo.copyWith(name: 'Picture'),
      ],
    );
    await app.tapText('Full A4 page');
    await app.until(() => names(app).last.startsWith('Pictures '));
    // The other file is still there when this one is closed.
    expect(names(app), hasLength(2));
    expect(app.controller.tool, arrangeTool);
    expect(app.controller.file.document.pages, hasLength(3));
    expect(sizeOf(2).longestSide, closeTo(841.89, 0.1));
    expect(sizeOf(2).shortestSide, closeTo(595.28, 0.1));

    // What is no picture after all, or too large, is named, and the others stay.
    final other = PdfFile(name: 'broken.jpg', bytes: Uint8List.fromList([255, 216, 255, 0]));
    final large = PdfFile(name: 'large.heic', bytes: _hugePhoto);
    incoming.addTogether([], pictures: [photo, other, large]);
    await app.tapText('Full A4 page');
    await app.until(() => find.byType(AlertDialog).evaluate().isNotEmpty);
    expect(find.textContaining('broken.jpg'), findsOneWidget);
    expect(find.textContaining('large.heic is too large for the memory'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  for (final (what, size) in [('phone', phone), ('tablet', tablet)]) {
    testWidgets('home shows on a $what that a file is on its way', (tester) async {
      final (app, incoming) = await _start(tester, size: size);
      final sign = find.byType(LinearProgressIndicator);
      // Most files are there before anybody could see a sign.
      incoming.isComing.value = true;
      await tester.pump(const Duration(milliseconds: 250));
      expect(sign, findsNothing);
      incoming.isComing.value = false;
      await tester.pump(const Duration(seconds: 1));
      expect(sign, findsNothing);

      final below = find.text('Open a PDF').first, place = tester.getRect(below);
      incoming.isComing.value = true;
      await tester.pump(const Duration(milliseconds: 350));
      expect(sign, findsOneWidget);
      expect(tester.getRect(below), place, reason: 'nothing moves');
      await app.picture('coming $what');
      // The app can be used meanwhile, because it can take minutes.
      await app.tapText('Tools');
      expect(find.text('Make smaller'), findsWidgets);
      expect(sign, findsOneWidget);
      incoming.isComing.value = false;
      await tester.pump();
      expect(sign, findsNothing);
      // It never just blinks.
      incoming.isComing.value = true;
      await tester.pump(const Duration(milliseconds: 310));
      incoming.isComing.value = false;
      await tester.pump(const Duration(milliseconds: 450));
      expect(sign, findsOneWidget);
      await tester.pump(const Duration(milliseconds: 100));
      expect(sign, findsNothing);
      expect(find.byType(SnackBar), findsNothing);
      // No timer is left when the app is closed in the middle.
      incoming.isComing.value = true;
      await tester.pump();
      await tester.pumpWidget(const SizedBox());
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets('with a file open, a message says that another one is on its way', (tester) async {
    final (app, incoming) = await _start(tester);
    await app.open('form.pdf');
    incoming.isComing.value = true;
    await tester.pump(const Duration(milliseconds: 250));
    expect(find.text('Another file is on its way.'), findsNothing);
    await app.settle();
    expect(find.text('Another file is on its way.').hitTestable(), findsOneWidget);
    await app.picture('another coming');
    incoming.isComing.value = false;
    await app.settle();
    expect(tester.takeException(), isNull);
  });

  testWidgets('what comes while the app asks about a photo waits for the answer', (tester) async {
    final (app, incoming) = await _start(tester);
    final photo = AppTester.read('test/arrange/sideways.jpg');
    incoming
      ..addTogether([], pictures: [photo.copyWith(name: 'first.jpg')])
      ..addTogether([], pictures: [photo.copyWith(name: 'second.jpg')]);
    await app.until(() => find.byType(AlertDialog).evaluate().isNotEmpty);
    incoming.add(_pdf('beta'));
    await app.settle(20);
    for (final count in [1, 2]) {
      expect(find.text('How should the pages look?'), findsOneWidget);
      await app.tapText('Same shape as the photo');
      await app.until(() => names(app).length >= count);
      await app.settle(20);
    }
    expect(names(app), containsAll(['first.pdf', 'second.pdf']));
    await app.until(() => find.byType(AlertDialog).evaluate().isNotEmpty || names(app).contains('beta.pdf'));
    expect(tester.takeException(), isNull);
  });

  testWidgets('a photo that was chosen for something else becomes a PDF only when the person wants that', (
    tester,
  ) async {
    final (app, incoming) = await _start(tester);
    for (final answer in ['Cancel', 'Same shape as the photo']) {
      expect(names(app), isEmpty);
      incoming.addTogether([], pictures: [AppTester.read('test/arrange/sideways.jpg')], wereChosen: true);
      await app.until(() => find.byType(AlertDialog).evaluate().isNotEmpty);
      expect(find.text('Make a PDF from this picture?'), findsOneWidget);
      await app.tapText(answer);
      await app.settle(20);
    }
    expect(names(app), ['sideways.pdf']);
  });

  testWidgets('photos that come together with a PDF still have a question', (tester) async {
    final (app, incoming) = await _start(tester);
    incoming.addTogether([_pdf('beta')], pictures: [AppTester.read('test/arrange/sideways.jpg')]);
    await app.until(() => find.byType(AlertDialog).evaluate().isNotEmpty);
    expect(find.text('Make a PDF from this picture?'), findsOneWidget);
    await app.tapText('Cancel');
    expect(names(app), ['beta.pdf']);
  });

  for (final (what, size, text, isDark) in [
    ('computer', computer, 1.0, false),
    ('dark computer', computer, 1.0, true),
    ('narrow window', smallPhone, 2.0, false),
  ]) {
    testWidgets('shows on a $what that files can be dropped, also over a question', variant: onComputer, (
      tester,
    ) async {
      final (app, incoming) = await _start(tester, size: size, text: text, isDark: isDark);
      incoming.add(_pdf('beta'));
      await app.settle();
      final invitation = find.text('Drop your PDFs here to open them');
      expect(invitation, findsNothing);
      incoming.isDragging.value = true;
      await app.settle(4);
      expect(invitation, findsOneWidget);
      await app.picture('drop $what');
      expect(tester.takeException(), isNull);
      incoming.isDragging.value = false;
      await app.settle(4);
      expect(invitation, findsNothing);
      incoming.addTogether([], refused: const [RefusedFile('a.zip', Refusal.notPdf)]);
      incoming.isDragging.value = true;
      await app.settle(4);
      expect(invitation.hitTestable(), findsNothing);
      expect(invitation, findsOneWidget);
      incoming.isDragging.value = false;
      await app.settle(4);
      await app.tapText('OK');
    });
  }

  for (final (size, text) in [(smallPhone, 2.0), (computer, 1.0)]) {
    testWidgets('fits in Dhivehi on ${size.width.round()} points', variant: onComputer, (tester) async {
      final (app, incoming) = await _start(tester, size: size, text: text, inDhivehi: true);
      final words = lookupWords(const Locale('dv'));
      incoming.addTogether(
        [],
        refused: [for (final reason in Refusal.values) RefusedFile('2026 ${reason.name}.bin', reason)],
      );
      await app.settle();
      expect(find.text(words.refusedTitle(6)), findsOneWidget);
      await app.picture('refused Dhivehi ${size.width.round()}');
      await app.tapText(words.ok);
      final picture = AppTester.read('test/arrange/sideways.jpg');
      incoming.addTogether([], pictures: [picture, picture]);
      await app.settle();
      await app.picture('pictures Dhivehi ${size.width.round()}');
      expect(app.cutOff, isEmpty);
      await app.tapText(words.photoOnA4);
      await app.until(() => app.workspace.tabs.isNotEmpty);
      incoming.isDragging.value = true;
      await app.settle(4);
      expect(find.text(words.dropHere), findsOneWidget);
      await app.picture('drop Dhivehi ${size.width.round()}');
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets('asks in Dhivehi what to do with several files', (tester) async {
    final (app, incoming) = await _start(tester, size: smallPhone, text: 2, inDhivehi: true);
    incoming.addTogether([_pdf('beta'), _pdf('form')]);
    await app.settle();
    expect(find.text(lookupWords(const Locale('dv')).cameTogetherTitle(2)), findsOneWidget);
    await app.picture('several Dhivehi');
    expect(tester.takeException(), isNull);
  });
}
