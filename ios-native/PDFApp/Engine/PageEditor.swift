import CoreText
import PDFKit
import UIKit

/// How changed words look. The letters in a PDF's own font are often missing, so the whole line gets one of these.
struct TextFace: Equatable {
    var isSerif = false, isBold = false
    func font(_ size: CGFloat) -> UIFont { Fonts.edited(size, serif: isSerif, bold: isBold) }
}

/// One line of words on a page. All places are in the coordinates of the page in the copy that `PageEditor` reads.
struct EditLine: Equatable, Identifiable {
    var id = UUID()
    /// Which line of the original page it is. Nil for words that were typed.
    var number: Int?
    /// Which picture of the page it is, for a line that the app for the other systems has drawn as one.
    var picture: Int?
    /// Empty when the file doesn't say which letters it shows.
    var text: String
    var face = TextFace()
    /// The size that the person or the file asks for, and the one that fits on the page.
    var wanted: CGFloat
    var size: CGFloat
    /// Red, green and blue.
    var color: [CGFloat]
    /// The ends of the line that the letters stand on, from left to right as they are read.
    var start: CGPoint
    var end: CGPoint
    /// The direction of the letters, in degrees, counterclockwise.
    var turn: Int
    /// Whether the line as a whole runs from right to left. It can have words of the other direction in it.
    var isLeftwards = false
    /// Whether it is a number in a column in which all end at the same place. It keeps that end, and is still read from left to right.
    var endsInColumn = false
    /// Whether it stays where it ends when its words change, and grows to the left.
    var keepsEnd: Bool { isLeftwards || endsInColumn }

    var length: CGFloat { hypot(end.x - start.x, end.y - start.y) }
    /// How much smaller than asked for the first words of this line already had to be, from 0 to 1.
    var tightness: CGFloat = 1
    var isFull: Bool { size < wanted - 0.01 }

    /// Around the letters, with their tails.
    var box: CGRect {
        let low = start.moved(right: 0, up: -size * 0.25, turn: turn), high = end.moved(right: 0, up: size * 0.85, turn: turn)
        return CGRect(x: min(low.x, high.x), y: min(low.y, high.y), width: abs(low.x - high.x), height: abs(low.y - high.y))
    }

    /// The same line with other words. It stays where its language starts, grows to the edge of the page, and then gets
    /// smaller letters. A line that was too long before may stay as long as it was.
    func with(_ text: String, face: TextFace, wanted: CGFloat, on page: CGRect) -> EditLine {
        // It keeps its direction as long as one letter runs that way.
        let ways = Set(text.unicodeScalars.filter(\.properties.isAlphabetic).map { String($0).isRightToLeft })
        let leftwards = ways.isEmpty || ways.contains(isLeftwards) ? isLeftwards : !isLeftwards
        let keepsEnd = leftwards || endsInColumn
        let step = CGPoint.zero.moved(right: keepsEnd ? -1 : 1, up: 0, turn: turn), from = keepsEnd ? end : start
        let room = step.x > 0 ? page.maxX - from.x : step.x < 0 ? from.x - page.minX : step.y > 0 ? page.maxY - from.y : from.y - page.minY
        func width(_ text: String) -> CGFloat { CGFloat(CTLineGetTypographicBounds(EditLine.shaped(text, face: face, size: wanted, leftwards: leftwards), nil, nil, nil)) }
        func share(_ natural: CGFloat) -> CGFloat { min(1, max(room - 2, length) / max(natural, 0.1)) }
        let natural = width(text), size = max(1, wanted * share(natural))
        let long = natural * size / wanted
        var new = self
        new.id = UUID()
        (new.number, new.picture) = (nil, nil)
        if number != nil || picture != nil { new.tightness = share(width(self.text)) }
        (new.text, new.face, new.wanted, new.size, new.isLeftwards) = (text, face, wanted, size, leftwards)
        if keepsEnd { new.start = end.moved(right: -long, up: 0, turn: turn) } else { new.end = start.moved(right: long, up: 0, turn: turn) }
        return new
    }

    /// Whether this line, made from `old`, still has letters like those around it that can be read. Smaller ones only come
    /// from the buttons, and from words that were as tight before.
    func hasRoom(from old: EditLine) -> Bool { size >= max(0.7 * wanted * tightness, min(4, old.size)) - 0.01 }

