import 'dart:async';

import 'package:material_ui/material_ui.dart';

import '../core/theme.dart';
import '../words/words.dart';
import 'file_controller.dart';
import 'pages_frame.dart';
import 'pages_handle.dart';
import 'room_below.dart';
import 'side_panel.dart';
import 'tool_work.dart';

/// The screen of an open tool that works on the pages.
///
/// On a phone and a tablet it has its own bars: at the top a way to leave, undo, redo and Done, and at the bottom the
/// choices of the tool in [bar]. On a computer the choices are in [panel] at the left, and the bar of the file stays.
class ToolFrame extends StatefulWidget {
  const ToolFrame({
    super.key,
    required this.title,
    required this.work,
    required this.child,
    required this.bar,
    required this.panel,
    this.belowPanel,
    this.insteadBelow,
    this.pages,
    this.comments,
    this.right,
    this.hasQuickBar = true,
  });
  final String title;

  /// Null while the tool is getting ready.
  final ToolWork? work;

  /// The pages.
  final Widget child;
  final Widget bar;

  /// Scrolls when it does not fit.
  final Widget panel;

  /// Something to know, below [panel] when there is room for all of it.
  final Widget? belowPanel;

  /// Takes the place of [belowPanel] when there is not.
  final Widget? insteadBelow;
  final PagesHandle? pages;

  /// See [PagesFrame.comments].
  final Widget? comments;

  /// See [PagesFrame.right].
  final SidePanel? right;
  final bool hasQuickBar;

  @override
  State<ToolFrame> createState() => _ToolFrameState();
}

class _ToolFrameState extends State<ToolFrame> {
  FileController? _controller;

  Size? _screen;

  /// Whether the last change was more than the keyboard.
  bool _hasTurned = false;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    final screen = MediaQuery.sizeOf(context);
    _hasTurned = screen != _screen;
    _screen = screen;
    if (_controller != null) return;
    _controller = FileController.of(context)..toolPages = widget.pages;
    if (widget.work case final work?) _controller!.attach(work);
  }

  @override
  void didUpdateWidget(ToolFrame old) {
    super.didUpdateWidget(old);
    if (old.pages != widget.pages) _controller!.toolPages = widget.pages;
    if (old.work == widget.work) return;
    if (old.work case final work?) _controller!.detach(work);
    if (widget.work case final work?) _controller!.attach(work);
  }

  @override
  void dispose() {
    if (widget.work case final work?) _controller?.detach(work);
    // Another tool may have taken its place.
    if (_controller?.toolPages == widget.pages) _controller?.toolPages = null;
    super.dispose();
  }

  /// Whether the keyboard leaves so little of the screen, as on a phone on its side, that with the bar at the top nobody
  /// would see what they type.
  static bool _isTight(BuildContext context) {
    final keyboard = MediaQuery.viewInsetsOf(context).bottom;
    final room = MediaQuery.sizeOf(context).height - keyboard;
    return keyboard > 0 && room < 140 + 60 * MediaQuery.textScalerOf(context).scale(1);
  }

  @override
  Widget build(BuildContext context) {
    final controller = FileController.of(context);
    final isComputer = ScreenKind.of(context) == ScreenKind.computer;
    final hasBar = !isComputer && !_isTight(context);
    final title = _FittingTitle(widget.title);
    // Beside the buttons, which grow with the letters.
    final hasRoom = MediaQuery.sizeOf(context).width >= 200 + 150 * MediaQuery.textScalerOf(context).scale(1);
    final bar = AppBar(
      leading: IconButton(
        tooltip: context.words.closeWithoutKeeping,
        icon: const Icon(Icons.close),
        onPressed: controller.dropTool,
      ),
      titleSpacing: 4,
      title: hasRoom ? title : null,
      bottom: hasRoom ? null : _TitleLine(title: title),
      actions: [
        IconButton(
          tooltip: context.words.undo,
          icon: const Icon(Icons.undo),
          onPressed: controller.canUndo ? controller.undo : null,
        ),
        IconButton(
          tooltip: context.words.redo,
          icon: const Icon(Icons.redo),
          onPressed: controller.canRedo ? controller.redo : null,
        ),
        const SizedBox(width: 4),
        FilledButton(
          onPressed: widget.work == null ? null : controller.finishTool,
          child: Text(context.words.done),
        ),
        const SizedBox(width: 12),
      ],
    );
    return TweenAnimationBuilder<double>(
      tween: Tween(end: hasBar ? 1 : 0),
      // In one step, the pages would jump by as much. It takes less time than the keyboard, so that these two hardly ever
      // leave less room than there is in the end.
      duration: _hasTurned || MediaQuery.disableAnimationsOf(context)
          ? Duration.zero
          : const Duration(milliseconds: 100),
      child: PagesFrame(
        pages: widget.pages,
        comments: widget.comments,
        right: widget.right,
        hasQuickBar: isComputer && widget.hasQuickBar,
        left: isComputer
            ? SidePanel(
                title: widget.title,
                onBack: controller.toggleAllTools,
                onClose: controller.finishTool,
                child: LayoutBuilder(
                  builder: (context, room) => PanelScroll(
                    child: RoomBelow(
                      height: room.maxHeight,
                      below: widget.belowPanel,
                      instead: widget.insteadBelow,
                      child: widget.panel,
                    ),
                  ),
                ),
              )
            : null,
        child: widget.child,
      ),
      builder: (context, part, pages) => Scaffold(
        appBar: isComputer ? null : _PartOfBar(part: part, bar: bar),
        body: SafeArea(top: false, bottom: false, child: pages!),
        // The bottom bar of a [Scaffold] stays behind the keyboard by itself.
        bottomNavigationBar: isComputer
            ? null
            : Builder(
                builder: (context) => Padding(
                  padding: EdgeInsets.only(bottom: MediaQuery.viewInsetsOf(context).bottom),
                  child: widget.bar,
                ),
              ),
      ),
    );
  }
}

