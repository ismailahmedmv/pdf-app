import 'dart:typed_data';

import 'open_pdf.dart';
import 'saved_file.dart';

/// The file [bytes] of [pdf] with the layers of copied pages as they were in [sources]: shown, or out of sight.
///
/// PDFium copies what is in a layer, but not whether it is shown, and has no way to say so.
Uint8List withLayers(Uint8List bytes, OpenPdf pdf, Iterable<OpenPdf> sources) {
  if (indexOfText(bytes, '/Type/OCG', 0) < 0) return bytes;
  final file = SavedFile(bytes);
  final root = (file.trailer['Root']! as Ref).number, catalog = _map(file[root]);
  final list = catalog['OCProperties'], layers = _map(file.follow(list));
  final known = _numbers(file, layers['OCGs']);
  final added = _layersIn(file).where((number) => !known.contains(number)).toList();
  if (added.isEmpty) return bytes;

  final shown = <String>{}, hidden = <String>{};
  for (final source in sources) {
    final original = SavedFile(source.save(withoutSecurity: true));
    final layers = _map(original.follow(_map(original.follow(original.trailer['Root']))['OCProperties']));
    final view = _map(original.follow(layers['D']));
    final on = _numbers(original, view['ON']), off = _numbers(original, view['OFF']);
    for (final number in _layersIn(original)) {
      final isShown = !off.contains(number) && (view['BaseState'] != '/OFF' || on.contains(number));
      (isShown ? shown : hidden).add(asText(original[number]));
    }
  }
  // Two layers can be described in the same words. Then showing too much is better than too little.
  final plain = pdf.isEncrypted ? SavedFile(pdf.save(withoutSecurity: true)) : file;
  bool isHidden(int number) => hidden.difference(shown).contains(asText(plain[number]));

  final changed = <int, Object?>{};
  // What is an object of its own stays one, because its texts can be locked with its number.
  Object? changedTo(Object? old, Map<String, Object?> value) {
    if (old is! Ref) return value;
    changed[old.number] = value;
    return old;
  }

  List<Object?> longer(Object? old, Iterable<int> numbers) => [
    for (final number in {..._numbers(file, old), ...numbers}) Ref(number),
  ];
  final view = _map(file.follow(layers['D']));
  final newView = changedTo(layers['D'], {
    ...view,
    'ON': longer(view['ON'], added.where((number) => !isHidden(number))),
    'OFF': longer(view['OFF'], added.where(isHidden)),
  });
  changed[root] = {
    ...catalog,
    'OCProperties': changedTo(list, {...layers, 'OCGs': longer(layers['OCGs'], added), 'D': newView}),
  };
  return (FileWriter()..addAll(file, changed)).write(file.trailer);
}

Map<String, Object?> _map(Object? value) => value is Map<String, Object?> ? value : const {};

Iterable<int> _layersIn(SavedFile file) =>
    file.numbers.where((number) => _map(file[number])['Type'] == '/OCG');

/// The objects that a list points to.
Set<int> _numbers(SavedFile file, Object? list) => {
  if (file.follow(list) case final List<Object?> list)
    for (final item in list)
      if (item is Ref) item.number,
};