    var forLinks: PageLinks.NewLine {
        // Once, and not for each word of a long line.
        let line = EditLine.shaped(text, face: face, size: size, leftwards: isLeftwards)
        // The letters of a line from the other app are not as wide as these.
        let natural = CGFloat(CTLineGetTypographicBounds(line, nil, nil, nil)), stretch = natural > 0 ? length / natural : 1
        return PageLinks.NewLine(text: text, box: box) { part in
            let place = NSRange(part, in: text)
            let ends = [place.location, NSMaxRange(place)].map { CGFloat(CTLineGetOffsetForStringIndex(line, $0, nil)) * stretch }
            var words = self
            (words.start, words.end) = (start.moved(right: ends.min()!, up: 0, turn: turn), start.moved(right: ends.max()!, up: 0, turn: turn))
            return words.box
        }
    }

    /// What a longer line meets on its way.
    enum Meets { case nothing, nextColumn, edgeOfColumn }

    /// `others` are the lines beside this one, and `old` is the line before the person typed. Where words stand in the next
    /// column, the letters of this line get smaller. An empty one only has a line in front of it, and nothing stops the words there.
    func meets(_ others: [EditLine], _ pictures: [CGRect] = [], rules: [PageRule], in page: CGRect, since old: EditLine) -> Meets {
        if crosses(rules, since: old) { return .edgeOfColumn }
        guard isFull else { return .nothing }
        func end(_ room: CGRect) -> CGFloat {
            let way = CGPoint.zero.moved(right: keepsEnd ? -1 : 1, up: 0, turn: turn)
            return way.x > 0 ? room.maxX : way.x < 0 ? -room.minX : way.y > 0 ? room.maxY : -room.minY
        }
        let whole = end(page), words = end(old.room(beside: others, in: page)), all = end(old.room(beside: others, pictures, in: page))
        return words < whole - 0.01 && words <= all + 0.01 ? .nextColumn : .nothing
    }

    /// Whether the new part of the line runs over a line that is drawn across it, such as the side of a table cell.
    private func crosses(_ rules: [PageRule], since old: EditLine) -> Bool {
        let way = CGFloat(turn), from = PageLines.along(start, way), to = PageLines.along(end, way), base = PageLines.across(start, way)
        // Words that were typed before this may have run over it already.
        let isTyped = old.number == nil && old.picture == nil, oldFrom = PageLines.along(old.start, way), oldTo = PageLines.along(old.end, way)
        return rules.contains { rule in
            let at = PageLines.along(rule.from, way), ends = [PageLines.across(rule.from, way), PageLines.across(rule.to, way)]
            guard rule.isLine, abs(at - PageLines.along(rule.to, way)) < 1, at > from + 1, at < to - 1, isTyped || at < oldFrom || at > oldTo else { return false }
            return ends.max()! >= base + size * 0.5 && ends.min()! <= base + size * 0.15
        }
    }

    /// The part of the page that this line can grow into: up to the next line at its height, so that it doesn't run over
    /// another column or cell.
    func room(beside others: [EditLine], _ pictures: [CGRect] = [], in page: CGRect) -> CGRect {
        // Letters stand on this strip. Tails and high letters can reach into the lines above and below.
        func strip(_ line: EditLine) -> CGRect {
            let end = line.end.moved(right: 0, up: line.size * 0.5, turn: line.turn)
            return CGRect(x: min(line.start.x, end.x), y: min(line.start.y, end.y), width: abs(line.start.x - end.x), height: abs(line.start.y - end.y))
        }
        // With less between them, two columns would be one line the next time.
        func margin(_ free: CGFloat) -> CGFloat { min(size * 0.8, max(0, free) * 0.75) }
        let own = strip(self), slack = size * 0.2
        var (left, right, low, high) = (page.minX, page.maxX, page.minY, page.maxY)
        for other in others.map(strip) + pictures {
            if turn % 180 == 0, other.minY < own.maxY, other.maxY > own.minY {
                if other.minX > own.maxX - slack { right = min(right, other.minX - margin(other.minX - own.maxX)) }
                if other.maxX < own.minX + slack { left = max(left, other.maxX + margin(own.minX - other.maxX)) }
            } else if turn % 180 != 0, other.minX < own.maxX, other.maxX > own.minX {
                if other.minY > own.maxY - slack { high = min(high, other.minY - margin(other.minY - own.maxY)) }
                if other.maxY < own.minY + slack { low = max(low, other.maxY + margin(own.minY - other.maxY)) }
            }
        }
        // A line that stands over another one is longer than its room, and may stay so.
        return CGRect(x: left, y: low, width: max(0, right - left), height: max(0, high - low))
    }

