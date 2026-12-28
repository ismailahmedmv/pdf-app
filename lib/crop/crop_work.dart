import 'package:flutter/widgets.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/pdf_file.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../tools/page_choice.dart';
import '../workspace/tool_work.dart';

typedef _State = ({PageScope scope, Set<int> somePages, Rect last, Map<int, Rect> parts});

/// Which part of each page stays, with undo. Pages are counted from 1.
///
/// A part is measured in widths and heights of its page, so that it suits pages of any size: a [Rect] from 0, 0 to
/// 1, 1 is the whole page.
class CropWork extends ChangeNotifier implements ToolWork {
  CropWork({required this.file, required this.pages, required this.onProblem});
  final PdfFile file;
  final List<PdfPage> pages;

  /// Tells the person why the pages could not be cropped.
  final ValueChanged<PdfEditException> onProblem;

  static const wholePage = Rect.fromLTRB(0, 0, 1, 1);

  /// Less would be hard to grab, and other apps may refuse to show it.
  static const _smallest = 0.05;

  _State _now = (scope: PageScope.all, somePages: const {}, last: wholePage, parts: const {});
  final _before = <_State>[];
  final _after = <_State>[];
  Object? _step;

  PageScope get scope => _now.scope;
  Set<int> get somePages => _now.somePages;

  /// How many pages will show less.
  int get count => _now.parts.length;

  Rect partOf(int page) => _now.parts[page] ?? wholePage;

  /// Whether [page] can be cropped with the pages that are chosen.
  bool mayCrop(int page) => scope != PageScope.some || somePages.contains(page);

  Iterable<int> _chosen(PageScope scope, Set<int> somePages, int page) => switch (scope) {
    PageScope.all => [for (var i = 1; i <= pages.length; i++) i],
    PageScope.current => [page],
    PageScope.some => somePages,
  };

  /// Gives the part that [page] has, or that was last chosen, to the pages of [scope], and the whole page to others.
  void choose(PageScope scope, Set<int> somePages, {required int page}) {
    final last = _now.parts[page] ?? _now.last;
    _change((
      scope: scope,
      somePages: somePages,
      last: last,
      parts: {
        if (last != wholePage)
          for (final page in _chosen(scope, somePages, page)) page: last,
      },
    ), step: Object());
  }

  /// Moves the edges of [page], and those of the other pages that are chosen, except while it is one page at a time.
  ///
  /// Changes in a row with the same [step] are undone together.
  void setPart(int page, Rect part, {required Object step}) {
    if (!mayCrop(page) || part == partOf(page)) return;
    final parts = {..._now.parts};
    for (final page in _chosen(scope, somePages, page)) {
      part == wholePage ? parts.remove(page) : parts[page] = part;
    }
    _change((scope: scope, somePages: somePages, last: part, parts: parts), step: step);
  }

  /// Moves some edges of [page] to a place, where 0 is the top or left and 1 the bottom or right of the page.
  void moveEdges(int page, {double? left, double? top, double? right, double? bottom, required Object step}) {
    final old = partOf(page);
    double low(double? place, double old, double end) =>
        place == null ? old : place.clamp(0, end - _smallest);
    double high(double? place, double old, double start) =>
        place == null ? old : place.clamp(start + _smallest, 1);
    setPart(
      page,
      Rect.fromLTRB(
        low(left, old.left, old.right),
        low(top, old.top, old.bottom),
        high(right, old.right, old.left),
        high(bottom, old.bottom, old.top),
      ),
      step: step,
    );
  }

  /// Shows all pages whole again.
  void startAgain() =>
      _change((scope: scope, somePages: somePages, last: wholePage, parts: const {}), step: Object());

  void _change(_State next, {required Object step}) {
    // Choosing pages before anything is cropped is nothing to undo.
    if (step != _step && (next.parts.isNotEmpty || _now.parts.isNotEmpty)) _before.add(_now);
    _after.clear();
    _step = step;
    _now = next;
    notifyListeners();
  }

  @override
  bool get canUndo => _before.isNotEmpty;
  @override
  bool get canRedo => _after.isNotEmpty;
  @override
  void undo() => _go(_before, _after);
  @override
  void redo() => _go(_after, _before);

  void _go(List<_State> from, List<_State> to) {
    if (from.isEmpty) return;
    to.add(_now);
    _now = from.removeLast();
    _step = null;
    notifyListeners();
  }

  @override
  bool get hasChanges => count > 0;

  @override
  String get change => 'cropped';

  @override
  Future<PdfFile?> finish() async {
    try {
      final bytes = await pdfEditor.crop(file, {
        for (final MapEntry(key: page, value: part) in _now.parts.entries)
          page - 1: Rect.fromLTRB(
            part.left * pages[page - 1].width,
            part.top * pages[page - 1].height,
            part.right * pages[page - 1].width,
            part.bottom * pages[page - 1].height,
          ),
      });
      return file.copyWith(bytes: bytes);
    } on PdfEditException catch (problem) {
      onProblem(problem);
      return null;
    }
  }

  @override
  ToolDraft? get draft => !hasChanges
      ? null
      : (
          content: {
            'scope': scope.name,
            'somePages': [...somePages],
            'last': _toJson(_now.last),
            'parts': {for (final MapEntry(:key, :value) in _now.parts.entries) '$key': _toJson(value)},
          },
          files: const [],
        );

  @override
  Future<void> goOnWith(ToolDraft draft) async {
    final {'scope': scope, 'somePages': somePages, 'last': last, 'parts': parts} = draft.content;
    bool isPage(Object? page) => page is int && page > 0 && page <= pages.length;
    _change((
      scope: PageScope.values.asNameMap()[scope] ?? PageScope.all,
      somePages: {...(somePages! as List<Object?>).where(isPage).cast<int>()},
      last: _fromJson(last) ?? wholePage,
      parts: {
        for (final MapEntry(:key, :value) in (parts! as Map<String, Object?>).entries)
          if (int.tryParse(key) case final page? when isPage(page)) page: ?_fromJson(value),
      },
    ), step: Object());
  }

  static List<double> _toJson(Rect part) => [part.left, part.top, part.right, part.bottom];

  static Rect? _fromJson(Object? json) => switch (json) {
    [final num left, final num top, final num right, final num bottom]
        when 0 <= left && left < right && right <= 1 && 0 <= top && top < bottom && bottom <= 1 =>
      Rect.fromLTRB(left.toDouble(), top.toDouble(), right.toDouble(), bottom.toDouble()),
    _ => null,
  };
}
