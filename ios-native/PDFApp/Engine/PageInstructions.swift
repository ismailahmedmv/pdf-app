import CoreGraphics
import Foundation

/// Reads the instructions that draw a page, and finds the ones that write text or put a picture there.
///
/// Nothing is written again except the instruction that is taken out. So gradients, patterns and everything else that this
/// doesn't know stay exactly as they were.
struct PageInstructions {
    /// One instruction that writes text. A line can have many of them.
    struct Words: Equatable {
        /// Where the instruction stands.
        var place: Range<Int>
        /// The baseline, in the page's own coordinates. `end` is nil when the font doesn't say how wide its letters are.
        var start: CGPoint
        var end: CGPoint?
        /// As it looks on the page.
        var size: CGFloat
        /// The direction in which the letters run, in degrees, counterclockwise: 0, 90, 180 or 270. Nil when they are slanted or mirrored.
        var turn: CGFloat?
        var isSerif: Bool
        var isBold: Bool
        /// Nothing but spaces, as far as the file tells.
        var isBlank: Bool
        /// Red, green and blue, or nil for colours that only the file knows.
        var color: [CGFloat]?
        /// Recognised words lie unseen behind a scan. Others cut out a picture.
        var isSeen: Bool
        /// Recognised words, which are drawn without a trace. Not the ones that cut out a picture.
        var isHidden: Bool
        /// Whether the font says which letters these are.
        var isKnown: Bool
        /// Whether the font has a list of its letters. One that isn't in it is not known to anybody.
        var isListed: Bool
        /// The name of the font.
        var family: String
        /// Whether the font has pictures instead of letters.
        var isSign: Bool
        /// Whether all letters are as wide as each other.
        var isFixed: Bool
        /// The room that is added to each letter.
        var spread: CGFloat
        /// Its letters, counted from `start`.
        var shapes: [LineText.Shape]
        /// Whether it only draws a part of a letter that another piece says, such as its vowel sign.
        var isPart = false
        /// The marked parts of the page that these words are in.
        fileprivate var parts: Parts?
        fileprivate var font: String
        fileprivate var instead: String?
        /// Unseen words right behind these, where nobody knows how wide these are. They go along.
        fileprivate var tail: [Tail] = []
        /// Whether it can go without moving text that stays: the width must be known if more text follows right behind it.
        var canGo: Bool { instead != nil }
        fileprivate func isSame(as other: Words) -> Bool {
            isBold == other.isBold && isSerif == other.isSerif && hypot(start.x - other.start.x, start.y - other.start.y) < 0.01 && abs(size - other.size) < 0.01
        }
    }

    fileprivate struct Tail: Equatable {
        var place: Range<Int>, instead: String
    }

    struct Picture: Equatable {
        var place: Range<Int>
        /// Takes a square of one by one to where the picture is on the page.
        var matrix: CGAffineTransform
        var name: String
    }

    /// A part of the page that the file says something about, such as which words a screen reader should say.
    fileprivate struct Part: Equatable {
        var place: Range<Int>
        /// The number by which the structure of the file knows it.
        var number: Int?
        /// What is said about it can stand in a list with names.
        var name: String?
        var hasWords: Bool
        /// The letters that this part of the page stands for, when the file says so.
        var text: String?
    }

    /// The parts that are open at one place. Those further out are shared, because a small file can have very many.
    fileprivate final class Parts: Equatable {
        let part: Part?, outer: Parts?, count: Int
        init(_ part: Part?, in outer: Parts?) { (self.part, self.outer, count) = (part, outer, (outer?.count ?? 0) + 1) }
        static func == (one: Parts, other: Parts) -> Bool { one === other }
    }

    /// All parts that these words are in, each once.
    private static func parts(of gone: [Words]) -> [Part] {
        var seen = Set<ObjectIdentifier>(), found: [Part] = []
        for piece in gone {
            var next = piece.parts
            while let here = next, seen.insert(ObjectIdentifier(here)).inserted {
                if let part = here.part { found.append(part) }
                next = here.outer
            }
        }
        return found
    }

    /// A line that was changed in the app for the other systems. That app draws it as a picture, with the words over it as
    /// unseen text and once more in the name of the part, so everything has to go together.
    private struct ChangedLine {
        var mark: Range<Int>
        /// How many marked parts were open, and how often the state was kept.
        var level: Int, depth: Int
        /// From the mark to its end. Nil when other things are drawn in it too.
        var whole: Range<Int>?
        var isPlain = true, isClosed = false
        /// What the file knows it by.
        var number: Int?
        var words: Set<Int> = [], pictures: Set<Int> = []
        /// What its mark says about it, or the name of the list that does.
        var name: String?, about: [String: PDFItem] = [:]
    }

    /// More than any page has.
    private static let mostLetters = 300_000

    let bytes: [UInt8]
    private(set) var words: [Words] = []
    private(set) var pictures: [Picture] = []
    /// Lines and edges that are drawn along the page or down.
    private(set) var rules: [PageRule] = []
    /// Where drawings are that the page only refers to.
    private(set) var drawings: [CGRect] = []
    /// Where the page uses what is said about its parts under a name.
    private var named: [Part] = []
    private var changedLines: [ChangedLine] = []
    /// The lines that the shared app has drawn as pictures, as far as this page says so itself.
    private var ownWritten: [WrittenLine] = []
    /// The same on this page or on the original, by the numbers of their pictures. PDFKit leaves their marks out of its copy.
    private(set) var written: [Int: WrittenLine] = [:]
    /// The unseen words that belong to them.
    private var writtenParts: [Int: Set<Int>] = [:]
    private var fonts: Set<String> = []
    /// How many times the state of the page was kept and never given back, and the other way round.
    private var left = 0, missing = 0
    private let resources: Resources

    /// `original` is the same page before PDFKit wrote it, whose letters stand `moved` away. See `OriginalPage`.
    init(_ file: SavedFile, page: Int, original: PageInstructions? = nil, moved: CGPoint = .zero) throws {
        try self.init(file.instructions(of: page), Resources(file: file, items: try file.inherited("Resources", page: page)?.map ?? [:]), original, moved)
    }

