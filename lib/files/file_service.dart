import 'dart:convert';
import 'dart:io' show File, FileMode, FileSystemException, Platform;
import 'dart:math';

import 'package:file_picker/file_picker.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';
import 'package:path/path.dart' as p;
import 'package:printing/printing.dart';
import 'package:share_plus/share_plus.dart';

import '../core/pdf_file.dart';
import '../words/words.dart';
import 'share_folder.dart';

/// Moves files between the app and the rest of the device.
class FileService {
  const FileService();

  static const pictureExtensions = ['jpg', 'jpeg', 'png', 'webp', 'bmp', 'gif'];

  /// Asks the person for a PDF. Null when they cancel.
  Future<PdfFile?> pickPdf() async {
    final files = await pickPdfs(allowMultiple: false);
    return files.isEmpty ? null : files.first;
  }

  Future<List<PdfFile>> pickPdfs({bool allowMultiple = true}) async =>
      _pick(['pdf'], allowMultiple: allowMultiple);

  /// Pictures, as undecoded file contents.
  Future<List<PdfFile>> pickPictures() => _pick(pictureExtensions, allowMultiple: true);

  Future<List<PdfFile>> _pick(List<String> extensions, {required bool allowMultiple}) async {
    final picked = allowMultiple
        ? await FilePicker.pickFiles(type: FileType.custom, allowedExtensions: extensions)
        : [?await FilePicker.pickFile(type: FileType.custom, allowedExtensions: extensions)];
    final files = [
      for (final file in picked) PdfFile(name: shortName(file.name), bytes: await file.readAsBytes()),
    ];
    // Phones hand over a temporary copy. It is in memory now, so remove it.
    if (!kIsWeb && (Platform.isAndroid || Platform.isIOS)) await FilePicker.clearTemporaryFiles();
    return files;
  }

  /// Asks where to save, and under which name. Returns the name that the person has chosen, or null when they cancel.
  Future<String?> saveCopy(PdfFile file) async {
    final name = await saveFile(pdfName(file.name), file.bytes, mimeType: 'application/pdf');
    return name == null ? null : shortName(pdfName(name));
  }

  /// Like [saveCopy], for a file that is not a PDF. [name] includes the extension.
  Future<String?> saveFile(String name, Uint8List bytes, {required String mimeType}) async {
    final extension = p.extension(name).substring(1).toLowerCase();
    // Android takes only small pieces. It deletes a new file again when something goes wrong on the way.
    final saved = FilePicker.supportsSaveFileFromStream
        ? await FilePicker.saveFileFromStream(
            dialogTitle: currentWords.saveCopy,
            fileName: name,
            data: Stream.value(bytes),
            mimeType: mimeType,
          )
        : await FilePicker.saveFile(
            dialogTitle: currentWords.saveCopy,
            fileName: name,
            bytes: bytes,
            mimeType: mimeType,
            darwinOptions: DarwinOptions(saveExtensions: [extension]),
            windowsOptions: WindowsOptions(saveExtensions: [extension]),
            linuxOptions: LinuxOptions(saveExtensions: [extension]),
          );
    // A browser starts a download and cannot say where it went.
    if (kIsWeb) return name;
    return saved == null ? null : await nameOfSaved(saved) ?? name;
  }

  /// Whether [saveFiles] works. A phone lets an app write only into files that the person names one by one.
  bool get canSaveFiles => kIsWeb || Platform.isWindows || Platform.isMacOS || Platform.isLinux;

  /// Asks for a folder and puts [files] into it, each as soon as it is made. What is there already stays. A browser
  /// downloads them instead. Returns false when the person cancels. Leaves none of them when [files] breaks off or the disk
  /// is full.
  Future<bool> saveFiles(Stream<PdfFile> files, {required String mimeType}) async {
    if (kIsWeb) {
      await for (final file in files) {
        await saveFile(file.name, file.bytes, mimeType: mimeType);
      }
      return true;
    }
    final folder = await FilePicker.pickDirectory(dialogTitle: currentWords.chooseFolder);
    if (folder == null) return false;
    final written = <File>[];
    try {
      await for (final file in files) {
        final target = await _freeFile(folder.toFilePath(), file.name);
        await writeWhole(target, file.bytes);
        written.add(target);
      }
    } on Object {
      for (final file in written) {
        await file.delete().then<void>((_) {}, onError: (_) {});
      }
      rethrow;
    }
    return true;
  }

  /// Linux has no share sheet.
  bool get canShare => kIsWeb || !Platform.isLinux;

  /// Opens the system's share sheet. [origin] is where it points on iPad.
  Future<void> share(PdfFile file, {Rect? origin}) =>
      shareFiles(Stream.value(file), mimeType: 'application/pdf', origin: origin);

