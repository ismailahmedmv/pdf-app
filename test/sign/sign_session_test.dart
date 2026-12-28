import 'dart:ui';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/sign/date_text.dart';
import 'package:pdf_app/sign/field_text.dart';
import 'package:pdf_app/sign/ink_color.dart';
import 'package:pdf_app/sign/placed_item.dart';
import 'package:pdf_app/sign/sign_session.dart';
import 'package:pdf_app/sign/signature_art.dart';
import 'package:pdf_app/sign/text_direction.dart';

const page = Size(300, 400);

PdfField field(
  String id,
  PdfFieldKind kind, {
  String? name,
  bool on = false,
  String value = '',
  bool ro = false,
}) => PdfField(
  id: id,
  name: name ?? id,
  kind: kind,
  page: 0,
  rect: const Rect.fromLTWH(10, 10, 100, 20),
  isChecked: on,
  value: value,
  isReadOnly: ro,
);

const drawing = DrawnSignature(
  size: Size(200, 50),
  ink: InkColor.blue,
  strokes: [
    [Offset(5, 5), Offset(100, 40), Offset(195, 10)],
  ],
);

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  SignSession session([List<PdfField> fields = const []]) =>
      SignSession(pageSize: (_) => page, fields: fields);
  List<String> values(SignSession s) => [
    for (final v in SignSession.fieldValues(s.content)) '${v.fieldId}=${v.text ?? v.isChecked}',
  ];

  group('fields', () {
    test('typing in one field is one step to undo', () {
      final a = field('a', PdfFieldKind.text);
      final b = field('b', PdfFieldKind.text, value: 'old');
      final s = session([a, b]);
      s.setText(a, 'H');
      s.setText(a, 'Hi');
      s.setText(b, 'new');
      expect(values(s), ['a=Hi', 'b=new']);
      s.undo();
      expect(s.textOf(b), 'old');
      s.undo();
      expect(s.textOf(a), '');
      expect(s.canUndo, isFalse);
      expect(s.hasChanges, isFalse);
      s.redo();
      expect(s.textOf(a), 'Hi');
    });

    test('typing again after leaving the field is a new step', () {
      final a = field('a', PdfFieldKind.text);
      final s = session([a])..setText(a, 'one');
      s.endGesture();
      s.setText(a, 'one two');
      s.undo();
      expect(s.textOf(a), 'one');
    });

    test('typing and deleting it again leaves nothing to undo or save', () {
      final a = field('a', PdfFieldKind.text, value: 'x');
      final s = session([a])
        ..setText(a, 'xy')
        ..setText(a, 'x');
      expect(s.canUndo, isFalse);
      expect(s.hasChanges, isFalse);
      expect(values(s), isEmpty);
    });

    test('a radio button clears the others in its group only', () {
      final r1 = field('r1', PdfFieldKind.radioButton, name: 'g', on: true);
      final r2 = field('r2', PdfFieldKind.radioButton, name: 'g');
      final other = field('r3', PdfFieldKind.radioButton, name: 'h', on: true);
      final s = session([r1, r2, other])..toggle(r2);
      expect([s.isChecked(r1), s.isChecked(r2), s.isChecked(other)], [false, true, true]);
      expect(values(s), ['r1=false', 'r2=true']);
      s.toggle(r2);
      expect(s.isChecked(r2), isTrue);
      s.undo();
      expect(s.isChecked(r1), isTrue);
    });

    test('tick boxes switch on and off, read-only ones do not', () {
      final a = field('a', PdfFieldKind.checkBox);
      final b = field('b', PdfFieldKind.checkBox, ro: true);
      final s = session([a, b])
        ..toggle(a)
        ..toggle(b);
      expect(values(s), ['a=true']);
      s.toggle(a);
      expect(values(s), isEmpty);
    });

    test('text boxes that share a name share their text', () {
      final a = field('a', PdfFieldKind.text, name: 'n');
      final b = field('b', PdfFieldKind.text, name: 'n');
      final s = session([a, b])..setText(a, 'x');
      expect(s.textOf(b), 'x');
    });

    test('stepping skips read-only fields and stops at the ends', () {
      final a = field('a', PdfFieldKind.text);
      final c = field('c', PdfFieldKind.text);
      final s = session([a, field('b', PdfFieldKind.text, ro: true), c]);
      expect(s.neighbourField(1), a);
      s.activateField(a);
      expect(s.neighbourField(-1), isNull);
      expect(s.neighbourField(1), c);
      expect(s.activeFieldNumber, 1);
    });
  });

  group('text moved from fields to the page', () {
    PdfField box(String id, Rect rect, {String? name, String value = '', bool lines = false, double? size}) =>
        PdfField(
          id: id,
          name: name ?? id,
          kind: PdfFieldKind.text,
          page: 0,
          rect: rect,
          value: value,
          isMultiline: lines,
          fontSize: size,
        );
    const wide = Rect.fromLTWH(20, 50, 200, 20);

    test('is one step to undo, for all fields together', () {
      final a = box('a', wide);
      final b = box('b', wide.translate(0, 40), value: 'old');
      final c = box('c', wide.translate(0, 80));
      final s = session([a, b, c])
        ..setText(a, 'ދިވެހި')
        ..setText(b, 'عربي')
        ..setText(c, 'plain');
      expect(s.moveToPage(['a', 'b']), isNull);
      expect(values(s), ['b=', 'c=plain']);
      expect([for (final item in s.items) (item as TextItem).text], ['ދިވެހި', 'عربي']);
      s.undo();
      expect(s.items, isEmpty);
      expect([s.textOf(a), s.textOf(b)], ['ދިވެހި', 'عربي']);
      s.redo();
      expect([s.textOf(a), s.textOf(b), s.textOf(c)], ['', '', 'plain']);
      s
        ..select(s.items.first.id)
        ..moveSelectedTo(const Offset(5, 200))
        ..startEditing(s.items.first.id)
        ..editText('ދި');
      expect((s.items.first as TextItem).text, 'ދި');
    });

    test('goes over every box of a field', () {
      final a = box('a', wide, name: 'n');
      final b = box('b', wide.translate(0, 40), name: 'n');
      final s = session([a, b])..setText(a, 'ދި');
      s.moveToPage(['a', 'b']);
      expect([for (final item in s.items) item.rect.center.dy], [closeTo(60, 0.01), closeTo(100, 0.01)]);
      expect(values(s), isEmpty);
    });

    test('starts where it did in the field, in the same size', () {
      for (final (text, field, size) in [
        ('ދިވެ', box('a', wide, size: 10), 10.0),
        ('Łódź', box('a', wide, size: 10), 10.0),
        ('ދިވެ', box('a', wide), 12.0),
        ('Łódź', box('a', const Rect.fromLTWH(20, 50, 200, 13), size: 40), 10.0),
        ('ދިވެ', box('a', const Rect.fromLTWH(20, 50, 200, 90), lines: true, size: 9), 9.0),
      ]) {
        final s = session([field])..setText(field, text);
        expect(s.moveToPage(['a']), isNull);
        final item = s.items.single as TextItem;
        expect(item.fontSize, closeTo(size, 0.01));
        if (directionOf(text) == TextDirection.rtl) {
          expect(item.rect.right, closeTo(field.rect.right - 1, 0.01));
        } else {
          expect(item.rect.left, closeTo(field.rect.left + 1, 0.01));
        }
        final lines = item.rect.deflate(TextItem.padding);
        expect(field.rect.expandToInclude(lines), field.rect);
        if (field.isMultiline) expect(item.rect.top, field.rect.top);
      }
    });

    test('wraps in a field with several lines, and gets smaller to fit', () {
      final notes = box('a', const Rect.fromLTWH(20, 50, 120, 60), lines: true, size: 12);
      final line = box('b', const Rect.fromLTWH(20, 150, 120, 20), size: 12);
      final s = session([notes, line])
        ..setText(notes, 'ދިވެހި ބަސް ' * 3)
        ..setText(line, 'ދިވެހި ބަސް');
      expect(s.moveToPage(['a', 'b']), isNull);
      for (final (index, field) in [notes, line].indexed) {
        final item = s.items[index] as TextItem;
        expect(item.fontSize, inInclusiveRange(TextItem.minFontSize, 11.5));
        expect(field.rect.expandToInclude(item.rect), field.rect);
      }
      expect(s.items.first.size.height, greaterThan(30));
    });

    test('stays readable and on the page when it is too long', () {
      final small = box('a', const Rect.fromLTWH(20, 50, 40, 14));
      final s = session([small])..setText(small, 'ދިވެހިރާއްޖެ' * 2);
      final item = s.moveToPage(['a'])!;
      expect(item.fontSize, TextItem.minFontSize);
      expect((Offset.zero & page).expandToInclude(item.rect), Offset.zero & page);
      expect(item.splitsWords, isFalse);
    });
  });

  group('placed items', () {
    test('ticks can be placed one after another and stay on the page', () {
      final s = session()..chooseTool(SignTool.tick);
      s.placeAt(0, const Offset(1, 1));
      s.placeAt(0, const Offset(299, 399));
      expect(s.tool, SignTool.tick);
      expect(s.items.length, 2);
      for (final item in s.items) {
        expect((Offset.zero & page).expandToInclude(item.rect), Offset.zero & page);
      }
    });

    test('placing and typing a text is one step', () {
      final s = session()..chooseTool(SignTool.text);
      s.placeAt(0, const Offset(50, 50));
      expect(s.editing, isNotNull);
      s.setInk(InkColor.red);
      s.editText('Hel');
      s.editText('Hello');
      s.finishEditing();
      expect((s.items.single as TextItem).ink, InkColor.red);
      s.undo();
      expect(s.items, isEmpty);
      expect(s.canUndo, isFalse);
      s.redo();
      expect((s.items.single as TextItem).text, 'Hello');
    });

    test('a text left empty disappears without a trace', () {
      final s = session()..chooseTool(SignTool.text);
      s.placeAt(0, const Offset(50, 50));
      s.finishEditing();
      expect(s.items, isEmpty);
      expect(s.canUndo, isFalse);
    });

    test('a long text wraps at the page and stops when the page is full', () {
      final s = session()..chooseTool(SignTool.text);
      s.placeAt(0, const Offset(250, 380));
      s.editText('many words ' * 20);
      final rect = s.items.single.rect;
      expect(rect.right, lessThanOrEqualTo(300));
      expect(rect.bottom, lessThanOrEqualTo(400));
      expect(rect.height, greaterThan(30));
      expect(s.hasRoomFor('line\n' * 100), isFalse);
    });

    test('a drag is one step, and cannot leave the page', () {
      final s = session()..chooseTool(SignTool.date);
      s.placeAt(0, const Offset(50, 50), today: '26/12/2026');
      final start = s.items.single.position;
      s.moveSelectedTo(const Offset(80, 80));
      s.moveSelectedTo(const Offset(-50, 900));
      s.endGesture();
      expect(s.selected!.rect.left, 0);
      expect(s.selected!.rect.bottom, closeTo(400, 0.01));
      s.undo();
      expect(s.items.single.position, start);
    });

    test('signatures keep their shape when resized', () {
      final s = session()..chooseSignature(drawing);
      expect(s.ink, InkColor.blue);
      s.placeAt(0, const Offset(150, 200));
      final item = s.selected!;
      expect(item.size.aspectRatio, closeTo(4, 0.001));
      expect(item.rect.center.dx, closeTo(150, 0.01));
      s.resizeSelectedTo(const Size(5000, 10));
      expect(s.selected!.rect.right, lessThanOrEqualTo(300.001));
      expect(s.selected!.size.aspectRatio, closeTo(4, 0.001));
      s.resizeSelectedTo(Size.zero);
      expect(s.selected!.size.shortestSide, closeTo(6, 0.001));
    });

    test('resizing a text wraps it', () {
      final s = session()..chooseTool(SignTool.date);
      s.placeAt(0, const Offset(20, 50), today: 'one two three');
      final before = s.selected!.size;
      s.resizeSelectedTo(Size(before.width / 2, before.height));
      expect(s.selected!.size.width, closeTo(before.width / 2, 0.01));
      expect(s.selected!.size.height, greaterThan(before.height));
    });

    test('colour, size and delete can be undone', () {
      final s = session()..chooseTool(SignTool.date);
      s.placeAt(0, const Offset(50, 50), today: 'd');
      s.setInk(InkColor.blue);
      s.setFontSize(20);
      s.deleteSelected();
      expect(s.items, isEmpty);
      s.undo();
      expect((s.items.single as TextItem).fontSize, 20);
      s.undo();
      expect((s.items.single as TextItem).fontSize, 12);
      s.undo();
      expect(s.items.single.ink, InkColor.black);
    });

    test('taps find the topmost item, then one close by', () {
      final s = session()..chooseTool(SignTool.tick);
      s.placeAt(0, const Offset(50, 50));
      s.placeAt(0, const Offset(54, 50));
      expect(s.itemAt(0, const Offset(52, 50)), s.items[1]);
      expect(s.itemAt(0, const Offset(80, 50)), isNull);
      expect(s.itemAt(0, const Offset(70, 50), slop: 10), s.items[1]);
      // The first one is nearer there.
      expect(s.itemAt(0, const Offset(34, 50), slop: 10), s.items[0]);
      expect(s.itemAt(1, const Offset(52, 50)), isNull);
    });
  });

  test('an empty text is not a change, and only a signature signs the file', () {
    final s = session()..chooseTool(SignTool.text);
    s.placeAt(0, const Offset(50, 50));
    expect(s.hasChanges, isFalse);
    s.editText('Hi');
    expect(s.hasChanges, isTrue);
    expect(s.change, 'filled in');
    s.chooseSignature(drawing);
    s.placeAt(0, const Offset(90, 50));
    expect(s.change, 'signed');
    s.undo();
    expect(s.change, 'filled in');
    s.undo();
    expect(s.hasChanges, isFalse);
  });

  test('the bars show the tool that made the selected item', () {
    final s = session();
    expect(s.shownTool, isNull);
    s
      ..chooseTool(SignTool.date)
      ..placeAt(0, const Offset(50, 50), today: '1');
    expect((s.tool, s.shownTool), (null, SignTool.date));
    s
      ..chooseTool(SignTool.cross)
      ..placeAt(0, const Offset(50, 150));
    expect(s.shownTool, SignTool.cross);
    s
      ..chooseTool(null)
      ..select(s.items.last.id);
    expect(s.shownTool, SignTool.cross);
  });

  test('another signature takes the place of the selected one', () {
    final s = session()
      ..chooseSignature(drawing)
      ..placeAt(0, const Offset(150, 200));
    final before = s.selected!;
    s.changeSignature(
      const DrawnSignature(
        size: Size(100, 50),
        ink: InkColor.red,
        strokes: [
          [Offset(5, 5)],
        ],
      ),
    );
    final after = s.selected!;
    expect(after.id, before.id);
    expect(after.size, Size(before.size.height * 2, before.size.height));
    expect((after.rect.center - before.rect.center).distance, lessThan(0.01));
    expect(after.ink, InkColor.red);
    s.undo();
    expect(s.items.single.size, before.size);
  });

  test('fields can come later', () {
    final a = field('a', PdfFieldKind.text);
    final s = session()
      ..chooseTool(SignTool.tick)
      ..placeAt(0, const Offset(50, 50))
      ..fields = [a, field('b', PdfFieldKind.text, ro: true)];
    expect(s.editableFields, [a]);
    s
      ..activateField(a)
      ..setText(a, 'x');
    expect(values(s), ['a=x']);
    expect(s.items, hasLength(1));
  });

  test('knows the letters that fields cannot show', () {
    expect(scriptForPage('Zoë’s “café” – 5'), isNull);
    expect(scriptForPage('މާލެ، ދިވެހިރާއްޖެ'), 'Dhivehi');
    expect(scriptForPage('Ali علي'), 'Arabic');
    expect(scriptForPage('Łódź'), '');
  });

  test('a field is called by its own name', () {
    PdfField named(String name) => field('a', PdfFieldKind.text, name: name);
    expect(fieldLabel(named('Full name')), 'Full name');
    expect(fieldLabel(named('form1[0].Page2[0].Name[1]')), 'Name');
    expect(fieldLabel(named('')), '');
  });

  test('text direction follows the first letter', () {
    expect(directionOf('12 ދިވެހި'), TextDirection.rtl);
    expect(directionOf('مرحبا'), TextDirection.rtl);
    expect(directionOf('Ali ދިވެހި'), TextDirection.ltr);
    expect(directionOf('٣'), TextDirection.ltr);
    expect(directionOf(''), TextDirection.ltr);
  });

  test('dates follow the country', () {
    final date = DateTime(2026, 2, 5);
    expect(dateText(date, const Locale('dv', 'MV')), '05/02/2026');
    expect(dateText(date, const Locale('en', 'US')), '02/05/2026');
    expect(dateText(date, const Locale('de', 'DE')), '05.02.2026');
    expect(dateText(date, const Locale('sv', 'SE')), '2026-02-05');
    expect(dateText(date, const Locale('ja', 'JP')), '2026/02/05');
  });

  test('text that runs to the left keeps its right edge', () {
    final s = session([])
      ..chooseTool(SignTool.text)
      ..placeAt(0, const Offset(300, 100));
    final right = s.editing!.rect.right;
    for (final text in ['ދި', 'ދިވެހި ބަސް']) {
      s.editText(text);
      expect(s.editing!.rect.right, closeTo(right, 0.01));
    }
    final left = s.editing!.rect.left;
    s.editText('Male');
    expect(s.editing!.rect.left, closeTo(left, 0.01));
  });

  group('without a finger', () {
    test('something goes with its middle on the place, and the next one below it', () {
      for (final tool in SignTool.values) {
        final s = session()..chooseSignature(drawing);
        const middle = Offset(150, 200);
        final placed = <PlacedItem>[];
        for (var i = 0; i < 3; i++) {
          s
            ..chooseTool(tool)
            ..placeAround(0, middle, today: '05/02/2026');
          placed.add(s.selected!);
          // An empty text would go away again.
          if (tool == SignTool.text) s.editText('Aishath');
          s.finishEditing();
          expect(s.tool, isNull, reason: '$tool');
        }
        expect((placed.first.rect.center - middle).distance, lessThan(0.01), reason: '$tool');
        final tops = [for (final item in placed) item.position.dy - placed.first.position.dy];
        expect(tops, [0, 24, 48], reason: '$tool');
      }
    });

    test('it stays on the page, also when the page is full', () {
      final s = session();
      for (var i = 0; i < 30; i++) {
        s
          ..chooseTool(SignTool.tick)
          ..placeAround(0, const Offset(299, 1));
      }
      final all = Offset.zero & page;
      for (final item in s.items) {
        expect(all.expandToInclude(item.rect), all);
      }
    });

    test('a step changes the size within its limits', () {
      final s = session()
        ..chooseSignature(drawing)
        ..placeAround(0, const Offset(150, 200));
      final width = s.selected!.size.width;
      s.growSelected(-1);
      expect(s.selected!.size.width, closeTo(width - 36 / 2.54, 0.01));
      for (var i = 0; i < 100; i++) {
        s.growSelected(1);
      }
      expect(s.selected!.rect.width, lessThanOrEqualTo(page.width));
      for (var i = 0; i < 100; i++) {
        s.growSelected(-1);
      }
      expect(s.selected!.rect.width, greaterThan(0));
    });

    test('goes through fields and items by page, and in rows', () {
      PdfField at(String id, int page, Rect rect) =>
          PdfField(id: id, name: id, kind: PdfFieldKind.text, page: page, rect: rect);
      final fields = [
        at('name', 0, const Rect.fromLTWH(10, 50, 100, 20)),
        // A form may go down its columns.
        at('left', 0, const Rect.fromLTWH(10, 200, 50, 20)),
        at('right', 0, const Rect.fromLTWH(200, 100, 50, 20)),
        at('last', 3, const Rect.fromLTWH(10, 50, 100, 20)),
      ];
      final s = session(fields)..chooseTool(SignTool.tick);
      for (final (page, point) in const [
        (0, Offset(250, 62)), // 1, right of the name
        (0, Offset(150, 58)), // 2, between them
        (0, Offset(20, 380)), // 3, below all
        (2, Offset(20, 20)), // 4
      ]) {
        s.placeAt(page, point);
      }
      s.chooseTool(null);
      Object? step(int by, {int page = 0}) {
        final next = s.neighbour(by, page: page);
        s
          ..activateField(next is PdfField ? next : null)
          ..select(next is PlacedItem ? next.id : null);
        return next is PdfField ? next.id : (next as PlacedItem?)?.id;
      }

      expect([for (var i = 0; i < 9; i++) step(1)], ['name', 2, 1, 'left', 'right', 3, 4, 'last', null]);
      expect(step(-1, page: 3), 'last');
      expect(step(1), isNull);
      // From the page in sight, also when nothing is on it.
      expect(step(-1, page: 1), 3);
      s.select(null);
      expect(step(1, page: 1), 4);
      expect([for (var i = 0; i < 7; i++) step(-1)], [3, 'right', 'left', 1, 2, 'name', null]);
    });
  });
}