    /// With `isOriginal`, only the letters and their places count, for the `original` of another.
    init(_ bytes: [UInt8], _ resources: Resources, _ original: PageInstructions? = nil, _ moved: CGPoint = .zero, isOriginal: Bool = false) throws {
        self.bytes = bytes
        self.resources = resources
        try read()
        readActualText()
        ownWritten = changedLines.compactMap { line in
            // Only now, because a small file can have very many marks.
            guard line.whole != nil, line.pictures.count == 1, let picture = line.pictures.first,
                  let facts = line.name.map(resources.written) ?? WrittenLine.Facts(line.about) else { return nil }
            return WrittenLine(matrix: pictures[picture].matrix, facts: facts, words: line.words.map { words[$0].start })
        }
        findWritten(ownWritten + (original?.ownWritten.map { $0.moved(by: moved) } ?? []))
        if let original { takeLetters(of: original, moved) }
        if !isOriginal { findParts() }
        guard !resources.isTooLong else { throw PDFReader.Damaged() }
    }

    /// Each line belongs to the picture that is in its place.
    private mutating func findWritten(_ lines: [WrittenLine]) {
        // More than any page has.
        guard !lines.isEmpty, lines.count * pictures.count <= 10_000_000 else { return }
        for line in lines { if let picture = pictures.indices.first(where: { written[$0] == nil && line.isIn(pictures[$0].matrix) }) { written[picture] = line } }
        // Without its mark, nothing else says that these words and their font belong to the picture.
        let unseen = words.indices.filter { words[$0].isHidden }, count = written.values.reduce(0) { $0 + $1.words.count }
        guard count * unseen.count <= 10_000_000 else { return }
        for (picture, line) in written {
            writtenParts[picture] = Set(unseen.filter { index in line.words.contains { hypot($0.x - words[index].start.x, $0.y - words[index].start.y) < 0.2 } })
        }
    }

    /// PDFKit leaves out which letters a shape stands for when it is more than one, and what the page itself says about it.
    /// So the letters come from the same place on the original page, and from the same font.
    private mutating func takeLetters(of original: PageInstructions, _ moved: CGPoint) {
        struct Cell: Hashable { let x: Int, y: Int }
        struct Letter { let at: CGPoint, piece: Int, shape: LineText.Shape, width: CGFloat; var isUsed = false }
        func place(_ piece: Words, _ shape: LineText.Shape, _ moved: CGPoint = .zero) -> CGPoint? {
            guard let turn = piece.turn else { return nil }
            let way = [CGPoint(x: 1, y: 0), CGPoint(x: 0, y: 1), CGPoint(x: -1, y: 0), CGPoint(x: 0, y: -1)][Int(turn) / 90]
            let point = CGPoint(x: piece.start.x + way.x * shape.from + moved.x, y: piece.start.y + way.y * shape.from + moved.y)
            return abs(point.x) < 1e6 && abs(point.y) < 1e6 ? point : nil
        }
        func cell(_ point: CGPoint) -> Cell { Cell(x: Int((point.x / 2).rounded(.down)), y: Int((point.y / 2).rounded(.down))) }
        var letters: [Cell: [Letter]] = [:], work = 10_000_000
        for (number, piece) in original.words.enumerated() {
            // PDFKit makes room for a vowel sign with room between letters.
            for shape in piece.shapes {
                guard let at = place(piece, shape, moved) else { continue }
                letters[cell(at), default: []].append(Letter(at: at, piece: number, shape: shape, width: shape.to - shape.from - piece.spread))
            }
        }
        for index in words.indices {
            let piece = words[index], reach = min(1.9, max(0.15, piece.size * 0.04))
            for number in piece.shapes.indices {
                guard work > 0, let at = place(piece, piece.shapes[number]) else { continue }
                let shape = piece.shapes[number], width = shape.to - shape.from - piece.spread, middle = cell(at)
                var best: (cell: Cell, index: Int, away: CGFloat)?
                for x in middle.x - 1...middle.x + 1 {
                    for y in middle.y - 1...middle.y + 1 {
                        let cell = Cell(x: x, y: y)
                        // More on one spot than any page has.
                        guard let count = letters[cell]?.count, count <= 100 else { continue }
                        work -= count
                        for spot in 0..<count {
                            let letter = letters[cell]![spot], away = hypot(letter.at.x - at.x, letter.at.y - at.y)
                            guard !letter.isUsed, away <= reach, away < best?.away ?? .infinity, abs(letter.width - width) < piece.size * 0.05 else { continue }
                            let other = original.words[letter.piece]
                            if other.turn == piece.turn, other.isHidden == piece.isHidden, other.family == piece.family, abs(other.size - piece.size) < piece.size * 0.05 { best = (cell, spot, away) }
                        }
                    }
                }
                guard let best, let letter = letters[best.cell]?[best.index] else { continue }
                letters[best.cell]?[best.index].isUsed = true
                let isListed = original.words[letter.piece].isListed
                // Also when the copy has another one: PDFKit makes up letters in a copy of its own copy.
                guard letter.shape.text != nil || isListed && abs(letter.width) < 0.001 else { continue }
                // A sign whose letter says both has no text of its own.
                (words[index].shapes[number].text, words[index].shapes[number].isSure) = (letter.shape.text, letter.shape.isSure)
                words[index].shapes[number].to = shape.from + (letter.shape.text == nil ? 0 : letter.width + piece.spread)
            }
            if !words[index].shapes.isEmpty, words[index].shapes.allSatisfy({ $0.text != nil }) { words[index].isBlank = words[index].shapes.allSatisfy(\.isSpace) }
        }
    }

    /// Without the letters on these places, where other words may stand by now.
    mutating func forget(_ places: [CGRect]) {
        guard !places.isEmpty else { return }
        words.removeAll { piece in places.contains { $0.contains(piece.start) } }
    }

