import 'dart:convert';
import 'dart:io';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/core/theme.dart';
import 'package:pdf_app/crop/crop_work.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/files/recent_files.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/tools/tool_list.dart';
import 'package:pdf_app/words/words.dart';
import 'package:pdf_app/workspace/file_limits.dart';
import 'package:pdf_app/workspace/working_file.dart';

import '../app_tester.dart';
import '../arrange/arrange_tools.dart';

const _sign = 'The owner has limited this file';
const _openSign = 'The limits are lifted';

/// The lock on files whose author allows only some uses. What the tools do then is in `owner_password_test.dart`.
void main() {
  late Directory folder;
  setUpAll(AppTester.prepare);
  setUp(() {
    folder = Directory.systemTemp.createTempSync('limits_test');
    TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger.setMockMethodCallHandler(
      const MethodChannel('plugins.flutter.io/path_provider'),
      (_) async => folder.path,
    );
  });
  tearDown(() => folder.deleteSync(recursive: true));

  PdfFile read(String path, {String? password}) => AppTester.read('test/fixtures/$path', password: password);

  Future<void> type(AppTester app, String password) async {
    await app.tester.enterText(find.byType(TextField), password);
    await app.tapText(app.words.goOn);
    await app.until(() => find.byType(TextField).evaluate().isEmpty);
  }

  /// The uses below [heading], as far as the next text that is not one.
  List<String> usesBelow(WidgetTester tester, String heading) {
    final texts = tester
        .widgetList<Text>(find.descendant(of: find.byType(Column), matching: find.byType(Text)))
        .map((text) => text.data ?? '')
        .toList();
    return texts
        .skip(texts.indexOf(heading) + 1)
        .takeWhile((text) => text != englishWords.needsOwnerPassword && !text.endsWith('.'))
        .toList();
  }

  group('the button beside the name', () {
    for (final (name, size, text, isDark, system, inDhivehi) in [
      ('phone', phone, 1.0, false, TargetPlatform.android, false),
      ('dark phone', phone, 1.0, true, TargetPlatform.android, false),
      ('narrow phone', const Size(320, 640), 1.0, false, TargetPlatform.android, false),
      ('small phone', smallPhone, 2.0, false, TargetPlatform.android, false),
      ('large text phone', phone, 2.0, true, TargetPlatform.android, false),
      ('turned phone', const Size(700, 360), 1.0, false, TargetPlatform.android, false),
      ('tablet', tablet, 1.0, false, TargetPlatform.android, false),
      ('large text tablet', const Size(720, 1100), 2.0, true, TargetPlatform.android, false),
      ('computer', computer, 1.0, false, TargetPlatform.linux, false),
      ('small window', const Size(760, 600), 2.0, true, TargetPlatform.linux, false),
      ('Dhivehi phone', phone, 1.0, false, TargetPlatform.android, true),
      ('Dhivehi small phone', smallPhone, 2.0, true, TargetPlatform.android, true),
      ('Dhivehi tablet', tablet, 1.0, false, TargetPlatform.android, true),
      ('Dhivehi computer', computer, 1.0, true, TargetPlatform.linux, true),
    ]) {
      testWidgets('tells more on a $name', variant: TargetPlatformVariant.only(system), (tester) async {
        final semantics = tester.ensureSemantics();
        final app = await AppTester.start(
          tester,
          size: size,
          text: text,
          isDark: isDark,
          inDhivehi: inDhivehi,
        );
        Future<void> look(String part) async {
          await app.picture('limits $name $part');
          expect(tester.takeException(), isNull);
          expect(app.cutOff, isEmpty, reason: part);
          await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
          if (system == TargetPlatform.android) {
            await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
          }
        }

        final words = app.words;
        await app.openFile(
          read('engine/limited.pdf').copyWith(name: 'Statement of the bank for November.pdf'),
        );
        final lock = find.byTooltip(words.notAllowedTitle);
        expect(tester.getSize(find.byType(LimitsButton)).shortestSide, greaterThanOrEqualTo(48));
        final shownName = find.textContaining('Statement of the bank').first;
        expect(tester.getSize(shownName).width, greaterThanOrEqualTo(70));
        await look('bar');

        await app.tap(lock);
        // Only the buttons stay in sight, whatever is above them.
        expect(find.text(words.close).hitTestable(), findsOneWidget);
        expect(find.text(words.haveOwnerPassword).hitTestable(), findsOneWidget);
        await look('more');
        await app.tapText(words.close);
        expect(find.text(words.haveOwnerPassword), findsNothing);

        app.controller.toggleAllTools();
        await app.settle();
        await look('tools');
        if (size.width < wideLayoutWidth) await app.tap(find.byIcon(Icons.close).last);
        await app.tapButton(words.more);
        await look('menu');
        await tester.tapAt(const Offset(4, 4));
        await app.settle();

        await app.tap(lock);
        await app.tapText(words.haveOwnerPassword);
        await type(app, 'owner');
        expect(lock, findsNothing);
        await look('lifted');
        await app.tapButton(words.limitsLifted);
        expect(find.text(words.limitsLiftedText), findsOneWidget);
        expect(find.text(words.haveOwnerPassword), findsNothing);
        await look('lifted more');
        semantics.dispose();
      });
    }

    testWidgets('lists what this file allows', (tester) async {
      final app = await AppTester.start(tester);
      Future<List<List<String>>> usesOf(String path, {String? password}) async {
        await app.openFile(read(path, password: password));
        await app.tapButton(_sign);
        await app.picture('limits uses ${path.split('/').last}');
        final uses = [
          usesBelow(tester, englishWords.limitsYouCan),
          usesBelow(tester, englishWords.needsOwnerPassword),
        ];
        // The one that opens the file is of no use here.
        expect(
          find.textContaining('It is not the password that opens the file.').evaluate().length,
          password == null ? 0 : 1,
        );
        await app.tapText('Close');
        await app.controller.closeFile();
        await app.settle();
        return uses;
      }

      const reading = 'Read and search';
      const copy = 'Copy text, and save pages as pictures or text';
      const arrange = 'Arrange pages';
      const edit = 'Edit';
      const crop = 'Crop pages, and make the file smaller';
      const password = 'Change the password';
      expect(await usesOf('engine/restricted.pdf'), [
        [reading, copy],
        ['Print', 'Comment', 'Fill in and sign', arrange, edit, crop, password],
      ]);
      expect(await usesOf('engine/limited.pdf'), [
        [reading, 'Comment', 'Fill in and sign', arrange, crop],
        ['Print', copy, edit, password],
      ]);
      expect(await usesOf('limits/aes_128.pdf', password: 'open'), [
        [reading],
        ['Print', copy, 'Comment', 'Fill in and sign', arrange, edit, crop, password],
      ]);
      expect(await usesOf('limits/only_assembly.pdf'), [
        [reading, 'Print', copy, arrange],
        ['Comment', 'Fill in and sign', edit, crop, password],
      ]);
      expect(await usesOf('limits/only_fields.pdf'), [
        [reading, 'Print', copy, 'Fill in'],
        ['Comment', 'Add text', 'Add a signature', arrange, edit, crop, password],
      ]);
      expect(await usesOf('limits/low_printing.pdf'), [
        [reading, copy, 'Comment', 'Fill in and sign', arrange, edit, crop],
        ['Print', password],
      ]);
    });

    testWidgets('is not on a file that only needs a password, or is free for all', (tester) async {
      final app = await AppTester.start(tester);
      await app.openFile(read('locked.pdf', password: 'secret'));
      expect(app.controller.file.facts!.needsPassword, isTrue);
      expect(find.byType(LimitsButton), findsNothing);
      await app.controller.closeFile();
      await app.open('beta.pdf');
      expect(find.byType(LimitsButton), findsNothing);
      await app.tapButton('More');
      expect(find.byType(OwnerLock), findsNothing);
    });

    testWidgets('is open for the owner, and closed again the next time', (tester) async {
      final app = await AppTester.start(tester);
      await app.openFile(read('limits/aes_256.pdf', password: 'owner'));
      expect(find.byTooltip(_openSign), findsOneWidget);
      await app.controller.closeFile();
      await app.settle();
      await app.openFile(read('limits/aes_256.pdf', password: 'open'));
      expect(find.byTooltip(_sign), findsOneWidget);
      await app.tapButton(_sign);
      await app.tapText('I have the password');
      await app.tapText('Cancel');
      expect(find.byTooltip(_sign), findsOneWidget);
    });

    testWidgets('leaves room for the name of a changed file', (tester) async {
      for (final (size, text) in [(phone, 1.0), (const Size(360, 720), 1.0), (smallPhone, 2.0)]) {
        final app = await AppTester.start(tester, size: size, text: text);
        await app.openFile(read('engine/limited.pdf').copyWith(name: 'Statement of the bank.pdf'));
        app.controller.open(cropTool).ignore();
        await app.settle();
        (app.controller.work! as CropWork).moveEdges(1, top: 0.2, step: 1);
        await app.settle(2);
        await app.tapText('Done');
        await app.until(() => app.controller.tool == null);
        await app.picture('limits changed ${size.width}');
        expect(tester.getSize(find.text('Statement of the bank')).width, greaterThanOrEqualTo(64));
        if (find.byTooltip(_sign).evaluate().isEmpty) {
          expect(size, smallPhone);
          await app.tapButton('More');
          await app.picture('limits changed menu');
          await app.tapText(_sign);
        } else {
          await app.tapButton(_sign);
        }
        expect(find.text('You can'), findsOneWidget);
        await app.tapText('Close');
        expect(tester.takeException(), isNull);
      }
    });

    testWidgets('keeps the work of an open tool', variant: onComputer, (tester) async {
      final app = await AppTester.start(tester, size: computer);
      await app.open('engine/limited.pdf', tool: cropTool);
      (app.controller.work! as CropWork).moveEdges(1, top: 0.2, step: 1);
      await app.settle(2);
      await app.tapButton(_sign);
      await app.tapText('I have the password');
      await app.until(() => find.byType(TextField).evaluate().isNotEmpty);
      await type(app, 'owner');
      await app.until(() => app.controller.file.facts!.allowsPrinting);
      final file = app.controller.file;
      expect((file.isChanged, file.canUndo, file.file.password), (true, true, 'owner'));
      expect(find.byTooltip(_openSign), findsOneWidget);
    });

    testWidgets('of a tab shows that file first', variant: onComputer, (tester) async {
      final app = await AppTester.start(tester, size: computer);
      await app.open('engine/limited.pdf');
      await app.open('beta.pdf');
      expect(app.controller.file.file.name, 'beta.pdf');
      await app.tapButton(_sign);
      expect(app.workspace.active!.file.file.name, 'limited.pdf');
      await app.tapText('I have the password');
      await type(app, 'owner');
      expect(app.workspace.tabs.first.file.facts!.allowsPrinting, isTrue);
    });
  });

  group('the sign on a tool', () {
    const locked = {
      'Comment',
      'Fill in and sign',
      'Edit',
      'Arrange pages',
      'Crop pages',
      'Make smaller',
      'Password',
    };

    Set<String> lockedTools(WidgetTester tester) => {
      for (final tile in tester.widgetList<ListTile>(
        find.ancestor(of: find.byType(OwnerLock), matching: find.byType(ListTile)),
      ))
        (tile.title! as Text).data!,
    };

    testWidgets('is there when it asks for the owner password', (tester) async {
      final semantics = tester.ensureSemantics();
      final app = await AppTester.start(tester);
      await app.open('engine/restricted.pdf');
      app.controller.toggleAllTools();
      await app.settle();
      expect(lockedTools(tester), locked);
      expect(
        find.bySemanticsLabel(RegExp('Crop pages.*Needs the owner password', dotAll: true)),
        findsOneWidget,
      );
      expect(find.bySemanticsLabel(RegExp('Combine.*Needs the owner password', dotAll: true)), findsNothing);
      await app.tapText('Crop pages');
      expect(find.text('I have the password'), findsOneWidget);
      await app.tapText('Go back');
      await app.tapButton('More');
      expect(lockedTools(tester), {'Print', 'Make smaller', 'Password'});
      semantics.dispose();
    });

    testWidgets('is not on arranging when the owner allows only that', (tester) async {
      final app = await AppTester.start(tester);
      await app.open('limits/only_assembly.pdf');
      app.controller.toggleAllTools();
      await app.settle();
      expect(lockedTools(tester), locked.difference({'Arrange pages'}));
      await app.tapText('Crop pages');
      expect(find.text('I have the password'), findsOneWidget);
      await app.tapText('Go back');
      app.controller.open(arrangeTool).ignore();
      await app.settle();
      expect(app.controller.tool, arrangeTool);
    });

    testWidgets('is there for what copies or prints', (tester) async {
      final app = await AppTester.start(tester);
      await app.open('engine/limited.pdf');
      app.controller.toggleAllTools();
      await app.settle();
      expect(lockedTools(tester), {'Edit', 'Password', 'Save as pictures or text'});
      await app.tap(find.byIcon(Icons.close).last);
      await app.tapButton('More');
      expect(lockedTools(tester), {'Password', 'Print'});
    });

    test('is not on an old kind of form, which no password makes usable', () {
      const facts = PdfFacts(
        pageCount: 1,
        isEncrypted: true,
        certificateSignatures: 0,
        allowsArranging: false,
        allowsFilling: false,
        allowsCopying: false,
        isDynamicForm: true,
      );
      expect((needsOwner(facts, cropTool), needsOwner(facts, exportTool)), (false, true));
    });
  });

  group('a file that could not be looked at', () {
    const unknown = 'could not check the limits of this file';

    Future<void> copy(WidgetTester tester) async {
      await tester.sendKeyDownEvent(LogicalKeyboardKey.controlLeft);
      await tester.sendKeyEvent(LogicalKeyboardKey.keyC);
      await tester.sendKeyUpEvent(LogicalKeyboardKey.controlLeft);
    }

    testWidgets('can only be read when it is locked', variant: onComputer, (tester) async {
      final editor = WatchedEditor.install()..canInspect = false;
      final app = await AppTester.start(tester, size: computer);
      await app.open('limits/no_printing.pdf');
      final controller = app.controller;
      Future<void> refuses(Future<Object?> Function() action) async {
        action().ignore();
        await app.settle();
        expect(find.textContaining(unknown), findsOneWidget);
        expect(controller.tool, isNull);
        expect(app.files.done, isEmpty);
        ScaffoldMessenger.of(tester.element(find.textContaining(unknown))).removeCurrentSnackBar();
        await app.settle(2);
        expect(find.textContaining(unknown), findsNothing);
      }

      for (final tool in allTools.whereType<DocumentTool>()) {
        await refuses(() => controller.open(tool));
      }
      await refuses(controller.print);
      controller.reader!.takeFocus();
      await app.settle(2);
      await refuses(() => copy(tester));
      controller.reader!.selectAll();
      await app.settle(2);
      await refuses(() async => controller.reader!.copySelection());
      // Nobody knows of any limits, or whether a password would help.
      expect(find.byTooltip(_sign), findsNothing);
      expect(find.byTooltip(_openSign), findsNothing);
      controller.toggleAllTools();
      await app.settle();
      expect(find.byType(OwnerLock), findsNothing);
      await controller.closeFile();
      await app.settle();

      editor.canInspect = true;
      await app.open('limits/no_printing.pdf');
      expect(find.byTooltip(_sign), findsOneWidget);
    });

    for (final (size, text, inDhivehi) in [(phone, 1.0, false), (smallPhone, 2.0, true)]) {
      testWidgets('says so in the menu of a phone ${size.width.round()} wide', (tester) async {
        WatchedEditor.install().canInspect = false;
        final app = await AppTester.start(tester, size: size, text: text, inDhivehi: inDhivehi);
        final words = app.words;
        await app.open('limits/no_printing.pdf');
        await app.tapButton(words.more);
        expect(find.byType(OwnerLock), findsNothing);
        expect(find.text(words.printingNotAllowed), findsNothing);
        await app.tapText(words.print);
        expect(find.text(words.limitsNotKnown), findsOneWidget);
        await app.picture('limits unknown phone ${size.width.round()}');
        expect(app.files.done, isEmpty);
        expect(tester.takeException(), isNull);
      });
    }

    testWidgets('can be used like any other when it is not locked', variant: onComputer, (tester) async {
      WatchedEditor.install().canInspect = false;
      final app = await AppTester.start(tester, size: computer);
      await app.open('beta.pdf');
      expect(app.controller.file.facts, isNull);
      app.controller.print().ignore();
      await app.settle();
      expect(app.files.done, ['print beta.pdf']);
      app.controller.open(cropTool).ignore();
      await app.settle();
      expect(app.controller.tool, cropTool);
    });

    testWidgets('leaves the sign in the list of recent files', (tester) async {
      final editor = WatchedEditor.install();
      final app = await AppTester.start(tester);
      final recent = app.workspace.recentFiles;
      for (final canInspect in [true, false]) {
        editor.canInspect = canInspect;
        await app.open('limits/no_printing.pdf');
        await app.until(() => recent.files.isNotEmpty);
        expect(recent.files.single.isLimited, isTrue);
        await app.controller.closeFile();
        await app.settle();
      }
    });

    test('is known to be locked from its own words', () {
      for (final MapEntry(key: name, value: isLocked) in {
        'locked.pdf': true,
        'engine/limited.pdf': true,
        'limits/rc4_40.pdf': true,
        // Most of what they say is packed.
        'engine/packed.pdf': true,
        'engine/linear.pdf': false,
        'beta.pdf': false,
      }.entries) {
        expect(saysLocked(read(name).bytes), isLocked, reason: name);
      }
      for (final MapEntry(key: text, value: isLocked) in {
        '/Encryp': false,
        'trailer<</Encrypt 5 0 R>>': true,
        'trailer<</Encrypt<</Filter/Standard>>>>': true,
        '/Encrypt\n5 0 R': true,
        '<</Type/Catalog/EncryptMetadata false>>': false,
        '<</AFRelationship/EncryptedPayload>>': false,
        '/EncryptedPayload 4 0 R/Encrypt 5 0 R': true,
      }.entries) {
        expect(saysLocked(utf8.encode(text)), isLocked, reason: text);
      }
    });
  });

  group('the list of recent files', () {
    for (final (name, size, text, system) in [
      ('phone', phone, 1.0, TargetPlatform.android),
      ('small phone', smallPhone, 2.0, TargetPlatform.android),
      ('computer', computer, 1.0, TargetPlatform.linux),
    ]) {
      testWidgets('has a sign on a $name', variant: TargetPlatformVariant.only(system), (tester) async {
        final semantics = tester.ensureSemantics();
        final app = await AppTester.start(tester, size: size, text: text);
        await app.open('beta.pdf');
        await app.openFile(
          read('engine/limited.pdf').copyWith(name: 'A long name for the statement of the bank.pdf'),
        );
        final recent = app.workspace.recentFiles;
        await app.until(() => recent.files.length == 2);
        expect([for (final file in recent.files) file.isLimited], [true, false]);
        app.workspace.show(null);
        await app.settle();
        expect(
          find.bySemanticsLabel(RegExp('statement of the bank.*limited by its owner', dotAll: true)),
          findsOneWidget,
        );
        expect(find.bySemanticsLabel(RegExp('beta.*limited by its owner', dotAll: true)), findsNothing);
        await app.picture('limits recent $name');
        await app.tap(find.byTooltip('More for A long name for the statement of the bank.pdf'));
        await app.picture('limits recent menu $name');
        expect(tester.takeException(), isNull);
        semantics.dispose();
      });
    }

    test('keeps it on disk, and reads a list without it', () async {
      final bytes = File('test/fixtures/beta.pdf').readAsBytesSync();
      final file = PdfFile(name: 'a.pdf', bytes: bytes);
      final list = RecentFiles(directory: folder);
      await list.add(file, isLimited: true);
      // A star, and an opening where nobody could look, leave it.
      await list.setStarred(list.files.single, true);
      await list.add(file);
      final again = RecentFiles(directory: folder);
      await again.load();
      expect((again.files.single.isLimited, again.files.single.isStarred), (true, true));
      await again.add(file, isLimited: false);
      expect(again.files.single.isLimited, isFalse);

      final index = File('${folder.path}/index.json');
      expect((jsonDecode(index.readAsStringSync()) as List).single, isNot(contains('limited')));
      await list.load();
      expect(list.files.single.isLimited, isFalse);
    });
  });
}
