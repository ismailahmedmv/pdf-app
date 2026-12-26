import 'dart:io';
import 'dart:typed_data';

import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/files/app_storage_native.dart';
import 'package:pdf_app/files/content_key.dart';
import 'package:pdf_app/files/incoming_files.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/files/recent_files.dart';
import 'package:pdf_app/home/home_page.dart';

void main() {
  late Directory dir;
  late ReadingMemory memory;
  late RecentFiles recent;
  setUp(() {
    dir = Directory.systemTemp.createTempSync('home');
    memory = ReadingMemory(storage: FolderStorage(() async => dir));
    recent = RecentFiles(directory: dir, memory: memory);
  });
  tearDown(() => dir.deleteSync(recursive: true));

  /// Lets the files on the device answer, one step at a time, and the screen follow.
  Future<void> settle(WidgetTester tester) async {
    for (var i = 0; i < 40; i++) {
      await tester.runAsync(() => Future<void>.delayed(const Duration(milliseconds: 2)));
      await tester.pump(const Duration(milliseconds: 25));
    }
  }

  Uint8List contents(String name) => Uint8List.fromList(name.codeUnits);

  Future<void> start(
    WidgetTester tester, {
    List<String> names = const [],
    Size size = const Size(400, 3000),
    double textScale = 1,
  }) async {
    tester.view.physicalSize = size;
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    tester.platformDispatcher.textScaleFactorTestValue = textScale;
    addTearDown(tester.platformDispatcher.clearTextScaleFactorTestValue);
    await tester.runAsync(() async {
      for (final name in names) {
        await recent.add(PdfFile(name: name, bytes: contents(name)));
      }
    });
    await tester.pumpWidget(
      MaterialApp(
        home: HomePage(recentFiles: recent, incomingFiles: IncomingFiles()),
      ),
    );
    await settle(tester);
  }

  Future<void> tap(WidgetTester tester, Finder finder) async {
    await tester.tap(finder);
    await settle(tester);
  }

  List<String> shown(WidgetTester tester) => [
    for (final tile in tester.widgetList<ListTile>(find.byType(ListTile)))
      if (tile.title case Text(:final data?) when data.endsWith('.pdf')) data,
  ];

  testWidgets('fits a small phone with very large text', (tester) async {
    await start(tester, size: const Size(320, 640), textScale: 2);
    expect(tester.takeException(), isNull);
    expect(find.text('Open a PDF'), findsOneWidget);
    expect(find.text('Recent'), findsNothing);
  });

  testWidgets('recent files fit a small phone with very large text', (tester) async {
    final semantics = tester.ensureSemantics();
    final names = [for (var i = 0; i < 6; i++) 'A rather long name for one agreement number $i.pdf'];
    await start(tester, names: names, size: const Size(320, 6000), textScale: 2);
    await tap(tester, find.byTooltip('Star ${names[2]}'));
    expect(tester.takeException(), isNull);
    expect(find.byType(FilterChip), findsOneWidget);
    await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
    await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
    semantics.dispose();
  });

  testWidgets('finds files by name when there are more than a handful', (tester) async {
    await start(tester, names: ['1.pdf', '2.pdf', '3.pdf', '4.pdf', 'Lease.pdf']);
    expect(find.byType(TextField), findsNothing);
    await tester.runAsync(
      () => recent.add(PdfFile(name: 'Lease signed.pdf', bytes: contents('Lease signed.pdf'))),
    );
    await settle(tester);
    await tester.enterText(find.byType(TextField), 'lease');
    await settle(tester);
    expect(shown(tester), ['Lease signed.pdf', 'Lease.pdf']);
    // The field stays while it is in use.
    await tap(tester, find.byTooltip('Remove Lease signed.pdf from recent'));
    expect(shown(tester), ['Lease.pdf']);
    await tester.enterText(find.byType(TextField), 'walrus');
    await settle(tester);
    expect(find.text('No recent file has this in its name.'), findsOneWidget);
    await tap(tester, find.byTooltip('Clear the search'));
    expect(shown(tester), hasLength(5));
    expect(find.byType(TextField), findsNothing);
  });

  testWidgets('stars files, also two quickly after each other, and shows only those', (tester) async {
    await start(tester, names: ['a.pdf', 'b.pdf', 'c.pdf']);
    expect(find.byType(FilterChip), findsNothing);
    await tester.tap(find.byTooltip('Star a.pdf'));
    await tester.tap(find.byTooltip('Star c.pdf'));
    await settle(tester);
    expect(shown(tester), ['c.pdf', 'b.pdf', 'a.pdf']);
    await tap(tester, find.text('Only starred'));
    expect(shown(tester), ['c.pdf', 'a.pdf']);
    await tap(tester, find.byTooltip('Take the star off a.pdf'));
    expect(shown(tester), ['c.pdf']);
    await tap(tester, find.byTooltip('Take the star off c.pdf'));
    expect(shown(tester), ['c.pdf', 'b.pdf', 'a.pdf']);
  });

  testWidgets('says what goes with a starred or bookmarked file before removing it', (tester) async {
    await tester.runAsync(() async {
      final key = await contentKey(contents('b.pdf'));
      await memory.changeNotes(
        key,
        (old) => old.withBookmark(const Bookmark(1)).withBookmark(const Bookmark(2)),
      );
    });
    await start(tester, names: ['a.pdf', 'b.pdf', 'c.pdf']);
    await tap(tester, find.byTooltip('Remove c.pdf from recent'));
    expect(shown(tester), ['b.pdf', 'a.pdf']);
    await tap(tester, find.byTooltip('Remove b.pdf from recent'));
    expect(
      find.text(
        'This removes the copy in this app, the page where you stopped and your 2 bookmarks. '
        'Your own file stays.',
      ),
      findsOneWidget,
    );
    await tap(tester, find.text('Cancel'));
    await tap(tester, find.byTooltip('Star a.pdf'));
    await tap(tester, find.byTooltip('Remove a.pdf from recent'));
    expect(find.textContaining('its star'), findsOneWidget);
    await tap(tester, find.text('Remove'));
    expect(shown(tester), ['b.pdf']);
  });

  testWidgets('clears everything or keeps the starred files', (tester) async {
    await start(tester, names: ['a.pdf', 'b.pdf', 'c.pdf']);
    await tap(tester, find.byTooltip('Star b.pdf'));
    await tap(tester, find.text('Clear'));
    expect(find.text('One file has a star. You can keep it, with its bookmarks.'), findsOneWidget);
    await tap(tester, find.text('Cancel'));
    expect(shown(tester), hasLength(3));
    await tap(tester, find.text('Clear'));
    await tap(tester, find.text('Keep starred'));
    expect(shown(tester), ['b.pdf']);
    await tap(tester, find.text('Clear'));
    await tap(tester, find.text('Clear everything'));
    expect(shown(tester), isEmpty);
    expect(find.text('Recent'), findsNothing);
  });
}
