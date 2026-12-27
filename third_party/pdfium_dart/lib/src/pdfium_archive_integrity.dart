import 'package:crypto/crypto.dart';

/// bblanchon/pdfium-binaries release downloaded by the build hook.
///
/// When bumping it, replace [pdfiumArchiveSha256] with the new release's
/// asset digests:
/// `gh api repos/bblanchon/pdfium-binaries/releases/tags/<release> --jq '.assets[] | "\(.name) \(.digest)"'`
const pdfiumRelease = 'chromium%2F8230';

/// SHA-256 of the `.tgz` assets of [pdfiumRelease] that the build hook can
/// download.
const pdfiumArchiveSha256 = <String, String>{
  'pdfium-android-arm.tgz':
      'f570c5c92f8e199fac362122dab1743e7178c1a4670d763ea22b2d504cd31363',
  'pdfium-android-arm64.tgz':
      'ed3c3ea004f2ebba30b1f9f3866a6fdf16895cf2be135a7d276441e10d07cae8',
  'pdfium-android-x64.tgz':
      '922abf8b534ad141235f4b8ae42281782b48d7d9d17fc6f91bd290949bc4f1a1',
  'pdfium-android-x86.tgz':
      '28afa957eee8ec41f97ea3cbe059daff761aca8adabe81f738189bd0c23367bd',
  'pdfium-linux-arm.tgz':
      'd72dc59fb48bda587ccbc72d3f90679350a46ec149fd08339be74943bf711b2c',
  'pdfium-linux-arm64.tgz':
      '2aa7b6864f8640a3d529ccbb9658c57c43a95eb311e0e6eafcf663dd44ae5842',
  'pdfium-linux-x64.tgz':
      'c6574db9540041abed514ec5ab51a764a281b9c36bee764b81397ac39ead63a8',
  'pdfium-linux-x86.tgz':
      '16d99b077976d95cbe22229cd459d6ed72df6605497473fa5ed72d0dc1e15f4d',
  'pdfium-mac-arm64.tgz':
      'ff40366e606f1e8fc60a1bc263794f386ec6ce0c891f714d87f2e7c38e324110',
  'pdfium-mac-x64.tgz':
      '2904d29403216a75542c0aa4e3a93854962f46d1ec5cbbc1dac4dd5a4c817a0d',
  'pdfium-win-arm64.tgz':
      '30d2aa5c8f29a75bb3cb4c722c41231b4c81eb0712125f1fc36a19d08e6d5fe9',
  'pdfium-win-x64.tgz':
      '87e9e231c61305fb571cd18e2fa19f9d95a2f3604bd2214a82153da9bfaebdfa',
  'pdfium-win-x86.tgz':
      'fe89d2aa48ffbe7bd5ae9e10dd20b5ed2551820ec940b06c080ff6699355ca00',
};

/// Throws unless [bytes] match the pinned digest of [archiveName].
void verifyPdfiumArchive(String archiveName, List<int> bytes) {
  final expected = pdfiumArchiveSha256[archiveName];
  if (expected == null) {
    throw StateError(
      'No pinned SHA-256 for PDFium $pdfiumRelease archive $archiveName.',
    );
  }
  final actual = sha256.convert(bytes).toString();
  if (actual != expected) {
    throw StateError(
      'SHA-256 mismatch for PDFium $pdfiumRelease archive $archiveName: expected $expected, got $actual.',
    );
  }
}
