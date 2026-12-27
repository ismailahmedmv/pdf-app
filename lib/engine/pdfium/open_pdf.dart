import 'dart:typed_data';

import '../pdf_edit_reason.dart';
import 'damage_finder.dart';
import 'page_geometry.dart';
import 'pdfium_library.dart';

export '../pdf_edit_reason.dart';

/// A change that cannot be made.
class EngineFailure implements Exception {
  const EngineFailure(
    this.reason, {
    this.page,
    this.field,
    this.limit,
    this.fieldIds = const [],
    this.detail,
  });

  /// For what cannot happen unless the app has a mistake. [detail] is for whoever looks for it.
  const EngineFailure.unexpected(String detail) : this(PdfEditReason.unexpected, detail: detail);

  final PdfEditReason reason;

  /// Counted from 1.
  final int? page;

  /// The name of a form field.
  final String? field;

  /// How many letters have room.
  final int? limit;

  /// The form fields that are in the way, if any.
  final List<String> fieldIds;
  final String? detail;

  EngineFailure at(List<String> fieldIds) =>
      EngineFailure(reason, page: page, field: field, limit: limit, fieldIds: fieldIds, detail: detail);

  Map<String, Object?> toAnswer() => {
    'error': reason.name,
    'page': page,
    'field': field,
    'limit': limit,
    'fieldIds': fieldIds,
    'detail': detail,
  };

  @override
  String toString() => '${reason.name} ${detail ?? field ?? page ?? ''}';
}

class PdfSource {
  const PdfSource(this.bytes, this.password);

  factory PdfSource.fromRequest(Object? request) {
    final map = request! as Map;
    return PdfSource(map['bytes']! as Uint8List, map['password'] as String?);
  }

  final Uint8List bytes;
  final String? password;
}

/// A document in PDFium's memory. [close] releases everything it uses.
class OpenPdf {
  OpenPdf._(this.pdfium, this.document, this._data, [this._password]);

  factory OpenPdf.empty(PdfiumLibrary pdfium) {
    final document = pdfium.createDocument();
    if (document == 0) throw const EngineFailure.unexpected('Could not make a new PDF.');
    return OpenPdf._(pdfium, document, 0);
  }

  factory OpenPdf.open(PdfiumLibrary pdfium, PdfSource source) {
    final bytes = source.bytes;
    if (bytes.isEmpty) throw const EngineFailure(PdfEditReason.emptyFile);
    final data = pdfium.allocate(bytes.length);
    pdfium.view(data, bytes.length).setAll(0, bytes);
    final password = source.password;
    final document = password == null
        ? pdfium.loadDocument(data, bytes.length, 0)
        : pdfium.withUtf8(password, (address) => pdfium.loadDocument(data, bytes.length, address));
    if (document == 0) {
      final error = pdfium.lastError();
      pdfium.free(data);
      throw EngineFailure(switch (error) {
        4 => password == null ? PdfEditReason.needsPassword : PdfEditReason.wrongPassword,
        5 => PdfEditReason.unknownProtection,
        _ => PdfEditReason.notPdf,
      });
    }
    return OpenPdf._(pdfium, document, data, password);
  }

  final PdfiumLibrary pdfium;
  final int document;
  final int _data;
  final String? _password;
  int _form = 0;

  int get pageCount => pdfium.pageCount(document);
  bool get isEncrypted => pdfium.securityRevision(document) >= 0;
  bool get hasForm => pdfium.formType(document) != 0;

  /// Whether the pages are only a stand-in, with the real form in an old format
  /// called XFA. Changes to such a file would be lost or break the form.
  bool get isDynamicForm => pdfium.formType(document) == 2;

  /// Whether the form is there twice: as ordinary fields, and as XFA.
  bool get _hasSecondForm => pdfium.formType(document) == 3;

  /// The form filling handle, started when first needed.
  int get form {
    if (_form == 0) {
      _form = pdfium.openForm(document);
      if (_form == 0) throw const EngineFailure(PdfEditReason.formNotOpened);
    }
    return _form;
  }

  void endForm() {
    if (_form != 0) pdfium.closeForm(_form);
    _form = 0;
  }

  void checkPage(int index) {
    if (index < 0 || index >= pageCount) throw EngineFailure.unexpected('There is no page ${index + 1}.');
  }

  T withPage<T>(int index, T Function(int page) action) {
    final page = pdfium.loadPage(document, index);
    if (page == 0) throw EngineFailure(PdfEditReason.pageDamaged, page: index + 1);
    try {
      return action(page);
    } finally {
      pdfium.closePage(page);
    }
  }

  /// Says the same as [canRead] without reading what is on the page, which can take long.
  bool hasPage(int index) => pdfium.withMemory(8, (size) => pdfium.pageSize(document, index, size) != 0);

  bool canRead(int index) {
    final page = pdfium.loadPage(document, index);
    if (page == 0) return false;
    pdfium.closePage(page);
    return true;
  }

  Uint8List save({bool withoutSecurity = false}) {
    final bytes = pdfium.save(document, withoutSecurity: withoutSecurity);
    if (bytes == null) throw const EngineFailure(PdfEditReason.notWritten);
    if (_hasSecondForm && !_hideSecondForm(bytes)) {
      throw const EngineFailure(PdfEditReason.formUnchangeable);
    }
    if (!withoutSecurity && isEncrypted) _checkLock(bytes);
    return bytes;
  }

  /// PDFium locks a changed file wrongly when the original has a lock but no ID, which the key is made from. The
  /// passwords would then no longer open it, or the one of the owner would come under the limits of the others.
  void _checkLock(Uint8List bytes) {
    int? allowed;
    try {
      allowed = using(OpenPdf.open(pdfium, PdfSource(bytes, _password)), (copy) {
        return pdfium.permissions(copy.document);
      });
    } on EngineFailure {
      // It cannot be opened.
    }
    if (allowed == pdfium.permissions(document)) return;
    throw const EngineFailure(PdfEditReason.unusualLock);
  }

