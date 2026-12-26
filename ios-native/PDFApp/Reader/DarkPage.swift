import PDFKit

/// Pages that can be shown with their colours turned round, for reading in the
/// dark. This is for the screen only: `withoutDark` turns it off while a file is made.
final class DarkPage: PDFPage {
    /// Pages are drawn on several threads, so the flag sits behind a lock.
    private static let lock = NSLock()
    private static var isDark = false

    static var isOn: Bool {
        get { lock.withLock { isDark } }
        set { lock.withLock { isDark = newValue } }
    }

    /// Only for this thread, so that pages drawn for the screen meanwhile stay dark.
    static func withoutDark<T>(_ work: () throws -> T) rethrows -> T {
        let marks = Thread.current.threadDictionary, before = marks["plainPages"]
        marks["plainPages"] = true
        defer { marks["plainPages"] = before }
        return try work()
    }

    override func draw(with box: PDFDisplayBox, to context: CGContext) {
        super.draw(with: box, to: context)
        guard DarkPage.isOn, Thread.current.threadDictionary["plainPages"] == nil else { return }
        context.saveGState()
        context.setBlendMode(.difference)
        context.setFillColor(red: 1, green: 1, blue: 1, alpha: 1)
        context.fill(context.boundingBoxOfClipPath)
        context.restoreGState()
    }
}

/// Makes PDFKit use `DarkPage`, and collects search results.
final class DocumentHelper: NSObject, PDFDocumentDelegate {
    var found: ((PDFSelection) -> Void)?
    var finished: (() -> Void)?

    func classForPage() -> AnyClass { DarkPage.self }
    func didMatchString(_ instance: PDFSelection) { found?(instance) }
    func documentDidEndDocumentFind(_ notification: Notification) { finished?() }
}
