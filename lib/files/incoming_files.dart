import 'dart:async';
import 'dart:convert';
import 'dart:io';
import 'dart:math';

import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:path/path.dart' as p;

import '../core/pdf_file.dart';
import '../words/words.dart';
import 'dropped_files.dart';
import 'file_service.dart';

/// Why the app does not take a file. The system side of Android uses these names too.
enum Refusal { notPdf, picture, empty, tooBig, tooBigForMemory, tooMuch, folder, unreadable }

/// A file from outside that cannot be opened.
class RefusedFile {
  const RefusedFile(this.name, this.reason);

  /// Empty when nobody said it.
  final String name;
  final Refusal reason;

  /// What is wrong and what to do about it.
  String message(Words words) {
    final file = name.isEmpty ? words.thatFile : words.apart(name);
    return switch (reason) {
      Refusal.notPdf => words.refusedNotPdf(file),
      Refusal.picture => words.refusedPicture(file, words.toolPictures),
      Refusal.empty => words.refusedEmpty(file),
      Refusal.tooBig => words.refusedTooBig(file),
      Refusal.tooBigForMemory => words.refusedTooBigForMemory(file),
      Refusal.tooMuch => words.refusedTooMuch(file),
      Refusal.folder => words.refusedFolder(file),
      Refusal.unreadable => words.refusedUnreadable(file),
    };
  }
}

/// Files that came together, such as those that were dropped on the window at once.
class Arrival {
  final pdfs = <PdfFile>[];

  /// Pictures, as undecoded file contents. They can become a PDF.
  final pictures = <PdfFile>[];
  final refused = <RefusedFile>[];

  /// Whether the person has chosen them in a window of the system, when Android had stopped the app behind it.
  bool wasChosen = false;

  /// Whether the app was started to open them, as with a double click.
  bool startedApp = false;
}

/// Files handed to the app by the system, for example with "Open with", or dropped on its window. Also those that the
/// person has chosen in a window of the system when Android had stopped the app behind it.
///
/// The system side sends them over a channel, and keeps each one until it is
/// asked for. Windows and Linux also start the app with the file's path in the
/// arguments of `main`. A browser has no system side, see [listenForDrops].
class IncomingFiles {
  IncomingFiles({
    List<String> arguments = const [],
    @visibleForTesting MethodChannel channel = const MethodChannel('incoming_files'),
  }) : _arguments = _hasPathArguments ? [...arguments.where((a) => !a.startsWith('-'))] : [],
       _channel = kIsWeb ? null : channel {
    _arrivals = StreamController.broadcast(onListen: _start, onCancel: _stop);
  }

  /// Larger files would not fit in the memory of one Dart list on every system.
  static const maxFileSize = 2 * 1024 * 1024 * 1024 - 1;

  static bool get _hasPathArguments =>
      !kIsWeb &&
      (defaultTargetPlatform == TargetPlatform.windows || defaultTargetPlatform == TargetPlatform.linux);

  final List<String> _arguments;
  final MethodChannel? _channel;
  final _dropped = <OfferedFile>[];

  late final StreamController<Arrival> _arrivals;
  void Function()? _stopDrops;
  bool _delivering = false;
  bool _checkAgain = false;

  /// Whether nobody has asked yet what there is.
  bool _isStart = true;

  /// Whether files are held over the window, where the person can drop them.
  ValueListenable<bool> get isDragging => _isDragging;
  final _isDragging = ValueNotifier(false);

  /// Whether files from another app are on their way. Android copies them first, which can take minutes when they are only
  /// online.
  ValueListenable<bool> get isComing => _isComing;
  final _isComing = ValueNotifier(false);

  /// Includes the files that started the app, if there were any.
  ///
  /// Files that arrive while nobody listens are kept for the next listener.
  Stream<Arrival> get arrivals => _arrivals.stream;

  void _start() {
    _channel?.setMethodCallHandler((call) async {
      switch (call.method) {
        case 'available':
          unawaited(_deliver());
        case 'dragging':
          _isDragging.value = call.arguments == true;
      }
    });
    _stopDrops = listenForDrops(
      onDragging: (isDragging) => _isDragging.value = isDragging,
      onDrop: (files) {
        _dropped.addAll(files);
        unawaited(_deliver());
      },
    );
    unawaited(_deliver());
  }

  void _stop() {
    _channel?.setMethodCallHandler(null);
    _stopDrops?.call();
    _isComing.value = false;
  }

  Future<void> _deliver() async {
    _checkAgain = true;
    if (_delivering) return;
    _delivering = true;
    try {
      while (_checkAgain && _arrivals.hasListener) {
        _checkAgain = false;
        while (_arrivals.hasListener) {
          final arrival = await _nextArrival();
          arrival?.startedApp = _isStart;
          _isStart = false;
          if (arrival == null) break;
          _arrivals.add(arrival);
        }
      }
    } finally {
      _delivering = false;
    }
  }

