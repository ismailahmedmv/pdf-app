import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';

import '../core/change_document.dart';
import '../core/open_document.dart';
import '../core/question_buttons.dart';
import '../drafts/draft_stay.dart';
import '../drafts/draft_store.dart';
import '../files/app_storage.dart';
import '../files/folder_size.dart';
import '../files/reading_memory.dart';
import '../files/recent_files.dart';
import '../files/share_folder.dart';
import '../shrink/file_size.dart';
import '../sign/details_store.dart';
import '../sign/signature_art.dart';
import '../sign/signature_store.dart';
import '../words/words.dart';
import '../workspace/workspace.dart';
import 'details_dialog.dart';
import 'recent_dialogs.dart';
import 'signature_dialog.dart';

/// What the app keeps on the device, in the order of the page.
enum KeptPart {
  recent(Icons.history, writes: true),
  work(Icons.edit_note),
  places(Icons.bookmark_border, writes: true),
  signature(Icons.draw_outlined),
  details(Icons.badge_outlined, writes: true),
  temporary(Icons.hourglass_empty);

  const KeptPart(this.icon, {this.writes = false});
  final IconData icon;

  /// Whether deleting it writes what is left, for which a full device has no room.
  final bool writes;

  String title(Words words) => switch (this) {
    recent => words.keptRecent,
    work => words.unfinishedWork,
    places => words.readingPlaces,
    signature => words.yourSignature,
    details => words.yourDetails,
    temporary => words.temporaryCopies,
  };
}

/// What the app keeps on the device, how much room it takes, and buttons to delete it.
class KeptView extends StatefulWidget {
  const KeptView({super.key, required this.workspace, this.isBrowser = kIsWeb});
  final Workspace workspace;

  /// A browser keeps only the settings, the reading places and the bookmarks.
  @visibleForTesting
  final bool isBrowser;

  @override
  State<KeptView> createState() => _KeptViewState();
}

class _KeptViewState extends State<KeptView> {
  // Null until the first look at the disk has ended.
  FilesOnDisk? _recent;
  ({int left, int open})? _work;
  ({int files, int bookmarks, int size})? _places;
  ({SignatureArt? art, int size})? _signature;
  ({int count, int size})? _details;
  int? _temporary;

  /// Those that the last look could not read.
  final _unread = <KeptPart>{};
  final _looks = ChangeQueue();

  /// The look that has not started yet.
  Future<void>? _nextLook;
  bool _isShown = false;
  bool _isBusy = false;

  /// What is being deleted at this moment.
  Set<KeptPart> _deleting = const {};

  RecentFiles get _recentFiles => widget.workspace.recentFiles;
  DraftStore get _drafts => widget.workspace.drafts;
  bool get _keepsFiles => readingMemory.current.value.keepsFiles;
  int get _starred => _recentFiles.files.where((file) => file.isStarred).length;

  late final _changes = Listenable.merge([_recentFiles, _drafts, readingMemory.current]);

  /// Another window of the app may have changed something.
  late final _lifecycle = AppLifecycleListener(onResume: _open);

  @override
  void initState() {
    super.initState();
    _lifecycle;
    _changes.addListener(_look);
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    // On a computer this page is kept behind an open file.
    final isShown = TickerMode.valuesOf(context).enabled;
    if (isShown && !_isShown) unawaited(_open());
    _isShown = isShown;
  }

  @override
  void dispose() {
    _changes.removeListener(_look);
    _lifecycle.dispose();
    super.dispose();
  }

  /// Takes away what is of no use any more, and looks at the rest.
  Future<void> _open() async {
    unawaited(_look());
    if (widget.isBrowser) return;
    try {
      await (ShareFolder().tidy(), _drafts.load()).wait;
    } on Object {
      // The numbers are still those on the disk.
    }
    await _look();
  }

  /// One look after the other, so that the last one has the last word. Each part shows as soon as it is known.
  Future<void> _look() => _nextLook ??= _looks.add(() async {
    _nextLook = null;
    Future<void> read(KeptPart part, Future<void> Function() read) async {
      try {
        await read();
        _unread.remove(part);
      } on Object {
        _unread.add(part);
      }
      if (mounted) setState(() {});
    }

    await Future.wait([
      read(KeptPart.places, () async => _places = await readingMemory.extent()),
      if (!widget.isBrowser) ...[
        read(KeptPart.recent, () async => _recent = await _recentFiles.onDisk()),
        read(KeptPart.work, () async => _work = await _drafts.sizes()),
        read(KeptPart.signature, () async {
          final (art, size) = await (signatureStore.load(), signatureStore.size()).wait;
          _signature = (art: art, size: size);
        }),
        read(KeptPart.details, () async {
          final (texts, size) = await (detailsStore.load(), detailsStore.size()).wait;
          _details = (count: texts.length, size: size);
        }),
        read(KeptPart.temporary, () async => _temporary = await ShareFolder().size()),
      ],
    ]);
  });

