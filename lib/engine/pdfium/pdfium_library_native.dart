import 'dart:ffi';
import 'dart:typed_data';

import 'package:ffi/ffi.dart';
import 'package:pdfium_dart/pdfium_dart.dart' as bindings;

import 'open_pdf.dart' show EngineFailure, PdfEditReason;
import 'pdfium_library.dart';

class NativePdfiumLibrary extends PdfiumLibrary {
  NativePdfiumLibrary(this._pdfium);

  final bindings.PDFium _pdfium;

  /// Each form needs its settings to stay in memory until it is closed.
  final _formSettings = <int, Pointer<bindings.FPDF_FORMFILLINFO>>{};

  static Pointer<T> _p<T extends NativeType>(int address) => Pointer.fromAddress(address);

  @override
  int allocate(int size) {
    try {
      return calloc<Uint8>(size == 0 ? 1 : size).address;
    } on ArgumentError {
      throw const EngineFailure(PdfEditReason.noMemory);
    }
  }

  @override
  void free(int address) => calloc.free(_p<Uint8>(address));

  @override
  Uint8List view(int address, int size) => _p<Uint8>(address).asTypedList(size);

  @override
  int openForm(int document) {
    final settings = calloc<bindings.FPDF_FORMFILLINFO>();
    settings.ref.version = 2;
    final form = _pdfium.FPDFDOC_InitFormFillEnvironment(_p(document), settings).address;
    if (form == 0) {
      calloc.free(settings);
    } else {
      _formSettings[form] = settings;
    }
    return form;
  }

  @override
  void closeForm(int form) {
    _pdfium.FPDFDOC_ExitFormFillEnvironment(_p(form));
    final settings = _formSettings.remove(form);
    if (settings != null) calloc.free(settings);
  }

  @override
  Uint8List? save(int document, {bool withoutSecurity = false}) {
    // Its own way of growing would leave a buffer of up to four times the size.
    final output = BytesBuilder(copy: false);
    final write =
        NativeCallable<
          Int Function(Pointer<bindings.FPDF_FILEWRITE>, Pointer<Void>, UnsignedLong)
        >.isolateLocal((Pointer<bindings.FPDF_FILEWRITE> _, Pointer<Void> data, int size) {
          output.add(Uint8List.fromList(data.cast<Uint8>().asTypedList(size)));
          return 1;
        }, exceptionalReturn: 0);
    final writer = calloc<bindings.FPDF_FILEWRITE>();
    try {
      writer.ref.version = 1;
      writer.ref.WriteBlock = write.nativeFunction;
      final flags = withoutSecurity ? bindings.FPDF_REMOVE_SECURITY : 0;
      return _pdfium.FPDF_SaveAsCopy(_p(document), writer, flags) != 0 ? output.takeBytes() : null;
    } finally {
      calloc.free(writer);
      write.close();
    }
  }

  @override
  int lastError() => _pdfium.FPDF_GetLastError();

  @override
  int loadDocument(int data, int size, int password) =>
      _pdfium.FPDF_LoadMemDocument64(_p(data), size, _p(password)).address;

  @override
  int createDocument() => _pdfium.FPDF_CreateNewDocument().address;

  @override
  void closeDocument(int document) => _pdfium.FPDF_CloseDocument(_p(document));

  @override
  int pageCount(int document) => _pdfium.FPDF_GetPageCount(_p(document));

  @override
  int securityRevision(int document) => _pdfium.FPDF_GetSecurityHandlerRevision(_p(document));

  @override
  int permissions(int document) => _pdfium.FPDF_GetDocPermissions(_p(document));

  @override
  int userPermissions(int document) => _pdfium.FPDF_GetDocUserPermissions(_p(document));

  @override
  int signatureCount(int document) => _pdfium.FPDF_GetSignatureCount(_p(document));

  @override
  int formType(int document) => _pdfium.FPDF_GetFormType(_p(document));

  @override
  int importPages(int target, int source, int indices, int count, int at) =>
      _pdfium.FPDF_ImportPagesByIndex(_p(target), _p(source), _p(indices), count, at);

  @override
  int movePages(int document, int indices, int count, int to) =>
      _pdfium.FPDF_MovePages(_p(document), _p(indices), count, to);

