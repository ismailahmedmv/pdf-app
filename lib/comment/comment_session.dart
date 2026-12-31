import 'dart:async';

import 'package:flutter/widgets.dart';

import '../core/pdf_file.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../words/words.dart';
import '../workspace/tool_work.dart';
import 'comment_draft.dart';
import 'comment_look.dart';
import 'file_comments.dart';

/// The comments in a file with everything the person has done to them. Nothing of that is in the file until [finish].
class CommentSession extends ChangeNotifier implements ToolWork {
  CommentSession(this._file, {required this.pageCount, required this.onProblem});

  final PdfFile _file;
  final int pageCount;

  /// Gets a sentence for the person when [finish] did not work.
  final void Function(String message) onProblem;

  List<PdfComment> _inFile = const [];
  bool _isFileRead = false;
  final _reading = Completer<void>();
  CommentChanges _now = (added: const [], texts: const {}, removed: const {});
  final _before = <CommentChanges>[];
  final _after = <CommentChanges>[];
  int _lastId = 0;

  /// All comments, in the order in which they are drawn. New ones have an id that starts with 'new'.
  List<PdfComment> comments = const [];

  /// Those that are not yet in the file, so the pages do not show them.
  List<PdfComment> get added => _now.added;

  /// The ids of those that the pages still show.
  Set<String> get removed => _now.removed;

  /// Those in the file, once they are read.
  void addFromFile(List<PdfComment> comments) {
    _inFile = comments;
    _isFileRead = true;
    endReading();
    _now = _withKnownComments(_now);
    for (final steps in [_before, _after]) {
      steps.setAll(0, [for (final step in steps) _withKnownComments(step)]);
    }
    _update();
  }

  /// Nothing more comes from the file, also when its comments could not be read.
  void endReading() {
    if (!_reading.isCompleted) _reading.complete();
  }

  // What the next one is like

  CommentKind _kind = CommentKind.note;
  CommentKind get kind => _kind;
  set kind(CommentKind kind) {
    finishWriting();
    _kind = kind;
    _growing = null;
    _isRubbing = false;
    choose(null);
  }

  final _colors = {
    CommentKind.highlight: lightColors.first,
    CommentKind.note: lightColors.first,
    CommentKind.underline: inkColors[1],
    CommentKind.strikeThrough: inkColors[0],
    CommentKind.drawing: inkColors[0],
  };

  /// The colours are those of the chosen comment, if there is one.
  CommentKind get shownKind => chosen?.kind ?? _kind;
  int get color => chosen?.color ?? _colors[_kind]!;
  bool get canChooseColor => chosen == null || canRedraw(chosen!);

  /// Gives the chosen comment another colour, or else the next ones.
  set color(int color) {
    final chosen = this.chosen;
    if (chosen == null) {
      _colors[_kind] = color;
      notifyListeners();
    } else if (canChooseColor && chosen.color != color) {
      _choice = _redraw(chosen, chosen.copyAs(_newId(), color: color));
      notifyListeners();
    }
  }

  double _lineWidth = 3;
  double get lineWidth => _lineWidth;

  /// Is about the next lines, so the chosen comment is let go.
  set lineWidth(double width) {
    _lineWidth = width;
    _isRubbing = false;
    choose(null);
  }

  /// Whether a drag takes lines away instead of drawing them.
  bool get isRubbing => _isRubbing;
  bool _isRubbing = false;
  set isRubbing(bool isRubbing) {
    _isRubbing = isRubbing;
    choose(null);
  }

  // The chosen one

  String? _choice;
  bool _isOpen = false;
  PdfComment? get chosen =>
      _choice == null ? null : comments.where((comment) => comment.id == _choice).firstOrNull;

  /// The chosen comment while its text is shown.
  PdfComment? get open => _isOpen && writing == null ? chosen : null;

  /// Chooses [comment], and shows its text when [opens].
  void choose(PdfComment? comment, {bool opens = false}) {
    finishWriting();
    _choice = comment?.id;
    _isOpen = comment != null && opens;
    notifyListeners();
  }

  /// Goes on with the chosen comment, but without its text.
  void close() {
    _isOpen = false;
    notifyListeners();
  }

  // Changes

  String _newId() => 'new ${++_lastId}';

  void _change({
    List<PdfComment>? added,
    Map<String, String>? texts,
    Set<String>? removed,
    bool joins = false,
  }) {
    if (!joins) _before.add(_now);
    _after.clear();
    _now = (added: added ?? _now.added, texts: texts ?? _now.texts, removed: removed ?? _now.removed);
    _update();
  }

