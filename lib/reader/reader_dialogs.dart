import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

const printingNotAllowed = 'The author of this file does not allow printing.';
const copyingNotAllowed = 'The author of this file does not allow copying.';

/// Asks for a page number. Pops with the number, or null.
class GoToPageDialog extends StatefulWidget {
  const GoToPageDialog({super.key, required this.pageCount});
  final int pageCount;

  @override
  State<GoToPageDialog> createState() => _GoToPageDialogState();
}

class _GoToPageDialogState extends State<GoToPageDialog> {
  final _controller = TextEditingController();
  String? _error;

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  void _submit() {
    final page = int.tryParse(_controller.text);
    if (page != null && page >= 1 && page <= widget.pageCount) {
      Navigator.pop(context, page);
    } else {
      setState(() => _error = 'Enter a number from 1 to ${widget.pageCount}.');
    }
  }

  @override
  Widget build(BuildContext context) => AlertDialog(
    scrollable: true,
    title: const Text('Go to page'),
    content: TextField(
      controller: _controller,
      autofocus: true,
      keyboardType: TextInputType.number,
      inputFormatters: [FilteringTextInputFormatter.digitsOnly],
      onEditingComplete: _submit,
      decoration: InputDecoration(
        labelText: 'Page number',
        helperText: 'From 1 to ${widget.pageCount}',
        errorText: _error,
        errorMaxLines: 3,
        border: const OutlineInputBorder(),
      ),
    ),
    actions: [
      TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
      FilledButton(onPressed: _submit, child: const Text('Go')),
    ],
  );
}

/// Shows where a link leads. Pops with true once it has been copied.
class LinkDialog extends StatelessWidget {
  const LinkDialog({super.key, required this.url});
  final Uri url;

  @override
  Widget build(BuildContext context) => AlertDialog(
    scrollable: true,
    title: const Text('This link leaves the file'),
    content: Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        SelectableText('$url'),
        const SizedBox(height: 16),
        const Text('This app works offline and does not open links. Copy it to use in another app.'),
      ],
    ),
    actions: [
      TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
      FilledButton(
        onPressed: () async {
          await Clipboard.setData(ClipboardData(text: '$url'));
          if (context.mounted) Navigator.pop(context, true);
        },
        child: const Text('Copy link'),
      ),
    ],
  );
}
