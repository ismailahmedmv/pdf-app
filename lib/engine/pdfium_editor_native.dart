import 'package:pdfium_dart/pdfium_dart.dart' show getPdfium;
import 'package:pdfrx/pdfrx.dart';

import 'pdf_editor.dart';
import 'pdfium/engine_request.dart';
import 'pdfium/pdfium_library_native.dart';
import 'pdfium_editor.dart';

PdfEditor createPdfEditor() => const PdfiumEditor(_run);

/// PDFium must never be used from two places at once, so the work is done on
/// pdfrx's own PDFium isolate, in turn with drawing pages.
Future<Map<Object?, Object?>> _run(String method, Map<String, Object?> request) async {
  final pdfrx = PdfrxEntryFunctions.instance;
  await pdfrx.init();
  return pdfrx.compute(_runOnWorker, (method, request, Pdfrx.pdfiumModulePath));
}

NativePdfiumLibrary? _library;

Map<Object?, Object?> _runOnWorker((String, Map<String, Object?>, String?) message) {
  final (method, request, modulePath) = message;
  final library = _library ??= NativePdfiumLibrary(getPdfium(modulePath: modulePath));
  return runEngineRequest(library, method, request);
}
