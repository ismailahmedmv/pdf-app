import 'dart:convert';
import 'dart:typed_data';

/// The PDFium functions the editor uses, with every pointer given as an integer.
///
/// This lets one piece of Dart drive both the native library and the
/// WebAssembly build. Names follow PDFium's own; see its public headers for
/// what each one does.
abstract class PdfiumLibrary {
  /// Reserves [size] zeroed bytes of PDFium's memory. Release it with [free]. Throws when there is not that much.
  int allocate(int size);
  void free(int address);

  /// A view of PDFium's memory. On the web it stops working after the next
  /// PDFium call, because the memory may have moved. Do not keep it.
  Uint8List view(int address, int size);

  /// Starts form filling. [closeForm] ends it.
  int openForm(int document);

  /// The whole document as a file, or null when PDFium could not write it.
  /// With [withoutSecurity], the file no longer needs a password.
  Uint8List? save(int document, {bool withoutSecurity = false});

  int lastError();
  int loadDocument(int data, int size, int password);
  int createDocument();
  void closeDocument(int document);
  int pageCount(int document);
  int securityRevision(int document);
  int permissions(int document);
  int userPermissions(int document);
  int signatureCount(int document);
  int formType(int document);
  int importPages(int target, int source, int indices, int count, int at);
  int movePages(int document, int indices, int count, int to);
  void deletePage(int document, int index);
  int pageSize(int document, int index, int size);
  int loadPage(int document, int index);
  void closePage(int page);
  int pageBounds(int page, int rect);
  int mediaBox(int page, int left, int bottom, int right, int top);
  int cropBox(int page, int left, int bottom, int right, int top);
  void setMediaBox(int page, double left, double bottom, double right, double top);
  void setCropBox(int page, double left, double bottom, double right, double top);
  int rotation(int page);
  void setRotation(int page, int quarterTurns);
  int flattenPage(int page, int usage);
  int generateContent(int page);
  int objectCount(int page);
  int objectAt(int page, int index);
  void insertObject(int page, int object);
  int removeObject(int page, int object);
  void destroyObject(int object);
  int setObjectMatrix(int object, int matrix);
  int newRectObject(double x, double y, double width, double height);
  int newImageObject(int document);
  int setImageBitmap(int pages, int count, int image, int bitmap);
  int newXObject(int target, int source, int index);
  int newFormObject(int xObject);
  void closeXObject(int xObject);
  int newBitmap(int width, int height, int format, int pixels, int stride);
  void destroyBitmap(int bitmap);
  void renderPage(int bitmap, int page, int x, int y, int width, int height, int rotate, int flags);
  void closeForm(int form);
  void formPageLoaded(int page, int form);
  void formPageClosing(int page, int form);
  void drawForm(int form, int bitmap, int page, int x, int y, int width, int height, int rotate, int flags);
  int focusAnnotation(int form, int annotation);
  int killFocus(int form);
  int typeCharacter(int form, int page, int character, int modifiers);
  int selectAllText(int form, int page);
  void replaceSelection(int form, int page, int text);
  int focusedText(int form, int page, int buffer, int size);
  int selectOption(int form, int page, int index, int selected);
  int annotationCount(int page);
  int annotationAt(int page, int index);
  int newAnnotation(int page, int subtype);
  void closeAnnotation(int annotation);
  int removeAnnotation(int page, int index);
  int annotationSubtype(int annotation);
  int annotationFlags(int annotation);
  int annotationRect(int annotation, int rect);
  int setAnnotationRect(int annotation, int rect);
  int setAnnotationFlags(int annotation, int flags);
  int appendToAnnotation(int annotation, int object);
  int annotationHasKey(int annotation, int key);
  int annotationNumber(int annotation, int key, int value);
  int fieldType(int form, int annotation);
  int fieldFlags(int form, int annotation);
  int fieldName(int form, int annotation, int buffer, int size);
  int fieldValue(int form, int annotation, int buffer, int size);
  int fieldTickValue(int form, int annotation, int buffer, int size);
  int fieldIsChecked(int form, int annotation);
  int optionCount(int form, int annotation);
  int optionLabel(int form, int annotation, int index, int buffer, int size);
  int optionIsSelected(int form, int annotation, int index);