  // What there is

  Iterable<KeptPart> get _parts => widget.isBrowser ? const [KeptPart.places] : KeptPart.values;

  /// In bytes. Null while nobody knows.
  int? _sizeOf(KeptPart part) => switch (part) {
    KeptPart.recent => _recent?.size,
    KeptPart.work => _work?.left,
    KeptPart.places => _places?.size,
    KeptPart.signature => _signature?.size,
    KeptPart.details => _details?.size,
    KeptPart.temporary => _temporary,
  };

  /// Whether there is something to delete, or may be.
  bool _has(KeptPart part) =>
      _unread.contains(part) ||
      switch (part) {
        KeptPart.recent => (_recent?.count ?? 0) > 0 || _recentFiles.files.isNotEmpty,
        KeptPart.work => _drafts.unfinished.isNotEmpty,
        _ => (_sizeOf(part) ?? 0) > 0,
      };

  bool get _isCounting => _parts.any((part) => _sizeOf(part) == null && !_unread.contains(part));

  /// Such as '8 copies, 34 MB'.
  String _amountOf(Words words, KeptPart part) {
    if (_unread.contains(part)) return words.keptNotRead;
    final size = _sizeOf(part);
    if (size == null) return words.keptCounting;
    final sizeText = words.apart(fileSizeText(size));
    return switch (part) {
      KeptPart.signature when size > 0 && _signature?.art == null => words.keptNotRead,
      KeptPart.signature => size > 0 ? words.savedSignatureKept : words.savedSignatureNone,
      KeptPart.details when size > 0 && _details?.count == 0 => words.keptNotRead,
      KeptPart.details => size > 0 ? words.detailsKept(_details!.count) : words.detailsNone,
      _ when !_has(part) => words.keptNone,
      KeptPart.recent => words.keptCopies(_recent!.count, sizeText),
      KeptPart.work => words.keptWork(_drafts.unfinished.length, sizeText),
      KeptPart.places => words.readingPlacesOf(_places!.files),
      KeptPart.temporary => sizeText,
    };
  }

  /// How long the app keeps it, where that has an end.
  String? _stayOf(Words words, KeptPart part) => switch (part) {
    KeptPart.work => words.workStays(DraftStay.days),
    KeptPart.temporary => words.temporaryCopiesText,
    _ => null,
  };

  // Deleting

  /// Runs [action] unless another one waits for an answer or for the disk.
  Future<void> _alone(Future<void> Function() action) async {
    if (_isBusy) return;
    _isBusy = true;
    try {
      await action();
    } finally {
      _isBusy = false;
      if (mounted && _deleting.isNotEmpty) setState(() => _deleting = const {});
    }
  }

  /// Throws when something of the part is left.
  Future<void> _deletePart(KeptPart part, {required bool keepStarred}) => switch (part) {
    KeptPart.recent => _recentFiles.clear(keepStarred: keepStarred),
    KeptPart.work => _deleteWork(),
    KeptPart.places => readingMemory.forgetAll(),
    KeptPart.signature => signatureStore.delete(),
    KeptPart.details => detailsStore.clear(),
    KeptPart.temporary => ShareFolder().clear(),
  };

  Future<void> _deleteWork() async {
    DraftException? problem;
    for (final work in _drafts.unfinished) {
      try {
        await widget.workspace.throwAway(work);
      } on DraftException catch (error) {
        problem = error;
      }
    }
    // What another window of the app has opened meanwhile is not left behind.
    if (problem != null && _drafts.unfinished.isNotEmpty) throw problem;
  }

  /// Deletes [parts], each also when another one fails. Then says [done], or what is left.
  Future<void> _delete(List<KeptPart> parts, {bool keepStarred = false, String? done}) async {
    Future<Set<KeptPart>> failing(Iterable<KeptPart> parts) async {
      final left = <KeptPart>{};
      for (final part in parts) {
        try {
          await _deletePart(part, keepStarred: keepStarred);
        } on Object {
          left.add(part);
        }
      }
      return left;
    }

    setState(() => _deleting = parts.toSet());
    // What needs no room makes some for the others, which then may work the second time.
    var left = await failing([...parts.where((part) => !part.writes), ...parts.where((part) => part.writes)]);
    left = await failing(left);
    if (left.contains(KeptPart.recent) && await _areCopiesGone(keepStarred: keepStarred)) {
      left = left.difference({KeptPart.recent}).union({KeptPart.places});
    }
    if (!mounted) return;
    final words = context.words;
    String names(Iterable<KeptPart> parts) => parts.map((part) => part.title(words)).join(words.listGap);
    showMessage(
      context,
      left.isNotEmpty
          ? words.partsNotDeleted(names(KeptPart.values.where(left.contains)))
          : done ?? words.partsDeleted(names(parts)),
    );
    unawaited(_look());
  }

