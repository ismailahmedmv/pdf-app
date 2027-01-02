import 'page_pieces.dart';
import 'page_stream.dart';
import 'saved_file.dart';

/// What the instructions that were taken out of a page used, which can still tell what was there.
class Leftovers {
  /// The numbers of the marked parts that lost something, by page object. Descriptions of the document point to them.
  final marks = <int, Set<String>>{};

  /// Objects of pictures and of lists of facts that a changed page no longer needs.
  final pictures = <int>{}, facts = <int>{};

  /// Fonts of unseen words, or only the lists of letters in them. See [letterNamesOf].
  final fonts = <int>{};

  /// The names of the pictures and the facts that each changed page still uses.
  final names = <int, Set<String>>{};

  /// The same for fonts.
  final fontNames = <int, Set<String>>{};
}

/// The object that has to go when [value], from the list of a page for [kind], is not used any more. Fonts can stand in
/// the list itself, and then it is the one that says which letters they have.
int? letterNamesOf(String kind, Object? value) => switch (value) {
  Ref(:final number) => number,
  {'ToUnicode': Ref(:final number)} when kind == 'Font' => number,
  _ => null,
};

Set<String> fontNamesIn(PageDrawing drawing, {Set<int> without = const {}}) => {
  for (final (id, piece) in drawing.pieces.indexed)
    if (!without.contains(id)) ?piece.font,
};

/// The names in the lists of a page that its instructions use.
Set<String> namesIn(PageDrawing drawing, {Set<int> without = const {}}) => {
  for (final (id, piece) in drawing.pieces.indexed)
    if (!without.contains(id)) ?piece.name,
  for (final Instruction(:name, :operands) in drawing.stream.instructions)
    if (name == 'BDC' && operands.lastOrNull?.kind == OperandKind.name)
      drawing.stream.textOf(operands.last).substring(1),
};

/// Takes what is left of deleted things out of the rest of the file. [changed] holds the objects that are new already,
/// by number, and gets more. An object of null is empty.
///
/// [file] is what is written, and can be locked. [plain] says the same without the lock.
void removeLeftovers(
  Leftovers left, {
  required SavedFile plain,
  required SavedFile file,
  required List<int> pages,
  required Map<int, Object?> changed,
}) {
  if (left.marks.values.any((marks) => marks.isNotEmpty)) {
    _removeDescriptions(left.marks, plain, file, changed);
  }
  for (final (kind, numbers) in [
    ('XObject', left.pictures),
    ('Properties', left.facts),
    ('Font', left.fonts),
  ]) {
    if (numbers.isEmpty) continue;
    final used = _stillUsed(
      kind,
      numbers,
      kind == 'Font' ? left.fontNames : left.names,
      plain,
      pages,
      changed,
    );
    for (final number in numbers.difference(used)) {
      changed[number] = null;
    }
  }
}

