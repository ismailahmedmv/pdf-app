import 'dart:io';
import 'dart:math';
import 'dart:typed_data';

// The part of file_picker for Android.
// ignore: depend_on_referenced_packages
import 'package:android_file_picker/android_file_picker.dart';
import 'package:file_picker/file_picker.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/files/file_service.dart';

/// What the system of an Android phone does with a file that is saved. The disk is full after [room] bytes.
class _Phone {
  _Phone({this.room = 1 << 30, this.isCancelled = false}) {
    final last = FilePickerPlatform.instance;
    FilePickerPlatform.instance = FilePickerAndroid();
    _messenger.setMockMethodCallHandler(_channel, _answer);
    addTearDown(() {
      FilePickerPlatform.instance = last;
      _messenger.setMockMethodCallHandler(_channel, null);
    });
  }

  final int room;
  final bool isCancelled;
  static const _channel = MethodChannel('miguelruivo.flutter.plugins.filepicker');

  final written = BytesBuilder();
  int largestPiece = 0;

  /// How it ended.
  String? end;

  Future<Object?> _answer(MethodCall call) async {
    switch (call.method) {
      case 'openSaveStream':
        return isCancelled ? null : 1;
      case 'writeSaveStream':
        final piece = (call.arguments as Map)['bytes'] as Uint8List;
        largestPiece = max(largestPiece, piece.length);
        if (written.length + piece.length > room) throw PlatformException(code: 'full');
        written.add(piece);
        return null;
      case 'closeSaveStream':
        end = 'saved';
        return '/document/primary:Papers/my lease 100% #1?.pdf';
      case 'abortSaveStream':
        end = 'deleted';
        return null;
    }
    throw MissingPluginException(call.method);
  }
}

