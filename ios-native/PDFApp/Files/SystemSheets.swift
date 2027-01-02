import PhotosUI
import SwiftUI
import UniformTypeIdentifiers
import VisionKit

/// The system's share sheet. Working copies go when it has closed and the other app has them.
struct ShareSheet: UIViewControllerRepresentable {
    let files: WorkingFiles

    func makeUIViewController(context: Context) -> UIActivityViewController {
        let controller = UIActivityViewController(activityItems: files.urls, applicationActivities: nil)
        // Holds on to the files until the system is done with them.
        controller.completionWithItemsHandler = { [files] activity, completed, _, _ in Self.ended(activity, completed: completed, files) }
        return controller
    }

    nonisolated static func ended(_ activity: UIActivity.ActivityType?, completed: Bool, _ files: WorkingFiles) {
        if completed, activity == .copyToPasteboard { files.keep() }
    }

    func updateUIViewController(_ controller: UIActivityViewController, context: Context) {}
}

/// The system's window for saving files to any folder or cloud drive.
struct SaveElsewhere: UIViewControllerRepresentable {
    let files: WorkingFiles
    var done: ([URL]) -> Void

    func makeUIViewController(context: Context) -> UIDocumentPickerViewController {
        let picker = UIDocumentPickerViewController(forExporting: files.urls, asCopy: true)
        picker.delegate = context.coordinator
        return picker
    }

    func updateUIViewController(_ controller: UIDocumentPickerViewController, context: Context) {}
    func makeCoordinator() -> Coordinator { Coordinator(files: files, done: done) }

    final class Coordinator: NSObject, UIDocumentPickerDelegate {
        /// They stay until the window has gone.
        let files: WorkingFiles
        let done: ([URL]) -> Void
        init(files: WorkingFiles, done: @escaping ([URL]) -> Void) {
            self.files = files
            self.done = done
        }
        func documentPicker(_ controller: UIDocumentPickerViewController, didPickDocumentsAt urls: [URL]) { done(urls) }
        func documentPickerWasCancelled(_ controller: UIDocumentPickerViewController) { done([]) }
    }
}

/// Apple's own paper scanner. It finds the edges and straightens the page.
struct PaperScanner: UIViewControllerRepresentable {
    static var isAvailable: Bool { VNDocumentCameraViewController.isSupported }
    /// Nil when the scanner failed. Empty when the person cancelled.
    var done: ([UIImage]?) -> Void

    func makeUIViewController(context: Context) -> VNDocumentCameraViewController {
        let scanner = VNDocumentCameraViewController()
        scanner.delegate = context.coordinator
        return scanner
    }

    func updateUIViewController(_ controller: VNDocumentCameraViewController, context: Context) {}
    func makeCoordinator() -> Coordinator { Coordinator(done: done) }

    final class Coordinator: NSObject, VNDocumentCameraViewControllerDelegate {
        let done: ([UIImage]?) -> Void
        init(done: @escaping ([UIImage]?) -> Void) { self.done = done }

        func documentCameraViewController(_ controller: VNDocumentCameraViewController, didFinishWith scan: VNDocumentCameraScan) {
            // Packed at once, because a long scan would not fit in memory otherwise.
            done((0..<scan.pageCount).map { index in
                autoreleasepool { PDFWork.lighter(scan.imageOfPage(at: index), longestSide: 2900, quality: 0.8) }
            })
        }

        func documentCameraViewControllerDidCancel(_ controller: VNDocumentCameraViewController) { done([]) }
        func documentCameraViewController(_ controller: VNDocumentCameraViewController, didFailWithError error: Error) { done(nil) }
    }
}

extension [PhotosPickerItem] {
    func loadPictures() async -> [UIImage] {
        var pictures: [UIImage] = []
        for item in self {
            guard let data = try? await item.loadTransferable(type: Data.self), let picture = UIImage(data: data) else { continue }
            pictures.append(await Task.detached { PDFWork.lighter(picture, longestSide: 2900, quality: 0.8) }.value)
        }
        return pictures
    }
}

enum Printing {
    @MainActor
    static func start(_ data: Data, name: String, failed: @escaping (String) -> Void) {
        guard UIPrintInteractionController.isPrintingAvailable, UIPrintInteractionController.canPrint(data) else {
            failed(String(localized: "This PDF can't be printed from this device."))
            return
        }
        let info = UIPrintInfo(dictionary: nil)
        info.jobName = name
        info.outputType = .general
        let controller = UIPrintInteractionController.shared
        controller.printInfo = info
        controller.printingItem = data
        controller.present(animated: true) { _, _, error in
            if let error { failed(error.localizedDescription) }
        }
    }
}