/// The structure for screen readers can say the words of a part of a page, or describe a picture on it.
void _removeDescriptions(
  Map<int, Set<String>> marks,
  SavedFile plain,
  SavedFile file,
  Map<int, Object?> changed,
) {
  final root = plain.follow((plain.follow(plain.trailer['Root'])! as Map)['StructTreeRoot']);
  if (root is! Map) return;
  // Each part knows what it is in, so that all of them lose their words when something in them is gone.
  final parts = <({int? number, Map<Object?, Object?> object, int above})>[];
  final touched = <int>{}, seen = <int>{};
  final waiting = <({Object? value, Object? page, int above})>[(value: root['K'], page: null, above: -1)];
  while (waiting.isNotEmpty) {
    final (:value, :page, :above) = waiting.removeLast();
    void touch(Object? page, Object? mark) {
      if (page is! Ref || !(marks[page.number]?.contains(mark) ?? false)) return;
      for (var part = above; part >= 0 && touched.add(part); part = parts[part].above) {}
    }

    if (value is String) {
      touch(page, value);
      continue;
    }
    if (value is Ref && !seen.add(value.number)) continue;
    final object = plain.follow(value);
    if (object is List) {
      waiting.addAll([for (final item in object) (value: item, page: page, above: above)]);
    } else if (object is Map) {
      if (object.containsKey('MCID')) {
        touch(object['Pg'] ?? page, plain.follow(object['MCID']));
      } else if (object.containsKey('K')) {
        parts.add((number: value is Ref ? value.number : null, object: object, above: above));
        waiting.add((value: object['K'], page: object['Pg'] ?? page, above: parts.length - 1));
      }
    }
  }
  const words = {'ActualText', 'Alt', 'E', 'T'};
  for (final part in touched) {
    final (:number, :object, above: _) = parts[part];
    if (!words.any(object.containsKey)) continue;
    // The rules of the format do not allow it to be anywhere but in an object of its own.
    if (number == null) throw const UnknownStream('A description is in another object.');
    changed[number] = {...file[number]! as Map<String, Object?>}
      ..removeWhere((key, _) => words.contains(key));
  }
}

/// Those of [numbers] that something else needs, or may need.
Set<int> _stillUsed(
  String kind,
  Set<int> numbers,
  Map<int, Set<String>> names,
  SavedFile plain,
  List<int> pages,
  Map<int, Object?> changed,
) {
  Object? object(int number) => changed.containsKey(number) ? changed[number] : plain[number];
  Object? follow(Object? value) => value is Ref ? object(value.number) : value;

  final used = <int>{};
  // The objects in which the lists of pages are.
  final holders = <int>{...pages}, lists = <int>{};
  // In many files all pages share their lists, or an object or a group that has them. Those are read only once.
  final numbersIn = <int, Map<String, int>>{};
  final borrowers = Borrowers(plain);
  T once<T>(Map<int, T> known, Object? list, T Function() find) =>
      list is Ref ? known[list.number] ??= find() : find();
  ({Map<String, int> here, bool borrows}) look(Map<String, Object?> all) {
    final here = once(numbersIn, all[kind], () {
      final map = follow(all[kind]);
      return {
        if (map is Map)
          for (final MapEntry(:key, :value) in map.entries)
            if (letterNamesOf(kind, value) case final number? when numbers.contains(number)) '$key': number,
      };
    });
    return (here: here, borrows: here.isNotEmpty && borrowers.areIn(all));
  }

  final shared = <int, Object?>{}, known = <Object, ({Map<String, int> here, bool borrows})>{};
  // Pages can share their instructions as well.
  final namesOf = <Object, Set<String>>{}, seen = <Object>{};
  for (final page in pages) {
    Map<String, Object?>? all;
    var isShared = false;
    Object? group = Ref(page);
    for (var depth = 0; group is Ref && depth < 100; depth++) {
      final number = group.number;
      final map = number == page ? object(number) : shared[number] ??= object(number);
      if (map is! Map) break;
      final listed = map['Resources'];
      if (listed is Ref) shared[listed.number] ??= object(listed.number);
      if (listed is Ref ? shared[listed.number] : listed case final Map<String, Object?> found) {
        holders.add(number);
        if (listed is Ref) lists.add(listed.number);
        isShared = listed is Ref || number != page;
        all = found;
        break;
      }
      group = map['Parent'];
    }
    if (all == null) continue;
    if (all[kind] case Ref(:final number)) lists.add(number);
    final (:here, :borrows) = isShared ? known[all] ??= look(all) : look(all);
    if (here.isEmpty) continue;
    Set<String> read() {
      try {
        final drawing = PageDrawing.read(plain, page, lists: all);
        return kind == 'Font' ? fontNamesIn(drawing) : namesIn(drawing);
      } on UnknownStream {
        return {...here.keys};
      }
    }

    final contents = asText((plain[page]! as Map)['Contents']);
    final needed =
        names[page] ?? (borrows ? null : namesOf[(contents, isShared ? all : asText(all))] ??= read());
    if (!seen.add((here, needed))) continue;
    used.addAll([
      for (final MapEntry(key: name, value: number) in here.entries)
        if (borrows || needed!.contains(name)) number,
    ]);
  }

  // Anything else that points to one of them, or to a list with it, such as a nested drawing.
  for (final number in plain.numbers) {
    final waiting = <(Object?, List<String>)>[(object(number), const [])];
    while (waiting.isNotEmpty) {
      final (value, fullPath) = waiting.removeLast();
      final isInFont = kind == 'Font' && fullPath.length > 1 && fullPath.last == 'ToUnicode';
      final path = isInFont ? fullPath.sublist(0, fullPath.length - 1) : fullPath;
      if (value is Map) {
        waiting.addAll([
          for (final MapEntry(:key, :value) in value.entries) (value, [...fullPath, '$key']),
        ]);
      } else if (value is List) {
        waiting.addAll([
          for (final item in value) (item, [...fullPath, '']),
        ]);
      } else if (value is Ref) {
        final isHolder = holders.contains(number), isList = lists.contains(number);
        if (numbers.contains(value.number)) {
          final isInList =
              isHolder && path.length == 3 && path[0] == 'Resources' && path[1] == kind ||
              isList && (path.length == 1 || path.length == 2 && path[0] == kind);
          if (!isInList) used.add(value.number);
        } else if (lists.contains(value.number)) {
          final isForPage =
              isHolder &&
                  path[0] == 'Resources' &&
                  (path.length == 1 || path.length == 2 && path[1] == kind) ||
              isList && path.length == 1 && path[0] == kind;
          if (!isForPage) return numbers;
        }
      }
    }
  }
  return used;
}

