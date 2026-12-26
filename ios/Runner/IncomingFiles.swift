import Flutter
import UIKit

/// Copies PDFs from other apps into a private temporary folder and keeps them until Dart asks for them.
///
/// Dart deletes each copy once it has read it. Everything except copying runs on the main thread.
final class IncomingFiles {
  static let shared = IncomingFiles()

  /// The whole file is held in memory while it is open, and iOS stops apps that use much more.
  private static let maxFileSize = 500 * 1024 * 1024

  private let folder = FileManager.default.temporaryDirectory
    .appendingPathComponent("incoming", isDirectory: true)
  private let worker = DispatchQueue(label: "incoming_files", qos: .userInitiated)
  private var waiting: [[String: Any]] = []
  private var channel: FlutterMethodChannel?

  private init() {
    // Left behind if the app was stopped before Dart read them.
    worker.async { [folder] in try? FileManager.default.removeItem(at: folder) }
  }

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

  func receive(_ contexts: Set<UIOpenURLContext>) {
    for context in contexts where context.url.isFileURL {
      let url = context.url
      let isOriginal = context.options.openInPlace
      worker.async {
        let entry = self.copy(url, isOriginal: isOriginal)
        DispatchQueue.main.async {
          self.waiting.append(entry)
          self.channel?.invokeMethod("available", arguments: nil)
        }
      }
    }
  }

  private func copy(_ url: URL, isOriginal: Bool) -> [String: Any] {
    let name = url.lastPathComponent
    let copy = folder.appendingPathComponent(UUID().uuidString + ".pdf")
    // False for files that need no special permission, which is not an error.
    let hasAccess = url.startAccessingSecurityScopedResource()
    defer { if hasAccess { url.stopAccessingSecurityScopedResource() } }
    do {
      try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
      if isOriginal {
        try copyOriginal(url, to: copy)
      } else {
        // iOS already made this copy for us, in the app's inbox. Moving it leaves nothing behind.
        try FileManager.default.moveItem(at: url, to: copy)
        try checkSize(of: copy)
      }
      return ["name": name, "path": copy.path, "temporary": true]
    } catch {
      try? FileManager.default.removeItem(at: copy)
      return ["name": name]
    }
  }

  /// Coordinated, so that a file still in iCloud is fetched first and nobody changes it meanwhile.
  private func copyOriginal(_ url: URL, to copy: URL) throws {
    var coordinationError: NSError?
    var copyError: Error?
    NSFileCoordinator().coordinate(readingItemAt: url, options: [], error: &coordinationError) { source in
      do {
        try checkSize(of: source)
        try FileManager.default.copyItem(at: source, to: copy)
      } catch {
        copyError = error
      }
    }
    if let coordinationError { throw coordinationError }
    if let copyError { throw copyError }
  }

  private func checkSize(of url: URL) throws {
    let size = try url.resourceValues(forKeys: [.fileSizeKey]).fileSize ?? 0
    if size > Self.maxFileSize { throw CocoaError(.fileReadTooLarge) }
  }
}
