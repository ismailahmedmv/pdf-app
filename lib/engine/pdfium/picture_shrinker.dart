import 'dart:math';
import 'dart:typed_data';

import 'package:image/image.dart' as img;

import 'open_pdf.dart';
import 'page_content.dart';
import 'pdfium_library.dart';
import 'picture_pdf.dart';
import 'saved_file.dart';

/// Dots per inch that pictures keep, and how closely the JPEG follows them.
const _levels = {
  'high': (dots: 200, jpeg: 85),
  'medium': (dots: 150, jpeg: 75),
  'low': (dots: 100, jpeg: 60),
};

/// Saves pictures again with fewer pixels, as JPEG.
///
/// The pages themselves stay as they are: only the pictures they point to are
/// swapped. A picture that several pages show is one object, and is swapped once.
Uint8List shrink(PdfiumLibrary pdfium, PdfSource source, String quality) {
  final level = _levels[quality]!;
  final (plain, locked) = using(OpenPdf.open(pdfium, source), (pdf) {
    if (pdf.isDynamicForm) {
      throw const EngineFailure('The pictures in this kind of form cannot be made smaller.');
    }
    final isLocked = pdfium.securityRevision(pdf.document) >= 0;
    return (SavedFile(pdf.save(withoutSecurity: true)), isLocked ? SavedFile(pdf.save()) : null);
  });
  final smaller = <int, _Smaller>{};
  for (final MapEntry(key: number, value: size) in _shownSizes(pdfium, plain).entries) {
    final picture = _Picture.read(plain, number);
    final result = picture == null ? null : _shrinkOne(pdfium, picture, size, level.dots, level.jpeg);
    if (result != null) smaller[number] = result;
  }
  final result = locked == null ? _swap(plain, smaller) : _swapLocked(pdfium, source, locked, smaller);
  // Saving anew always changes a few bytes, which is no reason for another copy.
  return result.length < source.bytes.length * 0.99 ? result : source.bytes;
}

/// A picture's new entry in the file, and its JPEG.
typedef _Smaller = ({Map<String, Object?> dictionary, Uint8List jpeg});

/// Width and height in points.
typedef _Size = ({double width, double height});

Uint8List _swap(SavedFile file, Map<int, _Smaller> smaller) {
  final writer = FileWriter();
  for (final number in file.numbers) {
    final picture = smaller[number];
    picture == null
        ? writer.addRaw(number, file.rawOf(number))
        : writer.add(number, picture.dictionary, picture.jpeg);
  }
  return writer.write(file.trailer);
}

/// Swaps pictures in a file with a password.
///
/// PDFium locks the new ones in a separate copy. How an object is locked can
/// depend on its number, so they keep the numbers they get there.
Uint8List _swapLocked(PdfiumLibrary pdfium, PdfSource source, SavedFile file, Map<int, _Smaller> smaller) {
  if (smaller.isEmpty) return _swap(file, const {});
  final copy = using(OpenPdf.open(pdfium, source), (pdf) {
    for (var i = pdf.pageCount - 1; i >= 0; i--) {
      pdfium.deletePage(pdf.document, i);
    }
    pdfium.closePage(pdfium.newPage(pdf.document, 0, 1, 1));
    pdf.withPage(0, (page) {
      for (final picture in smaller.values) {
        final image = pdfium.newImageObject(pdf.document);
        pdfium.insertObject(page, image);
        pdfium.withBytes(picture.jpeg, (data) => pdfium.loadJpeg(image, data, picture.jpeg.length));
      }
      writeContent(pdfium, page);
    });
    return SavedFile(pdf.save());
  });
  final last = file.numbers.reduce(max);
  final added = [
    for (final number in copy.numbers)
      if (number > last && _isPicture(copy[number])) number,
  ]..sort();
  if (added.length != smaller.length) throw const EngineFailure('The changed PDF could not be written.');

  final numbers = Map.fromIterables(smaller.keys, added);
  final writer = FileWriter();
  for (final number in file.numbers) {
    if (numbers.containsKey(number)) continue;
    final object = file[number];
    if (!pointsTo(object, numbers)) {
      writer.addRaw(number, file.rawOf(number));
    } else {
      final isStream = object is Map && object.containsKey('Length');
      writer.add(number, redirect(object, numbers), isStream ? file.streamOf(number) : null);
    }
  }
  numbers.forEach((old, number) {
    final jpeg = copy.streamOf(number);
    writer.add(number, {...smaller[old]!.dictionary, 'Length': '${jpeg.length}'}, jpeg);
  });
  return writer.write(file.trailer);
}

bool _isPicture(Object? object) => object is Map && object['Subtype'] == '/Image';

