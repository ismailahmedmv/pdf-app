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
        /// Whether it is a letter with its vowel sign.
        var isLetterWithMark: Bool {
            guard let text, text.unicodeScalars.count > 1 else { return false }
            let marks = text.unicodeScalars.filter { $0.properties.generalCategory == .nonspacingMark }.count
            return marks > 0 && marks < text.unicodeScalars.count
        }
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

    /// Words never have more room than this between them, in parts of the size of the letters.
    private static let mostRoom: CGFloat = 1.15

    /// A letter with its vowel signs, or a space.
    private struct Place {
        var text: String
        var from: CGFloat, to: CGFloat
        /// Whether it is read from right to left. Nil for signs that go either way.
        var isLeft: Bool?
        var middle: CGFloat { (from + to) / 2 }
        var isSpace: Bool { text == " " }
        var isBracket: Bool { LineText.brackets.contains(text) }
        var isOpening: Bool { LineText.brackets.firstIndex(of: text).map { $0 % 2 == 0 } ?? false }
    }

    /// `shapes` are in the order in which the page draws them. Nil when some letters aren't known.
    init?(_ shapes: [Shape], size: CGFloat, isFixed: Bool = false) {
        var places: [Place] = [], marks: [(text: String, at: CGFloat, owner: Int?)] = []
        /// The place of each shape among `places`.
        var known: [Int: Int] = [:]
        let owners = LineText.owners(shapes, size)
        for (number, shape) in shapes.enumerated().sorted(by: { ($0.element.from, $0.offset) < ($1.element.from, $1.offset) }) {
            guard let text = shape.text.map(LineText.plain) else { return nil }
            if LineText.isMark(text) {
                marks.append((text, (shape.from + shape.to) / 2, owners[number]))
                continue
            }
            // Some programs draw letters twice to make them thick.
            if let same = places.indices.suffix(8).first(where: { places[$0].text == text && abs(places[$0].from - shape.from) < size * 0.08 && shape.to > shape.from }) {
                known[number] = same
                continue
            }
            known[number] = places.count
            let isSpace = !text.isEmpty && text.allSatisfy(\.isWhitespace)
            places.append(Place(text: isSpace ? " " : text, from: shape.from, to: shape.to, isLeft: LineText.isLeft(text)))
        }
        // A sign above or below belongs to the letter that it stands at. It starts where that letter starts.
        let letters = places.indices.filter { places[$0].isLeft != nil && !LineText.isNumber(places[$0].text) }, starts = letters.map { places[$0].from }
        for mark in marks {
            if let owner = mark.owner.flatMap({ known[$0] }) {
                places[owner].text += mark.text
                continue
            }
            let at = mark.at + (mark.text.isRightToLeft || LineText.isThaana(mark.text) ? size : -size) * 0.03
            func distance(_ place: Place) -> CGFloat { max(place.from - at, 0, at - place.to) }
            // Only those beside it, or a long line would take minutes.
            let next = PageLines.countBefore(starts) { $0 <= at }
            guard let near = letters[max(0, next - 8)..<min(letters.count, next + 1)].min(by: { distance(places[$0]) < distance(places[$1]) }) else { return nil }
            places[near].text += mark.text
        }
        func count(_ isLeft: Bool) -> Int { places.reduce(0) { $0 + ($1.isLeft == isLeft && !LineText.isNumber($1.text) ? $1.text.unicodeScalars.count : 0) } }
        let left = count(true), right = count(false)
        isLeftwards = left > right
        // In a line of both kinds, the middles tell the order, because letters reach over each other.
        if left > 0 { places = places.enumerated().sorted { ($0.element.middle, $0.offset) < ($1.element.middle, $1.offset) }.map(\.element) }
        text = LineText.written(LineText.inOrder(LineText.spaced(places, size: size, isFixed: isFixed), isLeftwards: isLeftwards))
    }

    /// Which letter the vowel signs of Dhivehi belong to, for as far as the order in which they are drawn says so: a sign and
    /// its letter are drawn one after the other. Which comes first is the same in a whole word, and the first or the last
    /// one gives it away. Not every font has its signs where their letters are.
    private static func owners(_ shapes: [Shape], _ size: CGFloat) -> [Int: Int] {
        var found: [Int: Int] = [:], start = 0
        func isPart(_ shape: Shape) -> Bool { shape.text.map { isThaana($0) } ?? false }
        while start < shapes.count {
            guard isPart(shapes[start]) else { start += 1; continue }
            var end = start + 1
            while end < shapes.count, isPart(shapes[end]) { end += 1 }
            let isBefore = shapes[start].isMark, isAfter = shapes[end - 1].isMark
            if isBefore != isAfter {
                var letter: Int?
                for at in isBefore ? Array((start..<end).reversed()) : Array(start..<end) {
                    if !shapes[at].isMark { letter = at } else if let letter, max(shapes[letter].from - shapes[at].to, shapes[at].from - shapes[letter].to) < size * 0.5 { found[at] = letter }
                }
            }
            start = end
        }
        return found
    }

    /// With a space where there is room for one, and several where there is room for many: one text can hold a whole row of a
    /// table, and its cells would move together when it is typed in again.
    private static func spaced(_ places: [Place], size: CGFloat, isFixed: Bool) -> [Place] {
        var row: [Place] = [], end: CGFloat?, hasSpace = false, room = 0
        for place in places {
            if place.isSpace { hasSpace = true; continue }
            if let end {
                let gap = (place.from - end) / size
                // A file can put the next letter as far away as it likes.
                let count = gap > mostRoom && room < 10_000 ? min(1000, max(1, Int((min(gap, 1000) / (isFixed ? 0.6 : 0.25)).rounded()))) : hasSpace || gap > 0.18 ? 1 : 0
                if count > 1 { room += count }
                if count > 0 { row.append(Place(text: String(repeating: " ", count: count), from: end, to: place.from)) }
            }
            row.append(place)
            end = max(end ?? place.to, place.to)
            hasSpace = false
        }
        return row
    }

    private static func written(_ places: [Place]) -> String { places.map(\.text).joined().trimmingCharacters(in: .whitespaces) }

    /// The places in the order in which they are read. They come as they are seen, from left to right. The shared app does
    /// the same, in `page_lines.dart`.
    private static func inOrder(_ seen: [Place], isLeftwards: Bool) -> [Place] {
        guard seen.contains(where: { $0.isLeft == true }) else { return seen }
        var places = seen, ways = seen.map(\.isLeft)
        // 0 for room beside a place, 1 for a sign and 2 for a word.
        func beside(_ at: Int, _ step: Int) -> Int {
            let other = at + step
            guard places.indices.contains(other), !isRoom(places[other]) else { return 0 }
            return seen[other].isLeft == nil ? 1 : 2
        }
        let brackets = places.indices.filter { places[$0].isBracket }
        if isLeftwards {
            // Some files say which bracket it is, and others what it looks like, which is the other one. A pair tells.
            var open: [Int] = [], paired = Set<Int>(), isLook: Bool?
            for right in brackets {
                guard let left = open.last(where: { places[$0].text == turned(places[right].text) }) else { open.append(right); continue }
                open.removeAll { $0 >= left }
                paired.formUnion([left, right])
                func isWord(_ at: Int) -> Bool { seen[at].isLeft != nil && !isNumber(places[at].text) }
                let outside = [places[..<left].indices.last(where: isWord), places[(right + 1)...].indices.first(where: isWord)]
                // It goes with English words when there are some on one side and nothing else in it.
                let isEnglish = outside.contains { $0.map { seen[$0].isLeft == false } ?? false } && !(left...right).contains { seen[$0].isLeft == true }
                if !isEnglish { isLook = isLook ?? places[left].isOpening }
                (ways[left], ways[right]) = (!isEnglish, !isEnglish)
                if places[left].isOpening != isEnglish { (places[left].text, places[right].text) = (places[right].text, places[left].text) }
            }
            for at in brackets where !paired.contains(at) && isLook ?? true { places[at].text = turned(places[at].text) }
        } else {
            // A line from right to left can have more letters from left to right. One bracket alone says too little, and "<" is
            // more often "less than" than a bracket.
            func looksAway(_ at: Int) -> Bool {
                let inside = places[at].isOpening ? 1 : -1
                return beside(at, inside) < beside(at, -inside)
            }
            if brackets.allSatisfy(looksAway), brackets.contains(where: { places[$0].isOpening }), brackets.contains(where: { !places[$0].isOpening }) {
                for at in brackets where !["<", ">"].contains(places[at].text) { places[at].text = turned(places[at].text) }
            }
        }
        // Two numbers with room between them are read from right to left as well, unless they are in words from left to right.
        var areNumbers = Array(repeating: false, count: places.count), start = 0
        while isLeftwards, start < places.count {
            let end = ways[start...].firstIndex(of: true) ?? places.count
            if !places[start..<end].contains(where: { $0.isLeft == false && !isNumber($0.text) }) { for at in start..<end { areNumbers[at] = true } }
            start = end + 1
        }
        // Signs such as a full stop go with the letters around them, or else with the line.
        start = 0
        while start < places.count {
            guard ways[start] == nil else { start += 1; continue }
            var end = start
            while end < places.count, ways[end] == nil { end += 1 }
            let before = start > 0 ? ways[start - 1]! : isLeftwards, after = end < places.count ? ways[end]! : isLeftwards
            let isApart = areNumbers[start] && places[start..<end].contains(where: isRoom)
            for at in start..<end { ways[at] = before == after && !isApart ? before : isLeftwards }
            start = end
        }
        var runs: [ArraySlice<Place>] = []
        start = 0
        while start < places.count {
            let end = ways[start...].firstIndex { $0 != ways[start] } ?? places.count
            runs.append(ways[start]! ? ArraySlice(places[start..<end].reversed()) : places[start..<end])
            start = end
        }
        return (isLeftwards ? runs.reversed() : runs).flatMap { $0 }
    }

    private static func isRoom(_ place: Place) -> Bool { place.text.first == " " }

    /// Each beside the one that looks the other way.
    private static let brackets = ["(", ")", "[", "]", "{", "}", "<", ">", "«", "»", "‹", "›"]
    private static func turned(_ text: String) -> String { brackets.firstIndex(of: text).map { brackets[$0 ^ 1] } ?? text }

    private static func isThaana(_ text: String) -> Bool { text.unicodeScalars.contains { (0x0780...0x07BF).contains($0.value) } }

    /// Nil for signs, and for spaces.
    private static func isLeft(_ text: String) -> Bool? {
        if text.unicodeScalars.contains(where: { $0.properties.isAlphabetic }) { return text.isRightToLeft }
        return isNumber(text) ? false : nil
    }

    private static func isNumber(_ text: String) -> Bool {
        text.unicodeScalars.contains { $0.properties.numericType != nil } && !text.unicodeScalars.contains(where: \.properties.isAlphabetic)
    }

    /// Fonts have shapes for letters at the end of a word, or for two letters in one. People type the plain ones.
    private static func plain(_ text: String) -> String {
        // The dot in front of list items, in the font that office programs use for it.
        if text == "\u{F0B7}" { return "•" }
        guard text.unicodeScalars.contains(where: { (0xFB00...0xFDFF).contains($0.value) || (0xFE70...0xFEFC).contains($0.value) || $0.value == 0xA0 }) else { return text }
        return text.precomposedStringWithCompatibilityMapping
    }
}