  void _update() {
    final gone = {..._now.removed};
    for (final id in _now.removed) {
      final comment = _inFile.where((comment) => comment.id == id).firstOrNull;
      // The answers go with the comment.
      if (comment != null) gone.addAll(answersTo(comment, _inFile).map((answer) => answer.id));
    }
    comments = [
      for (final comment in _inFile)
        if (!gone.contains(comment.id))
          _now.texts.containsKey(comment.id) ? comment.withText(_now.texts[comment.id]!) : comment,
      ..._now.added,
    ];
    if (chosen == null) {
      _choice = null;
      _isOpen = false;
    }
    notifyListeners();
  }

  static bool isNew(PdfComment comment) => comment.id.startsWith('new');

  /// Marks the text in [lines], which has one box for each line of text.
  void addMark(int page, List<Rect> lines) {
    if (lines.isEmpty) return;
    choose(null);
    _change(added: [..._now.added, markOn(page, lines).copyAs(_newId())]);
  }

  /// A mark as it would be added.
  PdfComment markOn(int page, List<Rect> lines) =>
      PdfComment(page: page, kind: _kind, rect: lines.first, lines: lines, color: _colors[_kind]!);

  /// The drawing that the next line can join.
  String? _growing;
  bool isGrowing(PdfComment comment) => comment.id == _growing;

  /// Lines this close to each other, in points, are one drawing.
  static const _together = 40.0;

  void addStroke(int page, List<Offset> points) {
    choose(null);
    final last = _now.added.lastOrNull;
    final stroke = strokeOn(page, points);
    final isPart =
        last != null &&
        last.id == _growing &&
        last.page == page &&
        last.color == stroke.color &&
        last.strokeWidth == stroke.strokeWidth &&
        last.bounds.inflate(_together).overlaps(stroke.bounds);
    if (isPart) {
      final others = _now.added.sublist(0, _now.added.length - 1);
      _change(
        added: [
          ...others,
          last.copyAs(last.id, strokes: [...last.strokes, points]),
        ],
      );
    } else {
      final id = _growing = _newId();
      _change(added: [..._now.added, stroke.copyAs(id)]);
    }
  }

  /// A line as it would be added.
  PdfComment strokeOn(int page, List<Offset> points) => PdfComment(
    page: page,
    kind: CommentKind.drawing,
    rect: Rect.fromPoints(points.first, points.first),
    strokes: [points],
    color: _colors[CommentKind.drawing]!,
    strokeWidth: lineWidth,
  );

  /// Whether a new comment can take the place of [comment] without losing what someone else has put in it.
  bool canRedraw(PdfComment comment) =>
      isNew(comment) ||
      comment.kind != CommentKind.other &&
          comment.author.isEmpty &&
          comment.canRemove &&
          comment.canChangeText &&
          answersTo(comment, _inFile).isEmpty;

  /// Puts [next] in the place of [comment], or nothing. Returns the id of the new one.
  String? _redraw(PdfComment comment, PdfComment? next, {bool joins = false}) {
    if (isNew(comment)) {
      final same = next?.copyAs(comment.id);
      _change(
        added: [
          for (final other in _now.added)
            if (other.id != comment.id) other else ?same,
        ],
        joins: joins,
      );
      return same?.id;
    }
    _change(added: [..._now.added, ?next], removed: {..._now.removed, comment.id}, joins: joins);
    return next?.id;
  }

  bool _hasRubbed = false;

  /// From here on, [rubAt] is one step to undo.
  void startRubbing() => _hasRubbed = false;

  /// Takes away the lines of the person's own drawings within [reach] points of [point].
  void rubAt(int page, Offset point, double reach) {
    _growing = null;
    for (final drawing in [...comments]) {
      if (drawing.page != page || drawing.kind != CommentKind.drawing || !canRedraw(drawing)) continue;
      final left = [
        for (final stroke in drawing.strokes)
          if (distanceToStroke(stroke, point, drawing.strokeWidth) > reach) stroke,
      ];
      if (left.length == drawing.strokes.length) continue;
      _redraw(drawing, left.isEmpty ? null : drawing.copyAs(_newId(), strokes: left), joins: _hasRubbed);
      _hasRubbed = true;
    }
  }

  void delete(PdfComment comment) {
    _writing = null;
    if (isNew(comment)) {
      _redraw(comment, null);
    } else {
      final texts = {..._now.texts}..remove(comment.id);
      _change(texts: texts, removed: {..._now.removed, comment.id});
    }
  }

  // Writing

  PdfComment? _writing;
  String _written = '';

  /// The comment whose text is being written. One without an id is a new note.
  PdfComment? get writing => _writing;
  String get written => _written;

  /// How large a note is on the page, in points.
  static const noteSize = 24.0;

  void startNote(int page, Rect place) => _startWriting(
    PdfComment(page: page, kind: CommentKind.note, rect: place, color: _colors[CommentKind.note]!),
  );

  void startWriting(PdfComment comment) {
    _startWriting(comment);
    _choice = comment.id;
  }

