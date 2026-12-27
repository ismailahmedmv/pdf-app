import '../engine/pdf_editor.dart';
import '../words/words.dart';
import 'page_numbers.dart';

/// What the person should know about a damaged file. Null when nothing is wrong with it.
String? describeDamage(Words words, PdfFacts? facts) {
  if (facts == null || !facts.isDamaged) return null;
  final PdfFacts(:damagedPages, :pageCount, :isIncomplete) = facts;
  if (isIncomplete) {
    return damagedPages.isEmpty
        ? words.damageMissingPart
        : words.damageMissingPages(namePages(words, damagedPages));
  }
  if (damagedPages.length == pageCount) return words.damageAllPages;
  return words.damageSomePages(damagedPages.length, namePages(words, damagedPages));
}

/// [pages], by index, as the start of a sentence, such as `Page 3` or `Pages 3 and 5-8`.
String namePages(Words words, List<int> pages) {
  final numbers = writePageNumbers(pages.map((page) => page + 1));
  if (numbers.length > 40) return words.pageCount(pages.length);
  final parts = numbers.split(', ');
  final last = parts.removeLast();
  final list = parts.isEmpty ? last : words.listEnd(parts.join(words.listGap), last);
  return words.chosenPages(pages.length, list);
}
