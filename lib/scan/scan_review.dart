import 'dart:async';
import 'dart:math';

import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/cover.dart';
import '../core/open_document.dart';
import '../core/pdf_file.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../files/file_service.dart';
import '../tools/document_tools.dart';
import '../words/words.dart';
import '../workspace/file_controller.dart';
import '../workspace/pages_handle.dart';
import '../workspace/tool_button.dart';
import '../workspace/tool_pages.dart';
import '../workspace/working_file.dart';
import 'scanner.dart';

/// Opened with a new scan. It is not among the tools to choose.
final scanReviewTool = DocumentTool(
  ToolGroup.pages,
  Icons.document_scanner_outlined,
  (words) => words.checkScan,
  (words) => words.checkScanHint,
  (file, _) => ScanReview(file: file),
);

/// The pages that were just scanned, to put right before they are saved.
///
/// Every change goes into the file at once. This screen is then built again for it, so it keeps nothing itself.
class ScanReview extends StatefulWidget {
  const ScanReview({super.key, required this.file});
  final WorkingFile file;

  @override
  State<ScanReview> createState() => _ScanReviewState();
}

class _ScanReviewState extends State<ScanReview> {
  late final _pages = PagesHandle(PdfViewerController(), _file.document, page: _file.reading.page);
  FileController? _controller;

  /// While a change is made, before the frame covers the screen.
  bool _isBusy = false;

