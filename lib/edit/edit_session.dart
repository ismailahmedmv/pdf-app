import 'dart:async';
import 'dart:math';
import 'dart:ui';

import 'package:flutter/foundation.dart';

import '../core/pdf_file.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../sign/stamp_drawing.dart';
import '../workspace/tool_work.dart';
import 'edit_draft.dart';
import 'edited_line.dart';

/// A line or a picture on a page. The number is its first id on the page.
typedef ItemKey = ({int page, int id});

extension LineKey on PageLine {
  ItemKey keyOn(int page) => (page: page, id: ids.first);
}

/// A part of a page without what was there.
///
/// `gone` is what was gone when it was drawn, by id. There is no image when it could not be drawn.
typedef Patch = ({Rect area, Map<int, Rect> gone, double sharpness, Image? image});

typedef _State = ({Map<ItemKey, EditedLine> lines, Set<ItemKey> pictures});

/// Changes to text and pictures that are on the pages already, with undo. Pages are counted from 0.
class EditSession extends ChangeNotifier implements ToolWork {
  EditSession({required this.file, required this.pageSizes, required this.onProblem});
  final PdfFile file;
  final List<Size> pageSizes;

  /// Tells the person why the changes could not be put into the file.
  final ValueChanged<PdfEditException> onProblem;

  // What is on the pages

  final _items = <int, PageItems>{};
  final _failed = <int>{};
  final _wanted = <int>[];
  bool _isReading = false;
  bool _isClosed = false;

  /// Null while the page is being read, or when it cannot be.
  PageItems? itemsOn(int page) => _items[page];
  bool isUnreadable(int page) => _failed.contains(page);

  bool isReading(int page) => !_items.containsKey(page) && !_failed.contains(page);

  /// [page] comes into sight. What is on it is read, and the page asked for last comes first.
  void enter(int page) {
    _outOfSight.remove(page);
    if (_items.containsKey(page) || _failed.contains(page)) return;
    _wanted
      ..remove(page)
      ..add(page);
    unawaited(_readWanted());
  }

  void leave(int page) {
    _wanted.remove(page);
    if (_patches[page]?.isEmpty ?? true) return;
    _outOfSight.add(page);
    _dropPatches();
  }

  Future<void> _readWanted() async {
    if (_isReading) return;
    _isReading = true;
    while (_wanted.isNotEmpty && !_isClosed) {
      await _read(_wanted.removeLast());
    }
    _isReading = false;
  }

  Future<void> _read(int page) async {
    if (_items.containsKey(page)) return;
    try {
      _items[page] = await pdfEditor.readPageItems(file, page);
    } on PdfEditException {
      _failed.add(page);
    }
    if (!_isClosed) notifyListeners();
  }

  // What hides the old words

  final _patches = <int, Map<int, Patch>>{};

  /// The pages with patches that are not in sight, the last one that was left at the end.
  final _outOfSight = <int>[];

  /// 32 MB. A patch over a whole page can take a quarter of it.
  static const _mostPixels = 8 * 1024 * 1024;

  /// By the id of the line or picture that is gone from there. They stay when [page] is scrolled away. Without them, the
  /// old words would be back for a moment with the page.
  Map<int, Patch> patchesOn(int page) => _patches[page] ??= {};

  /// Those of the pages that were left first, when there are too many.
  void _dropPatches() {
    var pixels = 0;
    for (final page in _outOfSight.reversed.toList()) {
      for (final Patch(:image) in patchesOn(page).values) {
        if (image != null) pixels += image.width * image.height;
      }
      if (pixels <= _mostPixels) continue;
      _outOfSight.remove(page);
      _forget(page);
    }
  }

  void _forget(int page) {
    for (final Patch(:image) in _patches.remove(page)?.values ?? const <Patch>[]) {
      image?.dispose();
    }
  }

  // What has changed

  _State _now = (lines: const {}, pictures: const {});
  final _before = <_State>[];
  final _after = <_State>[];
  Object? _step;

  /// The lines on [page] that are different, also those that were deleted.
  Iterable<EditedLine> changedLines(int page) => _now.lines.values.where((line) => line.page == page);
  EditedLine? changedLine(ItemKey key) => _now.lines[key];
  bool isPictureDeleted(ItemKey key) => _now.pictures.contains(key);

  /// The ids of everything on [page] that must not be seen where it was.
  Set<int> removedOn(int page) => {
    for (final line in changedLines(page)) ...line.line.ids,
    for (final picture in _now.pictures)
      if (picture.page == page) picture.id,
    if (_editing case final editing? when editing.page == page) ...editing.line.ids,
  };