  void close() {
    endForm();
    pdfium.closeDocument(document);
    if (_data != 0) pdfium.free(_data);
  }
}

/// Renames the entry that points to the XFA form, so that every reader uses the
/// ordinary fields. Some prefer the XFA form, which still has the old answers.
///
/// PDFium cannot remove the entry, but always writes it in the same plain form.
/// The new name is as long as the old one, so nothing in the file moves.
bool _hideSecondForm(Uint8List bytes) {
  var isHidden = false;
  for (var at = indexOfText(bytes, '/XFA', 0); at >= 0; at = indexOfText(bytes, '/XFA', at + 4)) {
    if (at + 4 >= bytes.length || !' [<'.codeUnits.contains(bytes[at + 4])) continue;
    final start = _lastIndexOfText(bytes, ' obj', at);
    final fields = start < 0 ? -1 : indexOfText(bytes, '/Fields', start);
    if (fields < 0 || fields > at) continue;
    bytes[at + 3] = 0x78;
    isHidden = true;
  }
  return isHidden;
}

/// Where [text] starts at or after [from], or -1.
int indexOfText(Uint8List bytes, String text, int from) {
  for (var i = from; i <= bytes.length - text.length; i++) {
    if (isTextAt(bytes, text, i)) return i;
  }
  return -1;
}

int _lastIndexOfText(Uint8List bytes, String text, int before) {
  for (var i = before - text.length; i >= 0; i--) {
    if (isTextAt(bytes, text, i)) return i;
  }
  return -1;
}

bool isTextAt(Uint8List bytes, String text, int at) {
  if (at + text.length > bytes.length) return false;
  for (var i = 0; i < text.length; i++) {
    if (bytes[at + i] != text.codeUnitAt(i)) return false;
  }
  return true;
}

T using<T>(OpenPdf pdf, T Function(OpenPdf pdf) action) {
  try {
    return action(pdf);
  } finally {
    pdf.close();
  }
}

PageGeometry readGeometry(PdfiumLibrary pdfium, int page) => pdfium.withMemory(16, (rect) {
  if (pdfium.pageBounds(page, rect) == 0) throw const EngineFailure(PdfEditReason.pageWithoutSize);
  final [left, top, right, bottom] = pdfium.readFloats(rect, 4);
  return PageGeometry(
    left: left,
    bottom: bottom,
    right: right,
    top: top,
    quarterTurns: pdfium.rotation(page) % 4,
  );
});

/// Whether the author allows only some uses of the document. Taking away or replacing its password would lift
/// those limits, so it needs the owner password, with which PDFium reports none.
bool hasLimits(OpenPdf pdf) => _isLimited(pdf, pdf.pdfium.permissions(pdf.document));

/// Whether the author allows only some uses to people without the owner password, also when it is open with that.
bool limitsReaders(OpenPdf pdf) => _isLimited(pdf, pdf.pdfium.userPermissions(pdf.document));

bool _isLimited(OpenPdf pdf, int permissions) {
  final revision = pdf.pdfium.securityRevision(pdf.document);
  // Printing, changing, copying and commenting, and from revision 3 also filling in, arranging and fine printing.
  final all = revision >= 3 ? 0xD3C : 0x3C;
  return revision >= 0 && permissions & all != all;
}

/// Whether the author allows prints of any quality. Before revision 3 there was no difference.
bool allowsPrinting(OpenPdf pdf) {
  final revision = pdf.pdfium.securityRevision(pdf.document);
  final all = revision >= 3 ? 0x804 : 0x4;
  return revision < 0 || pdf.pdfium.permissions(pdf.document) & all == all;
}

/// Whether nobody can open [source] without a password. A file with limits only has a password for its owner.
bool _needsPassword(PdfiumLibrary pdfium, PdfSource source) {
  try {
    OpenPdf.open(pdfium, PdfSource(source.bytes, null)).close();
    return false;
  } on EngineFailure {
    return true;
  }
}

Map<String, Object?> inspect(PdfiumLibrary pdfium, PdfSource source) =>
    using(OpenPdf.open(pdfium, source), (pdf) {
      final revision = pdfium.securityRevision(pdf.document);
      final isEncrypted = revision >= 0;
      final permissions = pdfium.permissions(pdf.document);
      bool allows(int bits) => !isEncrypted || permissions & bits != 0;
      const modify = 0x8, copy = 0x10, annotate = 0x20, fillForms = 0x100, assemble = 0x400;
      return {
        'pageCount': pdf.pageCount,
        'isEncrypted': isEncrypted,
        'isDynamicForm': pdf.isDynamicForm,
        'certificateSignatures': pdfium.signatureCount(pdf.document).clamp(0, 1 << 20),
        // The finer permissions only have a meaning from revision 3.
        'allowsArranging': allows(revision >= 3 ? modify | assemble : modify),
        'allowsChanging': allows(modify),
        'allowsFilling': allows(revision >= 3 ? annotate | fillForms : annotate),
        'allowsPrinting': allowsPrinting(pdf),
        'allowsCopying': allows(copy),
        'allowsNewPassword': !hasLimits(pdf),
        'allowsCommenting': allows(annotate),
        'limitsReaders': limitsReaders(pdf),
        'needsPassword': isEncrypted && source.password != null && _needsPassword(pdfium, source),
        'damagedPages': findDamagedPages(pdf),
        'isIncomplete': isIncomplete(source.bytes),
      };
    });