    /// The instructions without some words and pictures. Whatever is drawn after them starts afresh.
    func without(words gone: [Words], pictures gonePictures: [Picture] = []) throws -> [UInt8] {
        var changes: [(place: Range<Int>, text: String)] = gonePictures.map { ($0.place, "") }
        for piece in gone {
            guard let instead = piece.instead else { throw PDFReader.Damaged() }
            changes.append((piece.place, instead))
            changes += piece.tail.map { ($0.place, $0.instead) }
        }
        for part in PageInstructions.spoken(gone) {
            var reader = PDFReader(bytes, at: part.place.lowerBound)
            let tag = try reader.value(refs: false)
            var about = try part.name.map { resources.facts($0) } ?? reader.value(refs: false).map ?? [:]
            // References can't stand here.
            about = about.filter { !PDFItem.words.contains($0.key) && !$0.value.hasRefs }
            changes.append((part.place, "\(tag.written) \(PDFItem.map(about).written) BDC"))
        }
        for line in changed(gonePictures) {
            if let whole = line.whole {
                changes.removeAll { whole.contains($0.place.lowerBound) }
                changes.append((whole, ""))
            } else {
                // The words can be in here for screen readers too.
                changes.removeAll { $0.place == line.mark }
                changes.append((line.mark, line.number.map { "/EditedLine <</MCID \($0)>> BDC" } ?? "/EditedLine BMC"))
            }
        }
        // From the start to the end once, because a page can have very many.
        var result: [UInt8] = [], at = 0
        result.reserveCapacity(bytes.count)
        for change in changes.sorted(by: { $0.place.lowerBound < $1.place.lowerBound }) {
            guard change.place.lowerBound >= at else { throw PDFReader.Damaged() }
            result += bytes[at..<change.place.lowerBound]
            result += Data(bytesOf: " \(change.text) ")
            at = change.place.upperBound
        }
        result += bytes[at...]
        // Better no change than one that moves other words.
        let after = try PageInstructions(result, resources)
        let places = Set(gone.map(\.place)), kept = words.filter { !places.contains($0.place) }, keptPictures = pictures.filter { !gonePictures.contains($0) }
        guard after.words.count == kept.count, zip(after.words, kept).allSatisfy({ $0.isSame(as: $1) }),
              after.pictures.map(\.matrix) == keptPictures.map(\.matrix) else { throw PDFReader.Damaged() }
        return Array((String(repeating: "q ", count: missing + 1) + "\n").utf8) + result + Array(("\n" + String(repeating: "Q ", count: left + 1)).utf8)
    }

    /// The parts that say something about these words.
    private static func spoken(_ gone: [Words]) -> [Part] {
        parts(of: gone).filter(\.hasWords)
    }

    /// The changed lines whose pictures go.
    private func changed(_ gone: [Picture]) -> [ChangedLine] {
        changedLines.filter { !$0.pictures.isEmpty && $0.pictures.allSatisfy { gone.contains(pictures[$0]) } }
    }

    /// The words that the shared app has put over the pictures of its changed lines.
    var writtenWords: Set<Int> {
        writtenParts.values.reduce(into: changedLines.filter { $0.isClosed && !$0.pictures.isEmpty }.reduce(into: []) { $0.formUnion($1.words) }) { $0.formUnion($1) }
    }

    /// Those that go with these pictures.
    private func writtenWords(on gone: [Picture]) -> Set<Int> {
        let marked = changed(gone).filter(\.isClosed).reduce(into: Set<Int>()) { $0.formUnion($1.words) }
        return writtenParts.filter { gone.contains(pictures[$0.key]) }.values.reduce(into: marked) { $0.formUnion($1) }
    }

    /// Recognised words that lie on these pictures. They mean nothing without them.
    func hidden(on gone: [Picture]) -> [Words] {
        let boxes = gone.map { CGRect(x: 0, y: 0, width: 1, height: 1).applying($0.matrix) }
        // The words of a changed line go with its own picture, and stay when only one behind it goes.
        let all = writtenWords, changed = writtenWords(on: gone)
        return words.enumerated().filter { number, piece in
            guard piece.isHidden else { return false }
            if all.contains(number) { return changed.contains(number) }
            let end = piece.end ?? piece.start, middle = CGPoint(x: (piece.start.x + end.x) / 2, y: (piece.start.y + end.y) / 2)
            return boxes.contains { $0.contains(middle) }
        }.map(\.element)
    }

    /// The piece whose look most of a line has.
    static func main(of line: [Words]) -> Words? {
        func isAlike(_ one: Words, _ other: Words) -> Bool { one.isSerif == other.isSerif && one.isBold == other.isBold && one.color == other.color && abs(one.size - other.size) < 0.01 }
        func length(_ piece: Words) -> CGFloat { piece.shapes.last?.to ?? 0 }
        var looks: [(piece: Words, length: CGFloat)] = []
        for piece in line {
            if let place = looks.firstIndex(where: { isAlike($0.piece, piece) }) { looks[place].length += length(piece) } else { looks.append((piece, length(piece))) }
        }
        return looks.max { $0.length < $1.length }?.piece
    }

    /// The letters of a line, or nil if the file doesn't say what they are.
    static func text(of line: [Words], isAmongLeftwards: Bool = false) -> LineText? {
        guard let first = line.first, let turn = first.turn else { return nil }
        // How it is drawn says which letter a vowel sign belongs to.
        let shapes = line.sorted { $0.place.lowerBound < $1.place.lowerBound }.flatMap { piece in
            let away = CGPoint(x: piece.start.x - first.start.x, y: piece.start.y - first.start.y)
            let shift = [away.x, away.y, -away.x, -away.y][Int(turn) / 90]
            return piece.shapes.map { LineText.Shape(text: $0.text, from: $0.from + shift, to: $0.to + shift, isSure: $0.isSure) }
        }
        return LineText(shapes, size: line.map(\.size).max() ?? 1, isFixed: first.isFixed, isAmongLeftwards: isAmongLeftwards)
    }

    /// The names of pictures, facts and fonts of changed lines that the page doesn't use once these ones are gone.
    func unused(words gone: [Words], pictures gonePictures: [Picture]) -> [String: Set<String>] {
        let spoken = PageInstructions.spoken(gone), places = Set(spoken.map(\.place)), wordPlaces = Set(gone.map(\.place))
        // Such a font is made for one line and says which letters it has. Other fonts can stay.
        let own = writtenWords(on: gonePictures).union(changed(gonePictures).flatMap(\.words)).map { words[$0] }.filter { wordPlaces.contains($0.place) }.map(\.font)
        return ["Font": Set(own).subtracting(words.filter { !wordPlaces.contains($0.place) }.map(\.font)),
                "XObject": Set(gonePictures.map(\.name)).subtracting(pictures.filter { !gonePictures.contains($0) }.map(\.name)),
                "Properties": Set(spoken.compactMap(\.name)).subtracting(named.filter { !places.contains($0.place) }.compactMap(\.name))].filter { !$0.value.isEmpty }
    }

    /// The names that the page uses.
    var used: [String: Set<String>] { ["Font": fonts, "XObject": Set(pictures.map(\.name)), "Properties": Set(named.compactMap(\.name))] }

    /// The numbers by which the structure of the file knows the parts with these words.
    func numbers(of gone: [Words]) -> Set<Int> { Set(PageInstructions.parts(of: gone).compactMap(\.number)) }

    /// Words that stand in one line, from left to right as they are read. Slanted and mirrored words are left out.
    /// Nil when there are more than any page has.
    func lines() -> [[Words]]? { PageLines.join(words.filter { $0.isSeen && (0.5..<2000).contains($0.size) }, rules: rules) }

