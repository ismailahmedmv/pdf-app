import 'dart:convert';
import 'dart:typed_data';

import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/files/file_service.dart';
import 'package:flutter/widgets.dart' show Rect;

typedef ArrangeCall = ({List<PdfFile> sources, List<PagePick> pages, bool keepDocument});

class FakePdfEditor implements PdfEditor {
  @override
  dynamic noSuchMethod(Invocation invocation) => throw UnimplementedError('${invocation.memberName}');

  FakePdfEditor(this.result);

  /// What [arrange] returns.
  final Uint8List result;
  final calls = <ArrangeCall>[];
  final signed = <String>{};
  final locked = <String>{};
  final limited = <String>{};
  List<PdfField> fields = const [];
  Object? error;

  @override
  Future<PdfFacts> inspect(PdfFile file) async => PdfFacts(
    pageCount: 1,
    isEncrypted: file.password != null,
    certificateSignatures: signed.contains(file.name) ? 1 : 0,
    allowsArranging: !locked.contains(file.name),
    allowsFilling: true,
    allowsCopying: !limited.contains(file.name),
  );

  @override
  Future<Uint8List> arrange({
    required List<PdfFile> sources,
    required List<PagePick> pages,
    bool keepDocument = true,
  }) async {
    if (error case final error?) throw error;
    calls.add((sources: sources, pages: pages, keepDocument: keepDocument));
    return result;
  }

  @override
  Future<Uint8List> pictureToPdf(
    RgbaPicture picture, {
    required double width,
    required double height,
  }) async => emptyPdf(width, height);

  @override
  Future<List<PdfField>> readFields(PdfFile file) async => fields;

  @override
  Future<Uint8List> fill(
    PdfFile file, {
    List<FieldValue> values = const [],
    List<PictureStamp> stamps = const [],
  }) => throw UnimplementedError();
}

class FakeFileService extends FileService {
  FakeFileService();
  @override
  bool canShare = true;
  List<PdfFile> picked = const [];
  final saved = <PdfFile>[];
  final shared = <PdfFile>[];
  bool cancelsSaving = false;

  @override
  Future<List<PdfFile>> pickPdfs({bool allowMultiple = true}) async => picked;
  @override
  Future<List<PdfFile>> pickPictures() async => picked;
  @override
  Future<bool> saveCopy(PdfFile file) async {
    if (!cancelsSaving) saved.add(file);
    return !cancelsSaving;
  }

  @override
  Future<void> share(PdfFile file, {Rect? origin}) async => shared.add(file);
}

/// A PDF with [pageCount] blank pages.
Uint8List emptyPdf(double width, double height, {int pageCount = 1}) {
  final kids = [for (var i = 0; i < pageCount; i++) '${i + 3} 0 R'].join(' ');
  final objects = [
    '<</Type/Catalog/Pages 2 0 R>>',
    '<</Type/Pages/Count $pageCount/Kids[$kids]>>',
    for (var i = 0; i < pageCount; i++) '<</Type/Page/Parent 2 0 R/MediaBox[0 0 $width $height]>>',
  ];
  final text = StringBuffer('%PDF-1.4\n');
  final offsets = <int>[];
  for (final (i, object) in objects.indexed) {
    offsets.add(text.length);
    text.write('${i + 1} 0 obj$object endobj\n');
  }
  final table = text.length;
  text.write('xref\n0 ${objects.length + 1}\n0000000000 65535 f \n');
  for (final offset in offsets) {
    text.write('${'$offset'.padLeft(10, '0')} 00000 n \n');
  }
  text.write('trailer<</Size ${objects.length + 1}/Root 1 0 R>>\nstartxref\n$table\n%%EOF');
  return ascii.encode(text.toString());
}