/// How large each picture is shown, at its largest. Leaves out those that are
/// also shown in another way than straight on a page, as in a note.
///
/// PDFium does not say which picture of the file it finds on a page. So it gets
/// a copy in which each picture is an empty one, with its number as its height.
/// That also makes looking at the pages quick.
Map<int, _Size> _shownSizes(PdfiumLibrary pdfium, SavedFile file) {
  const width = 1000003;
  final writer = FileWriter();
  final elsewhere = <int>{};
  var pointsPerUnit = 1.0;
  var hasPictures = false;
  for (final number in file.numbers) {
    final object = file[number];
    if (_isPicture(object)) {
      hasPictures = true;
      writer.add(number, {
        'Type': '/XObject',
        'Subtype': '/Image',
        'Width': '$width',
        'Height': '$number',
        'ColorSpace': '/DeviceGray',
        'BitsPerComponent': '8',
        'Length': '0',
      }, Uint8List(0));
    } else {
      writer.addRaw(number, file.rawOf(number));
    }
    for (final map in _mapsIn(object)) {
      if (_exchangesColours(file, map)) return const {};
      for (final MapEntry(:key, :value) in map.entries) {
        if (_otherUses.contains(key)) file.findNeeded(value, elsewhere);
        if (key == 'UserUnit') pointsPerUnit = max(pointsPerUnit, double.tryParse('$value') ?? 1);
      }
    }
  }
  final sizes = <int, _Size>{};
  if (!hasPictures) return sizes;

  void look(int object, List<double> outer) {
    const picture = 3, form = 5;
    final type = pdfium.objectType(object);
    if (type != picture && type != form) return;
    final matrix = pdfium.withMemory(24, (matrix) {
      pdfium.objectMatrix(object, matrix);
      return _multiply(pdfium.readFloats(matrix, 4), outer);
    });
    if (type == form) {
      for (var i = 0; i < pdfium.formObjectCount(object); i++) {
        look(pdfium.formObjectAt(object, i), matrix);
      }
      return;
    }
    final [foundWidth, number] = pdfium.withMemory(8, (size) {
      pdfium.imageSize(object, size, size + 4);
      return Uint8List.fromList(pdfium.view(size, 8)).buffer.asUint32List();
    });
    if (foundWidth != width || elsewhere.contains(number)) return;
    final [a, b, c, d] = matrix;
    final (width: before, :height) = sizes[number] ?? (width: 0.0, height: 0.0);
    sizes[number] = (width: max(before, sqrt(a * a + b * b)), height: max(height, sqrt(c * c + d * d)));
  }

  using(OpenPdf.open(pdfium, PdfSource(writer.write(file.trailer), null)), (pdf) {
    for (var index = 0; index < pdf.pageCount; index++) {
      pdf.withPage(index, (page) {
        for (var i = 0; i < pdfium.objectCount(page); i++) {
          look(pdfium.objectAt(page, i), [pointsPerUnit, 0, 0, pointsPerUnit]);
        }
      });
    }
  });
  return sizes;
}

/// Entries that lead to pictures whose size on the page is not known here:
/// notes and buttons, fonts, patterns, masks, and small previews.
const _otherUses = {'AP', 'MK', 'Font', 'Pattern', 'SMask', 'Mask', 'Alternates', 'Thumb'};

/// Whether pages can be told to exchange colours by a table. Numbers that are
/// close together may then stand for very different colours, so that the small
/// faults of a JPEG become large ones.
///
/// A mask, which has an entry G, uses the same entry for its own strength only.
bool _exchangesColours(SavedFile file, Map<String, Object?> state) =>
    !state.containsKey('G') &&
    ['TR', 'TR2'].any((key) {
      final table = file.follow(state[key]);
      return table is List || table is Map && table.containsKey('FunctionType');
    });

/// Every dictionary inside [value], and [value] itself if it is one.
Iterable<Map<String, Object?>> _mapsIn(Object? value) sync* {
  if (value is Map<String, Object?>) {
    yield value;
    yield* value.values.expand(_mapsIn);
  } else if (value is List) {
    yield* value.expand(_mapsIn);
  }
}

/// The parts of two matrices that turn and scale, without the move.
List<double> _multiply(List<double> inner, List<double> outer) {
  final [a, b, c, d] = inner;
  final [e, f, g, h] = outer;
  return [a * e + b * g, a * f + b * h, c * e + d * g, c * f + d * h];
}

/// A picture that can be stored as a JPEG without looking different.
class _Picture {
  _Picture._(this.file, this.number, this.dictionary, this.width, this.height, {required this.isGrey});

