import 'package:flutter/foundation.dart';

/// One page in the arrangement.
class ArrangedPage {
  const ArrangedPage({required this.id, required this.source, required this.page, this.quarterTurns = 0});

  /// Stays the same while the page is moved or turned.
  final int id;

  /// Which opened file it comes from, counting from 0.
  final int source;

  /// Page index in that file, counting from 0.
  final int page;

  /// Clockwise quarter turns added by the person, from 0 to 3.
  final int quarterTurns;

  ArrangedPage turnedBy(int turns) =>
      ArrangedPage(id: id, source: source, page: page, quarterTurns: (quarterTurns + turns) % 4);

  @override
  bool operator ==(Object other) =>
      other is ArrangedPage &&
      other.id == id &&
      other.source == source &&
      other.page == page &&
      other.quarterTurns == quarterTurns;

  @override
  int get hashCode => Object.hash(id, source, page, quarterTurns);
}

/// The page order, the selection, and the history of changes.
///
/// Every change replaces [pages] with a new list, so the history is a pile of
/// earlier lists. Methods that change pages return false when nothing changed,
/// and then leave the history alone.
class ArrangeModel extends ChangeNotifier {
  List<ArrangedPage> _pages = const [];
  List<ArrangedPage> _firstPages = const [];
  Set<int> _selectedIds = const {};
  final _undo = <List<ArrangedPage>>[];
  final _redo = <List<ArrangedPage>>[];
  int _nextId = 0;

  List<ArrangedPage> get pages => _pages;
  bool get canUndo => _undo.isNotEmpty;
  bool get canRedo => _redo.isNotEmpty;

  /// Whether the pages differ from how they were at the [start].
  bool get hasChanges => !_sameList(_pages, _firstPages);

  int get selectedCount => _selectedIds.length;
  bool get hasSelection => _selectedIds.isNotEmpty;
  bool get isAllSelected => _pages.isNotEmpty && selectedCount == _pages.length;
  bool isSelected(ArrangedPage page) => _selectedIds.contains(page.id);
  List<ArrangedPage> get selectedPages => _pages.where(isSelected).toList();

  /// Files that still have a page here.
  Set<int> get usedSources => {for (final page in _pages) page.source};

  /// Fills an empty arrangement. This is the starting point, not a change.
  void start(List<({int source, int pageCount})> files) {
    assert(_pages.isEmpty && !canUndo && !canRedo);
    _pages = List.unmodifiable([for (final file in files) ..._newPages(file.source, file.pageCount)]);
    _firstPages = _pages;
  }

  /// Makes [pages] the arrangement, as one change. [page] counts from 0 in its file, as in [ArrangedPage].
  void goOnWith(Iterable<({int source, int page, int quarterTurns})> pages) {
    // The pages of the open file keep their ids, so that they count as the same ones.
    final known = {for (final page in _pages) (page.source, page.page): page.id};
    _change([
      for (final (:source, :page, :quarterTurns) in pages)
        ArrangedPage(
          id: known.remove((source, page)) ?? _nextId++,
          source: source,
          page: page,
          quarterTurns: quarterTurns % 4,
        ),
    ]);
  }

  void toggle(ArrangedPage page) =>
      _select(isSelected(page) ? _selectedIds.difference({page.id}) : {..._selectedIds, page.id});

  void selectAll() => _select({for (final page in _pages) page.id});

  void clearSelection() => _select(const {});

  void _select(Set<int> ids) {
    _selectedIds = ids;
    notifyListeners();
  }

  /// Puts new pages after the last selected page, or at the end, and selects
  /// them so they can be moved together. Returns where the first one went.
  int? add(List<({int source, int pageCount})> files) {
    final added = [for (final file in files) ..._newPages(file.source, file.pageCount)];
    if (added.isEmpty) return null;
    final lastSelected = _pages.lastIndexWhere(isSelected);
    final index = lastSelected < 0 ? _pages.length : lastSelected + 1;
    _change([..._pages.take(index), ...added, ..._pages.skip(index)]);
    _select({for (final page in added) page.id});
    return index;
  }

  /// The pages that move when [page] is dragged: the whole selection when it is
  /// part of it, otherwise only itself.
  Set<int> idsMovingWith(ArrangedPage page) => isSelected(page) ? _selectedIds : {page.id};

  /// Moves the pages with these [ids], in their present order, into the gap
  /// before the page now at [slot]. The last gap is `pages.length`.
  bool move(Set<int> ids, int slot) {
    bool moves(ArrangedPage page) => ids.contains(page.id);
    return _change([
      ..._pages.take(slot).where((page) => !moves(page)),
      ..._pages.where(moves),
      ..._pages.skip(slot).where((page) => !moves(page)),
    ]);
  }

  bool get canMoveEarlier => !_sameList(_pages, _shifted(_pages));
  bool get canMoveLater => !_sameList(_pages, _shiftedLater());

  bool moveSelectedEarlier() => _change(_shifted(_pages));
  bool moveSelectedLater() => _change(_shiftedLater());

  /// Turns the selected pages clockwise, or the other way when negative.
  bool turnSelected(int quarterTurns) =>
      _change([for (final page in _pages) isSelected(page) ? page.turnedBy(quarterTurns) : page]);

  /// A PDF needs a page, so this does nothing when every page is selected.
  bool deleteSelected() {
    if (isAllSelected) return false;
    return _change(_pages.where((page) => !isSelected(page)).toList());
  }

  void undo() => _step(_undo, _redo);
  void redo() => _step(_redo, _undo);

  List<ArrangedPage> _newPages(int source, int pageCount) => [
    for (var page = 0; page < pageCount; page++) ArrangedPage(id: _nextId++, source: source, page: page),
  ];

  /// Moves each selected page one place towards the start, unless the way is
  /// blocked by the start or by other selected pages.
  List<ArrangedPage> _shifted(Iterable<ArrangedPage> pages) {
    final result = pages.toList();
    for (var i = 1; i < result.length; i++) {
      if (isSelected(result[i]) && !isSelected(result[i - 1])) {
        final page = result[i];
        result[i] = result[i - 1];
        result[i - 1] = page;
      }
    }
    return result;
  }

  List<ArrangedPage> _shiftedLater() => _shifted(_pages.reversed).reversed.toList();

  bool _change(List<ArrangedPage> pages) {
    if (_sameList(pages, _pages)) return false;
    _undo.add(_pages);
    _redo.clear();
    _show(pages);
    return true;
  }

  void _step(List<List<ArrangedPage>> from, List<List<ArrangedPage>> to) {
    if (from.isEmpty) return;
    to.add(_pages);
    _show(from.removeLast());
  }

  void _show(List<ArrangedPage> pages) {
    _pages = List.unmodifiable(pages);
    _select(_selectedIds.intersection({for (final page in pages) page.id}));
  }

  static bool _sameList(List<ArrangedPage> a, List<ArrangedPage> b) {
    if (identical(a, b)) return true;
    if (a.length != b.length) return false;
    for (var i = 0; i < a.length; i++) {
      if (a[i] != b[i]) return false;
    }
    return true;
  }
}
