import CoreGraphics
import Foundation

/// Something drawn at a right angle to the text beside it, such as the line between two cells of a table. An edge of a
/// coloured area is no `isLine`.
struct PageRule: Equatable {
    var from: CGPoint, to: CGPoint
    var isLine: Bool
}

/// Puts together what a person sees as one line.
///
/// Columns and the cells of a table stay apart, and so do signs that the file doesn't explain, because a line that is
/// typed in again would lose them. When it isn't clear, the texts stay apart: that is a small nuisance, but words lost in
/// the next column are not. The shared app has the same rules, in `lib/engine/pdfium/page_lines.dart`.
struct PageLines {
    typealias Words = PageInstructions.Words

    /// More than any page has. A small file could otherwise keep the app busy for hours.
    static let mostLines = 10_000, mostInLine = 5000

    /// How far a point is along text with this turn, and how far above its line.
    static func along(_ point: CGPoint, _ turn: CGFloat) -> CGFloat { [point.x, point.y, -point.x, -point.y][Int(turn) / 90] }
    static func across(_ point: CGPoint, _ turn: CGFloat) -> CGFloat { [point.y, -point.x, -point.y, point.x][Int(turn) / 90] }

    /// One instruction. Room between letters is in parts of their size.
    private struct Piece {
        var words: Words
        /// Its place among all that are drawn.
        var order: Int
        /// The same, but without spaces and signs that are drawn on their own, as browsers do in justified lines.
        var rank = 0
        var start: CGFloat, end: CGFloat, base: CGFloat, size: CGFloat
        var gaps: [CGFloat] = []
        var letters = 0
        /// Whether nobody knows what some of its signs are, such as the boxes to tick in many forms.
        var isUnread = false
        /// Whether it only adds to letters that are elsewhere. Browsers often write vowel signs on their own.
        var isExtra = false
        var first: Character?, last: Character?
        /// Whether it is a number, as far as it goes, and whether it has letters from right to left.
        var isNumber = false, leftwards = 0

        /// The room at the sides of letters, which their widths have in them.
        static let sides: CGFloat = 0.07

        init(_ words: Words, order: Int, turn: CGFloat) {
            (self.words, self.order, size, base) = (words, order, words.size, across(words.start, turn))
            let from = along(words.start, turn)
            (start, end) = (from, words.end.map { along($0, turn) } ?? from)
            let seen = words.shapes.filter { !$0.isSpace }
            isExtra = words.isPart
            guard let left = seen.map(\.from).min(), let right = seen.map({ $0.to - words.spread }).max() else { return }
            (start, end) = (from + left, from + max(left, right))
            isExtra = seen.allSatisfy(\.isMark)
            isUnread = !words.isKnown || seen.contains { !$0.isKnown }
            first = seen.first?.text?.first
            last = seen.last?.text?.last
            let all = seen.compactMap(\.text)
            leftwards = all.filter(\.isRightToLeft).count
            isNumber = all.contains { $0.unicodeScalars.contains { $0.properties.numericType != nil } }
            var reached = seen[0].to
            for shape in seen {
                if shape.text?.unicodeScalars.contains(where: \.properties.isAlphabetic) == true { letters += 1 }
                if shape.isMark { continue }
                gaps.append((shape.from - (reached - words.spread)) / size + Piece.sides)
                reached = max(reached, shape.to)
            }
            if !gaps.isEmpty { gaps.removeFirst() }
        }
    }

    /// Words usually have 0.2 to 0.4 between them, and never more than `noSpace` when it is only a space. What is `noticed` can
    /// be a justified line, but also two cells, and more than `wide` is hardly ever the room between two words.
    private static let narrow: CGFloat = 0.12, noticed: CGFloat = 0.35, noSpace: CGFloat = 0.45, wide: CGFloat = 0.6, most: CGFloat = 1.3, larger: CGFloat = 1.7

    /// The room between two words: where the word before it starts and ends, and where the next one does.
    private struct Space {
        var word: CGFloat, isNumber: Bool, end: CGFloat, start: CGFloat, next: CGFloat, room: CGFloat
    }

