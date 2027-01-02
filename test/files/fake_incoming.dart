import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:pdf_app/core/pdf_file.dart';
import 'package:pdf_app/files/incoming_files.dart';

/// Files that the system hands over while the app is open.
class FakeIncoming extends Fake implements IncomingFiles {
  final _arrivals = StreamController<Arrival>.broadcast();
  @override
  Stream<Arrival> get arrivals => _arrivals.stream;
  @override
  final ValueNotifier<bool> isDragging = ValueNotifier(false);
  @override
  final ValueNotifier<bool> isComing = ValueNotifier(false);

  void add(PdfFile file) => addTogether([file]);

  void addTogether(
    List<PdfFile> pdfs, {
    List<PdfFile> pictures = const [],
    List<RefusedFile> refused = const [],
    bool wereChosen = false,
    bool startedApp = false,
  }) => _arrivals.add(
    Arrival()
      ..wasChosen = wereChosen
      ..startedApp = startedApp
      ..pdfs.addAll(pdfs)
      ..pictures.addAll(pictures)
      ..refused.addAll(refused),
  );
}
