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
        /// Whether the file says at this very place what it is. Such a bracket is never turned.
        var isSure = false

        var isSpace: Bool { text?.allSatisfy(\.isWhitespace) ?? false }
        /// A sign above or below another letter, such as the vowels of Dhivehi.
        var isMark: Bool { text.map { LineText.isMark($0) } ?? false }
        /// Whether it is a letter with its vowel sign.
        var isLetterWithMark: Bool {
            guard let text = text?.decomposedStringWithCanonicalMapping, text.unicodeScalars.count > 1 else { return false }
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

    /// Whether one shape can stand for both texts: `own` is what the font says, and `text` what the page says. People see the
    /// shape, so a text with other letters is wrong or for something else.
    static func isSameShape(_ own: String?, _ text: String) -> Bool {
        func letters(_ text: String) -> String.UnicodeScalarView {
            String.UnicodeScalarView(plain(text).decomposedStringWithCanonicalMapping.unicodeScalars.filter { $0.properties.generalCategory != .nonspacingMark })
        }
        let new = letters(text)
        guard !new.isEmpty, !new.contains(where: { $0.properties.isDefaultIgnorableCodePoint || $0.properties.generalCategory == .control }) else { return false }
        guard let own, isReadable(plain(own)) else { return new.count <= 3 && !new.contains(where: \.properties.isWhitespace) }
        return String(letters(own)) == String(new) || turned(own) == text && own != text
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
        var isSure = false
        var middle: CGFloat { (from + to) / 2 }
        var isSpace: Bool { text == " " }
        var isBracket: Bool { LineText.brackets.contains(text) }
        var isOpening: Bool { LineText.brackets.firstIndex(of: text).map { $0 % 2 == 0 } ?? false }
    }

    /// `shapes` are in the order in which the page draws them. Nil when some letters aren't known.
    /// `isAmongLeftwards` is for a line that the lines around it show to run from right to left, when its own words don't.
    init?(_ shapes: [Shape], size: CGFloat, isFixed: Bool = false, isAmongLeftwards: Bool = false) {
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
                if shape.isSure { places[same].isSure = true }
                continue
            }
            known[number] = places.count
            let isSpace = !text.isEmpty && text.allSatisfy(\.isWhitespace)
            places.append(Place(text: isSpace ? " " : text, from: shape.from, to: shape.to, isLeft: LineText.isLeft(text), isSure: shape.isSure))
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
        // In a line of both kinds, the middles tell the order, because letters reach over each other.
        if left > 0 { places = places.enumerated().sorted { ($0.element.middle, $0.offset) < ($1.element.middle, $1.offset) }.map(\.element) }
        var seen = LineText.spaced(places, size: size, isFixed: isFixed)
        let turned = LineText.turnedPair(seen)
        isLeftwards = LineText.wayOfBrackets(seen) ?? (left > right || left > 0 && (isAmongLeftwards || LineText.startsWithNumber(seen) || !turned.isEmpty))
        if left == 0 { for at in turned { seen[at].text = LineText.turned(seen[at].text) } }
        text = LineText.written(LineText.inOrder(seen, isLeftwards: isLeftwards))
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
                let count = gap > mostRoom && room < 1000 ? min(1000, max(1, Int((min(gap, 1000) / (isFixed ? 0.6 : 0.25)).rounded()))) : hasSpace || gap > 0.18 ? 1 : 0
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

    /// The brackets of a line such as "257-HR/2026)IUL(", or none. A file can have that for "(IUL)257-HR/2026" when the
    /// paragraph goes from right to left. Letters touch both on the inside, and nothing one of them outside.
    private static func turnedPair(_ seen: [Place]) -> [Int] {
        let brackets = seen.indices.filter { seen[$0].isBracket }
        guard brackets.count == 2, let first = brackets.first, let second = brackets.last, !seen[first].isSure, !seen[second].isSure,
              kind(seen[first].text) < 3, !seen[first].isOpening, seen[second].text == turned(seen[first].text) else { return [] }
        func isEnglish(_ at: Int) -> Bool { seen[at].isLeft == false && !isNumber(seen[at].text) }
        func isRoomAt(_ at: Int) -> Bool { !seen.indices.contains(at) || isRoom(seen[at]) }
        return isEnglish(first + 1) && isEnglish(second - 1) && (isRoomAt(first - 1) || isRoomAt(second + 1)) ? brackets : []
    }

    /// Whether the line runs from right to left, for as far as its brackets prove it (UAX #9, N0). Nil when they don't, or when
    /// the file doesn't say which bracket is which.
    private static func wayOfBrackets(_ seen: [Place]) -> Bool? {
        guard seen.contains(where: \.isSure) else { return nil }
        // How many of each come before a place, and the way of the nearest words beside it.
        var english = [0], leftwards = [0], numbers = [0], before: [Bool?] = [], after: [Bool?] = Array(repeating: nil, count: seen.count), last: Bool?
        for place in seen {
            let isDigit = isNumber(place.text)
            english.append(english.last! + (place.isLeft == false && !isDigit ? 1 : 0))
            leftwards.append(leftwards.last! + (place.isLeft == true ? 1 : 0))
            numbers.append(numbers.last! + (isDigit ? 1 : 0))
            before.append(last)
            if place.isLeft != nil, !isDigit { last = place.isLeft }
        }
        last = nil
        for at in seen.indices.reversed() {
            after[at] = last
            if seen[at].isLeft != nil, !isNumber(seen[at].text) { last = seen[at].isLeft }
        }
        var open: [Int] = [], sure = Set<Bool>(), likely = Set<Bool>()
        for right in seen.indices where seen[right].isBracket && kind(seen[right].text) < 3 {
            guard let index = open.lastIndex(where: { seen[$0].text == turned(seen[right].text) }) else {
                // Unicode gives up at the same number.
                if open.count == 63 { break }
                open.append(right)
                continue
            }
            let left = open[index], isTurned = !seen[left].isOpening
            open.removeSubrange(index...)
            let hasEnglish = english[left] < english[right], hasLeft = leftwards[left] < leftwards[right], hasNumber = numbers[left] < numbers[right]
            if isTurned ? hasEnglish : hasLeft { sure.insert(isTurned) }
            // Turned ones in an English line come after a Dhivehi word, which is at their right, or after a number that does.
            // Others in a Dhivehi line are among English words.
            if isTurned ? (hasLeft || hasNumber) && after[right] != true : hasNumber && !hasEnglish && before[left] != false && after[right] != false { likely.insert(isTurned) }
        }
        let found = sure.isEmpty ? likely : sure
        return found.count == 1 ? found.first : nil
    }

    /// Whether a number is at the right end, beside a word from right to left. In a line from left to right it would be seen
    /// on the other side of that word, so such a line starts with it. A word in brackets says nothing, because both kinds of
    /// line look the same then: "Island (މާލެ) 2026".
    private static func startsWithNumber(_ seen: [Place]) -> Bool {
        guard let last = seen.lastIndex(where: { $0.isLeft != nil && !isNumber($0.text) }), seen[last].isLeft == true else { return false }
        let after = seen[(last + 1)...]
        let isInBrackets = after.filter(\.isBracket).count % 2 == 1 && seen[..<last].contains(where: \.isBracket)
        return after.contains { isNumber($0.text) } && !isInBrackets
    }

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
        // The nearest words before and after each place, without numbers, and how many letters from right to left come before it.
        var before: [Bool?] = [], after: [Bool?] = Array(repeating: nil, count: seen.count), arabicBefore: [Bool] = [], leftwards = [0]
        var last: Bool?, isLastArabic = false, pairs: [(Int, Int)] = []
        for place in seen {
            before.append(last)
            arabicBefore.append(isLastArabic)
            if place.isLeft != nil, !isNumber(place.text) { (last, isLastArabic) = (place.isLeft, isArabic(place.text)) }
            leftwards.append(leftwards.last! + (place.isLeft == true ? 1 : 0))
        }
        last = nil
        for at in seen.indices.reversed() {
            after[at] = last
            if seen[at].isLeft != nil, !isNumber(seen[at].text) { last = seen[at].isLeft }
        }
        let brackets = places.indices.filter { places[$0].isBracket }
        if isLeftwards {
            // Some files say which bracket it is, and others what it looks like, which is the other one. A pair tells, and so
            // does a file that says what it is where the font doesn't.
            var open: [[Int]] = Array(repeating: [], count: LineText.brackets.count / 2), looks: [Int: Bool] = [:], paired = Set<Int>()
            let isSure = places.contains(where: \.isSure)
            // "<" and ">" beside a number are "less than" and "more than". They are no pair, prove nothing and go with the line.
            func isCompared(_ at: Int) -> Bool { ["<", ">"].contains(places[at].text) && [at - 1, at + 1].contains { seen.indices.contains($0) && isNumber(seen[$0].text) } }
            for right in brackets where !isCompared(right) {
                let kind = kind(places[right].text)
                guard let left = open[kind].last, places[left].text == turned(places[right].text) else { open[kind].append(right); continue }
                for kind in open.indices { while let one = open[kind].last, one >= left { open[kind].removeLast() } }
                paired.formUnion([left, right])
                // It goes with English words when nothing else is in it, and one comes before it, which is at the right here.
                let isEnglish = isSure ? places[left].isOpening : after[right] == false && leftwards[left] == leftwards[right]
                if !isEnglish { looks[kind] = looks[kind] ?? places[left].isOpening }
                (ways[left], ways[right]) = (!isEnglish, !isEnglish)
                if places[left].isOpening != isEnglish { (places[left].text, places[right].text) = (places[right].text, places[left].text) }
            }
            if !isSure { for at in brackets where !paired.contains(at) && looks[kind(places[at].text)] ?? !looks.values.contains(false) { places[at].text = turned(places[at].text) } }
        } else {
            // A line from right to left can have more letters from left to right. One bracket alone says too little, and "<" is
            // more often "less than" than a bracket.
            func isOther(_ at: Int) -> Bool {
                let inside = places[at].isOpening ? 1 : -1
                return !["<", ">"].contains(places[at].text) && beside(at, inside) < beside(at, -inside)
            }
            func isNearWord(_ at: Int) -> Bool { before[at] == true || after[at] == true }
            // Quotation marks are no pairs to Unicode, and neither are "<" and ">". They go with the letters around them.
            func canPair(_ at: Int) -> Bool { kind(places[at].text) < 3 }
            let areOther = brackets.allSatisfy(isOther)
            // In English words only those that all look away can be the other ones.
            pairs = pairsOf(brackets.filter(canPair), places) { places[$0].isOpening != isOther($0) }
                .filter { areOther || !isOther($0.0) && !isOther($0.1) || isNearWord($0.0) || isNearWord($0.1) }
            let paired = Set(pairs.flatMap { [$0.0, $0.1] })
            pairs += pairsOf(brackets.filter { canPair($0) && !paired.contains($0) }, places) { places[$0].isOpening }
            let toTurn = pairs.flatMap { [places[$0.0].isOpening ? nil : $0.0, places[$0.1].isOpening ? $0.1 : nil].compactMap { $0 } }
                + brackets.filter { !canPair($0) && isOther($0) && (areOther || isNearWord($0)) }
            for at in toTurn { places[at].text = turned(places[at].text) }
        }
        // The whole line, or in an English one each stretch from a Dhivehi word to the last one before the next English word.
        var isLeftward = Array(repeating: isLeftwards, count: places.count)
        if !isLeftwards {
            var ofPairs = waysOfPairs(pairs, seen, before)
            if seen.contains(where: \.isSure) {
                for (left, right) in pairs where ofPairs[left] != nil && seen[left].isOpening != seen[right].isOpening {
                    (ofPairs[left], ofPairs[right]) = (!seen[left].isOpening, !seen[left].isOpening)
                }
            }
            // With the signs that touch a number, such as "$".
            var isOfNumber = seen.map { isNumber($0.text) }
            for order in [Array(seen.indices), seen.indices.reversed()] {
                var isJoined = false
                for at in order {
                    if isNumber(seen[at].text) { isJoined = true; continue }
                    isJoined = isJoined && !arabicBefore[at] && isSignOfNumber(seen[at].text)
                    if isJoined { isOfNumber[at] = true }
                }
            }
            for (at, way) in ofPairs { ways[at] = way }
            var last: Int?, isAfterPair = false
            for at in seen.indices {
                let isEnglish = seen[at].isLeft == false && !isNumber(seen[at].text)
                if isEnglish || ofPairs[at] == false {
                    last = nil
                    // Numbers in or after such brackets still go with the Dhivehi word before them.
                    isAfterPair = !isEnglish && before[at] == true
                }
                guard ways[at] == true || isAfterPair && isOfNumber[at] else { continue }
                for between in (last ?? at)...at { isLeftward[between] = true }
                last = at
            }
            for at in brackets where isLeftward[at] { places[at].text = turned(places[at].text) }
            // A file that says what they are has them right already.
            if seen.contains(where: \.isSure) { for at in brackets { places[at].text = seen[at].text } }
        }
        // Two numbers with room between them are read from right to left there as well, unless they are in English words.
        var areNumbers = Array(repeating: false, count: places.count), start = 0
        while start < places.count {
            var end = start
            while end < places.count, isLeftward[end], ways[end] != true { end += 1 }
            if !seen[start..<end].contains(where: { $0.isLeft == false && !isNumber($0.text) }) { for at in start..<end { areNumbers[at] = true } }
            start = end + 1
        }
        // Numbers after Arabic or Dhivehi words keep fewer signs than others. What comes before is at the right here.
        var isPlain = Array(repeating: true, count: places.count), isAfterArabic: Bool?
        for at in seen.indices.reversed() {
            if seen[at].isLeft != nil, !isNumber(seen[at].text) { isAfterArabic = isArabic(seen[at].text) }
            if !isLeftward[at] { isAfterArabic = nil }
            let isAfter = isAfterArabic ?? (!isLeftwards && arabicBefore[at])
            isPlain[at] = !(isAfter && areNumbers[at]) && !isArabicNumber(seen[at].text)
        }
        // Signs such as "$", "%" and "°" go with the number that they touch (UAX #9, W5).
        for order in [Array(seen.indices), seen.indices.reversed()] {
            var isJoined = false
            for at in order {
                if isNumber(seen[at].text) { isJoined = isPlain[at]; continue }
                isJoined = isJoined && isSignOfNumber(seen[at].text)
                if isJoined { ways[at] = false }
            }
        }
        // Signs such as a full stop go with the letters around them, or else with the line.
        start = 0
        while start < places.count {
            guard ways[start] == nil else { start += 1; continue }
            var end = start
            while end < places.count, ways[end] == nil { end += 1 }
            let before = start > 0 ? ways[start - 1]! : isLeftwards, after = end < places.count ? ways[end]! : isLeftwards
            let isApart = areNumbers[start] && !(end == start + 1 && isInNumber(start, seen, isPlain))
            for at in start..<end { ways[at] = before == after && !isApart ? before : isLeftward[at] }
            start = end
        }
        var ordered: [Place] = []
        start = 0
        while start < places.count {
            let stretch = isLeftward[start...].firstIndex { $0 != isLeftward[start] } ?? places.count
            var runs: [[Place]] = [], first = start
            while first < stretch {
                let end = ways[first..<stretch].firstIndex { $0 != ways[first] } ?? stretch
                runs.append(ways[first]! ? places[first..<end].reversed() : Array(places[first..<end]))
                first = end
            }
            ordered += (isLeftward[start] ? runs.reversed() : runs).flatMap { $0 }
            start = stretch
        }
        return ordered
    }

    /// The brackets that belong to each other, from left to right as they are seen. `opens` says which way one looks.
    private static func pairsOf(_ brackets: [Int], _ places: [Place], opens: (Int) -> Bool) -> [(Int, Int)] {
        var open: [Int] = [], found: [(Int, Int)] = []
        for at in brackets {
            if opens(at) {
                // Unicode gives up at the same number.
                if open.count == 63 { break }
                open.append(at)
            } else if let index = open.lastIndex(where: { kind(places[$0].text) == kind(places[at].text) }) {
                found.append((open[index], at))
                open.removeSubrange(index...)
            }
        }
        return found
    }

    /// Whether each of the pairs of brackets in an English line goes with the Dhivehi words beside it (true) or with the line
    /// (false), as Unicode does it (UAX #9, N0). One with an English word in it goes with the line, and so does one that has
    /// nothing from right to left in front of it, which would be at its right. `before` has the way of the word to the left.
    private static func waysOfPairs(_ pairs: [(Int, Int)], _ seen: [Place], _ before: [Bool?]) -> [Int: Bool] {
        func isEnglish(_ at: Int) -> Bool { seen[at].isLeft == false && !isNumber(seen[at].text) }
        var nextEnglish = Array(repeating: seen.count, count: seen.count), nextWord = nextEnglish, english = seen.count, word = seen.count
        for at in seen.indices.reversed() {
            (nextEnglish[at], nextWord[at]) = (english, word)
            if isEnglish(at) { english = at }
            if seen[at].isLeft != nil { word = at }
        }
        // Those with nothing in them say nothing.
        let starts = Dictionary(pairs.filter { nextWord[$0.0] < $0.1 }.map { ($0.1, $0.0) }) { first, _ in first }
        var ways: [Int: Bool] = [:]
        // The last thing before the next English word at the right: true for a Dhivehi letter and false for a number.
        var isWord: Bool?
        for at in seen.indices.reversed() {
            if let start = starts[at] {
                let way = nextEnglish[start] > at && isWord != nil && (isWord == true || before[start] == true)
                (ways[at], ways[start]) = (way, way)
            }
            if isEnglish(at) || ways[at] == false { isWord = nil } else if seen[at].isLeft != nil { isWord = isWord ?? (seen[at].isLeft == true) }
        }
        return ways
    }

    /// Whether the sign between two numbers keeps them in the order from left to right. "/" does, and "-" only where `isPlain`
    /// says so: a date such as 2026-03-12 is seen as 12-03-2026 after a Dhivehi word, but not after a Hebrew one (UAX #9, W4).
    private static func isInNumber(_ at: Int, _ seen: [Place], _ isPlain: [Bool]) -> Bool {
        guard at > 0, at < seen.count - 1, isNumber(seen[at - 1].text), isNumber(seen[at + 1].text) else { return false }
        return [",", ".", ":", "/", "\u{60C}", "\u{2044}"].contains(seen[at].text) || ["+", "-", "\u{2212}"].contains(seen[at].text) && isPlain[at - 1] && isPlain[at + 1]
    }

    /// Signs that belong to the number beside them, such as those of currencies.
    private static func isSignOfNumber(_ text: String) -> Bool {
        guard let sign = text.unicodeScalars.first?.value else { return false }
        return [0x23...0x25, 0xA2...0xA5, 0xB0...0xB1, 0x66A...0x66A, 0x2030...0x2034, 0x20A0...0x20CF].contains { $0.contains(sign) }
    }

    private static func isArabicNumber(_ text: String) -> Bool { text.unicodeScalars.contains { (0x0660...0x066C).contains($0.value) } }

    private static func isArabic(_ text: String) -> Bool { text.unicodeScalars.contains { (0x0600...0x08FF).contains($0.value) || (0xFB50...0xFEFC).contains($0.value) } }

    private static func isRoom(_ place: Place) -> Bool { place.text.first == " " }

    /// Each beside the one that looks the other way.
    private static let brackets = ["(", ")", "[", "]", "{", "}", "<", ">", "«", "»", "‹", "›"]
    private static func kind(_ text: String) -> Int { (brackets.firstIndex(of: text) ?? 0) / 2 }
    private static func turned(_ text: String) -> String { brackets.firstIndex(of: text).map { brackets[$0 ^ 1] } ?? text }

    private static func isThaana(_ text: String) -> Bool { text.unicodeScalars.contains { (0x0780...0x07BF).contains($0.value) } }

    /// Nil for signs, and for spaces.
    private static func isLeft(_ text: String) -> Bool? {
        if text.unicodeScalars.contains(where: { $0.properties.isAlphabetic }) { return text.isRightToLeft }
        return isNumber(text) ? false : nil
    }

    private static func isNumber(_ text: String) -> Bool {
        // The signs in Arabic numbers count as digits.
        text.unicodeScalars.contains { $0.properties.numericType != nil || $0.value == 0x66B || $0.value == 0x66C } && !text.unicodeScalars.contains(where: \.properties.isAlphabetic)
    }

    /// Fonts have shapes for letters at the end of a word, or for two letters in one. People type the plain ones.
    static func plain(_ text: String) -> String {
        // The dot in front of list items, in the font that office programs use for it.
        if text == "\u{F0B7}" { return "•" }
        // For a word that goes on in the next line.
        if text == "\u{AD}" { return "-" }
        guard text.unicodeScalars.contains(where: { (0xFB00...0xFDFF).contains($0.value) || (0xFE70...0xFEFC).contains($0.value) || $0.value == 0xA0 }) else { return text }
        return text.precomposedStringWithCompatibilityMapping
    }
}