    /// All texts at one height, in the order of their places.
    private struct Row {
        var pieces: [Piece]
        /// How much more room letters have than usual, on both sides of a space.
        var spacing: CGFloat = 0
        private(set) var isLeftwards = false
        /// The places where a column could start or end, in the order of those, and how much room there is between letters.
        private var byStart: [Space] = [], byEnd: [Space] = [], rooms: [CGFloat] = []
        /// What is before a piece, by its rank, when that could be room between two words.
        private(set) var before: [Int: Space] = [:]
        /// How many texts at other heights are drawn before each.
        private var drawn: [Int: Int] = [:]

        init(_ pieces: [Piece]) {
            self.pieces = pieces.sorted { $0.start < $1.start }
            let pieces = self.pieces
            var all = pieces.flatMap(\.gaps), end = pieces[0].end
            for (last, piece) in zip(pieces, pieces.dropFirst()) {
                all.append((piece.start - end) / max(last.size, piece.size) + Piece.sides)
                end = max(end, piece.end)
            }
            all.sort()
            // Letters can be set apart, as in headings. Then words are too. Numbers are more likely in cells, and dots lead to one.
            let usual = all.count < 5 ? 0 : all[all.count / 2]
            if usual > 0.18, usual < 0.8, pieces.reduce(0, { $0 + $1.letters }) * 2 > all.count { spacing = (usual - 0.1) * 2 }

            isLeftwards = pieces.reduce(0) { $0 + $1.leftwards } * 2 > pieces.reduce(0) { $0 + $1.letters }

            // Each word with where it ends and the room before it.
            var words: [(pieces: ArraySlice<Piece>, end: CGFloat, room: CGFloat)] = [(pieces[0...0], pieces[0].end, .infinity)]
            rooms = rooms(in: pieces[0])
            for index in pieces.indices.dropFirst() {
                let piece = pieces[index], last = words.count - 1, room = room(between: pieces[index - 1], and: piece, from: words[last].end)
                if room < narrow {
                    words[last].pieces = pieces[words[last].pieces.startIndex...index]
                    words[last].end = max(words[last].end, piece.end)
                } else { words.append((pieces[index...index], max(words[last].end, piece.end), room)) }
                rooms.append(room)
                rooms += rooms(in: piece)
            }
            for index in 0...words.count {
                let last = index > 0 ? words[index - 1] : nil, next = index < words.count ? words[index] : nil
                let space = Space(word: last?.pieces.first?.start ?? -.infinity, isNumber: last.map { $0.pieces.contains(where: \.isNumber) && $0.pieces.allSatisfy { $0.letters == 0 } } ?? false,
                                  end: last?.end ?? -.infinity, start: next?.pieces.first?.start ?? .infinity, next: next?.end ?? .infinity, room: next?.room ?? .infinity)
                if let first = next?.pieces.first {
                    before[first.rank] = space
                    byStart.append(space)
                }
                if last != nil { byEnd.append(space) }
            }
            byStart.sort { $0.start < $1.start }
            byEnd.sort { $0.end < $1.end }
            rooms.sort()
            for (index, rank) in pieces.map(\.rank).sorted().enumerated() { drawn[rank] = rank - index }
        }

        /// Whether something starts in the same place as after `space`, but for how numbers are rounded. In a narrow space that
        /// says little, unless there is more room here or both are after a number.
        func hasStart(_ space: Space, _ size: CGFloat) -> Bool {
            byStart.dropFirst(countBefore(byStart) { $0.start < space.start - size * 0.02 }).prefix(5).contains { other in
                guard other.start <= space.start + size * 0.02 else { return false }
                if space.room >= noSpace { return other.room >= noticed }
                return (other.room >= noticed || space.isNumber && other.isNumber) && Row.isOtherWord(space, other, size)
                    // Those from right to left start with the next one.
                    && !(isLeftwards && abs(space.next - other.next) <= size * 0.2)
            }
        }

        /// Whether another number ends in the same place as the one before `space`, as they do in a column.
        func hasEnd(_ space: Space, _ size: CGFloat) -> Bool {
            space.isNumber && byEnd.dropFirst(countBefore(byEnd) { $0.end < space.end - size * 0.04 }).prefix(5).contains { other in
                guard other.end <= space.end + size * 0.04, space.room < noticed || other.room >= noticed else { return false }
                return other.isNumber && Row.isOtherWord(space, other, size)
            }
        }

