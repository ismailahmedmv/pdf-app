import 'dart:convert';
import 'dart:typed_data';

// Ways to damage a PDF, and to make an odd one that is whole.

/// Only the first [part] of it, as when a download broke off.
Uint8List cutOff(Uint8List pdf, double part) => pdf.sublist(0, (pdf.length * part).round());

/// Without what was in one of its [block]s of 4096 bytes.
Uint8List withHole(Uint8List pdf, {required int block}) =>
    Uint8List.fromList(pdf)..fillRange(block * 4096, (block + 1) * 4096, 0);

/// The object of a page, by index, is not where the file says. For files with a plain list of pages.
Uint8List withBrokenPage(Uint8List pdf, int page) {
  final kids = RegExp(r'/Kids ?\[([^\]]*)\]').firstMatch(latin1.decode(pdf))![1]!;
  final number = RegExp(r'(\d+) 0 R').allMatches(kids).elementAt(page)[1];
  return replaced(pdf, '\n$number 0 obj', '\n$number 0 xxx');
}

/// The file says that it has 9 pages.
Uint8List withTooManyPages(Uint8List pdf) => replaced(pdf, RegExp(r'/Count \d(?= /Kids)'), '/Count 9');

/// [to] has to be as long as [from], or the places of what follows are wrong.
Uint8List replaced(Uint8List pdf, Pattern from, String to) {
  final text = latin1.decode(pdf);
  assert(text.contains(from), 'It has no $from');
  return latin1.encode(text.replaceFirst(from, to));
}

/// Whole files that PDFium has to repair, or that come with something else around them.
Map<String, Uint8List> oddFiles(Uint8List pdf) {
  final text = latin1.decode(pdf);
  final table = RegExp(r'startxref\s+\d+');
  Uint8List joined(List<List<int>> parts) => Uint8List.fromList([for (final part in parts) ...part]);
  return {
    'as it was sent by a server': joined([ascii.encode('HTTP/1.1 200 OK\r\nVia: proxy\r\n\r\n'), pdf]),
    'with a web page at its end': joined([pdf, ascii.encode('<html>${'<p>sent</p>' * 400}</html>')]),
    'with zeros at its end': joined([pdf, Uint8List(9000)]),
    'without a line at its end': latin1.encode(text.trimRight()),
    'without the last word': latin1.encode(text.substring(0, text.lastIndexOf('%%EOF'))),
    'that ends twice': latin1.encode('$text\n%%EOF\n'),
    'with its table elsewhere': latin1.encode(text.replaceAll(table, 'startxref\n17')),
    'with places that are not right': joined([ascii.encode('%PDF-1.7\n% made by hand\n'), pdf.sublist(9)]),
    'with a large blank picture': joined([
      ascii.encode('%PDF-1.7\n999 0 obj\n<</Length 40000>>\nstream\n'),
      Uint8List(40000),
      ascii.encode('\nendstream\nendobj\n'),
      pdf.sublist(9),
    ]),
  };
}
