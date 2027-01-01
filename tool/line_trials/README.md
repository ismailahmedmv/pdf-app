# Trials of how Edit reads lines

Scripts from 31 December 2026, kept as they were used for the order of numbers and brackets beside Dhivehi, Arabic and
Hebrew words (`_inOrder` in `lib/engine/pdfium/page_lines.dart`). They are not part of the checks. Chrome and LibreOffice
make PDFs of made-up lines, the app reads them, and the look of each line is compared with the look of what was read, by
the rules of Unicode.

- `mixed.sh 1 500 rtl` and `mixed.sh 1 500 ltr "(),[],«»"`: words and numbers, with brackets if given. "wrong" counts.
- `kinds.sh 1 150 iul`: kinds from letters and invoices, also with the direction of the line, now and in an older commit.
  The counts at the end say for each file how the line is read now and how it was: `('b', 'ok', 'WRONG text')`.
- `random_lines.dart.txt`: random signs, for errors and speed. It needs two copies of `page_lines.dart` beside it, as
  `new_lines.dart` and `old_lines.dart`.

Needs `flutter`, `soffice`, `pdfinfo`, the font FreeSerif, `pip install python-bidi`, and a Chrome in `$CHROME`. Work
files go to `$TRIAL`, or `/tmp/line-trial`. With many brackets mixed, about 1 in 100 lines is still wrong.
