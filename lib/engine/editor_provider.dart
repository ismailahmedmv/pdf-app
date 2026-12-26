import 'pdf_editor.dart';
import 'pdfium_editor_stub.dart'
    if (dart.library.io) 'pdfium_editor_native.dart'
    if (dart.library.js_interop) 'pdfium_editor_web.dart'
    as platform;

/// The editor used by the whole app. Tests may replace it.
PdfEditor pdfEditor = platform.createPdfEditor();
