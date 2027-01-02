import CoreGraphics
import Foundation

/// Takes the links off words and pictures that go, because they would still lead to the old address. A link that is also on
/// something else gets smaller. One whose words or address are in the changed line as before goes with them.
///
/// Only links are looked at: comments and form fields are never taken out. The shared app has the same rules, in
/// `page_links.dart`.
struct PageLinks {
    typealias Words = PageInstructions.Words

    /// A line with known words, for one that takes the place of others and for one that was a picture.
    struct NewLine {
        var text: String
        var box: CGRect
        /// Where a part of its text is.
        var place: (Range<String.Index>) -> CGRect
    }

    private var goneLetters: [CGRect] = [], stayingLetters: [CGRect] = [], gonePictures: [CGRect] = [], stayingPictures: [CGRect] = []
    private let goneLines: [[Words]], newLines: [NewLine]
    /// The words of lines that were pictures, with their places.
    private let drawnWords: [(text: String, box: CGRect)]

    /// `drawn` are the lines among the pictures that go.
    init(_ page: PageInstructions, lines: [[Words]], pictures: [PageInstructions.Picture], drawn: [NewLine] = [], new: [NewLine]) {
        (goneLines, newLines) = (lines, new)
        drawnWords = drawn.flatMap { line in line.text.split(whereSeparator: \.isWhitespace).map { (String($0), line.place($0.startIndex..<$0.endIndex)) } }
        let gone = Set(lines.joined().map(\.place.lowerBound)), written = page.writtenWords, goneNumbers = Set(pictures.map(\.place.lowerBound))
        for (index, piece) in page.words.enumerated() where piece.isSeen && !written.contains(index) {
            if gone.contains(piece.place.lowerBound) { continue }
            stayingLetters += PageLinks.boxes(piece)
        }
        for piece in lines.joined() { goneLetters += PageLinks.boxes(piece) }
        for word in drawnWords { goneLetters += Array(repeating: word.box, count: word.text.count) }
        for picture in page.pictures {
            let box = CGRect(x: 0, y: 0, width: 1, height: 1).applying(picture.matrix)
            if goneNumbers.contains(picture.place.lowerBound) { gonePictures.append(box) } else { stayingPictures.append(box) }
        }
        stayingPictures += page.drawings
    }

    /// A part of the area of a link. It has points when they are in the file, for a link on several lines.
    private struct Quad: Equatable {
        var box: CGRect
        var points: [PDFItem]?
    }

    /// The links of the page that change, by their places in its list. Nil for those that go.
    func changes(in file: SavedFile, page: Int) throws -> [Int: PDFItem?] {
        var changes: [Int: PDFItem?] = [:], looked = 0
        for (index, item) in try file.annotations(of: page).enumerated() {
            guard var link = try file.follow(item)?.map, link["Subtype"] == .name("Link") else { continue }
            let quads = try quads(of: link, in: file)
            guard !quads.isEmpty else { continue }
            // Far more than on any page. A small file could otherwise keep the app busy for hours.
            looked += quads.count * (goneLetters.count + stayingLetters.count + stayingPictures.count + 1)
            guard looked < 50_000_000 else { throw PDFReader.Damaged() }
            guard let now = try changed(link, quads, file) else { continue }
            guard !now.isEmpty else { changes[index] = .some(nil); continue }
            let area = PageLinks.around(now.map(\.box))
            link["Rect"] = .list([area.minX, area.minY, area.maxX, area.maxY].map { .word(String(format: "%.3f", locale: Locale(identifier: "en_US_POSIX"), Double($0))) })
            let points = now.compactMap(\.points)
            link["QuadPoints"] = points.count == now.count ? .list(points.flatMap { $0 }) : nil
            changes[index] = .map(link)
        }
        return changes
    }

