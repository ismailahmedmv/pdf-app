// Measures how fast the real app is with very large files. It is not part of the try-out on GitHub. Before a release:
//
//   flutter test integration_test/speed.dart -d <device>
//
// The numbers are printed on lines that start with SPEED. Compare them only with those of the same device and version of
// Flutter, because this is a slower build than the one that people get.
import 'dart:convert';
import 'dart:io';
import 'dart:math';
import 'dart:typed_data';

import 'package:flutter/scheduler.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:integration_test/integration_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/engine/editor_provider.dart';
import 'package:pdf_app/engine/pdf_editor.dart';
import 'package:pdf_app/files/file_service.dart';
import 'package:pdf_app/files/incoming_files.dart';
import 'package:pdf_app/files/reading_memory.dart';
import 'package:pdf_app/files/recent_files.dart';
import 'package:pdf_app/main.dart';
import 'package:pdf_app/workspace/file_controller.dart';
import 'package:pdf_app/workspace/workspace.dart';
import 'package:pdfrx/pdfrx.dart';

import '../test/reader/memory_storage.dart';

void main() {
  IntegrationTestWidgetsFlutterBinding.ensureInitialized();
  setUpAll(pdfrxFlutterInitialize);

  for (final (name, pages, pictureSize) in [
    ('1000 pages', 1000, 0),
    // Pictures of 3 MB each that cannot be packed.
    ('300 MB', 100, 1000),
  ]) {
    testWidgets(name, (tester) async {
      final file = PdfFile(name: 'large.pdf', bytes: _largeFile(pages, pictureSize));
      void tell(String what, Object value) =>
          // ignore: avoid_print
          print('SPEED ${Platform.operatingSystem}, $name, $what: $value');
      tell('size in MB', (file.bytes.length / 1e6).round());
      fileService = _Files(file);
      // The file is the same each time, so the app would go on where the last run stopped.
      readingMemory = ReadingMemory(storage: MemoryStorage());
      final folder = Directory.systemTemp.createTempSync('speed');
      addTearDown(() => folder.deleteSync(recursive: true));

      Future<int> time(Future<bool> Function() isDone) async {
        final watch = Stopwatch()..start();
        while (!await isDone()) {
          if (watch.elapsed > const Duration(minutes: 1)) fail('Not done after a minute.');
          await tester.pump(const Duration(milliseconds: 10));
        }
        return watch.elapsedMilliseconds;
      }

      final start = Stopwatch()..start();
      await tester.pumpWidget(
        PdfApp(
          workspace: Workspace(recentFiles: RecentFiles(directory: folder)),
          incomingFiles: IncomingFiles(arguments: const []),
        ),
      );
      await time(() async => find.text('Open a PDF').hitTestable().evaluate().isNotEmpty);
      tell('home screen in ms', start.elapsedMilliseconds);

      await tester.tap(find.text('Open a PDF').hitTestable().first);
      bool shows(int page) => find.bySemanticsLabel(RegExp('^Page $page of $pages')).evaluate().isNotEmpty;
      ReaderActions? reader;
      final opening = await time(() async {
        final scope = find.byType(FileScope).evaluate().lastOrNull?.widget as FileScope?;
        reader = scope?.controller.reader;
        // Only a page that is laid out has a size in percent.
        return shows(1) && reader?.pages.percent != null;
      });
      tell('open in ms', opening);
      reader!.pages.goToPage(pages);
      tell('go to the last page in ms', await time(() async => shows(pages)));
      reader!.pages.goToPage(1);
      await time(() async => shows(1));

      final frames = <FrameTiming>[];
      void note(List<FrameTiming> timings) => frames.addAll(timings);
      SchedulerBinding.instance.addTimingsCallback(note);
      final viewer = find.byType(PdfViewer).first;
      for (var i = 0; i < 10; i++) {
        await tester.timedDrag(viewer, const Offset(0, -400), const Duration(milliseconds: 300));
      }
      // They come in groups, up to a second later.
      await time(() async => frames.length > 20);
      SchedulerBinding.instance.removeTimingsCallback(note);
      final spans = [for (final frame in frames) frame.totalSpan.inMilliseconds]..sort();
      tell(
        'slow frames while scrolling, over 32 ms',
        '${spans.where((ms) => ms > 32).length} of ${spans.length}',
      );
      tell('slowest frame in ms', spans.last);

      final save = Stopwatch()..start();
      final turned = await pdfEditor.arrange(
        sources: [file],
        pages: [
          for (var page = 0; page < pages; page++)
            PagePick(source: 0, page: page, quarterTurns: page == 0 ? 1 : 0),
        ],
      );
      tell('turn a page in ms', save.elapsedMilliseconds);
      expect((await pdfEditor.inspect(file.copyWith(bytes: turned))).pageCount, pages);
      tell('memory in MB', (ProcessInfo.currentRss / 1e6).round());
    }, timeout: const Timeout(Duration(minutes: 5)));
  }
}