  void _change({Map<ItemKey, EditedLine>? lines, Set<ItemKey>? pictures, required Object step}) {
    if (step != _step) _before.add(_now);
    _after.clear();
    _step = step;
    _now = (lines: lines ?? _now.lines, pictures: pictures ?? _now.pictures);
    // Typed and taken back again. There is nothing to undo then.
    if (_before.last case (lines: final before, pictures: final gone)
        when mapEquals(before, _now.lines) && setEquals(gone, _now.pictures)) {
      _before.removeLast();
      _step = null;
    }
  }

  // Typing

  EditedLine? _editing;

  /// Whether the line has not had the keyboard yet. It gets that only once: when its page is scrolled away and comes
  /// back, the pages must not move below the finger.
  bool wantsKeyboard = false;

  int _cursor = 0;
  Object _typing = Object();

  /// The line in which the person is typing.
  EditedLine? get editing => _editing;

  /// Where the cursor was put or is, in the text of [editing].
  int get cursor => _cursor;
  set cursor(int cursor) {
    if (cursor == _cursor) return;
    _cursor = cursor;
    notifyListeners();
  }

  /// A picture, or a line that can only be deleted.
  ItemKey? get selected => _selected;
  ItemKey? _selected;

  PageLine? lineOf(ItemKey key) =>
      _items[key.page]?.lines.where((line) => line.ids.first == key.id).firstOrNull;

  /// Where [line] is now. Null when it was deleted.
  Rect? boxOf(int page, PageLine line) {
    final changed = changedLine(line.keyOn(page));
    if (changed == null) return line.box;
    return changed.isDeleted ? null : changed.textBox;
  }

  /// See [EditedLine.next]. A column or a cell of a table ends where the next one begins.
  double? _nextTo(int page, PageLine line) => _besideOf(page, line)?.edge;

  ({double edge, bool isLine})? _besideOf(int page, PageLine line) {
    final items = _items[page], box = line.box;
    if (items == null) return null;
    ({double edge, bool isLine})? next;
    var nearest = double.infinity;
    for (final (other, isLine) in [
      for (final other in items.lines)
        if (other != line)
          if (boxOf(page, other) case final box?) (box, true),
      for (final picture in items.pictures)
        if (!isPictureDeleted((page: page, id: picture.id))) (picture.box, false),
    ]) {
      // The lines above and below reach a little into the height of this one.
      final shared = min(other.bottom, box.bottom) - max(other.top, box.top);
      if (shared < min(other.height, box.height) / 3) continue;
      final distance = line.isRightAligned ? box.left - other.right : other.left - box.right;
      // What lies over or below the line itself, such as a picture behind it, is not beside it.
      if (distance < -line.size * 0.2 || distance >= nearest) continue;
      nearest = distance;
      next = (edge: line.isRightAligned ? other.right : other.left, isLine: isLine);
    }
    return next;
  }

  /// Where the column beside [line] begins, when nothing of it is at the height of the line itself. At least two rows near by
  /// must have something in both columns. Null when it does not look like that.
  double? _columnBeside(int page, PageLine line) {
    final box = line.box, size = line.size;
    double startOf(Rect box) => line.isRightAligned ? box.right : box.left;
    bool isBeyond(Rect other) => line.isRightAligned ? other.right < box.left : other.left > box.right;
    final own = <Rect>[], others = <Rect>[];
    for (final other in _items[page]?.lines ?? const <PageLine>[]) {
      if (other == line || (other.baseline - line.baseline).abs() > size * 12) continue;
      final place = boxOf(page, other);
      if (place == null) continue;
      if ((startOf(place) - startOf(box)).abs() < size * 0.3) own.add(place);
      if (isBeyond(place)) others.add(place);
    }
    // No column has more rows than this so near.
    if (own.length > 100 || others.length > 300) return null;
    bool isInRow(Rect other) => own.any((place) {
      final shared = min(other.bottom, place.bottom) - max(other.top, place.top);
      return shared > min(other.height, place.height) / 2;
    });
    final starts = [for (final other in others.where(isInRow)) startOf(other)]
      ..sort((a, b) => line.isRightAligned ? b.compareTo(a) : a.compareTo(b));
    for (final (i, start) in starts.indexed) {
      if (i + 1 < starts.length && (starts[i + 1] - start).abs() < size * 0.3) return start;
    }
    return null;
  }

  bool _isBesideLine = false;
  double? _column;

  /// Whether the letters get smaller because the line being typed in has reached the next column.
  bool get hasReachedColumn => _isBesideLine && _editing!.isFull && _editing!.isHeldByNext;

