import 'dart:async';
import 'dart:math';
import 'dart:ui';

import 'package:flutter/foundation.dart';
import 'package:flutter/widgets.dart' show StringCharacters;

import '../engine/pdf_editor.dart';
import '../workspace/tool_work.dart';
import 'field_text.dart';
import 'ink_color.dart';
import 'item_words.dart';
import 'placed_item.dart';
import 'reading_order.dart';
import 'same_place.dart';
import 'sign_draft.dart';
import 'signature_art.dart';
import 'text_direction.dart';

enum SignTool { text, tick, cross, date, signature }

/// Everything that would go into the file. A new one is made for every change.
@immutable
class SignContent {
  const SignContent({this.items = const [], this.texts = const {}, this.checks = const {}});

  /// Bottom first.
  final List<PlacedItem> items;

  /// Field values that differ from the file, by field id.
  final Map<String, String> texts;
  final Map<String, bool> checks;

  @override
  bool operator ==(Object other) =>
      other is SignContent &&
      listEquals(other.items, items) &&
      mapEquals(other.texts, texts) &&
      mapEquals(other.checks, checks);

  @override
  int get hashCode => Object.hash(items.length, texts.length, checks.length);
}

/// The work on one file: what is filled in and placed, what is selected, and
/// the history to undo and redo.
class SignSession extends ChangeNotifier {
  SignSession({required this.pageSize, List<PdfField>? fields}) {
    if (fields != null) this.fields = fields;
  }

  /// Size in points of a page, counting from 0.
  final Size Function(int page) pageSize;

  /// These can come later than the rest, because reading them takes a while in a long file.
  List<PdfField> get fields => _fields;
  List<PdfField> _fields = const [];
  set fields(List<PdfField> fields) {
    _fields = fields;
    _fieldsById = {for (final field in fields) field.id: field};
    _editableFields = [
      for (final field in fields)
        if (!field.isReadOnly) field,
    ];
    _areFieldsRead = true;
    endReading();
    _content = _withKnownFields(_content);
    for (final steps in [_undo, _redo]) {
      steps.setAll(0, [for (final step in steps) _withKnownFields(step)]);
    }
    notifyListeners();
  }

  bool get areFieldsRead => _areFieldsRead;
  bool _areFieldsRead = false;

  /// Nothing more comes from the file, also when its fields could not be read.
  void endReading() {
    if (!_reading.isCompleted) _reading.complete();
  }

  final _reading = Completer<void>();
  Map<String, PdfField> _fieldsById = const {};

  /// The fields that can be filled in, in the order to step through them.
  List<PdfField> get editableFields => _editableFields;
  List<PdfField> _editableFields = const [];

  SignContent _content = const SignContent();
  final _undo = <SignContent>[];
  final _redo = <SignContent>[];

  /// Changes made one after another with the same key are undone together.
  String? _mergeKey;
  int _nextId = 1;

  SignContent get content => _content;
  List<PlacedItem> get items => _content.items;
  bool get canUndo => _undo.isNotEmpty;
  bool get canRedo => _redo.isNotEmpty;

  /// A text that is still empty does not count, as it goes away by itself.
  bool get hasChanges =>
      _content.texts.isNotEmpty ||
      _content.checks.isNotEmpty ||
      items.any((item) => item is! TextItem || item.text.trim().isNotEmpty);

  /// For the name of the copy.
  String get change => items.any((item) => item is SignatureItem) ? 'signed' : 'filled in';

  void _change(SignContent next, {String? mergeKey}) {
    if (next == _content) return;
    final merges = mergeKey != null && mergeKey == _mergeKey && _undo.isNotEmpty;
    if (!merges) _undo.add(_content);
    _redo.clear();
    _content = next;
    _mergeKey = mergeKey;
    if (merges && _undo.last == next) {
      _undo.removeLast();
      _mergeKey = null;
    }
    notifyListeners();
  }

