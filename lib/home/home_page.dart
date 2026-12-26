import 'dart:async';

import 'package:material_ui/material_ui.dart';

import '../arrange/arrange_page.dart';
import '../core/app_info.dart';
import '../core/change_document.dart';
import '../core/open_document.dart';
import '../core/pdf_file.dart';
import '../files/file_service.dart';
import '../files/incoming_files.dart';
import '../files/recent_files.dart';
import '../reader/reader_page.dart';
import '../scan/scanner.dart';
import '../tools/document_tools.dart';
import 'recent_dialogs.dart';
import 'recent_list.dart';

/// Recent files, one button to open a PDF, and the tools.
class HomePage extends StatefulWidget {
  const HomePage({super.key, required this.recentFiles, required this.incomingFiles});

  final RecentFiles recentFiles;
  final IncomingFiles incomingFiles;

  @override
  State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  StreamSubscription<PdfFile>? _incoming;
  bool _busy = false;

  @override
  void initState() {
    super.initState();
    _incoming = widget.incomingFiles.files.listen(
      _read,
      onError: (Object error) {
        if (mounted) showMessage(context, '$error');
      },
    );
    unawaited(_loadRecent());
  }

  @override
  void dispose() {
    _incoming?.cancel();
    super.dispose();
  }

  Future<void> _show(Widget page) =>
      Navigator.of(context).push(MaterialPageRoute<void>(builder: (_) => page));

  Future<void> _loadRecent() async {
    try {
      await widget.recentFiles.load();
    } on Object {
      // The app works without the shortcuts.
    }
  }

  Future<void> _remember(PdfFile file) async {
    try {
      await widget.recentFiles.add(file);
    } on Object {
      // Reading matters more than the shortcut, for example when storage is full.
    }
  }

  Future<void> _read(PdfFile file) async {
    if (!mounted) return;
    unawaited(_remember(file));
    await _show(ReaderPage(file: file));
  }

  /// Runs [action] once at a time, with a message if the file cannot be read.
  Future<void> _run(Future<void> Function() action) async {
    if (_busy) return;
    setState(() => _busy = true);
    try {
      await action();
    } on Object {
      if (mounted) showMessage(context, 'That file could not be read.');
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  Future<void> _open() => _run(() async {
    final file = await fileService.pickPdf();
    if (file != null) unawaited(_read(file));
  });

  Future<void> _openRecent(RecentFile recent) => _run(() async {
    final file = await widget.recentFiles.open(recent);
    if (!mounted) return;
    if (file == null) {
      showMessage(context, '${recent.name} is no longer here.');
    } else {
      unawaited(_read(file));
    }
  });

  Future<void> _use(DocumentTool tool) => _run(() async {
    final file = await fileService.pickPdf();
    if (file == null || !mounted) return;
    unawaited(_remember(file));
    unawaited(_show(tool.page(file)));
  });

  Future<void> _scan() => _run(() async {
    try {
      final file = await scanPaper();
      if (file != null) unawaited(_read(file));
    } on ScanException catch (error) {
      if (mounted) showMessage(context, error.message);
    }
  });

  Future<void> _combine() => _run(() async {
    final files = await fileService.pickPdfs();
    if (files.isEmpty || !mounted) return;
    unawaited(_show(ArrangePage(files: files)));
  });

  /// Unlike [_run], does not skip a second change that comes quickly. The list takes them in turn.
  Future<void> _changeRecent(Future<void> Function() change) async {
    try {
      await change();
    } on Object {
      if (mounted) showMessage(context, 'The list could not be changed.');
    }
  }

  Future<void> _star(RecentFile recent) => _changeRecent(() async {
    final hasRoom = await widget.recentFiles.setStarred(recent, !recent.isStarred);
    if (hasRoom || !mounted) return;
    showMessage(
      context,
      '${widget.recentFiles.maxStarred} files have a star, which is the most. Take one off first.',
    );
  });

  Future<void> _removeRecent(RecentFile recent) => _changeRecent(() async {
    final bookmarks = await widget.recentFiles.bookmarkCount(recent);
    if (!mounted) return;
    if (recent.isStarred || bookmarks > 0) {
      // A second tap finds the question already there.
      if (!(ModalRoute.of(context)?.isCurrent ?? false)) return;
      final confirmed = await askYesOrNo(
        context,
        title: 'Remove ${recent.name}?',
        text: removeText(isStarred: recent.isStarred, bookmarks: bookmarks),
        no: 'Cancel',
        yes: 'Remove',
      );
      if (!confirmed) return;
    }
    await widget.recentFiles.remove(recent);
  });

  Future<void> _clearRecent() async {
    final starred = widget.recentFiles.files.where((file) => file.isStarred).length;
    final keepStarred = await showDialog<bool>(
      context: context,
      builder: (context) => ClearRecentDialog(starred: starred),
    );
    if (keepStarred == null) return;
    await _changeRecent(() => widget.recentFiles.clear(keepStarred: keepStarred));
  }

  @override
  Widget build(BuildContext context) => Scaffold(
    appBar: AppBar(
      title: const Text(appName),
      actions: [
        IconButton(
          tooltip: 'About',
          icon: const Icon(Icons.info_outline),
          onPressed: () => showAboutDialog(
            context: context,
            applicationName: appName,
            children: const [
              Text('Your files stay on this device. There are no accounts, no adverts and no tracking.'),
            ],
          ),
        ),
      ],
      bottom: _busy
          ? const PreferredSize(preferredSize: Size.fromHeight(4), child: LinearProgressIndicator())
          : null,
    ),
    body: SafeArea(
      child: Center(
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 840),
          child: ListenableBuilder(
            listenable: widget.recentFiles,
            builder: (context, _) => ListView(
              padding: const EdgeInsets.all(16),
              children: [
                _OpenCard(onPressed: _open),
                const SizedBox(height: 16),
                _Tools([
                  for (final tool in mainTools)
                    _Tool(tool.icon, tool.label, tool.description, () => _use(tool)),
                  _Tool(Icons.library_add_outlined, 'Combine files', 'Join several PDFs', _combine),
                  if (canScan) _Tool(Icons.document_scanner_outlined, 'Scan paper', 'With the camera', _scan),
                  for (final tool in moreTools)
                    _Tool(tool.icon, tool.label, tool.description, () => _use(tool)),
                ]),
                const SizedBox(height: 24),
                RecentList(
                  files: widget.recentFiles.files,
                  onOpen: _openRecent,
                  onStar: _star,
                  onRemove: _removeRecent,
                  onClear: _clearRecent,
                ),
              ],
            ),
          ),
        ),
      ),
    ),
  );
}