    static func shaped(_ text: String, face: TextFace, size: CGFloat, color: [CGFloat] = [0, 0, 0], leftwards: Bool) -> CTLine {
        var way: CTWritingDirection = leftwards ? .rightToLeft : .leftToRight
        let style = withUnsafePointer(to: &way) { way in
            CTParagraphStyleCreate([CTParagraphStyleSetting(spec: .baseWritingDirection, valueSize: MemoryLayout<CTWritingDirection>.size, value: way)], 1)
        }
        let ink = CGColor(srgbRed: color[0], green: color[1], blue: color[2], alpha: 1)
        return CTLineCreateWithAttributedString(NSAttributedString(string: text, attributes: [
            .font: face.font(size), NSAttributedString.Key(kCTForegroundColorAttributeName as String): ink,
            NSAttributedString.Key(kCTParagraphStyleAttributeName as String): style,
        ]))
    }
}

extension WrittenLine {
    /// The line that stands there, or nil when it is slanted, mirrored or too small to read.
    func line(picture: Int) -> EditLine? {
        guard let turn = PageInstructions.turn(matrix).map({ Int($0) }) else { return nil }
        let size = facts.size * hypot(matrix.c, matrix.d)
        let start = CGPoint(x: facts.left, y: 1 - facts.baseline).applying(matrix), end = CGPoint(x: facts.left + facts.width, y: 1 - facts.baseline).applying(matrix)
        guard (0.5..<2000).contains(size), hypot(end.x - start.x, end.y - start.y) > 0.5 else { return nil }
        return EditLine(picture: picture, text: facts.text, face: TextFace(isSerif: facts.isSerif, isBold: facts.isBold), wanted: size, size: size,
                        color: facts.color, start: start, end: end, turn: turn, isLeftwards: facts.isLeftwards)
    }
}

struct EditPicture: Equatable, Identifiable {
    /// Which picture of the page it is.
    var id: Int
    var box: CGRect
}

/// What can be edited on a page.
struct EditablePage: Equatable {
    var lines: [EditLine]
    var pictures: [EditPicture]
    /// The page is one picture, as from a scanner.
    var isScan: Bool
    /// The part that people see.
    var room: CGRect
    /// Lines that stay as they are. New words must not run over them.
    var others: [EditLine] = []
    /// The lines that are drawn on the page, such as those of a table.
    var rules: [PageRule] = []
    /// False when the app can't make out what is on the page.
    var isKnown = true
}

/// What a person changed on a page.
struct PageEdit: Equatable {
    var goneLines = Set<Int>()
    /// Where those lines start, to be sure that another copy of the PDF has the same ones.
    var starts: [Int: CGPoint] = [:]
    var gonePictures = Set<Int>()
    /// The same for lines that are pictures.
    var pictureStarts: [Int: CGPoint] = [:]
    var added: [EditLine] = []
    var isEmpty: Bool { goneLines.isEmpty && gonePictures.isEmpty && added.isEmpty }
}

/// Changes words and pictures that are part of a page, which PDFKit can't do.
///
/// PDFKit writes a plain copy of the PDF, and `SavedFile` exchanges the instructions of single pages in it. The old words
/// are taken out, and the new ones go on top as ordinary text, which can be found and edited again.
/// Everything here can run away from the screen, one thing at a time.
final class PageEditor: @unchecked Sendable {
    private let file: SavedFile
    private let document: PDFDocument
    /// The PDF as it was given, for what PDFKit leaves out of its copy.
    private let original: PDFDocument
    private let source: OriginalPage.Source?
    private let lock = NSLock()
    private var known: [Int: Page] = [:]
    /// What the file says to screen readers can be nested too deep to change.
    private lazy var canChangeStructure = file.canChangeStructure()

    private struct Page {
        var instructions: PageInstructions
        var lines: [[PageInstructions.Words]]
        var shown: EditablePage
    }

