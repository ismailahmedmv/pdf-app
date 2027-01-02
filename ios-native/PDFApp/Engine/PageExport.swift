import PDFKit
import Photos
import UIKit

/// How the pages of one long picture stand below each other. Counted before anything is drawn, so that no PDF can fill the memory.
struct LongPicture: Equatable {
    /// 20 million dots take 80 MB while they are drawn.
    static let mostDots: CGFloat = 20_000_000
    /// Many apps show nothing of a picture that is longer.
    static let longest: CGFloat = 16_000
    static let widest: CGFloat = 1400
    /// Nobody can read words in a page that is narrower.
    static let narrowest: CGFloat = 360

    let size: CGSize
    /// Every page is as wide as the picture. From the top.
    let frames: [CGRect]

    /// Nil when the pages would get too small to read.
    init?(pages: [CGSize]) {
        guard !pages.isEmpty, pages.allSatisfy({ $0.width.isFinite && $0.height.isFinite && $0.width > 0 && $0.height > 0 }) else { return nil }
        let shape = pages.reduce(0) { $0 + $1.height / $1.width }
        let width = min(Self.widest, Self.longest / shape, (Self.mostDots / shape).squareRoot()).rounded(.down)
        guard width >= Self.narrowest else { return nil }
        var top: CGFloat = 0
        frames = pages.map { page in
            let height = max(1, (width * page.height / page.width).rounded(.down))
            defer { top += height }
            return CGRect(x: 0, y: top, width: width, height: height)
        }
        size = CGSize(width: width, height: top)
        // A great many very flat pages count as one dot each.
        guard top <= Self.longest else { return nil }
    }
}

/// Makes pictures of pages, to share them or to put them in the photos. The PDF itself stays as it is.
enum PageExport {
    enum Problem: LocalizedError, Equatable {
        case tooLong, photosClosed, photosFailed

        var errorDescription: String? {
            switch self {
            case .tooLong: return String(localized: "These are too many pages for one long picture. Choose fewer pages.")
            case .photosClosed: return String(localized: "The app may not add pictures to your photos. You can allow it in the Settings app.")
            case .photosFailed: return String(localized: "The pictures couldn't be saved in your photos. Check that there is enough free space.")
            }
        }
    }

    enum Kind { case each, long }

    /// Reads "1-3, 5" as the places 0, 1, 2 and 4. Nil when it isn't clear, or when a page doesn't exist.
    static func pages(_ words: String, of count: Int) -> [Int]? {
        let plain = String(words.map { letter -> Character in
            if let digit = letter.wholeNumberValue, (0...9).contains(digit) { return Character("\(digit)") }
            return "–—−".contains(letter) ? "-" : letter
        })
        var chosen = Set<Int>()
        for part in plain.split(whereSeparator: { ",،;".contains($0) }) {
            let ends = part.split(separator: "-", omittingEmptySubsequences: false).map { Int($0.trimmingCharacters(in: .whitespaces)) }
            guard ends.count <= 2, let first = ends.first ?? nil, let last = ends.last ?? nil, first >= 1, first <= last, last <= count else { return nil }
            chosen.formUnion(first - 1...last - 1)
        }
        return chosen.isEmpty ? nil : chosen.sorted()
    }

    /// `document` is a copy to work on. Stops between two pages when its task is cancelled, and then leaves no files.
    static func files(_ document: PDFDocument, pages: [Int], as kind: Kind, png: Bool, name: String) throws -> WorkingFiles {
        guard document.allowsCopying else { throw PDFProblem.restricted }
        let folder = try AppFolders.newWorkingFolder()
        // Pictures that were made before a problem go too.
        let started = WorkingFiles([folder.appendingPathComponent("pictures")])
        let ending = png ? "png" : "jpg"
        var base = FileNames.base(FileNames.clean(name))
        // Room for the number, which would be cut off at the end of a long name.
        while base.utf8.count > 180 { base.removeLast() }
        func write(_ data: Data?, _ name: String) throws -> URL {
            guard let data, !data.isEmpty else { throw PDFProblem.cannotWrite }
            let url = folder.appendingPathComponent(FileNames.clean(name, extension: ending))
            try data.write(to: url, options: .completeFileProtectionUntilFirstUserAuthentication)
            return url
        }
        var urls: [URL] = []
        switch kind {
        case .each:
            for index in pages {
                try Task.checkCancellation()
                try autoreleasepool {
                    guard let page = document.page(at: index) else { return }
                    let picture = PDFWork.picture(of: page, longestSide: 2200)
                    urls.append(try write(png ? picture.pngData() : picture.jpegData(compressionQuality: 0.9), "\(base) page \(index + 1)"))
                }
            }
        case .long: urls = [try autoreleasepool { try write(long(document, pages: pages, png: png), base) }]
        }
        try Task.checkCancellation()
        guard !urls.isEmpty else { throw PDFProblem.unreadable }
        started.keep()
        return WorkingFiles(urls)
    }

    /// The pages below each other. Each is drawn straight into its place, so there is never more than one picture in memory.
    static func long(_ document: PDFDocument, pages: [Int], png: Bool) throws -> Data {
        let pages = pages.compactMap { document.page(at: $0) }
        guard !pages.isEmpty else { throw PDFProblem.unreadable }
        guard let plan = LongPicture(pages: pages.map(\.shownSize)) else { throw Problem.tooLong }
        let format = UIGraphicsImageRendererFormat()
        format.scale = 1
        format.opaque = true
        // More colours would take twice the memory.
        format.preferredRange = .standard
        let renderer = UIGraphicsImageRenderer(size: plan.size, format: format)
        let draw = { (context: UIGraphicsImageRendererContext) in
            UIColor.white.setFill()
            context.fill(CGRect(origin: .zero, size: plan.size))
            for (page, frame) in zip(pages, plan.frames) where !Task.isCancelled {
                autoreleasepool {
                    let size = page.shownSize, canvas = context.cgContext
                    canvas.saveGState()
                    canvas.clip(to: frame)
                    canvas.translateBy(x: frame.minX, y: frame.maxY)
                    canvas.scaleBy(x: frame.width / size.width, y: -frame.height / size.height)
                    page.draw(with: .cropBox, to: canvas)
                    canvas.restoreGState()
                }
            }
        }
        let data = png ? renderer.pngData(actions: draw) : renderer.jpegData(withCompressionQuality: 0.85, actions: draw)
        try Task.checkCancellation()
        return data
    }

    // MARK: Photos

    /// Only asks to add pictures. The app can never see what is there.
    static func askForPhotos() async throws {
        let answer = await PHPhotoLibrary.requestAuthorization(for: .addOnly)
        guard answer == .authorized || answer == .limited else { throw Problem.photosClosed }
    }

    /// All of them or none.
    static func addToPhotos(_ files: WorkingFiles) async throws {
        let urls = files.urls
        do {
            try await PHPhotoLibrary.shared().performChanges {
                for url in urls { PHAssetCreationRequest.forAsset().addResource(with: .photo, fileURL: url, options: nil) }
            }
        } catch { throw Problem.photosFailed }
        withExtendedLifetime(files) {}
    }
}
