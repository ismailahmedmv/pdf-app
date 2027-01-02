import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:path/path.dart' as p;
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/drafts/draft_keeper.dart';
import 'package:pdf_app/drafts/draft_store.dart';
import 'package:pdf_app/files/content_key.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/files/share_folder.dart';
import 'package:pdf_app/home/kept_view.dart';
import 'package:pdf_app/shrink/file_size.dart';
import 'package:pdf_app/sign/details_store.dart';
import 'package:pdf_app/sign/ink_color.dart';
import 'package:pdf_app/sign/signature_art.dart';
import 'package:pdf_app/sign/signature_store.dart';
import 'package:pdf_app/words/words.dart';
import 'package:pdf_app/workspace/workspace.dart';

import '../app_tester.dart';
import '../drafts/draft_tester.dart';
import '../reader/memory_storage.dart';

const _names = ['Garden guide.pdf', 'Pass request.pdf', 'Electricity bill.pdf'];

/// Cannot delete anything.
class _StuckSignature extends SignatureStore {
  const _StuckSignature();
  @override
  Future<void> delete() async => throw const FileSystemException('stuck');
}

/// Can delete only the second time.
class _HesitantSignature extends SignatureStore {
  _HesitantSignature();
  int _tries = 0;
  @override
  Future<void> delete() => _tries++ == 0 ? throw const FileSystemException('stuck') : super.delete();
}

/// Writes nothing while the device is full.
class _Storage extends MemoryStorage {
  bool Function() isFull = () => false;

  @override
  Future<void> write(String name, String text) =>
      isFull() ? throw const FileSystemException('No space left on device') : super.write(name, text);
}

/// Writes only when it is told to, once there is something to wait for.
class _SlowStorage extends MemoryStorage {
  Completer<void>? goesOn;

  @override
  Future<void> write(String name, String text) async {
    await goesOn?.future;
    await super.write(name, text);
  }
}

/// Says how much there is only when it is told to.
class _SlowSignature extends SignatureStore {
  _SlowSignature();
  final answer = Completer<int>();
  @override
  Future<int> size() => answer.future;
}

/// Deletes only when it is told to.
class _PatientSignature extends SignatureStore {
  _PatientSignature();
  final goesOn = Completer<void>();
  @override
  Future<void> delete() async {
    await goesOn.future;
    await super.delete();
  }
}

/// The app on a device where [keep] has left something of everything.
class _Device {
  _Device(this.tester);
  final WidgetTester tester;
  final storage = _Storage();
  late final Directory folder;
  late AppTester app;

  static const _channel = MethodChannel('plugins.flutter.io/path_provider');

  void prepare() {
    folder = Directory.systemTemp.createTempSync('kept');
    final messenger = TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger
      ..setMockMethodCallHandler(_channel, (_) async => folder.path);
    addTearDown(() {
      messenger.setMockMethodCallHandler(_channel, null);
      signatureStore = const SignatureStore();
      folder.deleteSync(recursive: true);
    });
  }

  /// Three recent files of which one has a star, places in two files with three bookmarks, two pieces of unfinished
  /// work, a signature, two details for forms and a copy that was shared.
  Future<void> keep() => tester.runAsync(() async {
    final recent = Directory(p.join(folder.path, 'recent'))..createSync();
    final list = <Object>[];
    final memory = ReadingMemory(storage: storage);
    for (final (i, name) in _names.indexed) {
      final bytes = File('test/fixtures/${['beta', 'form', 'locked'][i]}.pdf').readAsBytesSync();
      File(p.join(recent.path, '$i.pdf')).writeAsBytesSync(bytes);
      final content = await contentKey(bytes);
      list.add({
        'id': '$i',
        'name': name,
        'size': bytes.length,
        'openedAt': DateTime.now().subtract(Duration(days: i)).millisecondsSinceEpoch,
        'starred': i == 0,
        'content': content,
      });
      if (i == 2) continue;
      await memory.changeNotes(content, (old) => old.withPage(2).withBookmark(const Bookmark(2)));
      if (i == 0) await memory.changeNotes(content, (old) => old.withBookmark(const Bookmark(1)));
    }
    File(p.join(recent.path, 'index.json')).writeAsStringSync(jsonEncode(list));
    await signatureStore.save(const TypedSignature('Mariyam', InkColor.blue));
    for (final text in ['12 Palm Road', 'Mariyam Ali']) {
      await detailsStore.add(text);
    }
    await addWork('Scan 1.pdf');
    await addWork('Scan 2.pdf');
    await ShareFolder().add(PdfFile(name: 'shared.pdf', bytes: Uint8List(5000)));
  });

