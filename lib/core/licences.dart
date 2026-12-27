import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';

/// Adds what is in the app without being a Dart package to the page with all licences. Flutter adds the packages.
///
/// Each folder in `assets/licences` is for one part of the app, or for the package that brings it.
void registerLicences() => LicenseRegistry.addLicense(() async* {
  Future<String> read(String asset) => rootBundle.loadString(asset, cache: false);
  yield LicenseEntryWithLineBreaks([
    'Noto Sans Thaana',
    'Noto Sans Arabic',
    'Dancing Script',
  ], await read('assets/fonts/OFL.txt'));
  const folder = 'assets/licences/';
  final assets = await AssetManifest.loadFromAssetBundle(rootBundle);
  for (final asset in assets.listAssets().where((asset) => asset.startsWith(folder))) {
    final [part, file] = asset.substring(folder.length).split('/');
    // Many of the texts do not say what they are for, but the names of their files do.
    yield LicenseEntryWithLineBreaks([part], '$file\n\n${await read(asset)}');
  }
});
