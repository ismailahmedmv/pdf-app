import '../engine/pdf_editor.dart';
import 'page_numbers.dart';

/// What the person should know about a damaged file. Null when nothing is wrong with it.
String? describeDamage(PdfFacts? facts) {
  if (facts == null || !facts.isDamaged) return null;
  final PdfFacts(:damagedPages, :pageCount, :isIncomplete) = facts;
  if (isIncomplete) {
    final what = damagedPages.isEmpty
        ? 'Pages may look empty or wrong.'
        : '${namePages(damagedPages)} cannot be read, and others may look wrong.';
    return 'Part of this file is missing. $what If you can, get the file again.';
  }
  if (damagedPages.length == pageCount) return 'The pages of this file are damaged and may look empty.';
  final are = damagedPages.length == 1 ? 'is' : 'are';
  return '${namePages(damagedPages)} of this file $are damaged and may look empty. The rest can be read.';
}

/// [pages], by index, as the start of a sentence, such as `Page 3` or `Pages 3 and 5-8`.
String namePages(List<int> pages) {
  if (pages.length == 1) return 'Page ${pages.single + 1}';
  final numbers = writePageNumbers(pages.map((page) => page + 1));
  if (numbers.length > 40) return '${pages.length} pages';
  return 'Pages ${numbers.replaceFirst(RegExp(r', (?=[^,]*$)'), ' and ')}';
}
