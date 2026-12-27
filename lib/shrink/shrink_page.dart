import 'dart:async';

import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/change_document.dart';
import '../core/pdf_file.dart';
import '../core/theme.dart';
import '../engine/editor_provider.dart';
import '../engine/pdf_editor.dart';
import '../files/file_service.dart';
import '../tools/panel_parts.dart';
import '../workspace/file_controller.dart';
import '../workspace/pages_handle.dart';
import '../workspace/tool_frame.dart';
import '../workspace/tool_pages.dart';
import '../workspace/working_file.dart';
import 'file_size.dart';

/// Makes a smaller copy, and shows how much smaller it is before it is saved.
///
/// The smaller file becomes the open one, which can be undone, so that its pages can be looked at.
class ShrinkPage extends StatefulWidget {
  const ShrinkPage({super.key, required this.file});
  final WorkingFile file;

  @override
  State<ShrinkPage> createState() => _ShrinkPageState();
}

class _ShrinkPageState extends State<ShrinkPage> {
  PictureQuality _quality = PictureQuality.medium;

  /// What is being made. Another object, or null, when the person no longer waits for it.
  Object? _making;

  _Result? _result;
  String? _problem;
  bool _looks = false;

  FileController? _controller;
  WorkingFile get _file => widget.file;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (_controller != null) return;
    _controller = FileController.of(context)..backHandlers.add(_goBack);
  }

  @override
  void dispose() {
    _controller?.backHandlers.remove(_goBack);
    super.dispose();
  }

  bool _goBack() {
    if (_making != null) {
      _stop();
    } else if (_looks) {
      setState(() => _looks = false);
    } else if (_isJustMade) {
      unawaited(_leave());
    } else {
      return false;
    }
    return true;
  }

  Future<void> _leave() async {
    if (await _mayLeave()) await _controller!.dropTool();
  }

  void _stop() => setState(() => _making = null);

  Future<void> _make() async {
    final making = Object();
    setState(() {
      _making = making;
      _problem = null;
    });
    final file = _file.file;
    PdfFile? smaller;
    String? problem;
    try {
      smaller = file.copyWith(bytes: await pdfEditor.shrink(file, _quality));
    } on PdfEditException catch (error) {
      problem = error.message;
    }
    if (!mounted || _making != making) return;
    final before = file.bytes.length;
    // Less than this shows makes no difference to anyone.
    if (smaller != null && fileSizeText(smaller.bytes.length) == fileSizeText(before)) {
      smaller = null;
      problem =
          'The file does not get smaller this way. It has no large photos, or they are small already. '
          'There is nothing to save.';
    }
    final isKept = smaller != null && await _controller!.keep(smaller, 'smaller');
    if (!mounted) return;
    setState(() {
      _making = null;
      _problem = problem;
      _result = isKept ? (sizeBefore: before, smaller: smaller!) : null;
    });
  }

  /// Whether the smaller file is still as it was made. On a computer, its comments can be changed beside this panel.
  bool get _isJustMade => identical(_result?.smaller.bytes, _file.file.bytes);

  Future<void> _tryAnother() async {
    if (await _controller!.takeBack(_result!.smaller) && mounted) setState(() => _result = null);
  }

  /// Closing keeps nothing without a word, because the photos have lost something.
  Future<bool> _mayLeave() async {
    if (!_isJustMade) return true;
    final keeps = await askWhich(
      context,
      title: 'Keep the smaller pictures?',
      text: 'They are less sharp than before. Nothing is saved yet.',
      no: 'Go back to the old ones',
      yes: 'Keep them',
    );
    if (keeps == null || !mounted) return false;
    return keeps || await _controller!.takeBack(_result!.smaller);
  }

  @override
  Widget build(BuildContext context) {
    final before = _result?.sizeBefore;
    final isComputer = ScreenKind.of(context) == ScreenKind.computer;
    if (_looks && before != null && !isComputer) {
      return _SmallerPages(
        file: _file,
        actions: _saveButtons(context),
        onBack: () => setState(() => _looks = false),
      );
    }
    final size = fileSizeText(_file.file.bytes.length);
    final pages = countOf(_file.document.pages.length, 'page');
    return PanelTool(
      title: 'Make smaller',
      mayLeave: _mayLeave,
      actions: _making != null
          ? [OutlinedButton(onPressed: _stop, child: const Text('Stop'))]
          : before == null
          ? [
              FilledButton.icon(
                onPressed: _make,
                icon: const Icon(Icons.compress),
                label: const Text('Make smaller'),
              ),
            ]
          : _saveButtons(context),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        spacing: 12,
        children: [
          if (!isComputer) FileSummary(file: _file, detail: before == null ? '$pages, $size' : pages),
          if (_making != null)
            const PanelProgress('Making the pictures smaller. This can take some minutes for a large file.')
          else if (before == null)
            ..._buildChoices()
          else
            ..._buildResult(context, before, isComputer: isComputer),
        ],
      ),
    );
  }

  List<Widget> _buildChoices() => [
    if (_problem case final problem?) InfoNote(problem, isNews: true),
    OptionCards(
      options: const [
        (value: PictureQuality.medium, title: 'Balanced', description: 'Good on screens and for printing'),
        (
          value: PictureQuality.low,
          title: 'Smallest',
          description: 'For sending. Photos look softer, and very small print in scans can become unreadable',
        ),
        (value: PictureQuality.high, title: 'Sharpest', description: 'For printing photos'),
      ],
      chosen: _quality,
      onChoose: (quality) => setState(() => _quality = quality),
    ),
    const InfoNote(
      'Only pictures are made smaller. Words stay sharp, except on scanned pages, which are pictures too. '
      'You see the new size before you save.',
    ),
  ];

  List<Widget> _buildResult(BuildContext context, int before, {required bool isComputer}) {
    final after = _file.file.bytes.length;
    final colors = Theme.of(context).colorScheme;
    return [
      _SizeBar(label: 'Before', size: before, share: 1, color: colors.outlineVariant),
      _SizeBar(label: 'After', size: after, share: after / before, color: colors.primary),
      Text(
        isComputer
            ? 'The smaller copy is open at the right. Look through it before you save.'
            : 'The original is still there. Look through the pages before you send it.',
      ),
      if (!isComputer)
        OutlinedButton.icon(
          onPressed: () => setState(() => _looks = true),
          icon: const Icon(Icons.visibility_outlined),
          label: const Text('Look at the pages'),
        ),
      TextButton(onPressed: _isJustMade ? _tryAnother : null, child: const Text('Try another size')),
    ];
  }

  List<Widget> _saveButtons(BuildContext context) => [
    if (fileService.canShare)
      Builder(
        builder: (button) => OutlinedButton.icon(
          onPressed: () => _controller!.share(button, _file.copy),
          icon: const Icon(Icons.share_outlined),
          label: const Text('Share'),
        ),
      ),
    FilledButton.icon(
      onPressed: () => _controller!.saveCopy(_file.copy),
      icon: const Icon(Icons.save_alt),
      label: const Text('Save a copy'),
    ),
  ];
}