  void undo() => _step(_undo, _redo);
  void redo() => _step(_redo, _undo);

  void _step(List<SignContent> from, List<SignContent> to) {
    if (from.isEmpty) return;
    to.add(_content);
    _content = from.removeLast();
    _mergeKey = null;
    _editingId = null;
    if (selected == null) _selectedId = null;
    notifyListeners();
  }

  // Unfinished work

  /// See [ToolWork.draft].
  ToolDraft? get draft =>
      hasChanges ? writeSignDraft(_content, fields: _fieldsById.keys, valueOf: _valueInFile) : null;

  String _valueInFile(String id) => _fieldsById[id]?.value ?? '';

  /// See [ToolWork.goOnWith].
  Future<void> goOnWith(ToolDraft draft) async {
    if (needsFieldsInFile(draft.content)) await _reading.future;
    if (_isClosed) return;
    final (:items, :texts, :checks) = await readSignDraft(
      draft,
      newId: () => _nextId++,
      pageSize: pageSize,
      valueOf: _valueInFile,
    );
    if (_isClosed) return;
    _change(
      _withKnownFields(
        SignContent(
          items: List.unmodifiable([for (final item in items) _inside(item)]),
          texts: texts,
          checks: checks,
        ),
      ),
    );
    // Such as a text that shares words with a field, when the fields cannot be read.
    if (items.length + texts.length < countWritten(draft.content)) {
      throw const FormatException('Some of it could not be read.');
    }
  }

  bool _isClosed = false;

  @override
  void dispose() {
    _isClosed = true;
    endReading();
    super.dispose();
  }

  /// Without the answers from a draft that no field can take. All of them stay until the fields are read.
  SignContent _withKnownFields(SignContent content) {
    if (!_areFieldsRead) return content;
    bool isKnown(String id, {required bool isTick}) {
      final field = _fieldsById[id];
      if (field == null || field.isReadOnly) return false;
      return isTick == (field.kind == PdfFieldKind.checkBox || field.kind == PdfFieldKind.radioButton);
    }

    return SignContent(
      items: content.items,
      texts: {
        for (final MapEntry(:key, :value) in content.texts.entries)
          if (isKnown(key, isTick: false)) key: value,
      },
      checks: {
        for (final MapEntry(:key, :value) in content.checks.entries)
          if (isKnown(key, isTick: true)) key: value,
      },
    );
  }

  // Form fields

  String textOf(PdfField field) => _content.texts[field.id] ?? field.value;
  bool isChecked(PdfField field) => _content.checks[field.id] ?? field.isChecked;

  /// The boxes that are one field with [field], which is itself among them.
  Iterable<PdfField> _sameField(PdfField field) => fields.where(
    (other) =>
        other.id == field.id ||
        (field.name.isNotEmpty && other.name == field.name && other.kind == field.kind),
  );

  /// Boxes with the same name show the same value, as they are one field.
  void setText(PdfField field, String text) {
    if (field.isReadOnly) return;
    final texts = {..._content.texts};
    for (final same in _sameField(field)) {
      if (text == same.value) {
        texts.remove(same.id);
      } else {
        texts[same.id] = text;
      }
    }
    _change(
      SignContent(items: items, texts: texts, checks: _content.checks),
      mergeKey: field.kind == PdfFieldKind.text ? 'field ${field.id}' : null,
    );
  }

  /// Switches a tick box and those that are one with it, or chooses a radio button and clears its group.
  void toggle(PdfField field) {
    if (field.isReadOnly) return;
    final checks = {..._content.checks};
    void set(PdfField target, bool value) {
      if (value == target.isChecked) {
        checks.remove(target.id);
      } else {
        checks[target.id] = value;
      }
    }

    final isRadio = field.kind == PdfFieldKind.radioButton;
    final isTicked = isRadio || !isChecked(field);
    for (final other in _sameField(field)) {
      final goesAlong = other.id == field.id || (!isRadio && other.tickValue == field.tickValue);
      set(other, goesAlong && isTicked);
    }
    _change(SignContent(items: items, texts: _content.texts, checks: checks));
  }

