import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/arrange/arrange_model.dart';

/// Pages as letters: a, b, c for the first file and A, B, C for the second.
String order(ArrangeModel model) =>
    [for (final page in model.pages) String.fromCharCode((page.source == 0 ? 97 : 65) + page.page)].join();

ArrangeModel letters(int count, {String selected = ''}) {
  final model = ArrangeModel()..start([(source: 0, pageCount: count)]);
  select(model, selected);
  return model;
}

void select(ArrangeModel model, String pages) {
  model.clearSelection();
  for (final code in pages.codeUnits) {
    model.toggle(model.pages.firstWhere((page) => page.source == 0 && page.page == code - 97));
  }
}

void main() {
  test('files follow each other, and opening them is not a change', () {
    final model = ArrangeModel()..start([(source: 0, pageCount: 3), (source: 1, pageCount: 2)]);
    expect(order(model), 'abcAB');
    expect(model.canUndo, isFalse);
    expect(model.hasChanges, isFalse);
    expect(model.usedSources, {0, 1});
  });

  group('selection', () {
    test('toggles, selects all and clears', () {
      final model = letters(3);
      model.toggle(model.pages[1]);
      expect(model.selectedPages.single.page, 1);
      model.toggle(model.pages[1]);
      expect(model.hasSelection, isFalse);
      model.selectAll();
      expect(model.isAllSelected, isTrue);
      model.clearSelection();
      expect(model.selectedCount, 0);
      expect(model.canUndo, isFalse);
    });

    test('is never "all" when there are no pages', () => expect(ArrangeModel().isAllSelected, isFalse));
  });

  group('move', () {
    test('puts pages at any gap and keeps their order', () {
      for (final (slot, result) in [
        (0, 'bdace'),
        (1, 'abdce'),
        (2, 'abdce'),
        (3, 'acbde'),
        (4, 'acbde'),
        (5, 'acebd'),
      ]) {
        final model = letters(5, selected: 'db');
        expect(model.move(model.idsMovingWith(model.pages[1]), slot), isTrue);
        expect(order(model), result, reason: 'gap $slot');
        expect(model.selectedCount, 2);
      }
    });

    test('of a page outside the selection moves only that page', () {
      final model = letters(4, selected: 'ab');
      model.move(model.idsMovingWith(model.pages[3]), 0);
      expect(order(model), 'dabc');
    });

    test('to where the page already is changes nothing', () {
      final model = letters(3, selected: 'b');
      expect(model.move(model.idsMovingWith(model.pages[1]), 1), isFalse);
      expect(model.move(model.idsMovingWith(model.pages[1]), 2), isFalse);
      expect(model.canUndo, isFalse);
    });

    test('earlier and later go one step and stop at the ends', () {
      final model = letters(4, selected: 'bd');
      expect(model.moveSelectedEarlier(), isTrue);
      expect(order(model), 'badc');
      expect(model.moveSelectedEarlier(), isTrue);
      expect(order(model), 'bdac');
      expect(model.canMoveEarlier, isFalse);
      expect(model.moveSelectedEarlier(), isFalse);
      expect(model.moveSelectedLater(), isTrue);
      expect(order(model), 'abdc');
      model.moveSelectedLater();
      expect(order(model), 'acbd');
      expect(model.canMoveLater, isFalse);
    });

    test('earlier and later need a selection', () {
      final model = letters(3);
      expect(model.canMoveEarlier, isFalse);
      expect(model.canMoveLater, isFalse);
    });
  });

  test('turning adds up and wraps around', () {
    final model = letters(2, selected: 'a');
    model.turnSelected(-1);
    expect(model.pages[0].quarterTurns, 3);
    expect(model.pages[1].quarterTurns, 0);
    model.turnSelected(1);
    expect(model.pages[0].quarterTurns, 0);
    expect(model.hasChanges, isFalse);
    expect(model.canUndo, isTrue);
    model.clearSelection();
    expect(model.turnSelected(1), isFalse);
  });

  test('delete removes the selection but never every page', () {
    final model = letters(3, selected: 'ac');
    expect(model.deleteSelected(), isTrue);
    expect(order(model), 'b');
    expect(model.hasSelection, isFalse);
    expect(model.deleteSelected(), isFalse);
    model.selectAll();
    expect(model.deleteSelected(), isFalse);
    expect(order(model), 'b');
  });

  group('add', () {
    test('goes to the end, or after the selection, and selects the new pages', () {
      final model = letters(3);
      expect(model.add([(source: 1, pageCount: 2)]), 3);
      expect(order(model), 'abcAB');
      expect(model.selectedPages.map((page) => page.source), [1, 1]);
      model.undo();
      select(model, 'a');
      expect(model.add([(source: 1, pageCount: 2)]), 1);
      expect(order(model), 'aABbc');
    });

    test('of nothing is not a change', () {
      final model = letters(1);
      expect(model.add([]), isNull);
      expect(model.canUndo, isFalse);
    });
  });

  group('history', () {
    test('steps back and forward through every kind of change', () {
      final model = letters(4, selected: 'a');
      final seen = [model.pages];
      void remember() => seen.add(model.pages);
      model.moveSelectedLater();
      remember();
      model.turnSelected(1);
      remember();
      model.add([(source: 1, pageCount: 1)]);
      remember();
      model.deleteSelected();
      remember();
      for (final pages in seen.reversed.skip(1)) {
        model.undo();
        expect(model.pages, pages);
      }
      expect(model.canUndo, isFalse);
      expect(model.hasChanges, isFalse);
      for (final pages in seen.skip(1)) {
        model.redo();
        expect(model.pages, pages);
      }
      expect(model.canRedo, isFalse);
    });

    test('has no limit', () {
      final model = letters(3, selected: 'a');
      for (var i = 0; i < 1001; i++) {
        model.turnSelected(1);
      }
      for (var i = 0; i < 1001; i++) {
        expect(model.canUndo, isTrue);
        model.undo();
      }
      expect(model.canUndo, isFalse);
      expect(model.pages.first.quarterTurns, 0);
    });

    test('a new change drops what could be redone, and no change does not', () {
      final model = letters(3, selected: 'a');
      model.moveSelectedLater();
      model.undo();
      expect(model.moveSelectedEarlier(), isFalse);
      expect(model.canRedo, isTrue);
      model.turnSelected(1);
      expect(model.canRedo, isFalse);
    });

    test('undoing an add leaves no missing pages selected', () {
      final model = letters(1);
      model.add([(source: 1, pageCount: 2)]);
      model.undo();
      expect(model.hasSelection, isFalse);
    });

    test('does nothing when empty', () {
      final model = letters(1);
      model.undo();
      model.redo();
      expect(order(model), 'a');
    });
  });

  test('has changes while the pages differ from the start, also through undo', () {
    final model = letters(3, selected: 'a');
    model.moveSelectedLater();
    expect(model.hasChanges, isTrue);
    model.undo();
    expect(model.hasChanges, isFalse);
    model.redo();
    expect(model.hasChanges, isTrue);
    model.moveSelectedEarlier();
    expect(model.hasChanges, isFalse);
  });

  test('tells its listeners about the selection, changes and undo', () {
    final model = letters(3);
    var news = 0;
    model.addListener(() => news++);
    for (final action in [
      () => model.toggle(model.pages.first),
      model.moveSelectedLater,
      model.undo,
      model.clearSelection,
    ]) {
      final before = news;
      action();
      expect(news, greaterThan(before));
    }
  });
}
