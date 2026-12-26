import 'dart:io';

import 'package:flutter_test/flutter_test.dart';

import '../../tool/build_engine_worker.dart';

void main() {
  test('the web worker was built from the current source', () {
    expect(
      File(workerPath).readAsLinesSync().first,
      contains(sourceMark()),
      reason: 'Run: dart run tool/build_engine_worker.dart',
    );
  });
}