  @override
  void deletePage(int document, int index) => _pdfium.FPDFPage_Delete(_p(document), index);

  @override
  int pageSize(int document, int index, int size) =>
      _pdfium.FPDF_GetPageSizeByIndexF(_p(document), index, _p(size));

  @override
  int loadPage(int document, int index) => _pdfium.FPDF_LoadPage(_p(document), index).address;

  @override
  void closePage(int page) => _pdfium.FPDF_ClosePage(_p(page));

  @override
  int pageBounds(int page, int rect) => _pdfium.FPDF_GetPageBoundingBox(_p(page), _p(rect));

  @override
  int mediaBox(int page, int left, int bottom, int right, int top) =>
      _pdfium.FPDFPage_GetMediaBox(_p(page), _p(left), _p(bottom), _p(right), _p(top));

  @override
  int cropBox(int page, int left, int bottom, int right, int top) =>
      _pdfium.FPDFPage_GetCropBox(_p(page), _p(left), _p(bottom), _p(right), _p(top));

  @override
  void setMediaBox(int page, double left, double bottom, double right, double top) =>
      _pdfium.FPDFPage_SetMediaBox(_p(page), left, bottom, right, top);

  @override
  void setCropBox(int page, double left, double bottom, double right, double top) =>
      _pdfium.FPDFPage_SetCropBox(_p(page), left, bottom, right, top);

  @override
  int rotation(int page) => _pdfium.FPDFPage_GetRotation(_p(page));

  @override
  void setRotation(int page, int quarterTurns) => _pdfium.FPDFPage_SetRotation(_p(page), quarterTurns);

  @override
  int flattenPage(int page, int usage) => _pdfium.FPDFPage_Flatten(_p(page), usage);

  @override
  int generateContent(int page) => _pdfium.FPDFPage_GenerateContent(_p(page));

  @override
  int objectCount(int page) => _pdfium.FPDFPage_CountObjects(_p(page));

  @override
  int objectAt(int page, int index) => _pdfium.FPDFPage_GetObject(_p(page), index).address;

  @override
  void insertObject(int page, int object) => _pdfium.FPDFPage_InsertObject(_p(page), _p(object));

  @override
  int removeObject(int page, int object) => _pdfium.FPDFPage_RemoveObject(_p(page), _p(object));

  @override
  void destroyObject(int object) => _pdfium.FPDFPageObj_Destroy(_p(object));

  @override
  int setObjectMatrix(int object, int matrix) => _pdfium.FPDFPageObj_SetMatrix(_p(object), _p(matrix));

  @override
  int newRectObject(double x, double y, double width, double height) =>
      _pdfium.FPDFPageObj_CreateNewRect(x, y, width, height).address;

  @override
  int newImageObject(int document) => _pdfium.FPDFPageObj_NewImageObj(_p(document)).address;

  @override
  int setImageBitmap(int pages, int count, int image, int bitmap) =>
      _pdfium.FPDFImageObj_SetBitmap(_p(pages), count, _p(image), _p(bitmap));

  @override
  int newXObject(int target, int source, int index) =>
      _pdfium.FPDF_NewXObjectFromPage(_p(target), _p(source), index).address;

  @override
  int newFormObject(int xObject) => _pdfium.FPDF_NewFormObjectFromXObject(_p(xObject)).address;

  @override
  void closeXObject(int xObject) => _pdfium.FPDF_CloseXObject(_p(xObject));

  @override
  int newBitmap(int width, int height, int format, int pixels, int stride) =>
      _pdfium.FPDFBitmap_CreateEx(width, height, format, _p(pixels), stride).address;

  @override
  void destroyBitmap(int bitmap) => _pdfium.FPDFBitmap_Destroy(_p(bitmap));

  @override
  void renderPage(int bitmap, int page, int x, int y, int width, int height, int rotate, int flags) =>
      _pdfium.FPDF_RenderPageBitmap(_p(bitmap), _p(page), x, y, width, height, rotate, flags);

  @override
  void formPageLoaded(int page, int form) => _pdfium.FORM_OnAfterLoadPage(_p(page), _p(form));

