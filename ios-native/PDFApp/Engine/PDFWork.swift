import CoreGraphics
import PDFKit
import UIKit

/// Problems with a PDF, worded for the person using the app.
enum PDFProblem: LocalizedError, Equatable {
    case unreadable
    case locked(String)
    case wrongPassword
    case restricted
    case noPagesLeft
    case cannotWrite
    case nothingToRead
    case losesParts

    var errorDescription: String? {
        switch self {
        case .unreadable: return String(localized: "This file can't be opened. It may be damaged, or not a PDF.")
        case .locked(let name): return String(localized: "“\(name)” has a password. Open it, remove the password, and try again.")
        case .wrongPassword: return String(localized: "That password doesn't open this file.")
        case .restricted: return String(localized: "The owner of this PDF doesn't allow this change.")
        case .noPagesLeft: return String(localized: "A PDF needs at least one page.")
        case .cannotWrite: return String(localized: "The new file couldn't be made. Check that there is enough free space.")
        case .nothingToRead: return String(localized: "There is no text in this PDF. It may be a scan or a picture.")
        case .losesParts: return String(localized: "Only the pages, comments and contents go into the copy. Form fields, attached files, page numbers of the file and some links may be left out. Your own file stays as it is.")
        }
    }
}

/// One page of a new PDF: where it comes from, and how far it is turned.
struct PageSource: Equatable {
    var file: Int
    var page: Int
    /// Clockwise, on top of the page's own rotation: 0, 90, 180 or 270.
    var turn: Int = 0
}

enum SmallerLevel: String, CaseIterable, Identifiable {
    case light, strong
    var id: String { rawValue }
}

/// The pages of a PDF that is made from pictures.
enum PaperSize: String, CaseIterable, Identifiable {
    /// The shape of each picture, without an edge.
    case own
    case a4, letter
    var id: String { rawValue }

    var name: String {
        switch self {
        case .own: return String(localized: "Like the picture")
        case .a4: return String(localized: "A4")
        case .letter: return String(localized: "US Letter")
        }
    }

    /// In points, turned to match the picture.
    func page(for picture: CGSize) -> CGSize {
        let wide = picture.width > picture.height, paper: CGSize
        switch self {
        case .a4: paper = CGSize(width: 595.28, height: 841.89)
        case .letter: paper = CGSize(width: 612, height: 792)
        case .own:
            // As long as A4, so that it prints and zooms like any other page.
            let scale = 841.89 / max(picture.width, picture.height, 1)
            return CGSize(width: max(1, picture.width * scale), height: max(1, picture.height * scale))
        }
        return wide ? CGSize(width: paper.height, height: paper.width) : paper
    }
}

/// Everything that makes a new PDF. Plain functions with no screen code, so
/// they can run in the background and be tested on their own. They never
/// change the document that a person has open.
enum PDFWork {
    static func open(_ data: Data, password: String? = nil) throws -> PDFDocument {
        guard let document = PDFDocument(data: data) else { throw PDFProblem.unreadable }
        if document.isLocked {
            guard let password, document.open(with: password) else { throw PDFProblem.wrongPassword }
        } else if let password, document.isEncrypted {
            // Opens without a password, but the owner's password lifts its limits.
            _ = document.open(with: password)
        }
        return document
    }

    /// `original`: the file whose password and limits the new one gets, when that is another one.
    static func write(_ document: PDFDocument, like original: PDFDocument? = nil, options: [PDFDocumentWriteOption: Any] = [:]) throws -> Data {
        let options = options.merging(keepingProtection(of: original ?? document)) { given, _ in given }
        return try onDisk { file in PlacedItem.saving { options.isEmpty ? document.write(to: file) : document.write(to: file, withOptions: options) } }
    }

    /// Without a password and limits. Only for the app itself, and never to give to anybody.
    static func plain(_ document: PDFDocument) throws -> Data {
        try onDisk { file in PlacedItem.saving { document.write(to: file) } }
    }

    /// Whether moving the pages to a new PDF would lose something that people notice.
    static func hasMoreThanPages(_ document: PDFDocument) -> Bool {
        guard let catalog = document.documentRef?.catalog else { return true }
        var part: CGPDFObjectRef?
        if ["AcroForm", "Names", "Dests", "PageLabels", "OCProperties", "AF", "Collection"].contains(where: { (name: String) in CGPDFDictionaryGetObject(catalog, name, &part) }) { return true }
        // The paperclip would stay on its page, without its file.
        return (0..<document.pageCount).contains { index in
            autoreleasepool { document.page(at: index)?.annotations.contains { $0.type == "FileAttachment" } ?? false }
        }
    }

