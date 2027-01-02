import 'dart:io';
import 'dart:typed_data';

import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/drafts/draft_folder.dart';

/// What of the unfinished work stays on the disk.
void main() {
  test('nothing goes that an index speaks of which is just being written', () async {
    final parent = Directory.systemTemp.createTempSync('drafts');
    addTearDown(() => parent.deleteSync(recursive: true));
    final folder = DraftFolder(() async => parent.path, 'one');
    addTearDown(folder.unlock);
    final old = Contents(Uint8List(3)), kept = Contents(Uint8List(5));
    await folder.put(old);
    await folder.put(kept);
    await Future.wait([
      folder.writeIndex('{}', {kept}, isWanted: () => true),
      // Another attempt fails meanwhile, and knows neither of them any more.
      folder.keepOnly(() => const {}),
    ]);
    expect((old.fileName, await folder.hasIndex()), (null, true));
    final files = [
      for (final file in Directory('${parent.path}/one').listSync().whereType<File>())
        if (file.path.endsWith('.pdf')) file.lengthSync(),
    ];
    expect(files, [5]);
  });
}
