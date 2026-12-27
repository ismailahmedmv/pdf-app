import '../engine/pdf_editor.dart';
import 'words.dart';

extension ProblemWords on Words {
  /// What went wrong, and what to do about it where the person can.
  String problem(PdfEditException problem) {
    final page = problem.page ?? 1;
    final field = apart(problem.field ?? '');
    return switch (problem.reason) {
      PdfEditReason.unexpected => problemUnexpected,
      PdfEditReason.emptyFile => problemEmptyFile,
      PdfEditReason.needsPassword => problemNeedsPassword,
      PdfEditReason.wrongPassword => problemWrongPassword,
      PdfEditReason.unknownProtection => problemProtection,
      PdfEditReason.notPdf => problemNotPdf,
      PdfEditReason.pageDamaged => problemPageDamaged(page),
      PdfEditReason.pageWithoutSize => problemPageWithoutSize,
      PdfEditReason.notWritten => problemNotWritten,
      PdfEditReason.unusualLock => problemUnusualLock,
      PdfEditReason.formUnchangeable => problemFormUnchangeable,
      PdfEditReason.noMemory => problemMemory,
      PdfEditReason.formNotOpened => problemFormNotOpened,
      PdfEditReason.formNotFillable => problemFormNotFillable,
      PdfEditReason.noFields => problemNoFields,
      PdfEditReason.fieldNotFillable => problemFieldNotFillable(field),
      PdfEditReason.fieldReadOnly => problemFieldReadOnly(field),
      PdfEditReason.fieldUnchangeable => problemFieldUnchangeable(field),
      PdfEditReason.choiceStays => problemChoiceStays(field),
      PdfEditReason.letters || PdfEditReason.choiceLetters => problemLetters(field),
      PdfEditReason.tooManyLetters => problemTooManyLetters(field, problem.limit ?? 0),
      PdfEditReason.textTooLong => problemTextTooLong(field),
      PdfEditReason.stampHidden => problemStampHidden(page),
      PdfEditReason.pictureNotAdded => problemPictureNotAdded,
      PdfEditReason.pictureTooLarge => problemPictureTooLarge,
      PdfEditReason.pageUnchangeable => problemPageUnchangeable,
      PdfEditReason.formNotCopied => problemFormNotCopied,
      PdfEditReason.noCommentsInForm => problemNoCommentsInForm,
      PdfEditReason.commentMissing => problemCommentMissing,
      PdfEditReason.commentLocked => problemCommentLocked,
      PdfEditReason.commentTextLocked => problemCommentTextLocked,
      PdfEditReason.commentTextFailed => problemCommentTextFailed,
      PdfEditReason.commentNotRemoved => problemCommentNotRemoved,
      PdfEditReason.commentNotAdded => problemCommentNotAdded,
      PdfEditReason.noPages => problemNoPages,
      PdfEditReason.pageNotCopied => problemPageNotCopied,
      PdfEditReason.formPagesFixed => problemFormPages,
      PdfEditReason.deleteDamagedPageToo => problemDeletePageToo(page),
      PdfEditReason.pagesFixedByDamage => problemPagesUnchangeable(page),
      PdfEditReason.orderFailed => problemOrder,
      PdfEditReason.cropTooSmall => problemCropTooSmall(page),
      PdfEditReason.formPicturesFixed => problemFormPictures,
      PdfEditReason.notAllowed => changeNotAllowed,
      PdfEditReason.limits => problemLimits,
      PdfEditReason.limitsWouldGetLost => problemLimitsWouldGetLost,
      PdfEditReason.isOwnerPassword => problemIsOwnerPassword,
      PdfEditReason.passwordMissing => problemPasswordMissing,
      PdfEditReason.passwordLetters => problemPasswordLetters,
      PdfEditReason.passwordTooLong => problemPasswordTooLong,
    };
  }
}
