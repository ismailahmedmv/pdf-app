import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../engine/editor_provider.dart';
import 'damage.dart';
import 'password_field.dart';
import 'pdf_file.dart';
import 'theme.dart';

/// A PDF ready to draw, with the [file] it came from (including its password).
typedef OpenDocument = ({PdfDocument document, PdfFile file});

/// Opens [file] for viewing, asking for a password when it needs one.
///
/// Returns null when it cannot be opened, after showing a message or giving it
/// to [onFailure], and returns null silently when the person cancels the
/// password question. The caller must dispose the document.
Future<OpenDocument?> openDocument(
  BuildContext context,
  PdfFile file, {
  void Function(String message)? onFailure,
}) async {
  var password = file.password;
  var attempts = 0;
  var cancelled = false;
  try {
    final document = await PdfDocument.openData(
      file.bytes,
      sourceName: '${file.name}#${identityHashCode(file.bytes)}',
      // The password of the owner lifts limits, also in a file that opens without one.
      firstAttemptByEmptyPassword: password == null,
      passwordProvider: () async {
        attempts++;
        if (attempts == 1 && password != null) return password;
        if (!context.mounted) return null;
        final problem = attempts > 1 ? 'That password did not work. Try again.' : null;
        password = await askForPassword(context, file.name, problem: problem);
        cancelled = password == null;
        return password;
      },
    );
    // PDFium accepts files with no pages, which the screens cannot show.
    if (document.pages.isEmpty) {
      await document.dispose();
      throw const FormatException('No pages');
    }
    return (document: document, file: file.withPassword(attempts > 0 ? password : null));
  } on Object {
    if (cancelled) return null;
    final message = await _reasonFor(file);
    if (!context.mounted) return null;
    onFailure == null ? showMessage(context, message) : onFailure(message);
    return null;
  }
}

Future<String> _reasonFor(PdfFile file) async {
  // In a browser, the viewer opens no file with a page that it cannot read.
  if (kIsWeb) {
    try {
      final damaged = (await pdfEditor.inspect(file)).damagedPages;
      if (damaged.isNotEmpty) {
        return '${namePages(damaged)} of ${file.name} cannot be read, and a browser does not open such a file. '
            'This app on a phone or computer does.';
      }
    } on Object {
      // Nothing of it can be read.
    }
  }
  return '${file.name} could not be opened. It may be damaged or not a PDF.';
}

/// Asks for the password that opens a file, or for the one of its owner when it [isOwner]. [problem] says what was wrong
/// with the last one.
Future<String?> askForPassword(
  BuildContext context,
  String fileName, {
  bool isOwner = false,
  String? problem,
}) => showDialog<String>(
  context: context,
  builder: (context) => _PasswordDialog(fileName: fileName, isOwner: isOwner, problem: problem),
);

void showMessage(BuildContext context, String message) {
  ScaffoldMessenger.of(context)
    ..hideCurrentSnackBar()
    ..showSnackBar(
      SnackBar(
        width: isWideLayout(context) ? 560 : null,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
        content: Text(message),
      ),
    );
}

class _PasswordDialog extends StatefulWidget {
  const _PasswordDialog({required this.fileName, required this.isOwner, required this.problem});
  final String fileName;
  final bool isOwner;
  final String? problem;

  @override
  State<_PasswordDialog> createState() => _PasswordDialogState();
}

class _PasswordDialogState extends State<_PasswordDialog> {
  final _password = TextEditingController();
  bool _isHidden = true;

  @override
  void dispose() {
    _password.dispose();
    super.dispose();
  }

  void _submit() => Navigator.pop(context, _password.text);

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    // Leaves room for the message below the field when the letters are large.
    final isLarge = MediaQuery.textScalerOf(context).scale(1) > 1.5;
    return AlertDialog(
      scrollable: true,
      insetPadding: const EdgeInsets.all(24),
      titleTextStyle: isLarge ? theme.textTheme.titleMedium : theme.textTheme.titleLarge,
      title: Row(
        spacing: 16,
        children: [
          if (!isLarge) Icon(Icons.lock_outline, color: theme.colorScheme.primary),
          Expanded(child: Text(widget.isOwner ? 'Owner password' : 'This file has a password')),
        ],
      ),
      content: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        spacing: 16,
        children: [
          Text(
            widget.isOwner
                ? 'It lifts the limits while the file is open. This app does not keep it.'
                : widget.fileName,
          ),
          PasswordField(
            controller: _password,
            label: 'Password',
            isHidden: _isHidden,
            onHide: (isHidden) => setState(() => _isHidden = isHidden),
            problem: widget.problem,
            autofocus: true,
            onSubmitted: _submit,
          ),
        ],
      ),
      actions: [
        TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
        FilledButton(onPressed: _submit, child: Text(widget.isOwner ? 'Continue' : 'Open')),
      ],
    );
  }
}
