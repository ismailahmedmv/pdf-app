import CoreImage
import CoreImage.CIFilterBuiltins
import UIKit
import Vision

/// The four corners of a sheet of paper in a photo, as parts of the picture from 0 to 1, from the top left.
struct Corners: Equatable, Sendable {
    /// Top left, top right, bottom right, bottom left.
    private(set) var points: [CGPoint]
    static let whole = Corners(points: [CGPoint(x: 0, y: 0), CGPoint(x: 1, y: 0), CGPoint(x: 1, y: 1), CGPoint(x: 0, y: 1)])

    private init(points: [CGPoint]) { self.points = points }

    /// Nil when the points make no sheet that could be straightened.
    init?(_ points: [CGPoint]) {
        guard points.count == 4, points.allSatisfy({ $0.x.isFinite && $0.y.isFinite }) else { return nil }
        self.points = points.map(Self.inside)
        guard isUsable else { return nil }
    }

    var isWhole: Bool { self == Self.whole }

    private static func inside(_ point: CGPoint) -> CGPoint { CGPoint(x: min(max(point.x, 0), 1), y: min(max(point.y, 0), 1)) }

    /// All four turn the same way, and none is flat. Otherwise straightening would fold the picture.
    private var isUsable: Bool {
        (0..<4).allSatisfy { index in
            let a = points[index], b = points[(index + 1) % 4], c = points[(index + 2) % 4]
            return (b.x - a.x) * (c.y - b.y) - (b.y - a.y) * (c.x - b.x) > 0.01
        }
    }

    /// Goes as far towards the place as the shape allows.
    func moving(_ corner: Int, to place: CGPoint) -> Corners {
        guard points.indices.contains(corner), place.x.isFinite, place.y.isFinite else { return self }
        let from = points[corner], to = Self.inside(place)
        func at(_ part: CGFloat) -> Corners {
            var next = self
            next.points[corner] = CGPoint(x: from.x + (to.x - from.x) * part, y: from.y + (to.y - from.y) * part)
            return next
        }
        if at(1).isUsable { return at(1) }
        var low: CGFloat = 0, high: CGFloat = 1
        for _ in 0..<12 {
            let middle = (low + high) / 2
            if at(middle).isUsable { low = middle } else { high = middle }
        }
        return at(low)
    }

    func moving(_ corner: Int, by step: CGSize) -> Corners {
        guard points.indices.contains(corner) else { return self }
        return moving(corner, to: CGPoint(x: points[corner].x + step.width, y: points[corner].y + step.height))
    }

    /// The same corners after the picture was turned a quarter to the right.
    var turnedRight: Corners { Corners(points: [3, 0, 1, 2].map { CGPoint(x: 1 - points[$0].y, y: points[$0].x) }) }
}

enum PictureLook: String, CaseIterable, Identifiable, Sendable {
    case original, clean, gray, blackWhite
    var id: String { rawValue }

    var name: String {
        switch self {
        case .original: return String(localized: "Original")
        case .clean: return String(localized: "Clean")
        case .gray: return String(localized: "Grey")
        case .blackWhite: return String(localized: "Black and white")
        }
    }
}

/// A photo or a scanned sheet on its way into a PDF. The picture itself never changes, so every choice can be taken back.
struct PicturePage: Identifiable, Equatable, @unchecked Sendable {
    let id = UUID()
    let picture: UIImage
    /// For the list, where many are in sight at once.
    let small: UIImage
    var corners = Corners.whole
    var look = PictureLook.original
    /// Clockwise: 0, 90, 180 or 270. The corners are those of the turned picture.
    private(set) var turn = 0

    /// `picture` went through `PDFWork.lighter` already.
    init(_ picture: UIImage) {
        self.picture = picture
        small = PDFWork.lighter(picture, longestSide: 700, quality: 0.8)
    }

    var isChanged: Bool { !corners.isWhole || look != .original || turn != 0 }

    mutating func turnRight() {
        turn = (turn + 90) % 360
        corners = corners.turnedRight
    }
}

/// The photos that become a PDF: their order, what was chosen for each, and undo. No screen code, so it can be tested.
struct PictureStack {
    private(set) var pages: [PicturePage]
    /// The one that the buttons work on.
    private(set) var chosen: UUID?
    private var past: [[PicturePage]] = []

