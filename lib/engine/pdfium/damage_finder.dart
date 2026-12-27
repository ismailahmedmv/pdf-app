import 'dart:typed_data';

import 'open_pdf.dart';

/// The pages that cannot be read. The file may also say that it has more pages than there are. Those are among them.
///
/// It looks at about 100 pages in a millisecond. In a file with very many, those at the end are left out, so that the
/// file opens without a wait.
List<int> findDamagedPages(OpenPdf pdf) {
  const limit = Duration(milliseconds: 200);
  final watch = Stopwatch()..start();
  return [
    for (var page = 0; page < pdf.pageCount && watch.elapsed < limit; page++)
      if (!pdf.hasPage(page)) page,
  ];
}

/// Whether a part of the file was never written, as after a download that broke off.
///
/// PDFium does not tell. It repairs such a file like any other with a wrong table of contents, and most of those are
/// whole: small mistakes there are common.
bool isIncomplete(Uint8List bytes) => _isCutOff(bytes) || _hasHole(bytes);

/// A whole file ends with where its objects are, or at least says so. Then other things may follow.
bool _isCutOff(Uint8List bytes) {
  for (var at = bytes.length - 1; at >= 0; at--) {
    switch (bytes[at]) {
      case 0x78 when isTextAt(bytes, 'xref', at):
      case 0x74 when isTextAt(bytes, 'trailer', at):
        return false;
      case 0x65 when isTextAt(bytes, 'endobj', at):
        return true;
    }
  }
  return false;
}

/// Disks and downloads work in blocks, and one that was never written is all zero. Blank pictures can have as many
/// zeros, but those do not begin and end just where a block does.
bool _hasHole(Uint8List bytes) {
  const block = 4096;
  bool isEmpty(int start) {
    for (var at = start; at < start + block; at++) {
      if (bytes[at] != 0) return false;
    }
    return true;
  }

  for (var start = block; start + block < bytes.length; start += block) {
    if (bytes[start - 1] == 0 || !isEmpty(start)) continue;
    do {
      start += block;
    } while (start + block <= bytes.length && isEmpty(start));
    // Zeros at the very end do no harm.
    if (start < bytes.length && bytes[start] != 0) return true;
  }
  return false;
}
