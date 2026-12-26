import 'dart:async';
import 'dart:io';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:path/path.dart' as p;

import '../core/pdf_file.dart';

/// A PDF the system handed over that could not be read.
class IncomingFileException implements Exception {
  const IncomingFileException(this.fileName);

  final String fileName;

  /// Ready to show to the person.
  String get message => '$fileName could not be opened. It may have been moved, or it is too big.';

  @override
  String toString() => message;
}

/// PDFs handed to the app by the system, for example with "Open with".
///
/// Phones and Macs send them over a channel, and the system side keeps each one
/// until it is asked for. Windows and Linux start the app with the file's path
/// in the arguments of `main`.
class IncomingFiles {
  IncomingFiles({
    List<String> arguments = const [],
    @visibleForTesting MethodChannel channel = const MethodChannel('incoming_files'),
  }) : _arguments = _hasPathArguments ? [...arguments.where((a) => !a.startsWith('-'))] : [],
       _channel = _hasChannel ? channel : null {
    _files = StreamController.broadcast(onListen: _start, onCancel: _stop);
  }

  /// Larger files would not fit in the memory of one Dart list on every system.
  static const maxFileSize = 2 * 1024 * 1024 * 1024 - 1;

  static bool get _hasPathArguments =>
      !kIsWeb &&
      (defaultTargetPlatform == TargetPlatform.windows || defaultTargetPlatform == TargetPlatform.linux);

  static bool get _hasChannel =>
      !kIsWeb &&
      (defaultTargetPlatform == TargetPlatform.android ||
          defaultTargetPlatform == TargetPlatform.iOS ||
          defaultTargetPlatform == TargetPlatform.macOS);

  final List<String> _arguments;
  final MethodChannel? _channel;
  late final StreamController<PdfFile> _files;
  bool _delivering = false;
  bool _checkAgain = false;

  /// Includes the file that started the app, if there was one.
  ///
  /// Files that arrive while nobody listens are kept for the next listener. A
  /// file that cannot be read is reported as an [IncomingFileException] error.
  Stream<PdfFile> get files => _files.stream;

  void _start() {
    _channel?.setMethodCallHandler((call) async {
      if (call.method == 'available') unawaited(_deliver());
    });
    unawaited(_deliver());
  }

  void _stop() => _channel?.setMethodCallHandler(null);

  Future<void> _deliver() async {
    _checkAgain = true;
    if (_delivering) return;
    _delivering = true;
    try {
      while (_checkAgain && _files.hasListener) {
        _checkAgain = false;
        while (_files.hasListener) {
          final entry = await _next();
          if (entry == null) break;
          await _read(entry);
        }
      }
    } finally {
      _delivering = false;
    }
  }

  Future<_Entry?> _next() async {
    if (_arguments.isNotEmpty) return _Entry.fromArgument(_arguments.removeAt(0));
    try {
      final reply = await _channel?.invokeMapMethod<String, Object?>('next');
      return reply == null ? null : _Entry.fromReply(reply);
    } on MissingPluginException {
      return null;
    }
  }

  Future<void> _read(_Entry entry) async {
    final path = entry.path;
    try {
      if (path == null) throw IncomingFileException(entry.name);
      final file = File(path);
      if (await file.length() > maxFileSize) throw IncomingFileException(entry.name);
      _files.add(PdfFile(name: entry.name, bytes: await file.readAsBytes()));
    } on Object {
      _files.addError(IncomingFileException(entry.name));
    } finally {
      if (path != null && entry.isTemporary) await _delete(path);
    }
  }

  Future<void> _delete(String path) async {
    try {
      await File(path).delete();
    } on FileSystemException {
      // The system side clears leftovers the next time the app starts.
    }
  }
}

class _Entry {
  _Entry({required String name, required this.path, this.isTemporary = false}) : name = _cleanName(name);

  _Entry.fromReply(Map<String, Object?> reply)
    : this(
        name: reply['name'] as String? ?? '',
        path: reply['path'] as String?,
        isTemporary: reply['temporary'] == true,
      );

  factory _Entry.fromArgument(String argument) {
    var path = argument;
    if (argument.startsWith('file://')) {
      try {
        path = Uri.parse(argument).toFilePath();
      } on Object {
        // Not a usable address. Reading it as a path will report the problem.
      }
    }
    return _Entry(name: p.basename(path), path: path);
  }

  final String name;

  /// Null when the system side could not get the file.
  final String? path;
  final bool isTemporary;

  /// Other apps choose this name, so keep only what is safe in a file name.
  static String _cleanName(String name) {
    final clean = name.replaceAll(RegExp(r'[/\\\x00-\x1f\x7f]'), ' ').trim();
    if (clean.isEmpty) return 'Document.pdf';
    return clean.toLowerCase().endsWith('.pdf') ? clean : '$clean.pdf';
  }
}