  /// Whether the line being typed in goes on into a column that has nothing at its height.
  bool get runsIntoColumn {
    final editing = _editing, column = _column;
    if (editing == null || column == null) return false;
    return editing.line.isRightAligned ? editing.textBox.left < column : editing.textBox.right > column;
  }

  /// Starts typing in a line, with the cursor at [point] on the page, or at the end.
  void edit(int page, PageLine line, {Offset? point}) {
    final key = line.keyOn(page);
    if (_editing?.line.keyOn(_editing!.page) == key) return;
    if (!line.isLevel) return select(key);
    _forgetNews();
    _endTyping();
    _selected = null;
    final before = _now.lines[key] ?? EditedLine.of(line, page: page, pageWidth: pageSizes[page].width);
    // What was beside it can have changed since.
    final beside = _besideOf(page, line);
    final edited = before.copyWith(next: () => beside?.edge, toType: () => null);
    _isBesideLine = beside?.isLine ?? false;
    _column = _columnBeside(page, line);
    _editing = edited;
    wantsKeyboard = true;
    _typing = Object();
    _cursor = point == null ? edited.text.length : edited.positionAt(point).offset;
    notifyListeners();
  }

  void select(ItemKey? key) {
    _forgetNews();
    _endTyping();
    _selected = key;
    notifyListeners();
  }

  // What the person should know about what they have just done

  bool _isTooLong = false;

  /// Whether the last words were not taken because the line has no room for them.
  bool get isTooLong => _isTooLong;

  void refuse() {
    _isTooLong = true;
    notifyListeners();
  }

  int? _missedOn;

  /// Whether the last tap on [page] hit nothing that can be changed.
  bool hasMissed(int page) => _missedOn == page;

  /// A tap on [page] where there is neither a line nor a picture. The first one only ends what the person was
  /// doing.
  void miss(int page) {
    final wasBusy = _editing != null || _selected != null || _leftWordsOn != null;
    select(null);
    if (wasBusy) return;
    _missedOn = page;
    notifyListeners();
  }

  int? _leftWordsOn;

  /// Whether words that were just changed or deleted on [page] are also where the app cannot change them. See
  /// [PageLine.leavesWords].
  bool hasLeftWords(int page) => _leftWordsOn == page && _editing == null && _selected == null;

  /// Whether that is so for the words of what is selected.
  bool get selectionLeavesWords => switch (_selected) {
    null => false,
    final key =>
      lineOf(key)?.leavesWords ??
          _items[key.page]!.pictures.any((picture) => picture.id == key.id && picture.leavesWords),
  };

  /// Whether the selected picture is a scan, on which its app has put a line or two of its own.
  bool get isScanSelected {
    final key = _selected, items = _items[key?.page];
    if (key == null || items == null || items.lines.length > 3) return false;
    return items.pictures.any((picture) => picture.id == key.id && _isWholePage(key.page, picture));
  }

  bool _isWholePage(int number, PictureOnPage picture) {
    final page = Offset.zero & pageSizes[number], seen = picture.box.intersect(page);
    return !seen.isEmpty && seen.width * seen.height > page.width * page.height * 0.8;
  }

  /// Whether [page] is a scan. It is none any more when its picture was deleted.
  bool isScan(int page) {
    final items = _items[page];
    if (items == null || !items.isScan) return false;
    final scans = items.pictures.where((picture) => _isWholePage(page, picture));
    return scans.isEmpty || scans.any((picture) => !isPictureDeleted((page: page, id: picture.id)));
  }

  /// Whether nothing is left on [page] that could be changed.
  bool isEmpty(int page) {
    final items = _items[page]!;
    return items.lines.every((line) => boxOf(page, line) == null) &&
        items.pictures.every((picture) => isPictureDeleted((page: page, id: picture.id)));
  }

  /// News that is in sight has been read when the person goes on.
  void _forgetNews() {
    _isTooLong = false;
    _missedOn = null;
    if (_editing == null && _selected == null) _leftWordsOn = null;
  }

  // Changes

  /// Called for every letter.
  void type(String text, int cursor) {
    _cursor = cursor;
    if (text == _editing?.text) return;
    _put(_editing!.typed(text, cursor: cursor), _typing);
  }

  /// Whether [text] can be read on this line.
  bool hasRoomFor(String text, {int? cursor}) {
    final editing = _editing;
    if (editing == null || text.length <= editing.text.length) return true;
    return editing.typed(text, cursor: cursor ?? text.length).hasRoom;
  }