  int newPage(int document, int index, double width, double height);
  int objectType(int object);
  int objectMatrix(int object, int matrix);
  int formObjectCount(int form);
  int formObjectAt(int form, int index);
  int imageSize(int image, int width, int height);
  int loadJpeg(int image, int data, int size);
  int annotationIndex(int page, int annotation);
  int linkedAnnotation(int annotation, int key);
  int annotationText(int annotation, int key, int buffer, int size);
  int setAnnotationText(int annotation, int key, int text);

  /// The look is the text of the instructions that draw an annotation. Setting it to 0 takes it away.
  int annotationLook(int annotation, int buffer, int size);
  int setAnnotationLook(int annotation, int text);

  /// The colour can only be read and set while there is no look.
  int annotationColor(int annotation, int red, int green, int blue, int alpha);
  int setAnnotationColor(int annotation, int red, int green, int blue, int alpha);
  int annotationBorder(int annotation, int across, int up, int width);
  int setAnnotationBorder(int annotation, double across, double up, double width);
  int quadCount(int annotation);
  int quadAt(int annotation, int index, int quad);
  int addQuad(int annotation, int quad);
  int strokeCount(int annotation);
  int strokeAt(int annotation, int index, int points, int count);
  int addStroke(int annotation, int points, int count);
  int fieldFontSize(int form, int annotation, int value);

  /// What is on a page, for `page_items.dart`. A letter that PDFium made up itself is not in the file.
  int textPage(int page);
  void closeTextPage(int textPage);
  int letterCount(int textPage);
  int letterAt(int textPage, int index);
  int letterIsUnknown(int textPage, int index);
  int letterIsMade(int textPage, int index);
  int letterObject(int textPage, int index);
  int letterBox(int textPage, int index, int left, int right, int bottom, int top);
  int letterOrigin(int textPage, int index, int x, int y);
  int objectBounds(int object, int left, int bottom, int right, int top);
  int objectColor(int object, int red, int green, int blue, int alpha);
  int textMode(int text);
  int textSize(int text, int size);
  int textFont(int text);
  int fontName(int font, int buffer, int size);
  int fontFlags(int font);

  /// A drawn shape. Its points are numbers for its own matrix, which [objectMatrix] tells.
  int pathDrawMode(int path, int fill, int stroke);
  int segmentCount(int path);
  int segmentAt(int path, int index);
  int segmentType(int segment);
  int segmentPoint(int segment, int x, int y);
}

extension PdfiumMemory on PdfiumLibrary {
  /// Runs [action] with [size] bytes that are released afterwards.
  T withMemory<T>(int size, T Function(int address) action) {
    final address = allocate(size);
    try {
      return action(address);
    } finally {
      free(address);
    }
  }

  T withBytes<T>(Uint8List bytes, T Function(int address) action) => withMemory(bytes.length, (address) {
    view(address, bytes.length).setAll(0, bytes);
    return action(address);
  });

  T withInts<T>(List<int> values, T Function(int address) action) =>
      withBytes(Int32List.fromList(values).buffer.asUint8List(), action);

  T withFloats<T>(List<double> values, T Function(int address) action) =>
      withBytes(Float32List.fromList(values).buffer.asUint8List(), action);

  T withUtf8<T>(String text, T Function(int address) action) =>
      withBytes(Uint8List.fromList([...utf8.encode(text), 0]), action);

  T withUtf16<T>(String text, T Function(int address) action) =>
      withBytes(Uint16List.fromList([...text.codeUnits, 0]).buffer.asUint8List(), action);

  List<double> readFloats(int address, int count) =>
      Uint8List.fromList(view(address, count * 4)).buffer.asFloat32List().toList();

  /// Reads a UTF-16 string from a function that returns the size it needs.
  String readUtf16(int Function(int buffer, int size) read) {
    final size = read(0, 0);
    if (size <= 2) return '';
    return withMemory(size, (buffer) {
      read(buffer, size);
      final units = Uint8List.fromList(view(buffer, size)).buffer.asUint16List(0, size ~/ 2);
      final end = units.indexOf(0);
      return String.fromCharCodes(units, 0, end < 0 ? units.length : end);
    });
  }
}
