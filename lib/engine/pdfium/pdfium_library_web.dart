import 'dart:js_interop';
import 'dart:js_interop_unsafe';
import 'dart:typed_data';

import 'open_pdf.dart' show EngineFailure, PdfEditReason;
import 'pdfium_library.dart';

/// The `Pdfium` object of pdfrx's worker script, once it has started.
extension type PdfiumModule(JSObject _) implements JSObject {
  external JSObject get wasmExports;
  external JSObject get memory;
  external int addFunction(JSFunction function, String signature);
  external void removeFunction(int index);
}

class WebPdfiumLibrary extends PdfiumLibrary {
  WebPdfiumLibrary(this._module);

  final PdfiumModule _module;

  /// Each form needs its settings to stay in memory until it is closed.
  final _formSettings = <int, int>{};

  T _call<T extends num?>(String name, List<num> arguments) {
    final result = _module.wasmExports.callMethodVarArgs<JSNumber?>(name.toJS, [
      for (final argument in arguments) argument.toJS,
    ]);
    return result?.toDartInt as T;
  }

  @override
  int allocate(int size) {
    final address = _call<int>('calloc', [size == 0 ? 1 : size, 1]);
    if (address == 0) throw const EngineFailure(PdfEditReason.noMemory);
    return address;
  }

  @override
  void free(int address) => _call<num?>('free', [address]);

  @override
  Uint8List view(int address, int size) =>
      _module.memory.getProperty<JSArrayBuffer>('buffer'.toJS).toDart.asUint8List(address, size);

  @override
  int openForm(int document) {
    // Large enough for every callback in the structure. All are left out.
    final settings = allocate(512);
    view(settings, 4)[0] = 2;
    final form = _call<int>('FPDFDOC_InitFormFillEnvironment', [document, settings]);
    if (form == 0) {
      free(settings);
    } else {
      _formSettings[form] = settings;
    }
    return form;
  }

  @override
  void closeForm(int form) {
    _call<num?>('FPDFDOC_ExitFormFillEnvironment', [form]);
    final settings = _formSettings.remove(form);
    if (settings != null) free(settings);
  }

  @override
  Uint8List? save(int document, {bool withoutSecurity = false}) {
    final output = BytesBuilder(copy: false);
    int write(int _, int data, int size) {
      output.add(Uint8List.fromList(view(data, size)));
      return 1;
    }

    final callback = _module.addFunction(write.toJS, 'iiii');
    try {
      final flags = withoutSecurity ? 4 : 0; // FPDF_REMOVE_SECURITY
      return withInts([1, callback], (writer) => _call<int>('FPDF_SaveAsCopy', [document, writer, flags])) !=
              0
          ? output.takeBytes()
          : null;
    } finally {
      _module.removeFunction(callback);
    }
  }

  @override
  int lastError() => _call('FPDF_GetLastError', []);

  @override
  int loadDocument(int data, int size, int password) =>
      _call('FPDF_LoadMemDocument64', [data, size, password]);

  @override
  int createDocument() => _call('FPDF_CreateNewDocument', []);

  @override
  void closeDocument(int document) => _call<num?>('FPDF_CloseDocument', [document]);

  @override
  int pageCount(int document) => _call('FPDF_GetPageCount', [document]);

  @override
  int securityRevision(int document) => _call('FPDF_GetSecurityHandlerRevision', [document]);

  @override
  int permissions(int document) => _call('FPDF_GetDocPermissions', [document]);

  @override
  int userPermissions(int document) => _call('FPDF_GetDocUserPermissions', [document]);

  @override
  int signatureCount(int document) => _call('FPDF_GetSignatureCount', [document]);

  @override
  int formType(int document) => _call('FPDF_GetFormType', [document]);

  @override
  int importPages(int target, int source, int indices, int count, int at) =>
      _call('FPDF_ImportPagesByIndex', [target, source, indices, count, at]);

  @override
  int movePages(int document, int indices, int count, int to) =>
      _call('FPDF_MovePages', [document, indices, count, to]);

  @override
  void deletePage(int document, int index) => _call<num?>('FPDFPage_Delete', [document, index]);

  @override
  int pageSize(int document, int index, int size) =>
      _call('FPDF_GetPageSizeByIndexF', [document, index, size]);

  @override
  int loadPage(int document, int index) => _call('FPDF_LoadPage', [document, index]);

  @override
  void closePage(int page) => _call<num?>('FPDF_ClosePage', [page]);

  @override
  int pageBounds(int page, int rect) => _call('FPDF_GetPageBoundingBox', [page, rect]);

