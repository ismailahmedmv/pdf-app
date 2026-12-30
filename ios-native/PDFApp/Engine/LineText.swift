import Foundation

/// The words of a line, put together from the places of its letters.
///
/// A PDF says which letters it draws and where, but not in which order they are read, and spaces are often missing.
/// Dhivehi and Arabic can stand in the file in either order.
struct LineText: Equatable {
    /// One or more letters that are drawn as one shape. The ends are counted along the line, from left to right.
    struct Shape: Equatable {
        /// Nil when the file doesn't say which letters these are.
        var text: String?
        var from: CGFloat
        var to: CGFloat

        var isSpace: Bool { text?.allSatisfy(\.isWhitespace) ?? false }
        /// A sign above or below another letter, such as the vowels of Dhivehi.
        var isMark: Bool { text.map { LineText.isMark($0) } ?? false }
        var isKnown: Bool { text.map { LineText.isReadable(LineText.plain($0)) } ?? false }
    }

    static func isMark(_ text: String) -> Bool { !text.isEmpty && text.unicodeScalars.allSatisfy { $0.properties.generalCategory == .nonspacingMark } }

    /// Some files give letters that mean nothing to anybody else.
    static func isReadable(_ text: String) -> Bool {
        !text.unicodeScalars.contains { $0.value == 0xFFFD || $0.value == 0xFFFF || $0.value < 0x20 || (0xE000...0xF8FF).contains($0.value) }
    }

    private(set) var text = ""
    /// Whether the line as a whole runs from right to left.
    private(set) var isLeftwards = false

    private enum Kind { case left, right, digit, other }

    private struct Piece {
        var text: String
        var from: CGFloat, to: CGFloat
        var kind: Kind
    }

    /// Nil when some letters aren't known.
    init?(_ shapes: [Shape], size: CGFloat) {
        var pieces: [Piece] = [], marks: [(text: String, at: CGFloat)] = []
        for shape in shapes.sorted(by: { $0.from < $1.from }) {
            guard let text = shape.text.map(LineText.plain) else { return nil }
            if LineText.isMark(text) {
                marks.append((text, (shape.from + shape.to) / 2))
                continue
            }
            // Some programs draw letters twice to make them thick.
            if pieces.suffix(8).contains(where: { $0.text == text && abs($0.from - shape.from) < size * 0.08 && shape.to > shape.from }) { continue }
            pieces.append(Piece(text: text, from: shape.from, to: shape.to, kind: LineText.kind(text)))
        }
        // A sign above or below belongs to the letter that it stands at. It starts where that letter starts.
        let letters = pieces.indices.filter { pieces[$0].kind == .left || pieces[$0].kind == .right }, starts = letters.map { pieces[$0].from }
        for mark in marks {
            let at = mark.at + (mark.text.isRightToLeft || LineText.isThaana(mark.text) ? size : -size) * 0.03
            func distance(_ piece: Piece) -> CGFloat { max(piece.from - at, 0, at - piece.to) }
            // Only those beside it, or a long line would take minutes.
            let next = PageLines.countBefore(starts) { $0 <= at }
            guard let near = letters[max(0, next - 8)..<min(letters.count, next + 1)].min(by: { distance(pieces[$0]) < distance(pieces[$1]) }) else { return nil }
            pieces[near].text += mark.text
        }
        // Where there is room for a space, there is one.
        var row: [Piece] = []
        for piece in pieces {
            if let last = row.last, piece.from - last.to > size * 0.18, last.text != " ", piece.text != " " {
                row.append(Piece(text: " ", from: last.to, to: piece.from, kind: .other))
            }
            row.append(piece)
        }
        func count(_ kind: Kind) -> Int { row.filter { $0.kind == kind }.count }
        isLeftwards = count(.right) > count(.left)
        text = (isLeftwards ? LineText.leftwards(row) : LineText.rightwards(row)).split(whereSeparator: \.isWhitespace).joined(separator: " ")
    }

    /// The letters of a line that runs from right to left. Numbers and words of other languages in it run the other way.
    private static func leftwards(_ row: [Piece]) -> String {
        var parts: [String] = [], at = 0
        while at < row.count {
            guard row[at].kind == .left || row[at].kind == .digit else {
                parts.append(mirrored(row[at].text))
                at += 1
                continue
            }
            var end = at, hasLetters = row[at].kind == .left
            while let next = row.indices.dropFirst(end + 1).first(where: { row[$0].kind != .other }), row[next].kind != .right {
                let between = row[(end + 1)..<next].map(\.text).joined()
                // Numbers with a space between them stand in the order of the line.
                guard hasLetters || between.isEmpty || row[next].kind == .digit && between.count == 1 && ".,:/-".contains(between) else { break }
                hasLetters = hasLetters || row[next].kind == .left
                end = next
            }
            parts.append(row[at...end].map(\.text).joined())
            at = end + 1
        }
        return parts.reversed().joined()
    }

    /// The letters of a line that runs from left to right, in which words can run the other way.
    private static func rightwards(_ row: [Piece]) -> String {
        var result = "", at = 0
        while at < row.count {
            guard row[at].kind == .right else {
                result += row[at].text
                at += 1
                continue
            }
            var end = at
            while let next = row.indices.dropFirst(end + 1).first(where: { row[$0].kind == .left || row[$0].kind == .right }), row[next].kind == .right { end = next }
            result += leftwards(Array(row[at...end]))
            at = end + 1
        }
        return result
    }

    private static func isThaana(_ text: String) -> Bool { text.unicodeScalars.contains { (0x0780...0x07BF).contains($0.value) } }

    private static func kind(_ text: String) -> Kind {
        if text.unicodeScalars.contains(where: { $0.properties.isAlphabetic }) { return text.isRightToLeft ? .right : .left }
        return text.unicodeScalars.contains { $0.properties.numericType != nil } ? .digit : .other
    }

    /// Fonts have shapes for letters at the end of a word, or for two letters in one. People type the plain ones.
    private static func plain(_ text: String) -> String {
        // The dot in front of list items, in the font that office programs use for it.
        if text == "\u{F0B7}" { return "•" }
        guard text.unicodeScalars.contains(where: { (0xFB00...0xFDFF).contains($0.value) || (0xFE70...0xFEFC).contains($0.value) || $0.value == 0xA0 }) else { return text }
        return text.precomposedStringWithCompatibilityMapping
    }

    /// Brackets are drawn turned round in such a line.
    private static func mirrored(_ text: String) -> String {
        let pairs: [Character: Character] = ["(": ")", ")": "(", "[": "]", "]": "[", "{": "}", "}": "{", "<": ">", ">": "<", "«": "»", "»": "«"]
        return String(text.map { pairs[$0] ?? $0 })
    }
}
