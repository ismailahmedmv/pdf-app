import 'package:material_ui/material_ui.dart';

import 'scanner.dart';

/// Says why paper cannot be scanned, and offers photos instead. Pops with true when the person wants to add some.
class NoScannerPage extends StatelessWidget {
  const NoScannerPage({super.key, required this.error});
  final ScanException error;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Scaffold(
      appBar: AppBar(title: const Text('Scan paper')),
      body: SafeArea(
        child: Center(
          child: SingleChildScrollView(
            padding: const EdgeInsets.all(28),
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 480),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                spacing: 12,
                children: [
                  Icon(Icons.document_scanner_outlined, size: 44, color: theme.colorScheme.primary),
                  Semantics(
                    header: true,
                    child: Text(
                      error.hasScanner ? 'The scanner did not work' : 'This device has no scanner we can use',
                      style: theme.textTheme.headlineSmall,
                    ),
                  ),
                  Text(error.message, style: theme.textTheme.bodyLarge),
                  Text(
                    'You can also take photos with your camera app, then add them here. '
                    'They become pages of a PDF.',
                    style: theme.textTheme.bodyLarge,
                  ),
                  const SizedBox(height: 4),
                  FilledButton.icon(
                    onPressed: () => Navigator.pop(context, true),
                    icon: const Icon(Icons.add_photo_alternate_outlined),
                    label: const Text('Add pictures'),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}
