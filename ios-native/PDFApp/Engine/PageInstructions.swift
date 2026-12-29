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
        fileprivate var isKnown: Bool
        /// The marked parts of the page that these words are in.
        fileprivate var parts: [Part]
        fileprivate var instead: String?
        /// Whether it can go without moving text that stays: the width must be known if more text follows right behind it.
        var canGo: Bool { instead != nil }
        fileprivate func isSame(as other: Words) -> Bool {
            isBold == other.isBold && isSerif == other.isSerif && hypot(start.x - other.start.x, start.y - other.start.y) < 0.01 && abs(size - other.size) < 0.01
        }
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
    }

    let bytes: [UInt8]
    private(set) var words: [Words] = []
    private(set) var pictures: [Picture] = []
    /// Where the page uses what is said about its parts under a name.
    private var named: [Part] = []
    /// How many times the state of the page was kept and never given back, and the other way round.
    private var left = 0, missing = 0
    private let resources: Resources

    init(_ file: SavedFile, page: Int) throws {
        try self.init(file.instructions(of: page), Resources(file: file, items: try file.inherited("Resources", page: page)?.map ?? [:]))
    }

    private init(_ bytes: [UInt8], _ resources: Resources) throws {
        self.bytes = bytes
        self.resources = resources
        try read()
    }

    /// The instructions without some words and pictures. Whatever is drawn after them starts afresh.
    func without(words gone: [Words], pictures gonePictures: [Picture] = []) throws -> [UInt8] {
        var changes: [(place: Range<Int>, text: String)] = gonePictures.map { ($0.place, "") }
        for piece in gone {
            guard let instead = piece.instead else { throw PDFReader.Damaged() }
            changes.append((piece.place, instead))
        }
        for part in PageInstructions.spoken(gone) {
            var reader = PDFReader(bytes, at: part.place.lowerBound)
            let tag = try reader.value(refs: false)
            var about = try part.name.map { resources.facts($0) } ?? reader.value(refs: false).map ?? [:]
            // References can't stand here.
            about = about.filter { !PDFItem.words.contains($0.key) && !$0.value.hasRefs }
            changes.append((part.place, "\(tag.written) \(PDFItem.map(about).written) BDC"))
        }
        var result = bytes
        for change in changes.sorted(by: { $0.place.lowerBound > $1.place.lowerBound }) {
            result.replaceSubrange(change.place, with: Data(bytesOf: " \(change.text) "))
        }
        // Better no change than one that moves other words.
        let after = try PageInstructions(result, resources)
        let places = Set(gone.map(\.place)), kept = words.filter { !places.contains($0.place) }, keptPictures = pictures.filter { !gonePictures.contains($0) }
        guard after.words.count == kept.count, zip(after.words, kept).allSatisfy({ $0.isSame(as: $1) }),
              after.pictures.map(\.matrix) == keptPictures.map(\.matrix) else { throw PDFReader.Damaged() }
        return Array((String(repeating: "q ", count: missing + 1) + "\n").utf8) + result + Array(("\n" + String(repeating: "Q ", count: left + 1)).utf8)
    }

    /// The parts that say something about these words.
    private static func spoken(_ gone: [Words]) -> [Part] {
        var seen = Set<Range<Int>>()
        return gone.flatMap(\.parts).filter { $0.hasWords && seen.insert($0.place).inserted }
    }

    /// Recognised words that lie on these pictures. They mean nothing without them.
    func hidden(on gone: [Picture]) -> [Words] {
        let boxes = gone.map { CGRect(x: 0, y: 0, width: 1, height: 1).applying($0.matrix) }
        return words.filter { piece in
            guard piece.isHidden else { return false }
            let end = piece.end ?? piece.start, middle = CGPoint(x: (piece.start.x + end.x) / 2, y: (piece.start.y + end.y) / 2)
            return boxes.contains { $0.contains(middle) }
        }
    }

    /// The names of pictures and facts that the page doesn't use once these ones are gone.
    func unused(words gone: [Words], pictures gonePictures: [Picture]) -> [String: Set<String>] {
        let spoken = PageInstructions.spoken(gone), places = Set(spoken.map(\.place))
        return ["XObject": Set(gonePictures.map(\.name)).subtracting(pictures.filter { !gonePictures.contains($0) }.map(\.name)),
                "Properties": Set(spoken.compactMap(\.name)).subtracting(named.filter { !places.contains($0.place) }.compactMap(\.name))].filter { !$0.value.isEmpty }
    }

    /// The names that the page uses.
    var used: [String: Set<String>] { ["XObject": Set(pictures.map(\.name)), "Properties": Set(named.compactMap(\.name))] }

    /// The numbers by which the structure of the file knows the parts with these words.
    func numbers(of gone: [Words]) -> Set<Int> { Set(gone.flatMap(\.parts).compactMap(\.number)) }

    /// Words that stand in one line, from left to right as they are read. Slanted and mirrored words are left out.
    func lines() -> [[Words]] {
        var lines: [[Words]] = []
        for turn in [CGFloat(0), 90, 180, 270] {
            func along(_ point: CGPoint) -> CGFloat { [point.x, point.y, -point.x, -point.y][Int(turn) / 90] }
            func across(_ point: CGPoint) -> CGFloat { [point.y, -point.x, -point.y, point.x][Int(turn) / 90] }
            var found: [(words: [Words], end: CGFloat, across: CGFloat, size: CGFloat)] = []
            for piece in words.filter({ $0.isSeen && $0.turn == turn && (0.5..<2000).contains($0.size) }).sorted(by: { along($0.start) < along($1.start) }) {
                let start = along(piece.start), end = piece.end.map(along) ?? start
                if let place = found.firstIndex(where: { line in
                    let size = min(line.size, piece.size)
                    // Letters that nobody can read stay apart, or they would go without a word.
                    return line.words[0].isKnown == piece.isKnown && abs(line.across - across(piece.start)) < size * 0.35 && start - line.end < size * 1.2
                }) {
                    found[place].words.append(piece)
                    found[place].end = max(found[place].end, end)
                    found[place].size = max(found[place].size, piece.size)
                } else { found.append(([piece], end, across(piece.start), piece.size)) }
            }
            // Without its width, nobody knows which words belong to a piece when others stand beside it.
            lines += found.filter { line in
                line.words.allSatisfy { $0.end != nil }
                    || line.words.count == 1 && found.filter { abs($0.across - line.across) < line.size * 0.35 }.count == 1
            }.map(\.words)
        }
        return lines
    }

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

    private mutating func read() throws {
        var reader = PDFReader(bytes), state = State(), kept: [State] = []
        // Some pages are made to fill the memory.
        reader.most = 2_000_000
        var text = CGAffineTransform.identity, line = CGAffineTransform.identity
        var items: [PDFItem] = [], first: Int?
        /// The last piece whose width isn't known, until the place of the next one is set.
        var unsure: Int?
        var parts: [Part?] = []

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
            func write(_ pieces: [PDFItem], before: String = "") {
                let font = resources.font(state.font)
                var width: CGFloat? = 0, isBlank = true
                for part in pieces {
                    if case .string(let codes) = part {
                        guard let font, let letters = font.letters(codes) else {
                            (width, isBlank) = (nil, false)
                            break
                        }
                        for letter in letters {
                            isBlank = isBlank && letter.isSpace
                            width! += (letter.width * state.size + state.letterGap + (letter.isSpace ? state.wordGap : 0)) * state.stretch
                        }
                    } else if let number = part.number { width! -= CGFloat(number) / 1000 * state.size * state.stretch }
                }
                let isFollowing = unsure != nil
                let whole = CGAffineTransform(a: state.size * state.stretch, b: 0, c: 0, d: state.size, tx: 0, ty: state.rise)
                    .concatenating(text).concatenating(state.page)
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
                                       isSerif: font?.isSerif ?? false, isBold: font?.isBold ?? false, isBlank: isBlank, color: state.shownColor,
                                       isSeen: state.mode < 3 && state.strength > 0, isHidden: state.mode == 3 || state.strength == 0,
                                       isKnown: font?.isKnown ?? false, parts: parts.compactMap { $0 }, instead: instead))
                }
                if let width { text = CGAffineTransform(translationX: width, y: 0).concatenating(text) } else if !isFollowing, !words.isEmpty { unsure = words.count - 1 }
                // More text right behind it would move.
                if isFollowing, let unsure { words[unsure].instead = nil }
            }

            switch name {
            case "q": kept.append(state)
            case "Q": if let last = kept.popLast() { state = last } else { missing += 1 }
            case "BMC": parts.append(nil)
            case "BDC":
                let name = items.last?.name, about = name.map { resources.facts($0) } ?? items.last?.map ?? [:]
                let part = Part(place: place, number: about["MCID"]?.int, name: name, hasWords: PDFItem.words.contains { about[$0] != nil })
                if name != nil { named.append(part) }
                parts.append(part.number == nil && !part.hasWords ? nil : part)
            case "EMC": _ = parts.popLast()
            case "cm": if let matrix = matrix() { state.page = matrix.concatenating(state.page) }
            case "BT": goTo(.identity)
            case "Tf":
                if case .name(let font)? = items.first, let size = numbers.last { (state.font, state.size) = (font, size) }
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
            case "Tj": write(items)
            case "TJ": write(items.first?.list ?? [])
            case "'":
                down(0, -state.leading)
                write(items, before: "T*")
            case "\"":
                if numbers.count == 2 { (state.wordGap, state.letterGap) = (numbers[0], numbers[1]) }
                down(0, -state.leading)
                write(items.suffix(1), before: "\(PageInstructions.text(state.wordGap)) Tw \(PageInstructions.text(state.letterGap)) Tc T*")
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
                if case .name(let name)? = items.first, resources.isPicture(name) { pictures.append(Picture(place: place, matrix: state.page, name: name)) }
            case "BI": try skipPicture(&reader)
            default: break
            }
            guard parts.count <= 200, kept.count <= 10_000, words.count <= 20_000 else { throw PDFReader.Damaged() }
            items = []
            first = nil
        }
        left = kept.count
    }

    private static func turn(_ matrix: CGAffineTransform) -> CGFloat? {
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
private final class Resources {
    private let file: SavedFile
    private let items: [String: PDFItem]
    private var fonts: [String: PageFont?] = [:]

    init(file: SavedFile, items: [String: PDFItem]) {
        self.file = file
        self.items = items
    }

    private func item(_ kind: String, _ name: String) -> PDFItem? {
        guard let group = try? file.follow(items[kind])?.map else { return nil }
        return group[name]
    }

    func isPicture(_ name: String) -> Bool { (try? file.follow(item("XObject", name))?.map?["Subtype"]) == .name("Image") }

    /// What the file says about a part of the page.
    func facts(_ name: String) -> [String: PDFItem] { (try? file.follow(item("Properties", name)))?.map ?? [:] }

    func font(_ name: String) -> PageFont? {
        if let known = fonts[name] { return known }
        let map = name.hasPrefix("ref ") ? Int(name.dropFirst(4)).flatMap { try? file.object($0).map } : try? file.follow(item("Font", name))?.map
        let font = map.flatMap { try? PageFont(file, $0) }
        fonts[name] = .some(font)
        return font
    }

    func parts(ofColors name: String) -> Int? {
        let plain = ["DeviceGray": 1, "DeviceRGB": 3, "DeviceCMYK": 4]
        if let count = plain[name] { return count }
        guard let space = try? file.follow(item("ColorSpace", name)) else { return nil }
        if let name = space.name { return plain[name] }
        switch space.list?.first?.name {
        case "CalGray"?: return 1
        case "CalRGB"?: return 3
        case "ICCBased"?: return (try? file.follow(space.list?.last))?.map?["N"]?.int
        default: return nil
        }
    }

    func state(_ name: String) -> [String: PDFItem]? { try? file.follow(item("ExtGState", name))?.map }

    /// A graphics state can set a font too. It is rare.
    func font(of state: [String: PDFItem]) -> (String, CGFloat)? {
        guard let list = try? file.follow(state["Font"])?.list, list.count == 2,
              case .ref(let number) = list[0], let size = list[1].number else { return nil }
        return ("ref \(number)", CGFloat(size))
    }
}

/// How wide the letters of a font are, in parts of its size.
private struct PageFont {
    let isSerif: Bool, isBold: Bool, isKnown: Bool
    private var widths: [Int: CGFloat] = [:]
    private var usual: CGFloat?
    private var isWide = false

    init(_ file: SavedFile, _ map: [String: PDFItem]) throws {
        let inner = try file.follow(try file.follow(map["DescendantFonts"])?.list?.first)?.map
        let name = (map["BaseFont"]?.name ?? "").lowercased()
        // Many files leave these marks out, so the name counts too. For bold, the marks can't be trusted.
        let marks = try file.follow(file.follow((inner ?? map)["FontDescriptor"])?.map?["Flags"])?.int ?? 0
        // Numbers of two bytes mean nothing without a list of letters.
        isKnown = inner == nil || map["ToUnicode"] != nil
        isBold = ["bold", "black", "heavy", "demi"].contains(where: name.contains)
        isSerif = !["sans", "arial", "helvetica"].contains(where: name.contains)
            && (marks & 2 != 0 || ["serif", "times", "georgia", "garamond", "cambria", "palatino", "roman"].contains(where: name.contains))
        func number(_ item: PDFItem?) throws -> CGFloat? { try file.follow(item)?.number.map { CGFloat($0) } }
        if map["Subtype"] == .name("Type0") {
            // Only the plain way of numbering letters, two bytes for each. Nearly all files use it.
            guard map["Encoding"] == .name("Identity-H"), let inner else { throw PDFReader.Damaged() }
            isWide = true
            usual = (try number(inner["DW"]) ?? 1000) / 1000
            let list = try file.follow(inner["W"])?.list ?? []
            var at = 0
            while at + 1 < list.count {
                guard let first = list[at].int else { throw PDFReader.Damaged() }
                if let each = try file.follow(list[at + 1])?.list {
                    guard (0..<65536).contains(first), each.count <= 65536 else { throw PDFReader.Damaged() }
                    for (index, width) in each.enumerated() { widths[first + index] = CGFloat(width.number ?? 0) / 1000 }
                    at += 2
                } else {
                    guard at + 2 < list.count, let last = list[at + 1].int, let width = list[at + 2].number, first >= 0, last >= first, last < 65536 else { throw PDFReader.Damaged() }
                    for code in first...last { widths[code] = CGFloat(width) / 1000 }
                    at += 3
                }
            }
        } else {
            var scale: CGFloat = 0.001
            if map["Subtype"] == .name("Type3") { scale = CGFloat(try file.follow(map["FontMatrix"])?.list?.first?.number ?? 0.001) }
            guard let list = try file.follow(map["Widths"])?.list, let first = try file.follow(map["FirstChar"])?.int, (0..<256).contains(first) else { throw PDFReader.Damaged() }
            for (index, width) in list.enumerated() { widths[first + index] = (try number(width) ?? 0) * scale }
            usual = (try number(try file.follow(map["FontDescriptor"])?.map?["MissingWidth"]) ?? 0) * scale
        }
    }

    func letters(_ codes: Data) -> [(width: CGFloat, isSpace: Bool)]? {
        let codes = [UInt8](codes)
        guard isWide else { return codes.map { (widths[Int($0)] ?? usual ?? 0, $0 == 32) } }
        guard codes.count % 2 == 0 else { return nil }
        return stride(from: 0, to: codes.count, by: 2).map { (widths[Int(codes[$0]) << 8 | Int(codes[$0 + 1])] ?? usual ?? 1, false) }
    }
}
