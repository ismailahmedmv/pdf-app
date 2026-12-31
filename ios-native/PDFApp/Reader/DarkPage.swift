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

    /// For writing the PDF: as it is in the file, not dark and without what Edit shows in its place. Only for this thread, so
    /// that pages drawn for the screen meanwhile stay dark.
    static func withoutDark<T>(_ work: () throws -> T) rethrows -> T {
        let marks = Thread.current.threadDictionary, before = marks["plainPages"]
        marks["plainPages"] = true
        defer { marks["plainPages"] = before }
        return try work()
    }

    private let standInLock = NSLock()
    private var shownInstead: PDFDocument?
    private var wasDrawn = false

    /// While words on the page are edited, the first page of this document is shown in place of the page itself.
    var standIn: PDFDocument? {
        get { standInLock.withLock { shownInstead } }
        set { standInLock.withLock { (shownInstead, wasDrawn) = (newValue, false) } }
    }
    /// Whether the page was drawn since the stand-in changed.
    var isUpToDate: Bool { standInLock.withLock { wasDrawn } }

    override func draw(with box: PDFDisplayBox, to context: CGContext) {
        let isPlain = Thread.current.threadDictionary["plainPages"] != nil
        // PDFKit draws a page to write it. What Edit changes goes into the file later, and would be changed twice.
        if !isPlain, let page = standIn?.page(at: 0) {
            context.saveGState()
            page.draw(with: box, to: context)
            context.restoreGState()
            // The stand-in has what was in the file, and not what the person put there since.
            for case let item as PlacedItem in annotations { item.draw(with: box, in: context) }
        } else { super.draw(with: box, to: context) }
        if !isPlain { standInLock.withLock { wasDrawn = true } }
        guard DarkPage.isOn, !isPlain else { return }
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