  WorkingFile get _file => widget.file;
  int get _pageCount => _pages.pageCount;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (_controller != null) return;
    _controller = FileController.of(context)..backHandlers.add(_goBack);
  }

  @override
  void dispose() {
    _controller?.backHandlers.remove(_goBack);
    _pages.dispose();
    super.dispose();
  }

  /// The scan is not saved yet, so this asks first.
  bool _goBack() {
    unawaited(_controller!.closeFile());
    return true;
  }

  /// Makes [picks] the pages of the scan, and shows [page], counted from 1, when it is another one than now.
  Future<void> _change(List<PagePick> picks, {PdfFile? added, int? page}) async {
    setState(() => _isBusy = true);
    try {
      final bytes = await pdfEditor.arrange(sources: [_file.file, ?added], pages: picks);
      if (!mounted) return;
      if (page != null) {
        _file
          ..place = null
          ..reading.page = page;
      }
      await _controller!.keep(_file.file.copyWith(bytes: bytes), 'changed');
    } on PdfEditException catch (problem) {
      if (mounted) showMessage(context, context.words.problem(problem));
    } finally {
      if (mounted) setState(() => _isBusy = false);
    }
  }

  Future<void> _undo() async {
    try {
      await _file.undo();
    } on Object {
      if (mounted) showMessage(context, context.words.notUndone);
    }
  }

  List<PagePick> _picks({int turned = -1, int without = -1}) => [
    for (var page = 0; page < _pageCount; page++)
      if (page != without) PagePick(source: 0, page: page, quarterTurns: page == turned ? 1 : 0),
  ];

  Future<void> _add() async {
    try {
      final more = await showCover(context, context.words.adding, () async {
        final scan = await scanPaper();
        return scan == null ? null : (scan: scan, pageCount: (await pdfEditor.inspect(scan)).pageCount);
      });
      if (more == null || !mounted) return;
      await _change(
        [..._picks(), for (var page = 0; page < more.pageCount; page++) PagePick(source: 1, page: page)],
        added: more.scan,
        page: _pageCount + 1,
      );
    } on ScanException catch (error) {
      if (mounted) showMessage(context, error.message(context.words));
    } on PdfEditException catch (problem) {
      if (mounted) showMessage(context, context.words.problem(problem));
    }
  }

  void _delete() {
    if (_pageCount == 1) {
      showMessage(context, context.words.onlyScannedPage);
    } else {
      unawaited(_change(_picks(without: _pages.page.value - 1)));
    }
  }

  @override
  Widget build(BuildContext context) {
    final controller = FileController.of(context);
    final colors = Theme.of(context).colorScheme;
    // Large letters on a small screen leave no room for the small pictures.
    final hasStrip =
        _pageCount > 1 && MediaQuery.sizeOf(context).height >= MediaQuery.textScalerOf(context).scale(540);
    return Scaffold(
      appBar: AppBar(
        leading: IconButton(
          tooltip: context.words.close,
          icon: const Icon(Icons.close),
          onPressed: controller.closeFile,
        ),
        title: FittedBox(fit: BoxFit.scaleDown, child: Text(context.words.pagesScanned(_pageCount))),
        actions: [
          IconButton(
            tooltip: context.words.undo,
            icon: const Icon(Icons.undo),
            onPressed: _file.canUndo && !_isBusy ? _undo : null,
          ),
          const SizedBox(width: 4),
        ],
      ),
      body: ToolPages(file: _file, pages: _pages, layer: (context, page, scale) => const SizedBox.shrink()),
      bottomNavigationBar: Material(
        color: colors.surfaceContainer,
        child: SafeArea(
          top: false,
          child: AbsorbPointer(
            absorbing: _isBusy,
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                if (hasStrip) _PageStrip(pages: _pages),
                _buildButtons(context, controller),
                Padding(
                  padding: const EdgeInsets.fromLTRB(16, 4, 16, 12),
                  child: OverflowBar(
                    alignment: MainAxisAlignment.center,
                    overflowAlignment: OverflowBarAlignment.center,
                    spacing: 12,
                    overflowSpacing: 8,
                    children: [
                      if (fileService.canShare)
                        Builder(
                          builder: (context) => OutlinedButton.icon(
                            onPressed: () => controller.share(context, _file.copy),
                            icon: const Icon(Icons.share_outlined),
                            label: Text(context.words.share),
                          ),
                        ),
                      FilledButton.icon(
                        onPressed: () => controller.saveCopy(_file.copy),
                        icon: const Icon(Icons.save_alt),
                        label: Text(context.words.saveAsPdf),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildButtons(BuildContext context, FileController controller) => LayoutBuilder(
    builder: (context, constraints) {
      final width = max(constraints.maxWidth / 4, MediaQuery.textScalerOf(context).scale(72));
      return SingleChildScrollView(
        scrollDirection: Axis.horizontal,
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            for (final (icon, label, onPressed) in [
              (Icons.photo_camera_outlined, context.words.addPage, _add),
              (
                Icons.rotate_90_degrees_cw_outlined,
                context.words.turn,
                () => _change(_picks(turned: _pages.page.value - 1)),
              ),
              (arrangeTool.icon, arrangeTool.label(context.words), () => controller.open(arrangeTool)),
              (Icons.delete_outline, context.words.delete, _delete),
            ])
              SizedBox(
                width: width,
                child: ToolButton(icon: icon, label: label, onPressed: onPressed),
              ),
          ],
        ),
      );
    },
  );
}

/// Small pictures of all pages in one row.
class _PageStrip extends StatefulWidget {
  const _PageStrip({required this.pages});
  final PagesHandle pages;

  @override
  State<_PageStrip> createState() => _PageStripState();
}

class _PageStripState extends State<_PageStrip> {
  static const _width = 64.0;

  final _scroll = ScrollController();

  @override
  void initState() {
    super.initState();
    widget.pages.page.addListener(_reveal);
    WidgetsBinding.instance.addPostFrameCallback((_) => _reveal());
  }

  @override
  void dispose() {
    widget.pages.page.removeListener(_reveal);
    _scroll.dispose();
    super.dispose();
  }

  /// Keeps the page in view in the middle of the row.
  void _reveal() {
    if (!mounted || !_scroll.hasClients) return;
    final position = _scroll.position;
    final middle = (widget.pages.page.value - 0.5) * _width - position.viewportDimension / 2;
    unawaited(
      _scroll.animateTo(
        middle.clamp(0.0, max(0.0, position.maxScrollExtent)),
        duration: const Duration(milliseconds: 200),
        curve: Curves.easeOut,
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    return SizedBox(
      height: 88,
      child: Center(
        child: ListView.builder(
          controller: _scroll,
          scrollDirection: Axis.horizontal,
          shrinkWrap: true,
          itemExtent: _width,
          itemCount: widget.pages.pageCount,
          itemBuilder: (context, index) => ValueListenableBuilder(
            valueListenable: widget.pages.page,
            builder: (context, current, _) => Semantics(
              button: true,
              selected: current == index + 1,
              label: context.words.pageNumber(index + 1),
              child: InkWell(
                onTap: () => widget.pages.goToPage(index + 1),
                child: Container(
                  margin: const EdgeInsets.all(4),
                  padding: const EdgeInsets.all(4),
                  decoration: BoxDecoration(
                    border: Border.all(
                      width: 2,
                      color: current == index + 1 ? colors.primary : Colors.transparent,
                    ),
                    borderRadius: BorderRadius.circular(8),
                  ),
                  child: PdfPageView(document: widget.pages.document, pageNumber: index + 1),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}