/// Finds what has no lists of its own in old files and borrows from those of its page: a nested drawing, or a font whose
/// letters are drawings (Type 3). What the page itself uses does not show that.
class Borrowers {
  Borrowers(this.file);

  final SavedFile file;

  // Pages and fonts can share everything here, so each object is looked at only once.
  final _known = <(String, int), bool>{};

  /// Small streams can hold very much. Above this, all letters count as borrowers.
  var _room = 1 << 25;

  bool areIn(Map<Object?, Object?> lists) =>
      _any('XObject', lists['XObject'], _isDrawing) || _any('Font', lists['Font'], _isFont);

  bool _once(String kind, Object? value, bool Function(Object? object) find) =>
      value is Ref ? _known[(kind, value.number)] ??= find(file.follow(value)) : find(value);

  /// Whether [map] has such a thing. Its items must not be read again for each page either.
  bool _any(String kind, Object? map, bool Function(Object? item) find) =>
      _once(kind, map, (items) => items is Map && items.values.any(find));

  bool _isDrawing(Object? item) => _once(
    'drawing',
    item,
    (object) => object is Map && object['Subtype'] == '/Form' && !object.containsKey('Resources'),
  );

  bool _isFont(Object? item) => _once(
    'font',
    item,
    (object) =>
        object is Map &&
        object['Subtype'] == '/Type3' &&
        !object.containsKey('Resources') &&
        _any('CharProcs', object['CharProcs'], _isLetter),
  );

  /// Most such fonts hold all that their letters need. Then a deleted picture need not stay because of them.
  bool _isLetter(Object? item) => _once('letter', item, (_) {
    if (item is! Ref) return false;
    if (_room <= 0) return true;
    try {
      final bytes = unpackStream(file, item.number, limit: _room);
      _room -= bytes.length;
      return PageStream(bytes).instructions
          .any((instruction) => const {'Do', 'Tf', 'BDC'}.contains(instruction.name));
    } on TooMuchInStream {
      // Each of the others could take as long.
      _room = 0;
      return true;
    } on UnknownStream {
      // That can take long too when much of it was good.
      _room -= 1 << 20;
      return true;
    }
  });
}