class _Files extends FileService {
  _Files(this.file);
  final PdfFile file;

  @override
  Future<PdfFile?> pickPdf() async => file;

  @override
  Future<List<PdfFile>> pickPdfs({bool allowMultiple = true}) async => [file];
}

/// Each page has its number, and a square picture of [pictureSize] pixels unless that is 0.
Uint8List _largeFile(int pages, int pictureSize) {
  final out = BytesBuilder(copy: false);
  final offsets = <int>[];
  void add(String text) => out.add(latin1.encode(text));
  void object(String head, [Uint8List? data]) {
    offsets.add(out.length);
    add('${offsets.length} 0 obj\n$head');
    if (data != null) {
      add('stream\n');
      out.add(data);
      add('\nendstream');
    }
    add('\nendobj\n');
  }

  final random = Random(1);
  final hasPictures = pictureSize > 0;
  final step = hasPictures ? 3 : 2;
  add('%PDF-1.7\n');
  object('<</Type/Catalog/Pages 2 0 R>>');
  object(
    '<</Type/Pages/Count $pages/Kids[${[for (var i = 0; i < pages; i++) '${4 + i * step} 0 R'].join(' ')}]>>',
  );
  object('<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>');
  for (var i = 0; i < pages; i++) {
    final first = 4 + i * step;
    object(
      '<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Contents ${first + 1} 0 R/Resources<</Font<</F 3 0 R>>'
      '${hasPictures ? '/XObject<</P ${first + 2} 0 R>>' : ''}>>>>',
    );
    final lines = [for (var line = 0; line < 40; line++) '0 -16 Td (Line ${line + 1} of page ${i + 1}) Tj']
        .join('\n');
    final picture = hasPictures ? 'q 400 0 0 400 100 100 cm /P Do Q\n' : '';
    final text = latin1.encode('${picture}BT /F 12 Tf 50 800 Td\n$lines\nET');
    object('<</Length ${text.length}>>', text);
    if (!hasPictures) continue;
    final pixels = Uint32List(pictureSize * pictureSize * 3 ~/ 4);
    for (var j = 0; j < pixels.length; j++) {
      pixels[j] = random.nextInt(1 << 32);
    }
    final bytes = pixels.buffer.asUint8List();
    object(
      '<</Type/XObject/Subtype/Image/Width $pictureSize/Height $pictureSize/ColorSpace/DeviceRGB/BitsPerComponent 8'
      '/Length ${bytes.length}>>',
      bytes,
    );
  }
  final table = out.length;
  add('xref\n0 ${offsets.length + 1}\n0000000000 65535 f \n');
  for (final offset in offsets) {
    add('${'$offset'.padLeft(10, '0')} 00000 n \n');
  }
  add('trailer\n<</Size ${offsets.length + 1}/Root 1 0 R>>\nstartxref\n$table\n%%EOF\n');
  return out.takeBytes();
}