    private func quads(of link: [String: PDFItem], in file: SavedFile) throws -> [Quad] {
        func numbers(_ key: String) throws -> [CGFloat]? {
            guard let list = try file.follow(link[key])?.list else { return nil }
            let numbers = try list.compactMap { try file.follow($0)?.number }.filter(\.isFinite).map { CGFloat($0) }
            return numbers.count == list.count ? numbers : nil
        }
        func box(_ points: ArraySlice<CGFloat>) -> CGRect {
            let points = Array(points), xs = stride(from: 0, to: points.count, by: 2).map { points[$0] }, ys = stride(from: 1, to: points.count, by: 2).map { points[$0] }
            return CGRect(x: xs.min()!, y: ys.min()!, width: xs.max()! - xs.min()!, height: ys.max()! - ys.min()!)
        }
        guard let rect = try numbers("Rect"), rect.count == 4 else { return [] }
        let whole = box(rect[...])
        guard let points = try numbers("QuadPoints"), !points.isEmpty, points.count % 8 == 0, let raw = try file.follow(link["QuadPoints"])?.list else { return [Quad(box: whole)] }
        let quads = stride(from: 0, to: points.count, by: 8).map { Quad(box: box(points[$0..<($0 + 8)]), points: Array(raw[$0..<($0 + 8)])) }
        // Programs don't look at them when one is outside the area.
        return quads.allSatisfy { whole.insetBy(dx: -2, dy: -2).contains($0.box) } ? quads : [Quad(box: whole)]
    }

    /// Where the link is after the change. Empty when it goes, and nil when it stays as it is.
    private func changed(_ link: [String: PDFItem], _ quads: [Quad], _ file: SavedFile) throws -> [Quad]? {
        func holds(_ box: CGRect) -> Bool { quads.contains { PageLinks.isOver($0.box, box) } }
        let gone = goneLetters.filter(holds).count
        let hasGonePicture = gonePictures.contains { box in quads.contains { PageLinks.shared(box, $0.box) > 0.5 } }
        guard gone > 0 || hasGonePicture || gonePictures.contains(where: { box in quads.allSatisfy { PageLinks.shared($0.box, box) > 0.5 } }) else { return nil }
        let staying = stayingLetters.filter(holds)
        // Not the background of the page.
        let pictures = stayingPictures.filter { box in quads.contains { PageLinks.shared(box, $0.box) > 0.5 } }
        // An area is often a little too large, and reaches into the next word.
        if !pictures.isEmpty || staying.count * 10 > gone + staying.count {
            if !hasGonePicture, gone * 10 <= gone + staying.count { return nil }
            return PageLinks.cut(quads, staying + pictures)
        }
        guard gone > 0 else { return [] }

        let lines = goneLines.filter { $0.contains { PageLinks.boxes($0).contains(where: holds) } }
        let drawn = drawnWords.filter { holds($0.box) }
        let places = lines.joined().flatMap { PageLinks.boxes($0) } + drawn.map(\.box)
        guard !places.isEmpty else { return [] }
        let old = PageLinks.around(places)
        guard let line = newLines.filter({ PageLinks.area($0.box, old) > 0 }).max(by: { PageLinks.area($0.box, old) < PageLinks.area($1.box, old) }) else { return [] }
        let action = try file.follow(link["A"])?.map
        // It leads to another place in this file, and that is still there.
        if action?["S"] == .name("GoTo") || action == nil && link["Dest"] != nil { return nil }
        var wanted = [(lines.map { line in
            PageInstructions.text(of: line.map { piece in
                var piece = piece
                piece.shapes = piece.shapes.filter { PageLinks.box($0, of: piece).map(holds) ?? false }
                return piece
            })?.text ?? ""
        } + drawn.map(\.text)).joined(separator: " ")]
        if case .string(let address)? = try file.follow(action?["URI"]) { wanted.append(PageLinks.plain(String(decoding: address, as: UTF8.self))) }
        for words in wanted { if let box = PageLinks.place(of: words, in: line) { return [Quad(box: box)] } }
        return []
    }

