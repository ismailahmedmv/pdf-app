/// Why a PDF could not be opened or changed. This is all that a web worker or another isolate sends, because the words
/// for it depend on the language of the person. `problem_words.dart` has them.
///
/// The web worker is built from this file too, so it imports nothing.
enum PdfEditReason {
  /// Nothing that a person could know more about.
  unexpected,

  // Opening
  emptyFile,
  needsPassword,
  wrongPassword,
  unknownProtection,
  notPdf,
  pageDamaged,
  pageWithoutSize,

  // Saving
  notWritten,
  unusualLock,
  formUnchangeable,
  noMemory,

  // Form fields
  formNotOpened,
  formNotFillable,
  noFields,
  fieldNotFillable,
  fieldReadOnly,
  fieldUnchangeable,
  choiceStays,

  /// Text fields cannot show some of the letters typed in them, but the page can.
  letters,

  /// The same for a field with choices, whose text cannot go onto the page.
  choiceLetters,
  tooManyLetters,
  textTooLong,

  // Pictures and text on a page
  stampHidden,
  pictureNotAdded,
  pictureTooLarge,
  pageUnchangeable,
  formNotCopied,

  // Comments
  noCommentsInForm,
  commentMissing,
  commentLocked,
  commentTextLocked,
  commentTextFailed,
  commentNotRemoved,
  commentNotAdded,

  // Pages
  noPages,
  pageNotCopied,
  formPagesFixed,
  deleteDamagedPageToo,
  pagesFixedByDamage,
  orderFailed,
  cropTooSmall,
  formPicturesFixed,

  /// The owner of a limited file has to agree first. The screens ask for their password before that.
  notAllowed,

  // Passwords
  limits,
  limitsWouldGetLost,
  isOwnerPassword,
  passwordMissing,
  passwordLetters,
  passwordTooLong,
}
