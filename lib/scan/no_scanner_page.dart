import 'package:material_ui/material_ui.dart';

import '../words/words.dart';
import 'scanner.dart';

/// Says why paper cannot be scanned, and offers photos instead. Pops with true when the person wants to add some.
class NoScannerPage extends StatelessWidget {
  const NoScannerPage({super.key, required this.error});
  final ScanException error;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Scaffold(
      appBar: AppBar(title: Text(context.words.toolScan)),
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
                      error.hasScanner ? context.words.scannerFailed : context.words.noScanner,
                      style: theme.textTheme.headlineSmall,
                    ),
                  ),
                  Text(error.message(context.words), style: theme.textTheme.bodyLarge),
                  Text(context.words.photosInstead, style: theme.textTheme.bodyLarge),
                  const SizedBox(height: 4),
                  FilledButton.icon(
                    onPressed: () => Navigator.pop(context, true),
                    icon: const Icon(Icons.add_photo_alternate_outlined),
                    label: Text(context.words.addPictures),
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
