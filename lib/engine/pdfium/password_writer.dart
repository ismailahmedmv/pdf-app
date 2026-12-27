import 'dart:convert';
import 'dart:typed_data';

import 'open_pdf.dart';
import 'pdf_rewriter.dart';
import 'pdfium_library.dart';
import 'protection.dart';

/// Makes a copy that needs [password] to open, or none when it is null.
///
/// PDFium takes the old protection away, but cannot add a new one. That is done here in plain Dart.
Uint8List setPassword(PdfiumLibrary pdfium, PdfSource source, String? password) {
  if (password != null) _check(password);
  final file = using(OpenPdf.open(pdfium, source), (pdf) {
    if (hasLimits(pdf)) {
      throw const EngineFailure(
        'The author of this PDF limits what can be done with it, so its password cannot be changed. '
        'Ask the author for a copy without limits.',
      );
    }
    return pdfium.save(pdf.document, withoutSecurity: true);
  });
  if (file == null) throw const EngineFailure('The changed PDF could not be written.');
  return rewritePdf(file, password == null ? null : Protection(password));
}

void _check(String password) {
  if (password.isEmpty) throw const EngineFailure('Type a password first.');
  if (!_isPlain.hasMatch(password)) {
    throw const EngineFailure(
      'Some PDF apps would not accept this password. Use letters from A to Z, numbers and common signs.',
    );
  }
  if (utf8.encode(password).length > 127) {
    throw const EngineFailure('This password is too long. Use 60 characters or fewer.');
  }
}

/// The standard wants passwords in one agreed spelling (SASLprep, RFC 4013), and not all apps take care of it.
/// These characters have only one spelling, so every app reads them alike: English signs and letters, and the
/// other letters of Latin, Greek and Cyrillic. The right-to-left scripts have rules of their own there, which
/// even refuse most Dhivehi words.
final _isPlain = RegExp(
  r'^[\x20-\x7E\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u0131\u0134-\u013E\u0141-\u0148\u014A-\u017E'
  r'\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03CE\u0400-\u0481]+$',
);
