import 'dart:async';
import 'dart:convert';
import 'dart:typed_data';

import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';

import '../app_tester.dart';

/// Files that open without a password and whose pages may be arranged, but whose owner limits something else.
const limitedFiles = [
  'engine/limited.pdf',
  'limits/no_printing.pdf',
  'limits/low_printing.pdf',
  'limits/no_comments.pdf',
  'limits/only_assembly.pdf',
];

typedef ArrangeCall = ({List<PdfFile> sources, List<PagePick> pages, bool keepDocument});

/// The real editor. It notes what it is asked to arrange, and can fail.
class WatchedEditor implements PdfEditor {
  WatchedEditor._(this._real);

  /// Used by the whole app until the test ends.
  static WatchedEditor install() {
    final real = pdfEditor;
    addTearDown(() => pdfEditor = real);
    final watched = WatchedEditor._(real);
    pdfEditor = watched;
    return watched;
  }

  final PdfEditor _real;
  final calls = <ArrangeCall>[];
  PdfEditException? error;

  /// Whether it can look at files.
  bool canInspect = true;

  /// Holds up [arrange] until it completes.
  Completer<void>? waits;

  /// Holds up [inspect] until it completes.
  Completer<void>? looks;

  /// Said to be in every file, instead of its own.
  List<PdfField>? fields;

  @override
  dynamic noSuchMethod(Invocation invocation) => throw UnimplementedError('${invocation.memberName}');

  @override
  Future<PdfFacts> inspect(PdfFile file) async {
    await looks?.future;
    return canInspect ? await _real.inspect(file) : throw const PdfEditException(PdfEditReason.unexpected);
  }

  @override
  Future<Uint8List> arrange({
    required List<PdfFile> sources,
    required List<PagePick> pages,
    bool keepDocument = true,
  }) async {
    await waits?.future;
    if (error case final error?) throw error;
    calls.add((sources: sources, pages: pages, keepDocument: keepDocument));
    return _real.arrange(sources: sources, pages: pages, keepDocument: keepDocument);
  }

  @override
  Future<Uint8List> pictureToPdf(
    RgbaPicture picture, {
    required double width,
    required double height,
    Size? page,
  }) => _real.pictureToPdf(picture, width: width, height: height, page: page);

  @override
  Future<List<PdfField>> readFields(PdfFile file) async => fields ?? await _real.readFields(file);

  @override
  Future<List<PdfComment>> readComments(PdfFile file) => _real.readComments(file);

  /// The order in the last file that was made, such as `0:2 0:0+1` for page 3, then page 1 turned right.
  String get lastOrder => [
    for (final pick in calls.last.pages)
      '${pick.source}:${pick.page}${pick.quarterTurns == 0 ? '' : '+${pick.quarterTurns}'}',
  ].join(' ');
}

extension PressButton on AppTester {
  /// Presses the button with this label, in a dialog if there is one.
  Future<void> press(String name) => tap(
    [
      find.descendant(of: find.byType(AlertDialog), matching: find.text(name)),
      find.byTooltip(name),
      find.text(name),
      find.bySemanticsLabel(name),
    ].firstWhere((finder) => finder.evaluate().isNotEmpty).last,
  );
}

extension OwnerQuestion on AppTester {
  /// Answers the question about the pages of a limited file with the password of its owner.
  Future<void> typeAsOwner() async {
    expect(find.textContaining('its pages cannot go into another file'), findsOneWidget);
    await press('I have the password');
    await tester.enterText(find.byType(TextField), 'owner');
    await press('Continue');
  }
}

/// The picture of a page in the grid.
Finder tile(int number, [String? name]) =>
    find.bySemanticsLabel(name == null ? 'Page $number' : 'Page $number, from $name');

/// A PDF with [pageCount] blank pages.
PdfFile emptyPdf(String name, {int pageCount = 1}) =>
    pdfWithPages(name, List.filled(pageCount, '/MediaBox[0 0 200 300]'));

/// Each of [pages] is what the PDF says about that page.
PdfFile pdfWithPages(String name, List<String> pages) {
  final kids = [for (var i = 0; i < pages.length; i++) '${i + 3} 0 R'].join(' ');
  final objects = [
    '<</Type/Catalog/Pages 2 0 R>>',
    '<</Type/Pages/Count ${pages.length}/Kids[$kids]>>',
    for (final page in pages) '<</Type/Page/Parent 2 0 R$page>>',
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
  return PdfFile(name: name, bytes: ascii.encode(text.toString()));
}