        /// Lines can start with the same word, such as the steps of a list. That makes no columns.
        private static func isOtherWord(_ one: Space, _ other: Space, _ size: CGFloat) -> Bool {
            abs(one.word - other.word) > size * 0.2 || abs(one.end - other.end) > size * 0.2
        }

        /// Whether a text stands between these places.
        func hasBetween(_ from: CGFloat, _ to: CGFloat) -> Bool {
            pieces.dropFirst(countBefore(pieces) { $0.start < from }).prefix(5).contains { $0.start < to && $0.end <= to }
        }

        /// Whether several others are like `room`, as in a justified line.
        func isUsual(_ room: CGFloat) -> Bool { countBefore(rooms) { $0 <= room * 1.15 } - countBefore(rooms) { $0 < room * 0.85 } > 3 }

        /// How many texts at other heights are drawn between two. A small number above the line is one too.
        func drawnBetween(_ a: Piece, _ b: Piece) -> Int { abs((drawn[a.rank] ?? 0) - (drawn[b.rank] ?? 0)) }

        /// The room between `a`, or what reaches further to `end`, and `b`, less what their letters need anyway.
        func room(between a: Piece, and b: Piece, from end: CGFloat) -> CGFloat {
            // Chinese and Japanese signs such as the full stop fill only half of their place.
            let isHalfEmpty = a.last.map { "、。，．；：！？）」』】》".contains($0) } ?? false || b.first.map { "（「『【《".contains($0) } ?? false
            return (b.start - end) / max(a.size, b.size) + Piece.sides - spacing - (a.words.isFixed && b.words.isFixed ? Row.fixed : 0) - (isHalfEmpty ? 0.5 : 0)
        }

        func rooms(in piece: Piece) -> [CGFloat] { piece.gaps.map { $0 - spacing - (piece.words.isFixed ? Row.fixed : 0) } }

        /// Where all letters are as wide as an m, a space is too.
        private static let fixed: CGFloat = 0.35
    }

    /// A line that can go on with the next text at its height.
    private struct Open {
        var pieces: [Piece]
        var end: CGFloat

        init(_ piece: Piece) { (pieces, end) = ([piece], piece.end) }

        /// The next text starts further along than all in `pieces`.
        func takes(_ next: Piece, in row: Row) -> Bool {
            let last = pieces[pieces.count - 1]
            return next.isUnread == last.isUnread && max(last.size, next.size) < min(last.size, next.size) * larger
                && row.room(between: last, and: next, from: end) < most
        }

        /// Whether it takes neither `next` nor what comes after that, whatever its size. A sign that isn't known ends the
        /// line too, so that it stays between the two parts.
        func isPassed(by next: Piece, in row: Row) -> Bool {
            let last = pieces[pieces.count - 1]
            return next.start - end >= last.size * larger * (most + row.spacing + 1) || next.isUnread != last.isUnread && next.start > end - next.size * 0.2
        }

        mutating func add(_ next: Piece) {
            pieces.append(next)
            end = max(end, next.end)
        }
    }

    /// What is drawn across the text, in the order of its places along it.
    private struct Rules {
        private var all: [(at: CGFloat, low: CGFloat, high: CGFloat, isLine: Bool)]
        private var seen = 0

        init(_ rules: [PageRule], turn: CGFloat) {
            all = rules.compactMap { rule in
                let from = along(rule.from, turn), up = (across(rule.from, turn), across(rule.to, turn))
                return abs(from - along(rule.to, turn)) < 1 ? (from, min(up.0, up.1), max(up.0, up.1), rule.isLine) : nil
            }.sorted { $0.at < $1.at }
        }

        /// Whether one stands between `end` and the start of `next`. When there is only the edge of a coloured area, there
        /// has to be room as well, because words in a line can have a colour behind them.
        mutating func isBetween(_ end: CGFloat, _ next: Piece, hasRoom: Bool) -> Bool {
            guard next.start > end, !all.isEmpty else { return false }
            // Far more than on any page.
            guard seen < 10_000_000 else { return true }
            var edges = 0, index = countBefore(all) { $0.at < end - 0.5 }
            while index < all.count, all[index].at <= next.start + 0.5 {
                let rule = all[index]
                index += 1
                seen += 1
                guard rule.high >= next.base + next.size * 0.5, rule.low <= next.base + next.size * 0.15 else { continue }
                edges += 1
                if rule.isLine || hasRoom || edges == 2 { return true }
            }
            return false
        }
    }

