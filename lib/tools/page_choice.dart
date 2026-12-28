import 'package:material_ui/material_ui.dart';
import 'package:pdfrx/pdfrx.dart';

import '../core/page_numbers.dart';
import '../core/problem_text.dart';
import '../core/theme.dart';
import '../words/words.dart';
import 'panel_parts.dart';

/// For which pages a tool does its work.
enum PageScope {
  all,
  current,
  some;

  String label(Words words) => switch (this) {
    all => words.allPages,
    current => words.thisPage,
    some => words.somePages,
  };

  /// Where there is little room.
  String shortLabel(Words words) => switch (this) {
    all => words.allPagesShort,
    current => words.thisPageShort,
    some => words.somePagesShort,
  };
}

/// Buttons for a [PageScope]. The person chooses the pages as soon as they tap 'Some pages'.
class PageScopeButtons extends StatelessWidget {
  const PageScopeButtons({
    super.key,
    required this.document,
    required this.scope,
    required this.somePages,
    required this.onChoose,
    this.order = PageScope.values,
  });
  final PdfDocument document;
  final PageScope scope;

  /// Those that were chosen last, counted from 1.
  final Set<int> somePages;
  final void Function(PageScope scope, Set<int> somePages) onChoose;
  final List<PageScope> order;

  Future<void> _choose(BuildContext context, PageScope scope) async {
    if (scope != PageScope.some) return onChoose(scope, somePages);
    final pages = await choosePages(context, document, somePages);
    if (pages != null && context.mounted) onChoose(scope, pages);
  }

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.stretch,
    children: [
      ChoiceButtons(
        choices: [
          for (final scope in order)
            (value: scope, label: scope.label(context.words), shortLabel: scope.shortLabel(context.words)),
        ],
        chosen: scope,
        onChoose: (scope) => _choose(context, scope),
      ),
      if (scope == PageScope.some)
        Row(
          children: [
            Expanded(
              child: Text(
                context.words.chosenPages(somePages.length, context.words.apart(writePageNumbers(somePages))),
                maxLines: 2,
                overflow: TextOverflow.ellipsis,
              ),
            ),
            TextButton(onPressed: () => _choose(context, scope), child: Text(context.words.change)),
          ],
        ),
    ],
  );
}

/// Asks for pages, with a field for their numbers and small pictures to tap. Null when the person turns back.
Future<Set<int>?> choosePages(BuildContext context, PdfDocument document, Set<int> chosen) {
  final chooser = _PageChooser(document: document, chosen: chosen);
  if (isWideLayout(context)) {
    return showDialog(
      context: context,
      builder: (_) => Dialog(
        clipBehavior: Clip.antiAlias,
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 520, maxHeight: 720),
          child: chooser,
        ),
      ),
    );
  }
  return showModalBottomSheet(
    context: context,
    isScrollControlled: true,
    useSafeArea: true,
    builder: (context) => Padding(
      padding: EdgeInsets.only(bottom: MediaQuery.viewInsetsOf(context).bottom),
      child: chooser,
    ),
  );
}

class _PageChooser extends StatefulWidget {
  const _PageChooser({required this.document, required this.chosen});
  final PdfDocument document;
  final Set<int> chosen;

  @override
  State<_PageChooser> createState() => _PageChooserState();
}

class _PageChooserState extends State<_PageChooser> {
  late Set<int> _pages = widget.chosen;
  late final _numbers = TextEditingController(text: writePageNumbers(_pages));
  PageNumberProblem? _problem;

  /// Null while a number is half typed.
  String? get _problemText => _numbers.text.trimRight().endsWith('-')
      ? null
      : _problem?.describe(context.words, widget.document.pages.length);

  @override
  void dispose() {
    _numbers.dispose();
    super.dispose();
  }

  void _read(String text) => setState(() {
    final (:pages, :problem) = readPageNumbers(text, widget.document.pages.length);
    _problem = problem;
    // The pictures stay as they are while a number is half typed.
    if (problem == null) _pages = pages;
  });

