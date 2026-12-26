import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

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
      passwordProvider: () async {
        attempts++;
        if (attempts == 1 && password != null) return password;
        if (!context.mounted) return null;
        password = await askForPassword(context, file.name, wasWrong: attempts > 1);
        cancelled = password == null;
        return password;
      },
    );
    // PDFium accepts files with no pages, which the screens cannot show.
    if (document.pages.isEmpty) {
      await document.dispose();
      throw const FormatException('No pages');
    }
    return (
      document: document,
      file: PdfFile(name: file.name, bytes: file.bytes, password: attempts > 0 ? password : null),
    );
  } on Object {
    if (!cancelled && context.mounted) {
      final message = '${file.name} could not be opened. It may be damaged or not a PDF.';
      onFailure == null ? showMessage(context, message) : onFailure(message);
    }
    return null;
  }
}

/// Closes the screen that [context] is in, also when another one is on top.
void closeScreen(BuildContext context) {
  final route = ModalRoute.of(context);
  if (route == null || !route.isActive) return;
  route.isCurrent ? Navigator.pop(context) : Navigator.removeRoute(context, route);
}

Future<String?> askForPassword(BuildContext context, String fileName, {bool wasWrong = false}) =>
    showDialog<String>(
      context: context,
      builder: (context) => _PasswordDialog(fileName: fileName, wasWrong: wasWrong),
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
  const _PasswordDialog({required this.fileName, required this.wasWrong});
  final String fileName;
  final bool wasWrong;

  @override
  State<_PasswordDialog> createState() => _PasswordDialogState();
}

class _PasswordDialogState extends State<_PasswordDialog> {
  final _controller = TextEditingController();
  bool _hidden = true;

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  void _submit() => Navigator.pop(context, _controller.text);

  @override
  Widget build(BuildContext context) => AlertDialog(
    title: const Text('Password needed'),
    content: Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text('${widget.fileName} is protected. Enter its password to open it.'),
        const SizedBox(height: 16),
        TextField(
          controller: _controller,
          autofocus: true,
          obscureText: _hidden,
          autocorrect: false,
          enableSuggestions: false,
          onSubmitted: (_) => _submit(),
          decoration: InputDecoration(
            labelText: 'Password',
            errorText: widget.wasWrong ? 'That password did not work.' : null,
            border: const OutlineInputBorder(),
            suffixIcon: IconButton(
              tooltip: _hidden ? 'Show password' : 'Hide password',
              icon: Icon(_hidden ? Icons.visibility : Icons.visibility_off),
              onPressed: () => setState(() => _hidden = !_hidden),
            ),
          ),
        ),
      ],
    ),
    actions: [
      TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
      FilledButton(onPressed: _submit, child: const Text('Open')),
    ],
  );
}
