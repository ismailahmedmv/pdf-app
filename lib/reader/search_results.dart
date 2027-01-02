import 'dart:async';
import 'dart:math';

import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../read_aloud/reading_text.dart';
import '../sign/text_direction.dart';
import '../words/words.dart';

/// What a search has found, with the words around it and the page. The one in sight is marked.
class SearchResults extends StatefulWidget {
  const SearchResults({
    super.key,
    required this.searcher,
    required this.document,
    required this.onOpen,
    this.margin = 16,
  });
  final PdfTextSearchSession searcher;
  final PdfDocument document;

  /// Gets the place of a match among all of them.
  final ValueChanged<int> onOpen;

  /// Beside each row.
  final double margin;

  @override
  State<SearchResults> createState() => _SearchResultsState();
}

class _SearchResultsState extends State<SearchResults> {
  late final _texts = PageTexts(_load);

  final _scroll = ScrollController();

  /// The match that was current last. Its number grows while the search still finds others before it.
  PdfTextSearchResult? _shown;

  /// What the list has in it since it was last built.
  List<PdfTextSearchResult> _listed = const [];

  /// Of a row that stands for all others, because they are as high as each other.
  final _sample = GlobalKey();
  double? get _rowHeight => switch (_sample.currentContext?.findRenderObject()) {
    final RenderBox row when row.hasSize => row.size.height,
    _ => null,
  };

  PdfTextSearchSession get _searcher => widget.searcher;

  @override
  void initState() {
    super.initState();
    _searcher.addListener(_follow);
    _follow();
  }

  @override
  void dispose() {
    _searcher.removeListener(_follow);
    _scroll.dispose();
    super.dispose();
  }

  PdfTextSearchResult? get _current => switch (_searcher.currentIndex) {
    final index? when index < _searcher.matches.length => _searcher.matches[index],
    _ => null,
  };