  /// Takes what is typed in the fields with these ids out of them and puts it
  /// on the page in the same places, as one step to undo.
  ///
  /// Returns an item that is too long for its field, if there is one.
  TextItem? moveToPage(List<String> fieldIds) {
    final texts = {..._content.texts};
    final placed = <TextItem>[];
    TextItem? tooLong;
    for (final field in fieldIds.map((id) => _fieldsById[id]!)) {
      final (item, :fits) = textOver(
        field,
        textOf(field),
        id: _nextId++,
        pageWidth: pageSize(field.page).width,
      );
      placed.add(_inside(item) as TextItem);
      if (!fits) tooLong ??= placed.last;
      if (field.value.isEmpty) {
        texts.remove(field.id);
      } else {
        texts[field.id] = '';
      }
    }
    _change(
      SignContent(items: List.unmodifiable([...items, ...placed]), texts: texts, checks: _content.checks),
    );
    return tooLong;
  }

  /// Does that for all boxes of one [field].
  TextItem? moveFieldToPage(PdfField field) => moveToPage([
    for (final same in _sameField(field))
      if (textOf(same).isNotEmpty) same.id,
  ]);

  /// The changed fields. Cleared boxes come first, so that a newly chosen
  /// radio button is the last word on its group.
  static List<FieldValue> fieldValues(SignContent content) => [
    for (final MapEntry(:key, :value) in content.texts.entries) FieldValue.text(key, value),
    for (final wanted in [false, true])
      for (final MapEntry(:key, :value) in content.checks.entries)
        if (value == wanted) FieldValue.checked(key, value),
  ];

  // Which field is being filled in

  String? _activeFieldId;
  PdfField? get activeField => _fieldsById[_activeFieldId];

  /// Whether the field or text in use has not had the keyboard yet. It gets that only once: when its page is scrolled
  /// away and comes back, the pages must not move below the finger.
  bool wantsKeyboard = false;

  void activateField(PdfField? field) {
    if (field?.isReadOnly ?? false) return;
    if (field?.id == _activeFieldId && _selectedId == null && _tool == null) return;
    if (field != null) {
      _finishEditing();
      _selectedId = null;
      _tool = null;
      if (field.id != _activeFieldId) wantsKeyboard = true;
    }
    _mergeKey = null;
    _activeFieldId = field?.id;
    notifyListeners();
  }

  int? get activeFieldNumber {
    final index = editableFields.indexWhere((field) => field.id == _activeFieldId);
    return index < 0 ? null : index + 1;
  }

  /// The field [step] places on from the active one, or null past the ends.
  PdfField? neighbourField(int step) {
    final current = activeFieldNumber;
    if (current == null) return editableFields.firstOrNull;
    final index = current - 1 + step;
    return index >= 0 && index < editableFields.length ? editableFields[index] : null;
  }

  // Going from one thing to the next

  /// The field or item [step] places on from the one in use, in the order to read them. When none is in use, the first
  /// from [page] on, or going back the last up to there. Null past the ends.
  Object? neighbour(int step, {required int page}) {
    final current = activeField ?? selected;
    final from = switch (current) {
      PdfField(:final page) || PlacedItem(:final page) => page,
      _ => page,
    };
    final here = _thingsOn(from);
    final index = current != null
        ? here.indexOf(current) + step
        : step > 0
        ? 0
        : here.length - 1;
    if (index >= 0 && index < here.length) return here[index];
    final others = {
      for (final field in editableFields) field.page,
      for (final item in items) item.page,
    }.where((page) => step > 0 ? page > from : page < from);
    if (others.isEmpty) return null;
    return step > 0 ? _thingsOn(others.reduce(min)).first : _thingsOn(others.reduce(max)).last;
  }

