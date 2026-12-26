import 'document_arranger.dart';
import 'form_filler.dart';
import 'open_pdf.dart';
import 'pdfium_library.dart';
import 'picture_pdf.dart';

/// Runs one editor call and returns its answer.
///
/// Requests and answers hold only numbers, strings, lists, maps and bytes, so
/// they can travel to another isolate or to a web worker. An answer has either
/// `value` or, for problems the person can be told about, `error` and `fieldId`.
Map<String, Object?> runEngineRequest(PdfiumLibrary pdfium, String method, Map<Object?, Object?> request) {
  try {
    final value = switch (method) {
      'inspect' => inspect(pdfium, PdfSource.fromRequest(request['file'])),
      'arrange' => arrange(
        pdfium,
        [for (final source in request['sources']! as List) PdfSource.fromRequest(source)],
        [for (final pick in request['pages']! as List) PageChoice.fromRequest(pick)],
        keepDocument: request['keepDocument']! as bool,
      ),
      'pictureToPdf' => pictureToPdf(
        Picture.fromRequest(request['picture']),
        width: (request['width']! as num).toDouble(),
        height: (request['height']! as num).toDouble(),
      ),
      'readFields' => readFields(pdfium, PdfSource.fromRequest(request['file'])),
      'fill' => fill(
        pdfium,
        PdfSource.fromRequest(request['file']),
        [for (final value in request['values']! as List) FieldChange.fromRequest(value)],
        [for (final stamp in request['stamps']! as List) Stamp.fromRequest(stamp)],
      ),
      _ => throw ArgumentError.value(method, 'method'),
    };
    return {'value': value};
  } on EngineFailure catch (failure) {
    return {'error': failure.message, 'fieldId': failure.fieldId};
  }
}
