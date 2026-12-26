import 'dart:async';
import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/files/incoming_files.dart';
import 'package:path/path.dart' as p;

const _channel = MethodChannel('incoming_files');

void main() {
  final messenger = TestWidgetsFlutterBinding.ensureInitialized().defaultBinaryMessenger;
  late Directory folder;
  late List<Map<String, Object?>> waiting;

  setUp(() {
    folder = Directory.systemTemp.createTempSync('incoming');
    waiting = [];
    messenger.setMockMethodCallHandler(_channel, (call) async {
      expect(call.method, 'next');
      return waiting.isEmpty ? null : waiting.removeAt(0);
    });
  });

  tearDown(() {
    debugDefaultTargetPlatformOverride = null;
    messenger.setMockMethodCallHandler(_channel, null);
    folder.deleteSync(recursive: true);
  });

  String write(String name, [List<int> bytes = const [1, 2, 3]]) =>
      (File(p.join(folder.path, name))..writeAsBytesSync(bytes)).path;

  Future<void> announce() => messenger.handlePlatformMessage(
    _channel.name,
    _channel.codec.encodeMethodCall(const MethodCall('available')),
    (_) {},
  );

  ({List<PdfFile> files, List<Object> errors, StreamSubscription<PdfFile> subscription}) listen(
    IncomingFiles incoming,
  ) {
    final files = <PdfFile>[];
    final errors = <Object>[];
    return (
      files: files,
      errors: errors,
      subscription: incoming.files.listen(files.add, onError: errors.add),
    );
  }

  Future<void> settle() => Future<void>.delayed(const Duration(milliseconds: 100));

  group('phones and Macs', () {
    setUp(() => debugDefaultTargetPlatformOverride = TargetPlatform.android);

    test('the file that started the app waits for a listener, and its copy is deleted', () async {
      final path = write('copy');
      waiting.add({'name': 'lease.pdf', 'path': path, 'temporary': true});
      final incoming = IncomingFiles();
      await settle();
      expect(waiting, hasLength(1));

      final got = listen(incoming);
      await settle();
      expect(got.files.single.name, 'lease.pdf');
      expect(got.files.single.bytes, Uint8List.fromList([1, 2, 3]));
      expect(File(path).existsSync(), isFalse);
    });

    test('an original is not deleted', () async {
      final path = write('own.pdf');
      waiting.add({'name': 'own.pdf', 'path': path, 'temporary': false});
      final got = listen(IncomingFiles());
      await settle();
      expect(got.files, hasLength(1));
      expect(File(path).existsSync(), isTrue);
    });

    test('files that arrive later are delivered in order', () async {
      final got = listen(IncomingFiles());
      await settle();
      for (final name in ['a.pdf', 'b.pdf']) {
        waiting.add({'name': name, 'path': write(name), 'temporary': true});
        await announce();
      }
      await settle();
      expect(got.files.map((f) => f.name), ['a.pdf', 'b.pdf']);
    });

    test('files are kept while nobody listens', () async {
      final incoming = IncomingFiles();
      await listen(incoming).subscription.cancel();
      waiting.add({'name': 'a.pdf', 'path': write('a.pdf'), 'temporary': true});
      await settle();
      expect(waiting, hasLength(1));
      final got = listen(incoming);
      await settle();
      expect(got.files.single.name, 'a.pdf');
    });

    test('an unreadable file is reported and the next one still opens', () async {
      waiting
        ..add({'name': 'gone.pdf'})
        ..add({'name': 'missing.pdf', 'path': p.join(folder.path, 'missing'), 'temporary': true})
        ..add({'name': 'good.pdf', 'path': write('good.pdf'), 'temporary': true});
      final got = listen(IncomingFiles());
      await settle();
      expect(got.errors.map((e) => (e as IncomingFileException).fileName), ['gone.pdf', 'missing.pdf']);
      expect(got.files.single.name, 'good.pdf');
    });

    test('names from other apps are made safe', () async {
      for (final name in ['../../etc/x.pdf', '', 'scan', 'A.PDF']) {
        waiting.add({'name': name, 'path': write('f${waiting.length}'), 'temporary': true});
      }
      final got = listen(IncomingFiles());
      await settle();
      expect(got.files.map((f) => f.name), ['.. .. etc x.pdf', 'Document.pdf', 'scan.pdf', 'A.PDF']);
    });

    test('arguments are ignored', () async {
      final got = listen(IncomingFiles(arguments: [write('a.pdf')]));
      await settle();
      expect(got.files, isEmpty);
    });

    test('a system without the channel gives no files and no errors', () async {
      messenger.setMockMethodCallHandler(_channel, null);
      final got = listen(IncomingFiles());
      await settle();
      expect(got.files, isEmpty);
      expect(got.errors, isEmpty);
    });
  });

  group('Windows and Linux', () {
    setUp(() => debugDefaultTargetPlatformOverride = TargetPlatform.linux);

    test('paths and file addresses in the arguments are opened, options are not', () async {
      final first = write('ދިވެހި file.pdf');
      final second = write('two words.pdf');
      final got = listen(IncomingFiles(arguments: ['--flag', first, Uri.file(second).toString()]));
      await settle();
      expect(got.files.map((f) => f.name), ['ދިވެހި file.pdf', 'two words.pdf']);
      expect(File(first).existsSync(), isTrue);
    });

    test('a missing file or a folder is reported', () async {
      final got = listen(IncomingFiles(arguments: [p.join(folder.path, 'no.pdf'), folder.path]));
      await settle();
      expect(got.errors, hasLength(2));
    });
  });
}
