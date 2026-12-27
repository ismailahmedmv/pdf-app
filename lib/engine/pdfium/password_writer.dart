import 'dart:convert';
import 'dart:typed_data';

import 'open_pdf.dart';
import 'pdf_rewriter.dart';
import 'pdfium_library.dart';
import 'protection.dart';

/// Makes a copy that needs [password] to open, or no password at all when it is null. With a new password, the limits
/// for readers stay, and so does the password of the owner, who has opened [source] with it.
///
/// PDFium takes the old protection away, but cannot add a new one. That is done here in plain Dart.
///
/// When the copy is [onlyForThisApp], any password will do. PDFium then reads it as it was written here, also when it
/// is longer than the standard allows.
Uint8List setPassword(
  PdfiumLibrary pdfium,
  PdfSource source,
  String? password, {
  required bool onlyForThisApp,
}) {
  if (password != null && !onlyForThisApp) _check(password);
  String? owner;
  var permissions = Protection.allowsAll;
  final file = using(OpenPdf.open(pdfium, source), (pdf) {
    if (hasLimits(pdf)) {
      throw const EngineFailure(PdfEditReason.limits);
    }
    if (password != null && limitsReaders(pdf)) {
      owner = source.password!;
      permissions = _permissionsOf(pdf);
      _checkOwner(owner!, password);
    }
    return pdfium.save(pdf.document, withoutSecurity: true);
  });
  if (file == null) throw const EngineFailure(PdfEditReason.notWritten);
  return rewritePdf(
    file,
    password == null ? null : Protection(password, owner: owner, permissions: permissions),
  );
}

/// What the author allows to others, as the newest kind of lock writes it.
int _permissionsOf(OpenPdf pdf) {
  final bits = pdf.pdfium.userPermissions(pdf.document);
  var allowed = bits & 0xD3C;
  if (pdf.pdfium.securityRevision(pdf.document) < 3) {
    // The oldest kind has no bits for filling in, arranging and fine printing. They go with others.
    allowed &= 0x3C;
    if (bits & 0x20 != 0) allowed |= 0x100;
    if (bits & 0x8 != 0) allowed |= 0x400;
    if (bits & 0x4 != 0) allowed |= 0x800;
  }
  // The others have to be on, and mean nothing.
  return (allowed | 0xFFFFF2C0).toSigned(32);
}

void _checkOwner(String owner, String password) {
  if (owner == password) {
    throw const EngineFailure(PdfEditReason.isOwnerPassword);
  }
  if (!_isPlain.hasMatch(owner) || utf8.encode(owner).length > _mostBytes) {
    throw const EngineFailure(PdfEditReason.limitsWouldGetLost);
  }
}

void _check(String password) {
  if (password.isEmpty) throw const EngineFailure(PdfEditReason.passwordMissing);
  if (!_isPlain.hasMatch(password)) {
    throw const EngineFailure(PdfEditReason.passwordLetters);
  }
  if (utf8.encode(password).length > _mostBytes) {
    throw const EngineFailure(PdfEditReason.passwordTooLong);
  }
}

const _mostBytes = 127;

/// The standard wants passwords in one agreed spelling (SASLprep, RFC 4013), and not all apps take care of it.
/// These characters have only one spelling, so every app reads them alike: English signs and letters, and the
/// other letters of Latin, Greek and Cyrillic. The right-to-left scripts have rules of their own there, which
/// even refuse most Dhivehi words.
final _isPlain = RegExp(
  r'^[\x20-\x7E\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u0131\u0134-\u013E\u0141-\u0148\u014A-\u017E'
  r'\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03CE\u0400-\u0481]+$',
);
