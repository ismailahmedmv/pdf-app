import Cocoa
import FlutterMacOS

/// Keeps the files that Finder and other apps open with this app, and those dropped on its window, until Dart asks for
/// them.
///
/// macOS lets the app read these files until it quits, so no copies are made.
final class IncomingFiles {
  static let shared = IncomingFiles()

  private var waiting: [[String: Any]] = []
  private var channel: FlutterMethodChannel?

  func connect(to messenger: FlutterBinaryMessenger) {
    let channel = FlutterMethodChannel(name: "incoming_files", binaryMessenger: messenger)
    channel.setMethodCallHandler { [weak self] call, result in
      guard let self, call.method == "next" else {
        result(FlutterMethodNotImplemented)
        return
      }
      result(self.waiting.isEmpty ? nil : self.waiting.removeFirst())
    }
    self.channel = channel
  }

  /// Files that arrive together are handled together, so that several can be combined.
  func receive(_ urls: [URL]) {
    guard !urls.isEmpty else { return }
    for (index, url) in urls.enumerated() {
      waiting.append([
        "name": url.lastPathComponent, "path": url.path, "temporary": false, "more": index < urls.count - 1,
      ])
    }
    channel?.invokeMethod("available", arguments: nil)
  }

  func isDragging(_ isDragging: Bool) {
    channel?.invokeMethod("dragging", arguments: isDragging)
  }
}
