import 'dart:typed_data';
import 'dart:ui' show Rect;

import 'package:flutter/foundation.dart' show debugPrint;

import '../core/pdf_file.dart';
import 'pdf_editor.dart';

/// Sends a request made for `runEngineRequest` to where PDFium lives, and returns the answer.
typedef EngineRunner = Future<Map<Object?, Object?>> Function(String method, Map<String, Object?> request);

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
      allowsFilling: facts['allowsFilling']! as bool,
      allowsPrinting: facts['allowsPrinting']! as bool,
      allowsCopying: facts['allowsCopying']! as bool,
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
  Future<Uint8List> pictureToPdf(RgbaPicture picture, {required double width, required double height}) =>
      _ask('pictureToPdf', {'picture': _picture(picture), 'width': width, 'height': height});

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
  }) => _ask('fill', {
    'file': _file(file),
    'values': [
      for (final value in values) [value.fieldId, value.text, value.isChecked],
    ],
    'stamps': [
      for (final PictureStamp(:page, :rect, :picture) in stamps)
        [
          page,
          [rect.left, rect.top, rect.width, rect.height],
          _picture(picture),
        ],
    ],
  });

  Future<T> _ask<T>(String method, Map<String, Object?> request) async {
    final Map<Object?, Object?> answer;
    try {
      answer = await _run(method, request);
    } catch (error) {
      debugPrint('$method failed: $error');
      throw const PdfEditException('Something went wrong while working on this PDF.');
    }
    final error = answer['error'];
    if (error != null) throw PdfEditException(error as String, fieldId: answer['fieldId'] as String?);
    return answer['value'] as T;
  }

  static Map<String, Object?> _file(PdfFile file) => {'bytes': file.bytes, 'password': file.password};

  static Map<String, Object?> _picture(RgbaPicture picture) => {
    'pixels': picture.pixels,
    'width': picture.width,
    'height': picture.height,
  };

  static PdfField _field(Map<Object?, Object?> field) {
    final [left, top, width, height] = [
      for (final value in field['rect']! as List) (value! as num).toDouble(),
    ];
    final maxLength = field['maxLength'];
    return PdfField(
      id: field['id']! as String,
      name: field['name']! as String,
      kind: PdfFieldKind.values.byName(field['kind']! as String),
      page: _int(field['page']),
      rect: Rect.fromLTWH(left, top, width, height),
      value: field['value']! as String,
      isChecked: field['isChecked']! as bool,
      tickValue: field['tickValue']! as String,
      options: [for (final option in field['options']! as List) option! as String],
      isReadOnly: field['isReadOnly']! as bool,
      isMultiline: field['isMultiline']! as bool,
      maxLength: maxLength == null ? null : _int(maxLength),
    );
  }

  /// Whole numbers arrive from a web worker as doubles.
  static int _int(Object? value) => (value! as num).toInt();
}
