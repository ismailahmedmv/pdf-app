import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/open_document.dart';
import '../core/theme.dart';
import '../tools/page_choice.dart';
import '../tools/panel_parts.dart';
import '../words/words.dart';
import '../workspace/file_controller.dart';
import '../workspace/pages_handle.dart';
import '../workspace/side_panel.dart';
import '../workspace/tool_frame.dart';
import '../workspace/tool_pages.dart';
import '../workspace/working_file.dart';
import 'crop_frame.dart';
import 'crop_work.dart';

/// Shows less of each page.
class CropPage extends StatefulWidget {
  const CropPage({super.key, required this.file});
  final WorkingFile file;

  @override
  State<CropPage> createState() => _CropPageState();
}

class _CropPageState extends State<CropPage> {
  late final _pages = PagesHandle(
    PdfViewerController(),
    widget.file.document,
    page: widget.file.reading.page,
  );
  late final _work = CropWork(
    file: widget.file.file,
    pages: widget.file.document.pages,
    onProblem: (problem) => showMessage(context, context.words.problem(problem)),
  );
  bool _showsButtons = false;

  @override
  void initState() {
    super.initState();
    // Here a page is shown as a whole, so that all corners are in reach. The next view starts at its full width.
    _pages;
    widget.file.place = null;
  }

  @override
  void deactivate() {
    widget.file.place = null;
    super.deactivate();
  }

  @override
  void dispose() {
    _work.dispose();
    _pages.dispose();
    super.dispose();
  }

  void _showPage(int page, {Duration duration = const Duration(milliseconds: 200)}) {
    if (!_pages.viewer.isReady) return;
    _pages.viewer.goToPage(pageNumber: page, anchor: PdfPageAnchor.all, duration: duration);
  }

  void _showWholePage() => WidgetsBinding.instance.addPostFrameCallback((_) {
    if (mounted) _showPage(_pages.page.value, duration: Duration.zero);
  });

  /// Then the choices are beside the page, which needs the height.
  bool _isBeside(BuildContext context) => ScreenKind.of(context) == ScreenKind.tablet && isLowScreen(context);

