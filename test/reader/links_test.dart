import 'dart:convert';

import 'package:flutter/gestures.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/open_link.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/reader/link_address.dart';
import 'package:pdf_app/reader/reader_dialogs.dart';
import 'package:pdfrx/pdfrx.dart';

import '../app_tester.dart';

const _site = 'https://user@www.example.com:8080/a/long/path?to=www.example.com';
final _hidden = 'https://www.mybank.example%2Flogin%2F${'a' * 2000}@evil.example/';
final _links = [
  _site,
  'www.example.org/x',
  'mailto:someone@example.com?subject=Hello',
  'tel:3001234',
  _hidden,
  'www.example.org:8080',
];

void main() {
  setUpAll(AppTester.prepare);

  final launch = launchLink;
  final opened = <String>[];
  late bool opens;
  String? copied;
  setUp(() {
    opened.clear();
    opens = true;
    copied = null;
    launchLink = (link) async {
      opened.add('$link');
      return opens;
    };
    TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger.setMockMethodCallHandler(
      SystemChannels.platform,
      (call) async {
        if (call.method == 'Clipboard.setData') copied = (call.arguments as Map)['text'] as String;
        return null;
      },
    );
  });
  tearDown(() => launchLink = launch);

  Offset placeOf(AppTester app, int index) {
    final viewer = app.tester.widget<PdfViewer>(find.byType(PdfViewer)).controller!;
    final page = viewer.layout.pageLayouts.first;
    return viewer.documentToGlobal(page.topLeft + Offset(200, 20.0 + 30 * index) * (page.width / 400))!;
  }

  /// Taps the link with this number.
  Future<void> tapLink(AppTester app, int index) async {
    await app.tester.tapAt(placeOf(app, index));
    await app.settle();
  }

  Future<AppTester> start(
    WidgetTester tester, {
    Size size = phone,
    double text = 1,
    bool inDhivehi = false,
  }) async {
    final app = await AppTester.start(tester, size: size, text: text, inDhivehi: inDhivehi);
    await app.openFile(PdfFile(name: 'links.pdf', bytes: _fileWithLinks()));
    return app;
  }

  testWidgets('a website opens after a question that shows where it leads', (tester) async {
    final app = await start(tester);
    await tapLink(app, 0);
    expect(find.text('Open this link?'), findsOneWidget);
    expect(find.text('It opens outside this app, usually in your browser.'), findsOneWidget);
    expect(find.text('www.example.com'), findsOneWidget);
    expect(tester.widget<SelectableText>(find.byType(SelectableText)).data, _site);
    expect(opened, isEmpty);
    await app.picture('link website');

    await app.tapText('Cancel');
    expect((opened.length, copied), (0, null));
    await tapLink(app, 0);
    await app.tapText('Open');
    expect(opened, [_site]);
    expect(find.byType(AlertDialog), findsNothing);
    expect(find.byType(SnackBar), findsNothing);

    await tapLink(app, 0);
    await app.tapText('Copy link');
    expect((opened.length, copied), (1, _site));
    expect(find.text('Link copied'), findsOneWidget);
  });

  testWidgets('an address without its first part opens too', (tester) async {
    final app = await start(tester);
    await tapLink(app, 1);
    await app.tapText('Open');
    await tapLink(app, 5);
    await app.tapText('Open');
    expect(opened, ['http://www.example.org/x', 'http://www.example.org:8080']);
  });

  testWidgets('a long address cannot hide the site', (tester) async {
    final app = await start(tester, size: smallPhone);
    await tapLink(app, 4);
    expect(find.text('evil.example'), findsOneWidget);
    expect(find.text('evil.example').hitTestable(), findsOneWidget);
    expect(find.text('Open').hitTestable(), findsOneWidget);
    await app.picture('link long');
  });

  for (final (what, size, text) in [('phone', phone, 1.0), ('small phone', smallPhone, 2.0)]) {
    testWidgets('a $what shows the site of any address at once, and of an endless one only a part', (
      tester,
    ) async {
      await AppTester.loadFonts(tester);
      final app = await AppTester.start(tester, size: size, text: text);
      final long = Uri.parse('https://www.example.com/${'a' * 1000000}');
      final longSite = Uri.parse(
        'https://user${'b' * 3000}@www.bank.example.${'login-' * 100000}area.evil.example/path',
      );
      // One as long as a real name can be.
      final sly = Uri.parse(
        'https://www.bank.example.${'login-' * 10}.${'a' * 60}.${'b' * 60}.evil.example/',
      );
      for (final (link, isCut, start, site) in [
        (long, true, 'https://www.example.com/aaa', 'www.example.com'),
        (longSite, true, 'https://\u2026', 'area.evil.example'),
        (sly, false, '$sly', '.evil.example'),
      ]) {
        LinkChoice? choice;
        showDialog<LinkChoice>(
          context: tester.element(find.byType(Scaffold).first),
          builder: (context) => LinkDialog(link: link),
        ).then((answer) => choice = answer).ignore();
        await app.settle();
        final shown = tester.widget<SelectableText>(find.byType(SelectableText)).data!;
        expect(shown, startsWith(start));
        expect(shown, hasLength(lessThanOrEqualTo(2000)));
        expect(find.textContaining('only a part of the address'), isCut ? findsOneWidget : findsNothing);
        // The end says whose site it is, so it is in sight at once.
        final name = find.byWidgetPredicate((widget) => widget is Text && (widget.data ?? '').endsWith(site));
        final end = tester.getRect(name).bottomLeft - const Offset(-4, 4);
        expect(
          tester.hitTestOnBinding(end).path.map((entry) => entry.target),
          contains(tester.renderObject(name)),
        );
        await app.picture('link without end $what ${site.length}');
        await app.tapText('Copy link');
        expect((copied, choice), ('$link', LinkChoice.copied));
      }
      expect(tester.takeException(), isNull);
    });
  }

  testWidgets('a mail opens in the mail app, and its address can be copied', (tester) async {
    final app = await start(tester);
    await tapLink(app, 2);
    expect(find.text('It opens in your mail app, outside this app.'), findsOneWidget);
    await app.tapText('Copy address');
    expect(copied, 'someone@example.com');
    expect(find.text('Address copied'), findsOneWidget);
    await tapLink(app, 2);
    await app.tapText('Open');
    expect(opened, ['mailto:someone@example.com?subject=Hello']);
  });

  testWidgets('any other link can only be copied', (tester) async {
    final app = await start(tester);
    await tapLink(app, 3);
    expect(find.textContaining('cannot open this kind of link'), findsOneWidget);
    expect(find.text('Open'), findsNothing);
    await app.picture('link other');
    await app.tapText('Copy link');
    expect((opened.length, copied), (0, 'tel:3001234'));
  });

  testWidgets('without an app for it the address is copied, and the person hears that', (tester) async {
    opens = false;
    final app = await start(tester);
    await tapLink(app, 0);
    await app.tapText('Open');
    expect(copied, _site);
    expect(find.textContaining('No app could open this.'), findsOneWidget);
  });

  group('under the mouse', () {
    Finder address() => find.descendant(of: find.byType(LinkAddress), matching: find.byType(Text));
    String? shown() =>
        address().evaluate().isEmpty ? null : (address().evaluate().single.widget as Text).data;

    Future<TestGesture> mouse(AppTester app) async {
      final mouse = await app.tester.createGesture(kind: PointerDeviceKind.mouse);
      await mouse.addPointer(location: Offset.zero);
      addTearDown(mouse.removePointer);
      return mouse;
    }

    testWidgets('a link tells where it leads', variant: onComputer, (tester) async {
      final app = await start(tester, size: computer);
      final pointer = await mouse(app);
      for (final (index, text) in [
        // Without the name in front, which could look like another site.
        (0, 'https://www.example.com:8080/a/long/path?to=www.example.com'),
        (1, 'http://www.example.org/x'),
        (2, 'mailto:someone@example.com?subject=Hello'),
        (3, 'tel:3001234'),
      ]) {
        await pointer.moveTo(placeOf(app, index));
        await tester.pump();
        expect(shown(), text);
      }
      await app.picture('link address');
      await pointer.moveTo(placeOf(app, 4));
      await tester.pump();
      expect(shown(), startsWith('https://evil.example'));
      await pointer.moveTo(placeOf(app, 8));
      await tester.pump();
      expect(shown(), null);
      await pointer.moveTo(placeOf(app, 0));
      await tester.pump();
      expect(shown(), isNotNull);
      await pointer.moveTo(Offset.zero);
      await tester.pump();
      expect(shown(), null);
    });

    test('a long name of a site keeps the part that counts', () {
      final link = Uri.parse('https://www.bank.example.${'login-' * 20}area.evil.example:8080/path?a=b');
      expect(linkInSight(link), startsWith('https://\u2026'));
      expect(linkInSight(link), endsWith('area.evil.example:8080/path?a=b'));
      expect(linkInSight(link), hasLength(lessThan(80)));
      expect(linkInSight(Uri.parse('https://example.com/${'a' * 2000000}')), hasLength(300));
      expect(linkInSight(Uri.parse('tel:3001234')), 'tel:3001234');
    });

    testWidgets('it follows pages that move, and stays off the link', variant: onComputer, (tester) async {
      final app = await start(tester, size: const Size(1280, 500));
      final viewer = tester.widget<PdfViewer>(find.byType(PdfViewer)).controller!;
      final pointer = await mouse(app);
      final pages = tester.getRect(find.byType(LinkAddress));
      await pointer.moveTo(placeOf(app, 0));
      await tester.pump();
      expect(tester.getRect(address()).bottom, greaterThan(pages.bottom - 40));

      // The wheel moves the next link under the mouse.
      final by = (placeOf(app, 1).dy - placeOf(app, 0).dy) / viewer.currentZoom;
      await tester.sendEventToBinding(
        PointerScrollEvent(
          position: placeOf(app, 0),
          scrollDelta: Offset(0, by / viewer.params.scrollByMouseWheel!),
        ),
      );
      await app.settle();
      expect(shown(), 'http://www.example.org/x');

      final down = Matrix4.translationValues(0, pages.bottom - 20 - placeOf(app, 5).dy, 0);
      viewer.value = down.multiplied(viewer.value);
      await pointer.moveTo(placeOf(app, 5));
      await tester.pump();
      expect(shown(), 'http://www.example.org:8080');
      expect(tester.getRect(address()).top, lessThan(pages.top + 40));
    });

    testWidgets('a link inside the file tells its page', variant: onComputer, (tester) async {
      final app = await AppTester.start(tester, size: computer, inDhivehi: true);
      await app.openFile(AppTester.read('test/reader/guide.pdf'));
      final pointer = await mouse(app);
      final viewer = tester.widget<PdfViewer>(find.byType(PdfViewer)).controller!;
      final page = viewer.layout.pageLayouts.first;
      final place = page.topLeft + const Offset(100, 842 - 705) * (page.width / viewer.pages.first.width);
      await pointer.moveTo(viewer.documentToGlobal(place)!);
      await tester.pump();
      expect(shown(), app.words.pageNumber(3));
      await app.picture('link address dhivehi');
    });

    testWidgets('it comes to a mouse that rests while the page loads', variant: onComputer, (tester) async {
      final app = await start(tester, size: computer);
      final place = placeOf(app, 0);
      final pointer = await mouse(app);
      await pointer.moveTo(place);
      await app.workspace.close(app.workspace.tabs.single);
      await app.settle();
      await app.openFile(PdfFile(name: 'links.pdf', bytes: _fileWithLinks()));
      await app.until(() => shown() != null);
      expect(shown(), startsWith('https://www.example.com'));
    });

    testWidgets('it goes when the question opens', variant: onComputer, (tester) async {
      final app = await start(tester, size: computer);
      final pointer = await mouse(app);
      await pointer.moveTo(placeOf(app, 0));
      await tester.pump();
      expect(shown(), isNotNull);
      await pointer.down(placeOf(app, 0));
      await pointer.up();
      await app.settle();
      expect(find.text('Open this link?'), findsOneWidget);
      expect(shown(), null);
    });
  });

  for (final (name, size, text, variant) in dhivehiScreens) {
    testWidgets('fits in Dhivehi on a $name', variant: variant, (tester) async {
      final app = await start(tester, size: size, text: text, inDhivehi: true);
      for (final (index, question) in [
        (0, app.words.openLinkText),
        (2, app.words.openMailText),
        (3, app.words.linkText),
      ]) {
        await tapLink(app, index);
        expect(find.text(question), findsOneWidget);
        await app.picture('link dhivehi $name $index');
        expect(tester.takeException(), isNull);
        expect(app.cutOff, isEmpty);
        await app.tapText(app.words.cancel);
      }
    });
  }
}

