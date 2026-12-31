import CoreGraphics
import Foundation

/// The words on a page that people don't see, to find the copies of a line that goes. Without them, a search or copying
/// would still give its words.
///
/// Programs that recognise words put them there, unseen and near the words that people see: a text for each letter, word or
/// line, or for several lines that are side by side. The shared app does the same, in `unseen_texts.dart`.
struct UnseenCopies {
    typealias Words = PageInstructions.Words

    private let hidden: [Words]
    private let stay: [Spot]
    private let lines: [Text], all: Text
    /// How much may still be compared. Some pages are made to keep the app busy for hours.
    private final class Work { var left = 300_000_000 }
    private let work = Work()

    /// `stay` are the lines that people go on seeing. Nil when there is more than any page has.
    init?(_ hidden: [Words], stay: [[Words]]) {
        self.hidden = hidden
        self.stay = stay.compactMap(Spot.init)
        guard let joined = PageLines.join(hidden) else { return nil }
        // Recognised words are often a little slanted, and those aren't in lines.
        let slanted = hidden.filter { $0.turn == nil }.map { [$0] }
        guard joined.count + slanted.count <= PageLines.mostLines else { return nil }
        lines = (joined + slanted).map { Text([$0]) }
        all = Text(joined + slanted)
    }

    /// The words that are in the place of `line`, whatever they say, and those that say the same elsewhere. Nil when finding
    /// them takes too long.
    func copies(of line: [Words]) -> [Words]? {
        guard let spot = Spot(line) else { return [] }
        func holds(_ spot: Spot, _ piece: Words) -> Bool {
            guard work.left > 0 else { return false }
            work.left -= spot.isNear(piece) ? 10 + piece.shapes.count : 1
            return spot.holds(piece)
        }
        let here = hidden.filter { piece in holds(spot, piece) && !stay.contains { $0.away(piece) < spot.away(piece) && holds($0, piece) } }
        var found = Dictionary(here.map { ($0.place.lowerBound, $0) }) { first, _ in first }
        func says(_ line: Text, _ text: [Unicode.Scalar]) -> Bool {
            work.left -= line.letters.count + text.count
            return work.left > 0 && !line.places(of: text).isEmpty
        }
        func add(_ pieces: [Words], _ text: [Unicode.Scalar]) {
            // It can be the copy of another line with the same words, which people go on seeing.
            guard !stay.contains(where: { line in pieces.allSatisfy { holds(line, $0) } && says(line.text, text) }) else { return }
            for piece in pieces { found[piece.place.lowerBound] = piece }
        }
        for words in [spot.text, Text(PageLines.join(here) ?? [])] where !words.letters.isEmpty {
            for pieces in all.places(of: words.letters) { add(pieces, words.letters) }
            // A part of the line, such as one of two rows into which another program has broken it.
            for part in lines where part.letters.count * 2 >= words.letters.count && says(words, part.letters) { add(part.pieces, part.letters) }
        }
        return work.left > 0 ? Array(found.values) : nil
    }

    /// The place of a line on the page.
    private struct Spot {
        let main: Words, turn: CGFloat, start: CGFloat, end: CGFloat, base: CGFloat, count: Int, text: Text

        init?(_ line: [Words]) {
            guard let main = PageInstructions.main(of: line.filter { !$0.isBlank }), let turn = main.turn else { return nil }
            let ends = line.filter { !$0.isBlank }.flatMap { [$0.start, $0.end ?? $0.start] }.map { PageLines.along($0, turn) }
            (self.main, self.turn, start, end, base) = (main, turn, ends.min()!, ends.max()!, PageLines.across(main.start, turn))
            text = Text([line])
            count = line.reduce(0) { $0 + $1.shapes.filter { !$0.isSpace }.count }
        }

        func away(_ piece: Words) -> CGFloat { abs(PageLines.across(piece.start, turn) - base) }

        func isNear(_ piece: Words) -> Bool { away(piece) <= min(piece.size, main.size) * 0.5 }

        /// Whether `piece` is in this place, give or take a little, because recognised words are not quite where they are seen.
        func holds(_ piece: Words) -> Bool {
            let smaller = min(piece.size, main.size), last = piece.end ?? piece.start
            guard max(piece.size, main.size) <= smaller * 2.5, isNear(piece) else { return false }
            let one = PageLines.along(piece.start, turn), other = PageLines.along(last, turn), room = main.size * 0.3
            // It has to run the same way.
            guard other - one >= hypot(last.x - piece.start.x, last.y - piece.start.y) * 0.98 else { return false }
            let shared = min(other, end + room) - max(one, start - room)
            if shared >= (other - one) * 0.5 { return true }
            // A longer one, as for a row of a table. It can also have nothing to say here, but only beside this line.
            return shared >= (end - start) * 0.5
                && piece.shapes.filter { !$0.isSpace && one + $0.from > start - room && one + $0.from < end }.count * 2 >= count
        }
    }

