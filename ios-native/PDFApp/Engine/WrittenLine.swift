import CoreGraphics
import Foundation

/// A line that was changed in the app for the other systems. It is a picture there, because PDFium can't shape Dhivehi, and the
/// mark around the picture says which words it shows and how they look. `written_line.dart` writes that mark.
struct WrittenLine: Equatable {
    /// Takes a square of one by one to where the picture is on the page.
    var matrix: CGAffineTransform
    var facts: Facts
    /// Where the unseen words over the picture start.
    var words: [CGPoint] = []

    /// Places and sizes are parts of the picture, counted from its top left.
    struct Facts: Equatable {
        var text: String
        var left: CGFloat, width: CGFloat, baseline: CGFloat, size: CGFloat
        /// Red, green and blue.
        var color: [CGFloat]
        var isSerif: Bool, isBold: Bool, isLeftwards: Bool

        /// Nil when it isn't just as the other app writes it, because anybody can write anything there.
        init?(_ about: [String: PDFItem]) {
            // Counted before they are read, because such a list can be very long.
            func numbers(_ key: String, _ count: Int) -> [CGFloat] {
                guard let list = about[key]?.list, list.count == count else { return [] }
                return list.compactMap { $0.number.map { CGFloat($0) } }
            }
            func number(_ key: String) -> CGFloat { about[key]?.number.map { CGFloat($0) } ?? .nan }
            guard let codes = about["Text"]?.list, codes.count <= PageLines.mostInLine else { return nil }
            let units = codes.compactMap { $0.int.flatMap { UInt16(exactly: $0) } }
            let box = numbers("Box", 4), look = numbers("Look", 5), down = number("Baseline"), high = number("Size")
            let text = String(decoding: units, as: UTF16.self)
            // Half a letter would become another one.
            guard !units.isEmpty, units.count == codes.count, Array(text.utf16) == units, LineText.isReadable(text),
                  !text.unicodeScalars.contains(where: { $0.properties.generalCategory == .control || $0.value == 0x2028 || $0.value == 0x2029 }),
                  !text.allSatisfy(\.isWhitespace),
                  box.count == 4, box.allSatisfy({ $0 > -2 && $0 < 2 }), box[2] > 0, box[3] > 0, down > -2, down < 2, high > 0, high < 1000,
                  let ink = about["Color"]?.int, (0...0xFFFF_FFFF).contains(ink), look.count == 5, [0, 1, 2].contains(look[0]) else { return nil }
            self.text = text
            (left, width, baseline, size) = (box[0], box[2], down, high)
            color = [16, 8, 0].map { CGFloat(ink >> $0 & 0xFF) / 255 }
            (isSerif, isBold, isLeftwards) = (look[0] == 1, look[1] == 1, look[3] == 1)
        }
    }

    func moved(by shift: CGPoint) -> WrittenLine {
        WrittenLine(matrix: matrix.concatenating(CGAffineTransform(translationX: shift.x, y: shift.y)), facts: facts,
                    words: words.map { CGPoint(x: $0.x + shift.x, y: $0.y + shift.y) })
    }

    /// Whether this is the place of a picture, but for how numbers are rounded.
    func isIn(_ other: CGAffineTransform) -> Bool {
        [CGPoint.zero, CGPoint(x: 1, y: 0), CGPoint(x: 0, y: 1)].allSatisfy { corner in
            let one = corner.applying(matrix), two = corner.applying(other)
            return hypot(one.x - two.x, one.y - two.y) < 0.2
        }
    }
}