final _messenger = TestDefaultBinaryMessengerBinding.instance.defaultBinaryMessenger;

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();
  const service = FileService();

  group('Android', () {
    final random = Random(1);
    final file = PdfFile(
      name: 'lease.pdf',
      bytes: Uint8List.fromList([for (var i = 0; i < 9000000; i++) random.nextInt(256)]),
    );

    test('gets a file in small pieces', () async {
      final phone = _Phone();
      expect(await service.saveCopy(file), 'lease.pdf');
      expect(phone.largestPiece, lessThan(5000000));
      expect(phone.end, 'saved');
      expect(phone.written.takeBytes(), file.bytes);
    });

    test('keeps no half of a file', () async {
      final phone = _Phone(room: 5000000);
      await expectLater(service.saveCopy(file), throwsA(isA<PlatformException>()));
      expect(phone.end, 'deleted');
    });

    test('says what the person has called the file, or the name that was offered', () async {
      const names = MethodChannel('saved_name');
      addTearDown(() => _messenger.setMockMethodCallHandler(names, null));
      final small = PdfFile(name: 'lease', bytes: Uint8List(10));
      _Phone();
      expect(await service.saveCopy(small), 'lease.pdf', reason: 'nobody answers');
      for (final (answer, name) in [
        ('My lease.pdf', 'My lease.pdf'),
        ('My lease', 'My lease.pdf'),
        ('ކުއްޔާއިބެހޭ.PDF', 'ކުއްޔާއިބެހޭ.PDF'),
        ('../x/lease (1).pdf', '.. x lease (1).pdf'),
        ('a' * 253, shortName('${'a' * 253}.pdf')),
        (' ', 'lease.pdf'),
        (null, 'lease.pdf'),
      ]) {
        Object? asked;
        _messenger.setMockMethodCallHandler(names, (call) async {
          asked = (call.method, call.arguments);
          return answer;
        });
        expect(await service.saveCopy(small), name);
        expect(asked, ('nameOf', '/document/primary:Papers/my lease 100% #1?.pdf'));
      }
    });

    test('saves nothing when the person cancels', () async {
      final phone = _Phone(isCancelled: true);
      expect(await service.saveCopy(file), isNull);
      expect([phone.end, phone.written.length], [null, 0]);
    });
  });

  test('a computer says where the file is, with its name', () async {
    debugDefaultTargetPlatformOverride = TargetPlatform.linux;
    addTearDown(() => debugDefaultTargetPlatformOverride = null);
    expect(await nameOfSaved(Uri.file('/home/me/My lease 100%.pdf')), 'My lease 100%.pdf');
    expect(await nameOfSaved(Uri.parse('https://example.com/x.pdf')), isNull);
  }, testOn: 'linux');

  group('sharing', () {
    late Directory folder;
    late List<List<String>> shared;
    const paths = MethodChannel('plugins.flutter.io/path_provider');
    const share = MethodChannel('dev.fluttercommunity.plus/share');
    setUp(() {
      folder = Directory.systemTemp.createTempSync('sharing');
      shared = [];
      _messenger
        ..setMockMethodCallHandler(paths, (_) async => folder.path)
        ..setMockMethodCallHandler(share, (call) async {
          shared.add(((call.arguments as Map)['paths'] as List).cast());
          return 'done';
        });
    });
    tearDown(() {
      _messenger
        ..setMockMethodCallHandler(paths, null)
        ..setMockMethodCallHandler(share, null);
      folder.deleteSync(recursive: true);
    });

    int onDisk() => folder.listSync(recursive: true).whereType<File>().length;

    /// The folders in which the copies are.
    int places() => folder.listSync(recursive: true).whereType<Directory>().length - 1;
    Stream<PdfFile> pictures(int count, List<int> found, {bool breaksOff = false}) async* {
      for (var i = 0; i < count; i++) {
        found.add(onDisk());
        yield PdfFile(name: 'page $i.jpg', bytes: Uint8List.fromList([i]));
      }
      if (breaksOff) throw StateError('stopped');
    }

    test('puts each file on the disk before the next one is made', () async {
      final found = <int>[];
      await service.shareFiles(pictures(3, found), mimeType: 'image/jpeg');
      expect(found, [0, 1, 2]);
      expect([for (final path in shared.single) File(path).readAsBytesSync().single], [0, 1, 2]);
    });

    test('shares nothing when making the files breaks off, and leaves nothing on the disk', () async {
      final files = pictures(2, [], breaksOff: true);
      await expectLater(service.shareFiles(files, mimeType: 'image/jpeg'), throwsStateError);
      expect(shared, isEmpty);
      expect((onDisk(), places()), (0, 0));
    });

    test('leaves nothing on the disk when a file cannot be written', () async {
      final files = Stream.fromIterable([
        PdfFile(name: 'page 1.jpg', bytes: Uint8List(1)),
        PdfFile(name: '${'long' * 100}.jpg', bytes: Uint8List(1)),
      ]);
      await expectLater(
        service.shareFiles(files, mimeType: 'image/jpeg'),
        throwsA(isA<FileSystemException>()),
      );
      expect(shared, isEmpty);
      expect((onDisk(), places()), (0, 0));
    });

    test('what was shared before stays when the next files are not', () async {
      final lease = PdfFile(name: 'lease.pdf', bytes: Uint8List.fromList([1]));
      await service.share(lease);
      final files = pictures(2, [], breaksOff: true);
      await expectLater(service.shareFiles(files, mimeType: 'image/jpeg'), throwsStateError);
      expect(File(shared.single.single).existsSync(), isTrue);
      expect(onDisk(), 1);
    });

    for (final system in [TargetPlatform.android, TargetPlatform.windows, TargetPlatform.macOS]) {
      test('leaves nothing on the disk when the share sheet of ${system.name} does not open', () async {
        debugDefaultTargetPlatformOverride = system;
        addTearDown(() => debugDefaultTargetPlatformOverride = null);
        // On a computer, another app has this folder.
        final package = Directory('${folder.path}/share_plus');
        _messenger.setMockMethodCallHandler(share, (call) async {
          final path = ((call.arguments as Map)['paths'] as List).first as String;
          package.createSync();
          File(path).copySync('${package.path}/lease.pdf');
          throw PlatformException(code: 'Share failed');
        });
        final lease = PdfFile(name: 'lease.pdf', bytes: Uint8List.fromList([1]));
        await expectLater(service.share(lease), throwsA(isA<PlatformException>()));
        final isAndroid = system == TargetPlatform.android;
        expect(onDisk(), isAndroid ? 0 : 1);
        expect(package.existsSync(), !isAndroid);
      });
    }
  });
}