  @override
  void formPageClosing(int page, int form) => _pdfium.FORM_OnBeforeClosePage(_p(page), _p(form));

  @override
  void drawForm(int form, int bitmap, int page, int x, int y, int width, int height, int rotate, int flags) =>
      _pdfium.FPDF_FFLDraw(_p(form), _p(bitmap), _p(page), x, y, width, height, rotate, flags);

  @override
  int focusAnnotation(int form, int annotation) => _pdfium.FORM_SetFocusedAnnot(_p(form), _p(annotation));

  @override
  int killFocus(int form) => _pdfium.FORM_ForceToKillFocus(_p(form));

  @override
  int typeCharacter(int form, int page, int character, int modifiers) =>
      _pdfium.FORM_OnChar(_p(form), _p(page), character, modifiers);

  @override
  int selectAllText(int form, int page) => _pdfium.FORM_SelectAllText(_p(form), _p(page));

  @override
  void replaceSelection(int form, int page, int text) =>
      _pdfium.FORM_ReplaceSelection(_p(form), _p(page), _p(text));

  @override
  int focusedText(int form, int page, int buffer, int size) =>
      _pdfium.FORM_GetFocusedText(_p(form), _p(page), _p(buffer), size);

  @override
  int selectOption(int form, int page, int index, int selected) =>
      _pdfium.FORM_SetIndexSelected(_p(form), _p(page), index, selected);

  @override
  int annotationCount(int page) => _pdfium.FPDFPage_GetAnnotCount(_p(page));

  @override
  int annotationAt(int page, int index) => _pdfium.FPDFPage_GetAnnot(_p(page), index).address;

  @override
  int newAnnotation(int page, int subtype) => _pdfium.FPDFPage_CreateAnnot(_p(page), subtype).address;

  @override
  void closeAnnotation(int annotation) => _pdfium.FPDFPage_CloseAnnot(_p(annotation));

  @override
  int removeAnnotation(int page, int index) => _pdfium.FPDFPage_RemoveAnnot(_p(page), index);

  @override
  int annotationSubtype(int annotation) => _pdfium.FPDFAnnot_GetSubtype(_p(annotation));

  @override
  int annotationFlags(int annotation) => _pdfium.FPDFAnnot_GetFlags(_p(annotation));

  @override
  int setAnnotationRect(int annotation, int rect) => _pdfium.FPDFAnnot_SetRect(_p(annotation), _p(rect));

  @override
  int setAnnotationFlags(int annotation, int flags) => _pdfium.FPDFAnnot_SetFlags(_p(annotation), flags);

  @override
  int appendToAnnotation(int annotation, int object) =>
      _pdfium.FPDFAnnot_AppendObject(_p(annotation), _p(object));

  @override
  int annotationRect(int annotation, int rect) => _pdfium.FPDFAnnot_GetRect(_p(annotation), _p(rect));

  @override
  int annotationHasKey(int annotation, int key) => _pdfium.FPDFAnnot_HasKey(_p(annotation), _p(key));

  @override
  int annotationNumber(int annotation, int key, int value) =>
      _pdfium.FPDFAnnot_GetNumberValue(_p(annotation), _p(key), _p(value));

  @override
  int fieldType(int form, int annotation) => _pdfium.FPDFAnnot_GetFormFieldType(_p(form), _p(annotation));

  @override
  int fieldFlags(int form, int annotation) => _pdfium.FPDFAnnot_GetFormFieldFlags(_p(form), _p(annotation));

  @override
  int fieldTickValue(int form, int annotation, int buffer, int size) =>
      _pdfium.FPDFAnnot_GetFormFieldExportValue(_p(form), _p(annotation), _p(buffer), size);

  @override
  int fieldName(int form, int annotation, int buffer, int size) =>
      _pdfium.FPDFAnnot_GetFormFieldName(_p(form), _p(annotation), _p(buffer), size);

  @override
  int fieldValue(int form, int annotation, int buffer, int size) =>
      _pdfium.FPDFAnnot_GetFormFieldValue(_p(form), _p(annotation), _p(buffer), size);