    /// The lines among `words`, each from left to right as it is read. Slanted and mirrored words are left out.
    /// Nil when there are too many lines, or too many letters in one.
    static func join(_ words: [Words], rules: [PageRule] = []) -> [[Words]]? {
        var lines: [[Words]] = []
        for turn in [CGFloat(0), 90, 180, 270] {
            let all = words.enumerated().filter { $0.element.turn == turn && $0.element.size > 0 }.map { Piece($0.element, order: $0.offset, turn: turn) }
            guard !all.isEmpty else { continue }
            guard let found = join(all, Rules(rules, turn: turn)) else { return nil }
            lines += found
            guard lines.count <= mostLines else { return nil }
        }
        return lines
    }

    private static func join(_ all: [Piece], _ rules: Rules) -> [[Words]]? {
        var rules = rules
        // Without its width, nobody knows which words belong to a piece when others stand beside it.
        let unsure = all.filter { $0.words.end == nil }, sure = all.filter { $0.words.end != nil }
        var whole = sure.filter { !$0.words.isBlank && !$0.isExtra }
        for index in whole.indices { whole[index].rank = index }
        whole.sort { ($0.base, $0.rank) < ($1.base, $1.rank) }
        var rows: [Row] = [], at = 0
        while at < whole.count {
            var end = at + 1
            while end < whole.count, whole[end].base - whole[at].base < 0.15 * min(whole[at].size, whole[end].size) { end += 1 }
            rows.append(Row(Array(whole[at..<end])))
            at = end
        }
        var groups: [[Piece]] = []
        for index in rows.indices {
            groups += joined(rows, index, &rules)
            guard groups.count <= mostLines else { return nil }
        }

        // Spaces and signs go to the line that they are at.
        groups.sort { $0[0].base < $1[0].base }
        let ends = groups.map { group in (start: group.map(\.start).min()!, end: group.map(\.end).max()!, main: group[0]) }
        let largest = groups.map { $0[0].size }.max() ?? 0
        var alone: [[Piece]] = []
        for piece in sure where piece.words.isBlank || piece.isExtra {
            let reach: CGFloat = piece.words.isBlank ? 0.15 : 0.9, middle = (piece.start + piece.end) / 2
            var nearest: Int?, distance = CGFloat.infinity, index = countBefore(ends) { $0.main.base < piece.base - largest * reach }
            while index < ends.count, ends[index].main.base <= piece.base + largest * reach {
                let line = ends[index], room = line.main.size * (piece.words.isBlank ? 0.7 : 0.4), away = abs(piece.base - line.main.base)
                if middle >= line.start - room, middle <= line.end + room, away < line.main.size * reach, away < distance { (nearest, distance) = (index, away) }
                index += 1
            }
            if let nearest { groups[nearest].append(piece) } else if !piece.words.isBlank { alone.append([piece]) }
        }
        let heights = all.map(\.base).sorted()
        alone += unsure.filter { piece in
            countBefore(heights) { $0 < piece.base + piece.size * 0.35 } - countBefore(heights) { $0 <= piece.base - piece.size * 0.35 } == 1
        }.map { [$0] }
        groups += alone
        guard groups.count <= mostLines, groups.allSatisfy({ $0.reduce(0) { $0 + $1.words.shapes.count } <= mostInLine }) else { return nil }
        return groups.map { ($0.map(\.order).min()!, $0) }.sorted { $0.0 < $1.0 }.map { $0.1.sorted { ($0.start, $0.order) < ($1.start, $1.order) }.map(\.words) }
    }

    /// The lines in the row at `index`.
    private static func joined(_ rows: [Row], _ index: Int, _ rules: inout Rules) -> [[Piece]] {
        let row = rows[index]
        var found: [Open] = [], open: [Int] = []
        for piece in row.pieces {
            open.removeAll { found[$0].isPassed(by: piece, in: row) }
            let place = open.first { found[$0].takes(piece, in: row) }
            if let place, !isOtherColumn(rows, index, found[place], piece, &rules) { found[place].add(piece) } else {
                open.removeAll { $0 == place }
                open.append(found.count)
                found.append(Open(piece))
            }
        }
        return found.flatMap { splitAtWideRoom(row, $0.pieces) }
    }