    /// What some lines say, one after the other and without the room between words, which programs write in many ways.
    private struct Text {
        private(set) var letters: [Unicode.Scalar] = []
        /// Whether a word can start or end in front of each letter, and which piece draws it.
        private var isEdge: [Bool] = [], owners: [Int] = []
        private(set) var pieces: [Words] = []

        init(_ lines: [[Words]]) {
            var wasWord = false
            for line in lines {
                let isLeftwards = PageInstructions.text(of: line)?.isLeftwards ?? line.first.flatMap { LineText($0.shapes, size: $0.size)?.isLeftwards } ?? false
                var last: Words?, isAfterRoom = true
                for piece in isLeftwards ? line.reversed() : line {
                    if let last, let turn = piece.turn {
                        let (left, right) = isLeftwards ? (piece, last) : (last, piece)
                        isAfterRoom = isAfterRoom || PageLines.along(right.start, turn) - PageLines.along(left.end ?? left.start, turn) > piece.size * 0.18
                    }
                    last = piece
                    let text = LineText(piece.shapes, size: piece.size)?.text ?? piece.shapes.map { $0.text ?? "\u{FFFD}" }.joined()
                    if piece.shapes.first?.isSpace == true { isAfterRoom = true }
                    for letter in text.lowercased().unicodeScalars {
                        if letter.properties.isWhitespace { isAfterRoom = true; continue }
                        let isWord = letter.properties.isAlphabetic || letter.properties.numericType != nil || letter.properties.generalCategory == .nonspacingMark
                        isEdge.append(isAfterRoom || !isWord || !wasWord)
                        letters.append(letter)
                        owners.append(pieces.count)
                        (wasWord, isAfterRoom) = (isWord, false)
                    }
                    if piece.shapes.last?.isSpace == true { isAfterRoom = true }
                    pieces.append(piece)
                }
            }
            isEdge.append(true)
        }

        /// The pieces that say `words`, for each time that they do.
        func places(of words: [Unicode.Scalar]) -> [[Words]] {
            guard !words.isEmpty, words.count <= letters.count else { return [] }
            // How much of the start is there again at each letter, so that nothing is compared twice.
            var again = [0], same = 0, found: [[Words]] = []
            for letter in words.dropFirst() {
                while same > 0, words[same] != letter { same = again[same - 1] }
                if words[same] == letter { same += 1 }
                again.append(same)
            }
            same = 0
            for (index, letter) in letters.enumerated() {
                while same > 0, same == words.count || words[same] != letter { same = again[same - 1] }
                if same < words.count, words[same] == letter { same += 1 }
                guard same == words.count else { continue }
                let start = index + 1 - same, end = index + 1
                guard isEdge[start], isEdge[end] else { continue }
                // Something as short as a number can also be in lines about other things.
                if words.count < 4, !isApart(start) || !isApart(end) { continue }
                found.append((owners[start]...owners[index]).map { pieces[$0] })
                // Only a file that is made for it says the same so often.
                if found.count == 1000 { break }
            }
            return found
        }

        /// Whether another piece starts in front of the letter.
        private func isApart(_ at: Int) -> Bool { at == 0 || at == letters.count || owners[at] != owners[at - 1] }
    }
}

extension PageInstructions {
    /// The unseen words that repeat these lines. `room` is the part of the page that people see.
    func copies(of gone: [[Words]], in room: CGRect) throws -> [Words] {
        guard !gone.isEmpty else { return [] }
        // The words of a line that was changed in the shared app are for its own picture.
        let written = writtenWords
        func isUnseen(_ piece: Words) -> Bool {
            let end = piece.end ?? piece.start, reach = piece.size
            return piece.isHidden || piece.isSeen && (piece.size < 0.5
                || !room.intersects(CGRect(x: min(piece.start.x, end.x), y: min(piece.start.y, end.y), width: abs(end.x - piece.start.x), height: abs(end.y - piece.start.y)).insetBy(dx: -reach, dy: -reach)))
        }
        let taken = Set(gone.joined().map(\.place.lowerBound))
        let unseen = words.enumerated().filter { !written.contains($0.offset) && !$0.element.isBlank && !taken.contains($0.element.place.lowerBound) && isUnseen($0.element) }.map(\.element)
        // No text of a page is longer than its longest line.
        guard unseen.allSatisfy({ $0.shapes.count <= PageLines.mostInLine }) else { throw PDFReader.Damaged() }
        guard !unseen.isEmpty else { return [] }
        let places = Set(unseen.map(\.place.lowerBound))
        let stay = (lines() ?? []).filter { line in !line.contains { taken.contains($0.place.lowerBound) || places.contains($0.place.lowerBound) } }
        guard let copies = UnseenCopies(unseen, stay: stay) else { throw PDFReader.Damaged() }
        var found: [Int: Words] = [:]
        for line in gone {
            guard let same = copies.copies(of: line) else { throw PDFReader.Damaged() }
            for piece in same { found[piece.place.lowerBound] = piece }
        }
        return found.values.sorted { $0.place.lowerBound < $1.place.lowerBound }
    }
}