class _OpenCard extends StatelessWidget {
  const _OpenCard({required this.onPressed});
  final VoidCallback onPressed;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    return Card.filled(
      color: colors.primaryContainer,
      margin: EdgeInsets.zero,
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'Read a PDF',
              style: Theme.of(context).textTheme.headlineSmall?.copyWith(color: colors.onPrimaryContainer),
            ),
            const SizedBox(height: 4),
            Text(
              'Your files stay on this device.',
              style: Theme.of(context).textTheme.bodyMedium?.copyWith(color: colors.onPrimaryContainer),
            ),
            const SizedBox(height: 16),
            FilledButton.icon(
              onPressed: onPressed,
              icon: const Icon(Icons.folder_open),
              label: const Text('Open a PDF'),
            ),
          ],
        ),
      ),
    );
  }
}

/// The tools in as many columns as fit.
class _Tools extends StatelessWidget {
  const _Tools(this.tools);
  final List<_Tool> tools;

  @override
  Widget build(BuildContext context) => LayoutBuilder(
    builder: (context, constraints) {
      final columns = (constraints.maxWidth / MediaQuery.textScalerOf(context).scale(250)).floor().clamp(
        1,
        3,
      );
      return Column(
        spacing: 8,
        children: [
          for (var start = 0; start < tools.length; start += columns)
            IntrinsicHeight(
              child: Row(
                spacing: 8,
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  for (var i = start; i < start + columns; i++)
                    Expanded(child: i < tools.length ? tools[i] : const SizedBox.shrink()),
                ],
              ),
            ),
        ],
      );
    },
  );
}

class _Tool extends StatelessWidget {
  const _Tool(this.icon, this.title, this.subtitle, this.onTap);
  final IconData icon;
  final String title;
  final String subtitle;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) => Card.outlined(
    margin: EdgeInsets.zero,
    clipBehavior: Clip.antiAlias,
    child: ListTile(
      leading: Icon(icon, color: Theme.of(context).colorScheme.primary),
      title: Text(title),
      subtitle: Text(subtitle),
      onTap: onTap,
    ),
  );
}
