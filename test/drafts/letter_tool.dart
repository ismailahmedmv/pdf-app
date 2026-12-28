import 'dart:async';

import 'package:material_ui/material_ui.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/tools/document_tools.dart';
import 'package:pdf_app/workspace/tool_frame.dart';
import 'package:pdf_app/workspace/tool_work.dart';
import 'package:pdf_app/workspace/working_file.dart';

/// Has one long text, and says nothing about most of its letters, as a tool may do.
class Letter extends ChangeNotifier implements ToolWork {
  Letter(this.file);
  final PdfFile file;
  final text = TextEditingController();

  /// Files that it needs besides the open one.
  List<PdfFile> others = const [];

  /// [finish] waits for this.
  Completer<void>? isSlow;

  /// Called when [finish] starts.
  void Function()? onFinish;

  /// The work of a draft that it cannot read.
  static const unreadable = 'unreadable';

  void write(String text) {
    if (text.length < 2) notifyListeners();
  }

  @override
  bool get canUndo => false;
  @override
  bool get canRedo => false;
  @override
  void undo() {}
  @override
  void redo() {}
  @override
  bool get hasChanges => text.text.isNotEmpty;
  @override
  String get change => 'written';

  @override
  ToolDraft? get draft => (content: {'text': text.text}, files: others);

  @override
  Future<void> goOnWith(ToolDraft draft) async {
    final written = draft.content['text']! as String;
    if (written == unreadable) throw const FormatException();
    others = draft.files;
    text.text = written;
    notifyListeners();
  }

  /// Turns the first page.
  @override
  Future<PdfFile?> finish() async {
    onFinish?.call();
    await isSlow?.future;
    final bytes = await pdfEditor.arrange(
      sources: [file],
      pages: const [PagePick(source: 0, page: 0, quarterTurns: 1)],
    );
    return file.copyWith(bytes: bytes);
  }
}

class _LetterPage extends StatefulWidget {
  const _LetterPage(this.file);
  final WorkingFile file;

  @override
  State<_LetterPage> createState() => _LetterPageState();
}

class _LetterPageState extends State<_LetterPage> {
  late final _work = Letter(widget.file.file);

  @override
  Widget build(BuildContext context) => ToolFrame(
    title: 'Letter',
    work: _work,
    bar: const SizedBox.shrink(),
    panel: const SizedBox.shrink(),
    child: TextField(controller: _work.text, onChanged: _work.write),
  );
}

final letterTool = DocumentTool(
  ToolGroup.write,
  Icons.abc,
  (_) => 'Letter',
  (_) => '',
  (file, _) => _LetterPage(file),
);
