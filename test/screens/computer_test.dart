import 'package:flutter/foundation.dart';

import '../app_tester.dart';
import 'screens.dart';

void main() => testEveryScreen('computer', computer, TargetPlatform.linux);