    init(_ pages: [PicturePage]) {
        self.pages = pages
        chosen = pages.first?.id
    }

    var place: Int? { pages.firstIndex { $0.id == chosen } }
    var canUndo: Bool { !past.isEmpty }

    private mutating func change(_ work: (inout [PicturePage]) -> Void) {
        var next = pages
        work(&next)
        guard next != pages else { return }
        past.append(pages)
        show(next)
    }

    /// Something stays chosen: the same one, or the one that is in its place now.
    private mutating func show(_ next: [PicturePage]) {
        let before = place ?? 0
        pages = next
        if place == nil { chosen = next.isEmpty ? nil : next[min(before, next.count - 1)].id }
    }

    mutating func undo() { if let last = past.popLast() { show(last) } }
    mutating func choose(_ id: UUID) { if pages.contains(where: { $0.id == id }) { chosen = id } }
    mutating func add(_ new: [PicturePage]) { change { $0 += new } }
    mutating func delete() { if let place { change { $0.remove(at: place) } } }
    mutating func turnRight() { if let place { change { $0[place].turnRight() } } }

    /// Moves a picture to where another one is.
    mutating func move(_ id: UUID, onto target: UUID) {
        change { pages in
            guard let from = pages.firstIndex(where: { $0.id == id }), let to = pages.firstIndex(where: { $0.id == target }) else { return }
            pages.insert(pages.remove(at: from), at: to)
        }
    }

    mutating func step(_ id: UUID, by offset: Int) {
        change { pages in
            guard let from = pages.firstIndex(where: { $0.id == id }) else { return }
            let to = min(max(from + offset, 0), pages.count - 1)
            pages.insert(pages.remove(at: from), at: to)
        }
    }

    mutating func set(_ corners: Corners, _ look: PictureLook, on id: UUID, everywhere: Bool) {
        change { pages in
            for index in pages.indices {
                if everywhere || pages[index].id == id { pages[index].look = look }
                if pages[index].id == id { pages[index].corners = corners }
            }
        }
    }
}

/// Straightens and cleans photos, on this device.
enum PictureWork {
    private static let colors = CGColorSpace(name: CGColorSpace.sRGB)!
    /// Counts with the colours as people see them, not with the light behind them.
    private static let context = CIContext(options: [.workingColorSpace: colors, .outputColorSpace: colors, .cacheIntermediates: false])
    /// As sharp as the other pictures in a PDF.
    static let longest: CGFloat = 2900

    /// The picture as it goes into the PDF. A page without changes stays as it is, and is not packed again.
    static func finished(_ page: PicturePage) throws -> UIImage {
        guard page.isChanged else { return page.picture }
        return try autoreleasepool {
            guard let made = made(page, from: page.picture, longestSide: longest), let data = UIImage(cgImage: made).jpegData(compressionQuality: 0.8),
                  let packed = UIImage(data: data) else { throw PDFProblem.cannotWrite }
            return packed
        }
    }

    /// A small one for the list.
    static func preview(_ page: PicturePage) -> UIImage {
        guard page.isChanged else { return page.small }
        return autoreleasepool { made(page, from: page.small, longestSide: 700).map { UIImage(cgImage: $0) } ?? page.small }
    }

    /// For choosing the corners: turned and with its look, but whole.
    static func uncut(_ page: PicturePage, look: PictureLook) -> UIImage {
        var page = page
        page.corners = .whole
        page.look = look
        return autoreleasepool { made(page, from: page.picture, longestSide: 1400).map { UIImage(cgImage: $0) } ?? page.small }
    }

    private static func made(_ page: PicturePage, from picture: UIImage, longestSide: CGFloat) -> CGImage? {
        let upright = picture.imageOrientation == .up ? picture : PDFWork.lighter(picture, longestSide: longest, quality: 0.9)
        guard let source = upright.cgImage else { return nil }
        var image = CIImage(cgImage: source)
        switch page.turn {
        case 90: image = image.oriented(.right)
        case 180: image = image.oriented(.down)
        case 270: image = image.oriented(.left)
        default: break
        }
        image = atZero(image)
        if !page.corners.isWhole { image = atZero(straightened(image, page.corners)) }
        let scale = min(1, longestSide / max(image.extent.width, image.extent.height, 1))
        if scale < 1 { image = image.transformed(by: CGAffineTransform(scaleX: scale, y: scale)) }
        let frame = CGRect(x: 0, y: 0, width: max(1, image.extent.width.rounded(.down)), height: max(1, image.extent.height.rounded(.down)))
        guard frame.width.isFinite, frame.height.isFinite, frame.width <= longest + 1, frame.height <= longest + 1 else { return nil }
        return context.createCGImage(painted(image, page.look).composited(over: CIImage(color: .white)).cropped(to: frame), from: frame, format: .RGBA8, colorSpace: colors)
    }

