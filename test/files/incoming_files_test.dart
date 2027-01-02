import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/files/incoming_files.dart';
import 'package:pdf_app/words/words.dart';
import 'package:path/path.dart' as p;

const _channel = MethodChannel('incoming_files');
final _pdf = latin1.encode('%PDF-1.7 and more');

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

  String write(String name, [List<int>? bytes]) =>
      (File(p.join(folder.path, name))..writeAsBytesSync(bytes ?? _pdf)).path;

  Future<void> announce([MethodCall call = const MethodCall('available')]) =>
      messenger.handlePlatformMessage(_channel.name, _channel.codec.encodeMethodCall(call), (_) {});

  ({
    List<Arrival> arrivals,
    List<PdfFile> files,
    List<RefusedFile> refused,
    StreamSubscription<Arrival> subscription,
  })
  listen(IncomingFiles incoming) {
    final arrivals = <Arrival>[];
    final files = <PdfFile>[];
    final refused = <RefusedFile>[];
    return (
      arrivals: arrivals,
      files: files,
      refused: refused,
      subscription: incoming.arrivals.listen((arrival) {
        arrivals.add(arrival);
        files.addAll(arrival.pdfs);
        refused.addAll(arrival.refused);
      }),
    );
  }

  List<(String, Refusal)> reasons(List<RefusedFile> refused) => [
    for (final file in refused) (file.name, file.reason),
  ];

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
      expect(got.files.single.bytes, _pdf);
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

    test('tells whether the person has chosen the files here', () async {
      final got = <Arrival>[];
      final listening = IncomingFiles().arrivals.listen(got.add);
      addTearDown(listening.cancel);
      await settle();
      for (final isChosen in [true, false]) {
        waiting.addAll([
          for (final hasMore in [true, false])
            {
              'name': 'a.pdf',
              'path': write('$isChosen $hasMore'),
              'temporary': true,
              'more': hasMore,
              'chosen': isChosen,
            },
        ]);
      }
      await announce();
      await settle();
      expect([for (final arrival in got) (arrival.pdfs.length, arrival.wasChosen)], [(2, true), (2, false)]);
    });

    test('tells while a file is on its way, until it is there or cannot be read', () async {
      final incoming = IncomingFiles();
      final got = listen(incoming);
      await settle();
      expect(incoming.isComing.value, isFalse);
      for (final (index, entry) in [
        {'name': 'a.pdf', 'path': write('a.pdf'), 'temporary': true},
        {'name': 'b.pdf', 'problem': 'unreadable'},
      ].indexed) {
        waiting.add({'coming': true});
        await announce();
        await settle();
        expect(incoming.isComing.value, isTrue);
        expect(got.arrivals, hasLength(index));

        var wasThere = false;
        void look() => wasThere = got.arrivals.length == index + 1;
        incoming.isComing.addListener(look);
        waiting.add(entry);
        await announce();
        await settle();
        incoming.isComing.removeListener(look);
        expect((incoming.isComing.value, wasThere), (false, true));
      }
      expect((got.files.single.name, got.refused.single.name), ('a.pdf', 'b.pdf'));
    });

    test('hears at its start that the file that started it is on its way', () async {
      final incoming = IncomingFiles();
      waiting.add({'coming': true});
      final got = listen(incoming);
      await settle();
      expect(incoming.isComing.value, isTrue);
      expect(got.arrivals, isEmpty);
      await got.subscription.cancel();
      expect(incoming.isComing.value, isFalse);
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
      expect(reasons(got.refused), [('gone.pdf', Refusal.unreadable), ('missing.pdf', Refusal.unreadable)]);
      expect(got.files.single.name, 'good.pdf');
    });

    test('a file is what is in it, whatever its name says', () async {
      final late = [...List.filled(1019, 32), ..._pdf];
      final later = [...List.filled(1020, 32), ..._pdf];
      waiting.addAll([
        for (final (name, bytes) in [
          ('mail attachment', _pdf),
          ('other bytes first.pdf', late),
          ('too many other bytes first.pdf', later),
          ('letter.docx', latin1.encode('PK')),
          ('letter.pdf', latin1.encode('PK')),
          ('nothing.pdf', <int>[]),
          ('Photo.JPG', [255, 216, 255]),
          // As a phone may name what is shared, or not at all.
          ('1000012345', [255, 216, 255, 224]),
          ('', [...latin1.encode('RIFF'), 1, 2, 3, 4, ...latin1.encode('WEBPVP8 ')]),
          ('holiday.heic', [0, 0, 0, 24, ...latin1.encode('ftypheic')]),
          ('film.mov', [0, 0, 0, 24, ...latin1.encode('ftypqt  ')]),
          ('sound.wav', [...latin1.encode('RIFF'), 1, 2, 3, 4, ...latin1.encode('WAVEfmt ')]),
          ('BMW prices', latin1.encode('BMW prices')),
        ])
          {'name': name, 'path': write('copy ${bytes.length} $name', bytes), 'temporary': true, 'more': true},
        // What the system side has looked at itself.
        {'name': 'film.mp4', 'problem': 'notPdf', 'more': true},
        {'name': 'photo.png', 'problem': 'notPdf', 'more': true},
        {'name': 'plan.pdf', 'problem': 'tooBig', 'more': true},
        {'name': 'book.pdf', 'problem': 'tooBigForMemory', 'more': true},
        {'name': 'map.pdf', 'problem': 'tooMuch', 'more': true},
        {'name': '', 'problem': 'something new'},
      ]);
      final got = listen(IncomingFiles());
      await settle();
      final arrival = got.arrivals.single;
      expect(got.files.map((file) => file.name), ['mail attachment.pdf', 'other bytes first.pdf']);
      expect(arrival.pictures.map((file) => file.name), [
        'Photo.JPG',
        '1000012345',
        'Picture',
        'holiday.heic',
      ]);
      expect(reasons(got.refused), [
        ('too many other bytes first.pdf', Refusal.notPdf),
        ('letter.docx', Refusal.notPdf),
        ('letter.pdf', Refusal.notPdf),
        ('nothing.pdf', Refusal.empty),
        ('film.mov', Refusal.notPdf),
        ('sound.wav', Refusal.notPdf),
        ('BMW prices', Refusal.notPdf),
        ('film.mp4', Refusal.notPdf),
        ('photo.png', Refusal.picture),
        ('plan.pdf', Refusal.tooBig),
        ('book.pdf', Refusal.tooBigForMemory),
        ('map.pdf', Refusal.tooMuch),
        ('', Refusal.unreadable),
      ]);
      expect(folder.listSync(), isEmpty);
      // Each says which file it is about and ends with what to do.
      for (final file in got.refused) {
        expect(file.message(englishWords), startsWith(file.name.isEmpty ? 'That file' : file.name));
        expect(file.message(englishWords), endsWith('.'));
      }
    });

    test('knows a picture by its first bytes', () {
      Uint8List start(List<Object> parts) => Uint8List.fromList([
        for (final part in parts) ...part is String ? latin1.encode(part) : [part as int],
      ]);
      for (final picture in [
        start([0xff, 0xd8, 0xff, 0xe1]),
        start([0x89, 'PNG', 13, 10, 26, 10]),
        start(['GIF89a']),
        start(['RIFF', 0, 10, 13, 0, 'WEBP']),
        start(['BM', 54, 0, 0, 0, 0, 0, 0, 0, 54, 0]),
        for (final kind in ['heic', 'heix', 'hevc', 'mif1', 'msf1', 'avif'])
          start([0, 0, 0, 24, 'ftyp$kind']),
      ]) {
        expect(startsPicture(picture), isTrue, reason: '$picture');
      }
      for (final other in [
        start([]),
        start([0xff, 0xd8]),
        start(['%PDF-1.7']),
        start(['PK', 3, 4]),
        start([0, 0, 0, 24, 'ftypisom']),
        start([0, 0, 0, 24, 'ftypmp42']),
        start([' ', 0xff, 0xd8, 0xff]),
      ]) {
        expect(startsPicture(other), isFalse, reason: '$other');
      }
    });

    test('files that came together are delivered together', () async {
      final got = listen(IncomingFiles());
      await settle();
      waiting
        ..add({'name': 'a.pdf', 'path': write('a'), 'temporary': true, 'more': true})
        ..add({'name': 'b.pdf', 'path': write('b'), 'temporary': true, 'more': false})
        ..add({'name': 'c.pdf', 'path': write('c'), 'temporary': true});
      await announce();
      await settle();
      expect(got.arrivals.map((arrival) => arrival.pdfs.map((file) => file.name)), [
        ['a.pdf', 'b.pdf'],
        ['c.pdf'],
      ]);
    });

    test('names from other apps are made safe', () async {
      for (final name in ['../../etc/x.pdf', '', 'scan', 'A.PDF', 'ކު' * 150]) {
        waiting.add({'name': name, 'path': write('f${waiting.length}'), 'temporary': true});
      }
      final got = listen(IncomingFiles());
      await settle();
      expect(got.files.map((f) => f.name), [
        ...['.. .. etc x.pdf', 'Document.pdf', 'scan.pdf', 'A.PDF'],
        '${'ކު' * 38}…${'ކު' * 10}.pdf',
      ]);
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
      expect(got.arrivals, isEmpty);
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
      expect(reasons(got.refused), [
        ('no.pdf', Refusal.unreadable),
        (p.basename(folder.path), Refusal.folder),
      ]);
    });

    test('files that are dropped on the window come over the channel, also with their address', () async {
      final incoming = IncomingFiles(arguments: [write('first.pdf')]);
      final got = listen(incoming);
      await settle();
      waiting
        ..add({'path': Uri.file(write('ދިވެހި 100%.pdf')).toString(), 'more': true})
        ..add({'path': 'https://example.com/lease.pdf', 'more': true})
        ..add({'path': write('two.pdf')});
      await announce();
      await settle();
      expect(got.arrivals.map((arrival) => arrival.pdfs.map((file) => file.name)), [
        ['first.pdf'],
        ['ދިވެހި 100%.pdf', 'two.pdf'],
      ]);
      expect(got.arrivals.map((arrival) => arrival.startedApp), [true, false]);
      expect(reasons(got.refused), [('lease.pdf', Refusal.unreadable)]);
    });

    test('what comes to an app that was started without a file has not started it', () async {
      final got = listen(IncomingFiles());
      await settle();
      waiting.add({'path': write('one.pdf')});
      await announce();
      await settle();
      expect(got.arrivals.single.startedApp, isFalse);
    });

    test('tells whether files are held over the window', () async {
      final incoming = IncomingFiles();
      listen(incoming);
      for (final isDragging in [true, false]) {
        await announce(MethodCall('dragging', isDragging));
        expect(incoming.isDragging.value, isDragging);
      }
    });
  });
}
