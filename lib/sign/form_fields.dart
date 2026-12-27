import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../workspace/working_file.dart';

final _known = Expando<Future<List<PdfField>>>();

/// The form fields of the open file. They are read once for every state of it, because that means going over all pages.
Future<List<PdfField>> formFieldsOf(WorkingFile file) =>
    _known[file.document] ??= pdfEditor.readFields(file.file);