  List<Object> _thingsOn(int page) => inReadingOrder(
    [
      for (final field in editableFields)
        if (field.page == page) field,
    ],
    [
      for (final item in items)
        if (item.page == page) item,
    ],
  );

  // Tools and style

  SignTool? _tool;
  SignatureArt? _signature;
  InkColor _ink = InkColor.black;
  double _fontSize = 12;

  SignTool? get tool => _tool;

  /// The chosen tool, or the one that the selected item was made with.
  SignTool? get shownTool =>
      _tool ??
      switch (selected) {
        null => null,
        TextItem(:final isDate) => isDate ? SignTool.date : SignTool.text,
        MarkItem(:final mark) => mark == Mark.tick ? SignTool.tick : SignTool.cross,
        SignatureItem() => SignTool.signature,
      };
  SignatureArt? get signature => _signature;
  InkColor get ink => _ink;
  double get fontSize => _fontSize;

  void chooseTool(SignTool? tool) {
    _finishEditing();
    _tool = tool;
    _selectedId = null;
    _activeFieldId = null;
    _mergeKey = null;
    notifyListeners();
  }

  /// The same picture, opened once more, takes its room in memory and in a draft only once.
  SignatureArt _once(SignatureArt art) {
    if (art is! PictureSignature) return art;
    final used = {
      ?_signature,
      for (final item in items)
        if (item is SignatureItem) item.art,
    };
    return used.whereType<PictureSignature>().firstWhere(
      (other) => listEquals(other.data, art.data),
      orElse: () => art,
    );
  }

  void chooseSignature(SignatureArt art) {
    _signature = _once(art);
    _ink = art.ink ?? _ink;
    chooseTool(SignTool.signature);
  }

  /// Puts [art] in the place of the selected signature, just as high.
  void changeSignature(SignatureArt art) {
    final item = selected;
    if (item is! SignatureItem) return;
    final signature = _signature = _once(art);
    _ink = art.ink ?? _ink;
    final changed = SignatureItem(
      id: item.id,
      page: item.page,
      position: item.position,
      art: signature,
      width: 1,
    ).resizedTo(Size(0, item.size.height), pageSize(item.page));
    _replace(_inside(changed.movedTo(item.rect.center - changed.size.center(Offset.zero))));
  }

  /// Colours the selected item, or else what is placed next.
  void setInk(InkColor ink) {
    _ink = ink;
    final item = selected;
    if (item != null) {
      _replace(item.withInk(ink), mergeKey: _styleKey(item));
    } else if (_tool == SignTool.signature) {
      _signature = _signature?.withInk(ink);
    }
    notifyListeners();
  }

  /// Styling a text before typing in it belongs to placing it.
  String? _styleKey(PlacedItem item) => item is TextItem && item.text.isEmpty ? _mergeKey : null;

  void setFontSize(double size) {
    final wanted = size.clamp(TextItem.minFontSize, TextItem.maxFontSize);
    final item = selected;
    if (item is TextItem) {
      final resized = item.copyWith(fontSize: wanted);
      if (!_fits(resized)) return;
      _replace(_inside(_keepStart(item, resized)), mergeKey: _styleKey(item) ?? 'size ${item.id}');
    }
    _fontSize = wanted;
    notifyListeners();
  }

  // Placed items

  int? _selectedId;
  int? _editingId;

  PlacedItem? get selected => _selectedId == null ? null : itemById(_selectedId!);

  /// The text being typed in on the page.
  TextItem? get editing => _editingId == null ? null : itemById(_editingId!) as TextItem?;

  PlacedItem? itemById(int id) => items.where((item) => item.id == id).firstOrNull;

  void select(int? id) {
    _carriedId = null;
    if (id == _selectedId && _editingId == null) return;
    _finishEditing();
    _selectedId = id;
    if (id != null) {
      _activeFieldId = null;
      final item = selected;
      _ink = item?.ink ?? _ink;
      if (item is TextItem) _fontSize = item.fontSize;
    }
    _mergeKey = null;
    notifyListeners();
  }

