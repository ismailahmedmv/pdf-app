import 'dart:convert';
import 'dart:typed_data';
import 'dart:ui';

import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart' show EditableText, SizedBox;
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/sign/page_overlay.dart';
import 'package:pdf_app/sign/placed_item.dart';
import 'package:pdf_app/sign/ink_color.dart';
import 'package:pdf_app/sign/sign_session.dart';
import 'package:pdf_app/sign/signature_art.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/words/words.dart';
import 'package:pdf_app/workspace/tool_work.dart';

import '../app_tester.dart';
import 'drawing_test.dart' show pngOf;
import 'fakes.dart';

const _pages = [Size(595, 842), Size(842, 595)];

const _drawing = DrawnSignature(
  size: Size(200, 50),
  ink: InkColor.blue,
  strokes: [
    [Offset(5, 5), Offset(100, 40.25), Offset(195, 10)],
  ],
);

/// As it is after it was on disk.
ToolDraft _onDisk(ToolDraft draft) =>
    (content: jsonDecode(jsonEncode(draft.content)) as Map<String, Object?>, files: draft.files);

String _describe(PlacedItem item) => [
  item.label(englishWords),
  item.page,
  item.rect,
  item.ink?.name,
  if (item is TextItem) (item.fontSize, item.width, item.maxWidth, item.isDate),
  if (item is SignatureItem) item.art.size,
].join(' ');