    /// The same instructions with other names for fonts and colours.
    static func renamed(_ bytes: [UInt8], _ names: Set<String>, _ new: (String) -> String) throws -> [UInt8] {
        var reader = PDFReader(bytes), result: [UInt8] = [], at = 0
        while reader.peek() != nil {
            let start = reader.at
            guard case .name(let name) = try reader.value(refs: false), names.contains(name) else { continue }
            result += bytes[at..<start] + Data(bytesOf: "/" + new(name))
            at = reader.at
        }
        return result + bytes[at...]
    }

    private struct State {
        var page = CGAffineTransform.identity
        var font = "", size: CGFloat = 0
        var letterGap: CGFloat = 0, wordGap: CGFloat = 0, stretch: CGFloat = 1, leading: CGFloat = 0, rise: CGFloat = 0
        var mode = 0
        /// From 0, which can't be seen, to 1.
        var strength: CGFloat = 1
        var color: [CGFloat]? = [0, 0, 0]
        /// How many numbers make a colour. Nil for inks and lists of colours, whose looks only the file knows.
        var parts: Int? = 1

        /// On white paper, words that can be seen through look lighter.
        var shownColor: [CGFloat]? { color.map { $0.map { $0 * strength + 1 - strength } } }
    }

    /// The list of letters of a font has only one text for each shape, but the same shape can stand for a letter with different
    /// vowel signs, or for a bracket and the one that looks the other way. Office programs and browsers then say it at each
    /// place. Everything else that such a text says is for screen readers, and can differ from what people see.
    private mutating func readActualText() {
        var start = 0
        while start < words.count {
            let parts = words[start].parts
            var end = start + 1
            while end < words.count, end - start < 5, words[end].parts === parts { end += 1 }
            defer { start = end }
            func isIn(_ piece: Int) -> Bool {
                var one = words.indices.contains(piece) ? words[piece].parts : nil
                while let now = one { if now === parts { return true }; one = now.outer }
                return false
            }
            guard let text = parts?.part?.text, !text.isEmpty, text.unicodeScalars.count <= 8, LineText.isReadable(text), !isIn(start - 1), !isIn(end) else { continue }
            var shapes: [(piece: Int, shape: Int)] = []
            for piece in start..<end { shapes += words[piece].shapes.indices.map { (piece, $0) } }
            shapes = shapes.filter { words[$0.piece].shapes[$0.shape].to > words[$0.piece].shapes[$0.shape].from }
            // Several letters side by side have their own.
            guard shapes.count == 1, let at = shapes.first, LineText.isSameShape(words[at.piece].shapes[at.shape].text, text) else { continue }
            (words[at.piece].shapes[at.shape].text, words[at.piece].shapes[at.shape].isSure) = (text, true)
            guard words[at.piece].shapes[at.shape].isLetterWithMark else { continue }
            // The sign is with its letter now.
            for piece in start..<end { for shape in words[piece].shapes.indices where words[piece].shapes[shape].to == words[piece].shapes[shape].from { words[piece].shapes[shape].text = nil } }
        }
    }

    /// Some programs draw a letter and its vowel sign as two shapes, and give the text of both to one of them. The other one
    /// has no width and says nothing. It is no unknown sign then.
    private mutating func findParts() {
        func isEmpty(_ shape: LineText.Shape) -> Bool { shape.text == nil && shape.to == shape.from }
        for index in words.indices where words[index].shapes.contains(where: isEmpty) {
            let piece = words[index], reach = piece.size * 0.3
            guard let turn = piece.turn else { continue }
            let start = PageLines.along(piece.start, turn)
            let near = [index, index - 1, index + 1].filter { words.indices.contains($0) && words[$0].turn == turn
                && abs(PageLines.across(words[$0].start, turn) - PageLines.across(piece.start, turn)) < piece.size }
            // One on each side is enough, or a long line would take minutes.
            var whole: [(from: CGFloat, to: CGFloat)] = []
            for other in near {
                let from = PageLines.along(words[other].start, turn)
                for shape in words[other].shapes where shape.isLetterWithMark { whole.append((from + shape.from - reach, from + shape.to + reach)) }
            }
            whole.sort { $0.from < $1.from }
            words[index].shapes.removeAll { shape in
                guard isEmpty(shape) else { return false }
                let at = start + shape.from, before = PageLines.countBefore(whole) { $0.from <= at }
                return whole[max(0, before - 4)..<before].contains { at <= $0.to }
            }
            words[index].isPart = words[index].shapes.isEmpty
        }
    }

