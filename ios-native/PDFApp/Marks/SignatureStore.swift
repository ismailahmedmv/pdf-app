import CoreText
import UIKit

/// A signature with a clear background. What was drawn or typed is kept as the shape of its ink, so it is sharp in every size
/// and on every screen. Only a photo is made of dots.
enum Signature: Equatable {
    case ink(SignatureInk)
    case picture(UIImage)

    var size: CGSize {
        switch self {
        case .ink(let ink): return ink.size
        case .picture(let picture): return picture.size
        }
    }

    /// `context` has its origin at the top left, and is the one that UIKit draws in.
    func draw(in room: CGRect, of context: CGContext) {
        context.saveGState()
        defer { context.restoreGState() }
        switch self {
        case .ink(let ink):
            context.translateBy(x: room.minX, y: room.minY)
            context.scaleBy(x: room.width / max(ink.size.width, 0.1), y: room.height / max(ink.size.height, 0.1))
            context.setShouldAntialias(true)
            context.addPath(ink.path)
            context.setFillColor(ink.color.cgColor)
            context.fillPath()
        case .picture(let picture):
            // Uses all dots when the picture gets smaller, and makes smooth edges when it gets larger.
            context.interpolationQuality = .high
            picture.draw(in: room)
        }
    }

    /// For the window in which people sign.
    var preview: UIImage {
        guard case .ink(let ink) = self else { if case .picture(let picture) = self { return picture } else { return UIImage() } }
        let format = UIGraphicsImageRendererFormat()
        // Large enough for the widest window.
        format.scale = min(8, max(1, 1800 / max(ink.size.width, ink.size.height, 1)))
        format.opaque = false
        return UIGraphicsImageRenderer(size: ink.size, format: format).image { draw(in: CGRect(origin: .zero, size: ink.size), of: $0.cgContext) }
    }
}

/// The shape of a signature, with the origin at the top left. Everything in `path` is filled.
struct SignatureInk: Equatable {
    var path: CGPath
    var color: UIColor
    var size: CGSize
}

/// How the shape is kept on the device: a letter for each step and the numbers that belong to it.
extension SignatureInk: Codable {
    private enum Key: String, CodingKey { case steps, numbers, color, size }
    private static let counts: [Character: Int] = ["M": 2, "L": 2, "Q": 4, "C": 6, "Z": 0]

    init(from decoder: Decoder) throws {
        let values = try decoder.container(keyedBy: Key.self)
        let steps = try values.decode(String.self, forKey: .steps), numbers = try values.decode([CGFloat].self, forKey: .numbers)
        let color = try values.decode([CGFloat].self, forKey: .color), size = try values.decode([CGFloat].self, forKey: .size)
        func damaged() -> DecodingError { .dataCorrupted(.init(codingPath: [], debugDescription: "Not a signature")) }
        guard color.count == 4, size.count == 2, size.allSatisfy({ $0 > 0 }), steps.first == "M",
              steps.reduce(0, { $0 + (SignatureInk.counts[$1] ?? numbers.count + 1) }) == numbers.count else { throw damaged() }
        let path = CGMutablePath()
        var at = 0
        func point() -> CGPoint {
            defer { at += 2 }
            return CGPoint(x: numbers[at], y: numbers[at + 1])
        }
        for step in steps {
            switch step {
            case "M": path.move(to: point())
            case "L": path.addLine(to: point())
            case "Q":
                let control = point()
                path.addQuadCurve(to: point(), control: control)
            case "C":
                let one = point(), two = point()
                path.addCurve(to: point(), control1: one, control2: two)
            default: path.closeSubpath()
            }
        }
        self.init(path: path, color: UIColor(red: color[0], green: color[1], blue: color[2], alpha: color[3]), size: CGSize(width: size[0], height: size[1]))
    }

    func encode(to encoder: Encoder) throws {
        var steps = "", numbers: [CGFloat] = []
        path.applyWithBlock { element in
            let (step, count): (String, Int)
            switch element.pointee.type {
            case .moveToPoint: (step, count) = ("M", 1)
            case .addLineToPoint: (step, count) = ("L", 1)
            case .addQuadCurveToPoint: (step, count) = ("Q", 2)
            case .addCurveToPoint: (step, count) = ("C", 3)
            default: (step, count) = ("Z", 0)
            }
            steps += step
            for index in 0..<count { numbers += [element.pointee.points[index].x, element.pointee.points[index].y] }
        }
        var red: CGFloat = 0, green: CGFloat = 0, blue: CGFloat = 0, alpha: CGFloat = 0
        color.getRed(&red, green: &green, blue: &blue, alpha: &alpha)
        var values = encoder.container(keyedBy: Key.self)
        try values.encode(steps, forKey: .steps)
        try values.encode(numbers, forKey: .numbers)
        try values.encode([red, green, blue, alpha], forKey: .color)
        try values.encode([size.width, size.height], forKey: .size)
    }
}