  void _toggle(int page) => setState(() {
    _pages = _pages.contains(page) ? _pages.difference({page}) : {..._pages, page};
    _numbers.text = writePageNumbers(_pages);
    _problem = null;
  });

  void _use() {
    if (_problem == null && _pages.isNotEmpty) Navigator.pop(context, _pages);
  }

  @override
  Widget build(BuildContext context) {
    final letters = MediaQuery.textScalerOf(context);
    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Padding(
          padding: const EdgeInsetsDirectional.fromSTEB(16, 8, 4, 0),
          child: Row(
            children: [
              Expanded(
                child: Semantics(
                  header: true,
                  child: Text(context.words.somePages, style: Theme.of(context).textTheme.titleMedium),
                ),
              ),
              IconButton(
                tooltip: context.words.close,
                icon: const Icon(Icons.close),
                onPressed: () => Navigator.pop(context),
              ),
            ],
          ),
        ),
        Flexible(
          child: CustomScrollView(
            shrinkWrap: true,
            slivers: [
              SliverPadding(
                padding: const EdgeInsets.fromLTRB(16, 8, 16, 12),
                sliver: SliverToBoxAdapter(
                  child: FieldWithProblem(
                    problem: _problemText,
                    child: TextField(
                      controller: _numbers,
                      onChanged: _read,
                      onSubmitted: (_) => _use(),
                      decoration: InputDecoration(
                        labelText: context.words.pages,
                        helperText: context.words.pagesExample(context.words.apart('1-4, 8')),
                        error: ProblemText.orNull(_problemText),
                        border: const OutlineInputBorder(),
                      ),
                    ),
                  ),
                ),
              ),
              SliverPadding(
                padding: const EdgeInsets.symmetric(horizontal: 16),
                sliver: SliverGrid.builder(
                  gridDelegate: SliverGridDelegateWithMaxCrossAxisExtent(
                    maxCrossAxisExtent: 100,
                    mainAxisExtent: 108 + 20 * letters.scale(1),
                    mainAxisSpacing: 8,
                    crossAxisSpacing: 8,
                  ),
                  itemCount: widget.document.pages.length,
                  itemBuilder: (context, index) => _PageTile(
                    document: widget.document,
                    page: index + 1,
                    isChosen: _pages.contains(index + 1),
                    onTap: () => _toggle(index + 1),
                  ),
                ),
              ),
            ],
          ),
        ),
        SafeArea(
          top: false,
          minimum: const EdgeInsets.all(16),
          child: FilledButton(
            onPressed: _problem == null && _pages.isNotEmpty ? _use : null,
            child: Text(_pages.isEmpty ? context.words.choosePages : context.words.usePages(_pages.length)),
          ),
        ),
      ],
    );
  }
}

class _PageTile extends StatelessWidget {
  const _PageTile({required this.document, required this.page, required this.isChosen, required this.onTap});
  final PdfDocument document;
  final int page;
  final bool isChosen;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    return Semantics(
      button: true,
      checked: isChosen,
      label: context.words.pageNumber(page),
      excludeSemantics: true,
      onTap: onTap,
      child: Material(
        color: isChosen ? colors.secondaryContainer : colors.surfaceContainerHigh,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
          side: isChosen ? BorderSide(color: colors.primary, width: 2) : BorderSide.none,
        ),
        clipBehavior: Clip.antiAlias,
        child: InkWell(
          onTap: onTap,
          child: Stack(
            children: [
              Positioned.fill(
                child: Column(
                  children: [
                    Expanded(
                      child: Padding(
                        padding: const EdgeInsets.fromLTRB(8, 8, 8, 4),
                        child: PdfPageView(document: document, pageNumber: page),
                      ),
                    ),
                    Text('$page', style: Theme.of(context).textTheme.labelMedium),
                    const SizedBox(height: 4),
                  ],
                ),
              ),
              if (isChosen)
                PositionedDirectional(
                  top: 4,
                  end: 4,
                  child: CircleAvatar(
                    radius: 11,
                    backgroundColor: colors.primary,
                    child: Icon(Icons.check, size: 16, color: colors.onPrimary),
                  ),
                ),
            ],
          ),
        ),
      ),
    );
  }
}