  /// The topmost item at [point], or else the nearest one that is not more than [slop] points away.
  PlacedItem? itemAt(int page, Offset point, {double slop = 0}) {
    final onPage = items.reversed.where((item) => item.page == page);
    return onPage.where((item) => item.rect.contains(point)).firstOrNull ??
        _nearest(onPage.where((item) => item.rect.inflate(slop).contains(point)), point);
  }

  static PlacedItem? _nearest(Iterable<PlacedItem> items, Offset point) {
    PlacedItem? nearest;
    var shortest = double.infinity;
    for (final item in items) {
      final Rect(:left, :top, :right, :bottom) = item.rect;
      final distance =
          (point - Offset(point.dx.clamp(left, right), point.dy.clamp(top, bottom))).distanceSquared;
      if (distance >= shortest) continue;
      nearest = item;
      shortest = distance;
    }
    return nearest;
  }

  /// Uses the chosen tool at [point]. Ticks and crosses stay chosen, as a form
  /// often needs several. [today] is the text for the date tool.
  void placeAt(int page, Offset point, {String today = ''}) {
    final item = _made(page, point, today);
    if (item != null) _put(item, isSelected: item is! MarkItem);
  }

  /// Uses the chosen tool without a finger, with [point] in the middle of what is placed. That is then selected, so that
  /// it can be moved.
  void placeAround(int page, Offset point, {String today = ''}) {
    final made = _made(page, point, today);
    if (made == null) return;
    var item = _inside(made.movedTo(point - made.size.center(Offset.zero)));
    // A second one goes below the first, instead of covering it. At the end of the page there is no more room.
    for (var i = 0; i < 40 && items.any((other) => _isAt(other, item)); i++) {
      item = _inside(item.movedTo(item.position + const Offset(0, 24)));
    }
    _put(item, isSelected: true);
  }

  void _put(PlacedItem item, {required bool isSelected}) {
    if (_tool == SignTool.text) {
      _editingId = item.id;
      wantsKeyboard = true;
    }
    if (isSelected) {
      _tool = null;
      _selectedId = item.id;
    }
    _add(item, mergeKey: item is TextItem ? 'item ${item.id}' : null);
  }

  static bool _isAt(PlacedItem a, PlacedItem b) =>
      a.page == b.page && (a.rect.centerLeft - b.rect.centerLeft).distance < 4;

  /// What the chosen tool puts at [point].
  PlacedItem? _made(int page, Offset point, String today) {
    final limit = pageSize(page);
    switch (_tool) {
      case null:
        return null;
      case SignTool.tick || SignTool.cross:
        final side = min(14.0, limit.shortestSide);
        return MarkItem(
          id: _nextId++,
          page: page,
          position: point - Offset(side / 2, side / 2),
          mark: _tool == SignTool.tick ? Mark.tick : Mark.cross,
          side: side,
          ink: _ink,
        );
      case SignTool.text || SignTool.date:
        final item = TextItem(
          id: _nextId++,
          page: page,
          position: point,
          text: _tool == SignTool.date ? today : '',
          fontSize: _fontSize,
          ink: _ink,
          maxWidth: limit.width,
          isDate: _tool == SignTool.date,
        ).madeToFit(limit);
        return item.movedTo(point - Offset(TextItem.padding, item.size.height / 2));
      case SignTool.signature:
        final art = _signature;
        if (art == null) return null;
        final item = SignatureItem(
          id: _nextId++,
          page: page,
          position: Offset.zero,
          art: art,
          width: 1,
        ).resizedTo(_signatureSize(art), Size(limit.width * 0.8, min(60, limit.height * 0.8)));
        return item.movedTo(point - item.size.center(Offset.zero));
    }
  }

