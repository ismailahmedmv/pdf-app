import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/semantics.dart';
import 'package:material_ui/material_ui.dart';

import '../core/app_info.dart';
import '../core/change_document.dart';
import '../core/open_document.dart';
import '../core/pdf_file.dart';
import '../core/theme.dart';
import '../drafts/draft_stay.dart';
import '../drafts/draft_store.dart';
import '../files/file_service.dart';
import '../files/recent_files.dart';
import '../scan/scanner.dart';
import '../tools/document_tools.dart';
import '../tools/tool_list.dart';
import '../words/words.dart';
import '../workspace/last_files.dart';
import '../workspace/workspace.dart';
import 'file_list.dart';
import 'file_menu.dart';
import 'file_previews.dart';
import 'file_tools.dart';
import 'first_screen.dart';
import 'help_view.dart';
import 'kept_view.dart';
import 'language_question.dart';
import 'last_files_card.dart';
import 'pick_file.dart';
import 'settings_view.dart';
import 'tool_cards.dart';
import 'unfinished_card.dart';

/// The parts of the home screen. A computer has no [files] and no [search]: its [home] shows and searches all files.
enum HomeView {
  home,
  files,
  tools,
  search,
  settings,

  /// Behind the settings.
  kept,
  help;

  /// Where the way back leads.
  HomeView get parent => this == kept || this == help ? settings : home;

  /// Whether this is a tab at the bottom of a phone and a tablet.
  bool get isTab => index < settings.index;
}

/// Everything outside an open file. A phone and a tablet have tabs at the bottom, a computer has a list at the left.
class HomePage extends StatefulWidget {
  const HomePage({super.key, required this.workspace, required this.view, required this.isFileComing});

  final Workspace workspace;

  /// The part in sight. Kept by whoever handles the system's way back.
  final ValueNotifier<HomeView> view;

  /// See `IncomingFiles.isComing`.
  final ValueListenable<bool> isFileComing;

  @override
  State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  late final _previews = FilePreviews(_recentFiles);
  final _search = TextEditingController();
  bool _onlyStarred = false;
  bool _isByName = true;
  bool _isBusy = false;

  /// Runs before the sign for a file on its way comes, and while it has to stay.
  Timer? _signTimer;
  bool _showsComing = false;

  RecentFiles get _recentFiles => widget.workspace.recentFiles;

  @override
  void initState() {
    super.initState();
    unawaited(_loadRecent());
    widget.isFileComing.addListener(_onComing);
    _onComing();
  }

  @override
  void dispose() {
    widget.isFileComing.removeListener(_onComing);
    _signTimer?.cancel();
    _search.dispose();
    super.dispose();
  }

  /// Most files are there before anybody could see a sign. One that comes stays for a moment, or it would only blink.
  void _onComing() {
    final isComing = widget.isFileComing.value;
    if (_showsComing) {
      if (!isComing && !(_signTimer?.isActive ?? false)) setState(() => _showsComing = false);
      return;
    }
    _signTimer?.cancel();
    if (!isComing) return;
    _signTimer = Timer(const Duration(milliseconds: 300), () {
      setState(() => _showsComing = true);
      _signTimer = Timer(const Duration(milliseconds: 500), _onComing);
      // This screen is out of sight then, but not its messages.
      if (widget.workspace.active != null) {
        showMessage(Navigator.of(context).context, context.words.fileComing);
      }
    });
  }

  Future<void> _loadRecent() async {
    try {
      await _recentFiles.load();
    } on Object {
      // The app works without the shortcuts.
    }
  }

  void _show(HomeView view, {bool onlyStarred = false}) {
    setState(() => _onlyStarred = onlyStarred);
    widget.view.value = view;
  }

  // Opening files

  /// Runs [action] once at a time, with a message if the file cannot be read.
  Future<void> _run(Future<void> Function() action) async {
    if (_isBusy) return;
    setState(() => _isBusy = true);
    try {
      await action();
    } on Object {
      if (mounted) showMessage(context, context.words.fileNotRead);
    } finally {
      if (mounted) setState(() => _isBusy = false);
    }
  }