  /// Like [share], for files that need not be PDFs. Each goes to the disk as soon as it is made, because all of them may
  /// not fit into the memory. Shares nothing when [files] breaks off with an error, and leaves no copy when that or
  /// anything else goes wrong.
  Future<void> shareFiles(Stream<PdfFile> files, {required String mimeType, Rect? origin}) async {
    final folder = ShareFolder();
    await folder.tidy();
    final names = <String>[], copies = <XFile>[];
    var wasAsked = false;
    try {
      await for (final file in files) {
        names.add(file.name);
        copies.add(
          kIsWeb
              ? XFile.fromData(file.bytes, name: file.name, mimeType: mimeType)
              : XFile(await folder.add(file), name: file.name, mimeType: mimeType),
        );
      }
      wasAsked = true;
      await SharePlus.instance.share(
        ShareParams(
          files: copies,
          fileNameOverrides: names,
          sharePositionOrigin: origin,
          mailToFallbackEnabled: false,
        ),
      );
    } on Object {
      if (!kIsWeb) await folder.takeBack(wasAsked: wasAsked);
      rethrow;
    }
  }

  Future<void> printPdf(PdfFile file) async {
    await Printing.layoutPdf(name: file.nameWithoutExtension, onLayout: (_) => file.bytes);
  }
}

/// To the part of the app that gets the answers of the window for saving on Android.
const savedNameChannel = MethodChannel('saved_name');

/// What the person has called the file at [place] in the window for saving. Null when nobody says it.
@visibleForTesting
Future<String?> nameOfSaved(Uri place) async {
  try {
    // Android gives a part of an address, and the names of its places are not the names of files.
    final name = defaultTargetPlatform == TargetPlatform.android
        ? await savedNameChannel
              .invokeMethod<String>(
                'nameOf',
                place.isScheme('file') ? place.toFilePath() : Uri.decodeFull('$place'),
              )
              .timeout(const Duration(seconds: 2))
        : p.basename(place.toFilePath());
    final clean = cleanName(name ?? '');
    return clean.isEmpty ? null : clean;
  } on Object {
    return null;
  }
}

/// Only what is safe in the name of a file. Other apps choose some of the names.
String cleanName(String name) => name.replaceAll(RegExp(r'[/\\\x00-\x1f\x7f]'), ' ').trim();

/// [name] with the extension of a PDF.
String pdfName(String name) => name.isEmpty
    ? 'Document.pdf'
    : name.toLowerCase().endsWith('.pdf')
    ? name
    : '$name.pdf';

/// Systems take names of up to 255 bytes, and a letter of Dhivehi has two. The rest is for what is added later, such as the
/// number of a page.
const _longestName = 200, _longestEnd = 40;
const _cut = '…';

/// Cuts the middle out of [name] when it is too long for a file, because numbers and dates are often at its end. A letter
/// keeps its vowel sign, and the name its extension. [ending] comes before the extension and is never cut.
String shortName(String name, {String ending = ''}) {
  final extension = RegExp(r'\.\w{1,8}$').stringMatch(name) ?? '';
  final base = name.substring(0, name.length - extension.length);
  final room = _longestName - utf8.encode('$ending$extension').length;
  if (utf8.encode(base).length <= room) return '$base$ending$extension';
  List<String> fitting(Iterable<String> letters, int room) =>
      letters.takeWhile((letter) => (room -= utf8.encode(letter).length) >= 0).toList();
  final letters = base.characters.toList();
  // A name that was cut before has its cut only once.
  final end = fitting(letters.reversed, _longestEnd).reversed.join().split(_cut).last.trim();
  final start = fitting(letters, room - utf8.encode('$_cut$end').length).join().trimRight();
  // One letter can have hundreds of accents, and then nothing fits.
  return '${start.isEmpty && end.isEmpty ? 'Document' : '$start$_cut$end'}$ending$extension';
}

/// `lease.pdf` with suffix `signed` becomes `lease signed.pdf`.
String copyName(String name, String suffix) =>
    shortName('${p.basenameWithoutExtension(name)}.pdf', ending: ' $suffix');

/// The name of a new file. Includes the time, so that people can tell one from the other.
String timedName(String what, DateTime time) {
  String two(int number) => '$number'.padLeft(2, '0');
  final day = '${time.year}-${two(time.month)}-${two(time.day)}';
  return '$what $day ${two(time.hour)}.${two(time.minute)}.${two(time.second)}.pdf';
}

/// Where a new file called [name] can go in [folder]: `page 1.jpg`, or `page 1 (2).jpg` when there is one.
Future<File> _freeFile(String folder, String name) async {
  var file = File(p.join(folder, name));
  for (var number = 2; await file.exists(); number++) {
    file = File(p.join(folder, '${p.basenameWithoutExtension(name)} ($number)${p.extension(name)}'));
  }
  return file;
}

/// What a file is called until all of it is there. The time alone can be the same twice, also in two windows.
@visibleForTesting
String nameUntilWhole(DateTime time) =>
    '.${time.microsecondsSinceEpoch}-${Random().nextInt(0x100000000)}.new';

/// Puts [bytes] into the new file [target], which is whole or not there at all.
@visibleForTesting
Future<void> writeWhole(File target, Uint8List bytes) async {
  // Hidden, and short, because the name of [target] may be as long as names can be.
  final next = File(p.join(target.parent.path, nameUntilWhole(DateTime.now())));
  try {
    final file = await next.open(mode: FileMode.writeOnly);
    try {
      await file.writeFrom(bytes);
      await file.flush();
    } finally {
      await file.close();
    }
    await next.rename(target.path);
  } on Object {
    try {
      await next.delete();
    } on FileSystemException {
      // It was not made, or the folder is gone.
    }
    rethrow;
  }
}

/// Used by the whole app. Tests may replace it.
FileService fileService = const FileService();