/// One page, with [_links] from the top down, each as wide as the page.
Uint8List _fileWithLinks() {
  final objects = [
    '<</Type/Catalog/Pages 2 0 R>>',
    '<</Type/Pages/Count 1/Kids[3 0 R]/MediaBox[0 0 400 400]>>',
    '<</Type/Page/Parent 2 0 R/Annots[${[for (var i = 0; i < _links.length; i++) '${i + 4} 0 R'].join(' ')}]>>',
    for (final (i, link) in _links.indexed)
      '<</Type/Annot/Subtype/Link/Border[0 0 0]/Rect[0 ${370 - 30 * i} 400 ${390 - 30 * i}]/A<</S/URI/URI($link)>>>>',
  ];
  final text = StringBuffer('%PDF-1.7\n');
  final offsets = <int>[];
  for (final (i, object) in objects.indexed) {
    offsets.add(text.length);
    text.write('${i + 1} 0 obj\n$object\nendobj\n');
  }
  final table = text.length;
  text.write('xref\n0 ${objects.length + 1}\n0000000000 65535 f \n');
  for (final offset in offsets) {
    text.write('${'$offset'.padLeft(10, '0')} 00000 n \n');
  }
  text.write('trailer\n<</Size ${objects.length + 1}/Root 1 0 R>>\nstartxref\n$table\n%%EOF\n');
  return ascii.encode(text.toString());
}