    /// `copy` is a separate copy of the PDF, without what is still being placed. `source` is the file that it comes from.
    init(_ copy: PDFDocument, source: OriginalPage.Source? = nil) throws {
        // PDFKit writes a file with a password with one again. Pages in a new PDF have none, but there the form and the
        // attachments are lost, so a file that has both can't be edited.
        var data = try PDFWork.plain(copy)
        if (try? SavedFile(data)) == nil {
            guard !PDFWork.hasMoreThanPages(copy) else { throw PDFReader.Damaged() }
            data = try PDFWork.withoutPassword(copy)
        }
        file = try SavedFile(data)
        let first = try? source.map { try PDFWork.open($0.file, password: $0.password) }
        original = first ?? copy
        self.source = first == nil || source?.pages.count != copy.pageCount ? nil : source
        document = try PDFWork.open(data)
        guard document.pageCount == file.pages.count else { throw PDFProblem.unreadable }
    }

    /// Where the corner of a page is. PDFKit moves it to zero in the copy.
    func corner(_ index: Int) -> CGPoint { document.page(at: index)?.bounds(for: .mediaBox).origin ?? .zero }

    func page(_ index: Int) -> EditablePage { lock.withLock { read(index)?.shown ?? EditablePage(lines: [], pictures: [], isScan: false, room: .zero, isKnown: false) } }

    /// Whether anything on the page can be changed at all. Some pages can be read, but not written again. `page` must have
    /// something on it.
    func canChange(_ index: Int) -> Bool {
        let page = page(index)
        let parts = page.lines.map { line in
            line.number.map { PageEdit(goneLines: [$0]) } ?? PageEdit(gonePictures: Set([line.picture].compactMap { $0 }))
        } + page.pictures.map { PageEdit(gonePictures: [$0.id]) }
        // One of them can have a reason of its own, so some others are tried then.
        return Set([0, parts.count / 2, parts.count - 1]).sorted().contains { parts.indices.contains($0) && (try? preview(index, parts[$0])) != nil }
    }

    private func instructions(_ index: Int) throws -> PageInstructions {
        // The instructions of the copy come first, because reading them stops halfway when they are made to fill the memory.
        _ = try file.instructions(of: index)
        let (number, changed) = source?.pages[index] ?? (index, [])
        guard let number, let first = original.page(at: number)?.pageRef, var letters = OriginalPage.letters(of: first) else { return try PageInstructions(file, page: index) }
        letters.forget(changed)
        let moved = moved(index)
        return try PageInstructions(file, page: index, original: letters, moved: moved)
    }

    /// How far the letters of a page are from where they were in the file that the person opened.
    private func moved(_ index: Int) -> CGPoint {
        guard let number = source.map({ $0.pages[index].page }) ?? index, let from = original.page(at: number)?.bounds(for: .mediaBox).origin else { return .zero }
        let to = corner(index)
        return CGPoint(x: to.x - from.x, y: to.y - from.y)
    }

    /// `source` once these changes are in the PDF.
    func source(after edits: [Int: PageEdit]) -> OriginalPage.Source? {
        guard var source else { return nil }
        lock.withLock {
            for (index, edit) in edits {
                guard let page = read(index) else { continue }
                let moved = moved(index)
                for number in edit.goneLines where page.shown.lines.indices.contains(number) {
                    let line = page.shown.lines[number], reach = -line.size * 0.15
                    source.pages[index].changed.append(CGRect(x: min(line.start.x, line.end.x) - moved.x, y: min(line.start.y, line.end.y) - moved.y,
                                                              width: abs(line.start.x - line.end.x), height: abs(line.start.y - line.end.y)).insetBy(dx: reach, dy: reach))
                }
            }
        }
        return source
    }