    private mutating func read() throws {
        var reader = PDFReader(bytes), state = State(), kept: [State] = []
        // Some pages are made to fill the memory.
        reader.most = 2_000_000
        var text = CGAffineTransform.identity, line = CGAffineTransform.identity
        var items: [PDFItem] = [], first: Int?
        /// The last piece whose width isn't known, until the place of the next one is set.
        var unsure: Int?
        var parts: Parts?, open: [ChangedLine] = [], isInText = false
        var letterCount = 0, path = Path()

        while let next = reader.peek() {
            if first == nil { first = reader.at }
            let isWord = !"/([<".utf8.contains(next)
            let item = try reader.value(refs: false)
            guard isWord, item.number == nil, case .word(let name) = item, !["true", "false", "null"].contains(name) else {
                items.append(item)
                // Nothing takes this many. The file is damaged.
                guard items.count < 1000 else { throw PDFReader.Damaged() }
                continue
            }
            let place = first!..<reader.at
            let numbers = items.compactMap { $0.number.map { CGFloat($0) } }
            func matrix() -> CGAffineTransform? {
                numbers.count == 6 ? CGAffineTransform(a: numbers[0], b: numbers[1], c: numbers[2], d: numbers[3], tx: numbers[4], ty: numbers[5]) : nil
            }
            func goTo(_ new: CGAffineTransform) {
                line = new
                text = new
                unsure = nil
            }
            func down(_ x: CGFloat, _ y: CGFloat) { goTo(CGAffineTransform(translationX: x, y: y).concatenating(line)) }
            func write(_ pieces: [PDFItem], before: String = "") throws {
                let font = resources.font(state.font)
                var width: CGFloat? = 0, isBlank = true, shapes: [LineText.Shape] = []
                let whole = CGAffineTransform(a: state.size * state.stretch, b: 0, c: 0, d: state.size, tx: 0, ty: state.rise)
                    .concatenating(text).concatenating(state.page)
                let scale = state.size * state.stretch == 0 ? 0 : hypot(whole.a, whole.b) / (state.size * state.stretch)
                for part in pieces {
                    if case .string(let codes) = part {
                        // Counted before they are read, because one string can be most of a file.
                        letterCount += font?.count(codes) ?? 0
                        guard letterCount <= PageInstructions.mostLetters else { throw PDFReader.Damaged() }
                        guard let font, let letters = font.letters(codes) else {
                            (width, isBlank) = (nil, false)
                            break
                        }
                        for letter in letters {
                            // Office programs number the shapes of a font, and then the number of a space can be any letter.
                            isBlank = isBlank && letter.text.map { $0.allSatisfy(\.isWhitespace) } ?? letter.isSpace
                            let from = width!
                            width! += (letter.width * state.size + state.letterGap + (letter.isSpace ? state.wordGap : 0)) * state.stretch
                            shapes.append(LineText.Shape(text: letter.text ?? (letter.isSpace ? " " : nil), from: from * scale, to: width! * scale))
                        }
                    } else if let number = part.number { width! -= CGFloat(number) / 1000 * state.size * state.stretch }
                }
                let isFollowing = unsure != nil
                let start = CGPoint(x: whole.tx, y: whole.ty)
                // Behind a piece of unknown width nobody knows where this one is.
                // An instruction without letters only moves the place.
                if !isFollowing, pieces.contains(where: { if case .string = $0 { return true } else { return false } }) {
                    let moved = width.map { CGAffineTransform(translationX: $0, y: 0).concatenating(text) }
                    let end = moved.map { CGPoint(x: 0, y: state.rise).applying($0).applying(state.page) }
                    var instead: String? = before
                    if let width, state.size != 0, state.stretch != 0 {
                        let back = -width / (state.size * state.stretch) * 1000
                        instead = back == 0 ? before : "\(before) [\(PageInstructions.text(back))] TJ"
                    }
                    words.append(Words(place: place, start: start, end: end, size: hypot(whole.c, whole.d),
                                       turn: PageInstructions.turn(whole),
                                       isSerif: font?.isSerif ?? false, isBold: font?.isBold ?? false || state.mode == 2, isBlank: isBlank, color: state.shownColor,
                                       isSeen: state.mode < 3 && state.strength > 0, isHidden: state.mode == 3 || state.strength == 0,
                                       isKnown: font?.isKnown ?? false, isListed: font?.isListed ?? false, family: font?.family ?? "", isSign: font?.isSign ?? false, isFixed: font?.isFixed ?? false,
                                       spread: state.letterGap * state.stretch * scale, shapes: width == nil ? [] : shapes, parts: parts, font: state.font, instead: instead))
                    for index in open.indices {
                        open[index].words.insert(words.count - 1)
                        if !words[words.count - 1].isHidden { open[index].isPlain = false }
                    }
                }
                if let width { text = CGAffineTransform(translationX: width, y: 0).concatenating(text) } else if !isFollowing, !words.isEmpty { unsure = words.count - 1 }
                // More text right behind it would move.
                if isFollowing, let unsure {
                    if words[unsure].isHidden, words[unsure].instead != nil, state.mode == 3 || state.strength == 0 {
                        words[unsure].tail.append(Tail(place: place, instead: before))
                    } else { words[unsure].instead = nil }
                }
            }

            // Whatever else is drawn in a changed line belongs to somebody else, and has to stay.
            for index in open.indices where !["q", "Q", "EMC"].contains(name)
                && (kept.count <= open[index].depth || !["cm", "BT", "ET", "Tr", "Tf", "Tm", "Tj", "Do"].contains(name)) { open[index].isPlain = false }
            switch name {
            case "q": kept.append(state)
            case "Q": if let last = kept.popLast() { state = last } else { missing += 1 }
                for index in open.indices where kept.count < open[index].depth { open[index].isPlain = false }
            case "BMC": parts = Parts(nil, in: parts)
            case "BDC":
                let name = items.last?.name, about = name.map { resources.facts($0) } ?? items.last?.map ?? [:]
                let part = Part(place: place, number: about["MCID"]?.int, name: name, hasWords: PDFItem.words.contains { about[$0] != nil }, text: about["ActualText"]?.shortText)
                if name != nil { named.append(part) }
                if items.first?.name == "EditedLine" { open.append(ChangedLine(mark: place, level: parts?.count ?? 0, depth: kept.count, number: part.number, name: name, about: name == nil ? about : [:])) }
                parts = Parts(part.number == nil && !part.hasWords ? nil : part, in: parts)
            case "EMC":
                parts = parts?.outer
                if var line = open.last, parts?.count ?? 0 <= line.level {
                    line.isClosed = true
                    if line.isPlain, !isInText, kept.count == line.depth { line.whole = line.mark.lowerBound..<place.upperBound }
                    changedLines.append(line)
                    open.removeLast()
                }
            case "cm": if let matrix = matrix() { state.page = matrix.concatenating(state.page) }
            case "BT":
                goTo(.identity)
                isInText = true
            case "ET": isInText = false
            case "Tf":
                if case .name(let font)? = items.first, let size = numbers.last {
                    (state.font, state.size) = (font, size)
                    fonts.insert(font)
                }
            case "Tc": state.letterGap = numbers.last ?? 0
            case "Tw": state.wordGap = numbers.last ?? 0
            case "Tz": state.stretch = (numbers.last ?? 100) / 100
            case "TL": state.leading = numbers.last ?? 0
            case "Ts": state.rise = numbers.last ?? 0
            case "Tr": state.mode = numbers.last.flatMap { Int(exactly: $0) } ?? 0
            case "Td": if numbers.count == 2 { down(numbers[0], numbers[1]) }
            case "TD":
                if numbers.count == 2 {
                    state.leading = -numbers[1]
                    down(numbers[0], numbers[1])
                }
            case "Tm": if let matrix = matrix() { goTo(matrix) }
            case "T*": down(0, -state.leading)
            case "Tj": try write(items)
            case "TJ": try write(items.first?.list ?? [])
            case "'":
                down(0, -state.leading)
                try write(items, before: "T*")
            case "\"":
                if numbers.count == 2 { (state.wordGap, state.letterGap) = (numbers[0], numbers[1]) }
                down(0, -state.leading)
                try write(items.suffix(1), before: "\(PageInstructions.text(state.wordGap)) Tw \(PageInstructions.text(state.letterGap)) Tc T*")
            case "g": state.color = numbers.count == 1 ? [numbers[0], numbers[0], numbers[0]] : nil
            case "rg": state.color = numbers.count == 3 ? numbers : nil
            case "k": state.color = numbers.count == 4 ? numbers.prefix(3).map { (1 - $0) * (1 - numbers[3]) } : nil
            case "cs":
                state.color = [0, 0, 0]
                if case .name(let name)? = items.first { state.parts = resources.parts(ofColors: name) }
            case "sc", "scn":
                switch numbers.count == items.count && numbers.count == state.parts ? numbers.count : 0 {
                case 1: state.color = [numbers[0], numbers[0], numbers[0]]
                case 3: state.color = numbers
                case 4: state.color = numbers.prefix(3).map { (1 - $0) * (1 - numbers[3]) }
                default: state.color = nil
                }
            case "gs":
                guard case .name(let name)? = items.first, let about = resources.state(name) else { break }
                if let font = resources.font(of: about) { (state.font, state.size) = font }
                // This is how Apple hides recognised words.
                if let strength = about["ca"]?.number { state.strength = min(max(CGFloat(strength), 0), 1) }
            case "Do":
                if case .name(let name)? = items.first, resources.isPicture(name) {
                    pictures.append(Picture(place: place, matrix: state.page, name: name))
                    for index in open.indices { open[index].pictures.insert(pictures.count - 1) }
                } else {
                    if case .name(let name)? = items.first, let area = resources.area(name) { drawings.append(area.applying(state.page)) }
                    for index in open.indices { open[index].isPlain = false }
                }
            case "m", "l", "h", "re": path.add(name, numbers, state.page)
            case "c", "v", "y": path.curve(numbers, state.page)
            case "S", "s", "B", "B*", "b", "b*", "f", "F", "f*":
                path.draw(isLine: !name.lowercased().hasPrefix("f"), into: &rules)
                path = Path()
            case "n": path = Path()
            case "BI": try skipPicture(&reader)
            default: break
            }
            guard parts?.count ?? 0 <= 200, open.count <= 10, kept.count <= 10_000, pictures.count <= PageLines.mostLines, drawings.count <= 20_000, words.count <= 20_000, !resources.isTooLong else { throw PDFReader.Damaged() }
            items = []
            first = nil
        }
        changedLines += open
        left = kept.count
    }