  /// With the copies go the places of their files. Whether only those are left when that failed.
  Future<bool> _areCopiesGone({required bool keepStarred}) async {
    try {
      final files = _recentFiles.files;
      return files.every((file) => keepStarred && file.isStarred) &&
          (await _recentFiles.onDisk()).count == files.length;
    } on Object {
      return false;
    }
  }

  void _askAndDelete(KeptPart part) => unawaited(
    _alone(() async {
      final words = context.words;
      Future<bool> ask(String title, String text) =>
          askYesOrNo(context, title: title, text: text, no: words.cancel, yes: words.delete, deletes: true);
      switch (part) {
        case KeptPart.recent:
          final keepStarred = await showDialog<bool>(
            context: context,
            builder: (context) => ClearRecentDialog(starred: _starred),
          );
          if (keepStarred != null) await _delete([part], keepStarred: keepStarred);
          return;
        case KeptPart.work:
          final work = _drafts.unfinished;
          final size = words.apart(fileSizeText(_work?.left ?? 0));
          final text = [
            words.deleteWorkText(work.length, size),
            if (work.any((work) => work.isNew ?? true)) words.deleteNewWork,
          ].join('\n\n');
          if (!await ask(words.deleteWorkTitle, text)) return;
        case KeptPart.places:
          final bookmarks = _places?.bookmarks ?? 0;
          if (bookmarks > 0 && !await ask(words.forgetPlacesTitle, words.forgetPlacesText(bookmarks))) return;
        case KeptPart.signature:
          final wantsThat = switch (_signature?.art) {
            final art? => await showSignature(context, art),
            null => await ask(words.deleteUnreadableTitle, words.deleteUnreadableText),
          };
          if (!wantsThat) return;
          await _delete([part], done: words.signatureDeleted);
          return;
        case KeptPart.details:
          final wantsThat = (_details?.count ?? 0) > 0
              ? await showDetails(context)
              : await ask(words.deleteUnreadableDetails, words.deleteUnreadableDetailsText);
          // The person may have deleted only some of them.
          unawaited(_look());
          if (!wantsThat) return;
        case KeptPart.temporary:
          if (!await ask(words.deleteTemporaryTitle, words.deleteTemporaryText)) return;
      }
      await _delete([part]);
    }),
  );

  void _deleteEverything() => unawaited(
    _alone(() async {
      final parts = _parts.where(_has).toList();
      final words = context.words;
      final confirmed = await showDialog<bool>(
        context: context,
        builder: (context) => _EverythingDialog(
          parts: [
            for (final part in parts)
              (
                icon: part.icon,
                title: part.title(words),
                text: [
                  _amountOf(words, part),
                  if (part == KeptPart.recent && _starred > 0) words.starredGoToo(_starred),
                  if (part == KeptPart.work && _drafts.unfinished.any((work) => work.isNew ?? true))
                    words.deleteNewWork,
                ].join('\n'),
              ),
          ],
          hasOpenFiles: (_work?.open ?? 0) > 0,
        ),
      );
      if (confirmed == true) await _delete(parts, done: words.everythingDeleted);
    }),
  );

  void _keepFiles(bool keeps) => unawaited(
    _alone(() async {
      if (!keeps) {
        if (!await askToStopKeeping(context, starred: _starred) || !mounted) return;
        setState(() => _deleting = const {KeptPart.recent, KeptPart.places});
      }
      try {
        await _recentFiles.keepFiles(keeps);
      } on Object {
        if (mounted) showMessage(context, context.words.listNotChanged);
      }
      unawaited(_look());
    }),
  );

  // Layout

