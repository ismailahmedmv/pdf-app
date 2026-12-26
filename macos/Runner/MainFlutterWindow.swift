import Cocoa
import FlutterMacOS

class MainFlutterWindow: NSWindow, NSWindowDelegate {
  override func awakeFromNib() {
    let flutterViewController = FlutterViewController()
    let windowFrame = self.frame
    self.contentViewController = flutterViewController
    self.setFrame(windowFrame, display: true)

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
