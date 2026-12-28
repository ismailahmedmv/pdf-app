import 'dart:typed_data';

import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/words/words.dart';

/// Adds, replaces and removes a password in the web worker.
Future<void> checkPasswords(
  void Function(String name, Object? actual, Object? expected) check,
  Future<PdfFile> Function(String name) fixture,
  PdfFile Function(String name, Uint8List bytes) result,
) async {
  Future<String> problem(Future<Object?> Function() action) async {
    try {
      await action();
      return 'none';
    } on PdfEditException catch (error) {
      return englishWords.problem(error);
    }
  }

  Future<PdfFile> set(String name, PdfFile file, String? password) async =>
      result(name, await pdfEditor.setPassword(file, password)).withPassword(password);

  final open = await fixture('engine/everything.pdf');
  final locked = await set('locked', open, 'Pässwörd 1');
  check(
    'password needed',
    await problem(() => pdfEditor.inspect(locked.withPassword(null))),
    'This PDF needs a password.',
  );
  check(
    'wrong password',
    await problem(() => pdfEditor.inspect(locked.withPassword('Password 1'))),
    'The password is not correct.',
  );
  final facts = await pdfEditor.inspect(locked);
  check('right password', (facts.pageCount, facts.isEncrypted, facts.allowsNewPassword), (1, true, true));

  final changed = await set('changed', locked, 'x' * 127);
  check('new password', (await pdfEditor.inspect(changed)).isEncrypted, true);
  final unlocked = await set('unlocked', changed, null), same = await pdfEditor.setPassword(open, null);
  check('no password', (await pdfEditor.inspect(unlocked)).isEncrypted, false);
  // Only the catalog and the numbers at the end of the file may differ.
  String content(Uint8List bytes) {
    final text = String.fromCharCodes(bytes);
    return text.substring(text.indexOf('\n2 0 obj'), text.lastIndexOf('\nxref'));
  }

  check('content after unlocking', content(unlocked.bytes) == content(same), true);
  final limited = await fixture('engine/limited.pdf');
  check(
    'limits are kept',
    (await problem(() => pdfEditor.setPassword(limited, null))).startsWith('The owner of this PDF limits'),
    true,
  );

  Future<List<bool>> rights(PdfFile file, String? password) async {
    final facts = await pdfEditor.inspect(file.withPassword(password));
    return [facts.allowsPrinting, facts.allowsArranging, facts.allowsNewPassword, facts.limitsReaders];
  }

  const readers = [false, false, false, true], owners = [true, true, true, true];
  for (final kind in ['rc4_40', 'rc4_128', 'aes_128', 'aes_256']) {
    final file = await fixture('limits/$kind.pdf');
    final turned = result(
      'limits-turned-$kind',
      await pdfEditor.arrange(
        sources: [file.withPassword('owner')],
        pages: const [PagePick(source: 0, page: 1, quarterTurns: 1), PagePick(source: 0, page: 0)],
      ),
    );
    final other = result('limits-new-$kind', await pdfEditor.setPassword(file.withPassword('owner'), 'new'));
    for (final (what, file, password) in [
      ('before', file, 'open'),
      ('turned', turned, 'open'),
      ('new', other, 'new'),
    ]) {
      check('$kind $what for readers', await rights(file, password), readers);
      check('$kind $what for the owner', await rights(file, 'owner'), owners);
    }
    final facts = await pdfEditor.inspect((await fixture('limits/unlocked_$kind.pdf')).withPassword('owner'));
    check('$kind opens without a password', (facts.limitsReaders, facts.needsPassword), (true, false));
  }
  for (final (name, changing, printing) in [('only_assembly', false, true), ('low_printing', true, false)]) {
    final facts = await pdfEditor.inspect(await fixture('limits/$name.pdf'));
    check(name, (facts.allowsChanging, facts.allowsPrinting), (changing, printing));
  }
  Future<Uint8List> firstPage(String? password) async => pdfEditor.arrange(
    sources: [limited.withPassword(password)],
    pages: const [PagePick(source: 0, page: 0)],
    keepDocument: false,
  );
  check(
    'pages stay in a limited file',
    (await problem(() => firstPage(null))).contains('does not allow this change'),
    true,
  );
  check('pages leave it with the owner', (await firstPage('owner')).isNotEmpty, true);
  final printed = await pdfEditor.copyForPrinter(await fixture('limits/no_comments.pdf'));
  check(
    'a copy for a printer',
    (await pdfEditor.inspect(PdfFile(name: '', bytes: printed))).isEncrypted,
    false,
  );
  final odd = (await fixture('limits/no_id.pdf')).withPassword('open');
  check(
    'a lock that would break',
    (await problem(() => pdfEditor.crop(odd, const {}))).contains('locked in an unusual way'),
    true,
  );
}