  Future<void> addWork(String name) =>
      DraftStore().add(AppTester.read('test/fixtures/form.pdf').copyWith(name: name), tool: 'scan');

  Future<void> start({
    Size size = phone,
    double text = 1,
    bool isDark = false,
    bool inDhivehi = false,
  }) async {
    DraftKeeper.running.clear();
    app = await AppTester.start(
      tester,
      size: size,
      text: text,
      isDark: isDark,
      inDhivehi: inDhivehi,
      storage: storage,
    );
    await rest();
  }

  Future<void> rest() => app.until(() => DraftKeeper.running.isEmpty);

  /// Turns a page of the open file, which leaves unfinished work, and shows the page again.
  Future<void> turnPage() async {
    final drafts = DraftTester(tester)..app = app;
    await drafts.turnPage();
    await drafts.wait();
    workspace.show(null);
    await app.until(() => find.text(words.keptOpen).evaluate().isNotEmpty);
  }

  /// The way of a person: the settings, and there the page.
  Future<void> show() async {
    if (find.text(words.settingsAndAbout).evaluate().isEmpty) {
      await app.tapButton(words.settingsAndAbout);
    } else {
      await app.tapText(words.settingsAndAbout);
    }
    await app.tapText(words.whatAppKeeps);
    await untilCounted();
  }

  Words get words => app.words;

  Future<void> untilCounted() => app.until(() => find.text(words.keptCounting).evaluate().isEmpty);

  Finder tile(String title) => find.ancestor(of: find.text(title), matching: find.byType(ListTile));
  Finder button(String title) => find.descendant(of: tile(title), matching: find.byType(TextButton));

  /// What the page says about [title].
  String about(String title) => tester
      .widgetList<Text>(find.descendant(of: tile(title), matching: find.byType(Text)))
      .map((text) => text.data!)
      .firstWhere((text) => text != title);

  /// Waits until the page says this about [title].
  Future<void> says(String title, Object text) async {
    await app.until(() => wrapMatcher(text).matches(about(title), {}));
    expect(about(title), text);
  }

  /// The size on top.
  String get total =>
      tester.widget<Text>(find.descendant(of: find.byType(Card), matching: find.byType(Text)).first).data!;

  Future<void> delete(String title) async => app.tap(button(title));

  Future<void> answer(String text) =>
      app.tap(find.descendant(of: find.byWidgetPredicate(_isQuestion), matching: find.text(text)));

  /// The message at the bottom, which goes after a while.
  Future<String> message() async {
    final text = find.descendant(of: find.byType(SnackBar), matching: find.byType(Text));
    await app.until(() => text.evaluate().isNotEmpty);
    return tester.widget<Text>(text.last).data!;
  }

  static bool _isQuestion(Widget widget) => widget is AlertDialog;

  bool get asks => find.byWidgetPredicate(_isQuestion).evaluate().isNotEmpty;

  /// The names of all files below [part] of the private folder.
  List<String> left(String part) {
    final found = Directory(p.join(folder.path, part));
    return [
      if (found.existsSync())
        for (final entry in found.listSync(recursive: true))
          if (entry is File) p.basename(entry.path),
    ]..sort();
  }

  int get drafts => left('drafts').where((name) => name == 'draft.json').length;
  bool get hasSignature => File(p.join(folder.path, 'signature.json')).existsSync();
  Workspace get workspace => app.workspace;
}