  @override
  int fieldIsChecked(int form, int annotation) => _pdfium.FPDFAnnot_IsChecked(_p(form), _p(annotation));

  @override
  int optionCount(int form, int annotation) => _pdfium.FPDFAnnot_GetOptionCount(_p(form), _p(annotation));

  @override
  int optionLabel(int form, int annotation, int index, int buffer, int size) =>
      _pdfium.FPDFAnnot_GetOptionLabel(_p(form), _p(annotation), index, _p(buffer), size);

  @override
  int optionIsSelected(int form, int annotation, int index) =>
      _pdfium.FPDFAnnot_IsOptionSelected(_p(form), _p(annotation), index);

  @override
  int newPage(int document, int index, double width, double height) =>
      _pdfium.FPDFPage_New(_p(document), index, width, height).address;

  @override
  int objectType(int object) => _pdfium.FPDFPageObj_GetType(_p(object));

  @override
  int objectMatrix(int object, int matrix) => _pdfium.FPDFPageObj_GetMatrix(_p(object), _p(matrix));

  @override
  int formObjectCount(int form) => _pdfium.FPDFFormObj_CountObjects(_p(form));

  @override
  int formObjectAt(int form, int index) => _pdfium.FPDFFormObj_GetObject(_p(form), index).address;

  @override
  int imageSize(int image, int width, int height) =>
      _pdfium.FPDFImageObj_GetImagePixelSize(_p(image), _p(width), _p(height));

  @override
  int loadJpeg(int image, int data, int size) {
    final read =
        NativeCallable<
          Int Function(Pointer<Void>, UnsignedLong, Pointer<UnsignedChar>, UnsignedLong)
        >.isolateLocal((Pointer<Void> _, int position, Pointer<UnsignedChar> buffer, int count) {
          view(buffer.address, count).setAll(0, view(data + position, count));
          return 1;
        }, exceptionalReturn: 0);
    final file = calloc<bindings.FPDF_FILEACCESS>();
    try {
      file.ref.m_FileLen = size;
      file.ref.m_GetBlock = read.nativeFunction;
      return _pdfium.FPDFImageObj_LoadJpegFileInline(nullptr, 0, _p(image), file);
    } finally {
      calloc.free(file);
      read.close();
    }
  }

  @override
  int annotationIndex(int page, int annotation) => _pdfium.FPDFPage_GetAnnotIndex(_p(page), _p(annotation));

  @override
  int linkedAnnotation(int annotation, int key) =>
      _pdfium.FPDFAnnot_GetLinkedAnnot(_p(annotation), _p(key)).address;

  @override
  int annotationText(int annotation, int key, int buffer, int size) =>
      _pdfium.FPDFAnnot_GetStringValue(_p(annotation), _p(key), _p(buffer), size);

  @override
  int setAnnotationText(int annotation, int key, int text) =>
      _pdfium.FPDFAnnot_SetStringValue(_p(annotation), _p(key), _p(text));

  @override
  int annotationLook(int annotation, int buffer, int size) =>
      _pdfium.FPDFAnnot_GetAP(_p(annotation), 0, _p(buffer), size);

  @override
  int setAnnotationLook(int annotation, int text) => _pdfium.FPDFAnnot_SetAP(_p(annotation), 0, _p(text));

  @override
  int annotationColor(int annotation, int red, int green, int blue, int alpha) => _pdfium.FPDFAnnot_GetColor(
    _p(annotation),
    bindings.FPDFANNOT_COLORTYPE.FPDFANNOT_COLORTYPE_Color,
    _p(red),
    _p(green),
    _p(blue),
    _p(alpha),
  );

  @override
  int setAnnotationColor(int annotation, int red, int green, int blue, int alpha) =>
      _pdfium.FPDFAnnot_SetColor(
        _p(annotation),
        bindings.FPDFANNOT_COLORTYPE.FPDFANNOT_COLORTYPE_Color,
        red,
        green,
        blue,
        alpha,
      );

  @override
  int annotationBorder(int annotation, int across, int up, int width) =>
      _pdfium.FPDFAnnot_GetBorder(_p(annotation), _p(across), _p(up), _p(width));

