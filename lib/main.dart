import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import 'core/app_info.dart';
import 'core/licences.dart';
import 'core/theme.dart';
import 'files/incoming_files.dart';
import 'files/open_with.dart';
import 'files/reading_memory.dart';
import 'files/recent_files.dart';
import 'files/share_folder.dart';
import 'home/icon_shortcuts.dart';
import 'words/dhivehi_frame.dart';
import 'words/words.dart';
import 'workspace/drop_cover.dart';
import 'workspace/workspace.dart';
import 'workspace/workspace_page.dart';

Future<void> main(List<String> arguments) async {
  WidgetsFlutterBinding.ensureInitialized();
  await pdfrxFlutterInitialize();
  registerLicences();
  unawaited(ShareFolder().tidy());
  try {
    // So that the first screen is in the language of the person.
    await readingMemory.settings();
  } on Object {
    // Then it follows the device.
  }
  runApp(
    PdfApp(
      workspace: Workspace(recentFiles: RecentFiles(memory: readingMemory)),
      incomingFiles: IncomingFiles(arguments: arguments),
      shortcut: IconShortcut.among(arguments),
    ),
  );
  // From the first frame on, [currentWords] are in the language of the person.
  await WidgetsBinding.instance.endOfFrame;
  unawaited(OpenWith.repair());
}

class PdfApp extends StatelessWidget {
  const PdfApp({super.key, required this.workspace, required this.incomingFiles, this.shortcut});

  final Workspace workspace;
  final IncomingFiles incomingFiles;
  final IconShortcut? shortcut;

  @override
  Widget build(BuildContext context) => ValueListenableBuilder(
    valueListenable: readingMemory.current,
    builder: (context, settings, _) => MaterialApp(
      // The tab of a browser shows the name of the file. See [WindowTitle].
      title: kIsWeb ? null : appName,
      theme: buildTheme(Brightness.light),
      darkTheme: buildTheme(Brightness.dark),
      // See [FileInSight]. Only Android gives something back, and with an id the first frame is empty until the system has
      // answered.
      restorationScopeId: !kIsWeb && defaultTargetPlatform == TargetPlatform.android ? 'app' : null,
      locale: settings.language?.locale,
      supportedLocales: Words.supportedLocales,
      localizationsDelegates: [Words.delegate, ...dhivehiFrame],
      builder: (context, child) {
        currentWords = context.words;
        return DropCover(isDragging: incomingFiles.isDragging, child: child!);
      },
      home: WorkspacePage(workspace: workspace, incomingFiles: incomingFiles, shortcut: shortcut),
    ),
  );
}
