import 'dart:io';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/app_info.dart';

import '../../tool/set_app_name.dart';

void main() {
  late Directory copy;
  final paths = {for (final place in namePlaces) place.path};

  Map<String, String> read(String root) => {
    for (final path in paths) path: File('$root/$path').readAsStringSync(),
  };

  setUp(() {
    copy = Directory.systemTemp.createTempSync('app_name');
    for (final path in paths) {
      final target = File('${copy.path}/$path')..parent.createSync(recursive: true);
      target.writeAsBytesSync(File(path).readAsBytesSync());
    }
  });

  tearDown(() => copy.deleteSync(recursive: true));

  test('every system shows the name used in the app', () {
    setAppName(appName, root: copy.path);
    expect(read(copy.path), read('.'));
  });

  test('changing the name and changing it back leaves no difference', () {
    const other = 'Paper-Desk 2.0+';
    final before = read(copy.path);
    setAppName(other, root: copy.path);
    final changed = read(copy.path);
    for (final path in paths) {
      expect(changed[path], contains(other), reason: path);
      expect(changed[path], isNot(contains(appName)), reason: path);
    }
    setAppName(appName, root: copy.path);
    expect(read(copy.path), before);
  });

  test('names that would break a file are refused and nothing changes', () {
    final before = read(copy.path);
    for (final name in ['', ' x', 'x ', 'a/b', 'a"b', "a'b", r'a$b', 'a&b', 'a\nb', 'x' * 31]) {
      expect(() => setAppName(name, root: copy.path), throwsFormatException, reason: name);
    }
    expect(read(copy.path), before);
  });

  test('nothing changes when one file has an unexpected shape', () {
    File('${copy.path}/${namePlaces.last.path}').writeAsStringSync('{}');
    final before = read(copy.path);
    expect(() => setAppName('Other', root: copy.path), throwsFormatException);
    expect(read(copy.path), before);
  });
}
