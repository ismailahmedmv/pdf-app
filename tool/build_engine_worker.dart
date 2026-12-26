import 'dart:io';

/// Builds `web/engine_worker.js` from `lib/engine/pdfium`. Run it from the project folder:
///
///     dart run tool/build_engine_worker.dart
Future<void> main() async {
  final result = await Process.run(Platform.resolvedExecutable, [
    'compile',
    'js',
    '-O2',
    '--no-source-maps',
    '-o',
    workerPath,
    'lib/engine/pdfium/web_worker.dart',
  ]);
  stdout.write(result.stdout);
  stderr.write(result.stderr);
  if (result.exitCode != 0) exit(result.exitCode);
  final script = File(workerPath);
  script.writeAsStringSync(
    '// Built by tool/build_engine_worker.dart. ${sourceMark()}\n${script.readAsStringSync()}',
  );
  final deps = File('$workerPath.deps');
  if (deps.existsSync()) deps.deleteSync();
}

const workerPath = 'web/engine_worker.js';

/// Changes whenever the worker's source does, so that a test can tell when the built script is out of date.
String sourceMark() {
  final files = Directory('lib/engine/pdfium').listSync().whereType<File>().toList()
    ..sort((a, b) => a.uri.pathSegments.last.compareTo(b.uri.pathSegments.last));
  var hash = 0x811c9dc5;
  for (final file in files) {
    for (final unit in file.readAsStringSync().replaceAll('\r\n', '\n').codeUnits) {
      hash = ((hash ^ unit) * 0x01000193) & 0xffffffff;
    }
  }
  return 'Source ${hash.toRadixString(16)}';
}
