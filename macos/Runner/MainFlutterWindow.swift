import Cocoa
import FlutterMacOS

class MainFlutterWindow: NSWindow {
  // A window keeps no hold of its delegate.
  private let keeper = WindowKeeper()

  override func awakeFromNib() {
    let flutterViewController = FlutterViewController()
    self.contentViewController = flutterViewController
    // As large as on the other systems, where the screen has room for it.
    var size = NSSize(width: 1280, height: 720)
    if let room = NSScreen.main?.visibleFrame.size {
      size = NSSize(width: min(size.width, room.width), height: min(size.height, room.height - 32))
    }
    self.setContentSize(size)
    self.center()

    RegisterGeneratedPlugins(registry: flutterViewController)
    IncomingFiles.shared.connect(to: flutterViewController.engine.binaryMessenger)

    let channel = FlutterMethodChannel(name: "app_window", binaryMessenger: flutterViewController.engine.binaryMessenger)
    channel.setMethodCallHandler { [weak self] call, result in
      if call.method == "setTitle", let title = call.arguments as? [String: Any] {
        self?.title = title["title"] as? String ?? ""
        self?.isDocumentEdited = title["isEdited"] as? Bool ?? false
        result(nil)
      } else if call.method == "perform", let action = call.arguments as? String {
        // The menu belongs to Flutter, also while a window of the system has the field to type in.
        NSApp.sendAction(Selector(action), to: nil, from: nil)
        result(nil)
      } else {
        result(FlutterMethodNotImplemented)
      }
    }

    keeper.channel = channel
    self.delegate = keeper
    self.registerForDraggedTypes([.fileURL])

    super.awakeFromNib()
  }
}

/// Answers for the window. A window passes what is dragged over it on to its delegate, so this must be another object.
private final class WindowKeeper: NSObject, NSWindowDelegate, NSDraggingDestination {
  var channel: FlutterMethodChannel?

  /// Closing the window ends the app, which asks first when there is unsaved work. The window has to stay for that.
  func windowShouldClose(_ sender: NSWindow) -> Bool {
    NSApp.terminate(nil)
    return false
  }

  /// Tells the menu whether its commands are for this window, or for one of the system that is in front of it.
  func windowDidBecomeKey(_ notification: Notification) {
    channel?.invokeMethod("isInFront", arguments: true)
  }

  func windowDidResignKey(_ notification: Notification) {
    channel?.invokeMethod("isInFront", arguments: false)
  }

  func draggingEntered(_ sender: NSDraggingInfo) -> NSDragOperation {
    IncomingFiles.shared.isDragging(true)
    return .copy
  }

  func draggingUpdated(_ sender: NSDraggingInfo) -> NSDragOperation {
    return .copy
  }

  func draggingExited(_ sender: NSDraggingInfo?) {
    IncomingFiles.shared.isDragging(false)
  }

  func prepareForDragOperation(_ sender: NSDraggingInfo) -> Bool {
    return true
  }

  /// Reading the addresses from the pasteboard also lets the app read the files, in spite of the sandbox.
  func performDragOperation(_ sender: NSDraggingInfo) -> Bool {
    IncomingFiles.shared.isDragging(false)
    let files = sender.draggingPasteboard.readObjects(
      forClasses: [NSURL.self], options: [.urlReadingFileURLsOnly: true])
    guard let urls = files as? [URL], !urls.isEmpty else { return false }
    IncomingFiles.shared.receive(urls)
    // The other app was in use until now.
    NSApp.activate(ignoringOtherApps: true)
    return true
  }
}
