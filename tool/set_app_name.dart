// Changes the app's name everywhere it is shown, on all systems:
//
//   dart run tool/set_app_name.dart "New Name"
//
// Identifiers (pdf_app, io.github...) are not touched, because changing those
// makes stores and devices treat the app as a different one.
import 'dart:io';

/// Each pattern finds the present name, whatever it is, as its second group.
class NamePlace {
  const NamePlace(this.path, this.pattern, {this.count = 1});

  final String path;
  final String pattern;

  /// How many times the name must be found. Anything else means the file changed shape.
  final int count;
}

const _macProject = 'macos/Runner.xcodeproj';

const namePlaces = [
  NamePlace('README.md', r'^(# )(.+)()$'),
  NamePlace('lib/core/app_info.dart', r"(const appName = ')([^']*)(')"),
  NamePlace('android/app/src/main/AndroidManifest.xml', r'(android:label=")([^"]*)(")'),
  NamePlace('ios/Runner/Info.plist', r'(<key>CFBundleDisplayName</key>\s*<string>)([^<]*)(</string>)'),
  NamePlace('ios/Runner/Info.plist', r'(<key>CFBundleName</key>\s*<string>)([^<]*)(</string>)'),
  NamePlace('macos/Runner/Configs/AppInfo.xcconfig', r'^(PRODUCT_NAME = )(.*)()$'),
  NamePlace('$_macProject/project.pbxproj', r'(/\* )([^*/]+)(\.app \*/)', count: 3),
  NamePlace('$_macProject/project.pbxproj', r'(path = ")([^"/]+)(\.app")'),
  NamePlace('$_macProject/project.pbxproj', r'(BUILT_PRODUCTS_DIR\)/)([^/"]+)(\.app/)', count: 3),
  NamePlace('$_macProject/project.pbxproj', r'(EXECUTABLE_FOLDER_PATH\)/)([^/"]+)(";)', count: 3),
  NamePlace(
    '$_macProject/xcshareddata/xcschemes/Runner.xcscheme',
    r'(BuildableName = ")([^"]+)(\.app")',
    count: 5,
  ),
  NamePlace('linux/runner/my_application.cc', r'(gtk_window_set_title\(window, ")([^"]*)(")'),
  // Not the names of the shortcuts below it.
  NamePlace(
    'linux/packaging/io.github.ismailahmedmv.pdfapp.desktop',
    r'(\[Desktop Entry\]\nType=Application\nName=)(.*)()$',
  ),
  NamePlace('windows/runner/main.cpp', r'(window\.Create\(L")([^"]*)(")'),
  NamePlace('windows/runner/Runner.rc', r'(VALUE "FileDescription", ")([^"]*)(")'),
  NamePlace('windows/runner/Runner.rc', r'(VALUE "ProductName", ")([^"]*)(")'),
  NamePlace('web/index.html', r'(<title>)([^<]*)(</title>)'),
  NamePlace('web/index.html', r'(name="apple-mobile-web-app-title" content=")([^"]*)(")'),
  NamePlace('web/manifest.json', r'("name": ")([^"]*)(")'),
  NamePlace('web/manifest.json', r'("short_name": ")([^"]*)(")'),
];

/// Letters, digits and simple signs only, so the name needs no special
/// treatment in any of the file types and is a valid file name on every system.
final _allowedName = RegExp(r'^[A-Za-z0-9]([A-Za-z0-9 .+-]{0,28}[A-Za-z0-9+])?$');

/// Throws a [FormatException] and changes nothing when the name is not allowed
/// or a file does not look as expected.
void setAppName(String name, {String root = '.'}) {
  if (!_allowedName.hasMatch(name)) {
    throw const FormatException(
      'Use up to 30 English letters, digits, spaces and . + - signs, starting and ending with a letter or digit.',
    );
  }
  final contents = <String, String>{};
  for (final place in namePlaces) {
    final text = contents[place.path] ??= File('$root/${place.path}').readAsStringSync();
    final pattern = RegExp(place.pattern, multiLine: true);
    final found = pattern.allMatches(text).length;
    if (found != place.count) {
      throw FormatException('${place.path}: expected ${place.count} of ${place.pattern}, found $found.');
    }
    contents[place.path] = text.replaceAllMapped(pattern, (match) => '${match[1]}$name${match[3]}');
  }
  contents.forEach((path, text) => File('$root/$path').writeAsStringSync(text));
}

void main(List<String> arguments) {
  if (arguments.length != 1) {
    stderr.writeln('Usage: dart run tool/set_app_name.dart "New Name"');
    exit(64);
  }
  try {
    setAppName(arguments.single);
  } on FormatException catch (error) {
    stderr.writeln('Nothing was changed. ${error.message}');
    exit(65);
  } on FileSystemException catch (error) {
    stderr.writeln('Could not change every file. $error');
    exit(74);
  }
  stdout.writeln('The app is now called "${arguments.single}" on all systems.');
}
