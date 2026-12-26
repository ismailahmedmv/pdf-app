import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import 'core/app_info.dart';
import 'core/theme.dart';
import 'files/incoming_files.dart';
import 'files/reading_memory.dart';
import 'files/recent_files.dart';
import 'home/home_page.dart';

Future<void> main(List<String> arguments) async {
  WidgetsFlutterBinding.ensureInitialized();
  await pdfrxFlutterInitialize();
  _registerFontLicences();
  runApp(
    PdfApp(
      recentFiles: RecentFiles(memory: readingMemory),
      incomingFiles: IncomingFiles(arguments: arguments),
    ),
  );
}

class PdfApp extends StatelessWidget {
  const PdfApp({super.key, required this.recentFiles, required this.incomingFiles});

  final RecentFiles recentFiles;
  final IncomingFiles incomingFiles;

  @override
  Widget build(BuildContext context) => MaterialApp(
    title: appName,
    theme: buildTheme(Brightness.light),
    darkTheme: buildTheme(Brightness.dark),
    home: HomePage(recentFiles: recentFiles, incomingFiles: incomingFiles),
  );
}

void _registerFontLicences() => LicenseRegistry.addLicense(() async* {
  yield LicenseEntryWithLineBreaks([
    'Noto Sans Thaana',
    'Noto Sans Arabic',
    'Dancing Script',
  ], await rootBundle.loadString('assets/fonts/OFL.txt'));
});