  /// Keeps the match in sight when the person steps to another one.
  void _follow() {
    final current = _current;
    if (identical(current, _shown)) return;
    _shown = current;
    if (current == null) return;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      final index = _searcher.currentIndex, height = _rowHeight;
      if (!mounted || !_scroll.hasClients || index == null || height == null) return;
      final position = _scroll.position;
      final top = index * height;
      if (top >= position.pixels && top + height <= position.pixels + position.viewportDimension) return;
      _scroll.jumpTo(
        (top - (position.viewportDimension - height) / 2).clamp(0.0, max(0.0, position.maxScrollExtent)),
      );
    });
  }

  /// Leaves the rows in sight where they are when the search finds something on the pages before them. It starts at the
  /// page in view, so that happens many times. A finger on the list goes on moving it.
  ///
  /// To be called when the list is built, after anything that moves has moved and before the rows get their places.
  void _stayAt(List<PdfTextSearchResult> matches) {
    final old = _listed, height = _rowHeight;
    _listed = matches;
    if (identical(old, matches) || old.isEmpty || height == null || !_scroll.hasClients) return;
    final position = _scroll.position;
    final first = (position.pixels / height).floor().clamp(0, old.length - 1);
    final now = _indexOf(matches, old[first].pageNumber, old[first].start);
    if (now == null || now == first || !identical(matches[now], old[first])) return;
    final end = max(0.0, matches.length * height - position.viewportDimension);
    final place = min(position.pixels + (now - first) * height, end);
    position.correctBy(place - position.pixels);
  }

  /// The place of a match in [matches], which are in the order of the file.
  static int? _indexOf(List<PdfTextSearchResult> matches, int page, int start) {
    var from = 0, to = matches.length;
    while (from < to) {
      final middle = (from + to) ~/ 2, match = matches[middle];
      final isBefore = match.pageNumber < page || match.pageNumber == page && match.start < start;
      if (isBefore) {
        from = middle + 1;
      } else {
        to = middle;
      }
    }
    if (from == matches.length) return null;
    final found = matches[from];
    return found.pageNumber == page && found.start == start ? from : null;
  }

  Future<String> _load(int page) async {
    final text = await widget.document.pages[page - 1].loadStructuredText();
    return inReadingOrder(PdfPageRawText(text.fullText, text.charRects));
  }

  @override
  Widget build(BuildContext context) => ListenableBuilder(
    listenable: _searcher,
    builder: (context, _) {
      final matches = _searcher.matches;
      _stayAt(matches);
      if (matches.isEmpty) {
        // The bar says how the search goes, and a sheet lies over it.
        return Padding(
          padding: EdgeInsets.symmetric(horizontal: widget.margin, vertical: 16),
          child: Text(_searcher.isSearching ? context.words.searching : context.words.noMatches),
        );
      }
      return Scrollbar(
        controller: _scroll,
        // The colour of a row is drawn on what is behind the list, which would show it beyond the edge of the list too.
        child: Material(
          type: MaterialType.transparency,
          clipBehavior: Clip.hardEdge,
          child: ListView.builder(
            controller: _scroll,
            itemCount: matches.length,
            // So that a list of many thousands needs to measure only one.
            prototypeItem: KeyedSubtree(
              key: _sample,
              child: _buildRow(context, matches.first, const TextSpan(text: 'ޑު\nAg')),
            ),
            // A row keeps its words when its number changes.
            findChildIndexCallback: (key) {
              final (page, start) = (key as ValueKey<(int, int)>).value;
              return _indexOf(matches, page, start);
            },
            itemBuilder: (context, index) {
              final match = matches[index];
              return _WithText(
                key: ValueKey((match.pageNumber, match.start)),
                texts: _texts,
                page: match.pageNumber,
                builder: (context, text) => _buildRow(
                  context,
                  match,
                  text == null ? const TextSpan() : _wordsAround(context, text, match),
                ),
              );
            },
          ),
        ),
      );
    },
  );

  /// The search finds more before it says so. Then the numbers of the matches are others than when the list was built, so
  /// a row goes by its [match].
  Widget _buildRow(BuildContext context, PdfTextSearchResult match, TextSpan words) {
    final colors = Theme.of(context).colorScheme;
    final isShown = identical(match, _current);
    return MergeSemantics(
      child: Semantics(
        button: true,
        selected: isShown,
        child: InkWell(
          onTap: () {
            final index = _indexOf(_searcher.matches, match.pageNumber, match.start);
            if (index != null) widget.onOpen(index);
          },
          child: Ink(
            color: isShown ? colors.secondaryContainer : null,
            padding: EdgeInsets.symmetric(horizontal: widget.margin, vertical: 8),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Text.rich(
                  words,
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  textDirection: directionOf(words.toPlainText()),
                  style: Theme.of(context).textTheme.bodyMedium,
                ),
                Text(
                  context.words.pageNumber(match.pageNumber),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: Theme.of(context).textTheme.bodySmall?.copyWith(color: colors.onSurfaceVariant),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  TextSpan _wordsAround(BuildContext context, String text, PdfTextSearchResult match) {
    final (:before, :found, :after) = wordsAround(text, match.start, match.end);
    return TextSpan(
      children: [
        TextSpan(text: before),
        TextSpan(
          text: found,
          style: TextStyle(fontWeight: FontWeight.bold, color: Theme.of(context).colorScheme.primary),
        ),
        TextSpan(text: after),
      ],
    );
  }
}

/// A row that needs the text of its page. The builder gets null until that is there.
class _WithText extends StatefulWidget {
  const _WithText({super.key, required this.texts, required this.page, required this.builder});
  final PageTexts texts;
  final int page;
  final Widget Function(BuildContext context, String? text) builder;

  @override
  State<_WithText> createState() => _WithTextState();
}

class _WithTextState extends State<_WithText> {
  late final Future<String> _text;

  /// When another row has had it already. Otherwise this one would be empty for a moment.
  late final String? _known;

  @override
  void initState() {
    super.initState();
    _known = widget.texts.known(widget.page);
    _text = widget.texts.enter(widget.page);
  }

  @override
  void dispose() {
    widget.texts.leave(widget.page);
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => FutureBuilder(
    future: _text,
    initialData: _known,
    builder: (context, text) => widget.builder(context, text.data),
  );
}

/// The texts of the pages for the rows in sight. Only a few are read at once, and none for a row that has gone before its
/// turn. Otherwise somebody who pulls the list from one end to the other would wait for all the pages between.
@visibleForTesting
class PageTexts {
  PageTexts(this._load);
  final Future<String> Function(int page) _load;

  static const mostAtOnce = 3;

  /// A large file has too many to keep them all.
  static const _mostKept = 30;

  final _kept = <int, Completer<String>>{};

  /// Those of [_kept] that are there.
  final _read = <int, String>{};
  final _waiting = <int>{};

  /// How many rows each page has in sight.
  final _rows = <int, int>{};
  int _running = 0;

  /// The text of [page], if it was read and is still kept.
  String? known(int page) => _read[page];

  /// A row for [page] has come. It has to [leave] later.
  Future<String> enter(int page) {
    _rows[page] = (_rows[page] ?? 0) + 1;
    final known = _kept.remove(page), text = known ?? Completer<String>();
    _kept[page] = text;
    if (_kept.length > _mostKept) {
      final old = _kept.keys.where((page) => !_rows.containsKey(page)).firstOrNull;
      if (old != null) {
        _kept.remove(old);
        _read.remove(old);
      }
    }
    if (known == null) {
      _waiting.add(page);
      _goOn();
    }
    return text.future;
  }

  void leave(int page) {
    final left = _rows[page]! - 1;
    if (left > 0) {
      _rows[page] = left;
      return;
    }
    _rows.remove(page);
    if (_waiting.remove(page)) _kept.remove(page);
  }

  void _goOn() {
    while (_running < mostAtOnce && _waiting.isNotEmpty) {
      final page = _waiting.first;
      _waiting.remove(page);
      _running++;
      unawaited(_readPage(page, _kept[page]!));
    }
  }

  Future<void> _readPage(int page, Completer<String> text) async {
    try {
      final words = await _load(page);
      if (identical(_kept[page], text)) _read[page] = words;
      text.complete(words);
    } on Object catch (error, trace) {
      // The next row tries again. This one may be gone.
      if (identical(_kept[page], text)) _kept.remove(page);
      text
        ..future.ignore()
        ..completeError(error, trace);
    } finally {
      _running--;
      _goOn();
    }
  }
}

/// The part of [text] from [start] to [end] with a few whole words on each side, in one line.
({String before, String found, String after}) wordsAround(String text, int start, int end) {
  // Little before it, so that the match is in sight where there is not much room.
  const mostBefore = 24, mostAfter = 90;
  final from = min(start, text.length), to = min(max(end, from), text.length);
  String clean(String part) => part.replaceAll(_hyphen, '-').replaceAll(_gap, ' ');

  var first = max(0, from - mostBefore);
  if (first > 0) {
    // A word that is cut goes, unless it is all there is.
    final gap = text.indexOf(_gap, first);
    if (gap >= 0 && gap < from) first = gap + 1;
  }
  var last = min(text.length, to + mostAfter);
  if (last < text.length) {
    final gap = text.lastIndexOf(_gap, last);
    if (gap > to) last = gap;
  }
  return (
    before: '${first > 0 ? '…' : ''}${clean(text.substring(first, from)).trimLeft()}',
    found: clean(text.substring(from, to)),
    after: '${clean(text.substring(to, last)).trimRight()}${last < text.length ? '…' : ''}',
  );
}

final _gap = RegExp(r'[\s\x00-\x1f]+');

/// What PDFium has in place of the hyphen of a word that goes on in the next line.
final _hyphen = RegExp('[\u00ad\ufffe\u0002]');