typedef _Result = ({int sizeBefore, PdfFile smaller});

/// A size as a number and as a bar, where a [share] of 1 is the whole width.
class _SizeBar extends StatelessWidget {
  const _SizeBar({required this.label, required this.size, required this.share, required this.color});
  final String label;
  final int size;
  final double share;
  final Color color;

  @override
  Widget build(BuildContext context) => MergeSemantics(
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      spacing: 8,
      children: [
        Row(
          crossAxisAlignment: CrossAxisAlignment.baseline,
          textBaseline: TextBaseline.alphabetic,
          children: [
            Expanded(child: Text(label)),
            Text(fileSizeText(size), style: Theme.of(context).textTheme.titleLarge),
          ],
        ),
        FractionallySizedBox(
          alignment: AlignmentDirectional.centerStart,
          widthFactor: share.clamp(0.02, 1),
          child: DecoratedBox(
            decoration: BoxDecoration(color: color, borderRadius: BorderRadius.circular(6)),
            child: const SizedBox(height: 20),
          ),
        ),
      ],
    ),
  );
}

/// The pages of the smaller file, on a phone or a tablet.
class _SmallerPages extends StatefulWidget {
  const _SmallerPages({required this.file, required this.actions, required this.onBack});
  final WorkingFile file;
  final List<Widget> actions;
  final VoidCallback onBack;

  @override
  State<_SmallerPages> createState() => _SmallerPagesState();
}

class _SmallerPagesState extends State<_SmallerPages> {
  late final _pages = PagesHandle(
    PdfViewerController(),
    widget.file.document,
    page: widget.file.reading.page,
  );

  @override
  void dispose() {
    _pages.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => Scaffold(
    appBar: AppBar(
      leading: IconButton(tooltip: 'Back', icon: const Icon(Icons.arrow_back), onPressed: widget.onBack),
      title: FittedBox(
        fit: BoxFit.scaleDown,
        child: Text('Smaller copy, ${fileSizeText(widget.file.file.bytes.length)}'),
      ),
    ),
    body: ToolPages(file: widget.file, pages: _pages, layer: (_, _, _) => const SizedBox.shrink()),
    bottomNavigationBar: Material(
      color: Theme.of(context).colorScheme.surfaceContainer,
      child: SafeArea(
        top: false,
        child: Padding(
          padding: const EdgeInsets.all(12),
          child: OverflowBar(
            alignment: MainAxisAlignment.end,
            overflowAlignment: OverflowBarAlignment.end,
            spacing: 8,
            overflowSpacing: 8,
            children: widget.actions,
          ),
        ),
      ),
    ),
  );
}
