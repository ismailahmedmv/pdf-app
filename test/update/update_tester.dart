import 'dart:convert';
import 'dart:io';

import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';
import 'package:path/path.dart' as p;
import 'package:pdf_app/comment/comment_session.dart';
import 'package:pdf_app/crop/crop_work.dart';
import 'package:pdf_app/drafts/draft_keeper.dart';
import 'package:pdf_app/drafts/draft_store.dart';
import 'package:pdf_app/files/app_storage.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/sign/sign_session.dart';
import 'package:pdf_app/sign/details_store.dart';
import 'package:pdf_app/sign/signature_art.dart';
import 'package:pdf_app/sign/signature_store.dart';
import 'package:pdf_app/words/words.dart';
import 'package:pdf_app/workspace/tool_work.dart';

import '../app_tester.dart';
import '../drafts/draft_tester.dart';
import '../reader/memory_storage.dart';

/// The password of the files that have one.
const password = 'Correct-Horse-7';

/// The settings where the app really keeps them.
class _RealStorage extends MemoryStorage {
  _RealStorage(this._tester);
  final WidgetTester _tester;
  final _real = createAppStorage();

  /// The first look is before anything lets the disk answer.
  bool _isFirst = true;

  @override
  Future<String?> read(String name) async {
    if (!_isFirst) return _real.read(name);
    _isFirst = false;
    return _tester.runAsync<String?>(() => _real.read(name));
  }

  @override
  Future<void> write(String name, String text) => _real.write(name, text);
}

/// The app on a device whose private folder outlives it, so that another version of the app can go on with it.
class UpdateTester extends DraftTester {
  UpdateTester(super.tester);

  /// With a folder for each kind that the system has, so that a version that looks in another one finds nothing.
  late Directory device;

  static const _channel = MethodChannel('plugins.flutter.io/path_provider');

  /// Starts the app with what is in [from], which stays as it is.
  Future<AppTester> startWith(Directory? from, {Size size = tablet}) async {
    // One that still runs would only change its look.
    await tester.pumpWidget(const SizedBox());
    await rest();
    device = Directory.systemTemp.createTempSync('device');
    if (from != null) DraftTester.copy(from, device);
    final own = device;
    addTearDown(() => own.deleteSync(recursive: true));
    final messenger = TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger
      ..setMockMethodCallHandler(
        _channel,
        (call) async => (Directory(p.join(own.path, call.method))..createSync()).path,
      );
    addTearDown(() => messenger.setMockMethodCallHandler(_channel, null));
    // What a stopped app was doing never ends.
    DraftKeeper.running.clear();
    app = await AppTester.start(tester, size: size, storage: _RealStorage(tester), asksLanguage: true);
    await rest();
    return app;
  }

  /// The system stops the app at this very moment, and the person starts it again.
  Future<AppTester> stopAndStartAgain() async {
    final before = Directory.systemTemp.createTempSync('stopped');
    addTearDown(() => before.deleteSync(recursive: true));
    DraftTester.copy(device, before);
    return startWith(before);
  }

  /// The files whose unfinished work the app would show if it stopped at this very moment.
  Future<List<String?>> unfinishedNow() async {
    final stopped = Directory.systemTemp.createTempSync('stopped');
    addTearDown(() => stopped.deleteSync(recursive: true));
    DraftTester.copy(device, stopped);
    final folders = stopped.listSync(recursive: true).whereType<Directory>();
    final drafts = DraftStore(directory: folders.firstWhere((folder) => p.basename(folder.path) == 'drafts'));
    await tester.runAsync(drafts.start);
    return [for (final work in drafts.unfinished) work.name];
  }

  /// Everything that the app keeps apart from unfinished work, as somebody sees it. Each version describes it with its own
  /// code, and the next one compares the texts, so keep them as they are.
  Future<Map<String, Object?>> describe() async {
    final settings = await waitFor(readingMemory.settings());
    final signature = await waitFor(signatureStore.load());
    return {
      'settings': settings.toJson(),
      'signature': switch (signature) {
        DrawnSignature(:final size, :final ink, :final strokes) => '$size ${ink.name} $strokes',
        _ => '$signature',
      },
      'details': await waitFor(detailsStore.load()),
      'recent': [
        for (final file in app.workspace.recentFiles.files)
          [
            file.name,
            file.size,
            if (file.isStarred) 'star',
            if (file.isLimited) 'limited',
            if (file.content case final content?)
              if (await waitFor(readingMemory.notesOf(content)) case final notes) ...[
                'page ${notes.page}',
                for (final mark in notes.bookmarks) 'bookmark ${mark.page} ${mark.name}',
              ],
          ],
      ],
      'unfinished': [
        for (final work in app.workspace.drafts.unfinished)
          '${work.name}${(work.isNew ?? true) ? ', never saved' : ''}',
      ],
    };
  }

  /// The answer to something that needs the disk.
  Future<T> waitFor<T>(Future<T> answer) async {
    var isDone = false;
    answer.whenComplete(() => isDone = true).ignore();
    for (var i = 0; i < 3000 && !isDone; i++) {
      await rest(1);
    }
    expect(isDone, isTrue, reason: 'the disk does not answer');
    return answer;
  }
}

/// What the person has done in a tool so far, as they see it.
Object describeWork(ToolWork work) => switch (work) {
  CommentSession(:final comments, :final written, :final writing) => [
    for (final comment in comments)
      // The words that are just being written may or may not be a comment already.
      if (writing == null || comment.text != written)
        [comment.kind.name, comment.page, comment.rect, comment.color, comment.text, comment.strokes],
    if (writing != null) 'writing $written',
  ],
  SignSession(:final items, :final content) => [
    for (final item in items) [item.label(englishWords), item.page, item.rect, item.ink?.name],
    for (final value in SignSession.fieldValues(content)) value.text ?? value.isChecked,
  ],
  CropWork(:final scope, :final pages) => [
    scope.name,
    for (var page = 1; page <= pages.length; page++) work.partOf(page),
  ],
  // Which page of which file, and how it is turned.
  ToolWork(:final draft?) => [
    for (final page in draft.content['pages'] as List? ?? const [])
      switch (page as List) {
        [0, final number, final turns] => ['the file', number, turns],
        [final int file, final number, final turns] => [draft.files[file - 1].name, number, turns],
        _ => page,
      },
  ],
  _ => const [],
}.map((part) => '$part').toList();

/// What a version of the app has left in a folder: `phone`, `private` and `computer` are three devices, and `left.json`
/// says what is there.
class LeftBehind {
  const LeftBehind(this.folder);
  final Directory folder;

  Directory get phone => Directory(p.join(folder.path, 'phone'));

  /// Of somebody who wants no list of files.
  Directory get private => Directory(p.join(folder.path, 'private'));

  /// With files that were open when the app was stopped.
  Directory get computer => Directory(p.join(folder.path, 'computer'));

  File get _notes => File(p.join(folder.path, 'left.json'));
  Map<String, Object?> read() => jsonDecode(_notes.readAsStringSync()) as Map<String, Object?>;
  void write(Map<String, Object?> notes) => _notes.writeAsStringSync(jsonEncode(notes));
}