void main() {
  setUpAll(AppTester.prepare);

  SignSession session([List<PdfField>? fields]) =>
      SignSession(pageSize: (page) => _pages[page], fields: fields);

  test('everything that was placed comes back as it was', () async {
    final before = session(const [])
      ..chooseTool(SignTool.text)
      ..placeAt(0, const Offset(100, 100))
      ..editText('Aishath\nAli')
      ..setFontSize(20)
      ..finishEditing()
      ..resizeSelectedTo(const Size(90, 10))
      ..endGesture()
      ..chooseTool(SignTool.text)
      ..placeAt(1, const Offset(800, 300))
      ..editText('ދިވެހި')
      ..chooseTool(SignTool.tick)
      ..setInk(InkColor.red)
      ..placeAt(1, const Offset(20, 30))
      ..chooseTool(SignTool.cross)
      ..placeAt(1, const Offset(60, 30))
      ..chooseTool(SignTool.date)
      ..placeAt(0, const Offset(300, 300), today: '26/12/2026')
      ..chooseSignature(_drawing)
      ..placeAt(0, const Offset(300, 400))
      ..chooseSignature(const TypedSignature('Aishath', InkColor.red))
      ..placeAt(1, const Offset(300, 400))
      ..resizeSelectedTo(const Size(111, 0))
      // A text without words is nothing.
      ..chooseTool(SignTool.text)
      ..placeAt(0, const Offset(100, 700));
    final after = session();
    await after.goOnWith(_onDisk(before.draft!));
    expect(after.items.map(_describe), before.items.take(7).map(_describe));
    expect((after.hasChanges, after.canUndo, after.change), (true, true, 'signed'));

    // What comes next is another item.
    after
      ..chooseTool(SignTool.tick)
      ..placeAt(0, const Offset(20, 30));
    expect(after.items.map((item) => item.id).toSet(), hasLength(8));
    after
      ..undo()
      ..undo();
    expect((after.hasChanges, after.canUndo), (false, false));
  });

  test('a picture is kept once, however often it is used, and never encoded', () async {
    final picture = await pngOf(400, 100);
    final before = session(const []);
    for (var i = 0; i < 3; i++) {
      before
        ..chooseSignature(await PictureSignature.decode(Uint8List.fromList(picture)))
        ..placeAt(i % 2, Offset(200, 100.0 + i * 100));
    }
    before
      ..chooseSignature(_drawing)
      ..placeAt(0, const Offset(300, 400))
      ..chooseTool(null)
      ..chooseSignature(_drawing)
      ..placeAt(1, const Offset(300, 400));
    final draft = before.draft!;
    expect(draft.files.single.bytes, picture);
    expect(draft.content['arts'], hasLength(2));
    expect(jsonEncode(draft.content).length, lessThan(1500));
    // The same objects again, so that nothing is made anew for each draft.
    final again = before.draft!;
    expect(again.files.single.bytes, same(draft.files.single.bytes));
    expect((again.content['arts']! as List)[1], same((draft.content['arts']! as List)[1]));

    final after = session();
    await after.goOnWith(_onDisk(draft));
    expect(after.items.map(_describe), before.items.map(_describe));
    final arts = [for (final item in after.items) (item as SignatureItem).art];
    expect(arts.toSet(), hasLength(2));
  });

  group('answers', () {
    SignSession filled() => session(formFields)
      ..setText(formFields[0], 'ދިވެހި')
      ..toggle(formFields[1])
      ..toggle(formFields[2])
      ..setText(formFields[4], 'Addu');
    List<String> values(SignSession session) => [
      for (final value in SignSession.fieldValues(session.content))
        '${value.fieldId}=${value.text ?? value.isChecked}',
    ];

    test('come back when the fields are read later', () async {
      final before = filled();
      final after = session();
      await after.goOnWith(_onDisk(before.draft!));
      expect(after.hasChanges, isTrue);
      after.fields = formFields;
      expect(values(after), values(before));
      after.undo();
      expect(values(after), isEmpty);
    });

    test('are left out for fields that the file does not have', () async {
      final draft = _onDisk(filled().draft!);
      const others = [
        PdfField(
          id: 'name',
          name: 'name',
          kind: PdfFieldKind.text,
          page: 0,
          rect: Rect.zero,
          isReadOnly: true,
        ),
        PdfField(id: 'ok', name: 'ok', kind: PdfFieldKind.text, page: 0, rect: Rect.zero),
        PdfField(id: 'yes', name: 'yes', kind: PdfFieldKind.radioButton, page: 0, rect: Rect.zero),
      ];
      final late = session();
      await late.goOnWith(draft);
      late
        ..undo()
        ..fields = others
        ..redo();
      expect(values(late), ['yes=true']);
      final early = session(others);
      await early.goOnWith(draft);
      expect(values(early), ['yes=true']);
    });

    test('of a very large form are quick to keep', timeout: const Timeout(Duration(seconds: 20)), () async {
      PdfField field(int number, String value) => PdfField(
        id: '$number',
        name: '$number',
        kind: PdfFieldKind.text,
        page: 0,
        rect: const Rect.fromLTWH(72, 100, 250, 26),
        value: value,
      );
      final fields = [for (var i = 0; i < 1000; i++) field(i, 'Answer $i in this form. ' * 50)];
      final before = session(fields)..moveToPage([for (var i = 0; i < 100; i++) '$i']);
      for (final field in fields) {
        before.setText(field, 'Not ${field.value}');
      }
      final draft = _onDisk(before.draft!);
      expect(jsonEncode(draft.content).length, lessThan(200000));
      final after = session(fields);
      await after.goOnWith(draft);
      expect(values(after), values(before));
      expect(after.items.map(_describe), before.items.map(_describe));
      // Never the words of something else.
      final other = session([field(0, 'Something else in the form'), ...fields.skip(1)]);
      // So that the person is told that they are missing.
      await expectLater(other.goOnWith(draft), throwsFormatException);
      expect(other.items, isEmpty);
      expect(other.hasChanges, isTrue);
    });
  });

  test('what is damaged does not cost the rest', () async {
    final after = session(const []);
    final good = {'kind': 'tick', 'page': 1, 'x': 10, 'y': 20, 'width': 14, 'ink': 'blue'};
    await expectLater(
      after.goOnWith(
        _onDisk((
          content: {
            'items': [
              null,
              'x',
              {...good, 'page': 9},
              {...good, 'page': -1},
              {...good, 'ink': 'gold'},
              {...good, 'kind': 'star'},
              {...good, 'x': null},
              {...good, 'kind': 'text'},
              {...good, 'kind': 'signature', 'art': 0},
              {...good, 'kind': 'signature', 'art': 1},
              {...good, 'kind': 'signature', 'art': 2},
              {...good, 'kind': 'signature', 'art': 7},
              // Outside its page.
              {...good, 'x': 9000, 'width': 9000},
              good,
            ],
            'arts': [
              {'kind': 'picture', 'file': 3},
              {'kind': 'drawn', 'ink': 'blue', 'width': 10, 'height': 10, 'strokes': <Object>[]},
              {'kind': 'typed', 'ink': 'blue', 'text': 'Ali'},
            ],
            'texts': 'x',
            'checks': {'a': 'yes'},
          },
          files: const [],
        )),
      ),
      throwsFormatException,
    );
    expect([for (final item in after.items) item.label(englishWords)], ['Signature', 'Tick', 'Tick']);
    for (final item in after.items) {
      final page = Offset.zero & _pages[item.page];
      expect(page.expandToInclude(item.rect), page);
    }
    final empty = session(const []);
    await empty.goOnWith((content: const {}, files: const []));
    expect((empty.hasChanges, empty.canUndo, empty.draft), (false, false, null));
  });

  testWidgets('the tool goes on, with the fields that are read meanwhile, and puts it all into the file', (
    tester,
  ) async {
    Future<AppTester> open() async {
      final app = await AppTester.start(tester);
      await app.open('form.pdf', tool: signTool);
      return app;
    }

    var app = await open();
    final page = find.byType(PageOverlay).first;
    final scale = tester.widget<PageOverlay>(page).scale;
    Future<void> tapPage(Offset point) async {
      await tester.tapAt(tester.getTopLeft(page) + point * scale);
      await app.settle();
    }

    await tapPage(const Offset(150, 148));
    await tester.enterText(find.byType(EditableText).first, 'Aishath');
    await app.settle();
    await app.tapButton('Hide the keyboard');
    await app.tapButton('Add text');
    await tapPage(const Offset(200, 400));
    await tester.enterText(find.byType(EditableText).last, 'ދިވެހި');
    // In the middle of typing.
    await tester.pump();
    final draft = _onDisk(app.controller.work!.draft!);
    final item = (app.controller.work! as SignSession).items.single;
    await tester.pumpWidget(const SizedBox());

    app = await open();
    app.controller.work!.goOnWith(draft).ignore();
    await app.settle();
    expect(find.bySemanticsLabel(RegExp('^Text: ދިވެހި on page')), findsOneWidget);
    expect(tester.widget<EditableText>(find.byType(EditableText).first).controller.text, 'Aishath');
    expect(_describe((app.controller.work! as SignSession).items.single), _describe(item));
    await app.tapText('Done');
    await waitForReader(app);
    final fields = await tester.runAsync(() => pdfEditor.readFields(app.controller.file.file));
    expect(fields!.first.value, 'Aishath');
  });
}