  Future<void> _read(PdfFile file, {DocumentTool? tool}) async {
    if (mounted) await widget.workspace.open(context, file, tool: tool);
  }

  Future<void> _open() => _run(() async {
    final file = await fileService.pickPdf();
    if (file != null) await _read(file);
  });

  Future<void> _use(Tool tool) async {
    switch (tool) {
      case FileTool():
        await _run(() => startFileTool(context, widget.workspace, tool));
      case DocumentTool():
        final file = await pickFileFor(context, tool, recentFiles: _recentFiles, previews: _previews);
        if (file != null) await _run(() => _read(file, tool: tool));
    }
  }

  // Unfinished work

  /// Runs [action], and shows what it says when it does not work.
  Future<void> _withDraft(Future<void> Function() action) => _run(() async {
    try {
      await action();
    } on DraftException catch (error) {
      if (mounted) showMessage(context, error.message(context.words));
    }
  });

  void _goOn(UnfinishedWork work) => _withDraft(() => widget.workspace.goOn(context, work));

  /// The notice and its button go away with that, so this says what has happened.
  Future<void> _keep(UnfinishedWork work) => _withDraft(() async {
    await widget.workspace.drafts.keep(work);
    if (!mounted) return;
    final news = context.words.workKept(DraftStay.days);
    showMessage(context, news);
    // Only on Android a screen reader says what the message says.
    if (SemanticsBinding.instance.semanticsEnabled && MediaQuery.supportsAnnounceOf(context)) {
      unawaited(SemanticsService.sendAnnouncement(View.of(context), news, Directionality.of(context)));
    }
  });

  Future<void> _throwAway(UnfinishedWork work) async {
    final words = context.words;
    final name = switch (work.name) {
      null => null,
      final name => words.apart(name),
    };
    final keeps = await askWhich(
      context,
      title: words.throwWorkTitle,
      text: switch (name) {
        null => words.throwWorkText,
        _ when work.isNew ?? false => words.throwNewWorkText(name),
        _ => words.throwChangedWorkText(name),
      },
      no: words.throwAway,
      yes: words.keepIt,
      deletes: false,
    );
    if (keeps == false) await _withDraft(() => widget.workspace.throwAway(work));
  }