    private func read(_ index: Int) -> Page? {
        if let page = known[index] { return page }
        guard let page = document.page(at: index), let instructions = try? instructions(index) else { return nil }
        let room = page.bounds(for: .cropBox)
        var lines: [EditLine] = [], pieces: [[PageInstructions.Words]] = [], others: [EditLine] = []
        // A page with more than any page has can't be edited.
        guard let found = instructions.lines() else { return nil }
        for line in found {
            guard let shown = shown(line, on: page, number: pieces.count), room.contains(CGPoint(x: shown.box.midX, y: shown.box.midY)) else { continue }
            guard line.allSatisfy(\.canGo) else { others.append(shown); continue }
            lines.append(shown)
            pieces.append(line)
        }
        // After the others, whose numbers are their places in this list.
        let written = instructions.written.sorted { $0.key < $1.key }.compactMap { $1.line(picture: $0) }.filter { room.contains(CGPoint(x: $0.box.midX, y: $0.box.midY)) }
        lines += written
        // Only all lines together show where a column ends, and on which side the lines begin.
        for (at, way) in LineWay.ways(of: lines + others) where lines.indices.contains(at) {
            switch way {
            case .endsInColumn: lines[at].endsInColumn = true
            case .leftwards:
                guard pieces.indices.contains(at), !lines[at].isLeftwards, let again = shown(pieces[at], on: page, number: at, isAmongLeftwards: true) else { continue }
                lines[at] = again
            }
        }
        let drawn = Set(written.compactMap(\.picture))
        var pictures: [EditPicture] = [], isScan = false
        for (number, picture) in instructions.pictures.enumerated() where !drawn.contains(number) {
            let box = CGRect(x: 0, y: 0, width: 1, height: 1).applying(picture.matrix).intersection(room)
            guard !box.isNull, box.width >= 6, box.height >= 6 else { continue }
            // A picture behind the whole page would take every tap.
            if box.width * box.height > room.width * room.height * 0.7 { isScan = lines.isEmpty } else { pictures.append(EditPicture(id: number, box: box)) }
        }
        let result = Page(instructions: instructions, lines: pieces, shown: EditablePage(lines: lines, pictures: pictures, isScan: isScan, room: room, others: others,
                                                                                          rules: instructions.rules.filter(\.isLine)))
        known[index] = result
        return result
    }

    private func shown(_ line: [PageInstructions.Words], on page: PDFPage, number: Int, isAmongLeftwards: Bool = false) -> EditLine? {
        guard let first = line.first, let turn = first.turn.map({ Int($0) }), !line.allSatisfy(\.isBlank) else { return nil }
        func along(_ point: CGPoint) -> CGFloat { [point.x, point.y, -point.x, -point.y][turn / 90] }
        let main = PageInstructions.main(of: line) ?? first
        // Spaces in front of the words are not part of the line, or the new words would stand further left.
        let left = line.compactMap { piece in piece.shapes.first { !$0.isSpace }.map { along(piece.start) + $0.from } }.min()
        // A sign above the line can be the first piece.
        let base = line.first { !$0.isBlank && !$0.shapes.allSatisfy(\.isMark) } ?? first
        let start = base.start.moved(right: (left ?? along(base.start)) - along(base.start), up: 0, turn: turn)
        let right = line.compactMap { piece in piece.shapes.last { !$0.isSpace }.map { along(piece.start) + $0.to } }.max()
        var end = start.moved(right: (right ?? along(start)) - along(start), up: 0, turn: turn)
        let isUnsure = line.contains { $0.end == nil }
        if isUnsure, let words = page.selectionForLine(at: start.moved(right: 1, up: main.size * 0.3, turn: turn))?.bounds(for: page) {
            let length = turn % 180 == 0 ? words.width : words.height
            end = start.moved(right: length, up: 0, turn: turn)
        }
        let length = along(end) - along(start)
        guard length > 0.5 else { return nil }
        func made(_ text: String, _ isLeftwards: Bool) -> EditLine {
            EditLine(number: number, text: LineText.isReadable(text) ? text : "", face: TextFace(isSerif: main.isSerif, isBold: main.isBold),
                     wanted: main.size, size: main.size, color: (main.color ?? [0, 0, 0]).map { min(max($0, 0), 1) }, start: start, end: end, turn: turn, isLeftwards: isLeftwards)
        }
        if !isUnsure, let known = PageInstructions.text(of: line, isAmongLeftwards: isAmongLeftwards) { return known.text.isEmpty ? nil : made(known.text, known.isLeftwards) }
        // For signs, PDFKit gives the letters that other fonts have there, and for letters that aren't in the list of their font,
        // the ones that happen to have the same number.
        if line.contains(where: { $0.isSign && !$0.isBlank || $0.isListed && $0.shapes.contains { $0.text == nil } }) { return made("", false) }
        // PDFKit may know better. Only a strip through the middle of the letters, so that the lines above and below stay out.
        let low = start.moved(right: 0.1, up: main.size * 0.15, turn: turn), high = end.moved(right: -0.1, up: main.size * 0.4, turn: turn)
        let strip = CGRect(x: min(low.x, high.x), y: min(low.y, high.y), width: abs(low.x - high.x), height: abs(low.y - high.y))
        let words = page.selection(for: strip)?.string
        let text = (words ?? "").components(separatedBy: .whitespacesAndNewlines).filter { !$0.isEmpty }.joined(separator: " ")
        if text.isEmpty, words?.isEmpty == false || length < main.size { return nil }
        // Signs that it leaves out would be lost.
        let signs = line.reduce(0) { $0 + $1.shapes.filter { !$0.isSpace }.count }
        return made(text.unicodeScalars.filter { !$0.properties.isWhitespace }.count < signs ? "" : text, text.isRightToLeft)
    }