    private static func atZero(_ image: CIImage) -> CIImage {
        image.transformed(by: CGAffineTransform(translationX: -image.extent.minX, y: -image.extent.minY))
    }

    private static func straightened(_ image: CIImage, _ corners: Corners) -> CIImage {
        // Core Image counts from the bottom.
        let places = corners.points.map { CGPoint(x: $0.x * image.extent.width, y: (1 - $0.y) * image.extent.height) }
        let filter = CIFilter.perspectiveCorrection()
        filter.inputImage = image
        (filter.topLeft, filter.topRight, filter.bottomRight, filter.bottomLeft) = (places[0], places[1], places[2], places[3])
        return filter.outputImage ?? image
    }

    private static func painted(_ image: CIImage, _ look: PictureLook) -> CIImage {
        switch look {
        case .original: return image
        case .clean: return adjusted(evenlyLit(image), saturation: 1, contrast: 1.2)
        case .gray: return adjusted(image, saturation: 0, contrast: 1.05)
        case .blackWhite:
            let filter = CIFilter.colorThreshold()
            filter.inputImage = adjusted(evenlyLit(image), saturation: 0, contrast: 1)
            filter.threshold = 0.65
            return filter.outputImage ?? image
        }
    }

    private static func adjusted(_ image: CIImage, saturation: Float, contrast: Float) -> CIImage {
        let filter = CIFilter.colorControls()
        filter.inputImage = image
        filter.saturation = saturation
        filter.contrast = contrast
        filter.brightness = 0
        return filter.outputImage ?? image
    }

    /// Takes shadows off the paper: the brightest colour around each place is how the paper looks there, and counts as white.
    private static func evenlyLit(_ image: CIImage) -> CIImage {
        // Light changes slowly over a page, so a very small copy is enough, and quick.
        let scale = min(1, 240 / max(image.extent.width, image.extent.height, 1))
        let brightest = CIFilter.morphologyMaximum(), soft = CIFilter.gaussianBlur(), divide = CIFilter.divideBlendMode()
        brightest.inputImage = image.transformed(by: CGAffineTransform(scaleX: scale, y: scale)).clampedToExtent()
        brightest.radius = 5
        soft.inputImage = brightest.outputImage
        soft.radius = 6
        divide.inputImage = soft.outputImage?.transformed(by: CGAffineTransform(scaleX: 1 / scale, y: 1 / scale)).cropped(to: image.extent)
        divide.backgroundImage = image
        return divide.outputImage?.cropped(to: image.extent) ?? image
    }

    /// Where the paper seems to be. Only a suggestion, which the person sees before anything changes.
    static func suggestion(in picture: UIImage) -> Corners? {
        guard let image = picture.cgImage else { return nil }
        let request = VNDetectRectanglesRequest()
        request.maximumObservations = 1
        request.minimumConfidence = 0.5
        request.minimumAspectRatio = 0.3
        request.minimumSize = 0.3
        request.quadratureTolerance = 35
        guard (try? VNImageRequestHandler(cgImage: image).perform([request])) != nil, let found = request.results?.first else { return nil }
        // Vision counts from the bottom too.
        let corners = Corners([found.topLeft, found.topRight, found.bottomRight, found.bottomLeft].map { CGPoint(x: $0.x, y: 1 - $0.y) })
        return corners?.isWhole == true ? nil : corners
    }

    /// One PDF of all of them. With `recognises` the words in them can be searched, when there are any.
    static func document(_ pages: [PicturePage], paper: PaperSize, recognises: Bool = false) throws -> (data: Data, hasWords: Bool) {
        let pictures = try pages.map(finished)
        let data = try PDFWork.fromPictures(pictures, packed: true, paper: paper)
        // The PDF is good without the words too.
        guard recognises, let found = try? PDFWork.recognised(PDFWork.open(data)) else { return (data, false) }
        return (found, true)
    }
}