  void _startWriting(PdfComment comment) {
    finishWriting();
    _choice = null;
    _isOpen = false;
    _writing = comment;
    _written = comment.text;
    notifyListeners();
  }

  void write(String text) {
    final had = _hasWritten;
    _written = text;
    if (_hasWritten != had) notifyListeners();
  }

  /// Whether there is anything to keep. A note without words says nothing.
  bool get _hasWritten =>
      _writing != null &&
      _written.trim() != _writing!.text.trim() &&
      (_written.trim().isNotEmpty || _writing!.kind != CommentKind.note);

  void cancelWriting() {
    _writing = null;
    choose(null);
  }

  /// Keeps what was written. Whatever the person does next, their words are not lost.
  void finishWriting() {
    if (_writing == null) return;
    final next = _hasWritten ? _withWords(_newId()) : null;
    _writing = null;
    if (next == null) {
      notifyListeners();
    } else {
      _change(added: next.added, texts: next.texts);
    }
  }

  /// All changes, with the words that are being written. A new note gets [newId].
  CommentChanges _withWords(String newId) {
    final (:added, :texts, :removed) = _now;
    final comment = _writing;
    if (comment == null || !_hasWritten) return _now;
    final text = _written.trim();
    if (comment.id.isEmpty) {
      return (added: [...added, comment.copyAs(newId).withText(text)], texts: texts, removed: removed);
    }
    if (!isNew(comment)) return (added: added, texts: {...texts, comment.id: text}, removed: removed);
    return (
      added: [for (final other in added) other.id == comment.id ? other.withText(text) : other],
      texts: texts,
      removed: removed,
    );
  }

  // Undo and finish

  @override
  bool get canUndo => _before.isNotEmpty || _hasWritten;
  @override
  bool get canRedo => _after.isNotEmpty && !_hasWritten;

  @override
  void undo() {
    finishWriting();
    _step(_before, _after);
  }

  @override
  void redo() {
    finishWriting();
    _step(_after, _before);
  }

  void _step(List<CommentChanges> from, List<CommentChanges> to) {
    if (from.isEmpty) return;
    to.add(_now);
    _now = from.removeLast();
    _update();
  }

  @override
  bool get hasChanges =>
      _now.added.isNotEmpty || _now.texts.isNotEmpty || _now.removed.isNotEmpty || _hasWritten;

  @override
  String get change => 'commented';

  @override
  Future<PdfFile?> finish() async {
    finishWriting();
    try {
      final bytes = await pdfEditor.changeComments(
        _file,
        added: _now.added,
        texts: _now.texts,
        removed: _now.removed,
      );
      return _file.copyWith(bytes: bytes);
    } on PdfEditException catch (problem) {
      onProblem(currentWords.commentsStillHere(currentWords.problem(problem)));
      return null;
    }
  }

  // Unfinished work

  @override
  ToolDraft? get draft {
    if (!hasChanges) return null;
    final writing = _hasWritten ? _writing : null;
    // A new note has no id yet.
    const newId = 'new';
    return (
      content: {
        ...writeCommentDraft(_withWords(newId), inFile: _inFile),
        if (writing != null) 'writing': writing.id.isEmpty ? newId : writing.id,
      },
      files: const [],
    );
  }

  @override
  Future<void> goOnWith(ToolDraft draft) async {
    if (needsCommentsInFile(draft.content)) await _reading.future;
    if (_isClosed) return;
    final (:added, :texts, :removed) = _withKnownComments(
      readCommentDraft(draft.content, pageCount: pageCount, inFile: _inFile),
    );
    if (added.isEmpty && texts.isEmpty && removed.isEmpty) return;
    final ids = <Object?, String>{};
    _change(
      added: [for (final comment in added) comment.copyAs(ids[comment.id] = _newId())],
      texts: texts,
      removed: removed,
    );
    final id = draft.content['writing'];
    // Not there while the comments in the file are not read. Then the words are in it all the same.
    final writing = comments.where((comment) => comment.id == (ids[id] ?? id)).firstOrNull;
    if (writing != null) startWriting(writing);
  }

  bool _isClosed = false;

  @override
  void dispose() {
    _isClosed = true;
    endReading();
    super.dispose();
  }

  /// Without the changes from a draft to comments that the file does not have, or that cannot be changed. All of them
  /// stay until the comments are read.
  CommentChanges _withKnownComments(CommentChanges changes) {
    if (!_isFileRead) return changes;
    final canChange = {
      for (final comment in _inFile)
        if (comment.canChangeText) comment.id,
    };
    final canRemove = {
      for (final comment in _inFile)
        if (comment.canRemove) comment.id,
    };
    return (
      added: changes.added,
      texts: {
        for (final MapEntry(:key, :value) in changes.texts.entries)
          if (canChange.contains(key)) key: value,
      },
      removed: changes.removed.intersection(canRemove),
    );
  }
}
