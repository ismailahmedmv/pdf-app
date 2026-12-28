import 'package:material_ui/material_ui.dart';

import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../words/words.dart';
import 'cover.dart';
import 'open_document.dart';
import 'pdf_file.dart';

/// Says that the author of [file] does not allow something, with [problem], and lets the person who has the password
/// of its owner go on. Null for one who has not. A person who has been told already gets no [problem]. One who [hasLifted]
/// the limits before knows about the password.
Future<String?> askOwnerPassword(
  BuildContext context,
  PdfFile file, {
  String? problem,
  bool hasLifted = false,
}) async {
  if (problem != null) {
    final hasPassword = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        scrollable: true,
        title: Text(context.words.notAllowedTitle),
        content: Text([problem, if (!hasLifted) context.words.ownerCanLift].join('\n\n')),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context, true),
            child: Text(context.words.haveOwnerPassword),
          ),
          FilledButton(onPressed: () => Navigator.pop(context), child: Text(context.words.goBack)),
        ],
      ),
    );
    if (hasPassword == null) return null;
  }
  Wording? wrong;
  while (true) {
    if (!context.mounted) return null;
    final password = await askForPassword(
      context,
      file.name,
      isOwner: true,
      problem: wrong?.call(context.words),
    );
    if (password == null || !context.mounted) return null;
    wrong = await showCover(
      context,
      context.words.oneMoment,
      () => _problemWith(file.withPassword(password)),
    );
    if (wrong == null) return password;
  }
}

/// Null when [file] is open with the password of its owner.
Future<Wording?> _problemWith(PdfFile file) async {
  final PdfFacts facts;
  try {
    facts = await pdfEditor.inspect(file);
  } on PdfEditException {
    return (Words words) => words.passwordWrong;
  }
  return facts.allowsNewPassword ? null : (Words words) => words.onlyOpensFile;
}