  @override
  int mediaBox(int page, int left, int bottom, int right, int top) =>
      _call('FPDFPage_GetMediaBox', [page, left, bottom, right, top]);

  @override
  int cropBox(int page, int left, int bottom, int right, int top) =>
      _call('FPDFPage_GetCropBox', [page, left, bottom, right, top]);

  @override
  void setMediaBox(int page, double left, double bottom, double right, double top) =>
      _call<num?>('FPDFPage_SetMediaBox', [page, left, bottom, right, top]);

  @override
  void setCropBox(int page, double left, double bottom, double right, double top) =>
      _call<num?>('FPDFPage_SetCropBox', [page, left, bottom, right, top]);

  @override
  int rotation(int page) => _call('FPDFPage_GetRotation', [page]);

  @override
  void setRotation(int page, int quarterTurns) => _call<num?>('FPDFPage_SetRotation', [page, quarterTurns]);

  @override
  int flattenPage(int page, int usage) => _call('FPDFPage_Flatten', [page, usage]);

  @override
  int generateContent(int page) => _call('FPDFPage_GenerateContent', [page]);

  @override
  int objectCount(int page) => _call('FPDFPage_CountObjects', [page]);

  @override
  int objectAt(int page, int index) => _call('FPDFPage_GetObject', [page, index]);

  @override
  void insertObject(int page, int object) => _call<num?>('FPDFPage_InsertObject', [page, object]);

  @override
  int removeObject(int page, int object) => _call('FPDFPage_RemoveObject', [page, object]);

  @override
  void destroyObject(int object) => _call<num?>('FPDFPageObj_Destroy', [object]);

  @override
  int setObjectMatrix(int object, int matrix) => _call('FPDFPageObj_SetMatrix', [object, matrix]);

  @override
  int newRectObject(double x, double y, double width, double height) =>
      _call('FPDFPageObj_CreateNewRect', [x, y, width, height]);

  @override
  int newImageObject(int document) => _call('FPDFPageObj_NewImageObj', [document]);

  @override
  int setImageBitmap(int pages, int count, int image, int bitmap) =>
      _call('FPDFImageObj_SetBitmap', [pages, count, image, bitmap]);

  @override
  int newXObject(int target, int source, int index) =>
      _call('FPDF_NewXObjectFromPage', [target, source, index]);

  @override
  int newFormObject(int xObject) => _call('FPDF_NewFormObjectFromXObject', [xObject]);

  @override
  void closeXObject(int xObject) => _call<num?>('FPDF_CloseXObject', [xObject]);

  @override
  int newBitmap(int width, int height, int format, int pixels, int stride) =>
      _call('FPDFBitmap_CreateEx', [width, height, format, pixels, stride]);

  @override
  void destroyBitmap(int bitmap) => _call<num?>('FPDFBitmap_Destroy', [bitmap]);

  @override
  void renderPage(int bitmap, int page, int x, int y, int width, int height, int rotate, int flags) =>
      _call<num?>('FPDF_RenderPageBitmap', [bitmap, page, x, y, width, height, rotate, flags]);

  @override
  void formPageLoaded(int page, int form) => _call<num?>('FORM_OnAfterLoadPage', [page, form]);

  @override
  void formPageClosing(int page, int form) => _call<num?>('FORM_OnBeforeClosePage', [page, form]);

  @override
  void drawForm(int form, int bitmap, int page, int x, int y, int width, int height, int rotate, int flags) =>
      _call<num?>('FPDF_FFLDraw', [form, bitmap, page, x, y, width, height, rotate, flags]);

  @override
  int focusAnnotation(int form, int annotation) => _call('FORM_SetFocusedAnnot', [form, annotation]);

  @override
  int killFocus(int form) => _call('FORM_ForceToKillFocus', [form]);

  @override
  int typeCharacter(int form, int page, int character, int modifiers) =>
      _call('FORM_OnChar', [form, page, character, modifiers]);

  @override
  int selectAllText(int form, int page) => _call('FORM_SelectAllText', [form, page]);

  @override
  void replaceSelection(int form, int page, int text) =>
      _call<num?>('FORM_ReplaceSelection', [form, page, text]);

  @override
  int focusedText(int form, int page, int buffer, int size) =>
      _call('FORM_GetFocusedText', [form, page, buffer, size]);

  @override
  int selectOption(int form, int page, int index, int selected) =>
      _call('FORM_SetIndexSelected', [form, page, index, selected]);

  @override
  int annotationCount(int page) => _call('FPDFPage_GetAnnotCount', [page]);