    /// Whether the page shows that `piece` is in another column than the texts before it: by a line between them, by the
    /// order in which it is drawn, or by lines above and below, where something starts in the same place.
    private static func isOtherColumn(_ rows: [Row], _ index: Int, _ line: Open, _ piece: Piece, _ rules: inout Rules) -> Bool {
        let row = rows[index], last = line.pieces[line.pieces.count - 1], size = max(last.size, piece.size)
        let room = row.room(between: last, and: piece, from: line.end)
        // One word can have a colour behind it. Next to that there is only the room of a space.
        if rules.isBetween(line.end, piece, hasRoom: room >= noSpace) { return true }
        if isAroundOther(rows, index, line.end, piece) { return true }
        if room >= noticed {
            if row.drawnBetween(last, piece) > (room >= wide ? 0 : 5) { return true }
            if room < wide, row.isUsual(room) { return false }
        }
        guard let space = row.before[piece.rank] else { return false }
        var starts = 0, ends = 0, alike = 0
        for step in [-1, 1] {
            for away in 1...3 {
                let other = index + step * away
                guard rows.indices.contains(other), abs(rows[other].pieces[0].base - piece.base) <= size * 12 else { break }
                let hasStart = rows[other].hasStart(space, size), hasEnd = rows[other].hasEnd(space, size)
                if hasStart { starts += 1 }
                if hasEnd { ends += 1 }
                if hasStart || hasEnd { alike += 1 }
                // One can be there by chance, and in a narrow space even two.
                if room >= noticed ? starts == 2 || ends == 2 : alike == 3 { return true }
            }
        }
        return false
    }

    /// Whether a raised or lowered text stands between `end` and `next`, such as the 2 in H2O. It would end up in the middle of
    /// other words when the line is typed in again.
    private static func isAroundOther(_ rows: [Row], _ index: Int, _ end: CGFloat, _ next: Piece) -> Bool {
        let reach = next.size * 0.1
        for step in [-1, 1] {
            // There are only few rows so close to each other.
            for away in 1...20 {
                let other = index + step * away
                guard rows.indices.contains(other), abs(rows[other].pieces[0].base - next.base) <= next.size * 0.6 else { break }
                if rows[other].hasBetween(end - reach, next.start + reach) { return true }
            }
        }
        return false
    }

    /// A justified line can have wide room between all of its words. Where only some of it is wide, something else starts.
    private static func splitAtWideRoom(_ row: Row, _ pieces: [Piece]) -> [[Piece]] {
        var rooms: [CGFloat] = [], end = pieces[0].end
        for (last, piece) in zip(pieces, pieces.dropFirst()) {
            rooms.append(row.room(between: last, and: piece, from: end))
            end = max(end, piece.end)
        }
        guard rooms.contains(where: { $0 >= wide }) else { return [pieces] }
        let here = rooms.filter { $0 > 0.25 }.sorted(), inTexts = pieces.flatMap(row.rooms(in:)).filter { $0 > 0.25 }.sorted()
        func count(_ rooms: [CGFloat], from room: CGFloat) -> Int { rooms.count - countBefore(rooms) { $0 < room } }
        var found = [[pieces[0]]]
        for (index, room) in rooms.enumerated() {
            // The one itself doesn't count. Room as wide in the middle of a text is surely between words.
            let all = here.count + inTexts.count - 1, sure = count(inTexts, from: room * 0.7), alike = count(here, from: room * 0.7) + sure - 1
            let areSame = all >= 2 && inTexts.isEmpty && here[0] > room * 0.9 && here[here.count - 1] < room * 1.1
            if room < wide || areSame || (alike >= 3 || sure > 0) && alike * 3 >= all * 2 { found[found.count - 1].append(pieces[index + 1]) } else { found.append([pieces[index + 1]]) }
        }
        return found
    }

    /// How many of the items come before the first for which `isBefore` is false.
    static func countBefore<Item>(_ items: [Item], _ isBefore: (Item) -> Bool) -> Int {
        var low = 0, high = items.count
        while low < high {
            let middle = (low + high) / 2
            if isBefore(items[middle]) { low = middle + 1 } else { high = middle }
        }
        return low
    }
}
