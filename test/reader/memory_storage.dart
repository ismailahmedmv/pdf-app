import 'package:pdf_app/files/app_storage.dart';

class MemoryStorage implements AppStorage {
  final texts = <String, String>{};
  int writes = 0;
  bool isBroken = false;

  @override
  Future<String?> read(String name) async => isBroken ? throw StateError('broken') : texts[name];

  @override
  Future<void> write(String name, String text) async {
    if (isBroken) throw StateError('broken');
    writes++;
    texts[name] = text;
  }
}