/// The signature stays on this device, encrypted while the device is locked,
/// and out of backups.
enum SignatureStore {
    /// Photos are pictures, and so is every signature that version 0.1.0 has kept.
    private static var picture: URL { AppFolders.support.appendingPathComponent("signature.png") }
    private static var ink: URL { AppFolders.support.appendingPathComponent("signature.json") }

    static func load() -> Signature? {
        if let data = try? Data(contentsOf: ink), let ink = try? JSONDecoder().decode(SignatureInk.self, from: data) { return .ink(ink) }
        guard let data = try? Data(contentsOf: picture) else { return nil }
        return UIImage(data: data).map { .picture($0) }
    }

    /// Only one of the two files stays, so that no older signature can come back.
    static func save(_ signature: Signature) throws {
        switch signature {
        case .ink(let new):
            try JSONEncoder().encode(new).write(to: ink, options: [.atomic, .completeFileProtection])
            try? FileManager.default.removeItem(at: picture)
        case .picture(let new):
            guard let data = new.pngData() else { throw PDFProblem.cannotWrite }
            try data.write(to: picture, options: [.atomic, .completeFileProtection])
            try? FileManager.default.removeItem(at: ink)
        }
    }

    static func remove() { for file in [picture, ink] { try? FileManager.default.removeItem(at: file) } }
}

/// Turns drawings, typed names and photos into signatures with a clear background.
enum SignatureMaker {
    static func drawn(_ strokes: [[CGPoint]], ink: UIColor, width: CGFloat = 3) -> Signature? {
        guard strokes.reduce(0, { $0 + $1.count }) > 1 else { return nil }
        let path = CGMutablePath()
        for stroke in strokes where !stroke.isEmpty {
            path.addPath(Comments.smooth(stroke).cgPath.copy(strokingWithWidth: width, lineCap: .round, lineJoin: .round, miterLimit: 10))
        }
        return made(path, ink, around: path.boundingBoxOfPath.insetBy(dx: -width * 1.5, dy: -width * 1.5))
    }

    /// Counted in the parts that letters are made of. Far more than any name has, and a long pasted text would fill the memory.
    static let longest = 300
    /// How many dots wide a picture of a typed name can get.
    static let widest: CGFloat = 8000

    /// Without what comes after `longest`. No letter is cut in half.
    private static func short(_ name: String) -> String {
        var room = longest
        return String(name.prefix {
            room -= $0.unicodeScalars.count
            return room >= 0
        })
    }

    static func typed(_ name: String, ink: UIColor) -> Signature? {
        let name = short(name.trimmingCharacters(in: .whitespacesAndNewlines))
        guard !name.isEmpty else { return nil }
        let text = NSAttributedString(string: name, attributes: [.font: Fonts.signature(64), .foregroundColor: ink])
        let line = CTLineCreateWithAttributedString(text), path = CGMutablePath()
        var isWhole = true
        for run in CTLineGetGlyphRuns(line) as? [CTRun] ?? [] {
            let count = CTRunGetGlyphCount(run), all = CFRange(location: 0, length: 0)
            var glyphs = [CGGlyph](repeating: 0, count: count), places = [CGPoint](repeating: .zero, count: count)
            CTRunGetGlyphs(run, all, &glyphs)
            CTRunGetPositions(run, all, &places)
            guard let font = (CTRunGetAttributes(run) as NSDictionary)[kCTFontAttributeName] else { isWhole = false; continue }
            let shapes = font as! CTFont
            // Small pictures such as a smiling face have no shape.
            if CTFontGetSymbolicTraits(shapes).contains(.traitColorGlyphs) { isWhole = false }
            for (glyph, place) in zip(glyphs, places) {
                // Letters stand on the line and go up. Here, down is more.
                guard let shape = CTFontCreatePathForGlyph(shapes, glyph, nil) else { continue }
                path.addPath(shape, transform: CGAffineTransform(a: 1, b: 0, c: 0, d: -1, tx: place.x, ty: -place.y))
            }
        }
        if isWhole, !path.isEmpty {
            var ascent: CGFloat = 0, descent: CGFloat = 0
            let width = CGFloat(CTLineGetTypographicBounds(line, &ascent, &descent, nil))
            // Script letters lean out of their own box, so leave room around them.
            let box = CGRect(x: 0, y: -ascent, width: width, height: ascent + descent).insetBy(dx: -16, dy: -8)
            return made(path, ink, around: box.union(path.boundingBoxOfPath.insetBy(dx: -4, dy: -4)))
        }
        let size = text.size(), width = ceil(size.width) + 32, format = UIGraphicsImageRendererFormat()
        format.scale = min(6, widest / width)
        format.opaque = false
        return .picture(UIGraphicsImageRenderer(size: CGSize(width: width, height: ceil(size.height) + 16), format: format).image { _ in
            text.draw(at: CGPoint(x: 16, y: 8))
        })
    }

