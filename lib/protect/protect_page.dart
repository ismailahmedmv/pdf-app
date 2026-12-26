import 'package:material_ui/material_ui.dart';

import '../core/pdf_file.dart';

/// Adds or removes a password.
class ProtectPage extends StatefulWidget {
  const ProtectPage({super.key, required this.file});
  final PdfFile file;

  @override
  State<ProtectPage> createState() => _ProtectPageState();
}

class _ProtectPageState extends State<ProtectPage> {
  @override
  Widget build(BuildContext context) => Scaffold(appBar: AppBar(title: Text(widget.file.name)));
}
