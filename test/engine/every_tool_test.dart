import 'dart:io';
import 'dart:math';
import 'dart:typed_data';
import 'dart:ui';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/engine/pdfium/open_pdf.dart' show EngineFailure;
import 'package:pdf_app/engine/pdfium/pdfium_library_native.dart';
import 'package:pdf_app/engine/pdfium/saved_file.dart';
import 'package:pdfium_dart/pdfium_dart.dart' show getPdfium;
import 'package:pdfrx/pdfrx.dart';

import 'engine_test_tools.dart';

/// What a page of the changed file has to look like. All places are those on the page of the sample.
class _Page {
  const _Page(
    this.source, {
    this.turns = 0,
    this.part,
    this.stamp,
    this.changed = const [],
    this.redrawn = const [],
  });

  /// The page of the sample that it was, and how it has been turned since.
  final int source;
  final int turns;

  /// What is left of the page.
  final Rect? part;

  /// Where [quarters] is.
  final Rect? stamp;

  /// Where it may look different.
  final List<Rect> changed;

  /// Where the same is drawn in another way, so that edges may look a little different.
  final List<Rect> redrawn;
}

typedef _Result = (Uint8List bytes, List<_Page> pages);

const _corner = Rect.fromLTWH(5, 6, 16, 12);

/// A file with all that the tools need to know about it.
class _Sample {
  _Sample(this.file, this.drawings, this.pageSizes, this.fields, this.comments);

  static Future<_Sample> read(PdfFile file) async => _Sample(
    file,
    await drawAll(file),
    await sizes(file),
    await pdfEditor.readFields(file),
    await pdfEditor.readComments(file),
  );

  final PdfFile file;
  final List<Drawing> drawings;
  final List<Size> pageSizes;
  final List<PdfField> fields;
  final List<PdfComment> comments;

  Iterable<int> get pages => Iterable.generate(drawings.length);
  List<_Page> get same => [for (final page in pages) _Page(page)];

  List<Rect> fieldsOf(int page) => [
    for (final field in fields)
      if (field.page == page) field.rect,
  ];

  /// Notes hang upright from one corner, however the page is turned.
  _Page turned(int page, int turns) => _Page(
    page,
    turns: turns,
    redrawn: fieldsOf(page),
    changed: [
      for (final PdfComment(kind: kind, page: place, :rect) in comments)
        if (kind == CommentKind.note && place == page && turns % 4 != 0) rect.inflate(rect.longestSide),
    ],
  );

  Future<_Result> stamped(PictureStamp Function(int page) stamp) async {
    final stamps = [for (final page in pages) stamp(page)];
    return (
      await pdfEditor.fill(file, stamps: stamps),
      [
        for (final PictureStamp(:page, :rect) in stamps)
          _Page(page, stamp: rect, changed: [rect], redrawn: fieldsOf(page)),
      ],
    );
  }

  Future<_Result> arranged(List<_Page> pages, {bool keep = true}) async => (
    await pdfEditor.arrange(
      sources: [file],
      pages: [for (final page in pages) PagePick(source: 0, page: page.source, quarterTurns: page.turns)],
      keepDocument: keep,
    ),
    pages,
  );
}

const _locking = 'giving a password', _unlocking = 'taking the password away';