  /// What the person can go on with: work that was not saved, and on a computer the files that were open last time.
  Widget _buildLeft({EdgeInsets margin = const EdgeInsets.fromLTRB(16, 8, 16, 8)}) => SliverToBoxAdapter(
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        UnfinishedCard(
          drafts: widget.workspace.drafts,
          onGoOn: _goOn,
          onKeep: _keep,
          onThrowAway: _throwAway,
          margin: margin,
        ),
        LastFilesCard(
          lastFiles: _lastFiles,
          onOpen: _openLast,
          onClose: () => _lastFiles.forget().ignore(),
          margin: margin,
        ),
      ],
    ),
  );

  LastFiles get _lastFiles => widget.workspace.lastFiles;

  void _openLast() => _run(() async {
    if (await widget.workspace.openLast(context) || !mounted) return;
    // This screen may be out of sight, with its messages.
    showMessage(Navigator.of(context).context, context.words.someFilesGone);
  });

  // Recent files

  /// Runs [action] with the contents of [recent], or says that it is gone.
  Future<void> _with(RecentFile recent, Future<void> Function(PdfFile file) action) => _run(() async {
    final file = await _recentFiles.open(recent);
    if (file != null) return action(file);
    if (mounted) showMessage(context, context.words.fileGone(context.words.apart(recent.name)));
  });

  void _openRecent(RecentFile recent, {DocumentTool? tool}) =>
      unawaited(_with(recent, (file) => _read(file, tool: tool)));

  Future<void> _share(RecentFile recent, Rect? origin) => _with(recent, (file) async {
    try {
      await fileService.share(file, origin: origin);
    } on Object {
      if (mounted) showMessage(context, context.words.sharingFailed);
    }
  });

  void _showMenu(BuildContext button, RecentFile recent) {
    final origin = placeOf(button);
    final words = context.words;
    unawaited(
      showFileMenu(
        button,
        recent,
        previews: _previews,
        recentFiles: _recentFiles,
        actions: [
          recent.isStarred
              ? FileAction(Icons.star, words.removeStar, () => _star(recent))
              : FileAction(Icons.star_border, words.addStar, () => _star(recent)),
          if (fileService.canShare)
            FileAction(
              Icons.share_outlined,
              words.share,
              () => _share(recent, origin),
              note: words.shareHint,
            ),
          for (final tool in [signTool, editTool, arrangeTool, shrinkTool])
            FileAction(tool.icon, tool.label(words), () => _openRecent(recent, tool: tool)),
          FileAction(
            Icons.close,
            words.removeFromList,
            () => _remove(recent),
            note: words.removeFromListHint,
          ),
        ],
      ),
    );
  }

  /// Unlike [_run], does not skip a second change that comes quickly. The list takes them in turn.
  Future<void> _change(Future<void> Function() change) async {
    try {
      await change();
    } on Object {
      if (mounted) showMessage(context, context.words.listNotChanged);
    }
  }

  Future<void> _star(RecentFile recent) => _change(() async {
    final hasRoom = await _recentFiles.setStarred(recent, !recent.isStarred);
    if (hasRoom || !mounted) return;
    showMessage(context, context.words.mostStars(_recentFiles.maxStarred));
  });

  Future<void> _remove(RecentFile recent) => _change(() async {
    final bookmarks = await _recentFiles.bookmarkCount(recent);
    if (!mounted) return;
    if (recent.isStarred || bookmarks > 0) {
      final confirmed = await askYesOrNo(
        context,
        title: context.words.removeFileTitle(context.words.apart(recent.name)),
        text: recent.isStarred
            ? context.words.removeStarredText(bookmarks)
            : context.words.removeFileText(bookmarks),
        no: context.words.cancel,
        yes: context.words.remove,
        deletes: true,
      );
      if (!confirmed) return;
    }
    await _recentFiles.remove(recent);
  });

  /// Whether the person wants a list at all.
  bool get _keepsFiles => _recentFiles.memory?.current.value.keepsFiles ?? true;

  /// Whether the app still has to ask for the language.
  bool get _hasNoLanguage => switch (_recentFiles.memory?.current.value) {
    null => false,
    final settings => settings.language == null,
  };

  // Layout

  @override
  Widget build(BuildContext context) => ListenableBuilder(
    listenable: Listenable.merge([
      _recentFiles,
      _recentFiles.memory?.current,
      widget.workspace.drafts,
      _lastFiles,
      widget.view,
      _search,
    ]),
    builder: (context, _) => switch (ScreenKind.of(context)) {
      _ when _hasNoLanguage => LanguageQuestion(
        onChoose: (language) => changeLanguage(this.context, language),
      ),
      ScreenKind.computer => _buildForComputer(context),
      _ => _buildWithTabs(context),
    },
  );

  List<RecentFile> get _files => [
    for (final file in _recentFiles.files)
      if (file.isStarred || !_onlyStarred) file,
  ];

  SliverFiles _buildFiles(List<RecentFile> files, {bool isTable = false}) => SliverFiles(
    files: files,
    previews: _previews,
    onOpen: _openRecent,
    onStar: _star,
    onMore: _showMenu,
    isTable: isTable,
  );

  Widget _buildOpenButton() => FilledButton.icon(
    onPressed: _open,
    icon: const Icon(Icons.folder_open),
    label: Text(context.words.openPdf),
  );

  /// Whether nothing was opened yet, or the list was cleared.
  bool get _isFirstTime => _recentFiles.files.isEmpty && _keepsFiles;

  /// Nothing until the list is loaded, so that this does not flash up before it.
  Widget _buildFirstScreen() => SliverToBoxAdapter(
    child: _recentFiles.isLoaded ? FirstScreen(onOpen: _open, onUse: _use) : null,
  );

  /// Where the list would be.
  Widget _buildListIsOff(BuildContext context) => Padding(
    padding: const EdgeInsets.all(24),
    child: Column(
      mainAxisAlignment: MainAxisAlignment.center,
      crossAxisAlignment: CrossAxisAlignment.start,
      spacing: 12,
      children: [
        Semantics(
          header: true,
          child: Text(context.words.listIsOff, style: Theme.of(context).textTheme.headlineSmall),
        ),
        Text(
          context.words.listIsOffText(context.words.whatAppKeeps),
          style: Theme.of(context).textTheme.bodyLarge,
        ),
        _buildOpenButton(),
        TextButton(onPressed: () => _show(HomeView.kept), child: Text(context.words.whatAppKeeps)),
      ],
    ),
  );

  Widget _buildNote(String text) => SliverToBoxAdapter(
    child: Padding(
      padding: const EdgeInsets.all(16),
      child: Semantics(liveRegion: true, child: Text(text)),
    ),
  );

  // Phone and tablet

  /// Smaller where the letters are too large for the bar, rather than cut off.
  Widget _buildTitle(String title) => FittedBox(fit: BoxFit.scaleDown, child: Text(title));

  /// Whether the button to open a file lies over the list. In a low window it would cover the tools, and with something
  /// to go on with the buttons for that. Then it comes before the list.
  bool _isButtonOverList(BuildContext context) =>
      widget.workspace.drafts.unfinished.isEmpty &&
      _lastFiles.offered.isEmpty &&
      MediaQuery.sizeOf(context).height >= 480 * MediaQuery.textScalerOf(context).scale(1);

  Widget _buildWithTabs(BuildContext context) {
    final view = widget.view.value;
    final colors = Theme.of(context).colorScheme;
    return Scaffold(
      appBar: AppBar(
        leading: view.isTab
            ? null
            : IconButton(
                tooltip: context.words.back,
                icon: const Icon(Icons.arrow_back),
                onPressed: () => _show(view.parent),
              ),
        title: _buildTitle(switch (view) {
          HomeView.home => appName,
          HomeView.files => context.words.filesTab,
          HomeView.tools => context.words.toolsTab,
          HomeView.search => context.words.search,
          HomeView.settings => context.words.settingsAndAbout,
          HomeView.kept => context.words.whatAppKeeps,
          HomeView.help => context.words.helpTitle,
        }),
        actions: [
          if (view == HomeView.home)
            IconButton(
              tooltip: context.words.settingsAndAbout,
              icon: const Icon(Icons.settings_outlined),
              onPressed: () => _show(HomeView.settings),
            ),
          const SizedBox(width: 4),
        ],
        // Along the lower edge of the bar, so that nothing moves when it comes and goes.
        flexibleSpace: _isBusy || _showsComing
            ? const Align(alignment: Alignment.bottomCenter, child: LinearProgressIndicator())
            : null,
      ),
      body: SafeArea(
        child: switch (view) {
          HomeView.home => _buildHome(context),
          HomeView.files => _buildAllFiles(context),
          HomeView.tools => _buildTools(context),
          HomeView.search => _buildSearch(context),
          HomeView.settings => SettingsView(onShow: _show),
          HomeView.kept => KeptView(workspace: widget.workspace),
          HomeView.help => const HelpView(),
        },
      ),
      floatingActionButton:
          view == HomeView.home && _recentFiles.files.isNotEmpty && _isButtonOverList(context)
          ? FloatingActionButton.extended(
              onPressed: _open,
              backgroundColor: colors.primary,
              foregroundColor: colors.onPrimary,
              icon: const Icon(Icons.folder_open),
              label: Text(context.words.openPdf),
            )
          : null,
      bottomNavigationBar: !view.isTab
          ? null
          : ColoredBox(
              color: colors.surfaceContainer,
              child: Center(
                heightFactor: 1,
                child: ConstrainedBox(
                  constraints: const BoxConstraints(maxWidth: 680),
                  child: NavigationBar(
                    selectedIndex: view.index,
                    onDestinationSelected: (index) => _show(HomeView.values[index]),
                    destinations: [
                      for (final (icon, label) in [
                        (Icons.home_outlined, context.words.homeTab),
                        (Icons.folder_outlined, context.words.filesTab),
                        (Icons.handyman_outlined, context.words.toolsTab),
                        (Icons.search, context.words.search),
                      ])
                        NavigationDestination(icon: Icon(icon), label: label),
                    ],
                  ),
                ),
              ),
            ),
    );
  }

  bool _isTablet(BuildContext context) => ScreenKind.of(context) == ScreenKind.tablet;

  Widget _buildHome(BuildContext context) {
    if (_isFirstTime) {
      return CustomScrollView(
        key: const PageStorageKey(HomeView.home),
        slivers: [
          _buildLeft(),
          SliverPadding(padding: const EdgeInsets.all(16), sliver: _buildFirstScreen()),
        ],
      );
    }
    final files = _files;
    final isTablet = _isTablet(context);
    final isButtonOverList = _isButtonOverList(context);
    final tools = [
      if (canScan) scanTool,
      signTool,
      combineTool,
      if (isTablet || !canScan) arrangeTool,
      shrinkTool,
      if (isTablet) protectTool,
    ];
    return CustomScrollView(
      key: const PageStorageKey(HomeView.home),
      slivers: [
        _buildLeft(),
        if (_recentFiles.files.isNotEmpty && !isButtonOverList)
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.fromLTRB(16, 8, 16, 8),
              child: Align(alignment: AlignmentDirectional.centerStart, child: _buildOpenButton()),
            ),
          ),
        SliverToBoxAdapter(
          child: ToolShortcuts(
            buttons: [
              for (final tool in tools)
                (
                  icon: tool.icon,
                  label: switch (tool) {
                    _ when !isTablet && tool == scanTool => context.words.toolScanShort,
                    _ when !isTablet && tool == combineTool => context.words.toolCombineShort,
                    _ => tool.label(context.words),
                  },
                  onPressed: () => _use(tool),
                ),
              (
                icon: Icons.handyman_outlined,
                label: context.words.allTools,
                onPressed: () => _show(HomeView.tools),
              ),
            ],
          ),
        ),
        if (_recentFiles.files.isEmpty)
          SliverFillRemaining(hasScrollBody: false, child: _buildListIsOff(context))
        else ...[
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
              child: Wrap(
                spacing: 8,
                children: [
                  for (final starred in [false, true])
                    ChoiceChip(
                      label: Text(starred ? context.words.starred : context.words.recent),
                      selected: _onlyStarred == starred,
                      onSelected: (_) => setState(() => _onlyStarred = starred),
                    ),
                ],
              ),
            ),
          ),
          if (files.isEmpty) _buildNote(context.words.noneStarred),
          _buildFiles(files),
          SliverPadding(padding: EdgeInsets.only(bottom: isButtonOverList ? 88 : 16)),
        ],
      ],
    );
  }

  Widget _buildAllFiles(BuildContext context) {
    final files = [..._recentFiles.files];
    if (_isByName) files.sort((a, b) => a.name.toLowerCase().compareTo(b.name.toLowerCase()));
    final starts = [
      (Icons.folder_open, context.words.browseDevice, context.words.browseDeviceHint, _open),
      for (final tool in [picturesTool, if (canScan) scanTool])
        (tool.icon, tool.label(context.words), tool.description(context.words), () => _use(tool)),
    ];
    return CustomScrollView(
      key: const PageStorageKey(HomeView.files),
      slivers: [
        SliverToBoxAdapter(
          child: _isTablet(context)
              ? Padding(
                  padding: const EdgeInsets.fromLTRB(16, 8, 16, 16),
                  child: ToolCards(
                    cards: [
                      for (final (icon, title, subtitle, start) in starts)
                        ToolCard(icon, title, subtitle, onTap: start),
                    ],
                  ),
                )
              : Column(
                  children: [
                    for (final (icon, title, subtitle, start) in starts)
                      ListTile(
                        leading: Icon(icon, color: Theme.of(context).colorScheme.primary),
                        title: Text(title),
                        subtitle: Text(subtitle),
                        onTap: start,
                      ),
                    if (files.isNotEmpty) const Divider(indent: 16, endIndent: 16),
                  ],
                ),
        ),
        if (files.isNotEmpty) ...[
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsetsDirectional.only(start: 16, end: 4),
              // Large letters need a line for each.
              child: Wrap(
                alignment: WrapAlignment.spaceBetween,
                crossAxisAlignment: WrapCrossAlignment.center,
                children: [
                  SectionTitle(context.words.openedInApp),
                  TextButton.icon(
                    onPressed: () => setState(() => _isByName = !_isByName),
                    icon: const Icon(Icons.sort),
                    label: Text(
                      _isByName ? context.words.byName : context.words.newestFirst,
                      semanticsLabel: _isByName ? context.words.byNameLabel : context.words.newestFirstLabel,
                    ),
                  ),
                ],
              ),
            ),
          ),
          _buildFiles(files),
        ],
        const SliverPadding(padding: EdgeInsets.only(bottom: 16)),
      ],
    );
  }

  Widget _buildTools(BuildContext context) => SingleChildScrollView(
    key: const PageStorageKey(HomeView.tools),
    child: _isTablet(context)
        ? Padding(
            padding: const EdgeInsets.fromLTRB(16, 8, 16, 0),
            child: ToolCardGroups(onChoose: _use),
          )
        : ToolList(onChoose: _use),
  );

  Widget _buildSearch(BuildContext context) {
    final search = _search.text.trim();
    final found = search.isEmpty ? const <RecentFile>[] : findByName(_recentFiles.files, search);
    return Align(
      alignment: AlignmentDirectional.topStart,
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 600),
        child: CustomScrollView(
          slivers: [
            SliverToBoxAdapter(
              child: Padding(
                padding: const EdgeInsets.fromLTRB(16, 8, 16, 0),
                child: FileSearchField(controller: _search, autofocus: true),
              ),
            ),
            if (search.isNotEmpty)
              _buildNote(found.isEmpty ? context.words.noneNamed : context.words.namesFound(found.length)),
            _buildFiles(found),
            _buildNote(context.words.nameSearchNote),
          ],
        ),
      ),
    );
  }

  // Computer

  Widget _buildForComputer(BuildContext context) {
    final view = widget.view.value;
    final showsFiles = view.isTab && view != HomeView.tools;
    return Scaffold(
      body: Row(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          _buildSideList(context, [
            (Icons.history, context.words.recent, showsFiles && !_onlyStarred, () => _show(HomeView.home)),
            (
              Icons.star_border,
              context.words.starred,
              showsFiles && _onlyStarred,
              () => _show(HomeView.home, onlyStarred: true),
            ),
            (
              Icons.handyman_outlined,
              context.words.allTools,
              view == HomeView.tools,
              () => _show(HomeView.tools),
            ),
          ]),
          const VerticalDivider(width: 1),
          Expanded(
            child: Column(
              children: [
                SizedBox(height: 4, child: _isBusy || _showsComing ? const LinearProgressIndicator() : null),
                Expanded(
                  child: switch (view) {
                    HomeView.tools => _buildComputerTools(),
                    HomeView.settings => _buildComputerPage(null, SettingsView(onShow: _show)),
                    HomeView.kept => _buildComputerPage(
                      context.words.whatAppKeeps,
                      KeptView(workspace: widget.workspace),
                    ),
                    HomeView.help => _buildComputerPage(context.words.helpTitle, const HelpView()),
                    _ => _buildComputerFiles(context),
                  },
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildSideList(BuildContext context, List<(IconData, String, bool, VoidCallback)> items) {
    final theme = Theme.of(context);
    Widget item(IconData icon, String label, bool isSelected, VoidCallback onTap) => ListTile(
      leading: Icon(icon),
      title: Text(label),
      minTileHeight: 48,
      horizontalTitleGap: 12,
      contentPadding: const EdgeInsetsDirectional.only(start: 16, end: 8),
      shape: const StadiumBorder(),
      selected: isSelected,
      selectedColor: theme.colorScheme.onSecondaryContainer,
      selectedTileColor: theme.colorScheme.secondaryContainer,
      onTap: onTap,
    );
    return Material(
      color: theme.colorScheme.surfaceContainerLow,
      child: SizedBox(
        width: (244 * MediaQuery.textScalerOf(context).scale(1)).clamp(244, 340),
        child: Column(
          children: [
            Expanded(
              child: SingleChildScrollView(
                padding: const EdgeInsets.all(12),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    Padding(
                      padding: const EdgeInsets.fromLTRB(16, 4, 16, 16),
                      child: Text(appName, style: theme.textTheme.titleLarge),
                    ),
                    _buildOpenButton(),
                    const SizedBox(height: 16),
                    for (final (icon, label, isSelected, onTap) in items)
                      item(icon, label, isSelected, onTap),
                  ],
                ),
              ),
            ),
            Padding(
              padding: const EdgeInsets.all(12),
              child: item(
                Icons.settings_outlined,
                context.words.settingsAndAbout,
                !widget.view.value.isTab,
                () => _show(HomeView.settings),
              ),
            ),
          ],
        ),
      ),
    );
  }

  /// One of the pages of the settings, with a [title] and a way back when it lies behind them.
  Widget _buildComputerPage(String? title, Widget page) => Align(
    alignment: AlignmentDirectional.topStart,
    child: ConstrainedBox(
      constraints: const BoxConstraints(maxWidth: 680),
      child: title == null
          ? page
          : Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Padding(
                  padding: const EdgeInsets.fromLTRB(4, 8, 16, 0),
                  child: Row(
                    spacing: 4,
                    children: [
                      IconButton(
                        tooltip: context.words.back,
                        icon: const Icon(Icons.arrow_back),
                        onPressed: () => _show(widget.view.value.parent),
                      ),
                      Expanded(
                        child: Semantics(
                          header: true,
                          child: Text(title, style: Theme.of(context).textTheme.titleLarge),
                        ),
                      ),
                    ],
                  ),
                ),
                Expanded(child: page),
              ],
            ),
    ),
  );

  static const _computerPadding = EdgeInsets.fromLTRB(32, 20, 32, 24);

  Widget _buildComputerTools() => SingleChildScrollView(
    padding: _computerPadding,
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        ToolCardGroups(onChoose: _use),
        Text(context.words.toolNeedsFile),
      ],
    ),
  );

  Widget _buildComputerFiles(BuildContext context) {
    final files = findByName(_files, _search.text.trim());
    return CustomScrollView(
      slivers: [
        SliverPadding(
          padding: _computerPadding,
          sliver: SliverMainAxisGroup(
            slivers: [
              _buildLeft(margin: const EdgeInsets.only(bottom: 20)),
              if (!_isFirstTime && !_onlyStarred)
                SliverToBoxAdapter(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    spacing: 16,
                    children: [
                      SectionTitle(context.words.toolsYouMayWant),
                      ToolCards.of(
                        context.words,
                        [signTool, arrangeTool, combineTool, shrinkTool],
                        onChoose: _use,
                        maxColumns: 4,
                      ),
                      const SizedBox(height: 4),
                    ],
                  ),
                ),
              if (_isFirstTime)
                _buildFirstScreen()
              else if (_recentFiles.files.isEmpty)
                SliverToBoxAdapter(child: _buildListIsOff(context))
              else ...[
                SliverToBoxAdapter(
                  child: Padding(
                    padding: const EdgeInsets.only(bottom: 12),
                    child: Wrap(
                      alignment: WrapAlignment.spaceBetween,
                      crossAxisAlignment: WrapCrossAlignment.center,
                      runSpacing: 8,
                      children: [
                        SectionTitle(_onlyStarred ? context.words.starred : context.words.recent),
                        ConstrainedBox(
                          constraints: BoxConstraints(
                            maxWidth: 320 * MediaQuery.textScalerOf(context).scale(1),
                          ),
                          child: FileSearchField(controller: _search),
                        ),
                      ],
                    ),
                  ),
                ),
                if (files.isEmpty)
                  _buildNote(
                    _search.text.trim().isEmpty ? context.words.noneStarred : context.words.noneNamed,
                  )
                else
                  _buildFiles(files, isTable: true),
                SliverToBoxAdapter(
                  child: Padding(
                    padding: const EdgeInsets.only(top: 20),
                    child: Text(context.words.filesStayOnComputer),
                  ),
                ),
              ],
            ],
          ),
        ),
      ],
    );
  }
}
