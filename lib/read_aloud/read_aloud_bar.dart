import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

/// Whether this system has a voice that the app can use.
bool get canReadAloud => false;

/// Reads the document aloud, with its controls. Shown under the pages.
class ReadAloudBar extends StatefulWidget {
  const ReadAloudBar({super.key, required this.document, required this.controller, required this.onClose});
  final PdfDocument document;
  final PdfViewerController controller;
  final VoidCallback onClose;

  @override
  State<ReadAloudBar> createState() => _ReadAloudBarState();
}

class _ReadAloudBarState extends State<ReadAloudBar> {
  @override
  Widget build(BuildContext context) => const SizedBox.shrink();
}
