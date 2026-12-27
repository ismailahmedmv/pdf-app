import 'dart:io';
import 'dart:async';
import 'dart:typed_data';
import 'dart:ui';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/sign/signature_art.dart';
import 'package:pdf_app/sign/signature_page.dart';
import 'package:pdf_app/sign/signature_store.dart';

import '../app_tester.dart';

/// Remembers what it was asked to fill in, and returns the file as it was.
class FakeEditor implements PdfEditor {
  @override
  dynamic noSuchMethod(Invocation invocation) => throw UnimplementedError('${invocation.memberName}');

  @override
  Future<List<PdfComment>> readComments(PdfFile file) async => const [];

  FakeEditor({this.fields = const [], this.allowsFilling = true, this.certificateSignatures = 0});

  final List<PdfField> fields;
  final bool allowsFilling;
  final int certificateSignatures;
  int timesRead = 0;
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
  Future<List<PdfField>> readFields(PdfFile file) async {
    timesRead++;
    return fields;
  }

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
    return Uint8List.fromList(file.bytes);
  }
}

/// Waits until the work of the tool is in the file and the pages are there to read, also on a busy machine.
Future<void> waitForReader(AppTester app) async {
  for (var i = 0; i < 20 && app.controller.tool != null; i++) {
    await app.settle();
  }
  // The viewer opens the new document after that.
  await app.settle();
}

/// A signature that should be remembered is on the disk before the window closes.
Future<void> waitForSignature(AppTester app) async {
  for (var i = 0; i < 20 && find.byType(SignaturePage).evaluate().isNotEmpty; i++) {
    await app.settle(3);
  }
}

/// A disk that takes its time.
class SlowSignatureStore extends SignatureStore {
  SlowSignatureStore(Directory folder) : super(folder: () async => folder);

  @override
  Future<void> save(SignatureArt art) async {
    await Future<void>.delayed(const Duration(milliseconds: 1500));
    await super.save(art);
  }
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
