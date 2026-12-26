import 'package:material_ui/material_ui.dart';

import '../core/open_document.dart';
import '../core/pdf_file.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import 'reader_view.dart';

/// Shows one PDF and offers the tools.
class ReaderPage extends StatefulWidget {
  const ReaderPage({super.key, required this.file});
  final PdfFile file;

  @override
  State<ReaderPage> createState() => _ReaderPageState();
}

class _ReaderPageState extends State<ReaderPage> {
  OpenDocument? _opened;
  PdfFacts? _facts;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) => _open());
  }

  Future<void> _open() async {
    if (!mounted) return;
    final opened = await openDocument(context, widget.file);
    final facts = opened == null ? null : await _inspect(opened.file);
    if (!mounted) {
      await opened?.document.dispose();
      return;
    }
    if (opened != null) {
      setState(() {
        _opened = opened;
        _facts = facts;
      });
    } else {
      closeScreen(context);
    }
  }

  /// What the author allows. Null when it cannot be found out, which should not
  /// stop anyone from reading the file.
  Future<PdfFacts?> _inspect(PdfFile file) async {
    try {
      return await pdfEditor.inspect(file);
    } on PdfEditException {
      return null;
    }
  }

  @override
  void dispose() {
    _opened?.document.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final opened = _opened;
    if (opened != null) return ReaderView(document: opened.document, file: opened.file, facts: _facts);
    return Scaffold(
      appBar: AppBar(title: Text(widget.file.name)),
      body: const Center(child: CircularProgressIndicator(semanticsLabel: 'Opening the file')),
    );
  }
}
