import 'dart:typed_data';
import 'dart:ui' show Offset, Rect, Size;

import '../core/pdf_file.dart';
import 'pdf_edit_reason.dart';

export 'pdf_edit_reason.dart';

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
  ///
  /// The pages of a file with limits set by its author only go into another one, or into a new document, when it is open
  /// with the owner password.
  Future<Uint8List> arrange({
    required List<PdfFile> sources,
    required List<PagePick> pages,
    bool keepDocument = true,
  });

  /// Makes a copy without a password, because a printer cannot ask for one. Refuses a file that may not be printed.
  Future<Uint8List> copyForPrinter(PdfFile file);

  /// Makes a one-page PDF from a picture. [picture] fills the whole page, or is in the middle of a larger [page]. It is
  /// stored as a JPEG, so clear parts become white.
  Future<Uint8List> pictureToPdf(
    RgbaPicture picture, {
    required double width,
    required double height,
    Size? page,
  });

  /// The form fields in [file], in page order. Empty when it has none.
  Future<List<PdfField>> readFields(PdfFile file);

  /// Sets form [values] and draws [stamps] onto the pages.
  Future<Uint8List> fill(
    PdfFile file, {
    List<FieldValue> values = const [],
    List<PictureStamp> stamps = const [],
  });

  /// Makes a copy in which the form fields of [file] are an ordinary part of the pages, with what they show. Nothing that
  /// they hold stays in it. Fields for certificate signatures stay, but a signature that is there already breaks.
  Future<Uint8List> lockAnswers(PdfFile file);

  /// The comments in [file], in page order. Links and form fields are not comments.
  Future<List<PdfComment>> readComments(PdfFile file);

  /// Takes out the comments whose id is in [removed], gives those in [texts] a
  /// new text, and adds [added]. Ids are those of [readComments] for this file.
  /// Comments of the kind `other` cannot be added.
  Future<Uint8List> changeComments(
    PdfFile file, {
    List<PdfComment> added = const [],
    Map<String, String> texts = const {},
    Set<String> removed = const {},
  });

  /// Saves the pictures inside [file] again with fewer pixels. The result can be
  /// as large as [file] when there was nothing to gain.
  Future<Uint8List> shrink(PdfFile file, PictureQuality quality);

  /// Shows only the given part of each page in [areas], by page index. The rest
  /// is hidden, not removed. Areas use the coordinates of [PictureStamp.rect].
  Future<Uint8List> crop(PdfFile file, Map<int, Rect> areas);

  /// The lines of text and the pictures that are on a page already, for [editPages].
  Future<PageItems> readPageItems(PdfFile file, int page);

  /// Takes texts and pictures out of pages and puts new pictures on top. Everything else stays as it was, but the copies
  /// of a line that nobody sees go with it. Refuses when that cannot be done for sure.
  Future<Uint8List> editPages(PdfFile file, List<PageEdit> edits);

  /// Draws [area] of a page as it looks without the texts and pictures in [ids], with [scale] pixels a point. This is
  /// quick, because it makes no new file.
  Future<RgbaPicture> drawWithout(
    PdfFile file,
    int page,
    Set<int> ids, {
    required Rect area,
    required double scale,
  });

  /// Makes a copy that needs [password] to open, or none when it is null. Refuses
  /// a file with limits set by its author, unless it is open with the owner password.
  /// Then the limits and that password stay, or go too when [password] is null.
  ///
  /// Refuses a password that other apps may not open the copy with, unless the copy is [onlyForThisApp].
  Future<Uint8List> setPassword(PdfFile file, String? password, {bool onlyForThisApp = false});
}

/// A change that could not be made. `Words.problem` has the sentence to show for it.
class PdfEditException implements Exception {
  const PdfEditException(this.reason, {this.page, this.field, this.limit, this.fieldIds = const []});

  final PdfEditReason reason;

  /// The page that is in the way, counted from 1.
  final int? page;

  /// The name of the form field that is in the way.
  final String? field;

  /// How many letters have room in [field].
  final int? limit;

  /// The [PdfField.id] of each field that is in the way, if any.
  final List<String> fieldIds;

  @override
  String toString() => 'PdfEditException: ${reason.name} ${field ?? page ?? ''}';
}

