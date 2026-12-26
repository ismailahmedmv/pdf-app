import 'dart:typed_data';

import 'open_pdf.dart';
import 'pdfium_library.dart';

List<Map<String, Object?>> readComments(PdfiumLibrary pdfium, PdfSource source) => throw UnimplementedError();

Uint8List changeComments(
  PdfiumLibrary pdfium,
  PdfSource source, {
  required List<Map<Object?, Object?>> added,
  required Map<String, String> texts,
  required Set<String> removed,
}) => throw UnimplementedError();