  void setFamily(LetterFamily family) => _put(_editing!.copyWith(family: family), Object());
  void setBold({required bool isBold}) => _put(_editing!.inBold(isBold: isBold), Object());
  void setSize(double size) =>
      _put(_editing!.copyWith(size: size.clamp(EditedLine.smallestSize, EditedLine.largestSize)), _typing);

  void _put(EditedLine line, Object step) {
    final key = line.line.keyOn(line.page);
    _editing = line;
    _isTooLong = false;
    if (line.line.leavesWords) _leftWordsOn = line.isUnchanged ? null : line.page;
    final lines = {..._now.lines};
    // A line without words stays for as long as it is being typed in.
    line.isUnchanged ? lines.remove(key) : lines[key] = line;
    _change(lines: lines, step: step);
    notifyListeners();
  }

  void finishEditing() {
    if (_editing == null) return;
    _endTyping();
    notifyListeners();
  }

  void _endTyping() {
    _editing = null;
    _isTooLong = false;
    _step = null;
  }

  /// Whether what [markerToDelete] found goes too, for as long as Edit is open. By whether it is a number, because a person who
  /// was asked about one has said nothing of the other. Empty before they were asked.
  final deletesMarkers = <bool, bool>{};

  static final _sign = RegExp(r'^[•◦‣⁃▪▫●○■□◆◇►➢✓✔*·–—-]$');
  static final _number = RegExp(
    r'^[(\[]?(\d{1,3}(\.\d{1,3}){0,3}|\p{L}|[ivxIVX]{1,5})[.)\]]$',
    unicode: true,
  );

  /// Such as 1.2, but also a price.
  static final _steps = RegExp(r'^((?:\d{1,3}\.){1,3})(\d{1,3})$');

  /// Whether another line has the number before or after [text], such as 1.1 or 1.3 for 1.2.
  bool _isCounted(int page, PageLine line) {
    final own = _steps.firstMatch(line.text.trim());
    if (own == null) return false;
    return _items[page]!.lines.any((other) {
      final found = _steps.firstMatch(other.text.trim());
      return found != null &&
          found[1] == own[1] &&
          (int.parse(found[2]!) - int.parse(own[2]!)).abs() == 1 &&
          (other.box.left - line.box.left).abs() < line.size;
    });
  }

  /// The number or the dot in front of the line that [delete] would take out, when the file has it as a line of its own. What
  /// could also be a cell of a table, such as a dash, (120) or 1.2, is one only when nothing else is in front of it. Of such a
  /// number the person decides each time, [isSure] is false then: an answer about a list must not take out a price.
  ({PageLine line, bool isNumber, bool isSure})? get markerToDelete {
    final key = _editing?.line.keyOn(_editing!.page) ?? _selected;
    final line = key == null ? null : lineOf(key);
    if (key == null || line == null || !line.isLevel) return null;
    final inFront = <({PageLine line, double room})>[
      for (final other in _items[key.page]!.lines)
        if (other != line && (other.baseline - line.baseline).abs() <= line.size * 0.5)
          if (line.isRightToLeft ? other.box.left - line.box.right : line.box.left - other.box.right
              case final room when room > -line.size * 0.2)
            (line: other, room: room),
    ];
    if (inFront.isEmpty) return null;
    final (line: marker, :room) = inFront.reduce((a, b) => b.room < a.room ? b : a);
    if (!marker.isLevel || room >= line.size * 5 || changedLine(marker.keyOn(key.page)) != null) return null;
    final text = marker.text.trim();
    final isNumber = _number.hasMatch(text), isInBrackets = text.startsWith(RegExp(r'[(\[]'));
    if (isNumber && !isInBrackets) return (line: marker, isNumber: true, isSure: true);
    if (text == '•') return (line: marker, isNumber: false, isSure: true);
    if (inFront.length > 1) return null;
    if (isNumber || _isCounted(key.page, marker)) return (line: marker, isNumber: true, isSure: false);
    // Dots from a font of signs do not say what they are.
    final isSign = _sign.hasMatch(text) || text.isEmpty && marker.box.width < line.size * 1.2;
    return isSign ? (line: marker, isNumber: false, isSure: true) : null;
  }

  /// Takes out the line that is being typed in, or what is selected, and [marker] in the same step.
  void delete({PageLine? marker}) {
    final editing = _editing;
    if (editing != null) {
      _endTyping();
      return _deleteLines(editing.page, [editing.line, ?marker]);
    }
    final key = _selected;
    if (key == null) return;
    if (selectionLeavesWords) _leftWordsOn = key.page;
    _selected = null;
    if (lineOf(key) case final line?) return _deleteLines(key.page, [line, ?marker]);
    _change(pictures: {..._now.pictures, key}, step: Object());
    notifyListeners();
  }

