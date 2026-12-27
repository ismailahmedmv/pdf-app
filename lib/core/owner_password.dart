import 'package:material_ui/material_ui.dart';

import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import 'open_document.dart';
import 'pdf_file.dart';

const ownerLiftsLimits = 'Its owner has a password that lifts the limits.';

/// Says that the author of [file] does not allow something, with [problem], and lets the person who has the password
/// of its owner go on. Null for one who has not. A person who has been told already gets no [problem].
Future<String?> askOwnerPassword(BuildContext context, PdfFile file, {String? problem}) async {
  if (problem != null) {
    final hasPassword = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        scrollable: true,
        title: const Text('This is not allowed'),
        content: Text('$problem\n\n$ownerLiftsLimits'),
        actions: [
          TextButton(onPressed: () => Navigator.pop(context, true), child: const Text('I have the password')),
          FilledButton(onPressed: () => Navigator.pop(context), child: const Text('Go back')),
        ],
      ),
    );
    if (hasPassword == null) return null;
  }
  String? wrong;
  while (true) {
    if (!context.mounted) return null;
    final password = await askForPassword(context, file.name, isOwner: true, problem: wrong);
    if (password == null) return null;
    wrong = await _problemWith(file.withPassword(password));
    if (wrong == null) return password;
  }
}

/// Null when [file] is open with the password of its owner.
Future<String?> _problemWith(PdfFile file) async {
  final PdfFacts facts;
  try {
    facts = await pdfEditor.inspect(file);
  } on PdfEditException {
    return 'That password did not work. Try again.';
  }
  return facts.allowsNewPassword ? null : 'This password only opens the file. The owner has another one.';
}