    /// The quads that hold something in `staying`, or else the area around that.
    private static func cut(_ quads: [Quad], _ staying: [CGRect]) -> [Quad]? {
        let kept = quads.filter { quad in staying.contains { isOver(quad.box, $0) || shared($0, quad.box) > 0.5 } }
        if quads.count > 1, !kept.isEmpty { return kept.count < quads.count ? kept : nil }
        let area = around(staying).insetBy(dx: -1, dy: -1).intersection(around(quads.map(\.box)))
        return area.isNull ? [] : [Quad(box: area)]
    }

    /// Where the line says `words`, as whole words and not as a part of a longer address.
    private static func place(of words: String, in line: NewLine) -> CGRect? {
        let parts = words.split(whereSeparator: \.isWhitespace).map { NSRegularExpression.escapedPattern(for: String($0)) }
        guard !parts.isEmpty else { return nil }
        let pattern = #"(?<![\p{L}\p{N}\p{M}@/_.%+=&?#~-])(?:https?://|mailto:)?"# + parts.joined(separator: #"\s*"#)
            + #"(?!/?[\p{L}\p{N}\p{M}@_%+=&#~-]|[.:?][\p{L}\p{N}])"#
        guard let search = try? NSRegularExpression(pattern: pattern, options: .caseInsensitive),
              let match = search.firstMatch(in: line.text, range: NSRange(line.text.startIndex..., in: line.text)), let range = Range(match.range, in: line.text) else { return nil }
        return line.place(range)
    }

    /// An address as people write it in a text.
    private static func plain(_ address: String) -> String {
        var text = address
        for start in ["https://", "http://", "mailto:"] where text.lowercased().hasPrefix(start) { text = String(text.dropFirst(start.count)) }
        return text.hasSuffix("/") ? String(text.dropLast()) : text
    }

    // MARK: Places

    /// Around each letter that can be seen.
    private static func boxes(_ piece: Words) -> [CGRect] {
        if piece.shapes.isEmpty || piece.turn == nil {
            guard !piece.isBlank, let end = piece.end else { return [] }
            return [CGRect(x: min(piece.start.x, end.x), y: min(piece.start.y, end.y), width: abs(end.x - piece.start.x), height: max(piece.size * 0.7, abs(end.y - piece.start.y)))]
        }
        return piece.shapes.compactMap { box($0, of: piece) }
    }

    private static func box(_ shape: LineText.Shape, of piece: Words) -> CGRect? {
        guard let turn = piece.turn, !shape.isSpace, !shape.isMark, shape.to > shape.from else { return nil }
        func point(_ along: CGFloat, _ up: CGFloat) -> CGPoint {
            let way = [(along, up), (-up, along), (-along, -up), (up, -along)][Int(turn) / 90]
            return CGPoint(x: piece.start.x + way.0, y: piece.start.y + way.1)
        }
        let one = point(shape.from, 0), other = point(shape.to, piece.size * 0.7)
        return CGRect(x: min(one.x, other.x), y: min(one.y, other.y), width: abs(one.x - other.x), height: abs(one.y - other.y))
    }

    /// Whether the middle of `box` is in `area`.
    private static func isOver(_ area: CGRect, _ box: CGRect) -> Bool {
        box.midX >= area.minX && box.midX <= area.maxX && box.midY >= area.minY && box.midY <= area.maxY
    }

    private static func area(_ one: CGRect, _ other: CGRect) -> CGFloat {
        max(0, min(one.maxX, other.maxX) - max(one.minX, other.minX)) * max(0, min(one.maxY, other.maxY) - max(one.minY, other.minY))
    }

    /// How much of `box` is in the area, from 0 to 1.
    private static func shared(_ box: CGRect, _ other: CGRect) -> CGFloat {
        let size = box.width * box.height
        return size == 0 ? 0 : area(box, other) / size
    }

    private static func around(_ boxes: [CGRect]) -> CGRect { boxes.dropFirst().reduce(boxes[0]) { $0.union($1) } }
}