  /// Null for pictures to leave alone:
  ///
  /// - with only a few colours, as in black-and-white scans and many drawings:
  ///   these are small already, and JPEG smears their edges;
  /// - with one colour that stands for clear, which JPEG would change;
  /// - with colours made for printing, which a JPEG made here cannot hold.
  static _Picture? read(SavedFile file, int number) {
    final dictionary = file[number]! as Map<String, Object?>;
    Object? entry(String key) => file.follow(dictionary[key]);
    int size(String key) => int.tryParse('${entry(key)}') ?? 0;

    if (entry('ImageMask') == 'true' || dictionary.containsKey('Mask') || dictionary.containsKey('F')) {
      return null;
    }
    // A mask of this kind has to keep the size of its picture.
    final mask = entry('SMask');
    if (mask is Map && mask.containsKey('Matte') || size('SMaskInData') != 0) return null;
    final isGrey = switch (entry('ColorSpace')) {
      '/DeviceGray' => true,
      '/DeviceRGB' || ['/CalRGB', _] => false,
      ['/ICCBased', final Ref profile] => switch (file[profile.number]) {
        {'N': '1'} => true,
        {'N': '3'} => false,
        _ => null,
      },
      _ => null,
    };
    // Larger ones may not fit in the memory of a phone.
    const mostPixels = 60000000;
    final width = size('Width'), height = size('Height');
    if (isGrey == null || width <= 0 || height <= 0 || width * height > mostPixels) return null;
    final picture = _Picture._(file, number, dictionary, width, height, isGrey: isGrey);
    // Such a picture says itself how it is stored, and other entries do not count.
    if (picture._isStoredAs('/JPXDecode')) return dictionary.containsKey('Decode') ? null : picture;
    return const [8, 16].contains(size('BitsPerComponent')) ? picture : null;
  }

  final SavedFile file;
  final int number;
  final Map<String, Object?> dictionary;
  final int width;
  final int height;
  final bool isGrey;

  bool get hasMask => dictionary.containsKey('SMask');

  /// Whether it is stored exactly, as drawings and screenshots mostly are.
  bool get isExact => !_isStoredAs('/DCTDecode') && !_isStoredAs('/JPXDecode');

  bool _isStoredAs(String name) {
    final filter = file.follow(dictionary['Filter']);
    return filter == name || filter is List && filter.contains(name);
  }

  /// A file whose only page is this picture.
  ///
  /// Colours come out as the plain numbers in the picture, so that they can go
  /// back with the same colour profile. JPEGs made here always have three
  /// colours, so grey ones cannot keep theirs, and PDFium applies it.
  Uint8List asFile({required bool withMask}) {
    final stream = file.streamOf(number);
    final picture = {
      for (final key in ['Width', 'Height', 'BitsPerComponent', 'Filter', 'DecodeParms'])
        key: ?dictionary[key],
      'Type': '/XObject',
      'Subtype': '/Image',
      'Length': '${stream.length}',
      'ColorSpace': isGrey ? dictionary['ColorSpace'] : '/DeviceRGB',
      if (isGrey) 'Decode': ?dictionary['Decode'],
      if (withMask) 'SMask': ?dictionary['SMask'],
    };
    final needed = {number};
    file.findNeeded(picture, needed);
    final catalog = needed.reduce(max) + 1;
    final pages = catalog + 1, page = catalog + 2, content = catalog + 3;
    final drawing = Uint8List.fromList('/P Do'.codeUnits);
    final writer = FileWriter()
      ..add(catalog, {'Type': '/Catalog', 'Pages': Ref(pages)})
      ..add(pages, {
        'Type': '/Pages',
        'Count': '1',
        'Kids': [Ref(page)],
      })
      ..add(page, {
        'Type': '/Page',
        'Parent': Ref(pages),
        'MediaBox': ['0', '0', '1', '1'],
        'Contents': Ref(content),
        'Resources': {
          'XObject': {'P': Ref(number)},
        },
      })
      ..add(content, {'Length': '${drawing.length}'}, drawing);
    for (final other in needed) {
      if (other != number) writer.addRaw(other, file.rawOf(other));
    }
    writer.add(number, picture, stream);
    return writer.write({'Root': Ref(catalog)});
  }

  _Smaller swapped(int width, int height, Uint8List jpeg) => (
    dictionary: {
      'Type': '/XObject',
      'Subtype': '/Image',
      'Width': '$width',
      'Height': '$height',
      'BitsPerComponent': '8',
      'ColorSpace': isGrey ? '/DeviceRGB' : dictionary['ColorSpace'],
      'Filter': '/DCTDecode',
      'Length': '${jpeg.length}',
      if (!isGrey) 'Decode': ?dictionary['Decode'],
      for (final key in ['Intent', 'Interpolate', 'SMask', 'OC', 'StructParent', 'Metadata'])
        key: ?dictionary[key],
    },
    jpeg: jpeg,
  );
}