    private static func made(_ path: CGPath, _ ink: UIColor, around box: CGRect) -> Signature? {
        var toCorner = CGAffineTransform(translationX: -box.minX, y: -box.minY)
        guard !box.isNull, !box.isInfinite, box.width > 0, box.height > 0, let path = path.copy(using: &toCorner) else { return nil }
        return .ink(SignatureInk(path: path, color: ink, size: box.size))
    }

    /// Makes light paper clear and keeps the dark strokes.
    static func photographed(_ photo: UIImage, ink: UIColor) -> Signature? {
        let small = PDFWork.lighter(photo, longestSide: 1200, quality: 0.95)
        guard let source = small.cgImage else { return nil }
        let width = source.width, height = source.height
        var gray = [UInt8](repeating: 255, count: width * height)
        let drawn = gray.withUnsafeMutableBytes { buffer -> Bool in
            guard let context = CGContext(data: buffer.baseAddress, width: width, height: height, bitsPerComponent: 8,
                                          bytesPerRow: width, space: CGColorSpaceCreateDeviceGray(),
                                          bitmapInfo: CGImageAlphaInfo.none.rawValue) else { return false }
            context.draw(source, in: CGRect(x: 0, y: 0, width: width, height: height))
            return true
        }
        guard drawn else { return nil }

        // Paper is the most common light shade. Ink is clearly darker than that.
        var counts = [Int](repeating: 0, count: 256)
        for value in gray { counts[Int(value)] += 1 }
        var seen = 0, paper = 255
        for value in stride(from: 255, through: 0, by: -1) {
            seen += counts[value]
            if seen > gray.count / 2 { paper = value; break }
        }
        let clear = Double(paper) * 0.82, solid = Double(paper) * 0.5
        var red: CGFloat = 0, green: CGFloat = 0, blue: CGFloat = 0, alpha: CGFloat = 0
        ink.getRed(&red, green: &green, blue: &blue, alpha: &alpha)

        var pixels = [UInt8](repeating: 0, count: width * height * 4)
        var minX = width, minY = height, maxX = -1, maxY = -1
        for y in 0..<height {
            for x in 0..<width {
                let value = Double(gray[y * width + x])
                let strength = min(1, max(0, (clear - value) / max(1, clear - solid)))
                guard strength > 0 else { continue }
                let place = (y * width + x) * 4
                pixels[place] = UInt8(red * strength * 255)
                pixels[place + 1] = UInt8(green * strength * 255)
                pixels[place + 2] = UInt8(blue * strength * 255)
                pixels[place + 3] = UInt8(strength * 255)
                if strength > 0.4 { minX = min(minX, x); maxX = max(maxX, x); minY = min(minY, y); maxY = max(maxY, y) }
            }
        }
        guard maxX > minX, maxY > minY else { return nil }
        let result = pixels.withUnsafeMutableBytes { buffer -> CGImage? in
            CGContext(data: buffer.baseAddress, width: width, height: height, bitsPerComponent: 8, bytesPerRow: width * 4,
                      space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)?.makeImage()
        }
        let box = CGRect(x: minX, y: minY, width: maxX - minX + 1, height: maxY - minY + 1)
            .insetBy(dx: -8, dy: -8).intersection(CGRect(x: 0, y: 0, width: width, height: height))
        return result?.cropping(to: box).map { .picture(UIImage(cgImage: $0)) }
    }
}