    private func change(_ index: Int, _ edit: PageEdit) throws -> SavedFile.Change {
        guard let page = read(index), let shown = document.page(at: index), edit.goneLines.allSatisfy(page.lines.indices.contains),
              edit.pictureStarts.allSatisfy({ number, start in page.shown.lines.contains { $0.picture == number && hypot($0.start.x - start.x, $0.start.y - start.y) < 1 } }),
              edit.gonePictures.allSatisfy(page.instructions.pictures.indices.contains),
              edit.starts.allSatisfy({ page.shown.lines.indices.contains($0) && hypot(page.shown.lines[$0].start.x - $1.x, page.shown.lines[$0].start.y - $1.y) < 1 }) else { throw PDFProblem.cannotWrite }
        let pictures = edit.gonePictures.map { page.instructions.pictures[$0] }
        let lines = edit.goneLines.sorted().map { page.lines[$0] }, hidden = page.instructions.hidden(on: pictures), taken = Set(hidden.map(\.place))
        let words = try lines.flatMap { $0 } + hidden + page.instructions.copies(of: lines, in: page.shown.room).filter { !taken.contains($0.place) }
        let instructions = try page.instructions.without(words: words, pictures: pictures)
        let top = edit.added.isEmpty ? nil : try PageEditor.drawing(edit.added, box: shown.bounds(for: .mediaBox))
        let drawn = page.shown.lines.filter { $0.picture.map(edit.gonePictures.contains) ?? false }
        return SavedFile.Change(instructions: instructions, top: top, unused: page.instructions.unused(words: words, pictures: pictures),
                                numbers: page.instructions.numbers(of: words),
                                links: try PageLinks(page.instructions, lines: lines, pictures: pictures, drawn: drawn.map(\.forLinks), new: edit.added.map(\.forLinks)).changes(in: file, page: index))
    }

    /// The new lines as a PDF of their own. The system shapes Dhivehi and Arabic, and puts the letters in the file.
    private static func drawing(_ lines: [EditLine], box: CGRect) throws -> SavedFile {
        let data = NSMutableData()
        var box = box
        guard let consumer = CGDataConsumer(data: data), let context = CGContext(consumer: consumer, mediaBox: &box, nil) else { throw PDFProblem.cannotWrite }
        context.beginPDFPage(nil)
        for line in lines {
            context.saveGState()
            context.translateBy(x: line.start.x, y: line.start.y)
            context.rotate(by: CGFloat(line.turn) * .pi / 180)
            context.textMatrix = .identity
            context.textPosition = .zero
            CTLineDraw(EditLine.shaped(line.text, face: line.face, size: line.size, color: line.color, leftwards: line.isLeftwards), context)
            context.restoreGState()
        }
        context.endPDFPage()
        context.closePDF()
        return try SavedFile(data as Data)
    }

    /// A PDF with only this page, as it looks after the changes.
    func preview(_ index: Int, _ edit: PageEdit) throws -> PDFDocument {
        try lock.withLock {
            let change = try change(index, edit)
            // Or the person would only hear of it at Done.
            guard change.numbers.isEmpty || canChangeStructure else { throw PDFProblem.cannotWrite }
            return try PDFWork.open(file.with([index: change], only: index))
        }
    }

    /// The whole PDF with all changes, and with the password and limits of `original`.
    func finished(_ edits: [Int: PageEdit], like original: PDFDocument) throws -> Data {
        try lock.withLock {
            var changes: [Int: SavedFile.Change] = [:]
            for (index, edit) in edits where !edit.isEmpty { changes[index] = try change(index, edit) }
            let data = try file.with(changes)
            return original.isEncrypted ? try PDFWork.write(PDFWork.open(data), like: original) : data
        }
    }
}