  void _deleteLines(int page, List<PageLine> lines) {
    if (lines.any((line) => line.leavesWords)) _leftWordsOn = page;
    final width = pageSizes[page].width;
    _change(
      lines: {
        ..._now.lines,
        for (final line in lines)
          line.keyOn(page): EditedLine.of(line, page: page, pageWidth: width).copyWith(isRemoved: true),
      },
      step: Object(),
    );
    notifyListeners();
  }

  // Work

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
    _endTyping();
    _selected = null;
    _forgetNews();
    notifyListeners();
  }

  @override
  bool get hasChanges => _now.pictures.isNotEmpty || _now.lines.isNotEmpty;

  @override
  String get change => 'edited';

  @override
  Future<PdfFile?> finish() async {
    _endTyping();
    _selected = null;
    notifyListeners();
    final now = _now;
    final pages = {for (final key in now.lines.keys) key.page, for (final key in now.pictures) key.page};
    try {
      final edits = <PageEdit>[];
      for (final page in pages) {
        final lines = [
          for (final line in now.lines.values)
            if (line.page == page) line,
        ];
        edits.add(
          PageEdit(
            page: page,
            removed: {
              for (final line in lines) ...line.line.ids,
              for (final picture in now.pictures)
                if (picture.page == page) picture.id,
            },
            added: [
              for (final line in lines)
                if (!line.isDeleted)
                  PictureStamp(
                    page: page,
                    rect: line.area,
                    picture: await drawPicture(line.area.size, line.paint),
                    line: line.asWritten,
                    letters: line.letters,
                  ),
            ],
          ),
        );
      }
      return file.copyWith(bytes: await pdfEditor.editPages(file, edits));
    } on PdfEditException catch (problem) {
      onProblem(problem);
      return null;
    }
  }

  final _checksums = <int, int>{};

  /// For a page that has been read.
  int _checksum(int page) => _checksums[page] ??= checksumOf(_items[page]!);

  @override
  ToolDraft? get draft {
    if (!hasChanges) return null;
    return (
      content: {
        'lines': [for (final line in _now.lines.values) writeLineDraft(line, was: _checksum(line.page))],
        'pictures': [
          for (final key in _now.pictures) [key.page, key.id],
        ],
      },
      files: const [],
    );
  }

  @override
  Future<void> goOnWith(ToolDraft draft) async {
    final lines = <ItemKey, EditedLine>{};
    final pictures = <ItemKey>{};
    final turned = <ItemKey>[];
    final oldLines = draft.content['lines'] as List<Object?>? ?? const [];
    final oldPictures = draft.content['pictures'] as List<Object?>? ?? const [];
    bool isPage(Object? page) => page is int && page >= 0 && page < pageSizes.length;
    for (final json in oldLines) {
      if (json case <String, Object?>{'page': final int page, 'id': final int id, 'was': final int was}
          when isPage(page)) {
        await _read(page);
        final key = (page: page, id: id), line = lineOf(key);
        if (line == null || _checksum(page) != was) continue;
        final edited = readLineDraft(json, line, page: page, pageWidth: pageSizes[page].width);
        if (edited != null && !edited.isUnchanged) {
          lines[key] = edited;
          if (!edited.isRemoved && hasOtherSide(json, line)) turned.add(key);
        }
      }
    }
    for (final json in oldPictures) {
      if (json case [final int page, final int id] when isPage(page)) {
        await _read(page);
        if (_items[page]?.pictures.any((picture) => picture.id == id) ?? false) {
          pictures.add((page: page, id: id));
        }
      }
    }
    if (_isClosed) return;
    if (lines.isNotEmpty || pictures.isNotEmpty) {
      _change(lines: lines, pictures: pictures, step: Object());
      // Only now it is known what stands beside them.
      for (final key in turned) {
        final line = _now.lines[key]!;
        _now = (
          lines: {
            ..._now.lines,
            key: line.copyWith(next: () => _nextTo(key.page, line.line)),
          },
          pictures: _now.pictures,
        );
      }
      notifyListeners();
    }
    if (lines.length < oldLines.length || pictures.length < oldPictures.length) {
      throw const FormatException('Some of it is not on the pages any more.');
    }
  }

  @override
  void dispose() {
    _isClosed = true;
    _patches.keys.toList().forEach(_forget);
    super.dispose();
  }
}
