import Cocoa
import FlutterMacOS

class MainFlutterWindow: NSWindow, NSWindowDelegate {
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

    self.delegate = self

    super.awakeFromNib()
  }

  /// Closing the window ends the app, which asks first when there is unsaved work. The window has to stay for that.
  func windowShouldClose(_ sender: NSWindow) -> Bool {
    NSApp.terminate(nil)
    return false
  }
}
