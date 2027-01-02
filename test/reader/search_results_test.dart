import 'dart:async';

import 'dart:ui' as ui;

import 'package:flutter/rendering.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/reader/search_results.dart';
import 'package:pdf_app/words/words.dart';
import 'package:pdfrx/pdfrx.dart';

/// A search that has found one match on each page.
class _Searcher extends Fake implements PdfTextSearchSession {
  _Searcher(int pages) : matches = [for (var page = 1; page <= pages; page++) _Match(page)];
  @override
  final List<PdfTextSearchResult> matches;
  @override
  int? get currentIndex => null;
  @override
  bool get isSearching => false;
  @override
  VoidCallback addListener(VoidCallback listener) => () {};
  @override
  void removeListener(VoidCallback listener) {}
}

/// A search that goes on. It starts somewhere in the file, and comes to the pages before that at the end.
class _GoingOn extends Fake implements PdfTextSearchSession {
  _GoingOn(int from, int to) : matches = [for (var page = from; page <= to; page++) _Match(page)];
  @override
  List<PdfTextSearchResult> matches;
  @override
  int? currentIndex = 0;
  @override
  bool get isSearching => true;
  final _listeners = <VoidCallback>{};
  @override
  VoidCallback addListener(VoidCallback listener) {
    _listeners.add(listener);
    return () => _listeners.remove(listener);
  }

  @override
  void removeListener(VoidCallback listener) => _listeners.remove(listener);

  void _tell() => [..._listeners].forEach(_call);
  static void _call(VoidCallback listener) => listener();

  /// Finds one on each of so many pages before the first. A real search tells about it a moment later.
  void findBefore(int count, {bool tells = true}) {
    final first = matches.first.pageNumber;
    matches = [for (var page = first - count; page < first; page++) _Match(page), ...matches];
    currentIndex = currentIndex! + count;
    if (tells) _tell();
  }

  void goTo(int index) {
    currentIndex = index;
    _tell();
  }
}

class _Match extends Fake implements PdfTextSearchResult {
  _Match(this.pageNumber);
  @override
  final int pageNumber;
  @override
  int get start => 0;
  @override
  int get end => 4;
}

class _Document extends Fake implements PdfDocument {
  _Document(int count, {this.isSlow = true}) {
    pages = [for (var page = 1; page <= count; page++) _Page(page, this)];
  }
  @override
  late final List<PdfPage> pages;

  /// Whether a page waits for its turn in [reading].
  final bool isSlow;

  /// The pages that are being read, and all that were.
  final reading = <int, Completer<void>>{};
  final read = <int>[];
}

class _Page extends Fake implements PdfPage {
  _Page(this.pageNumber, this._file);
  @override
  final int pageNumber;
  final _Document _file;

  @override
  Future<PdfPageRawText?> loadText() async {
    final text = 'Word $pageNumber';
    _file.read.add(pageNumber);
    if (_file.isSlow) {
      await (_file.reading[pageNumber] = Completer()).future;
      _file.reading.remove(pageNumber);
    }
    return PdfPageRawText(text, [for (var i = 0; i < text.length; i++) PdfRect(i * 5, 10, i * 5 + 5, 0)]);
  }
}