  @override
  Widget build(BuildContext context) {
    final words = context.words;
    final hasSomething = _parts.any(_has);
    return Align(
      alignment: Alignment.topCenter,
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 680),
        child: SingleChildScrollView(
          padding: const EdgeInsets.symmetric(vertical: 8),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              _buildTotal(context),
              const SizedBox(height: 8),
              for (final part in _parts)
                if (part != KeptPart.temporary || _has(part)) ...[
                  if (part != _parts.first) const Divider(height: 1, indent: 16, endIndent: 16),
                  _buildPart(context, part),
                  if (part == KeptPart.work && (_work?.open ?? 0) > 0) ...[
                    const Divider(height: 1, indent: 16, endIndent: 16),
                    _KeptTile(
                      icon: Icons.file_open_outlined,
                      title: words.keptOpen,
                      text: words.keptOpenText(words.apart(fileSizeText(_work!.open))),
                    ),
                  ],
                ],
              if (!widget.isBrowser) ...[
                const Divider(height: 1, indent: 16, endIndent: 16),
                SwitchListTile(
                  title: Text(words.keepRecent),
                  subtitle: Text(
                    _keepsFiles ? words.keepRecentOn(defaultTargetPlatform.name) : words.keepRecentOff,
                  ),
                  value: _keepsFiles,
                  onChanged: _deleting.isEmpty ? _keepFiles : null,
                ),
                Padding(
                  padding: const EdgeInsets.fromLTRB(16, 16, 16, 8),
                  child: OutlinedButton.icon(
                    onPressed: hasSomething && _deleting.isEmpty ? _deleteEverything : null,
                    icon: const Icon(Icons.delete_outline),
                    label: Text(words.deleteEverything),
                  ),
                ),
              ],
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 8, 16, 16),
                child: Text(
                  words.settingsKeptToo,
                  style: TextStyle(color: Theme.of(context).colorScheme.onSurfaceVariant),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildTotal(BuildContext context) {
    final words = context.words;
    final theme = Theme.of(context);
    final colors = theme.colorScheme;
    final total = words.apart(
      fileSizeText(_parts.fold(_work?.open ?? 0, (sum, part) => sum + (_sizeOf(part) ?? 0))),
    );
    return Card.filled(
      margin: const EdgeInsets.fromLTRB(16, 8, 16, 8),
      color: colors.secondaryContainer,
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: DefaultTextStyle.merge(
          style: TextStyle(color: colors.onSecondaryContainer),
          child: MergeSemantics(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              spacing: 4,
              children: [
                Text(
                  _isCounting
                      ? words.keptCounting
                      : _unread.isEmpty
                      ? total
                      : words.keptAtLeast(total),
                  style: theme.textTheme.headlineSmall?.copyWith(color: colors.onSecondaryContainer),
                ),
                Text(widget.isBrowser ? words.keptInBrowser : words.keptOnDevice),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildPart(BuildContext context, KeptPart part) {
    final words = context.words;
    final title = part.title(words);
    final isShown = switch (part) {
      KeptPart.signature => _signature?.art != null,
      KeptPart.details => (_details?.count ?? 0) > 0,
      _ => false,
    };
    return _KeptTile(
      icon: part.icon,
      title: title,
      text: [
        _deleting.contains(part) ? words.deletingNow : _amountOf(words, part),
        ?_stayOf(words, part),
      ].join('\n'),
      button: !_has(part)
          ? null
          : TextButton(
              onPressed: _deleting.isEmpty ? () => _askAndDelete(part) : null,
              child: Text(
                isShown ? words.show : words.delete,
                semanticsLabel: !isShown
                    ? words.deleteName(title)
                    : part == KeptPart.signature
                    ? words.showSignature
                    : words.showDetails,
              ),
            ),
    );
  }
}

/// A line of the page. The [button] goes below the text where the letters are too large for both.
class _KeptTile extends StatelessWidget {
  const _KeptTile({required this.icon, required this.title, required this.text, this.button});
  final IconData icon;
  final String title, text;
  final Widget? button;

  @override
  Widget build(BuildContext context) => LayoutBuilder(
    builder: (context, constraints) {
      final isBeside = constraints.maxWidth >= 320 * MediaQuery.textScalerOf(context).scale(1);
      return ListTile(
        contentPadding: EdgeInsetsDirectional.only(start: 16, end: button == null ? 16 : 8),
        leading: Icon(icon, color: Theme.of(context).colorScheme.primary),
        title: Text(title),
        subtitle: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(text),
            if (!isBeside && button != null) Align(alignment: AlignmentDirectional.centerEnd, child: button),
          ],
        ),
        trailing: isBeside ? button : null,
      );
    },
  );
}

/// Pops with true to delete all [parts].
class _EverythingDialog extends StatelessWidget {
  const _EverythingDialog({required this.parts, required this.hasOpenFiles});
  final List<({IconData icon, String title, String text})> parts;
  final bool hasOpenFiles;

  @override
  Widget build(BuildContext context) {
    final words = context.words;
    final theme = Theme.of(context);
    return AlertDialog(
      scrollable: true,
      title: Text(words.deleteEverythingTitle),
      content: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        spacing: 12,
        children: [
          Text(words.deleteEverythingText),
          for (final (:icon, :title, :text) in parts)
            MergeSemantics(
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                spacing: 12,
                children: [
                  Icon(icon, size: 20, color: theme.colorScheme.primary),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(title, style: theme.textTheme.titleSmall),
                        Text(text),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          Text([words.everythingElseStays, if (hasOpenFiles) words.openFilesStay].join(' ')),
        ],
      ),
      actions: [
        PlainButton(words.cancel, onPressed: () => Navigator.pop(context)),
        DeleteButton(words.deleteEverything, onPressed: () => Navigator.pop(context, true)),
      ],
    );
  }
}
