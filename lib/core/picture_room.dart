import 'dart:convert';
import 'dart:math';
import 'dart:typed_data';
import 'dart:ui' as ui;

import 'free_memory.dart';

/// A picture needs more memory than this device can give.
class PictureTooLarge implements Exception {
  const PictureTooLarge();
}

/// Unpacks a picture file no larger than [longestSide], and upright, because Flutter applies the orientation stored in
/// photos. Throws a [PictureTooLarge] when that needs too much memory, and something else when it is no picture.
Future<ui.Image> unpackPicture(Uint8List bytes, {required int longestSide}) async {
  void check(int width, int height) {
    if (!hasRoomForPicture(bytes, width, height)) throw const PictureTooLarge();
  }

  if (sizeOfPhonePhoto(bytes) case (:final width, :final height)?) check(width, height);
  final buffer = await ui.ImmutableBuffer.fromUint8List(bytes);
  final codec = await ui.instantiateImageCodecWithSize(
    buffer,
    getTargetSize: (width, height) {
      check(width, height);
      final scale = min(1.0, longestSide / max(width, height));
      return ui.TargetImageSize(
        width: max(1, (width * scale).round()),
        height: max(1, (height * scale).round()),
      );
    },
  );
  try {
    return (await codec.getNextFrame()).image;
  } finally {
    codec.dispose();
  }
}

/// Whether the undecoded [picture] of [width] by [height] pixels can be unpacked. A small file can hold a picture that
/// takes gigabytes, and Android stops an app that uses so much.
bool hasRoomForPicture(Uint8List picture, int width, int height) {
  final pixels = width * height;
  // At an eighth of its size or little more, so that also photos of 200 million pixels need little.
  if (_isReadInRows(picture)) return hasFreeMemory(pixels ~/ 16);
  // The largest photos that phones make. The camera's noise alone makes such a file large, a drawn trap is tiny.
  if (pixels > 210e6 || pixels > max(100e6, picture.length * 100)) return false;
  // Android holds the photos that it unpacks itself twice for a moment.
  return hasFreeMemory(pixels * (_isPhotoOfPhone(picture) ? 8 : 4));
}

/// Whether [picture] is a JPEG with all colours in one go, from the top down, as cameras write it. Only that is made
/// smaller while it is read. Others are held in memory as a whole first.
bool _isReadInRows(Uint8List picture) {
  if (picture.length < 4 || picture[0] != 0xff || picture[1] != 0xd8) return false;
  int? colours;
  for (var at = 2; at + 9 < picture.length && picture[at] == 0xff;) {
    switch (picture[at + 1]) {
      // The size, and how many colours there are.
      case 0xc0 || 0xc1:
        colours = picture[at + 9];
      // The picture itself, with how many of them come together.
      case 0xda:
        return picture[at + 4] == colours;
    }
    at += 2 + (picture[at + 2] << 8 | picture[at + 3]);
  }
  return false;
}

/// HEIC and AVIF, which only the system can unpack.
bool _isPhotoOfPhone(Uint8List picture) =>
    picture.length > 8 && latin1.decode(Uint8List.sublistView(picture, 4, 8)) == 'ftyp';

/// What HEIC and AVIF photos say about their size, or null for others. Android unpacks them before it tells how large
/// they are.
({int width, int height})? sizeOfPhonePhoto(Uint8List picture) {
  if (!_isPhotoOfPhone(picture)) return null;
  // A part of 20 bytes with its name and its version, and then the size. A photo is made of tiles that have one too.
  const start = [0, 0, 0, 20, 0x69, 0x73, 0x70, 0x65, 0, 0, 0, 0];
  final data = ByteData.sublistView(picture);
  ({int width, int height})? largest;
  for (var at = 0; at + 20 <= picture.length; at++) {
    if (picture[at + 4] != start[4]) continue;
    if (Iterable<int>.generate(start.length).any((i) => picture[at + i] != start[i])) continue;
    final size = (width: data.getUint32(at + 12), height: data.getUint32(at + 16));
    if (largest == null || size.width * size.height > largest.width * largest.height) largest = size;
  }
  return largest;
}