  @override
  Widget build(BuildContext context) => ToolFrame(
    title: context.words.toolCrop,
    work: _work,
    pages: _pages,
    hasQuickBar: false,
    bar: _isBeside(context)
        ? const SafeArea(top: false, child: SizedBox(width: double.infinity))
        : _buildBar(context),
    panel: Padding(
      padding: const EdgeInsets.all(16),
      child: _following(
        (context) => Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          spacing: 12,
          children: [
            Text(context.words.cropDrag),
            if (_pages.pageCount > 1) PanelHeading(context.words.pages),
            ..._buildChoices(context),
            _buildNote(context),
            OutlinedButton.icon(
              onPressed: _work.hasChanges ? _work.startAgain : null,
              icon: const Icon(Icons.undo),
              label: Text(context.words.startAgain),
            ),
            FilledButton(
              onPressed: _work.hasChanges ? FileController.of(context).finishTool : null,
              child: Text(_work.hasChanges ? context.words.cropCount(_work.count) : context.words.toolCrop),
            ),
          ],
        ),
      ),
    ),
    child: Row(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Expanded(
          child: ToolPages(
            file: widget.file,
            pages: _pages,
            onReady: _showWholePage,
            onViewSizeChanged: _showWholePage,
            layer: (context, index, _) => _following(
              (context) => CropFrame(
                work: _work,
                page: index + 1,
                isCurrent: _pages.page.value == index + 1,
                viewer: _pages.viewer,
              ),
            ),
          ),
        ),
        if (_isBeside(context))
          Material(
            color: Theme.of(context).colorScheme.surfaceContainer,
            child: SizedBox(width: SidePanel.widthOf(context), child: _buildBarContent(context)),
          ),
      ],
    ),
  );

  Widget _following(WidgetBuilder builder) => ListenableBuilder(
    listenable: Listenable.merge([_work, _pages.page]),
    builder: (context, _) => builder(context),
  );

  Widget _buildNote(BuildContext context) => InfoNote(context.words.cropNote);

  Widget _buildBar(BuildContext context) => Material(
    color: Theme.of(context).colorScheme.surfaceContainer,
    child: SafeArea(
      top: false,
      child: ConstrainedBox(
        // The page needs the rest of the screen.
        constraints: BoxConstraints(maxHeight: MediaQuery.sizeOf(context).height * 0.4),
        child: _buildBarContent(context),
      ),
    ),
  );

  Widget _buildBarContent(BuildContext context) => SingleChildScrollView(
    padding: const EdgeInsets.fromLTRB(16, 4, 16, 12),
    child: Align(
      heightFactor: 1,
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 520),
        child: _following(
          (context) => Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            spacing: 8,
            children: [
              if (_pages.pageCount > 1) _buildPageRow(context),
              ..._buildChoices(context),
              _buildNote(context),
            ],
          ),
        ),
      ),
    ),
  );

  Widget _buildPageRow(BuildContext context) {
    final page = _pages.page.value;
    final wording = Directionality.of(context);
    // Pages follow each other to the right in every language.
    return Directionality(
      textDirection: TextDirection.ltr,
      child: Row(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          IconButton(
            tooltip: context.words.previousPage,
            icon: const Icon(Icons.chevron_left),
            onPressed: page > 1 ? () => _showPage(page - 1) : null,
          ),
          Flexible(
            child: Text(
              context.words.pageOf(page, _pages.pageCount),
              textDirection: wording,
              textAlign: TextAlign.center,
              style: Theme.of(context).textTheme.labelLarge,
            ),
          ),
          IconButton(
            tooltip: context.words.nextPage,
            icon: const Icon(Icons.chevron_right),
            onPressed: page < _pages.pageCount ? () => _showPage(page + 1) : null,
          ),
        ],
      ),
    );
  }

  List<Widget> _buildChoices(BuildContext context) {
    final page = _pages.page.value;
    return [
      if (_pages.pageCount > 1)
        PageScopeButtons(
          document: widget.file.document,
          scope: _work.scope,
          somePages: _work.somePages,
          order: const [PageScope.current, PageScope.all, PageScope.some],
          onChoose: (scope, somePages) => _work.choose(scope, somePages, page: page),
        ),
      if (!_work.mayCrop(page)) Text(context.words.pageNotCropped(page)),
      Align(
        alignment: AlignmentDirectional.centerStart,
        child: TextButton.icon(
          onPressed: () => setState(() => _showsButtons = !_showsButtons),
          icon: Icon(_showsButtons ? Icons.expand_less : Icons.expand_more),
          label: Text(_showsButtons ? context.words.hideButtons : context.words.useButtons),
        ),
      ),
      if (_showsButtons)
        Column(
          children: [for (final edge in _Edge.values) _EdgeButtons(edge: edge, work: _work, page: page)],
        ),
    ];
  }
}

enum _Edge {
  top,
  bottom,
  left,
  right;

  /// How much of the page is cut off here, from 0 to 1.
  double cutOff(Rect part) => switch (this) {
    top => part.top,
    bottom => 1 - part.bottom,
    left => part.left,
    right => 1 - part.right,
  };

  void cut(CropWork work, int page, double amount) => work.moveEdges(
    page,
    top: this == top ? amount : null,
    bottom: this == bottom ? 1 - amount : null,
    left: this == left ? amount : null,
    right: this == right ? 1 - amount : null,
    step: ('buttons', page, this),
  );
}

/// Moves one edge without dragging.
class _EdgeButtons extends StatelessWidget {
  const _EdgeButtons({required this.edge, required this.work, required this.page});
  final _Edge edge;
  final CropWork work;
  final int page;

  static const _step = 0.02;

  @override
  Widget build(BuildContext context) {
    final cutOff = edge.cutOff(work.partOf(page));
    final mayCrop = work.mayCrop(page);
    final words = context.words;
    final percent = words.apart('${(cutOff * 100).round()}%');
    return Row(
      children: [
        Expanded(child: ExcludeSemantics(child: Text(words.edgeName(edge.name)))),
        IconButton(
          tooltip: words.cutLess(edge.name),
          icon: const Icon(Icons.remove),
          onPressed: mayCrop && cutOff > 0 ? () => edge.cut(work, page, cutOff - _step) : null,
        ),
        Semantics(
          liveRegion: true,
          label: words.cutOff(percent, edge.name),
          excludeSemantics: true,
          child: Text(percent),
        ),
        IconButton(
          tooltip: words.cutMore(edge.name),
          icon: const Icon(Icons.add),
          onPressed: mayCrop ? () => edge.cut(work, page, cutOff + _step) : null,
        ),
      ],
    );
  }
}
