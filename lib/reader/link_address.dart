import 'dart:async';

import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/open_link.dart';
import '../words/words.dart';

/// The links on the pages that the viewer has painted. They can come long after the page itself.
class PageLinks extends ChangeNotifier {
  final _links = <int, List<PdfLink>>{};

  /// By the number of the page.
  List<PdfLink> operator [](int page) => _links[page] ?? const [];

  /// While the viewer paints, so whoever listens has to wait for the end of that.
  void operator []=(int page, List<PdfLink> links) {
    if (identical(_links[page], links)) return;
    _links[page] = links;
    notifyListeners();
  }
}

/// Tells where a link leads while the mouse is over it, in a corner of the pages as browsers do.
///
/// It is only a hint. The question after a click shows more of the address, see `LinkDialog`.
class LinkAddress extends StatefulWidget {
  const LinkAddress({super.key, required this.viewer, required this.links, required this.child});

  /// Of the pages in [child].
  final PdfViewerController viewer;

  final PageLinks links;
  final Widget child;

  @override
  State<LinkAddress> createState() => _LinkAddressState();
}

class _LinkAddressState extends State<LinkAddress> {
  /// Where the mouse is on the screen, or null while it is not over the pages.
  Offset? _mouse;
  PdfLink? _link;

  /// Whether the mouse is so low that the address would be over the link.
  bool _isLow = false;
  bool _looksAgain = false;

  late final Listenable _news = Listenable.merge([widget.viewer, widget.links]);

  @override
  void initState() {
    super.initState();
    _news.addListener(_onNews);
  }

  @override
  void dispose() {
    _news.removeListener(_onNews);
    super.dispose();
  }

  /// The pages can move under a mouse that rests, and their links can come later. Both also happen while the screen is
  /// made, too early for a new look.
  void _onNews() {
    if (_mouse == null || _looksAgain) return;
    _looksAgain = true;
    scheduleMicrotask(() {
      _looksAgain = false;
      if (mounted) _look(_mouse);
    });
  }

  void _look(Offset? mouse) {
    _mouse = mouse;
    final link = mouse == null ? null : _linkAt(mouse);
    final isLow = link != null && _isAtBottom(mouse!);
    if (link == _link && isLow == _isLow) return;
    setState(() {
      _link = link;
      _isLow = isLow;
    });
  }

  bool _isAtBottom(Offset mouse) {
    final box = context.findRenderObject()! as RenderBox;
    return box.globalToLocal(mouse).dy > box.size.height - 64;
  }

  PdfLink? _linkAt(Offset mouse) {
    final viewer = widget.viewer;
    if (!viewer.isReady) return null;
    final place = viewer.globalToDocument(mouse);
    if (place == null) return null;
    final index = viewer.layout.pageLayouts.indexWhere((page) => page.contains(place));
    if (index < 0 || index >= viewer.pages.length) return null;
    final page = viewer.pages[index];
    for (final link in widget.links[page.pageNumber]) {
      // The others are comments and form fields.
      if (link.dest == null && link.url == null) continue;
      final pageRect = viewer.layout.pageLayouts[index];
      if (link.rects.any((rect) => rect.toRectInDocument(page: page, pageRect: pageRect).contains(place))) {
        return link;
      }
    }
    return null;
  }

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final link = _link;
    return Stack(
      fit: StackFit.passthrough,
      children: [
        MouseRegion(
          opaque: false,
          onEnter: (event) => _look(event.position),
          onHover: (event) => _look(event.position),
          onExit: (_) => _look(null),
          child: widget.child,
        ),
        if (link != null)
          Positioned.fill(
            child: IgnorePointer(
              child: ExcludeSemantics(
                child: Align(
                  alignment: _isLow ? AlignmentDirectional.topStart : AlignmentDirectional.bottomStart,
                  child: Container(
                    constraints: const BoxConstraints(maxWidth: 560),
                    margin: const EdgeInsets.all(8),
                    padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                    decoration: BoxDecoration(
                      color: colors.inverseSurface,
                      borderRadius: BorderRadius.circular(6),
                    ),
                    child: Text(
                      link.dest == null
                          ? linkInSight(fullLink(link.url!))
                          : context.words.pageNumber(link.dest!.pageNumber),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      textDirection: link.dest == null ? TextDirection.ltr : null,
                      style: Theme.of(context).textTheme.bodySmall!.copyWith(color: colors.onInverseSurface),
                    ),
                  ),
                ),
              ),
            ),
          ),
      ],
    );
  }
}
