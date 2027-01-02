import 'dart:typed_data';
import 'dart:ui' show Offset, Rect, Size;

import 'package:flutter/foundation.dart' show debugPrint;

import '../core/pdf_file.dart';
import 'pdf_editor.dart';

/// Sends a request made for `runEngineRequest` to where PDFium lives, and returns the answer.
typedef EngineRunner = Future<Map<Object?, Object?>> Function(String method, Map<String, Object?> request);

/// Names a file without sending it. Nobody writes to the bytes of an open file, so the same ones are the same file.
final _fileNumbers = Expando<int>('files');
int _lastNumber = 0;

/// The file whose bytes the engine got last to keep them.
int? _sent;

/// A [PdfEditor] on top of PDFium. The work itself is in the `pdfium` folder.
class PdfiumEditor implements PdfEditor {
  const PdfiumEditor(this._run);

  final EngineRunner _run;

  @override
  Future<PdfFacts> inspect(PdfFile file) async {
    final facts = await _ask<Map<Object?, Object?>>('inspect', {'file': _file(file)});
    return PdfFacts(
      pageCount: _int(facts['pageCount']),
      isEncrypted: facts['isEncrypted']! as bool,
      isDynamicForm: facts['isDynamicForm']! as bool,
      certificateSignatures: _int(facts['certificateSignatures']),
      allowsArranging: facts['allowsArranging']! as bool,
      allowsChanging: facts['allowsChanging']! as bool,
      allowsFilling: facts['allowsFilling']! as bool,
      allowsPrinting: facts['allowsPrinting']! as bool,
      allowsCopying: facts['allowsCopying']! as bool,
      allowsNewPassword: facts['allowsNewPassword']! as bool,
      allowsCommenting: facts['allowsCommenting']! as bool,
      limitsReaders: facts['limitsReaders']! as bool,
      needsPassword: facts['needsPassword']! as bool,
      damagedPages: [for (final page in facts['damagedPages']! as List) _int(page)],
      isIncomplete: facts['isIncomplete']! as bool,
    );
  }

  @override
  Future<Uint8List> arrange({
    required List<PdfFile> sources,
    required List<PagePick> pages,
    bool keepDocument = true,
  }) => _ask('arrange', {
    'sources': [for (final source in sources) _file(source)],
    'pages': [
      for (final PagePick(:source, :page, :quarterTurns) in pages) [source, page, quarterTurns],
    ],
    'keepDocument': keepDocument,
  });

  @override
  Future<Uint8List> copyForPrinter(PdfFile file) => _ask('copyForPrinter', {'file': _file(file)});

  @override
  Future<Uint8List> pictureToPdf(
    RgbaPicture picture, {
    required double width,
    required double height,
    Size? page,
  }) => _ask('pictureToPdf', {
    'picture': _picture(picture),
    'width': width,
    'height': height,
    'pageWidth': page?.width,
    'pageHeight': page?.height,
  });

  @override
  Future<List<PdfField>> readFields(PdfFile file) async {
    final fields = await _ask<List<Object?>>('readFields', {'file': _file(file)});
    return [for (final field in fields) _field(field! as Map)];
  }

  @override
  Future<Uint8List> fill(
    PdfFile file, {
    List<FieldValue> values = const [],
    List<PictureStamp> stamps = const [],
  }) {
    // Each picture is sent once, however many pages it goes on.
    final numbers = <RgbaPicture, int>{};
    for (final stamp in stamps) {
      numbers[stamp.picture] ??= numbers.length;
    }
    return _ask('fill', {
      'file': _file(file),
      'values': [
        for (final value in values) [value.fieldId, value.text, value.isChecked],
      ],
      'pictures': [for (final picture in numbers.keys) _picture(picture)],
      'stamps': [
        for (final PictureStamp(:page, :rect, :picture) in stamps) [page, _numbers(rect), numbers[picture]],
      ],
    });
  }

  @override
  Future<Uint8List> lockAnswers(PdfFile file) => _ask('lockAnswers', {'file': _file(file)});

  @override
  Future<List<PdfComment>> readComments(PdfFile file) async {
    final comments = await _ask<List<Object?>>('readComments', {'file': _file(file)});
    return [for (final comment in comments) _comment(comment! as Map)];
  }