class PdfFacts {
  const PdfFacts({
    required this.pageCount,
    required this.isEncrypted,
    required this.certificateSignatures,
    required this.allowsArranging,
    required this.allowsFilling,
    this.allowsChanging = true,
    this.allowsPrinting = true,
    this.allowsCopying = true,
    this.allowsNewPassword = true,
    this.allowsCommenting = true,
    this.isDynamicForm = false,
    this.limitsReaders = false,
    this.needsPassword = false,
    this.damagedPages = const [],
    this.isIncomplete = false,
  }) : isKnown = true;

  /// Of a locked file that could not be looked at. Nobody can tell what its author allows, so nothing is.
  const PdfFacts.unknown({required this.pageCount})
    : isKnown = false,
      isEncrypted = true,
      certificateSignatures = 0,
      allowsArranging = false,
      allowsFilling = false,
      allowsChanging = false,
      allowsPrinting = false,
      allowsCopying = false,
      allowsNewPassword = false,
      allowsCommenting = false,
      isDynamicForm = false,
      limitsReaders = false,
      needsPassword = false,
      damagedPages = const [],
      isIncomplete = false;

  /// False for [PdfFacts.unknown].
  final bool isKnown;

  final int pageCount;
  final bool isEncrypted;

  /// Number of certificate signatures. Saving any change breaks them.
  final int certificateSignatures;

  /// What the file's author allows, from the PDF permission flags.
  final bool allowsArranging;
  final bool allowsFilling;

  /// Any change to the pages, such as cropping. Arranging them may be allowed without it.
  final bool allowsChanging;

  /// False also when the author allows only prints of low quality, because this app has no such prints.
  final bool allowsPrinting;
  final bool allowsCopying;
  final bool allowsCommenting;

  /// Whether the author allows to fill in the form fields, but nothing that puts something on the pages.
  bool get allowsOnlyFields => allowsFilling && !allowsChanging && !allowsCommenting;

  /// Whether [PdfEditor.setPassword] may be used. Not when there is any limit, because it lifts them all.
  final bool allowsNewPassword;

  /// Whether the author allows only some uses to people without the owner password. Nothing above is limited while the
  /// file is open with that password.
  final bool limitsReaders;

  /// Whether nobody can open the file without a password.
  final bool needsPassword;

  /// Whether this is an old kind of form (XFA) whose pages are only a stand-in.
  /// It cannot be arranged or filled in.
  final bool isDynamicForm;

  /// The pages that cannot be read, by index. In a file with many thousands of pages, only the first ones are known.
  final List<int> damagedPages;

  /// Whether a part of the file is missing, so that any page may lack something.
  final bool isIncomplete;

  bool get isDamaged => isIncomplete || damagedPages.isNotEmpty;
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
  const PictureStamp({
    required this.page,
    required this.rect,
    required this.picture,
    this.line,
    this.letters = const [],
  });

  /// Page index, counting from 0.
  final int page;

  /// Where it goes, in points, measured from the top left of the page as the
  /// person sees it (after the page's own rotation).
  final Rect rect;
  final RgbaPicture picture;

  /// What the picture says, for [PdfEditor.editPages]. Search then finds it, and [PdfEditor.readPageItems] gives it as
  /// a line again. Its ids are not used.
  final PageLine? line;

  /// The letters of [line], in the order in which they are read.
  final List<PlacedLetter> letters;
}

/// A letter with its vowel signs, and where it is on the page.
typedef PlacedLetter = ({String text, double left, double right, bool isRightToLeft});

/// What is on a page already and can be taken out.
class PageItems {
  const PageItems({required this.lines, required this.pictures, required this.canEdit, required this.isScan});

  final List<PageLine> lines;
  final List<PictureOnPage> pictures;

  /// False when the page is made in a way that this app cannot change. The lists are empty then.
  final bool canEdit;

  /// Whether the page is one big picture. It can still have a small line of text in [lines], as scanner apps add.
  final bool isScan;
}

enum LetterFamily { plain, serif, fixed }

/// How some letters of a line look. The colour is 0xFFRRGGBB.
typedef LetterLook = ({int color, bool isBold, bool isItalic});

/// A part of the text of a line that looks different from most of it, from the letter `start` up to `end`.
typedef LookRun = ({int start, int end, LetterLook look});

