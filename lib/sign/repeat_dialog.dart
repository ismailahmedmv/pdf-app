import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../tools/page_choice.dart';
import '../tools/panel_parts.dart';

/// Asks on which pages to repeat what is on [page]. Pages count from 1. Null when the person turns back.
Future<Set<int>?> askWhereToRepeat(BuildContext context, PdfDocument document, {required int page}) =>
    showDialog(
      context: context,
      builder: (_) => _RepeatDialog(document: document, page: page),
    );

class _RepeatDialog extends StatefulWidget {
  const _RepeatDialog({required this.document, required this.page});
  final PdfDocument document;
  final int page;

  @override
  State<_RepeatDialog> createState() => _RepeatDialogState();
}

class _RepeatDialogState extends State<_RepeatDialog> {
  PageScope _scope = PageScope.all;
  Set<int> _somePages = const {};

  /// Without the page that has it already.
  Set<int> get _pages =>
      (_scope == PageScope.some
            ? {..._somePages}
            : {for (var page = 1; page <= widget.document.pages.length; page++) page})
        ..remove(widget.page);

  @override
  Widget build(BuildContext context) {
    final pages = _pages;
    // Not an [AlertDialog], as that asks its content how wide it is, which the buttons for the pages cannot say.
    return Dialog(
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 440),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Flexible(
              child: SingleChildScrollView(
                padding: const EdgeInsets.fromLTRB(24, 24, 24, 0),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  spacing: 16,
                  children: [
                    Semantics(
                      header: true,
                      child: Text('Repeat on other pages', style: Theme.of(context).textTheme.headlineSmall),
                    ),
                    PageScopeButtons(
                      document: widget.document,
                      scope: _scope,
                      somePages: _somePages,
                      onChoose: (scope, somePages) => setState(() {
                        _scope = scope;
                        _somePages = somePages;
                      }),
                      order: const [PageScope.all, PageScope.some],
                    ),
                    const Text(
                      'It goes in the same place on each page. You can still move or delete every one of them.',
                    ),
                  ],
                ),
              ),
            ),
            Padding(
              padding: const EdgeInsets.all(24),
              child: OverflowBar(
                alignment: MainAxisAlignment.end,
                overflowAlignment: OverflowBarAlignment.end,
                spacing: 8,
                overflowSpacing: 8,
                children: [
                  TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
                  FilledButton(
                    onPressed: pages.isEmpty ? null : () => Navigator.pop(context, pages),
                    child: Text(pages.isEmpty ? 'Repeat' : 'Repeat on ${countOf(pages.length, 'page')}'),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