    /// A shape that is being drawn, as far as it can be a line of a table.
    private struct Path {
        private var parts: [[CGPoint]] = []
        private var hasCurve: Set<Int> = []
        private var count = 0

        mutating func add(_ name: String, _ numbers: [CGFloat], _ page: CGAffineTransform) {
            // Maps can have very many.
            guard count < 100_000 else { return }
            count += 1
            switch (name, numbers.count) {
            case ("m", 2): parts.append([CGPoint(x: numbers[0], y: numbers[1]).applying(page)])
            case ("l", 2): if !parts.isEmpty { parts[parts.count - 1].append(CGPoint(x: numbers[0], y: numbers[1]).applying(page)) }
            case ("h", 0): if let first = parts.last?.first { parts[parts.count - 1].append(first) }
            case ("re", 4):
                let (x, y, width, height) = (numbers[0], numbers[1], numbers[2], numbers[3])
                parts.append([(x, y), (x + width, y), (x + width, y + height), (x, y + height), (x, y)].map { CGPoint(x: $0.0, y: $0.1).applying(page) })
            default: break
            }
        }

        mutating func curve(_ numbers: [CGFloat], _ page: CGAffineTransform) {
            guard numbers.count >= 4, !parts.isEmpty else { return }
            hasCurve.insert(parts.count - 1)
        }

        /// In points. Shorter ones are not between two cells, and thinner shapes are lines.
        private static let shortest: CGFloat = 4, thickest: CGFloat = 3

        func draw(isLine: Bool, into rules: inout [PageRule]) {
            for (number, points) in parts.enumerated() where !hasCurve.contains(number) && points.count > 1 && rules.count < 100_000 {
                let xs = points.map(\.x), ys = points.map(\.y), left = xs.min()!, right = xs.max()!, low = ys.min()!, high = ys.max()!
                guard max(right - left, high - low) >= Path.shortest else { continue }
                if right - left <= Path.thickest {
                    let middle = (left + right) / 2
                    rules.append(PageRule(from: CGPoint(x: middle, y: low), to: CGPoint(x: middle, y: high), isLine: true))
                } else if high - low <= Path.thickest {
                    let middle = (low + high) / 2
                    rules.append(PageRule(from: CGPoint(x: left, y: middle), to: CGPoint(x: right, y: middle), isLine: true))
                } else {
                    // What is filled is closed, whether the file says so or not.
                    for (from, to) in zip(points, points.dropFirst() + (isLine ? [] : [points[0]])) {
                        let wide = abs(from.x - to.x), tall = abs(from.y - to.y)
                        if min(wide, tall) < 0.5, max(wide, tall) >= Path.shortest { rules.append(PageRule(from: from, to: to, isLine: isLine)) }
                    }
                }
            }
        }
    }

    static func turn(_ matrix: CGAffineTransform) -> CGFloat? {
        guard matrix.a * matrix.d - matrix.b * matrix.c > 0 else { return nil }
        let quarters = atan2(matrix.b, matrix.a) * 2 / .pi
        guard abs(quarters - quarters.rounded()) < 0.01 else { return nil }
        return (quarters.rounded() * 90 + 360).truncatingRemainder(dividingBy: 360)
    }

    /// A small picture can stand in the middle of the instructions, as bytes that mean nothing here.
    private func skipPicture(_ reader: inout PDFReader) throws {
        while try reader.value(refs: false) != .word("ID") {}
        reader.at += 1
        while reader.at + 2 < bytes.count {
            if PDFReader.isSpace(bytes[reader.at]), bytes[reader.at + 1] == UInt8(ascii: "E"), bytes[reader.at + 2] == UInt8(ascii: "I"),
               reader.at + 3 == bytes.count || PDFReader.isSpace(bytes[reader.at + 3]) {
                reader.at += 3
                return
            }
            reader.at += 1
        }
        throw PDFReader.Damaged()
    }

    /// PDF knows no exponents.
    private static func text(_ number: CGFloat) -> String { String(format: "%.4f", locale: Locale(identifier: "en_US_POSIX"), Double(number)) }
}

/// Fonts and pictures that the instructions of a page call by name.
final class Resources {
    private let file: SavedFile
    private let items: [String: PDFItem]
    private var fonts: [String: PageFont?] = [:]
    private let lists = FontLists()
    private var groups: [String: [String: PDFItem]] = [:], objects: [Int: PDFItem?] = [:]
    /// How many more values may be read. They stay in memory, and no page has so many.
    private var values = 2_000_000
    /// What the page calls by name is not all known then, so the page can't be edited.
    var isTooLong: Bool { values <= 0 }
    private var lines: [String: WrittenLine.Facts?] = [:], colors: [String: Int?] = [:], areas: [String: CGRect?] = [:]

