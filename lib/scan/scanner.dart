import '../core/pdf_file.dart';

/// Whether this device can scan paper: phones and tablets with a camera.
bool get canScan => false;

/// Scans paper with the camera and makes a PDF. Null when the person cancels.
Future<PdfFile?> scanPaper() async => null;
