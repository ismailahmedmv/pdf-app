import CoreText
import PDFKit
import UIKit

/// What a person can put on a page while filling in.
enum PlacedContent: Equatable {
    case text(String)
    case tick, cross, dot
    case signature(Signature)

    var isText: Bool { if case .text = self { return true } else { return false } }

    var spokenName: String {
        switch self {
        case .text(let text): return text
        case .tick: return String(localized: "Tick")
        case .cross: return String(localized: "Cross")
        case .dot: return String(localized: "Dot")
        case .signature: return String(localized: "Signature")
        }
    }
}

/// Text, a tick or a signature on the page. PDFKit saves whatever `draw` makes
/// as part of the PDF, so other apps show it in the same way. Core Text shapes
/// Dhivehi and Arabic correctly, which ordinary PDF text boxes often don't.
final class PlacedItem: PDFAnnotation {
    /// PDFKit draws pages on its own threads, so what it reads sits behind a lock.
    private struct Look {
        var content = PlacedContent.tick, ink = UIColor.black, fontSize: CGFloat = 14
        var turn: Int?
    }
    private let lock = NSLock()
    private var look = Look()

    var content: PlacedContent {
        get { lock.withLock { look.content } }
        set { lock.withLock { look.content = newValue } }
    }
    var ink: UIColor {
        get { lock.withLock { look.ink } }
        set { lock.withLock { look.ink = newValue } }
    }
    var fontSize: CGFloat {
        get { lock.withLock { look.fontSize } }
        set { lock.withLock { look.fontSize = newValue } }
    }

    /// How far the page was turned when the item was put there. The item turns along when the page is
    /// turned later. Without a value it stands upright, whichever way the page is turned.
    var turn: Int {
        get { lock.withLock { look.turn } ?? page?.rotation ?? 0 }
        set { lock.withLock { look.turn = newValue } }
    }

    /// The same item for a page in another copy of the file.
    func twin(movedBy shift: CGPoint) -> PlacedItem {
        let twin = PlacedItem(content, ink: ink, fontSize: fontSize, bounds: bounds.offsetBy(dx: shift.x, dy: shift.y))
        twin.turn = turn
        return twin
    }

    convenience init(_ content: PlacedContent, ink: UIColor, fontSize: CGFloat = 14, bounds: CGRect) {
        self.init(bounds: bounds, forType: .stamp, withProperties: nil)
        self.content = content
        self.ink = ink
        self.fontSize = fontSize
        shouldPrint = true
        if case .text(let text) = content { contents = text }
    }

    static func textAttributes(size: CGFloat, ink: UIColor) -> [NSAttributedString.Key: Any] {
        [.font: Fonts.body(size), .foregroundColor: ink]
    }

    /// Lines longer than `width` go on below.
    static func size(of text: String, fontSize: CGFloat, within width: CGFloat = 2000) -> CGSize {
        let box = NSAttributedString(string: text, attributes: textAttributes(size: fontSize, ink: .black))
            .boundingRect(with: CGSize(width: max(width - 4, fontSize), height: 20000), options: [.usesLineFragmentOrigin, .usesFontLeading], context: nil)
        return CGSize(width: ceil(box.width) + 4, height: ceil(box.height) + 2)
    }

    /// Files need another starting point than pictures and the screen. Only for this thread.
    static func saving<T>(_ work: () throws -> T) rethrows -> T {
        let marks = Thread.current.threadDictionary, before = marks["savingItems"]
        marks["savingItems"] = true
        defer { marks["savingItems"] = before }
        return try work()
    }