/// A line of text on a page. Its places are like those of [PictureStamp.rect].
class PageLine {
  const PageLine({
    required this.ids,
    required this.text,
    required this.box,
    required this.baseline,
    required this.size,
    this.color = 0xFF000000,
    this.isRightToLeft = false,
    this.isLevel = true,
    this.isBold = false,
    this.isItalic = false,
    this.family = LetterFamily.plain,
    this.leavesWords = false,
    this.runs = const [],
    bool? isRightAligned,
    Rect? area,
  }) : area = area ?? box,
       isRightAligned = isRightAligned ?? isRightToLeft;

  /// For [PageEdit.removed].
  final Set<int> ids;

  /// Empty when the file does not say which letters it shows.
  final String text;

  /// Just around the letters.
  final Rect box;

  /// Everything that is drawn. A line that was changed before can be a little larger than its letters.
  final Rect area;

  /// How far down the page the letters stand.
  final double baseline;

  /// Of the letters, in points.
  final double size;

  /// As 0xFFRRGGBB.
  final int color;
  final bool isRightToLeft;

  /// Whether the right end stays where it is when the line gets longer.
  final bool isRightAligned;

  /// False when the line goes up, down or at an angle, or is seen as in a mirror.
  final bool isLevel;
  final bool isBold;
  final bool isItalic;
  final LetterFamily family;

  /// Whether its words are also in a part of the page that cannot be changed, where nobody sees them. Searching and copying
  /// still find them there after the line was deleted or changed.
  final bool leavesWords;

  /// The parts of [text] that do not look like most of it, in their order. [color], [isBold] and [isItalic] are for the rest.
  final List<LookRun> runs;

  LetterLook get look => (color: color, isBold: isBold, isItalic: isItalic);
}

class PictureOnPage {
  const PictureOnPage({required this.id, required this.box, this.leavesWords = false});

  /// For [PageEdit.removed].
  final int id;
  final Rect box;

  /// Whether unseen words over it stay when it is deleted, in the same way as with [PageLine.leavesWords].
  final bool leavesWords;
}

/// The change to one page.
class PageEdit {
  const PageEdit({required this.page, this.removed = const {}, this.added = const []});

  /// Page index, counting from 0.
  final int page;

  /// Ids from [PageLine.ids] and [PictureOnPage.id].
  final Set<int> removed;

  /// Their page is not used.
  final List<PictureStamp> added;
}

enum CommentKind { highlight, underline, strikeThrough, drawing, note, other }

/// A mark or note on a page, kept in the PDF in the standard way so that other
/// apps show it too.
class PdfComment {
  const PdfComment({
    this.id = '',
    required this.page,
    required this.kind,
    required this.rect,
    this.lines = const [],
    this.strokes = const [],
    this.color = 0xFFFFD400,
    this.strokeWidth = 2,
    this.text = '',
    this.author = '',
    this.changedAt,
    this.answerTo = '',
    this.canChangeText = true,
    this.canRemove = true,
  });

  /// Identifies a comment that is in the file. Empty for a new one.
  final String id;

  /// Page index, counting from 0.
  final int page;
  final CommentKind kind;

  /// All coordinates are like those of [PictureStamp.rect].
  ///
  /// A new note is a small picture that fills this. For other new comments the
  /// place follows from [lines] or [strokes], and this is not used.
  final Rect rect;

  /// For marks on text: one box for each line of text. Where boxes overlap, a
  /// highlight is darker.
  final List<Rect> lines;

  /// For drawings: the points of each stroke. A stroke of one point is a dot.
  final List<List<Offset>> strokes;

  /// Opaque colour, as 0xFFRRGGBB.
  final int color;

  /// For drawings.
  final double strokeWidth;

  /// What the person wrote. Marks and drawings may have a text too.
  final String text;
  final String author;

  /// To the second. A new comment without it gets the time of saving.
  final DateTime? changedAt;

  /// The id of the comment that this one is an answer to, or empty. Removing
  /// that comment removes this one too.
  final String answerTo;

  /// False when another app has locked the comment, or draws the text on the page itself.
  final bool canChangeText;
  final bool canRemove;
}

/// How much detail pictures keep in a smaller file.
enum PictureQuality { high, medium, low }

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
    this.fontSize,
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

  /// Size of the letters in points, or null when the reader has to choose one.
  final double? fontSize;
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
