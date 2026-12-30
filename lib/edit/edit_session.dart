import 'dart:async';
import 'dart:ui';

import 'package:flutter/foundation.dart';

import '../core/pdf_file.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../sign/stamp_drawing.dart';
import '../workspace/tool_work.dart';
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

  /// Starts typing in a line, with the cursor at [point] on the page, or at the end.
  void edit(int page, PageLine line, {Offset? point}) {
    final key = line.keyOn(page);
    if (_editing?.line.keyOn(_editing!.page) == key) return;
    _endTyping();
    _selected = null;
    if (!line.isLevel) return select(key);
    final edited = _now.lines[key] ?? EditedLine.of(line, page: page, pageWidth: pageSizes[page].width);
    _editing = edited;
    wantsKeyboard = true;
    _typing = Object();
    _cursor = point == null ? edited.text.length : edited.positionAt(point).offset;
    notifyListeners();
  }

  void select(ItemKey? key) {
    _endTyping();
    _selected = key;
    notifyListeners();
  }

  /// Called for every letter.
  void type(String text, int cursor) {
    _cursor = cursor;
    if (text == _editing?.text) return;
    _put(_editing!.copyWith(text: text), _typing);
  }

  /// Whether [text] can be read on this line.
  bool hasRoomFor(String text) {
    final editing = _editing;
    if (editing == null || text.length <= editing.text.length) return true;
    return editing.copyWith(text: text).hasRoom;
  }

  void setFamily(LetterFamily family) => _put(_editing!.copyWith(family: family), Object());
  void setBold({required bool isBold}) => _put(_editing!.copyWith(isBold: isBold), Object());
  void setSize(double size) =>
      _put(_editing!.copyWith(size: size.clamp(EditedLine.smallestSize, EditedLine.largestSize)), _typing);

  void _put(EditedLine line, Object step) {
    final key = line.line.keyOn(line.page);
    _editing = line;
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
    _step = null;
  }

  /// Takes out the line that is being typed in, or what is selected.
  void delete() {
    final editing = _editing;
    if (editing != null) {
      _endTyping();
      return _deleteLine(editing.page, editing.line);
    }
    final key = _selected;
    if (key == null) return;
    _selected = null;
    if (lineOf(key) case final line?) return _deleteLine(key.page, line);
    _change(pictures: {..._now.pictures, key}, step: Object());
    notifyListeners();
  }

  void _deleteLine(int page, PageLine line) {
    final old = EditedLine.of(line, page: page, pageWidth: pageSizes[page].width);
    _change(lines: {..._now.lines, line.keyOn(page): old.copyWith(isRemoved: true)}, step: Object());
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

  @override
  ToolDraft? get draft => !hasChanges
      ? null
      : (
          content: {
            'lines': [
              for (final MapEntry(:key, value: line) in _now.lines.entries)
                {
                  'page': key.page,
                  'id': key.id,
                  'was': line.line.text,
                  'text': line.text,
                  'family': line.family.name,
                  'isBold': line.isBold,
                  'size': line.size,
                  'isRemoved': line.isRemoved,
                },
            ],
            'pictures': [
              for (final key in _now.pictures) [key.page, key.id],
            ],
          },
          files: const [],
        );

  @override
  Future<void> goOnWith(ToolDraft draft) async {
    final lines = <ItemKey, EditedLine>{};
    final pictures = <ItemKey>{};
    bool isPage(Object? page) => page is int && page >= 0 && page < pageSizes.length;
    for (final json in draft.content['lines'] as List<Object?>? ?? const []) {
      if (json
          case {
            'page': final int page,
            'id': final int id,
            'was': final String was,
            'text': final String text,
            'family': final String family,
            'isBold': final bool isBold,
            'size': final num size,
            'isRemoved': final bool isRemoved,
          }
          when isPage(page)) {
        await _read(page);
        final line = lineOf((page: page, id: id));
        if (line == null || line.text != was) continue;
        lines[(page: page, id: id)] = EditedLine.of(line, page: page, pageWidth: pageSizes[page].width)
            .copyWith(
              isRemoved: isRemoved,
              text: text,
              family: LetterFamily.values.asNameMap()[family],
              isBold: isBold,
              size: size == line.size
                  ? line.size
                  : size.toDouble().clamp(EditedLine.smallestSize, EditedLine.largestSize),
            );
      }
    }
    for (final json in draft.content['pictures'] as List<Object?>? ?? const []) {
      if (json case [final int page, final int id] when isPage(page)) {
        await _read(page);
        if (_items[page]?.pictures.any((picture) => picture.id == id) ?? false) {
          pictures.add((page: page, id: id));
        }
      }
    }
    if (_isClosed || lines.isEmpty && pictures.isEmpty) return;
    _change(lines: lines, pictures: pictures, step: Object());
    notifyListeners();
  }

  @override
  void dispose() {
    _isClosed = true;
    _patches.keys.toList().forEach(_forget);
    super.dispose();
  }
}