/// The upper part of [bar], while it comes or goes.
class _PartOfBar extends StatelessWidget implements PreferredSizeWidget {
  const _PartOfBar({required this.part, required this.bar});

  /// 1 for all of it.
  final double part;
  final PreferredSizeWidget bar;

  @override
  Size get preferredSize => Size.fromHeight(bar.preferredSize.height * part);

  @override
  Widget build(BuildContext context) {
    // What is below keeps out of the way of the clock of the system.
    final top = MediaQuery.paddingOf(context).top;
    if (part == 0) return SizedBox(height: top);
    final height = bar.preferredSize.height + top;
    return ClipRect(
      child: OverflowBox(alignment: Alignment.topCenter, minHeight: height, maxHeight: height, child: bar),
    );
  }
}

/// The screen of an open tool that only has choices to make.
///
/// It fills a phone, lies over the pages of a tablet, and is the panel at the left on a computer.
class PanelTool extends StatelessWidget {
  const PanelTool({
    super.key,
    required this.title,
    required this.child,
    required this.actions,
    this.isBusy = false,
    this.mayLeave,
  });
  final String title;

  /// Scrolls when it does not fit.
  final Widget child;

  /// Buttons that stay in sight, the most important one last.
  final List<Widget> actions;

  /// While a copy is made. Nothing can be chosen then.
  final bool isBusy;

  /// Asked before the panel closes, for one that has something to ask. False when it stays.
  final Future<bool> Function()? mayLeave;

  @override
  Widget build(BuildContext context) {
    final controller = FileController.of(context);
    Future<void> leave(FutureOr<void> Function() how) async {
      if (await mayLeave?.call() ?? true) await how();
    }

    Future<void> close() => leave(controller.dropTool);
    final body = AbsorbPointer(
      // It keeps its state in every layout.
      key: GlobalObjectKey(context),
      absorbing: isBusy,
      child: PanelScroll(padding: const EdgeInsets.all(16), child: child),
    );
    final kind = ScreenKind.of(context);
    if (kind == ScreenKind.computer) {
      return SidePanel(
        title: title,
        onBack: () => leave(controller.toggleAllTools),
        onClose: close,
        actions: actions.reversed.toList(),
        child: body,
      );
    }
    final buttons = Padding(
      padding: const EdgeInsets.all(12),
      child: OverflowBar(
        alignment: MainAxisAlignment.end,
        overflowAlignment: OverflowBarAlignment.end,
        spacing: 8,
        overflowSpacing: 8,
        children: actions,
      ),
    );
    if (kind == ScreenKind.phone) {
      return Scaffold(
        appBar: AppBar(
          leading: IconButton(tooltip: context.words.close, icon: const Icon(Icons.close), onPressed: close),
          title: _FittingTitle(title),
        ),
        body: body,
        bottomNavigationBar: Builder(
          builder: (context) => Padding(
            padding: EdgeInsets.only(bottom: MediaQuery.viewInsetsOf(context).bottom),
            child: Material(
              color: Theme.of(context).colorScheme.surfaceContainer,
              child: SafeArea(top: false, child: buttons),
            ),
          ),
        ),
      );
    }
    // A scaffold, so that the panel stays above the keyboard and messages above the panel.
    return Scaffold(
      backgroundColor: Colors.transparent,
      body: Stack(
        children: [
          ModalBarrier(
            color: Colors.black54,
            onDismiss: close,
            semanticsLabel: context.words.closeNamed(title),
          ),
          SafeArea(
            child: Center(
              child: Padding(
                padding: const EdgeInsets.all(24),
                child: ConstrainedBox(
                  constraints: const BoxConstraints(maxWidth: 520),
                  child: Material(
                    color: Theme.of(context).colorScheme.surfaceContainerLow,
                    borderRadius: BorderRadius.circular(28),
                    clipBehavior: Clip.antiAlias,
                    child: Column(
                      mainAxisSize: MainAxisSize.min,
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: [
                        Padding(
                          padding: const EdgeInsetsDirectional.fromSTEB(24, 12, 12, 0),
                          child: Row(
                            children: [
                              Expanded(
                                child: Semantics(
                                  header: true,
                                  child: Text(title, style: Theme.of(context).textTheme.titleLarge),
                                ),
                              ),
                              IconButton(
                                tooltip: context.words.close,
                                icon: const Icon(Icons.close),
                                onPressed: close,
                              ),
                            ],
                          ),
                        ),
                        Flexible(child: body),
                        buttons,
                      ],
                    ),
                  ),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

/// Smaller rather than cut off where a phone is narrow.
class _FittingTitle extends StatelessWidget {
  const _FittingTitle(this.title);
  final String title;

  @override
  Widget build(BuildContext context) =>
      FittedBox(fit: BoxFit.scaleDown, alignment: AlignmentDirectional.centerStart, child: Text(title));
}

/// The title on a line of its own, below the buttons.
class _TitleLine extends StatelessWidget implements PreferredSizeWidget {
  const _TitleLine({required this.title});
  final Widget title;

  @override
  Size get preferredSize => const Size.fromHeight(44);

  @override
  Widget build(BuildContext context) => Container(
    height: preferredSize.height,
    alignment: AlignmentDirectional.centerStart,
    padding: const EdgeInsets.symmetric(horizontal: 16),
    // As in the bar itself, where letters stop growing at some size.
    child: MediaQuery.withClampedTextScaling(
      maxScaleFactor: 1.34,
      child: DefaultTextStyle(style: Theme.of(context).textTheme.titleLarge!, child: title),
    ),
  );
}
