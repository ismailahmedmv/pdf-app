import 'dart:async';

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
  _Document(int count) {
    pages = [for (var page = 1; page <= count; page++) _Page(page, this)];
  }
  @override
  late final List<PdfPage> pages;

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
    await (_file.reading[pageNumber] = Completer()).future;
    _file.reading.remove(pageNumber);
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