  @override
  Future<Uint8List> changeComments(
    PdfFile file, {
    List<PdfComment> added = const [],
    Map<String, String> texts = const {},
    Set<String> removed = const {},
  }) => _ask('changeComments', {
    'file': _file(file),
    'added': [
      for (final comment in added)
        {
          'page': comment.page,
          'kind': comment.kind.name,
          'rect': _numbers(comment.rect),
          'lines': [for (final line in comment.lines) _numbers(line)],
          'strokes': [
            for (final stroke in comment.strokes)
              [
                for (final point in stroke) ...[point.dx, point.dy],
              ],
          ],
          'color': comment.color,
          'strokeWidth': comment.strokeWidth,
          'text': comment.text,
          'author': comment.author,
          'changedAt': comment.changedAt?.millisecondsSinceEpoch,
        },
    ],
    'texts': texts,
    'removed': [...removed],
  });

  @override
  Future<Uint8List> shrink(PdfFile file, PictureQuality quality) =>
      _ask('shrink', {'file': _file(file), 'quality': quality.name});

  @override
  Future<Uint8List> crop(PdfFile file, Map<int, Rect> areas) => _ask('crop', {
    'file': _file(file),
    'areas': [
      for (final MapEntry(key: page, value: area) in areas.entries) [page, _numbers(area)],
    ],
  });

  @override
  Future<PageItems> readPageItems(PdfFile file, int page) async {
    final items = await _ask<Map<Object?, Object?>>('readPageItems', {'page': page}, keptFile: file);
    return PageItems(
      canEdit: items['canEdit']! as bool,
      isScan: items['isScan']! as bool,
      lines: [for (final line in items['lines']! as List) _line(line! as Map)],
      pictures: [
        for (final picture in items['pictures']! as List)
          PictureOnPage(
            id: _int((picture! as Map)['id']),
            box: _rect(picture['box']),
            leavesWords: picture['leavesWords']! as bool,
          ),
      ],
    );
  }

  @override
  Future<Uint8List> editPages(PdfFile file, List<PageEdit> edits) => _ask('editPages', {
    'changes': [
      for (final PageEdit(:page, :removed, :added) in edits)
        [
          page,
          [...removed],
          [
            for (final stamp in added)
              [
                _numbers(stamp.rect),
                _picture(stamp.picture),
                if (stamp.line case final line?) _written(line, stamp.letters) else null,
              ],
          ],
        ],
    ],
  }, keptFile: file);

  @override
  Future<RgbaPicture> drawWithout(
    PdfFile file,
    int page,
    Set<int> ids, {
    required Rect area,
    required double scale,
  }) async {
    final picture = await _ask<Map<Object?, Object?>>('drawWithout', {
      'page': page,
      'ids': [...ids],
      'area': _numbers(area),
      'scale': scale,
    }, keptFile: file);
    return RgbaPicture(
      pixels: picture['pixels']! as Uint8List,
      width: _int(picture['width']),
      height: _int(picture['height']),
    );
  }

  @override
  Future<Uint8List> setPassword(PdfFile file, String? password, {bool onlyForThisApp = false}) =>
      _ask('setPassword', {'file': _file(file), 'password': password, 'onlyForThisApp': onlyForThisApp});

  /// Sends the bytes of [file] only when the engine does not have them. Edit asks for each page and each line, and a large
  /// file takes long to send.
  Future<Map<Object?, Object?>> _runOnKept(String method, Map<String, Object?> request, PdfFile file) async {
    final number = _fileNumbers[file.bytes] ??= ++_lastNumber;
    final sent = {
      ...request,
      'file': {'number': number, 'password': file.password},
    };
    if (_sent == number) {
      final answer = await _run(method, sent);
      // It lets go of them after a while, and also when it has to start again.
      if (answer['isFileGone'] != true) return answer;
    }
    _sent = number;
    return _run(method, {
      ...request,
      'file': {..._file(file), 'number': number},
    });
  }

  /// [keptFile] is for what comes again and again for the same file.
  Future<T> _ask<T>(String method, Map<String, Object?> request, {PdfFile? keptFile}) async {
    final Map<Object?, Object?> answer;
    try {
      answer = await (keptFile == null ? _run(method, request) : _runOnKept(method, request, keptFile));
    } catch (error) {
      debugPrint('$method failed: $error');
      throw const PdfEditException(PdfEditReason.unexpected);
    }
    final error = answer['error'];
    if (error != null) {
      final detail = answer['detail'];
      if (detail != null) debugPrint('$method failed: $detail');
      final page = answer['page'], limit = answer['limit'];
      throw PdfEditException(
        PdfEditReason.values.byName(error as String),
        page: page == null ? null : _int(page),
        field: answer['field'] as String?,
        limit: limit == null ? null : _int(limit),
        fieldIds: [for (final id in answer['fieldIds']! as List) id! as String],
      );
    }
    return answer['value'] as T;
  }