    /// PDFKit forgets the limits of a file when it writes a changed copy, and may forget its password. So both are set
    /// again. Nobody can know the owner's own password, so the copy gets one that nobody has. A file that was opened with
    /// the owner's password opens with that one afterwards.
    private static func keepingProtection(of document: PDFDocument) -> [PDFDocumentWriteOption: Any] {
        guard document.isEncrypted else { return [:] }
        var options: [PDFDocumentWriteOption: Any] = [:]
        if let password = document.openedWith { options[.userPasswordOption] = password }
        if !mayChangeProtection(document) {
            options[.ownerPasswordOption] = UUID().uuidString
            var allowed = document.accessPermissions.rawValue
            // PDFKit takes "may change the document" to include comments and answers. Where the author forbids one of
            // those, the copy forbids other changes too: a copy may be stricter, but never freer.
            if !document.allowsCommenting || !document.allowsFormFieldEntry { allowed &= ~(1 << 2) }
            options[.accessPermissionsOption] = NSNumber(value: allowed)
        } else if let password = document.openedWith {
            options[.ownerPasswordOption] = password
        }
        return options
    }

    /// Whole copies of a long PDF would fill the memory, so what is made stays on the disk and is read from there
    /// when it is needed. The file has no name any more, and is gone as soon as nothing uses the data.
    private static func onDisk(_ write: (URL) throws -> Bool) throws -> Data {
        let file = AppFolders.working.appendingPathComponent(UUID().uuidString).appendingPathExtension("pdf")
        defer { try? FileManager.default.removeItem(at: file) }
        guard try write(file) else { throw PDFProblem.cannotWrite }
        // The printer's copy has no password.
        AppFolders.protect(file)
        guard let data = try? Data(contentsOf: file, options: .alwaysMapped), !data.isEmpty else { throw PDFProblem.cannotWrite }
        return data
    }

    /// Makes comments and answers part of the page, so that they can't be moved or changed.
    static func flattened(_ document: PDFDocument, password: String? = nil) throws -> Data {
        guard mayChangeProtection(document) else { throw PDFProblem.restricted }
        return try write(document, options: protecting(document, password, [.burnInAnnotationsOption: true]))
    }

    /// Writing with options could drop the password, so it is set again.
    private static func protecting(_ document: PDFDocument, _ password: String?, _ options: [PDFDocumentWriteOption: Any]) -> [PDFDocumentWriteOption: Any] {
        guard document.isEncrypted, let password else { return options }
        return options.merging([.userPasswordOption: password, .ownerPasswordOption: password]) { old, _ in old }
    }

    /// Some files have an owner's password but no limits at all. Those are free to change. A copy made with
    /// `protecting`, or pages in another file, have no limits, so a file with any limit can't become one.
    static func mayChangeProtection(_ document: PDFDocument) -> Bool {
        !document.isEncrypted || document.permissionsStatus == .owner
            || (document.allowsDocumentChanges && document.allowsDocumentAssembly && document.allowsCopying && document.allowsPrinting
                && document.allowsCommenting && document.allowsFormFieldEntry && document.allowsContentAccessibility)
    }

    /// A signature made with a certificate. Any change to the file breaks it.
    static func hasCertificate(_ file: URL) -> Bool {
        guard let data = try? Data(contentsOf: file, options: .mappedIfSafe) else { return false }
        return data.range(of: Data("/ByteRange".utf8)) != nil
    }

    // MARK: Pages

    /// Builds a PDF from pages of one or more files, in the order given. The first
    /// file keeps its contents list, its form and its limits. The others must have no limits, which would be lost.
    static func arrange(_ files: [PDFDocument], pages: [PageSource]) throws -> Data {
        guard !pages.isEmpty, let base = files.first else { throw PDFProblem.noPagesLeft }
        guard files.allSatisfy({ !$0.isLocked && $0.allowsDocumentAssembly }), files.dropFirst().allSatisfy(mayChangeProtection) else {
            throw PDFProblem.restricted
        }

        // Hold on to every page first: the numbers change as soon as one is moved.
        let originals = files.map { file in (0..<file.pageCount).map { file.page(at: $0) } }
        let turns = originals.map { $0.map { $0?.rotation ?? 0 } }
        var used = Set<Int>()
        var wanted: [PDFPage] = []
        for source in pages {
            guard originals.indices.contains(source.file), originals[source.file].indices.contains(source.page),
                  let original = originals[source.file][source.page] else { throw PDFProblem.unreadable }
            let page: PDFPage
            if source.file == 0, used.insert(source.page).inserted {
                page = original
            } else {
                guard let copy = original.copy() as? PDFPage else { throw PDFProblem.cannotWrite }
                page = copy
            }
            page.rotation = (turns[source.file][source.page] + source.turn) % 360
            wanted.append(page)
        }

        for index in stride(from: base.pageCount - 1, through: 0, by: -1) where !used.contains(index) {
            base.removePage(at: index)
        }
        for (index, page) in wanted.enumerated() {
            if page.document === base {
                let current = base.index(for: page)
                if current == index { continue }
                base.removePage(at: current)
            }
            base.insert(page, at: min(index, base.pageCount))
        }
        return try write(base)
    }