  @override
  int annotationAt(int page, int index) => _call('FPDFPage_GetAnnot', [page, index]);

  @override
  int newAnnotation(int page, int subtype) => _call('FPDFPage_CreateAnnot', [page, subtype]);

  @override
  void closeAnnotation(int annotation) => _call<num?>('FPDFPage_CloseAnnot', [annotation]);

  @override
  int removeAnnotation(int page, int index) => _call('FPDFPage_RemoveAnnot', [page, index]);

  @override
  int annotationSubtype(int annotation) => _call('FPDFAnnot_GetSubtype', [annotation]);

  @override
  int annotationFlags(int annotation) => _call('FPDFAnnot_GetFlags', [annotation]);

  @override
  int setAnnotationRect(int annotation, int rect) => _call('FPDFAnnot_SetRect', [annotation, rect]);

  @override
  int setAnnotationFlags(int annotation, int flags) => _call('FPDFAnnot_SetFlags', [annotation, flags]);

  @override
  int appendToAnnotation(int annotation, int object) => _call('FPDFAnnot_AppendObject', [annotation, object]);

  @override
  int annotationRect(int annotation, int rect) => _call('FPDFAnnot_GetRect', [annotation, rect]);

  @override
  int annotationHasKey(int annotation, int key) => _call('FPDFAnnot_HasKey', [annotation, key]);

  @override
  int annotationNumber(int annotation, int key, int value) =>
      _call('FPDFAnnot_GetNumberValue', [annotation, key, value]);

  @override
  int fieldType(int form, int annotation) => _call('FPDFAnnot_GetFormFieldType', [form, annotation]);

  @override
  int fieldFlags(int form, int annotation) => _call('FPDFAnnot_GetFormFieldFlags', [form, annotation]);

  @override
  int fieldTickValue(int form, int annotation, int buffer, int size) =>
      _call('FPDFAnnot_GetFormFieldExportValue', [form, annotation, buffer, size]);

  @override
  int fieldName(int form, int annotation, int buffer, int size) =>
      _call('FPDFAnnot_GetFormFieldName', [form, annotation, buffer, size]);

  @override
  int fieldValue(int form, int annotation, int buffer, int size) =>
      _call('FPDFAnnot_GetFormFieldValue', [form, annotation, buffer, size]);

  @override
  int fieldIsChecked(int form, int annotation) => _call('FPDFAnnot_IsChecked', [form, annotation]);

  @override
  int optionCount(int form, int annotation) => _call('FPDFAnnot_GetOptionCount', [form, annotation]);

  @override
  int optionLabel(int form, int annotation, int index, int buffer, int size) =>
      _call('FPDFAnnot_GetOptionLabel', [form, annotation, index, buffer, size]);

  @override
  int optionIsSelected(int form, int annotation, int index) =>
      _call('FPDFAnnot_IsOptionSelected', [form, annotation, index]);

  @override
  int newPage(int document, int index, double width, double height) =>
      _call('FPDFPage_New', [document, index, width, height]);

  @override
  int objectType(int object) => _call('FPDFPageObj_GetType', [object]);

  @override
  int objectMatrix(int object, int matrix) => _call('FPDFPageObj_GetMatrix', [object, matrix]);

  @override
  int formObjectCount(int form) => _call('FPDFFormObj_CountObjects', [form]);

  @override
  int formObjectAt(int form, int index) => _call('FPDFFormObj_GetObject', [form, index]);

  @override
  int imageSize(int image, int width, int height) =>
      _call('FPDFImageObj_GetImagePixelSize', [image, width, height]);

  @override
  int loadJpeg(int image, int data, int size) {
    int read(int _, int position, int buffer, int count) {
      view(buffer, count).setAll(0, view(data + position, count));
      return 1;
    }

    final callback = _module.addFunction(read.toJS, 'iiiii');
    try {
      return withInts([
        size,
        callback,
        0,
      ], (file) => _call('FPDFImageObj_LoadJpegFileInline', [0, 0, image, file]));
    } finally {
      _module.removeFunction(callback);
    }
  }

  @override
  int annotationIndex(int page, int annotation) => _call('FPDFPage_GetAnnotIndex', [page, annotation]);

  @override
  int linkedAnnotation(int annotation, int key) => _call('FPDFAnnot_GetLinkedAnnot', [annotation, key]);

  @override
  int annotationText(int annotation, int key, int buffer, int size) =>
      _call('FPDFAnnot_GetStringValue', [annotation, key, buffer, size]);

  @override
  int setAnnotationText(int annotation, int key, int text) =>
      _call('FPDFAnnot_SetStringValue', [annotation, key, text]);