final _tools = <String, Future<_Result> Function(_Sample sample)>{
  'placing a picture on each page': (sample) => sample.stamped(
    (page) => PictureStamp(
      page: page,
      rect: _corner,
      picture: quarters(size: 8 + page * 2),
    ),
  ),
  'placing one picture on all pages': (sample) {
    final picture = quarters();
    return sample.stamped((page) => PictureStamp(page: page, rect: _corner, picture: picture));
  },
  'placing a picture over the first text field of each page': (sample) => sample.stamped((page) {
    final field = sample.fields
        .where((field) => field.page == page && field.kind == PdfFieldKind.text)
        .firstOrNull;
    // It also sticks out of the field.
    final place = field == null
        ? _corner
        : field.rect.topLeft + const Offset(4, 5) & Size(_corner.width, field.rect.height + 10);
    return PictureStamp(page: page, rect: place, picture: quarters());
  }),
  'filling in': (sample) async {
    final typed = [
      for (final field in sample.fields)
        if (field.kind == PdfFieldKind.text && !field.isReadOnly) field,
    ];
    // Boxes with the same name show the same.
    final names = {for (final field in typed) field.name};
    return (
      await pdfEditor.fill(
        sample.file,
        values: [for (final field in typed) FieldValue.text(field.id, 'abc')],
      ),
      [
        for (final page in sample.pages)
          _Page(
            page,
            changed: [
              for (final field in sample.fields)
                if (field.page == page && names.contains(field.name)) field.rect,
            ],
          ),
      ],
    );
  },
  'locking the answers': (sample) async => (
    sample.fields.isEmpty ? sample.file.bytes : await pdfEditor.lockAnswers(sample.file),
    [for (final page in sample.pages) _Page(page, redrawn: sample.fieldsOf(page))],
  ),
  'commenting': (sample) async {
    const line = Rect.fromLTWH(30, 40, 60, 12), from = Offset(12, 60), to = Offset(20, 80);
    return (
      await pdfEditor.changeComments(
        sample.file,
        added: [
          for (final page in sample.pages) ...[
            PdfComment(page: page, kind: CommentKind.highlight, rect: Rect.zero, lines: const [line]),
            PdfComment(
              page: page,
              kind: CommentKind.drawing,
              rect: Rect.zero,
              strokes: const [
                [from, to],
              ],
            ),
          ],
        ],
      ),
      [
        for (final page in sample.pages) _Page(page, changed: [line, Rect.fromPoints(from, to).inflate(2)]),
      ],
    );
  },
  'deleting a line and a picture from each page': (sample) async {
    final edits = <PageEdit>[];
    final changed = [for (final _ in sample.pages) <Rect>[]];
    for (final page in sample.pages) {
      final items = await pdfEditor.readPageItems(sample.file, page);
      if (!items.canEdit) continue;
      final line = items.lines.firstOrNull, picture = items.pictures.firstOrNull;
      if (line == null && picture == null) continue;
      edits.add(PageEdit(page: page, removed: {...?line?.ids, ?picture?.id}));
      // Slanted letters can stand out of their boxes.
      changed[page].addAll([?line?.box.inflate(line.size / 4), ?picture?.box]);
    }
    return (
      edits.isEmpty ? sample.file.bytes : await pdfEditor.editPages(sample.file, edits),
      [for (final page in sample.pages) _Page(page, changed: changed[page])],
    );
  },
  'moving and repeating pages': (sample) => sample.arranged([
    ...sample.same.reversed,
    sample.turned(0, 1),
    sample.turned(sample.drawings.length - 1, 0),
  ]),
  'turning pages': (sample) =>
      sample.arranged([for (final page in sample.pages) sample.turned(page, 1 + page % 3)]),
  'extracting all pages': (sample) =>
      sample.arranged([for (final page in sample.pages) sample.turned(page, 0)], keep: false),
  'extracting some pages': (sample) => sample.arranged([
    for (final page in sample.pages)
      if (page.isEven) sample.turned(page, page),
  ], keep: false),
  'cropping': (sample) async {
    final parts = {
      for (final page in sample.pages)
        page: Rect.fromLTRB(3, 4, sample.pageSizes[page].width - 2, sample.pageSizes[page].height - 5),
    };
    return (
      await pdfEditor.crop(sample.file, parts),
      [for (final page in sample.pages) _Page(page, part: parts[page])],
    );
  },
  'making smaller': (sample) async => (await pdfEditor.shrink(sample.file, PictureQuality.high), sample.same),
  _locking: (sample) async => (await pdfEditor.setPassword(sample.file, 'new'), sample.same),
  _unlocking: (sample) async => (await pdfEditor.setPassword(sample.file, null), sample.same),
};

/// Null when [after] is as [page] says. With [isExact] false, anything may have moved by a pixel, and pictures may have
/// lost a little.
String? _fault(Drawing before, Drawing after, _Page page, {required bool isExact}) {
  final part = page.part ?? Rect.fromLTWH(0, 0, before.width.toDouble(), before.height.toDouble());
  if ((after.width, after.height) != (part.width.toInt(), part.height.toInt())) return 'another size';
  if (page.stamp case Rect(:final topLeft, :final topRight)?) {
    final red = after.at(topLeft.dx + 3, topLeft.dy + 3), green = after.at(topRight.dx - 3, topRight.dy + 3);
    if ((red, green) != (const Color(0xffff0000), const Color(0xff00ff00))) return 'no picture';
  }

  /// Whether [one] has, here or right beside it, the colour that [other] has.
  bool hasNear(Drawing one, int x, int y, Drawing other, int otherX, int otherY) {
    for (var nearY = max(y - 1, 0); nearY <= min(y + 1, one.height - 1); nearY++) {
      for (var nearX = max(x - 1, 0); nearX <= min(x + 1, one.width - 1); nearX++) {
        if (one.isLike(nearX, nearY, other, otherX, otherY, tolerance: 90)) return true;
      }
    }
    return false;
  }

  final left = part.left.toInt(), top = part.top.toInt();
  var different = 0;
  Offset? first;
  for (var y = 0; y < after.height; y++) {
    for (var x = 0; x < after.width; x++) {
      final beforeX = left + x, beforeY = top + y;
      if (after.isLike(x, y, before, beforeX, beforeY)) continue;
      final place = Offset(beforeX + 0.5, beforeY + 0.5);
      bool isIn(Rect rect) => rect.inflate(1.5).contains(place);
      if (page.changed.any(isIn)) continue;
      if ((!isExact || page.redrawn.any(isIn)) &&
          hasNear(after, x, y, before, beforeX, beforeY) &&
          hasNear(before, beforeX, beforeY, after, x, y)) {
        continue;
      }
      different++;
      first ??= place;
    }
  }
  return first == null ? null : '$different places, the first at $first';
}

