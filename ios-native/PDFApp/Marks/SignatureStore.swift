import UIKit

/// The signature stays on this device, encrypted while the device is locked,
/// and out of backups.
enum SignatureStore {
    private static var file: URL { AppFolders.support.appendingPathComponent("signature.png") }

    static func load() -> UIImage? {
        guard let data = try? Data(contentsOf: file) else { return nil }
        return UIImage(data: data)
    }

    static func save(_ picture: UIImage) throws {
        guard let data = picture.pngData() else { throw PDFProblem.cannotWrite }
        try data.write(to: file, options: [.atomic, .completeFileProtection])
        var url = file
        var values = URLResourceValues()
        values.isExcludedFromBackup = true
        try? url.setResourceValues(values)
    }

    static func remove() { try? FileManager.default.removeItem(at: file) }
}

/// Turns drawings, typed names and photos into signature pictures with a clear background.
enum SignatureMaker {
    static func drawn(_ strokes: [[CGPoint]], ink: UIColor, width: CGFloat = 3) -> UIImage? {
        let points = strokes.flatMap { $0 }
        guard points.count > 1 else { return nil }
        let xs = points.map(\.x), ys = points.map(\.y)
        let box = CGRect(x: xs.min()!, y: ys.min()!, width: xs.max()! - xs.min()!, height: ys.max()! - ys.min()!)
            .insetBy(dx: -width * 2, dy: -width * 2)
        return render(box.size) { _ in
            ink.setStroke()
            for stroke in strokes {
                let path = Comments.smooth(stroke.map { CGPoint(x: $0.x - box.minX, y: $0.y - box.minY) })
                path.lineWidth = width
                path.stroke()
            }
        }
    }

    static func typed(_ name: String, ink: UIColor) -> UIImage? {
        let name = name.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !name.isEmpty else { return nil }
        let text = NSAttributedString(string: name, attributes: [.font: Fonts.signature(64), .foregroundColor: ink])
        let size = text.size()
        // Script letters lean out of their own box, so leave room around them.
        return render(CGSize(width: ceil(size.width) + 32, height: ceil(size.height) + 16)) { _ in
            text.draw(at: CGPoint(x: 16, y: 8))
        }
    }

    /// Makes light paper clear and keeps the dark strokes.
    static func photographed(_ photo: UIImage, ink: UIColor) -> UIImage? {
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
        return result?.cropping(to: box).map { UIImage(cgImage: $0) }
    }

    private static func render(_ size: CGSize, _ draw: (CGContext) -> Void) -> UIImage {
        let format = UIGraphicsImageRendererFormat()
        format.scale = 3
        format.opaque = false
        return UIGraphicsImageRenderer(size: size, format: format).image { draw($0.cgContext) }
    }
}
