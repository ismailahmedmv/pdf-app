import 'dart:typed_data';

/// A PDF the person has opened, held in memory.
///
/// The original on disk is never written to. Changes always produce a new
/// [PdfFile], which the person can then save as a copy or share.
class PdfFile {
  const PdfFile({required this.name, required this.bytes, this.password});

  /// File name including the extension, such as `lease.pdf`.
  final String name;
  final Uint8List bytes;

  /// The password that opened this file, or null when none is needed.
  final String? password;

  String get nameWithoutExtension =>
      name.toLowerCase().endsWith('.pdf') ? name.substring(0, name.length - 4) : name;

  /// The same file, opened with [password], or without one.
  PdfFile withPassword(String? password) => PdfFile(name: name, bytes: bytes, password: password);

  PdfFile copyWith({String? name, Uint8List? bytes, String? password}) =>
      PdfFile(name: name ?? this.name, bytes: bytes ?? this.bytes, password: password ?? this.password);
}