  static Map<String, Object?> _file(PdfFile file) => {'bytes': file.bytes, 'password': file.password};

  static Map<String, Object?> _picture(RgbaPicture picture) => {
    'pixels': picture.pixels,
    'width': picture.width,
    'height': picture.height,
  };

  static List<double> _numbers(Rect rect) => [rect.left, rect.top, rect.width, rect.height];

  static List<double> _doubles(Object? values) => [
    for (final value in values! as List) (value! as num).toDouble(),
  ];

  static Rect _rect(Object? values) {
    final [left, top, width, height] = _doubles(values);
    return Rect.fromLTWH(left, top, width, height);
  }

  static List<Offset> _points(List<double> values) => [
    for (var i = 0; i + 1 < values.length; i += 2) Offset(values[i], values[i + 1]),
  ];

  static PdfComment _comment(Map<Object?, Object?> comment) {
    final changedAt = comment['changedAt'];
    return PdfComment(
      id: comment['id']! as String,
      page: _int(comment['page']),
      kind: CommentKind.values.byName(comment['kind']! as String),
      rect: _rect(comment['rect']),
      lines: [for (final line in comment['lines']! as List) _rect(line)],
      strokes: [for (final stroke in comment['strokes']! as List) _points(_doubles(stroke))],
      color: _int(comment['color']),
      strokeWidth: (comment['strokeWidth']! as num).toDouble(),
      text: comment['text']! as String,
      author: comment['author']! as String,
      changedAt: changedAt == null ? null : DateTime.fromMillisecondsSinceEpoch(_int(changedAt)),
      answerTo: comment['answerTo']! as String,
      canChangeText: comment['canChangeText']! as bool,
      canRemove: comment['canRemove']! as bool,
    );
  }

  static Map<String, Object?> _written(PageLine line, List<PlacedLetter> letters) => {
    'text': line.text,
    'box': _numbers(line.box),
    'baseline': line.baseline,
    'size': line.size,
    'color': line.color,
    'isRightToLeft': line.isRightToLeft,
    'isRightAligned': line.isRightAligned,
    'isBold': line.isBold,
    'isItalic': line.isItalic,
    'family': line.family.name,
    'runs': [
      for (final (:start, :end, :look) in line.runs) [start, end, look.color, look.isBold, look.isItalic],
    ],
    'letters': [
      for (final (:text, :left, :right, :isRightToLeft) in letters) [text, left, right, isRightToLeft],
    ],
  };

  static PageLine _line(Map<Object?, Object?> line) => PageLine(
    ids: {for (final id in line['ids']! as List) _int(id)},
    text: line['text']! as String,
    box: _rect(line['box']),
    area: line['area'] == null ? null : _rect(line['area']),
    baseline: (line['baseline']! as num).toDouble(),
    size: (line['size']! as num).toDouble(),
    color: _int(line['color']),
    isRightToLeft: line['isRightToLeft']! as bool,
    isRightAligned: line['isRightAligned'] as bool?,
    isLevel: line['isLevel']! as bool,
    isBold: line['isBold']! as bool,
    isItalic: line['isItalic']! as bool,
    family: LetterFamily.values.byName(line['family']! as String),
    leavesWords: line['leavesWords']! as bool,
    runs: [
      for (final run in line['runs'] as List? ?? const [])
        if (run case [
          final num start,
          final num end,
          final num color,
          final bool isBold,
          final bool isItalic,
        ])
          (
            start: start.toInt(),
            end: end.toInt(),
            look: (color: color.toInt(), isBold: isBold, isItalic: isItalic),
          ),
    ],
  );

  static PdfField _field(Map<Object?, Object?> field) {
    final maxLength = field['maxLength'];
    return PdfField(
      id: field['id']! as String,
      name: field['name']! as String,
      kind: PdfFieldKind.values.byName(field['kind']! as String),
      page: _int(field['page']),
      rect: _rect(field['rect']),
      value: field['value']! as String,
      isChecked: field['isChecked']! as bool,
      tickValue: field['tickValue']! as String,
      options: [for (final option in field['options']! as List) option! as String],
      isReadOnly: field['isReadOnly']! as bool,
      isMultiline: field['isMultiline']! as bool,
      maxLength: maxLength == null ? null : _int(maxLength),
      fontSize: (field['fontSize'] as num?)?.toDouble(),
    );
  }

  /// Whole numbers arrive from a web worker as doubles.
  static int _int(Object? value) => (value! as num).toInt();
}
