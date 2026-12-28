import 'dart:io';

/// Another window of the app: a process that holds the lock at the path it is given, until it is stopped.
Future<void> main(List<String> arguments) async {
  final file = await File(arguments.single).open(mode: FileMode.append);
  try {
    await file.lock();
    stdout.writeln('locked');
  } on FileSystemException {
    stdout.writeln('in use');
  }
  await stdout.flush();
  await stdin.drain<void>();
}