/// The names of the fonts that each page of a file made by the engine can use.
List<Set<String>> _fontsByPage(Uint8List bytes) {
  final file = SavedFile(bytes);
  Map<String, Object?> follow(Object? value) => file.follow(value) as Map<String, Object?>? ?? const {};
  List<Set<String>> read(Object? pages, Object? inherited) {
    final Map<String, Object?> group = follow(pages);
    final resources = group['Resources'] ?? inherited;
    if (file.follow(group['Kids']) case final List<Object?> kids) {
      return [for (final kid in kids) ...read(kid, resources)];
    }
    return [follow(follow(resources)['Font']).keys.toSet()];
  }

  return read(follow(file.trailer['Root'])['Pages'], null);
}

/// Each tool of the engine on each sample, with every page compared to what it has to look like.
///
/// PDFium can empty a page without an error, and hides that for as long as the document is open. So everything is drawn
/// from the saved file.
void main() {
  setUpAll(pdfrxInitialize);

  test('says so when there is not enough memory', () {
    final pdfium = NativePdfiumLibrary(getPdfium());
    final answer = throwsA(
      isA<EngineFailure>().having((failure) => failure.reason, 'reason', PdfEditReason.noMemory),
    );
    expect(() => pdfium.allocate(1 << 60), answer);
  });

  test('a changed file takes no more memory than its size', () async {
    final file = fixture('engine/pictures.pdf');
    for (final bytes in [
      await pdfEditor.arrange(sources: [file], pages: const [PagePick(source: 0, page: 0, quarterTurns: 1)]),
      await pdfEditor.setPassword(file, 'secret'),
      await pdfEditor.shrink(file, PictureQuality.low),
      await pdfEditor.pictureToPdf(quarters(size: 99), width: 99, height: 99),
    ]) {
      expect(bytes.buffer.lengthInBytes, bytes.length);
    }
  });
  final samples = [
    for (final file in Directory('test/fixtures').listSync(recursive: true).whereType<File>())
      if (file.path.endsWith('.pdf')) file.path.replaceAll(r'\', '/').substring('test/fixtures/'.length),
  ]..sort();
  // These cannot be opened or changed, which has tests of its own.
  const refused = {'broken.pdf', 'engine/dynamic_form.pdf', 'limits/no_id.pdf'};
  const passwords = {
    'locked.pdf': 'secret',
    'engine/packed.pdf': 'open',
    'engine/locked_pictures.pdf': 'secret',
    'engine/limited.pdf': 'owner',
    'engine/restricted.pdf': 'owner',
    'engine/comments_only.pdf': 'owner',
    'edit/locked.pdf': 'secret',
    'edit/locked_old.pdf': 'secret',
    'edit/limited.pdf': 'owner',
  };

  for (final name in samples) {
    if (refused.contains(name)) continue;
    group(name, () {
      final file = fixture(name, password: passwords[name] ?? (name.startsWith('limits/') ? 'owner' : null));
      late final _Sample sample;
      setUpAll(() async => sample = await _Sample.read(file));
      for (final MapEntry(key: tool, value: use) in _tools.entries) {
        test(tool, () async {
          isSound = !const {'engine/missing.pdf', 'edit/pictures.pdf'}.contains(name);
          addTearDown(() => isSound = true);
          final (bytes, pages) = await use(sample);
          final password = switch (tool) {
            _locking => 'new',
            _unlocking || 'extracting all pages' || 'extracting some pages' => null,
            _ => file.password,
          };
          final after = await drawAll(
            result(bytes, password: password),
            turns: [for (final page in pages) page.turns],
          );
          expect(after, hasLength(pages.length));
          final isExact = !const {'cropping', 'making smaller'}.contains(tool);
          final faults = {
            for (final (index, page) in pages.indexed)
              index + 1: ?_fault(sample.drawings[page.source], after[index], page, isExact: isExact),
          };
          expect(faults, isEmpty, reason: 'By page');

          // PDFium draws a missing font as Helvetica, so its drawings do not show when that one is lost.
          if (name != 'engine/borrowers.pdf') return;
          final fonts = _fontsByPage(bytes);
          expect(
            [
              for (final (index, page) in pages.indexed)
                if (page.source != 6 &&
                    !fonts[index].contains(const {1, 3}.contains(page.source) ? 'F2' : 'F1'))
                  index + 1,
            ],
            isEmpty,
            reason: 'Pages without the font that they use',
          );
        });
      }
    });
  }
}