  static Size _signatureSize(SignatureArt art) => Size(150, min(150 / art.size.aspectRatio, 60));

  void _add(PlacedItem item, {String? mergeKey}) => _setItems([...items, _inside(item)], mergeKey: mergeKey);

  void _setItems(List<PlacedItem> next, {String? mergeKey}) => _change(
    SignContent(items: List.unmodifiable(next), texts: _content.texts, checks: _content.checks),
    mergeKey: mergeKey,
  );

  void _replace(PlacedItem item, {String? mergeKey}) =>
      _setItems([for (final old in items) old.id == item.id ? item : old], mergeKey: mergeKey);

  bool _fits(PlacedItem item) => item.fitsOn(pageSize(item.page));

  /// Moves [item] back onto its page where it sticks out.
  PlacedItem _inside(PlacedItem item) {
    final limit = pageSize(item.page);
    final size = item.size;
    return item.movedTo(
      Offset(
        item.position.dx.clamp(0, max(0, limit.width - size.width)),
        item.position.dy.clamp(0, max(0, limit.height - size.height)),
      ),
    );
  }

  /// Moves the selected item on its page. Moves one after another are undone together, until [endGesture].
  void moveSelectedTo(Offset position) {
    final item = selected;
    if (item == null) return;
    _replace(_inside(item.movedTo(position)), mergeKey: 'move ${item.id}');
  }

  void resizeSelectedTo(Size wanted) {
    final item = selected;
    if (item == null) return;
    final limit = pageSize(item.page);
    final resized = item.resizedTo(
      wanted,
      Size(limit.width - item.position.dx, limit.height - item.position.dy),
    );
    if (!_fits(resized)) return;
    _replace(_inside(resized), mergeKey: 'resize ${item.id}');
  }

  /// Makes the selected item one step larger, or smaller when [step] is -1. A text changes the size of its letters.
  void growSelected(int step) {
    final item = selected;
    if (item == null) return;
    if (item is TextItem) return setFontSize(item.fontSize + step);
    final wider = centimetre * step * (item is SignatureItem ? 0.5 : 0.1);
    final grown = item.resizedTo(Size(item.size.width + wider, 0), pageSize(item.page));
    _replace(_inside(grown), mergeKey: 'resize ${item.id}');
  }

  void endGesture() => _mergeKey = null;

  // Other pages

  int? _carriedId;

  /// Whether a finger carries [item] over the pages. It is on none of them meanwhile.
  bool isCarried(PlacedItem item) => item.id == _carriedId && item.id == _selectedId;

  /// [item] as it would be on [page].
  PlacedItem onPage(PlacedItem item, int page) => item.onPage(page, pageSize(page));

  void pickUp() {
    _carriedId = _selectedId;
    notifyListeners();
  }

  /// Puts the carried item down where [item] is, but inside its page.
  void putDown(PlacedItem item) {
    _carriedId = null;
    _moveSelected(_inside(item));
  }

  /// Moves the selected item to the same place on [page].
  void moveSelectedToPage(int page) {
    final item = selected;
    if (item != null) _moveSelected(_inSamePlace(item, page));
  }

  /// One step to undo. On another page it goes on top of what is there.
  void _moveSelected(PlacedItem item) {
    final last = itemById(item.id);
    if (last == null) return notifyListeners();
    final isThere = item.page == last.page && (item.position - last.position).distance < 0.01;
    if (isThere) return notifyListeners();
    item.page == last.page
        ? _replace(item)
        : _setItems([...items.where((other) => other.id != item.id), item]);
  }

  PlacedItem _inSamePlace(PlacedItem item, int page, {int? id}) {
    final (from, to) = (pageSize(item.page), pageSize(page));
    final moved = item.onPage(page, to, id: id);
    return moved.movedTo(samePlace(item.rect, from, moved.size, to));
  }

