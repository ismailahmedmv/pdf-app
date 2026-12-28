import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/page_numbers.dart';
import 'package:pdf_app/words/words.dart';

void main() {
  test('reads the ways in which people type pages', () {
    for (final (text, pages) in const [
      ('3', {3}),
      ('1-4, 8', {1, 2, 3, 4, 8}),
      (' 1 - 4 ,8 ', {1, 2, 3, 4, 8}),
      ('1–3;5—6', {1, 2, 3, 5, 6}),
      ('2 4 6', {2, 4, 6}),
      ('4-2', {2, 3, 4}),
      ('3-3', {3}),
      ('5, 1-3, 2, 5', {1, 2, 3, 5}),
      ('12', {12}),
      ('012,', {12}),
      (',, 7 ,', {7}),
      ('2،3', {2, 3}),
      ('', <int>{}),
      ('  ', <int>{}),
    ]) {
      final read = readPageNumbers(text, 12);
      expect(read.pages, pages, reason: text);
      expect(read.problem, isNull, reason: text);
    }
  });

  test('says what is wrong with anything else', () {
    for (final text in ['x', '1-', '-3', '1--3', '1-2-3', '1.5', '1, x', 'two', '1/2']) {
      final (:pages, :problem) = readPageNumbers(text, 12);
      expect(pages, isEmpty, reason: text);
      expect(problem, PageNumberProblem.notNumbers, reason: text);
    }
    for (final text in [
      '0',
      '13',
      '0-3',
      '10-13',
      '1, 99',
      '99999999999999999999999',
      '1-99999999999999999999999',
    ]) {
      expect(readPageNumbers(text, 12).pages, isEmpty, reason: text);
      expect(readPageNumbers(text, 12).problem, PageNumberProblem.notInFile, reason: text);
    }
    expect(readPageNumbers('2', 1).problem, PageNumberProblem.notInFile);
    String describe(PageNumberProblem problem, int pageCount) => problem.describe(englishWords, pageCount);
    expect(describe(PageNumberProblem.notNumbers, 12), 'Type pages such as 1-4, 8.');
    expect(describe(PageNumberProblem.notInFile, 12), 'This file has pages 1 to 12.');
    expect(describe(PageNumberProblem.notInFile, 1), 'This file has only page 1.');
  });

  test('writes pages the way it reads them', () {
    for (final (pages, text) in const [
      (<int>[], ''),
      ([3], '3'),
      ([8, 1, 2, 3, 4], '1-4, 8'),
      ([1, 2], '1, 2'),
      ([1, 2, 4, 5, 6, 9], '1, 2, 4-6, 9'),
      ([2, 2, 2], '2'),
    ]) {
      expect(writePageNumbers(pages), text);
      expect(readPageNumbers(text, 12).pages, pages.toSet());
    }
  });
}
