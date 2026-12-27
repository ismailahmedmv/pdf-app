import AVFoundation
import Flutter
import UIKit
import VisionKit

/// Opens Apple's document camera and gives Dart a picture of each page.
///
/// The pictures go into a private temporary folder. Dart deletes them once it has read them.
final class PaperScanner: NSObject, VNDocumentCameraViewControllerDelegate {
  static let shared = PaperScanner()

  private let folder = FileManager.default.temporaryDirectory
    .appendingPathComponent("scan", isDirectory: true)
  private let worker = DispatchQueue(label: "paper_scanner", qos: .userInitiated)
  private var channel: FlutterMethodChannel?
  private var waiting: FlutterResult?

  func connect(to messenger: FlutterBinaryMessenger) {
    // Left behind if the app was stopped before Dart read them.
    worker.async { [folder] in try? FileManager.default.removeItem(at: folder) }
    let channel = FlutterMethodChannel(name: "paper_scanner", binaryMessenger: messenger)
    channel.setMethodCallHandler { [weak self] call, result in
      guard let self, call.method == "scan" else {
        result(FlutterMethodNotImplemented)
        return
      }
      self.scan(result)
    }
    self.channel = channel
  }

  private func scan(_ result: @escaping FlutterResult) {
    guard VNDocumentCameraViewController.isSupported else {
      result(FlutterError(code: "no_camera", message: nil, details: nil))
      return
    }
    // Asks the person the first time, and answers at once after that.
    AVCaptureDevice.requestAccess(for: .video) { isAllowed in
      DispatchQueue.main.async {
        if isAllowed {
          self.open(result)
        } else {
          result(FlutterError(code: "camera_not_allowed", message: nil, details: nil))
        }
      }
    }
  }

  private func open(_ result: @escaping FlutterResult) {
    guard waiting == nil, let screen = topScreen() else {
      result(FlutterError(code: "failed", message: nil, details: nil))
      return
    }
    waiting = result
    let camera = VNDocumentCameraViewController()
    camera.delegate = self
    screen.present(camera, animated: true)
  }

  private func topScreen() -> UIViewController? {
    let scenes = UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }
    var screen = scenes.compactMap(\.keyWindow).first?.rootViewController
    while let above = screen?.presentedViewController { screen = above }
    return screen
  }

  private func finish(_ camera: UIViewController, with answer: Any?) {
    camera.dismiss(animated: true)
    waiting?(answer)
    waiting = nil
  }

  func documentCameraViewControllerDidCancel(_ controller: VNDocumentCameraViewController) {
    finish(controller, with: nil)
  }

  func documentCameraViewController(
    _ controller: VNDocumentCameraViewController, didFailWithError error: Error
  ) {
    finish(
      controller,
      with: FlutterError(code: "failed", message: error.localizedDescription, details: nil))
  }

  func documentCameraViewController(
    _ controller: VNDocumentCameraViewController, didFinishWith scan: VNDocumentCameraScan
  ) {
    worker.async {
      let answer: Any
      do {
        answer = try self.save(scan)
      } catch {
        answer = FlutterError(code: "failed", message: error.localizedDescription, details: nil)
      }
      DispatchQueue.main.async { self.finish(controller, with: answer) }
    }
  }

  private func save(_ scan: VNDocumentCameraScan) throws -> [String] {
    try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
    return try (0..<scan.pageCount).map { page in
      // Each picture is big, so its memory is freed before the next one.
      try autoreleasepool { () -> String in
        let file = folder.appendingPathComponent(UUID().uuidString + ".jpg")
        guard let data = scan.imageOfPage(at: page).jpegData(compressionQuality: 0.9) else {
          throw CocoaError(.fileWriteUnknown)
        }
        try data.write(to: file)
        return file.path
      }
    }
  }
}