  @override
  int setAnnotationBorder(int annotation, double across, double up, double width) =>
      _pdfium.FPDFAnnot_SetBorder(_p(annotation), across, up, width);

  @override
  int quadCount(int annotation) => _pdfium.FPDFAnnot_CountAttachmentPoints(_p(annotation));

  @override
  int quadAt(int annotation, int index, int quad) =>
      _pdfium.FPDFAnnot_GetAttachmentPoints(_p(annotation), index, _p(quad));

  @override
  int addQuad(int annotation, int quad) => _pdfium.FPDFAnnot_AppendAttachmentPoints(_p(annotation), _p(quad));

  @override
  int strokeCount(int annotation) => _pdfium.FPDFAnnot_GetInkListCount(_p(annotation));

  @override
  int strokeAt(int annotation, int index, int points, int count) =>
      _pdfium.FPDFAnnot_GetInkListPath(_p(annotation), index, _p(points), count);

  @override
  int addStroke(int annotation, int points, int count) =>
      _pdfium.FPDFAnnot_AddInkStroke(_p(annotation), _p(points), count);

  @override
  int fieldFontSize(int form, int annotation, int value) =>
      _pdfium.FPDFAnnot_GetFontSize(_p(form), _p(annotation), _p(value));

  @override
  int textPage(int page) => _pdfium.FPDFText_LoadPage(_p(page)).address;

  @override
  void closeTextPage(int textPage) => _pdfium.FPDFText_ClosePage(_p(textPage));

  @override
  int letterCount(int textPage) => _pdfium.FPDFText_CountChars(_p(textPage));

  @override
  int letterAt(int textPage, int index) => _pdfium.FPDFText_GetUnicode(_p(textPage), index);

  @override
  int letterIsUnknown(int textPage, int index) => _pdfium.FPDFText_HasUnicodeMapError(_p(textPage), index);

  @override
  int letterIsMade(int textPage, int index) => _pdfium.FPDFText_IsGenerated(_p(textPage), index);

  @override
  int letterObject(int textPage, int index) => _pdfium.FPDFText_GetTextObject(_p(textPage), index).address;

  @override
  int letterBox(int textPage, int index, int left, int right, int bottom, int top) =>
      _pdfium.FPDFText_GetCharBox(_p(textPage), index, _p(left), _p(right), _p(bottom), _p(top));

  @override
  int letterOrigin(int textPage, int index, int x, int y) =>
      _pdfium.FPDFText_GetCharOrigin(_p(textPage), index, _p(x), _p(y));

  @override
  int objectBounds(int object, int left, int bottom, int right, int top) =>
      _pdfium.FPDFPageObj_GetBounds(_p(object), _p(left), _p(bottom), _p(right), _p(top));

  @override
  int objectColor(int object, int red, int green, int blue, int alpha) =>
      _pdfium.FPDFPageObj_GetFillColor(_p(object), _p(red), _p(green), _p(blue), _p(alpha));

  @override
  int textMode(int text) => _pdfium.FPDFTextObj_GetTextRenderMode(_p(text)).value;

  @override
  int textSize(int text, int size) => _pdfium.FPDFTextObj_GetFontSize(_p(text), _p(size));

  @override
  int textFont(int text) => _pdfium.FPDFTextObj_GetFont(_p(text)).address;

  @override
  int fontName(int font, int buffer, int size) =>
      _pdfium.FPDFFont_GetBaseFontName(_p(font), _p(buffer), size);

  @override
  int fontFlags(int font) => _pdfium.FPDFFont_GetFlags(_p(font));

  @override
  int pathDrawMode(int path, int fill, int stroke) =>
      _pdfium.FPDFPath_GetDrawMode(_p(path), _p(fill), _p(stroke));

  @override
  int segmentCount(int path) => _pdfium.FPDFPath_CountSegments(_p(path));

  @override
  int segmentAt(int path, int index) => _pdfium.FPDFPath_GetPathSegment(_p(path), index).address;

  @override
  int segmentType(int segment) => _pdfium.FPDFPathSegment_GetType(_p(segment));

  @override
  int segmentPoint(int segment, int x, int y) => _pdfium.FPDFPathSegment_GetPoint(_p(segment), _p(x), _p(y));
}
