import 'comments.dart';
import 'document_arranger.dart';
import 'form_filler.dart';
import 'form_locker.dart';
import 'kept_file.dart';
import 'open_pdf.dart';
import 'page_cropper.dart';
import 'page_editor.dart';
import 'password_writer.dart';
import 'pdfium_library.dart';
import 'picture_pdf.dart';
import 'picture_shrinker.dart';

/// Runs one editor call and returns its answer.
///
/// Requests and answers hold only numbers, strings, lists, maps and bytes, so
/// they can travel to another isolate or to a web worker. An answer has either
/// `value` or, for problems the person can be told about, `error`, `reason` and `fieldIds`. When the bytes of a file have
/// to be sent again, it only has `isFileGone`.
Map<String, Object?> runEngineRequest(PdfiumLibrary pdfium, String method, Map<Object?, Object?> request) {
  // The other tools need the memory for their own work.
  if (!const {'readPageItems', 'drawWithout', 'editPages'}.contains(method)) forgetFile();
  try {
    final value = switch (method) {
      'inspect' => inspect(pdfium, PdfSource.fromRequest(request['file'])),
      'arrange' => arrange(
        pdfium,
        [for (final source in request['sources']! as List) PdfSource.fromRequest(source)],
        [for (final pick in request['pages']! as List) PageChoice.fromRequest(pick)],
        keepDocument: request['keepDocument']! as bool,
      ),
      'copyForPrinter' => copyForPrinter(pdfium, PdfSource.fromRequest(request['file'])),
      'pictureToPdf' => pictureToPdf(
        Picture.fromRequest(request['picture']),
        width: (request['width']! as num).toDouble(),
        height: (request['height']! as num).toDouble(),
        pageWidth: (request['pageWidth'] as num?)?.toDouble(),
        pageHeight: (request['pageHeight'] as num?)?.toDouble(),
      ),
      'readFields' => readFields(pdfium, PdfSource.fromRequest(request['file'])),
      'fill' => fill(pdfium, PdfSource.fromRequest(request['file']), [
        for (final value in request['values']! as List) FieldChange.fromRequest(value),
      ], Stamp.fromRequests(request['stamps']! as List, request['pictures']! as List)),
      'lockAnswers' => lockAnswers(pdfium, PdfSource.fromRequest(request['file'])),
      'readComments' => readComments(pdfium, PdfSource.fromRequest(request['file'])),
      'changeComments' => changeComments(
        pdfium,
        PdfSource.fromRequest(request['file']),
        added: [for (final comment in request['added']! as List) comment! as Map],
        texts: (request['texts']! as Map).cast(),
        removed: {...(request['removed']! as List).cast()},
      ),
      'shrink' => shrink(pdfium, PdfSource.fromRequest(request['file']), request['quality']! as String),
      'crop' => crop(pdfium, PdfSource.fromRequest(request['file']), {
        for (final area in request['areas']! as List)
          ((area! as List)[0]! as num).toInt(): [
            for (final value in area[1]! as List) (value! as num).toDouble(),
          ],
      }),
      'readPageItems' => readEditableItems(
        pdfium,
        keptSource(request['file']),
        (request['page']! as num).toInt(),
      ),
      'editPages' => editPages(pdfium, keptSource(request['file']), [
        for (final change in request['changes']! as List) PageChange.fromRequest(change),
      ]),
      'drawWithout' => drawWithout(
        pdfium,
        keptSource(request['file']),
        (request['page']! as num).toInt(),
        {for (final id in request['ids']! as List) (id! as num).toInt()},
        area: [for (final value in request['area']! as List) (value! as num).toDouble()],
        scale: (request['scale']! as num).toDouble(),
      ).toAnswer(),
      'setPassword' => setPassword(
        pdfium,
        PdfSource.fromRequest(request['file']),
        request['password'] as String?,
        onlyForThisApp: request['onlyForThisApp']! as bool,
      ),
      _ => throw ArgumentError.value(method, 'method'),
    };
    return {'value': value};
  } on EngineFailure catch (failure) {
    return failure.toAnswer();
  } on FileIsGone {
    return {'isFileGone': true};
  }
}
