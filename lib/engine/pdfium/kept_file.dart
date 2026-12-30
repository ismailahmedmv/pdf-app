import 'dart:async';
import 'dart:typed_data';

import 'open_pdf.dart';
import 'page_pieces.dart';
import 'saved_file.dart';

/// The file that Edit works on. It asks for each page and each line, so the bytes stay here to be sent only once, and so
/// does the plain copy, which takes seconds to make of a large file.
///
/// Both go after a while, and at once when their memory is needed. Whoever asks then sends the bytes again.
({int number, Uint8List bytes})? _file;
({Uint8List bytes, String? password, SavedFile file, List<int> pages})? _plain;
Timer? _forgetting;

/// Thrown when a request has only the number of a file whose bytes are gone.
class FileIsGone implements Exception {
  const FileIsGone();
}

PdfSource keptSource(Object? request) {
  final map = request! as Map;
  final number = (map['number']! as num).toInt();
  if (map['bytes'] case final Uint8List bytes) {
    forgetFile();
    _file = (number: number, bytes: bytes);
  }
  final file = _file;
  if (file == null || file.number != number) throw const FileIsGone();
  _forgetting?.cancel();
  _forgetting = Timer(const Duration(seconds: 20), forgetFile);
  return PdfSource(file.bytes, map['password'] as String?);
}

void forgetFile() {
  _forgetting?.cancel();
  _forgetting = null;
  _file = null;
  _plain = null;
}

/// [source], which [pdf] has open, without its password, and the numbers of its pages.
(SavedFile, List<int>) plainCopyOf(OpenPdf pdf, PdfSource source) {
  final PdfSource(:bytes, :password) = source;
  if (_plain case final plain? when identical(plain.bytes, bytes) && plain.password == password) {
    return (plain.file, plain.pages);
  }
  _plain = null;
  final file = SavedFile(pdf.save(withoutSecurity: true));
  final pages = pageNumbers(file);
  if (identical(bytes, _file?.bytes)) _plain = (bytes: bytes, password: password, file: file, pages: pages);
  return (file, pages);
}
