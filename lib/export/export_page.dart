import 'dart:convert';

import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/damage.dart';
import '../core/open_document.dart';
import '../core/owner_password.dart';
import '../core/pdf_file.dart';
import '../core/theme.dart';
import '../files/file_service.dart';
import '../reader/reader_dialogs.dart';
import '../tools/page_choice.dart';
import '../tools/panel_parts.dart';
import '../workspace/file_controller.dart';
import '../workspace/tool_frame.dart';
import '../workspace/working_file.dart';
import 'page_export.dart';

/// Saves pages as pictures, or the words as text.
class ExportPage extends StatefulWidget {
  const ExportPage({super.key, required this.file});
  final WorkingFile file;

  @override
  State<ExportPage> createState() => _ExportPageState();
}

/// The work that is going on. Its pages are made one after the other, so it can be stopped between two of them.
class _Job {
  _Job(this.pages);

  /// Counted from 1.
  final List<int> pages;

  /// The page that is being made, as an index of [pages]. Null before the first one.
  int? current;
  int done = 0;
  bool isStopped = false;
}

class _ExportPageState extends State<ExportPage> {
  bool _asText = false;
  PictureType _type = PictureType.jpeg;
  PageScope _scope = PageScope.all;
  Set<int> _somePages = const {};
  _Job? _job;
  String? _problem;