/// Null when the picture would not get much smaller, or cannot be drawn.
_Smaller? _shrinkOne(PdfiumLibrary pdfium, _Picture picture, _Size shown, int dots, int quality) {
  final before = picture.file.streamOf(picture.number).length;
  // The tables of a JPEG alone take 600 bytes.
  if (before < 3000) return null;
  const pointsPerInch = 72;
  final scale = max(shown.width / picture.width, shown.height / picture.height) * dots / pointsPerInch;
  if (!(scale > 0)) return null;
  // Taking out only a few pixels costs sharpness and gains little.
  final isLarge = scale < 0.8;
  final width = isLarge ? max(1, (picture.width * scale).round()) : picture.width;
  final height = isLarge ? max(1, (picture.height * scale).round()) : picture.height;

  // Drawn pixels take four bytes each, here and in PDFium. Pictures with a mask are drawn whole.
  const mostDrawn = 25000000;
  if ((picture.hasMask ? picture.width * picture.height : width * height) > mostDrawn) return null;
  final pixels = _draw(pdfium, picture, width, height);
  if (pixels == null) return null;
  final chroma = isLarge ? img.JpegChroma.yuv420 : img.JpegChroma.yuv444;
  final jpeg = encodeJpeg(pixels, quality: quality, chroma: chroma);
  // Each time a picture is stored as JPEG it loses a little, so it has to be
  // worth it. Drawings lose the most, and are small when stored exactly.
  if (jpeg.length > before * (picture.isExact ? 0.35 : 0.8)) return null;
  return picture.swapped(width, height, jpeg);
}

/// The picture without its mask, in the given size. Null when PDFium cannot draw it.
Picture? _draw(PdfiumLibrary pdfium, _Picture picture, int width, int height) {
  if (picture.hasMask) {
    final whole = _drawFile(pdfium, picture.asFile(withMask: true), picture.width, picture.height);
    if (!_isSolid(whole)) {
      if (!_spreadColours(whole)) return null;
      return width == whole.width && height == whole.height ? whole : _scale(pdfium, whole, width, height);
    }
  }
  final result = _drawFile(pdfium, picture.asFile(withMask: false), width, height);
  return _isSolid(result) ? result : null;
}

Picture _drawFile(PdfiumLibrary pdfium, Uint8List file, int width, int height) => using(
  OpenPdf.open(pdfium, PdfSource(file, null)),
  (pdf) => pdf.withPage(0, (page) => _drawClear(pdfium, page, width, height)),
);

Picture _scale(PdfiumLibrary pdfium, Picture picture, int width, int height) =>
    using(OpenPdf.empty(pdfium), (pdf) {
      pdfium.closePage(pdfium.newPage(pdf.document, 0, 1, 1));
      return pdf.withPage(0, (page) {
        insertPicture(pdf, page, picture, const [1, 0, 0, 1, 0, 0]);
        return _drawClear(pdfium, page, width, height);
      });
    });

/// Draws a page on nothing, so that what the page leaves open stays clear.
Picture _drawClear(PdfiumLibrary pdfium, int page, int width, int height) {
  const bgra = 4;
  final size = width * height * 4;
  return pdfium.withMemory(size, (address) {
    final bitmap = pdfium.newBitmap(width, height, bgra, address, width * 4);
    if (bitmap == 0) throw const EngineFailure('There is not enough memory.');
    try {
      pdfium.renderPage(bitmap, page, 0, 0, width, height, 0, 0);
    } finally {
      pdfium.destroyBitmap(bitmap);
    }
    final pixels = Uint8List.fromList(pdfium.view(address, size));
    for (var i = 0; i < size; i += 4) {
      final blue = pixels[i];
      pixels[i] = pixels[i + 2];
      pixels[i + 2] = blue;
    }
    return Picture(pixels, width, height);
  });
}

bool _isSolid(Picture picture) {
  final pixels = picture.pixels;
  for (var i = 3; i < pixels.length; i += 4) {
    if (pixels[i] != 255) return false;
  }
  return true;
}

/// Makes a picture solid, and gives the parts that were clear the colour next
/// to them. They often are black, which would darken the edges when scaling.
///
/// Returns false when all of it is clear.
bool _spreadColours(Picture picture) {
  final Picture(:pixels, :width, :height) = picture;
  final colours = Uint32List.sublistView(pixels);
  bool isClear(int i) => pixels[i * 4 + 3] == 0;
  int? last;
  for (var row = 0; row < colours.length; row += width) {
    var first = row;
    while (first < row + width && isClear(first)) {
      first++;
    }
    if (first == row + width) {
      if (last != null) colours.setRange(row, row + width, colours, last);
      continue;
    }
    colours.fillRange(row, first, colours[first]);
    for (var i = first + 1; i < row + width; i++) {
      if (isClear(i)) colours[i] = colours[i - 1];
    }
    if (last == null) {
      for (var above = 0; above < row; above += width) {
        colours.setRange(above, above + width, colours, row);
      }
    }
    last = row;
  }
  for (var i = 3; i < pixels.length; i += 4) {
    pixels[i] = 255;
  }
  return last != null;
}