    init(file: SavedFile, items: [String: PDFItem]) {
        self.file = file
        self.items = items
    }

    private func item(_ kind: String, _ name: String) -> PDFItem? {
        // Reading the list again for each word would take the square of the time.
        if groups[kind] == nil { groups[kind] = follow(items[kind])?.map ?? [:] }
        return groups[kind]?[name]
    }

    /// Each object is read once, because many names can stand for one long list.
    private func follow(_ item: PDFItem?) -> PDFItem? {
        guard case .ref(let number)? = item else { return item }
        if let known = objects[number] { return known }
        let object = try? file.object(number, most: &values)
        objects[number] = .some(object)
        return object
    }

    /// The same for what has to be there when something refers to it.
    private func existing(_ item: PDFItem?) throws -> PDFItem? {
        guard let item else { return nil }
        guard let found = follow(item) else { throw PDFReader.Damaged() }
        return found
    }

    private func map(_ kind: String, _ name: String) -> [String: PDFItem] { follow(item(kind, name))?.map ?? [:] }

    func isPicture(_ name: String) -> Bool { map("XObject", name)["Subtype"] == .name("Image") }

    /// Where a drawing with a list of its own can draw.
    func area(_ name: String) -> CGRect? {
        if let known = areas[name] { return known }
        let area = readArea(map("XObject", name))
        areas[name] = .some(area)
        return area
    }

    private func readArea(_ about: [String: PDFItem]) -> CGRect? {
        // Counted first, because each entry of a long list can lead to another object.
        func numbers(_ key: String, _ count: Int) -> [CGFloat]? {
            guard let list = follow(about[key])?.list, list.count == count else { return nil }
            let numbers = list.compactMap { follow($0)?.number.map { CGFloat($0) } }
            return numbers.count == count ? numbers : nil
        }
        guard about["Subtype"] == .name("Form"), let box = numbers("BBox", 4) else { return nil }
        let area = CGRect(x: min(box[0], box[2]), y: min(box[1], box[3]), width: abs(box[2] - box[0]), height: abs(box[3] - box[1]))
        guard let matrix = numbers("Matrix", 6) else { return area }
        return area.applying(CGAffineTransform(a: matrix[0], b: matrix[1], c: matrix[2], d: matrix[3], tx: matrix[4], ty: matrix[5]))
    }

    /// What the file says about a part of the page.
    func facts(_ name: String) -> [String: PDFItem] { map("Properties", name) }

    /// The same for a line of the other app. Many marks can share one long list.
    func written(_ name: String) -> WrittenLine.Facts? {
        if let known = lines[name] { return known }
        let line = WrittenLine.Facts(facts(name))
        lines[name] = .some(line)
        return line
    }

    fileprivate func font(_ name: String) -> PageFont? {
        let item = name.hasPrefix("ref ") ? Int(name.dropFirst(4)).map { PDFItem.ref($0) } : item("Font", name)
        // Many names can stand for one font.
        var key = name
        if case .ref(let number)? = item { key = "ref \(number)" }
        if let known = fonts[key] { return known }
        let font = follow(item)?.map.flatMap { try? PageFont(file, $0, lists, existing) }
        fonts[key] = .some(font)
        return font
    }

    func parts(ofColors name: String) -> Int? {
        let plain = ["DeviceGray": 1, "DeviceRGB": 3, "DeviceCMYK": 4]
        if let count = plain[name] { return count }
        if let known = colors[name] { return known }
        let space = follow(item("ColorSpace", name)), count: Int?
        switch space?.list?.first?.name {
        case "CalGray"?: count = 1
        case "CalRGB"?: count = 3
        case "ICCBased"?: count = follow(space?.list?.last)?.map?["N"]?.int
        default: count = space?.name.flatMap { plain[$0] }
        }
        colors[name] = .some(count)
        return count
    }

    func state(_ name: String) -> [String: PDFItem]? { map("ExtGState", name) }

    /// A graphics state can set a font too. It is rare.
    func font(of state: [String: PDFItem]) -> (String, CGFloat)? {
        guard let list = follow(state["Font"])?.list, list.count == 2,
              case .ref(let number) = list[0], let size = list[1].number else { return nil }
        return ("ref \(number)", CGFloat(size))
    }
}

/// What the fonts of a page say about their letters. Fonts can share it, and a small file can say very much.
private final class FontLists {
    private var known: [Int: [Int: String]] = [:]
    /// Far more than the fonts of any page have.
    private var room = 1_000_000, bytes = 64 << 20

    func take(_ count: Int) throws {
        room -= count
        guard room >= 0 else { throw PDFReader.Damaged() }
    }

    func texts(_ number: Int, in file: SavedFile) throws -> [Int: String] {
        if let known = known[number] { return known }
        guard bytes > 0 else { throw PDFReader.Damaged() }
        // Lists of letters are an extra. A font is of use without one.
        let data = (try? file.stream(number, most: 4 << 20)) ?? []
        bytes -= data.count + 1000
        let texts = (try? PageFont.texts(data, self)) ?? [:]
        known[number] = texts
        return texts
    }
}

/// How wide the letters of a font are, in parts of its size.
private struct PageFont {
    let family: String
    let isSerif: Bool, isBold: Bool, isKnown: Bool, isListed: Bool, isFixed: Bool, isSign: Bool
    private var widths: [Int: CGFloat] = [:]
    private var usual: CGFloat?
    private var isWide = false
    private var texts: [Int: String] = [:]

