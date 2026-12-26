import 'package:material_ui/material_ui.dart';

import '../core/open_document.dart';
import '../core/pdf_file.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../files/reading_memory.dart';
import 'dark_pages.dart';
import 'reader_view.dart';
import 'reading_session.dart';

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
  late final ReadingSession _session;

  /// A phone may stop an app that is not in sight.
  AppLifecycleListener? _lifecycle;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) => _open());
  }

  Future<void> _open() async {
    if (!mounted) return;
    final opened = await openDocument(context, widget.file);
    if (opened == null) {
      if (mounted) closeScreen(context);
      return;
    }
    final (facts, session) = await (
      _inspect(opened.file),
      ReadingSession.start(readingMemory, opened.file),
    ).wait;
    if (!mounted) {
      session.dispose();
      await opened.document.dispose();
      return;
    }
    setState(() {
      _opened = opened;
      _facts = facts;
      _session = session;
      _lifecycle = AppLifecycleListener(onHide: session.savePage);
    });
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
    if (_opened case final opened?) {
      _lifecycle?.dispose();
      _session.dispose();
      opened.document.dispose();
    }
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final opened = _opened;
    if (opened != null) {
      return ListenableBuilder(
        listenable: _session,
        builder: (context, _) {
          // The bars too, because bright ones beside dark pages would light up the room.
          final theme = _session.darkPages ? darkReaderTheme() : Theme.of(context);
          return Theme(
            // Desktop systems shrink buttons by default, but many of their screens are touch screens.
            data: theme.copyWith(
              visualDensity: VisualDensity.standard,
              materialTapTargetSize: MaterialTapTargetSize.padded,
            ),
            child: ReaderView(document: opened.document, file: opened.file, facts: _facts, session: _session),
          );
        },
      );
    }
    return Scaffold(
      appBar: AppBar(title: Text(widget.file.name)),
      body: const Center(child: CircularProgressIndicator(semanticsLabel: 'Opening the file')),
    );
  }
}
