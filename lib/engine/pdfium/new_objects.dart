import 'dart:convert';
import 'dart:math';
import 'dart:typed_data';

import 'open_pdf.dart';
import 'page_content.dart';
import 'page_pieces.dart';
import 'page_stream.dart';
import 'pdfium_library.dart';
import 'saved_file.dart';

/// New streams get their numbers last, because a locked file gives them. Until then, [Ref]s to them are negative.
class NewObjects {
  final streams = <({Map<String, Object?> dictionary, Uint8List bytes})>[];
  final changed = <int, Object?>{};

  Ref add(Map<String, Object?> dictionary, Uint8List bytes) {
    streams.add((dictionary: dictionary, bytes: deflate(bytes)));
    return Ref(-streams.length);
  }
}

Ref addPicture(NewObjects work, Picture picture) {
  final Picture(:pixels, :width, :height) = picture;
  if (width <= 0 || height <= 0 || pixels.length != width * height * 4) {
    throw const EngineFailure.unexpected('The picture is not valid.');
  }
  final colors = Uint8List(width * height * 3), strengths = Uint8List(width * height);
  for (var i = 0; i < strengths.length; i++) {
    colors[i * 3] = pixels[i * 4];
    colors[i * 3 + 1] = pixels[i * 4 + 1];
    colors[i * 3 + 2] = pixels[i * 4 + 2];
    strengths[i] = pixels[i * 4 + 3];
  }
  final mask = strengths.any((strength) => strength < 255)
      ? work.add(pictureFacts(width, height, '/DeviceGray'), strengths)
      : null;
  return work.add({...pictureFacts(width, height, '/DeviceRGB'), 'SMask': ?mask}, colors);
}

Map<String, Object?> pictureFacts(int width, int height, String colorSpace) => {
  'Type': '/XObject',
  'Subtype': '/Image',
  'Width': '$width',
  'Height': '$height',
  'BitsPerComponent': '8',
  'ColorSpace': colorSpace,
};

typedef NewStreams = List<({Map<String, Object?> dictionary, Uint8List bytes})>;

/// The numbers and contents of the new streams.
typedef NewPlaces = List<({int number, Uint8List bytes, Object filter})>;

NewPlaces numberNew(SavedFile file, NewStreams streams) {
  final first = file.numbers.reduce(max) + 1;
  return [
    for (final (i, stream) in streams.indexed)
      (number: first + i, bytes: stream.bytes, filter: '/FlateDecode'),
  ];
}

/// Lets PDFium lock the new streams, in a separate copy. How that is done can depend on the number of a stream, so they
/// keep the ones they get there.
///
/// The only stream with free contents that PDFium can make is the look of a note, and it holds text. So they travel
/// as hex digits. PDFium packs those again.
NewPlaces lockNew(PdfiumLibrary pdfium, PdfSource source, SavedFile file, NewStreams streams) {
  // Without any, the page below would have no list of notes.
  if (streams.isEmpty) return const [];
  return using(OpenPdf.open(pdfium, source), (pdf) {
    const stamp = 13;
    for (var i = pdf.pageCount - 1; i >= 0; i--) {
      pdfium.deletePage(pdf.document, i);
    }
    pdfium.closePage(pdfium.newPage(pdf.document, 0, 1, 1));
    pdf.withPage(0, (page) {
      for (final stream in streams) {
        final note = pdfium.newAnnotation(page, stamp);
        if (note == 0) throw const EngineFailure(PdfEditReason.notWritten);
        try {
          // A note of no size cannot have a look.
          final isSet =
              pdfium.withFloats([0, 1, 1, 0], (rect) => pdfium.setAnnotationRect(note, rect)) != 0 &&
              pdfium.withUtf16(_asHex(stream.bytes), (text) => pdfium.setAnnotationLook(note, text)) != 0;
          if (!isSet) throw const EngineFailure(PdfEditReason.notWritten);
        } finally {
          pdfium.closeAnnotation(note);
        }
      }
    });
    final copy = SavedFile(pdf.save());
    final page = copy[pageNumbers(copy).first]! as Map;
    final notes = copy.follow(page['Annots'])! as List;
    final taken = file.numbers.toSet();
    final places = [
      for (final note in notes)
        if (copy.follow((copy.follow(note)! as Map)['AP']) case {'N': Ref(:final number)}
            when !taken.contains(number))
          _locked(copy, number),
    ];
    if (places.length != streams.length) throw const EngineFailure(PdfEditReason.notWritten);
    return places;
  });
}

({int number, Uint8List bytes, Object filter}) _locked(SavedFile copy, int number) {
  final filter = copy.follow((copy[number]! as Map)['Filter']);
  return (
    number: number,
    bytes: copy.streamOf(number),
    filter: [if (filter is List) ...filter else ?filter, '/ASCIIHexDecode', '/FlateDecode'],
  );
}

String _asHex(Uint8List bytes) {
  const digits = '0123456789ABCDEF';
  final result = Uint8List(bytes.length * 2);
  for (var i = 0; i < bytes.length; i++) {
    result[i * 2] = digits.codeUnitAt(bytes[i] >> 4);
    result[i * 2 + 1] = digits.codeUnitAt(bytes[i] & 0xf);
  }
  return latin1.decode(result);
}

/// Everything that is still needed, so that what was taken out is not left in the file.
Uint8List writeChanged(SavedFile file, NewObjects work, NewPlaces places) {
  final numbers = {for (final (i, place) in places.indexed) -i - 1: place.number};
  final changed = <int, Object?>{
    for (final MapEntry(key: number, value: object) in work.changed.entries)
      number: redirect(object, numbers),
  };
  final added = {
    for (final (i, place) in places.indexed)
      place.number: {
        ...redirect(work.streams[i].dictionary, numbers)! as Map<String, Object?>,
        'Filter': place.filter,
        'Length': '${place.bytes.length}',
      },
  };
  final writer = FileWriter();
  final seen = <int>{};
  final waiting = <Object?>[file.trailer];
  while (waiting.isNotEmpty) {
    final next = waiting.removeLast();
    if (next is Map) {
      waiting.addAll(next.values);
    } else if (next is List) {
      waiting.addAll(next);
    } else if (next is Ref && seen.add(next.number)) {
      final number = next.number;
      waiting.add(added[number] ?? (changed.containsKey(number) ? changed[number] : file[number]));
    }
  }
  for (final number in file.numbers) {
    if (!seen.contains(number)) continue;
    changed.containsKey(number)
        ? writer.add(number, changed[number])
        : writer.addRaw(number, file.rawOf(number));
  }
  for (final (:number, :bytes, filter: _) in places) {
    if (seen.contains(number)) writer.add(number, added[number], bytes);
  }
  return writer.write(file.trailer);
}

/// Whether [value] itself has a string in it, which in a locked file can only be read where it is.
bool holdsText(Object? value) => switch (value) {
  final Map<Object?, Object?> map => map.values.any(holdsText),
  final List<Object?> list => list.any(holdsText),
  final String text => text.startsWith('(') || text.startsWith('<'),
  _ => false,
};