  /// Puts copies of the selected item in the same place on [pages], as one step to undo. Returns how many, without the
  /// pages that have it there already.
  int repeatSelected(Iterable<int> pages) {
    final item = selected;
    if (item == null) return 0;
    final there = <int, List<PlacedItem>>{};
    for (final other in items) {
      (there[other.page] ??= []).add(other);
    }
    final copies = <PlacedItem>[];
    for (final page in pages) {
      final copy = _inSamePlace(item, page, id: _nextId);
      if (there[page]?.any((other) => _isSame(copy, other)) ?? false) continue;
      _nextId++;
      copies.add(copy);
    }
    if (copies.isNotEmpty) _setItems([...items, ...copies]);
    return copies.length;
  }

  /// Whether two items on a page would lie on top of each other. A signature may have got another colour since.
  static bool _isSame(PlacedItem a, PlacedItem b) {
    final isAlike = switch ((a, b)) {
      (TextItem(:final text), final TextItem b) => text == b.text,
      (MarkItem(:final mark), final MarkItem b) => mark == b.mark,
      (SignatureItem(), SignatureItem()) => true,
      _ => false,
    };
    const near = 4.0;
    return isAlike &&
        (a.rect.topLeft - b.rect.topLeft).distance < near &&
        (a.rect.bottomRight - b.rect.bottomRight).distance < near;
  }

  void deleteSelected() {
    final id = _selectedId;
    if (id == null) return;
    _selectedId = null;
    _editingId = null;
    _setItems([...items.where((item) => item.id != id)]);
  }

  void startEditing(int id) {
    if (itemById(id) is! TextItem) return;
    select(id);
    _editingId = id;
    wantsKeyboard = true;
    notifyListeners();
  }

  /// Whether the page has room for [text] in the item being edited.
  bool hasRoomFor(String text) {
    final item = editing;
    return item == null || _fits(item.copyWith(text: text));
  }

  /// Text grows away from where it starts: to the left for Dhivehi and Arabic.
  static TextItem _keepStart(TextItem old, TextItem changed) => directionOf(changed.text) == TextDirection.rtl
      ? changed.movedTo(changed.position + Offset(old.size.width - changed.size.width, 0))
      : changed;

  void editText(String text) {
    final item = editing;
    if (item == null || text == item.text) return;
    _replace(_inside(_keepStart(item, item.copyWith(text: text))), mergeKey: 'item ${item.id}');
  }

  /// What is in the field or the text that is being typed in. Null when there is none.
  String? get typedText => switch ((editing, activeField)) {
    (final item?, _) => item.text,
    (_, final field?) when field.kind == PdfFieldKind.text => textOf(field),
    _ => null,
  };

  /// Puts [text] in the place of [typedText], as a step of its own to undo. Changes nothing and returns false when there
  /// is no room for all of it.
  bool typeInstead(String text) {
    endGesture();
    if (editing != null) {
      if (!hasRoomFor(text)) return false;
      editText(text);
    } else if (activeField case final field? when field.kind == PdfFieldKind.text) {
      // Only some fields have more than one line.
      final fitting = field.isMultiline ? text : text.replaceAll(RegExp(r'\s*\n\s*'), ' ');
      final longest = field.maxLength ?? 0;
      if (longest > 0 && fitting.characters.length > longest) return false;
      setText(field, fitting);
    }
    endGesture();
    return true;
  }

  void finishEditing() {
    _finishEditing();
    notifyListeners();
  }

  /// A text left empty is removed, and leaves no trace in the history when it
  /// was only just placed.
  void _finishEditing() {
    final item = editing;
    _editingId = null;
    if (item != null && item.text.trim().isEmpty) {
      _selectedId = null;
      _setItems([...items.where((other) => other.id != item.id)], mergeKey: 'item ${item.id}');
    }
    _mergeKey = null;
  }

  /// Call when the system's fonts change, which changes the size of text.
  void fontsChanged() {
    TextItem.fontGeneration++;
    notifyListeners();
  }
}
