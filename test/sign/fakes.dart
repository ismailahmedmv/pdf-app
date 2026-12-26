import 'dart:async';
import 'dart:typed_data';
import 'dart:ui';

import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/files/file_service.dart';

/// Remembers what it was asked to fill in, and returns the file unchanged.
class FakeEditor implements PdfEditor {
  @override
  dynamic noSuchMethod(Invocation invocation) => throw UnimplementedError('${invocation.memberName}');

  FakeEditor({this.fields = const [], this.allowsFilling = true, this.certificateSignatures = 0});

  final List<PdfField> fields;
  final bool allowsFilling;
  final int certificateSignatures;
  bool fails = false;
  String? failingField;

  /// Holds up [fill] until it completes.
  Completer<void>? waits;
  PdfFile? filledFile;
  List<FieldValue> values = [];
  List<PictureStamp> stamps = [];

  @override
  Future<PdfFacts> inspect(PdfFile file) async => PdfFacts(
    pageCount: 1,
    isEncrypted: false,
    certificateSignatures: certificateSignatures,
    allowsArranging: true,
    allowsFilling: allowsFilling,
  );

  @override
  Future<List<PdfField>> readFields(PdfFile file) async => fields;

  @override
  Future<Uint8List> fill(
    PdfFile file, {
    List<FieldValue> values = const [],
    List<PictureStamp> stamps = const [],
  }) async {
    await waits?.future;
    if (fails) throw PdfEditException('That does not fit.', fieldIds: [?failingField]);
    final unshown = [
      for (final value in values)
        if (value.text?.runes.any((rune) => rune > 0xff) ?? false) value.fieldId,
    ];
    if (unshown.isNotEmpty) {
      throw PdfEditException(
        'The field cannot show these letters.',
        reason: PdfEditReason.letters,
        fieldIds: unshown,
      );
    }
    filledFile = file;
    this.values = values;
    this.stamps = stamps;
    return file.bytes;
  }

  @override
  Future<Uint8List> arrange({
    required List<PdfFile> sources,
    required List<PagePick> pages,
    bool keepDocument = true,
  }) => throw UnimplementedError();

  @override
  Future<Uint8List> pictureToPdf(RgbaPicture picture, {required double width, required double height}) =>
      throw UnimplementedError();
}

class FakeFiles extends FileService {
  @override
  bool canShare = true;
  PdfFile? saved;
  PdfFile? shared;
  bool cancels = false;
  List<PdfFile> pictures = [];

  @override
  Future<bool> saveCopy(PdfFile file) async {
    if (cancels) return false;
    saved = file;
    return true;
  }

  @override
  Future<void> share(PdfFile file, {Rect? origin}) async => shared = file;

  @override
  Future<List<PdfFile>> pickPictures() async => pictures;
}

/// The two real fields of `form.pdf`, and some that it does not have.
const formFields = [
  PdfField(
    id: 'name',
    name: 'name',
    kind: PdfFieldKind.text,
    page: 0,
    rect: Rect.fromLTWH(72, 135.9, 250, 26),
    maxLength: 20,
  ),
  PdfField(
    id: 'ok',
    name: 'ok',
    kind: PdfFieldKind.checkBox,
    page: 0,
    rect: Rect.fromLTWH(72, 181.9, 20, 20),
  ),
  PdfField(
    id: 'yes',
    name: 'choice',
    kind: PdfFieldKind.radioButton,
    page: 0,
    rect: Rect.fromLTWH(72, 240, 16, 16),
  ),
  PdfField(
    id: 'no',
    name: 'choice',
    kind: PdfFieldKind.radioButton,
    page: 0,
    rect: Rect.fromLTWH(172, 240, 16, 16),
    isChecked: true,
  ),
  PdfField(
    id: 'island',
    name: 'Island',
    kind: PdfFieldKind.comboBox,
    page: 0,
    rect: Rect.fromLTWH(72, 280, 160, 22),
    value: 'Malé',
    options: ['Malé', 'Addu', 'Fuvahmulah'],
  ),
  PdfField(
    id: 'notes',
    name: 'Notes',
    kind: PdfFieldKind.text,
    page: 0,
    rect: Rect.fromLTWH(72, 320, 300, 80),
    isMultiline: true,
  ),
  PdfField(
    id: 'locked',
    name: 'Reference',
    kind: PdfFieldKind.text,
    page: 0,
    rect: Rect.fromLTWH(400, 135.9, 120, 26),
    isReadOnly: true,
  ),
];
