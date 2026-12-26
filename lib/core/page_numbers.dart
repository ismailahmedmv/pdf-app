/// The pages that a person has typed, such as `1-4, 8`, counted from 1.
///
/// Numbers may be parted by commas, semicolons or spaces, and a range may be typed backwards. [problem] says what
/// to change when there is something else, and there are no pages then.
({Set<int> pages, String? problem}) readPageNumbers(String text, int pageCount) {
  final parts = text.replaceAll(_dash, '-').split(_gap).where((part) => part.isNotEmpty);
  final pages = <int>{};
  for (final part in parts) {
    final match = _numbers.firstMatch(part);
    if (match == null) return (pages: const {}, problem: 'Type pages such as 1-4, 8.');
    final first = _read(match[1]!), last = _read(match[2] ?? match[1]!);
    final low = first < last ? first : last, high = first < last ? last : first;
    if (low < 1 || high > pageCount) {
      return (
        pages: const {},
        problem: pageCount == 1 ? 'This file has only page 1.' : 'This file has pages 1 to $pageCount.',
      );
    }
    for (var page = low; page <= high; page++) {
      pages.add(page);
    }
  }
  return (pages: pages, problem: null);
}

final _dash = RegExp(r'\s*[-\u2010-\u2015\u2212]\s*');
final _gap = RegExp(r'[\s,;\u060c\u061b]+');
final _numbers = RegExp(r'^(\d+)(?:-(\d+))?$');

int _read(String digits) => int.tryParse(digits) ?? 0;

/// The other way round: 1, 2, 3 and 8 become `1-3, 8`.
String writePageNumbers(Iterable<int> pages) {
  final sorted = pages.toSet().toList()..sort();
  final parts = <String>[];
  for (var i = 0; i < sorted.length; i++) {
    final first = sorted[i];
    while (i + 1 < sorted.length && sorted[i + 1] == sorted[i] + 1) {
      i++;
    }
    final last = sorted[i];
    // Two pages are easier to read one by one.
    parts.add(last - first > 1 ? '$first-$last' : {first, last}.join(', '));
  }
  return parts.join(', ');
}