  Future<Arrival?> _nextArrival() async {
    Arrival? arrival;
    while (true) {
      final entry = await _next();
      if (entry == null) return arrival;
      await _take(entry, arrival ??= Arrival()..wasChosen = entry.wasChosen);
      if (!entry.hasMore) return arrival;
    }
  }

  Future<_Entry?> _next() async {
    if (_arguments.isNotEmpty) {
      final path = _pathOf(_arguments.removeAt(0));
      return _Entry(OfferedFile.onDisk(path), hasMore: _arguments.isNotEmpty);
    }
    if (_dropped.isNotEmpty) return _Entry(_dropped.removeAt(0), hasMore: _dropped.isNotEmpty);
    try {
      final reply = await _channel?.invokeMapMethod<String, Object?>('next');
      final isComing = reply?['coming'] == true;
      if (reply != null && !isComing) return _Entry.fromReply(reply);
      // Only now, when what came before is with the listener.
      _isComing.value = isComing;
      return null;
    } on MissingPluginException {
      return null;
    }
  }

  /// Puts the file where it belongs in [arrival], going by what is in it. Its name may be wrong, or say nothing.
  static Future<void> _take(_Entry entry, Arrival arrival) async {
    final file = entry.file;
    final name = cleanName(entry.name);
    void refuse(Refusal reason) => arrival.refused.add(
      RefusedFile(name, reason == Refusal.notPdf && _isPicture(name) ? Refusal.picture : reason),
    );
    try {
      if (file == null) return refuse(entry.refusal ?? Refusal.unreadable);
      if (await file.isFolder()) return refuse(Refusal.folder);
      final size = await file.size();
      if (size == 0) return refuse(Refusal.empty);
      final start = await file.read(min(size, 1024));
      final isPdf = startsPdf(start);
      if (!isPdf && !startsPicture(start) && !_isPicture(name)) return refuse(Refusal.notPdf);
      if (size > maxFileSize) return refuse(Refusal.tooBig);
      final bytes = await file.read();
      isPdf
          ? arrival.pdfs.add(PdfFile(name: shortName(pdfName(name)), bytes: bytes))
          : arrival.pictures.add(PdfFile(name: shortName(name.isEmpty ? 'Picture' : name), bytes: bytes));
    } on Object {
      refuse(Refusal.unreadable);
    } finally {
      await entry.close();
    }
  }

  static bool _isPicture(String name) =>
      FileService.pictureExtensions.any((extension) => name.toLowerCase().endsWith('.$extension'));

  static String _pathOf(String argument) {
    if (!argument.startsWith('file:')) return argument;
    try {
      return Uri.parse(argument).toFilePath();
    } on Object {
      // Not a usable address. Reading it as a path will report the problem.
      return argument;
    }
  }
}

/// Whether a file that begins with [start] is a PDF. There may be other bytes before its first line.
bool startsPdf(Uint8List start) =>
    latin1.decode(Uint8List.sublistView(start, 0, min(start.length, 1024))).contains('%PDF-');

/// Whether a file that begins with [start] is a picture of a kind that a phone sends. The system side of Android knows
/// them the same way.
bool startsPicture(Uint8List start) =>
    _pictureStart.hasMatch(latin1.decode(Uint8List.sublistView(start, 0, min(start.length, 12))));

/// JPEG, PNG, GIF, WebP, BMP, and the photos of newer phones. Films begin like those, but with other names.
final _pictureStart = RegExp(
  '^(\xff\xd8\xff|\x89PNG|GIF8|RIFF....WEBP|BM....\x00\x00\x00\x00|....ftyp(hei[cxms]|hevc|mif1|msf1|avif))',
  dotAll: true,
);

/// A file as the system side offers it.
class _Entry {
  _Entry(OfferedFile this.file, {required this.hasMore})
    : name = file.name,
      refusal = null,
      wasChosen = false,
      _temporaryPath = null;

  /// The address or path of a file, or why there is none.
  factory _Entry.fromReply(Map<String, Object?> reply) {
    final path = reply['path'] as String?;
    return _Entry._(
      path == null ? null : OfferedFile.onDisk(IncomingFiles._pathOf(path)),
      name: reply['name'] as String? ?? (path == null ? '' : p.basename(IncomingFiles._pathOf(path))),
      refusal: Refusal.values.asNameMap()[reply['problem']],
      temporaryPath: reply['temporary'] == true ? path : null,
      wasChosen: reply['chosen'] == true,
      hasMore: reply['more'] == true,
    );
  }

  _Entry._(
    this.file, {
    required this.name,
    this.refusal,
    this._temporaryPath,
    required this.wasChosen,
    required this.hasMore,
  });

  /// Null when the system side could not get the file.
  final OfferedFile? file;
  final String name;
  final Refusal? refusal;
  final bool wasChosen;

  /// Whether files follow that came together with this one.
  final bool hasMore;
  final String? _temporaryPath;

  Future<void> close() async {
    final path = _temporaryPath;
    if (path != null) await File(path).delete().then((_) {}, onError: (_) {});
  }
}
