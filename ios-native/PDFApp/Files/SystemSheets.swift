import PhotosUI
import SwiftUI
import UniformTypeIdentifiers
import VisionKit

/// The system's share sheet.
struct ShareSheet: UIViewControllerRepresentable {
    let items: [Any]

    func makeUIViewController(context: Context) -> UIActivityViewController {
        UIActivityViewController(activityItems: items, applicationActivities: nil)
    }

    func updateUIViewController(_ controller: UIActivityViewController, context: Context) {}
}

/// The system's window for saving files to any folder or cloud drive.
struct SaveElsewhere: UIViewControllerRepresentable {
    let files: [URL]
    var done: ([URL]) -> Void

    func makeUIViewController(context: Context) -> UIDocumentPickerViewController {
        let picker = UIDocumentPickerViewController(forExporting: files, asCopy: true)
        picker.delegate = context.coordinator
        return picker
    }

    func updateUIViewController(_ controller: UIDocumentPickerViewController, context: Context) {}
    func makeCoordinator() -> Coordinator { Coordinator(done: done) }

    final class Coordinator: NSObject, UIDocumentPickerDelegate {
        let done: ([URL]) -> Void
        init(done: @escaping ([URL]) -> Void) { self.done = done }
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
