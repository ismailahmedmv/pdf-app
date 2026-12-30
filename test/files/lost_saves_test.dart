import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/files/file_service.dart';
import 'package:pdf_app/files/lost_saves.dart';

void main() {
  final messenger = TestWidgetsFlutterBinding.ensureInitialized().defaultBinaryMessenger;
  var waiting = <String>[];

  setUp(() {
    debugDefaultTargetPlatformOverride = TargetPlatform.android;
    messenger.setMockMethodCallHandler(savedNameChannel, (call) async {
      expect(call.method, 'lost');
      final names = waiting;
      waiting = [];
      return names;
    });
  });
  tearDown(() {
    debugDefaultTargetPlatformOverride = null;
    savedNameChannel.setMethodCallHandler(null);
    messenger.setMockMethodCallHandler(savedNameChannel, null);
  });

  test('a file that was not saved is told by its name, now and later', () async {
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
    expect(told, ['.. Lease.pdf', '', 'Later.pdf']);
  });

  test('that is a matter of Android alone', () async {
    debugDefaultTargetPlatformOverride = TargetPlatform.linux;
    waiting = ['Lease.pdf'];
    await listenForLostSaves((_) => fail('told'));
    expect(waiting, hasLength(1));
  });
}