  FileController? _controller;
  PdfDocument get _document => widget.file.document;
  String get _name => widget.file.file.nameWithoutExtension;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (_controller != null) return;
    _controller = FileController.of(context)..backHandlers.add(_stop);
  }

  @override
  void dispose() {
    _controller?.backHandlers.remove(_stop);
    _job?.isStopped = true;
    super.dispose();
  }

  /// False when nothing is going on.
  bool _stop() {
    final job = _job;
    if (job == null) return false;
    setState(() => job.isStopped = true);
    return true;
  }

  List<int> get _pages => switch (_scope) {
    PageScope.all => [for (var page = 1; page <= _document.pages.length; page++) page],
    PageScope.current => [widget.file.reading.page.clamp(1, _document.pages.length)],
    PageScope.some => _somePages.toList()..sort(),
  };

  /// Makes one thing for each page with [make], until the person stops it.
  Stream<T> _forEachPage<T>(_Job job, Future<T> Function(int page) make) async* {
    for (final (index, page) in job.pages.indexed) {
      if (job.isStopped) return;
      setState(() => job.current = index);
      final made = await make(page);
      if (job.isStopped) return;
      yield made;
      job.done++;
    }
  }

  Future<PdfFile> _makePicture(int page) async {
    // So that other apps keep them in order.
    final number = '$page'.padLeft('${_document.pages.length}'.length, '0');
    return PdfFile(
      name: '$_name page $number.${_type.extension}',
      bytes: await drawPage(_document.pages[page - 1], _type),
    );
  }

  /// Null when it was stopped.
  Future<PdfFile?> _makeText(_Job job) async {
    final texts = await _forEachPage(job, (page) => readPage(_document.pages[page - 1])).toList();
    if (job.isStopped) return null;
    final text = texts.where((text) => text.isNotEmpty).join('\n\n');
    if (text.isEmpty) {
      throw const _Unfinished('There are no words on these pages. They may be pictures, such as scans.');
    }
    return PdfFile(name: '$_name.txt', bytes: utf8.encode('$text\n'));
  }

  /// Runs [action] and shows how far it is. Closes the tool when that returns what to tell the person.
  Future<void> _run(Future<String?> Function(_Job job) action, {required String failure}) async {
    if (_job != null) return;
    final pages = _pages.toSet();
    final damaged = [
      for (final page in widget.file.facts?.damagedPages ?? const <int>[])
        if (pages.remove(page + 1)) page,
    ];
    final gap = damaged.isEmpty
        ? null
        : '${namePages(damaged)} cannot be read and ${damaged.length == 1 ? 'is' : 'are'} left out.';
    if (pages.isEmpty) return setState(() => _problem = gap);
    final job = _Job(pages.toList());
    setState(() {
      _job = job;
      _problem = null;
    });
    String? news;
    String? problem;
    try {
      news = await action(job);
    } on _Unfinished catch (reason) {
      problem = reason.message;
    } on Object {
      problem = failure;
    }
    if (!mounted) return;
    if (news != null) {
      showMessage(context, [news, ?gap].join(' '));
      await _controller!.dropTool();
    } else {
      setState(() {
        _job = null;
        _problem = problem ?? gap;
      });
    }
  }

  Future<void> _save() => _run((job) async {
    final mimeType = _asText ? _textType : _type.mimeType;
    if (_asText || job.pages.length == 1) {
      final file = _asText
          ? await _makeText(job)
          : (await _forEachPage(job, _makePicture).toList()).firstOrNull;
      if (file == null || !await fileService.saveFile(file.name, file.bytes, mimeType: mimeType)) return null;
      return 'Saved ${file.name}.';
    }
    if (!await fileService.saveFiles(_forEachPage(job, _makePicture), mimeType: mimeType)) return null;
    if (!job.isStopped) return '${job.done} pictures are saved.';
    if (job.done == 0) return null;
    throw _Unfinished('Stopped. ${job.done} of ${job.pages.length} pictures are saved.');
  }, failure: 'That could not be saved. Check that there is enough space, or try another folder.');

  Future<void> _share(BuildContext button) => _run((job) async {
    final box = button.findRenderObject()! as RenderBox;
    final origin = box.localToGlobal(Offset.zero) & box.size;
    final files = _asText ? [?await _makeText(job)] : await _forEachPage(job, _makePicture).toList();
    if (job.isStopped) return null;
    await fileService.shareFiles(files, mimeType: _asText ? _textType : _type.mimeType, origin: origin);
    return null;
  }, failure: 'Sharing did not work.');

  static const _textType = 'text/plain';

  @override
  Widget build(BuildContext context) {
    const title = 'Save as pictures or text';
    if (!(widget.file.facts?.allowsCopying ?? true)) {
      return PanelTool(
        title: title,
        actions: [TextButton(onPressed: _controller!.liftLimits, child: const Text('I have the password'))],
        child: const InfoNote(
          '$copyingNotAllowed Its pages cannot be saved as pictures or text.\n\n$ownerLiftsLimits',
        ),
      );
    }
    final job = _job;
    return PanelTool(
      title: title,
      actions: job == null
          ? _buildButtons()
          : [
              OutlinedButton(
                onPressed: job.isStopped ? null : _stop,
                child: Text(job.isStopped ? 'Stopping…' : 'Stop'),
              ),
            ],
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        spacing: 12,
        children: [
          if (ScreenKind.of(context) != ScreenKind.computer)
            FileSummary(file: widget.file, detail: countOf(_document.pages.length, 'page')),
          if (job == null) ..._buildChoices() else _buildProgress(job),
        ],
      ),
    );
  }

  Widget _buildProgress(_Job job) {
    final current = job.current;
    if (current == null) return const PanelProgress('One moment…');
    return PanelProgress(
      job.pages.length == 1
          ? 'Making page ${job.pages.single}…'
          : 'Making page ${current + 1} of ${job.pages.length}…',
      done: job.pages.length == 1 ? null : current / job.pages.length,
    );
  }

  List<Widget> _buildChoices() => [
    if (_problem case final problem?) InfoNote(problem, isNews: true),
    OptionCards(
      options: const [
        (value: false, title: 'Pictures', description: 'One picture for each page'),
        (value: true, title: 'Plain text', description: 'Only the words, without the layout'),
      ],
      chosen: _asText,
      onChoose: (asText) => setState(() {
        _asText = asText;
        _problem = null;
      }),
    ),
    if (_document.pages.length > 1) ...[
      const PanelHeading('Pages'),
      PageScopeButtons(
        document: _document,
        scope: _scope,
        somePages: _somePages,
        onChoose: (scope, somePages) => setState(() {
          _scope = scope;
          _somePages = somePages;
          _problem = null;
        }),
      ),
    ],
    if (_asText)
      const InfoNote('Pages that are only a picture, such as scans, have no words to save.')
    else ...[
      const PanelHeading('Picture type'),
      ChoiceButtons(
        choices: const [
          (value: PictureType.jpeg, label: 'JPEG, smaller', shortLabel: 'JPEG'),
          (value: PictureType.png, label: 'PNG, sharper', shortLabel: 'PNG'),
        ],
        chosen: _type,
        onChoose: (type) => setState(() => _type = type),
      ),
      if (_hasToShare)
        const InfoNote('To keep several pictures on this device, share them to your photos or files app.'),
    ],
  ];

  bool get _hasToShare => !_asText && _pages.length > 1 && !fileService.canSaveFiles;

  List<Widget> _buildButtons() {
    final count = _pages.length;
    Widget share({required bool isMain}) => Builder(
      builder: (button) => isMain
          ? FilledButton.icon(
              onPressed: () => _share(button),
              icon: const Icon(Icons.share_outlined),
              label: Text('Share $count pictures'),
            )
          : OutlinedButton.icon(
              onPressed: () => _share(button),
              icon: const Icon(Icons.share_outlined),
              label: const Text('Share'),
            ),
    );
    if (_hasToShare) return [share(isMain: true)];
    return [
      if (fileService.canShare) share(isMain: false),
      FilledButton.icon(
        onPressed: _save,
        icon: const Icon(Icons.save_alt),
        label: Text(
          _asText
              ? 'Save the text'
              : count == 1
              ? 'Save the picture'
              : 'Save $count pictures',
        ),
      ),
    ];
  }
}

/// Why nothing, or not everything, is saved.
class _Unfinished implements Exception {
  const _Unfinished(this.message);
  final String message;
}