    override func draw(with box: PDFDisplayBox, in context: CGContext) {
        let turn = self.turn
        let sideways = turn % 180 != 0
        let size = sideways ? CGSize(width: bounds.height, height: bounds.width) : bounds.size
        context.saveGState()
        if Thread.current.threadDictionary["savingItems"] != nil {
            // PDFKit moves the corner of every saved page to zero.
            let corner = page?.bounds(for: .mediaBox).origin ?? .zero
            context.translateBy(x: -corner.x, y: -corner.y)
        } else {
            // PDFKit leaves the turn and the corner of the page to whoever draws.
            page?.transform(context, for: box)
        }
        context.translateBy(x: bounds.midX, y: bounds.midY)
        // Pages are shown turned clockwise. Turn the item back, so that it is upright.
        context.rotate(by: CGFloat(turn) * .pi / 180)
        context.scaleBy(x: 1, y: -1)
        context.translateBy(x: -size.width / 2, y: -size.height / 2)
        let look = lock.withLock { self.look }
        PlacedItem.paint(look.content, ink: look.ink, fontSize: look.fontSize, size: size, in: context)
        context.restoreGState()
    }

    /// Draws with the origin at the top left. The screen uses this too, while an item is moved.
    static func paint(_ content: PlacedContent, ink: UIColor, fontSize: CGFloat, size: CGSize, in context: CGContext) {
        UIGraphicsPushContext(context)
        defer { UIGraphicsPopContext() }
        let room = CGRect(origin: .zero, size: size)
        switch content {
        case .text(let text):
            NSAttributedString(string: text, attributes: textAttributes(size: fontSize, ink: ink))
                .draw(with: room.insetBy(dx: 2, dy: 1), options: [.usesLineFragmentOrigin, .usesFontLeading], context: nil)
        case .signature(let signature):
            signature.draw(in: room, of: context)
        case .dot:
            ink.setFill()
            UIBezierPath(ovalIn: room.insetBy(dx: size.width * 0.2, dy: size.height * 0.2)).fill()
        case .tick:
            stroke([(0.12, 0.55), (0.4, 0.82), (0.9, 0.16)], in: room, ink: ink)
        case .cross:
            stroke([(0.15, 0.15), (0.85, 0.85)], in: room, ink: ink)
            stroke([(0.85, 0.15), (0.15, 0.85)], in: room, ink: ink)
        }
    }

    private static func stroke(_ points: [(CGFloat, CGFloat)], in room: CGRect, ink: UIColor) {
        let path = UIBezierPath()
        for (index, point) in points.enumerated() {
            let spot = CGPoint(x: room.minX + point.0 * room.width, y: room.minY + point.1 * room.height)
            if index == 0 { path.move(to: spot) } else { path.addLine(to: spot) }
        }
        path.lineWidth = max(1, min(room.width, room.height) * 0.12)
        path.lineCapStyle = .round
        path.lineJoinStyle = .round
        ink.setStroke()
        path.stroke()
    }
}

extension String {
    /// Whether the first letter that has a direction runs from right to left, as in Dhivehi and Arabic.
    var isRightToLeft: Bool {
        for letter in unicodeScalars where letter.properties.isAlphabetic {
            return (0x0590...0x08FF).contains(letter.value) || (0xFB1D...0xFEFC).contains(letter.value)
        }
        return false
    }
}

enum Fonts {
    /// The system's font, with the bundled Thaana font behind it, so that
    /// Dhivehi looks the same on every device.
    static func body(_ size: CGFloat) -> UIFont { withThaana(UIFont(name: "Helvetica", size: size) ?? .systemFont(ofSize: size), size) }

    static func signature(_ size: CGFloat) -> UIFont { withThaana(UIFont(name: "DancingScript", size: size) ?? .italicSystemFont(ofSize: size), size) }

    /// For words that take the place of words in the PDF.
    static func edited(_ size: CGFloat, serif: Bool, bold: Bool) -> UIFont {
        let name = serif ? (bold ? "TimesNewRomanPS-BoldMT" : "TimesNewRomanPSMT") : (bold ? "Helvetica-Bold" : "Helvetica")
        return withThaana(UIFont(name: name, size: size) ?? .systemFont(ofSize: size, weight: bold ? .bold : .regular), size)
    }

    private static func withThaana(_ base: UIFont, _ size: CGFloat) -> UIFont {
        let thaana = UIFontDescriptor(fontAttributes: [.name: "NotoSansThaana-Regular"])
        return UIFont(descriptor: base.fontDescriptor.addingAttributes([.cascadeList: [thaana]]), size: size)
    }
}