void main() {
  testWidgets('only a few pages are read at once, and those in sight come first', (tester) async {
    final document = _Document(2000);
    await tester.pumpWidget(
      MaterialApp(
        localizationsDelegates: Words.localizationsDelegates,
        supportedLocales: Words.supportedLocales,
        home: Scaffold(
          body: SizedBox(
            width: 90,
            child: SearchResults(searcher: _Searcher(2000), document: document, onOpen: (_) {}),
          ),
        ),
      ),
    );
    expect(document.reading.keys, [1, 2, 3]);
    final list = tester.state<ScrollableState>(find.byType(Scrollable).first).position;
    for (var place = 1000.0; place < 50000; place += 1000) {
      list.jumpTo(place);
      await tester.pump();
    }
    expect(document.read, [1, 2, 3], reason: 'the others wait for these');
    final inSight = [
      for (final text in tester.widgetList<Text>(find.textContaining('Page ')))
        int.parse(text.data!.split(' ').last),
    ];
    for (var i = 0; i < 200 && document.reading.isNotEmpty; i++) {
      expect(document.reading.length, lessThanOrEqualTo(PageTexts.mostAtOnce));
      document.reading.values.first.complete();
      await tester.pump();
      await tester.pump();
    }
    expect(document.read.skip(3), everyElement(greaterThan(100)), reason: 'no page that only went by');
    expect(document.read, containsAll(inSight));
    expect(find.textContaining('Word ${inSight.last}', findRichText: true), findsOneWidget);

    final page = tester.widget<Text>(find.text('Page ${inSight.last}'));
    expect((page.maxLines, page.overflow), (1, TextOverflow.ellipsis));
  });

  Future<void> show(WidgetTester tester, PdfTextSearchSession searcher, {ValueChanged<int>? onOpen}) async {
    await tester.pumpWidget(
      MaterialApp(
        localizationsDelegates: Words.localizationsDelegates,
        supportedLocales: Words.supportedLocales,
        home: RepaintBoundary(
          key: const ValueKey('screen'),
          child: Scaffold(
            body: Padding(
              padding: const EdgeInsets.only(top: 40),
              child: SearchResults(
                searcher: searcher,
                document: _Document(300, isSlow: false),
                onOpen: onOpen ?? (_) {},
              ),
            ),
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
  }

  testWidgets('the rows stay where they are while the search finds others before them', (tester) async {
    final searcher = _GoingOn(200, 290);
    await show(tester, searcher);
    double top(int page) => tester.getTopLeft(find.text('Page $page')).dy;
    Finder words(int page) => find.textContaining('Word $page', findRichText: true);

    final finger = await tester.startGesture(tester.getCenter(find.byType(SearchResults)));
    await finger.moveBy(const Offset(0, -150));
    await tester.pumpAndSettle();
    for (var i = 0; i < 5; i++) {
      final before = top(205);
      searcher.findBefore(7);
      await tester.pump();
      expect(top(205), moreOrLessEquals(before));
      expect(words(205), findsOneWidget, reason: 'it is never empty, not even for one frame');
      await finger.moveBy(const Offset(0, -10));
      await tester.pump();
      expect(top(205), moreOrLessEquals(before - 10), reason: 'the finger still moves the list');
    }
    await finger.up();
    await tester.pumpAndSettle();

    // The same while the list rolls on by itself.
    await tester.fling(find.byType(SearchResults), const Offset(0, -200), 800);
    await tester.pump(const Duration(milliseconds: 16));
    final seen = int.parse(
      tester.widgetList<Text>(find.textContaining('Page ')).elementAt(7).data!.split(' ').last,
    );
    for (var i = 0; i < 3; i++) {
      final before = top(seen);
      searcher.findBefore(7);
      // The search tells about more ten times in a second at most.
      for (var last = before, frame = 0; frame < 6; last = top(seen), frame++) {
        await tester.pump(const Duration(milliseconds: 16));
        expect(top(seen), inInclusiveRange(last - 30, last + 0.01));
        expect(words(seen), findsOneWidget);
      }
      expect(top(seen), lessThan(before - 10), reason: 'it rolls on');
    }
    await tester.pumpAndSettle();

    // Another match that is out of sight comes into it.
    searcher.goTo(0);
    await tester.pumpAndSettle();
    expect(find.text('Page ${searcher.matches.first.pageNumber}'), findsOneWidget);
    searcher.goTo(searcher.matches.length - 1);
    await tester.pumpAndSettle();
    expect(find.text('Page 290'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('a row is of its own match while the search has not yet told about others', (tester) async {
    final searcher = _GoingOn(200, 290);
    final opened = <int>[];
    await show(tester, searcher, onOpen: (index) => opened.add(searcher.matches[index].pageNumber));
    searcher.findBefore(7, tells: false);
    await tester.drag(find.byType(SearchResults), const Offset(0, -900));
    await tester.pumpAndSettle();
    final row = find.textContaining('Page ').at(3);
    final page = int.parse(tester.widget<Text>(row).data!.split(' ').last);
    expect(page, greaterThan(210), reason: 'this row was not there before');
    expect(
      find.descendant(
        of: find.ancestor(of: row, matching: find.byType(InkWell)),
        matching: find.textContaining('Word $page', findRichText: true),
      ),
      findsOneWidget,
    );
    await tester.tap(row);
    expect(opened, [page]);
  });

  testWidgets('the first match stays in sight when a short list gets long', (tester) async {
    final searcher = _GoingOn(200, 201);
    await show(tester, searcher);
    searcher.findBefore(150);
    await tester.pumpAndSettle();
    expect(find.text('Page 200'), findsOneWidget);
    expect(find.text('Page 201'), findsOneWidget);
  });

  testWidgets('the colour of the current match ends where the list does', (tester) async {
    await show(tester, _GoingOn(1, 90));
    tester.state<ScrollableState>(find.byType(Scrollable).first).position.jumpTo(20);
    await tester.pump();
    final colors = Theme.of(tester.element(find.byType(SearchResults))).colorScheme;
    final screen = tester.renderObject<RenderRepaintBoundary>(find.byKey(const ValueKey('screen')));
    final pixels = (await tester.runAsync(() async {
      final image = await screen.toImage();
      final data = await image.toByteData(format: ui.ImageByteFormat.rawRgba);
      image.dispose();
      return data;
    }))!;
    Color at(int x, int y) {
      final i = (y * screen.size.width.toInt() + x) * 4;
      return Color.fromARGB(255, pixels.getUint8(i), pixels.getUint8(i + 1), pixels.getUint8(i + 2));
    }

    expect(at(4, 44), isSameColorAs(colors.secondaryContainer, threshold: 0.01));
    for (final y in [22, 30, 38]) {
      expect(at(4, y), isSameColorAs(colors.surface, threshold: 0.01), reason: '$y');
    }
  });

  test('a page that could not be read is tried again, and the others go on', () async {
    var tries = 0;
    final texts = PageTexts(
      (page) async => page == 1 && tries++ == 0 ? throw StateError('busy') : 'Page $page',
    );
    final first = texts.enter(1);
    final others = [for (var page = 2; page < 9; page++) texts.enter(page)];
    await expectLater(first, throwsStateError);
    expect(await others.wait, [for (var page = 2; page < 9; page++) 'Page $page']);
    texts.leave(1);
    expect(await texts.enter(1), 'Page 1');
  });

  test('two rows of one page read it once, and one of them may go', () async {
    final reads = <int>[];
    final gate = Completer<void>();
    final texts = PageTexts((page) async {
      reads.add(page);
      await gate.future;
      return 'Page $page';
    });
    for (var page = 1; page <= PageTexts.mostAtOnce; page++) {
      texts.enter(page).ignore();
    }
    final one = texts.enter(9), other = texts.enter(9);
    texts
      ..enter(10).ignore()
      ..leave(9)
      ..leave(10);
    gate.complete();
    expect(await [one, other].wait, ['Page 9', 'Page 9']);
    expect(reads, [1, 2, 3, 9]);
  });
}
