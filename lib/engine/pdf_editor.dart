import 'dart:typed_data';
import 'dart:ui' show Rect;

import '../core/pdf_file.dart';

/// Everything in the app that changes a PDF goes through this interface, so the
/// PDF engine behind it can be replaced without touching the screens.
///
/// Reading and drawing pages is done by the `pdfrx` package. It cannot fill in
/// forms or place pictures, and in version 3.9.1 its in-place page reordering
/// saves the wrong pages on native systems, so changes are made here instead.
///
/// All methods leave their inputs untouched and return the bytes of a new PDF.
/// They throw [PdfEditException] when the change cannot be made.
abstract interface class PdfEditor {
  /// Facts needed before offering changes.
  Future<PdfFacts> inspect(PdfFile file);

  /// Builds a PDF from [pages], in order, taken from [sources].
  ///
  /// With [keepDocument] true, the result is `sources.first` with its pages
  /// changed, so its contents list, form fields and password are kept.
  /// With false, a new document is made that holds only the listed pages. Use
  /// that for extracting, so nothing from the other pages is left in the file.
  Future<Uint8List> arrange({
    required List<PdfFile> sources,
    required List<PagePick> pages,
    bool keepDocument = true,
  });

  /// Makes a one-page PDF from a picture. [picture] fills the whole page and is
  /// stored as a JPEG, so clear parts become white.
  Future<Uint8List> pictureToPdf(RgbaPicture picture, {required double width, required double height});

  /// The form fields in [file], in page order. Empty when it has none.
  Future<List<PdfField>> readFields(PdfFile file);

  /// Sets form [values] and draws [stamps] onto the pages.
  Future<Uint8List> fill(
    PdfFile file, {
    List<FieldValue> values = const [],
    List<PictureStamp> stamps = const [],
  });
}

class PdfEditException implements Exception {
  const PdfEditException(this.message, {this.fieldId});

  /// Fit to show to the person.
  final String message;

  /// The [PdfField.id] of the field that is in the way, if it is one.
  final String? fieldId;
  @override
  String toString() => 'PdfEditException: $message';
}

class PdfFacts {
  const PdfFacts({
    required this.pageCount,
    required this.isEncrypted,
    required this.certificateSignatures,
    required this.allowsArranging,
    required this.allowsFilling,
    this.allowsPrinting = true,
    this.allowsCopying = true,
    this.isDynamicForm = false,
  });

  final int pageCount;
  final bool isEncrypted;

  /// Number of certificate signatures. Saving any change breaks them.
  final int certificateSignatures;

  /// What the file's author allows, from the PDF permission flags.
  final bool allowsArranging;
  final bool allowsFilling;
  final bool allowsPrinting;
  final bool allowsCopying;

  /// Whether this is an old kind of form (XFA) whose pages are only a stand-in.
  /// It cannot be arranged or filled in.
  final bool isDynamicForm;
}

/// One page of the result.
class PagePick {
  const PagePick({required this.source, required this.page, this.quarterTurns = 0});

  /// Index into the list of sources.
  final int source;

  /// Page index in that source, counting from 0.
  final int page;

  /// Extra clockwise quarter turns, added to the page's own rotation.
  final int quarterTurns;
}

/// An uncompressed picture: 4 bytes a pixel, red, green, blue, alpha, with
/// colour not multiplied by alpha (`ImageByteFormat.rawStraightRgba`).
class RgbaPicture {
  const RgbaPicture({required this.pixels, required this.width, required this.height});
  final Uint8List pixels;
  final int width;
  final int height;
}

/// A picture placed on a page: a signature, a tick, or text drawn by Flutter.
///
/// Text is placed as a picture because Flutter shapes every script correctly,
/// including Dhivehi and other right-to-left text, and PDFium does not.
class PictureStamp {
  const PictureStamp({required this.page, required this.rect, required this.picture});

  /// Page index, counting from 0.
  final int page;

  /// Where it goes, in points, measured from the top left of the page as the
  /// person sees it (after the page's own rotation).
  final Rect rect;
  final RgbaPicture picture;
}

enum PdfFieldKind { text, checkBox, radioButton, comboBox, listBox }

class PdfField {
  const PdfField({
    required this.id,
    required this.name,
    required this.kind,
    required this.page,
    required this.rect,
    this.value = '',
    this.isChecked = false,
    this.tickValue = '',
    this.options = const [],
    this.isReadOnly = false,
    this.isMultiline = false,
    this.maxLength,
  });

  /// Identifies this box on this page. Radio buttons of one group share a
  /// [name] and have different ids.
  final String id;
  final String name;
  final PdfFieldKind kind;
  final int page;

  /// Same coordinates as [PictureStamp.rect].
  final Rect rect;
  final String value;
  final bool isChecked;

  /// For tick boxes, what ticking it means. Boxes with the same [name] are one
  /// field: those with the same value are ticked together, and others cleared.
  final String tickValue;

  /// Labels to choose from in a combo box or list box.
  final List<String> options;
  final bool isReadOnly;
  final bool isMultiline;
  final int? maxLength;
}

/// The new state of one field.
class FieldValue {
  const FieldValue.text(this.fieldId, String this.text) : isChecked = null;
  const FieldValue.checked(this.fieldId, bool this.isChecked) : text = null;

  final String fieldId;

  /// For text fields, and the chosen label for combo and list boxes.
  final String? text;

  /// For tick boxes and radio buttons.
  final bool? isChecked;
}
