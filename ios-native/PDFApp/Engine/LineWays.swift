import CoreGraphics
import Foundation

/// What the lines around a line tell about it. The shared app has the same rules, in `waysOf` in `page_lines.dart`.
enum LineWay {
    /// It goes from right to left, although most of its letters don't.
    case leftwards
    /// It is a number in a column in which all end at the same place.
    case endsInColumn

    private struct Line {
        var index: Int
        var base: CGFloat, size: CGFloat, left: CGFloat, right: CGFloat
        /// How much of it goes from right to left: nothing (nil), less than the other way (false), or more (true).
        var isMostlyLeftwards: Bool?
        var hasWords: Bool, isNumber: Bool, isAmount: Bool

        init(_ index: Int, _ line: EditLine) {
            let way = CGFloat(line.turn), ends = [PageLines.along(line.start, way), PageLines.along(line.end, way)]
            (self.index, size, left, right) = (index, line.wanted, min(ends[0], ends[1]), max(ends[0], ends[1]))
            base = PageLines.across(line.start, way)
            var leftwards = 0, others = 0, digits = 0
            for letter in line.text.unicodeScalars {
                if letter.properties.numericType != nil { digits += 1 } else if (0x0590...0x08FF).contains(letter.value) || (0xFB1D...0xFDFF).contains(letter.value) || (0xFE70...0xFEFF).contains(letter.value) {
                    // With the vowel signs, but without the comma and the percent sign of Arabic.
                    if letter.properties.isAlphabetic || letter.properties.generalCategory == .nonspacingMark { leftwards += 1 }
                } else if letter.properties.isAlphabetic { others += 1 }
            }
            isMostlyLeftwards = leftwards == 0 ? nil : leftwards > others
            hasWords = leftwards + others > 0
            isNumber = !hasWords && digits > 0
            // Such as 1,250.00 or 12,50, and no date.
            isAmount = isNumber && line.text.range(of: #"^\D*(\d{1,3}([, ]?\d{3})*\.\d\d|\d{1,3}([. ]?\d{3})*,\d\d)\D*$"#, options: .regularExpression) != nil
        }
    }

    /// For those of `lines` about which the others tell something, by their places.
    static func ways(of lines: [EditLine]) -> [Int: LineWay] {
        var found: [Int: LineWay] = [:]
        for (_, all) in Dictionary(grouping: lines.indices, by: { lines[$0].turn }) {
            let level = all.map { Line($0, lines[$0]) }.sorted { ($0.base, $0.index) < ($1.base, $1.index) }
            let numbers = level.filter(\.isNumber), words = level.filter(\.hasWords)
            for (at, line) in numbers.enumerated() where endsInColumn(numbers, at) { found[line.index] = .endsInColumn }
            for (at, line) in words.enumerated() where line.isMostlyLeftwards == false && isAmongLeftwards(words, at) { found[line.index] = .leftwards }
        }
        return found
    }

    /// The lines near one, in the order of their heights, but not those at its own height.
    private static func near(_ lines: [Line], _ index: Int) -> [Line] {
        var found: [Line] = []
        for step in [-1, 1] {
            // A small file could put thousands in one place.
            for away in 1...100 {
                let at = index + step * away
                guard lines.indices.contains(at) else { break }
                let distance = abs(lines[at].base - lines[index].base)
                if distance > lines[index].size * 12 { break }
                if distance > lines[index].size * 0.5 { found.append(lines[at]) }
            }
        }
        return found
    }

    /// Whether a number ends where others do that start elsewhere. Where more of them only start in the same place, they are in a
    /// column from the left. When all are as wide as each other, only amounts of money are taken to end there.
    private static func endsInColumn(_ numbers: [Line], _ index: Int) -> Bool {
        let line = numbers[index], size = line.size
        var ends = 0, starts = 0, both = 0
        for other in near(numbers, index) where abs(other.size - size) <= size * 0.2 {
            let hasStart = abs(other.left - line.left) < size * 0.12, hasEnd = abs(other.right - line.right) < size * 0.12
            if hasEnd, !hasStart { ends += 1 }
            if hasStart, !hasEnd { starts += 1 }
            if hasStart, hasEnd, other.isAmount { both += 1 }
        }
        return ends > starts || ends == starts && both > 0 && line.isAmount
    }

    /// Whether a line with words of both kinds begins at the right as the lines near it do. One of those must have mostly words
    /// from right to left. Where as many begin at the left, no English line may be among them.
    private static func isAmongLeftwards(_ words: [Line], _ index: Int) -> Bool {
        let line = words[index], size = line.size
        var atRight = 0, atLeft = 0, hasLeftwards = false, hasEnglish = false
        for other in near(words, index) {
            if abs(other.right - line.right) < size * 0.2 {
                atRight += 1
                hasLeftwards = hasLeftwards || other.isMostlyLeftwards == true
            }
            if abs(other.left - line.left) < size * 0.2 {
                atLeft += 1
                hasEnglish = hasEnglish || other.isMostlyLeftwards == nil
            }
        }
        return hasLeftwards && (atRight > atLeft || atRight == atLeft && !hasEnglish)
    }
}