  @override
  int annotationLook(int annotation, int buffer, int size) =>
      _call('FPDFAnnot_GetAP', [annotation, 0, buffer, size]);

  @override
  int setAnnotationLook(int annotation, int text) => _call('FPDFAnnot_SetAP', [annotation, 0, text]);

  @override
  int annotationColor(int annotation, int red, int green, int blue, int alpha) =>
      _call('FPDFAnnot_GetColor', [annotation, 0, red, green, blue, alpha]);

  @override
  int setAnnotationColor(int annotation, int red, int green, int blue, int alpha) =>
      _call('FPDFAnnot_SetColor', [annotation, 0, red, green, blue, alpha]);

  @override
  int annotationBorder(int annotation, int across, int up, int width) =>
      _call('FPDFAnnot_GetBorder', [annotation, across, up, width]);

  @override
  int setAnnotationBorder(int annotation, double across, double up, double width) =>
      _call('FPDFAnnot_SetBorder', [annotation, across, up, width]);

  @override
  int quadCount(int annotation) => _call('FPDFAnnot_CountAttachmentPoints', [annotation]);

  @override
  int quadAt(int annotation, int index, int quad) =>
      _call('FPDFAnnot_GetAttachmentPoints', [annotation, index, quad]);

  @override
  int addQuad(int annotation, int quad) => _call('FPDFAnnot_AppendAttachmentPoints', [annotation, quad]);

  @override
  int strokeCount(int annotation) => _call('FPDFAnnot_GetInkListCount', [annotation]);

  @override
  int strokeAt(int annotation, int index, int points, int count) =>
      _call('FPDFAnnot_GetInkListPath', [annotation, index, points, count]);

  @override
  int addStroke(int annotation, int points, int count) =>
      _call('FPDFAnnot_AddInkStroke', [annotation, points, count]);

  @override
  int fieldFontSize(int form, int annotation, int value) =>
      _call('FPDFAnnot_GetFontSize', [form, annotation, value]);

  @override
  int textPage(int page) => _call('FPDFText_LoadPage', [page]);

  @override
  void closeTextPage(int textPage) => _call<num?>('FPDFText_ClosePage', [textPage]);

  @override
  int letterCount(int textPage) => _call('FPDFText_CountChars', [textPage]);

  @override
  int letterAt(int textPage, int index) => _call('FPDFText_GetUnicode', [textPage, index]);

  @override
  int letterIsUnknown(int textPage, int index) => _call('FPDFText_HasUnicodeMapError', [textPage, index]);

  @override
  int letterIsMade(int textPage, int index) => _call('FPDFText_IsGenerated', [textPage, index]);

  @override
  int letterObject(int textPage, int index) => _call('FPDFText_GetTextObject', [textPage, index]);

  @override
  int letterBox(int textPage, int index, int left, int right, int bottom, int top) =>
      _call('FPDFText_GetCharBox', [textPage, index, left, right, bottom, top]);

  @override
  int letterOrigin(int textPage, int index, int x, int y) =>
      _call('FPDFText_GetCharOrigin', [textPage, index, x, y]);

  @override
  int objectBounds(int object, int left, int bottom, int right, int top) =>
      _call('FPDFPageObj_GetBounds', [object, left, bottom, right, top]);

  @override
  int objectColor(int object, int red, int green, int blue, int alpha) =>
      _call('FPDFPageObj_GetFillColor', [object, red, green, blue, alpha]);

  @override
  int textMode(int text) => _call('FPDFTextObj_GetTextRenderMode', [text]);

  @override
  int textSize(int text, int size) => _call('FPDFTextObj_GetFontSize', [text, size]);

  @override
  int textFont(int text) => _call('FPDFTextObj_GetFont', [text]);

  @override
  int fontName(int font, int buffer, int size) => _call('FPDFFont_GetBaseFontName', [font, buffer, size]);

  @override
  int fontFlags(int font) => _call('FPDFFont_GetFlags', [font]);

  @override
  int pathDrawMode(int path, int fill, int stroke) => _call('FPDFPath_GetDrawMode', [path, fill, stroke]);

  @override
  int segmentCount(int path) => _call('FPDFPath_CountSegments', [path]);

  @override
  int segmentAt(int path, int index) => _call('FPDFPath_GetPathSegment', [path, index]);

  @override
  int segmentType(int segment) => _call('FPDFPathSegment_GetType', [segment]);

  @override
  int segmentPoint(int segment, int x, int y) => _call('FPDFPathSegment_GetPoint', [segment, x, y]);
}