    /// `follow` reads an object only once, because many fonts can share a long one.
    init(_ file: SavedFile, _ map: [String: PDFItem], _ lists: FontLists, _ follow: (PDFItem?) throws -> PDFItem?) throws {
        try lists.take(1)
        let inner = try follow(try follow(map["DescendantFonts"])?.list?.first)?.map
        let name = (map["BaseFont"]?.name ?? "").lowercased()
        // Many files leave these marks out, so the name counts too. For bold, the marks can't be trusted.
        let marks = try follow(follow((inner ?? map)["FontDescriptor"])?.map?["Flags"])?.int ?? 0
        // Numbers of two bytes mean nothing without a list of letters.
        isKnown = inner == nil || map["ToUnicode"] != nil
        isListed = map["ToUnicode"] != nil
        // Six letters and a plus say that it is only a part of a font, and each program chooses its own.
        family = name.split(separator: "+").last.map(String.init) ?? name
        isFixed = marks & 1 != 0 || ["courier", "mono", "consolas"].contains(where: name.contains)
        isBold = ["bold", "black", "heavy", "demi"].contains(where: name.contains)
        isSerif = !["sans", "arial", "helvetica"].contains(where: name.contains)
            && (marks & 2 != 0 || ["serif", "times", "georgia", "garamond", "cambria", "palatino", "roman"].contains(where: name.contains))
        if case .ref(let list)? = map["ToUnicode"] { texts = try lists.texts(list, in: file) }
        if map["ToUnicode"] == nil, inner == nil, map["Subtype"] != .name("Type3") {
            let way = try follow(map["Encoding"]), base = way?.name ?? way?.map?["BaseEncoding"]?.name
            // Without a word about it, only plain letters are sure, and not in a font of signs.
            if base != nil || marks & 4 == 0 {
                for code in 32..<(base == nil ? 127 : 256) {
                    texts[code] = String(bytes: [UInt8(code)], encoding: base == "MacRomanEncoding" ? .macOSRoman : base == "WinAnsiEncoding" ? .windowsCP1252 : .ascii)
                }
            }
            var code = 0
            let others = try follow(way?.map?["Differences"])?.list ?? []
            try lists.take(others.count)
            for item in others {
                if let next = item.int { code = next } else if (0..<256).contains(code) {
                    texts[code] = LetterNames.text(item.name ?? "")
                    code += 1
                }
            }
        }
        // These have pictures such as a box to tick where other fonts have letters, and a file can say that it is an o.
        if ["wingding", "webding", "dingbat", "awesome", "marlett"].contains(where: name.contains)
            || (map["BaseFont"]?.name ?? "").range(of: "(^|[^A-Za-z])icons|Icons", options: .regularExpression) != nil {
            texts = texts.filter { !$0.value.unicodeScalars.contains { (0x21..<0x100).contains($0.value) } }
            isSign = true
        } else { isSign = false }
        func number(_ item: PDFItem?) throws -> CGFloat? { try follow(item)?.number.map { CGFloat($0) } }
        if map["Subtype"] == .name("Type0") {
            // Only the plain way of numbering letters, two bytes for each. Nearly all files use it.
            guard map["Encoding"] == .name("Identity-H"), let inner else { throw PDFReader.Damaged() }
            isWide = true
            usual = (try number(inner["DW"]) ?? 1000) / 1000
            let list = try follow(inner["W"])?.list ?? []
            try lists.take(list.count)
            var at = 0
            while at + 1 < list.count {
                guard let first = list[at].int else { throw PDFReader.Damaged() }
                if let each = try follow(list[at + 1])?.list {
                    guard (0..<65536).contains(first), each.count <= 65536 else { throw PDFReader.Damaged() }
                    try lists.take(each.count)
                    for (index, width) in each.enumerated() { widths[first + index] = CGFloat(width.number ?? 0) / 1000 }
                    at += 2
                } else {
                    guard at + 2 < list.count, let last = list[at + 1].int, let width = list[at + 2].number, first >= 0, last >= first, last < 65536 else { throw PDFReader.Damaged() }
                    try lists.take(last - first + 1)
                    for code in first...last { widths[code] = CGFloat(width) / 1000 }
                    at += 3
                }
            }
        } else {
            var scale: CGFloat = 0.001
            if map["Subtype"] == .name("Type3") { scale = CGFloat(try follow(map["FontMatrix"])?.list?.first?.number ?? 0.001) }
            guard let list = try follow(map["Widths"])?.list, let first = try follow(map["FirstChar"])?.int, (0..<256).contains(first) else { throw PDFReader.Damaged() }
            try lists.take(list.count)
            for (index, width) in list.enumerated() { widths[first + index] = (try number(width) ?? 0) * scale }
            usual = (try number(try follow(map["FontDescriptor"])?.map?["MissingWidth"]) ?? 0) * scale
        }
    }

    /// Reads the list that says which letters the codes of a font stand for.
    static func texts(_ bytes: [UInt8], _ lists: FontLists) throws -> [Int: String] {
        var reader = PDFReader(bytes), items: [PDFItem] = [], result: [Int: String] = [:]
        reader.most = 500_000
        func code(_ item: PDFItem) -> Int? {
            guard case .string(let data) = item, (1...2).contains(data.count) else { return nil }
            return data.reduce(0) { $0 << 8 | Int($1) }
        }
        func text(_ item: PDFItem, plus more: Int = 0) -> String? {
            guard case .string(let raw) = item, raw.count >= 2, raw.count % 2 == 0, raw.count <= 64 else { return nil }
            let data = [UInt8](raw)
            var units = stride(from: 0, to: data.count, by: 2).map { UInt16(data[$0]) << 8 | UInt16(data[$0 + 1]) }
            units[units.count - 1] &+= UInt16(truncatingIfNeeded: more)
            return String(decoding: units, as: UTF16.self)
        }
        while reader.peek() != nil {
            let item = try reader.value(refs: false)
            guard case .word(let name) = item, item.number == nil else { items.append(item); continue }
            if name == "endbfchar" {
                for at in stride(from: 0, to: items.count - 1, by: 2) { if let code = code(items[at]) { result[code] = text(items[at + 1]) } }
            } else if name == "endbfrange" {
                for at in stride(from: 0, to: items.count - 2, by: 3) {
                    guard let first = code(items[at]), let last = code(items[at + 1]), last >= first else { continue }
                    try lists.take(last - first + 1)
                    for code in first...last {
                        if let list = items[at + 2].list { result[code] = code - first < list.count ? text(list[code - first]) : nil } else { result[code] = text(items[at + 2], plus: code - first) }
                    }
                }
            }
            items = []
        }
        return result
    }

    /// How many letters these codes are, without reading them.
    func count(_ codes: Data) -> Int { isWide ? codes.count / 2 : codes.count }

    func letters(_ codes: Data) -> [(width: CGFloat, isSpace: Bool, text: String?)]? {
        let codes = [UInt8](codes)
        guard isWide else { return codes.map { (widths[Int($0)] ?? usual ?? 0, $0 == 32, texts[Int($0)]) } }
        guard codes.count % 2 == 0 else { return nil }
        return stride(from: 0, to: codes.count, by: 2).map {
            let code = Int(codes[$0]) << 8 | Int(codes[$0 + 1])
            return (widths[code] ?? usual ?? 1, false, texts[code])
        }
    }
}
