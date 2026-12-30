import 'dart:convert';
import 'dart:io';

import 'package:android_file_picker/android_file_picker.dart';
import 'package:file_picker/file_picker.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:path/path.dart' as p;
import 'package:pdf_app/files/file_service.dart';
import 'package:pdf_app/files/incoming_files.dart';
import 'package:pdf_app/files/lost_answers.dart';

/// What comes from the windows of Android when it has stopped the app behind them.
void main() {
  final messenger = TestWidgetsFlutterBinding.ensureInitialized().defaultBinaryMessenger;
  const picker = MethodChannel('miguelruivo.flutter.plugins.filepicker');

  setUp(() => debugDefaultTargetPlatformOverride = TargetPlatform.android);
  tearDown(() => debugDefaultTargetPlatformOverride = null);

  group('a choice', () {
    late Directory folder;
    late Object? Function() answer;
    var asked = 0;

    setUp(() {
      final before = FilePickerPlatform.instance;
      FilePickerPlatform.instance = FilePickerAndroid();
      addTearDown(() => FilePickerPlatform.instance = before);
      folder = Directory.systemTemp.createTempSync('lost');
      asked = 0;
      messenger.setMockMethodCallHandler(picker, (call) async {
        expect(call.method, 'retrieveLostData');
        asked++;
        return answer();
      });
    });
    tearDown(() {
      messenger.setMockMethodCallHandler(picker, null);
      folder.deleteSync(recursive: true);
    });

    Map<String, Object?> chosen(String name, List<int> bytes) {
      final file = File(p.join(folder.path, 'copy of $name'))..writeAsBytesSync(bytes);
      return {'name': name, 'path': file.path, 'size': bytes.length, 'uri': 'content://files/$name'};
    }

    Future<List<Arrival>> arrivals() async {
      final got = <Arrival>[];
      final listening = IncomingFiles().arrivals.listen(got.add);
      addTearDown(listening.cancel);
      await Future<void>.delayed(const Duration(milliseconds: 200));
      return got;
    }

    test('arrives together, and no copy is left', () async {
      final files = [
        chosen('lease.pdf', latin1.encode('%PDF-1.7')),
        chosen('photo.jpg', [0xff, 0xd8, 0xff, 0xe0]),
        chosen('ކުއްޔާއި.pdf', latin1.encode('%PDF-1.4')),
      ];
      answer = () => {'files': files};
      final arrival = (await arrivals()).single;
      expect([for (final file in arrival.pdfs) file.name], ['lease.pdf', 'ކުއްޔާއި.pdf']);
      expect(arrival.pictures.single.name, 'photo.jpg');
      expect(arrival.refused, isEmpty);
      expect(folder.listSync(), isEmpty);
      expect(asked, 1);
    });

    test('that cannot be read is said to be so', () async {
      final gone = chosen('gone.pdf', [1]);
      File(gone['path']! as String).deleteSync();
      for (final (what, name) in [
        ({'errorCode': 'unknown_path', 'errorMessage': 'x'}, ''),
        (
          {
            'files': [<String, Object?>{}],
          },
          '',
        ),
        (
          {
            'files': [gone],
          },
          'gone.pdf',
        ),
      ]) {
        answer = () => what;
        final refused = (await arrivals()).single.refused.single;
        expect((refused.name, refused.reason), (name, Refusal.unreadable));
      }
      answer = () => throw PlatformException(code: 'broken');
      expect((await arrivals()).single.refused.single.reason, Refusal.unreadable);
    });

    test('that nobody made is none', () async {
      answer = () => null;
      expect(await arrivals(), isEmpty);
      answer = () => {'files': <Object?>[]};
      expect(await arrivals(), isEmpty);
    });
  });

  test('other systems have no lost choice', () async {
    expect(FilePickerPlatform.instance, isNot(isA<FilePickerAndroid>()));
    expect(await takeLostChoice(), isEmpty);
  });

  group('a file that was not saved', () {
    var waiting = <String>[];
    setUp(
      () => messenger.setMockMethodCallHandler(savedNameChannel, (call) async {
        expect(call.method, 'lost');
        final names = waiting;
        waiting = [];
        return names;
      }),
    );
    tearDown(() {
      savedNameChannel.setMethodCallHandler(null);
      messenger.setMockMethodCallHandler(savedNameChannel, null);
    });

    test('is told by its name, now and later', () async {
      final told = <String>[];
      waiting = ['../Lease.pdf', ''];
      await listenForLostSaves(told.add);
      expect(told, ['.. Lease.pdf', '']);
      waiting = ['Later.pdf'];
      await messenger.handlePlatformMessage(
        savedNameChannel.name,
        savedNameChannel.codec.encodeMethodCall(const MethodCall('lost')),
        (_) {},
      );
      expect(told.last, 'Later.pdf');
      expect(told, hasLength(3));
    });

    test('is a matter of Android alone', () async {
      debugDefaultTargetPlatformOverride = TargetPlatform.linux;
      waiting = ['Lease.pdf'];
      await listenForLostSaves((_) => fail('told'));
      expect(waiting, hasLength(1));
    });
  });
}