    /// Hides what is outside `box`, which is in the page's own coordinates.
    static func crop(_ document: PDFDocument, boxes: [Int: CGRect]) throws -> Data {
        guard document.allowsDocumentChanges else { throw PDFProblem.restricted }
        for (index, box) in boxes {
            guard let page = document.page(at: index) else { continue }
            let clipped = box.intersection(page.bounds(for: .mediaBox))
            guard clipped.width >= 10, clipped.height >= 10 else { continue }
            page.setBounds(clipped, for: .cropBox)
        }
        return try write(document)
    }

    // MARK: Pictures

    /// A4 when nothing else is chosen, turned to match each picture. Pictures are
    /// limited to about 250 dots an inch, which prints well and stays small.
    /// `packed` pictures went through `lighter` already.
    static func fromPictures(_ pictures: [UIImage], packed: Bool = false, paper: PaperSize = .a4) throws -> Data {
        guard !pictures.isEmpty else { throw PDFProblem.noPagesLeft }
        let renderer = UIGraphicsPDFRenderer(bounds: CGRect(origin: .zero, size: paper.page(for: pictures[0].size)))
        return try onDisk { file in
            try renderer.writePDF(to: file) { context in
                for picture in pictures {
                    autoreleasepool {
                        let room = CGRect(origin: .zero, size: paper.page(for: picture.size))
                        context.beginPage(withBounds: room, pageInfo: [:])
                        let small = packed ? picture : lighter(picture, longestSide: 2900, quality: 0.8)
                        let scale = min(room.width / small.size.width, room.height / small.size.height)
                        let size = CGSize(width: small.size.width * scale, height: small.size.height * scale)
                        small.draw(in: CGRect(x: room.midX - size.width / 2, y: room.midY - size.height / 2,
                                              width: size.width, height: size.height))
                    }
                }
            }
            return true
        }
    }

    /// Draws the picture upright, no larger than needed, and packs it as JPEG.
    static func lighter(_ picture: UIImage, longestSide: CGFloat, quality: CGFloat) -> UIImage {
        let pixels = CGSize(width: picture.size.width * picture.scale, height: picture.size.height * picture.scale)
        let scale = min(1, longestSide / max(pixels.width, pixels.height, 1))
        let size = CGSize(width: max(1, (pixels.width * scale).rounded()), height: max(1, (pixels.height * scale).rounded()))
        let format = UIGraphicsImageRendererFormat()
        format.scale = 1
        format.opaque = true
        let jpeg = UIGraphicsImageRenderer(size: size, format: format).jpegData(withCompressionQuality: quality) { context in
            UIColor.white.setFill()
            context.fill(CGRect(origin: .zero, size: size))
            picture.draw(in: CGRect(origin: .zero, size: size))
        }
        return UIImage(data: jpeg) ?? picture
    }

    /// The page as people see it, comments and answers included.
    static func picture(of page: PDFPage, longestSide: CGFloat) -> UIImage {
        let size = page.shownSize
        let scale = longestSide / max(size.width, size.height, 1)
        let target = CGSize(width: max(1, (size.width * scale).rounded()), height: max(1, (size.height * scale).rounded()))
        let format = UIGraphicsImageRendererFormat()
        format.scale = 1
        format.opaque = true
        return UIGraphicsImageRenderer(size: target, format: format).image { context in
            UIColor.white.setFill()
            context.fill(CGRect(origin: .zero, size: target))
            context.cgContext.translateBy(x: 0, y: target.height)
            context.cgContext.scaleBy(x: target.width / max(size.width, 1), y: -target.height / max(size.height, 1))
            page.draw(with: .cropBox, to: context.cgContext)
        }
    }

    // MARK: Size

    /// Saves pictures again at a lower quality. Words stay words.
    static func smaller(_ document: PDFDocument, level: SmallerLevel, password: String? = nil) throws -> Data {
        guard mayChangeProtection(document) else { throw PDFProblem.restricted }
        var options: [PDFDocumentWriteOption: Any] = [.saveImagesAsJPEGOption: true]
        if level == .strong { options[.optimizeImagesForScreenOption] = true }
        return try write(document, options: protecting(document, password, options))
    }

    // MARK: Passwords

    static func locked(_ document: PDFDocument, password: String) throws -> Data {
        guard mayChangeProtection(document) else { throw PDFProblem.restricted }
        return try write(document, options: [.userPasswordOption: password, .ownerPasswordOption: password])
    }

