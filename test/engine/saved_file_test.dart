import 'dart:convert';
import 'dart:typed_data';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/engine/pdfium/page_leftovers.dart';
import 'package:pdf_app/engine/pdfium/page_stream.dart';
import 'package:pdf_app/engine/pdfium/saved_file.dart';

/// Reading single objects of a file, also of one that is damaged.
void main() {
  /// A stream for each of [letters], from number 2 on. Null stands for an object that is no stream.
  SavedFile fileWith(List<Uint8List?> letters) {
    final writer = FileWriter()..add(1, {'Type': '/Catalog'});
    for (final (index, letter) in letters.indexed) {
      final packed = letter == null ? null : deflate(letter);
      writer.add(
        index + 2,
        packed == null
            ? {'Type': '/Font', 'BaseFont': '/Helvetica'}
            : {'Length': '${packed.length}', 'Filter': '/FlateDecode'},
        packed,
      );
    }
    return SavedFile(writer.write({'Root': const Ref(1)}));
  }

  /// The lists of a page with one drawn font, whose letter has this [number].
  Map<String, Object?> listsWith(int number) => {
    'Font': {
      'F1': {
        'Subtype': '/Type3',
        'CharProcs': {'a': Ref(number)},
      },
    },
  };

  final square = latin1.encode('1000 0 d0 0 0 800 800 re f');

  test('an ordinary object is not taken for a stream', () {
    final file = fileWith([square, null]);
    expect(unpackStream(file, 2), square);
    expect(() => file.streamOf(3), throwsA(isA<UnknownStream>()));
    expect(() => unpackStream(file, 3), throwsA(isA<UnknownStream>()));
  });

  test('a letter that is no stream may borrow something, and one that only draws does not', () {
    final borrowers = Borrowers(fileWith([square, latin1.encode('1000 0 d0 /Im1 Do'), null]));
    expect(
      [
        for (final number in [2, 3, 4]) borrowers.areIn(listsWith(number)),
      ],
      [false, true, true],
    );
  });

  test('after one letter that is far too large, no other is unpacked', () {
    final file = fileWith([Uint8List((1 << 25) + 1), square]);
    expect(Borrowers(file).areIn(listsWith(3)), isFalse);
    final borrowers = Borrowers(file);
    expect(borrowers.areIn(listsWith(2)), isTrue);
    expect(borrowers.areIn(listsWith(3)), isTrue, reason: 'it counts as one without a look');
  });

  test('nor after very many that are damaged', () {
    const count = 40;
    final borrowers = Borrowers(fileWith([...List.filled(count, null), square]));
    for (var number = 2; number < count + 2; number++) {
      expect(borrowers.areIn(listsWith(number)), isTrue);
    }
    expect(borrowers.areIn(listsWith(count + 2)), isTrue);
  });
}
