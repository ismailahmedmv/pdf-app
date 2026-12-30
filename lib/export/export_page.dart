import 'dart:convert';

import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/damage.dart';
import '../core/open_document.dart';
import '../core/pdf_file.dart';
import '../core/theme.dart';
import '../files/file_service.dart';
import '../tools/page_choice.dart';
import '../tools/panel_parts.dart';
import '../words/words.dart';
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
  Wording? _problem;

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
      throw _Unfinished((words) => words.noWordsToSave);
    }
    return PdfFile(name: '$_name.txt', bytes: utf8.encode('$text\n'));
  }

  /// Runs [action] and shows how far it is. Closes the tool when that returns what to tell the person.
  Future<void> _run(Future<String?> Function(_Job job) action, {required Wording failure}) async {
    if (_job != null) return;
    final pages = _pages.toSet();
    final damaged = [
      for (final page in widget.file.facts?.damagedPages ?? const <int>[])
        if (pages.remove(page + 1)) page,
    ];
    final Wording? gap = damaged.isEmpty
        ? null
        : (words) => words.unreadablePagesLeftOut(damaged.length, namePages(words, damaged));
    if (pages.isEmpty) return setState(() => _problem = gap);
    final job = _Job(pages.toList());
    setState(() {
      _job = job;
      _problem = null;
    });
    String? news;
    Wording? problem;
    try {
      news = await action(job);
    } on _Unfinished catch (reason) {
      problem = reason.message;
    } on Object {
      problem = failure;
    }
    if (!mounted) return;
    if (news != null) {
      showMessage(context, [news, ?gap?.call(context.words)].join(' '));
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
      if (file == null) return null;
      final name = await fileService.saveFile(file.name, file.bytes, mimeType: mimeType);
      return name == null ? null : currentWords.savedName(currentWords.apart(name));
    }
    if (!await fileService.saveFiles(_forEachPage(job, _makePicture), mimeType: mimeType)) return null;
    if (!job.isStopped) return currentWords.picturesSaved(job.done);
    if (job.done == 0) return null;
    throw _Unfinished((words) => words.picturesSavedStopped(job.done, job.pages.length));
  }, failure: (words) => words.exportFailed);

  Future<void> _share(BuildContext button) => _run((job) async {
    final box = button.findRenderObject()! as RenderBox;
    final origin = box.localToGlobal(Offset.zero) & box.size;
    final mimeType = _asText ? _textType : _type.mimeType;
    await fileService.shareFiles(_makeForSharing(job), mimeType: mimeType, origin: origin);
    return null;
  }, failure: (words) => words.sharingFailed);

  /// Breaks off when the person stops it, so that nothing is shared.
  Stream<PdfFile> _makeForSharing(_Job job) async* {
    if (!_asText) {
      yield* _forEachPage(job, _makePicture);
    } else if (await _makeText(job) case final text?) {
      yield text;
    }
    if (job.isStopped) throw const _Unfinished(null);
  }

  static const _textType = 'text/plain';

  @override
  Widget build(BuildContext context) {
    final words = context.words;
    final title = words.toolExport;
    if (!(widget.file.facts?.allowsCopying ?? true)) {
      return PanelTool(
        title: title,
        actions: [TextButton(onPressed: _controller!.liftLimits, child: Text(words.haveOwnerPassword))],
        child: InfoNote([words.exportNotAllowed, words.ownerCanLift].join('\n\n')),
      );
    }
    final job = _job;
    return PanelTool(
      title: title,
      actions: job == null
          ? _buildButtons(words)
          : [
              OutlinedButton(
                onPressed: job.isStopped ? null : _stop,
                child: Text(job.isStopped ? words.stopping : words.stop),
              ),
            ],
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        spacing: 12,
        children: [
          if (ScreenKind.of(context) != ScreenKind.computer)
            FileSummary(file: widget.file, detail: words.pageCount(_document.pages.length)),
          if (job == null) ..._buildChoices(words) else _buildProgress(words, job),
        ],
      ),
    );
  }

  Widget _buildProgress(Words words, _Job job) {
    final current = job.current;
    if (current == null) return PanelProgress(words.oneMoment);
    return PanelProgress(
      job.pages.length == 1
          ? words.makingPage(job.pages.single)
          : words.makingPageOf(current + 1, job.pages.length),
      done: job.pages.length == 1 ? null : current / job.pages.length,
    );
  }

  List<Widget> _buildChoices(Words words) => [
    if (_problem case final problem?) InfoNote.problem(problem(words)),
    OptionCards(
      options: [
        (value: false, title: words.pictures, description: words.picturesHint),
        (value: true, title: words.plainText, description: words.plainTextHint),
      ],
      chosen: _asText,
      onChoose: (asText) => setState(() {
        _asText = asText;
        _problem = null;
      }),
    ),
    if (_document.pages.length > 1) ...[
      PanelHeading(words.pages),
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
      InfoNote(words.plainTextNote)
    else ...[
      PanelHeading(words.pictureType),
      ChoiceButtons(
        choices: [
          (value: PictureType.jpeg, label: words.jpegSmaller, shortLabel: 'JPEG'),
          (value: PictureType.png, label: words.pngSharper, shortLabel: 'PNG'),
        ],
        chosen: _type,
        onChoose: (type) => setState(() => _type = type),
      ),
      if (_hasToShare) InfoNote(words.shareToKeep),
    ],
  ];

  bool get _hasToShare => !_asText && _pages.length > 1 && !fileService.canSaveFiles;

  List<Widget> _buildButtons(Words words) {
    final count = _pages.length;
    Widget share({required bool isMain}) => Builder(
      builder: (button) => isMain
          ? FilledButton.icon(
              onPressed: () => _share(button),
              icon: const Icon(Icons.share_outlined),
              label: Text(words.sharePictures(count)),
            )
          : OutlinedButton.icon(
              onPressed: () => _share(button),
              icon: const Icon(Icons.share_outlined),
              label: Text(words.share),
            ),
    );
    if (_hasToShare) return [share(isMain: true)];
    return [
      if (fileService.canShare) share(isMain: false),
      FilledButton.icon(
        onPressed: _save,
        icon: const Icon(Icons.save_alt),
        label: Text(_asText ? words.saveText : words.savePictures(count)),
      ),
    ];
  }
}

/// Why nothing, or not everything, is saved.
class _Unfinished implements Exception {
  const _Unfinished(this.message);

  /// Null when there is nothing to say.
  final Wording? message;
}