    /// Moves every page to a new file, which has no password. A form and attached files would stay behind, so that
    /// needs the person's yes.
    static func unlocked(_ document: PDFDocument, mayLoseParts: Bool = false) throws -> Data {
        guard !document.isLocked else { throw PDFProblem.wrongPassword }
        guard mayChangeProtection(document) else { throw PDFProblem.restricted }
        guard mayLoseParts || !hasMoreThanPages(document) else { throw PDFProblem.losesParts }
        return try withoutPassword(document)
    }

    static func unlockedForPrinting(_ document: PDFDocument) throws -> Data {
        guard !document.isLocked, document.allowsPrinting else { throw PDFProblem.restricted }
        return try withoutPassword(document)
    }

    static func withoutPassword(_ document: PDFDocument) throws -> Data {
        let result = PDFDocument()
        var places: [PDFPage: Int] = [:]
        for index in 0..<document.pageCount {
            guard let page = document.page(at: index), let copy = page.copy() as? PDFPage else { throw PDFProblem.cannotWrite }
            places[page] = index
            result.insert(copy, at: index)
        }
        if let outline = document.outlineRoot {
            var room = 5000
            result.outlineRoot = copyOutline(outline, places: places, into: result, depth: 0, room: &room)
        }
        result.documentAttributes = document.documentAttributes
        return try write(result)
    }

    private static func copyOutline(_ outline: PDFOutline, places: [PDFPage: Int], into document: PDFDocument, depth: Int, room: inout Int) -> PDFOutline {
        let copy = PDFOutline()
        copy.label = outline.label
        copy.isOpen = outline.isOpen
        if let target = outline.destination, let page = target.page, let index = places[page],
           let newPage = document.page(at: index) {
            copy.destination = PDFDestination(page: newPage, at: target.point)
        }
        for index in 0..<outline.numberOfChildren {
            // Some damaged files have lists that never end.
            guard depth < 30, room > 0, let child = outline.child(at: index) else { break }
            room -= 1
            copy.insertChild(copyOutline(child, places: places, into: document, depth: depth + 1, room: &room), at: copy.numberOfChildren)
        }
        return copy
    }

    // MARK: Text

    /// Finds the words in scanned pages, on this device, and puts them behind the picture where search and
    /// copying find them. Nil when no new words were found. May take a second or more for each page.
    static func recognised(_ document: PDFDocument, password: String? = nil) throws -> Data? {
        guard document.allowsDocumentChanges, mayChangeProtection(document) else { throw PDFProblem.restricted }
        let before = letters(in: document)
        let data = try write(document, options: protecting(document, password, [.saveTextFromOCROption: true]))
        return letters(in: try open(data, password: password)) > before ? data : nil
    }

    private static func letters(in document: PDFDocument) -> Int {
        (0..<document.pageCount).reduce(0) { sum, index in
            sum + (document.page(at: index)?.string ?? "").unicodeScalars.filter { !$0.properties.isWhitespace }.count
        }
    }

    /// Pages that are only a picture, as far as the app can tell.
    static func pagesWithoutWords(_ document: PDFDocument) -> Int {
        (0..<document.pageCount).filter { index in document.page(at: index).map { !hasWords($0) } ?? false }.count
    }

    static func hasWords(_ page: PDFPage) -> Bool { !(page.string ?? "").trimmingCharacters(in: .whitespacesAndNewlines).isEmpty }

    static func text(of document: PDFDocument) throws -> String {
        guard document.allowsCopying else { throw PDFProblem.restricted }
        let pages = (0..<document.pageCount).map { document.page(at: $0)?.string ?? "" }
        let text = pages.joined(separator: "\n\n").trimmingCharacters(in: .whitespacesAndNewlines)
        guard !text.isEmpty else { throw PDFProblem.nothingToRead }
        return text + "\n"
    }
}

extension PDFDocument {
    private static var passwordKey: UInt8 = 0

    /// The password that opened the document, in memory only, so that changed copies can keep it.
    var openedWith: String? { objc_getAssociatedObject(self, &Self.passwordKey) as? String }

    /// Use this in place of `unlock`.
    func open(with password: String) -> Bool {
        guard unlock(withPassword: password) else { return false }
        objc_setAssociatedObject(self, &Self.passwordKey, password, .OBJC_ASSOCIATION_COPY_NONATOMIC)
        return true
    }
}

extension PDFPage {
    /// The size on screen, after cropping and turning.
    var shownSize: CGSize {
        let box = bounds(for: .cropBox).size
        return rotation % 180 == 0 ? box : CGSize(width: box.height, height: box.width)
    }
}