void main() {
  setUpAll(AppTester.prepare);

  Future<_Device> open(
    WidgetTester tester, {
    Size size = phone,
    double text = 1,
    bool isDark = false,
    bool inDhivehi = false,
  }) async {
    final device = _Device(tester)..prepare();
    await device.keep();
    await device.start(size: size, text: text, isDark: isDark, inDhivehi: inDhivehi);
    await device.show();
    return device;
  }

  const recent = 'Recent files', work = 'Unfinished work', places = 'Reading places and bookmarks';
  const signature = 'Your signature', details = 'Your details', temporary = 'Temporary copies';

  testWidgets('shows each part, and how much room everything takes', (tester) async {
    final device = await open(tester);
    int sizeOf(Directory folder) => [
      for (final entry in folder.listSync(recursive: true))
        if (entry is File) entry.lengthSync(),
    ].fold(0, (sum, size) => sum + size);
    int size(String part) => sizeOf(Directory(p.join(device.folder.path, part)));

    final notes = device.storage.texts['reading_notes.json']!.length;
    final own = [
      for (final name in ['signature.json', 'details.json'])
        File(p.join(device.folder.path, name)).lengthSync(),
    ].reduce((a, b) => a + b);
    final copies = size('recent') - File(p.join(device.folder.path, 'recent', 'index.json')).lengthSync();
    expect(device.about(recent), '3 copies, ${fileSizeText(copies)}');
    expect(device.about(work), startsWith('2 files, ${fileSizeText(size('drafts'))}\n'));
    expect(device.about(work), contains('do not touch for 30 days is deleted'));
    expect(device.about(places), 'For 2 files');
    expect(device.about(signature), 'Kept because you asked for it');
    expect(device.about(details), '2 texts, kept because you asked for it');
    expect(device.about(temporary), startsWith('5 KB\nAnother app may still need'));
    expect(device.total, fileSizeText(copies + size('drafts') + notes + own + size('pdf_app_shared')));
    expect(find.textContaining('Your own files are not part of it.'), findsOneWidget);
    expect(find.text('Files that are open'), findsNothing);
    await device.app.picture('phone kept');
  });

  group('deletes', () {
    testWidgets('the copies of recent files, with or without the starred ones', (tester) async {
      final device = await open(tester);
      await device.delete(recent);
      expect(find.text('One file has a star. You can keep it, with its bookmarks.'), findsOneWidget);
      await device.app.picture('phone kept recent');
      await device.answer('Cancel');
      expect(device.workspace.recentFiles.files, hasLength(3));

      await device.delete(recent);
      await device.answer('Keep starred');
      await device.says(recent, startsWith('1 copy, '));
      await device.says(places, 'For 1 file');
      expect(device.workspace.recentFiles.files.single.name, 'Garden guide.pdf');
      expect(device.left('recent'), ['0.pdf', 'index.json']);

      await device.delete(recent);
      await device.answer('Delete all');
      expect(await device.message(), 'Deleted: $recent');
      await device.says(recent, 'None');
      await device.says(places, 'None');
      expect(device.button(recent), findsNothing);
      expect(device.button(places), findsNothing);
      expect(device.left('recent'), ['index.json']);
      expect((device.drafts, device.hasSignature), (2, true));
      await device.app.tapButton('Back');
      await device.app.tapButton('Back');
      expect(find.text('Garden guide.pdf'), findsNothing);
      expect(find.text('Scan 1.pdf'), findsOneWidget);
    });

    testWidgets('details for forms, one by one or all', (tester) async {
      final device = await open(tester);
      await device.delete(details);
      await device.app.picture('phone kept details');
      await device.app.tapButton('Delete 12 Palm Road');
      expect(find.text('12 Palm Road'), findsNothing);
      await device.answer('Close');
      await device.says(details, '1 text, kept because you asked for it');
      await device.delete(details);
      await device.answer('Delete all');
      expect(await device.message(), 'Deleted: $details');
      await device.says(details, startsWith('None yet.'));
      expect(device.button(details), findsNothing);
      expect(File(p.join(device.folder.path, 'details.json')).readAsStringSync(), '[]');
      expect(device.hasSignature, isTrue);
    });

    testWidgets('the last detail while its window closes, and nothing else closes', (tester) async {
      final storage = _SlowStorage();
      // Outside the clock of the test, where [keep] waits for it.
      await tester.runAsync(() async {
        final usual = detailsStore;
        addTearDown(() => detailsStore = usual);
        detailsStore = DetailsStore(storage: storage);
      });
      final device = await open(tester);
      await device.delete(details);
      await device.app.tapButton('Delete 12 Palm Road');
      storage.goesOn = Completer();
      await tester.tap(find.byTooltip('Delete Mariyam Ali'));
      await tester.tap(find.text('Close'));
      await tester.pump();
      await tester.pump(const Duration(milliseconds: 20));
      // The window is still sliding out of sight.
      expect(find.byType(AlertDialog), findsOneWidget);
      storage.goesOn!.complete();
      await device.app.settle();
      expect(detailsStore.texts.value, isEmpty);
      expect(find.byType(AlertDialog), findsNothing);
      expect(find.byType(KeptView), findsOneWidget);
    });

    testWidgets('unfinished work, after it says how much goes', (tester) async {
      final device = await open(tester);
      await device.delete(work);
      expect(find.textContaining(RegExp(r'^What you did in 2 files goes \(\d+ KB\)\.')), findsOneWidget);
      expect(find.textContaining('A new file that you never saved'), findsOneWidget);
      await device.app.picture('phone kept work');
      await device.answer('Cancel');
      expect(device.drafts, 2);
      await device.delete(work);
      await device.answer('Delete');
      expect(await device.message(), 'Deleted: $work');
      await device.says(work, startsWith('None'));
      expect((device.button(work).evaluate().length, device.left('drafts').length), (0, 0));
      expect(device.workspace.recentFiles.files, hasLength(3));
    });

    testWidgets('work that cannot be read, which may be a new file too', (tester) async {
      final device = _Device(tester)..prepare();
      await tester.runAsync(() => device.addWork('Scan 1.pdf'));
      for (final file in Directory(p.join(device.folder.path, 'drafts')).listSync(recursive: true)) {
        if (p.basename(file.path) == 'draft.json') File(file.path).writeAsStringSync('{');
      }
      await device.start();
      await device.show();
      await device.delete(work);
      expect(find.textContaining('A new file that you never saved'), findsOneWidget);
      await device.answer('Cancel');
      await device.app.tapText('Delete everything');
      expect(find.textContaining('A new file that you never saved'), findsOneWidget);
    });

    testWidgets('no work in a file that is open, and names it separately', (tester) async {
      final device = await open(tester);
      await device.app.openFile(AppTester.read('test/fixtures/beta.pdf'));
      await device.turnPage();
      expect(device.drafts, 3);
      await device.says(work, startsWith('2 files, '));
      await device.says('Files that are open', matches(RegExp(r'^\d+ KB for your work and for undo\.')));
      expect(device.button('Files that are open'), findsNothing);
      await device.app.picture('phone kept open file');
      await device.delete(work);
      expect(find.textContaining('What you did in 2 files goes'), findsOneWidget);
      await device.answer('Delete');
      await device.says(work, startsWith('None'));
      expect(device.drafts, 1);
      device.workspace.show(device.workspace.tabs.single);
      await device.app.settle();
      expect(device.app.controller.file.isChanged, isTrue);
    });

    testWidgets('bookmarks after a question, and only places without one', (tester) async {
      final device = await open(tester);
      await device.delete(places);
      expect(find.textContaining('Your 3 bookmarks go'), findsOneWidget);
      await device.app.picture('phone kept places');
      await device.answer('Cancel');
      expect(device.about(places), 'For 2 files');
      await device.delete(places);
      await device.answer('Delete');
      await device.says(places, 'None');
      expect(device.storage.texts['reading_notes.json'], '{}');
      expect(device.workspace.recentFiles.files, hasLength(3));

      await tester.runAsync(() => readingMemory.changeNotes('a', (old) => old.withPage(4)));
      await device.app.tapButton('Back');
      await device.app.tapText('What this app keeps');
      await device.says(places, 'For 1 file');
      await device.delete(places);
      expect(device.asks, isFalse);
      await device.says(places, 'None');
    });

    testWidgets('the signature, after it shows it', (tester) async {
      final device = await open(tester);
      await device.app.tap(find.text('Show').first);
      expect(find.bySemanticsLabel('Your signature'), findsWidgets);
      await device.app.picture('phone signature');
      await device.answer('Close');
      expect(device.hasSignature, isTrue);
      await device.app.tap(find.text('Show').first);
      await device.answer('Delete from this device');
      expect(await device.message(), 'Your signature was deleted from this device.');
      await device.says(signature, startsWith('None yet.'));
      expect(device.hasSignature, isFalse);
      expect(find.text('Show'), findsOneWidget, reason: 'only for the details');
    });

    testWidgets('and shows it, with nothing else to tap meanwhile', (tester) async {
      final device = await open(tester);
      final patient = signatureStore = _PatientSignature();
      await device.app.tap(find.text('Show').first);
      await device.answer('Delete from this device');
      expect(device.about(signature), 'Deleting…');
      expect(device.about(recent), startsWith('3 copies, '));
      bool isOff(Finder button) => tester.widget<ButtonStyleButton>(button).onPressed == null;
      final everything = find.widgetWithText(OutlinedButton, 'Delete everything');
      expect([device.button(recent), device.button(work), everything].map(isOff), everyElement(isTrue));
      expect(tester.widget<SwitchListTile>(find.byType(SwitchListTile)).onChanged, isNull);
      await device.app.picture('phone kept deleting');
      patient.goesOn.complete();
      await device.says(signature, startsWith('None yet.'));
      expect([device.button(recent), device.button(work), everything].map(isOff), everyElement(isFalse));
      expect(tester.widget<SwitchListTile>(find.byType(SwitchListTile)).onChanged, isNotNull);
    });

    testWidgets('a signature that cannot be read', (tester) async {
      final device = await open(tester);
      File(p.join(device.folder.path, 'signature.json')).writeAsStringSync('{');
      await device.app.tapButton('Back');
      await device.app.tapText('What this app keeps');
      await device.says(signature, 'This could not be read.');
      await device.delete(signature);
      expect(find.textContaining('You can make a new one when you sign a file.'), findsOneWidget);
      await device.app.picture('phone kept unreadable signature');
      await device.answer('Cancel');
      expect(device.hasSignature, isTrue);
      await device.delete(signature);
      await device.answer('Delete');
      await device.says(signature, startsWith('None yet.'));
      expect(device.hasSignature, isFalse);
    });

    testWidgets('temporary copies, which are gone from the page then', (tester) async {
      final device = await open(tester);
      await device.delete(temporary);
      expect(find.textContaining('such as an email that is not sent yet'), findsOneWidget);
      await device.answer('Cancel');
      expect(device.left('pdf_app_shared'), ['shared.pdf']);
      await device.delete(temporary);
      await device.answer('Delete');
      await device.app.until(() => find.text(temporary).evaluate().isEmpty);
      expect((find.text(temporary).evaluate().length, device.left('pdf_app_shared').length), (0, 0));
    });
  });

  group('delete everything', () {
    testWidgets('names what goes and what stays', (tester) async {
      final device = await open(tester);
      await device.app.tapText('Delete everything');
      final question = find.byWidgetPredicate(_Device._isQuestion);
      Finder said(String text) => find.descendant(of: question, matching: find.textContaining(text));
      for (final part in [recent, work, places, signature, temporary]) {
        expect(said(part), findsOneWidget, reason: part);
      }
      expect(said('1 file with a star is among them.'), findsOneWidget);
      expect(said('A new file that you never saved, such as a scan, goes too.'), findsOneWidget);
      expect(said('Your own files stay, and so do the language and the other settings.'), findsOneWidget);
      expect(said('Files that are open'), findsNothing);
      await device.app.picture('phone kept everything');
      await device.answer('Cancel');
      expect((device.drafts, device.hasSignature, device.about(places)), (2, true, 'For 2 files'));

      await readingMemory.changeSettings((old) => old.copyWith(language: AppLanguage.english));
      await device.app.tapText('Delete everything');
      await device.answer('Delete everything');
      expect(await device.message(), 'Everything was deleted.');
      expect(device.workspace.recentFiles.files, isEmpty);
      expect(
        [
          for (final part in ['recent', 'drafts', 'pdf_app_shared']) device.left(part),
        ],
        [
          ['index.json'],
          isEmpty,
          isEmpty,
        ],
      );
      expect((device.hasSignature, device.storage.texts['reading_notes.json']), (false, '{}'));
      expect(readingMemory.current.value.language, AppLanguage.english);
      await device.app.until(() => device.total == '0 KB');
      expect(device.total, '0 KB');
      final everything = find.ancestor(
        of: find.text('Delete everything'),
        matching: find.byWidgetPredicate((widget) => widget is OutlinedButton),
      );
      expect(tester.widget<OutlinedButton>(everything).onPressed, isNull);
      await device.app.picture('phone kept nothing');
    });

    testWidgets('does the rest when some parts cannot go, and says which are left', (tester) async {
      final device = await open(tester);
      signatureStore = const _StuckSignature();
      device.storage.isBroken = true;
      await device.app.tapText('Delete everything');
      await device.answer('Delete everything');
      expect(await device.message(), 'Could not be deleted: $places, $signature. Please try again.');
      expect((device.drafts, device.left('pdf_app_shared').length), (0, 0));
      await device.says(places, 'This could not be read.');

      // Once the disk is well again, the same buttons work.
      signatureStore = const SignatureStore();
      device.storage.isBroken = false;
      // The message lies over the button until it goes.
      await tester.pump(const Duration(seconds: 5));
      await tester.pumpAndSettle();
      await device.app.tapText('Delete everything');
      await device.answer('Delete everything');
      expect(await device.message(), 'Everything was deleted.');
      await device.says(places, 'None');
      expect(device.hasSignature, isFalse);
    });

    testWidgets('needs one tap also when the device is full', (tester) async {
      final device = await open(tester);
      signatureStore = _HesitantSignature();
      device.storage.isFull = () =>
          device.drafts > 0 || device.left('pdf_app_shared').isNotEmpty || device.left('recent').length > 1;
      await device.app.tapText('Delete everything');
      await device.answer('Delete everything');
      expect(await device.message(), 'Everything was deleted.');
      await device.app.until(() => device.total == '0 KB');
      expect((device.total, device.hasSignature), ('0 KB', false));
      expect(device.storage.texts['reading_notes.json'], '{}');
    });

    testWidgets('leaves a file alone that is open', (tester) async {
      final device = await open(tester);
      await device.app.openFile(AppTester.read('test/fixtures/beta.pdf'));
      await device.turnPage();
      final file = device.workspace.tabs.single.file.file;
      await device.app.tapText('Delete everything');
      expect(find.textContaining('Files that are open stay open, with your work in them.'), findsOneWidget);
      await device.answer('Delete everything');
      expect(await device.message(), 'Everything was deleted.');
      await device.says('Files that are open', endsWith('It goes when you close them.'));
      expect(device.drafts, 1);
      device.workspace.show(device.workspace.tabs.single);
      await device.app.settle();
      expect((identical(device.app.controller.file.file, file), device.app.controller.canUndo), (true, true));
    });
  });

  testWidgets('says that the size may be larger when a part cannot be read', (tester) async {
    final device = await open(tester);
    expect(device.total, matches(r'^\d+ KB$'));
    device.storage.isBroken = true;
    await device.app.tapButton('Back');
    await device.app.tapText('What this app keeps');
    await device.says(places, 'This could not be read.');
    await device.untilCounted();
    expect(device.total, matches(r'^At least \d+ KB$'));
    await device.app.picture('phone kept at least');
  });

  testWidgets('looks again when the page comes back into sight', (tester) async {
    final device = await open(tester);
    expect(device.about(work), startsWith('2 files, '));
    device.app.tester.binding.handleAppLifecycleStateChanged(AppLifecycleState.inactive);
    await tester.runAsync(() => device.addWork('Scan 3.pdf'));
    device.app.tester.binding.handleAppLifecycleStateChanged(AppLifecycleState.resumed);
    await device.says(work, startsWith('3 files, '));
  });

  testWidgets('shows what is known while the rest is still counted', (tester) async {
    final device = await open(tester);
    final slow = signatureStore = _SlowSignature();
    await device.app.tapButton('Back');
    await device.app.tapText('What this app keeps');
    await device.app.settle();
    expect(device.about(recent), startsWith('3 copies, '));
    expect((device.about(signature), device.total), ('Counting…', 'Counting…'));
    await device.app.picture('phone kept counting');
    slow.answer.complete(100);
    await device.untilCounted();
    expect(device.about(signature), 'Kept because you asked for it');
    expect(device.total, matches(r'^\d+ KB$'));
  });

  testWidgets('a switch for the list of recent files, which asks before it empties it', (tester) async {
    final device = await open(tester);
    await device.app.tapText('Keep a list of recent files');
    expect(find.textContaining('takes out the file with a star too'), findsOneWidget);
    await device.answer('Cancel');
    expect(device.workspace.recentFiles.files, hasLength(3));
    await device.app.tapText('Keep a list of recent files');
    await device.answer('Empty the list');
    await device.says(recent, 'None');
    await device.says(places, 'None');
    expect(
      find.textContaining(
        'no copies, pages or bookmarks of your files, only unfinished work, your signature',
      ),
      findsOneWidget,
    );
    await device.app.tapText('Keep a list of recent files');
    await device.app.until(() => readingMemory.current.value.keepsFiles);
    expect(readingMemory.current.value.keepsFiles, isTrue);
  });

  testWidgets('a browser keeps only places and bookmarks', (tester) async {
    final device = await open(tester);
    await tester.pumpWidget(
      MaterialApp(
        localizationsDelegates: Words.localizationsDelegates,
        supportedLocales: Words.supportedLocales,
        home: Scaffold(body: KeptView(workspace: device.workspace, isBrowser: true)),
      ),
    );
    await device.app.until(() => find.text('Counting…').evaluate().isEmpty);
    expect(find.text('Only in this browser. The app keeps no files here.'), findsOneWidget);
    expect(find.byType(ListTile), findsOneWidget);
    expect((device.about(places), find.text('Delete everything').evaluate().length), ('For 2 files', 0));
    await tester.tap(find.text('Delete'));
    await tester.pumpAndSettle();
    await tester.tap(find.descendant(of: find.byType(AlertDialog), matching: find.text('Delete')));
    await device.app.until(() => find.text('None').evaluate().isNotEmpty);
    expect(device.about(places), 'None');
  });

  /// Brings [text] of the page into sight. The list beside it on a computer scrolls too.
  Future<void> scrollTo(WidgetTester tester, String text) => tester.scrollUntilVisible(
    find.descendant(of: find.byType(KeptView), matching: find.text(text)),
    80,
    scrollable: find.descendant(of: find.byType(KeptView), matching: find.byType(Scrollable)),
  );

  for (final (name, size, text, isDark, variant) in [
    ('phone dark', phone, 1.0, true, onAndroid),
    ('small phone', smallPhone, 2.0, false, onAndroid),
    ('tablet', tablet, 1.0, false, onAndroid),
    ('computer', computer, 1.0, false, onComputer),
    ('computer dark', computer, 1.0, true, onComputer),
  ]) {
    testWidgets('everything fits on a $name', variant: variant, (tester) async {
      final handle = tester.ensureSemantics();
      final device = await open(tester, size: size, text: text, isDark: isDark);
      await expectLater(tester, meetsGuideline(androidTapTargetGuideline));
      await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
      await expectLater(tester, meetsGuideline(textContrastGuideline));
      await device.app.picture('kept $name');
      for (final part in [recent, work, places]) {
        await scrollTo(tester, part);
        expect(find.bySemanticsLabel('Delete $part'), findsOneWidget);
      }
      await scrollTo(tester, 'Delete everything');
      await device.app.picture('kept $name end');
      await device.app.tapText('Delete everything');
      await device.app.picture('kept $name question');
      await expectLater(tester, meetsGuideline(textContrastGuideline));
      await device.answer('Delete everything');
      await device.app.picture('kept $name deleted');
      expect(tester.takeException(), isNull);
      handle.dispose();
    });
  }

  for (final (name, size, text, variant) in dhivehiScreens) {
    testWidgets('fits in Dhivehi on a $name', variant: variant, (tester) async {
      final device = await open(tester, size: size, text: text, inDhivehi: true);
      final words = device.words;
      Future<void> look(String part) async {
        await device.app.picture('Dhivehi $name kept $part');
        expect(device.app.cutOff, isEmpty, reason: part);
      }

      await look('start');
      for (final (part, title) in [
        ('recent', words.keptRecent),
        ('work', words.unfinishedWork),
        ('places', words.readingPlaces),
        ('temporary', words.temporaryCopies),
      ]) {
        await scrollTo(tester, title);
        await device.delete(title);
        await look(part);
        await device.answer(words.cancel);
      }
      await scrollTo(tester, words.deleteEverything);
      await look('end');
      await device.app.tapText(words.deleteEverything);
      await look('question');
      await device.answer(words.deleteEverything);
      await look('deleted');
      expect(tester.takeException(), isNull);
    });
  }
}
