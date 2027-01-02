import Foundation

/// A value in a PDF. Numbers, names, strings and words are kept as the text that is in the file.
indirect enum PDFItem: Hashable {
    case word(String)
    case name(String)
    case string(Data)
    case list([PDFItem])
    case map([String: PDFItem])
    case ref(Int)

    /// Nil also for "nan" and "inf", which Swift takes for numbers and a PDF doesn't know.
    var number: Double? { if case .word(let text) = self { return Double(text).flatMap { $0.isFinite ? $0 : nil } } else { return nil } }
    var int: Int? { number.flatMap { Int(exactly: $0) } }
    var name: String? { if case .name(let name) = self { return name } else { return nil } }
    var list: [PDFItem]? { if case .list(let list) = self { return list } else { return nil } }
    var map: [String: PDFItem]? { if case .map(let map) = self { return map } else { return nil } }

    /// What a string says, in the ways in which files write texts.
    var text: String? {
        guard case .string(let data) = self else { return nil }
        if data.starts(with: [0xFE, 0xFF]) { return String(data: data.dropFirst(2), encoding: .utf16BigEndian) }
        if data.starts(with: [0xEF, 0xBB, 0xBF]) { return String(data: data.dropFirst(3), encoding: .utf8) }
        // The other signs of this way of writing are not worth a list here.
        guard data.allSatisfy({ (0x20...0x7E).contains($0) || $0 > 0xA0 && $0 != 0xAD }) else { return nil }
        return String(data: data, encoding: .isoLatin1)
    }

    /// The same for a few letters. Longer ones stay unread, because many places can share one that is very long.
    var shortText: String? { if case .string(let data) = self, data.count <= 64 { return text } else { return nil } }

    /// Where a file keeps words for screen readers.
    static let words = ["ActualText", "Alt", "E", "T"]

    var hasRefs: Bool {
        switch self {
        case .ref: return true
        case .list(let list): return list.contains(where: \.hasRefs)
        case .map(let map): return map.values.contains(where: \.hasRefs)
        default: return false
        }
    }

    /// As it stands in a file.
    var written: String {
        switch self {
        case .word(let text): return text
        case .name(let name): return "/" + name
        case .string(let data): return "<" + data.map { String(format: "%02x", $0) }.joined() + ">"
        case .list(let list): return "[" + list.map(\.written).joined(separator: " ") + "]"
        case .map(let map): return "<<" + map.sorted { $0.key < $1.key }.map { "/\($0.key) \($0.value.written)" }.joined(separator: " ") + ">>"
        case .ref(let number): return "\(number) 0 R"
        }
    }
}

extension Data {
    /// One byte for each letter, as names in a PDF can have any byte.
    init(bytesOf text: String) { self.init(text.unicodeScalars.map { UInt8(truncatingIfNeeded: $0.value) }) }
}

/// Reads values and words, from a file or from the instructions that draw a page.
struct PDFReader {
    let bytes: [UInt8]
    var at: Int
    /// The references that were read, and where they stand.
    private(set) var refs: [(place: Range<Int>, number: Int)] = []
    /// How many more values may be read.
    var most = Int.max

    struct Damaged: Error {}

    init(_ bytes: [UInt8], at: Int = 0) {
        self.bytes = bytes
        self.at = at
    }

    static func isSpace(_ byte: UInt8) -> Bool { byte == 0x20 || (0x09...0x0d).contains(byte) && byte != 0x0b || byte == 0 }
    private static func isDelimiter(_ byte: UInt8) -> Bool { "()<>[]{}/%".utf8.contains(byte) }

    /// The next byte that means something, or nil at the end.
    mutating func peek() -> UInt8? {
        while at < bytes.count {
            if bytes[at] == 0x25 {
                while at < bytes.count, bytes[at] != 0x0a, bytes[at] != 0x0d { at += 1 }
            } else if PDFReader.isSpace(bytes[at]) { at += 1 } else { return bytes[at] }
        }
        return nil
    }

    /// A number or a word such as `stream`.
    mutating func word() throws -> String {
        guard peek() != nil else { throw Damaged() }
        let start = at
        while at < bytes.count, !PDFReader.isSpace(bytes[at]), !PDFReader.isDelimiter(bytes[at]) { at += 1 }
        guard at > start else { throw Damaged() }
        return String(decoding: bytes[start..<at], as: UTF8.self)
    }

    mutating func integer() throws -> Int {
        guard let number = Int(try word()) else { throw Damaged() }
        return number
    }

    /// `refs`: a file has references such as `4 0 R`. The instructions of a page have none.
    mutating func value(refs: Bool = true, depth: Int = 0) throws -> PDFItem {
        // A damaged file could nest without end.
        most -= 1
        guard let first = peek(), depth < 100, most > 0 else { throw Damaged() }
        switch first {
        case UInt8(ascii: "/"): return .name(try name())
        case UInt8(ascii: "("): return .string(try plainString())
        case UInt8(ascii: "["):
            at += 1
            var list: [PDFItem] = []
            while let next = peek(), next != UInt8(ascii: "]") { list.append(try value(refs: refs, depth: depth + 1)) }
            guard at < bytes.count else { throw Damaged() }
            at += 1
            return .list(list)
        case UInt8(ascii: "<") where at + 1 < bytes.count && bytes[at + 1] == UInt8(ascii: "<"):
            at += 2
            var map: [String: PDFItem] = [:]
            while let next = peek(), next != UInt8(ascii: ">") {
                let key = try name()
                map[key] = try value(refs: refs, depth: depth + 1)
            }
            guard at + 1 < bytes.count, bytes[at + 1] == UInt8(ascii: ">") else { throw Damaged() }
            at += 2
            return .map(map)
        case UInt8(ascii: "<"): return .string(try hexString())
        default:
            let start = at, text = try word()
            guard refs, let number = Int(text), number > 0 else { return .word(text) }
            let after = at
            if peek() == UInt8(ascii: "0"), (try? word()) == "0", peek() == UInt8(ascii: "R"), (try? word()) == "R" {
                self.refs.append((start..<at, number))
                return .ref(number)
            }
            at = after
            return .word(text)
        }
    }

    private mutating func name() throws -> String {
        guard peek() == UInt8(ascii: "/") else { throw Damaged() }
        at += 1
        let start = at
        while at < bytes.count, !PDFReader.isSpace(bytes[at]), !PDFReader.isDelimiter(bytes[at]) { at += 1 }
        return String(String.UnicodeScalarView(bytes[start..<at].map { UnicodeScalar($0) }))
    }

    private mutating func plainString() throws -> Data {
        at += 1
        var result = Data(), depth = 1
        while at < bytes.count {
            let byte = bytes[at]
            at += 1
            switch byte {
            case UInt8(ascii: "("): depth += 1
            case UInt8(ascii: ")"):
                depth -= 1
                if depth == 0 { return result }
            case UInt8(ascii: "\\"):
                guard at < bytes.count else { throw Damaged() }
                let next = bytes[at]
                at += 1
                switch next {
                case UInt8(ascii: "n"): result.append(0x0a)
                case UInt8(ascii: "r"): result.append(0x0d)
                case UInt8(ascii: "t"): result.append(0x09)
                case UInt8(ascii: "b"): result.append(0x08)
                case UInt8(ascii: "f"): result.append(0x0c)
                case 0x0a: break
                case 0x0d: if at < bytes.count, bytes[at] == 0x0a { at += 1 }
                case UInt8(ascii: "0")...UInt8(ascii: "7"):
                    var code = Int(next) - 48, digits = 1
                    while digits < 3, at < bytes.count, (48...55).contains(bytes[at]) {
                        code = code * 8 + Int(bytes[at]) - 48
                        at += 1
                        digits += 1
                    }
                    result.append(UInt8(truncatingIfNeeded: code))
                default: result.append(next)
                }
                continue
            default: break
            }
            result.append(byte)
        }
        throw Damaged()
    }

    private mutating func hexString() throws -> Data {
        at += 1
        var digits: [UInt8] = []
        while at < bytes.count, bytes[at] != UInt8(ascii: ">") {
            if let digit = Character(UnicodeScalar(bytes[at])).hexDigitValue { digits.append(UInt8(digit)) }
            at += 1
        }
        guard at < bytes.count else { throw Damaged() }
        at += 1
        if digits.count % 2 == 1 { digits.append(0) }
        return Data(stride(from: 0, to: digits.count, by: 2).map { digits[$0] << 4 | digits[$0 + 1] })
    }
}

/// A PDF as PDFKit writes it, taken apart so that the instructions of single pages can be exchanged.
///
/// PDFKit has no way to change what is on a page. But it always writes files in the same plain form, with one table of
/// objects and nothing packed, and without a password if none is asked for. This reads only that form and refuses
/// everything else, so give it what `PDFWork.write` made and never a file from somebody else.
struct SavedFile {
    typealias Damaged = PDFReader.Damaged

    private let bytes: [UInt8]
    private var starts: [Int: Int] = [:]
    private var ends: [Int: Int] = [:]
    private let trailer: [String: PDFItem]
    /// The object of each page, in order.
    private(set) var pages: [Int] = []

    init(_ data: Data) throws {
        bytes = [UInt8](data)
        let tail = String(decoding: bytes.suffix(64), as: UTF8.self)
        guard let mark = tail.range(of: "startxref", options: .backwards),
              let table = tail[mark.upperBound...].split(whereSeparator: \.isWhitespace).first.flatMap({ Int($0) }), bytes.indices.contains(table) else { throw Damaged() }
        var reader = PDFReader(bytes, at: table)
        guard try reader.word() == "xref" else { throw Damaged() }
        var word = try reader.word()
        while word != "trailer" {
            guard let first = Int(word) else { throw Damaged() }
            let count = try reader.integer()
            // A file can't have more objects than bytes.
            guard (0...bytes.count).contains(first), (0...bytes.count).contains(count) else { throw Damaged() }
            for number in first..<(first + count) {
                let start = try reader.integer(), round = try reader.integer()
                // PDFKit lists some objects that it never writes, such as for the structure, at zero.
                if try reader.word() == "n", start != 0 {
                    guard (1..<table).contains(start), round == 0 else { throw Damaged() }
                    starts[number] = start
                }
            }
            word = try reader.word()
        }
        guard let end = try reader.value().map else { throw Damaged() }
        // Another table or a password means that PDFKit didn't write this as it was asked to.
        guard end["Prev"] == nil, end["XRefStm"] == nil, end["Encrypt"] == nil, case .ref(let root)? = end["Root"] else { throw Damaged() }
        trailer = end
        let inOrder = starts.sorted { $0.value < $1.value }
        for (index, object) in inOrder.enumerated() { ends[object.key] = index + 1 < inOrder.count ? inOrder[index + 1].value : table }

        var found: [Int] = [], seen = Set<Int>()
        func look(_ number: Int, _ depth: Int = 0) throws {
            guard depth < 200, seen.insert(number).inserted, let node = try object(number).map else { throw Damaged() }
            guard let kids = try follow(node["Kids"])?.list else { found.append(number); return }
            for case .ref(let kid) in kids { try look(kid, depth + 1) }
        }
        guard case .ref(let first)? = try object(root).map?["Pages"] else { throw Damaged() }
        try look(first)
        pages = found
    }

    /// The object with this number. For a stream, its dictionary.
    func object(_ number: Int) throws -> PDFItem {
        var most = Int.max
        return try object(number, most: &most)
    }

    /// `most`: how many values it may have, and afterwards how many are left.
    func object(_ number: Int, most: inout Int) throws -> PDFItem {
        var reader = try self.reader(of: number)
        reader.most = most
        defer { most = reader.most }
        return try reader.value()
    }

    func follow(_ item: PDFItem?) throws -> PDFItem? {
        if case .ref(let number)? = item { return try object(number) }
        return item
    }

    private func reader(of number: Int) throws -> PDFReader {
        guard let start = starts[number] else { throw Damaged() }
        var reader = PDFReader(bytes, at: start)
        guard try reader.integer() == number, try reader.integer() == 0, try reader.word() == "obj" else { throw Damaged() }
        return reader
    }

    /// What a page has itself or gets from the groups that it is in.
    func inherited(_ key: String, page: Int) throws -> PDFItem? {
        var node = try object(pages[page]).map
        for _ in 0..<50 {
            if let value = try follow(node?[key]) { return value }
            guard let parent = node?["Parent"] else { return nil }
            node = try follow(parent)?.map
        }
        return nil
    }

    private func contents(of page: Int) throws -> [Int] {
        switch try object(pages[page]).map?["Contents"] {
        case .ref(let number)?:
            guard let list = try object(number).list else { return [number] }
            return list.compactMap { if case .ref(let part) = $0 { return part } else { return nil } }
        case .list(let list)?: return list.compactMap { if case .ref(let part) = $0 { return part } else { return nil } }
        default: return []
        }
    }

    /// The links, comments and fields of a page, as they stand in its list.
    func annotations(of page: Int) throws -> [PDFItem] { try follow(object(pages[page]).map?["Annots"])?.list ?? [] }

    /// The instructions that draw a page.
    func instructions(of page: Int) throws -> [UInt8] {
        try contents(of: page).reduce(into: []) { all, number in
            // Some files are made to fill the memory.
            let most = 32 << 20 - all.count
            guard most > 0 else { throw Damaged() }
            all += try stream(number, most: most)
            // One part may end in the middle of a line, but never in the middle of a word.
            all.append(0x0a)
        }
    }

    func stream(_ number: Int, most: Int) throws -> [UInt8] {
        var reader = try self.reader(of: number)
        guard let about = try reader.value().map, try reader.word() == "stream", let length = try follow(about["Length"])?.int else { throw Damaged() }
        if reader.at < bytes.count, bytes[reader.at] == 0x0d { reader.at += 1 }
        if reader.at < bytes.count, bytes[reader.at] == 0x0a { reader.at += 1 }
        guard length >= 0, length <= bytes.count - reader.at else { throw Damaged() }
        var data = Data(bytes[reader.at..<(reader.at + length)])
        let filter = try follow(about["Filter"])
        let filters = try filter?.list ?? filter.map { [$0] } ?? []
        guard about["DecodeParms"] == nil else { throw Damaged() }
        for filter in filters.prefix(4) {
            switch filter {
            case .name("FlateDecode"): data = try Packing.unpack(data, most: most)
            case .name("ASCII85Decode"): data = try SavedFile.letters85(data, most: most)
            default: throw Damaged()
            }
        }
        guard filters.count <= 4, data.count <= most else { throw Damaged() }
        return [UInt8](data)
    }

    /// Some programs write bytes as letters, five of them for four bytes. One letter can stand for four bytes too, so more
    /// than `most` is refused on the way.
    private static func letters85(_ data: Data, most: Int) throws -> Data {
        var result = Data(), group: [UInt32] = []
        func close(_ group: [UInt32]) throws {
            let sum = (group + [84, 84, 84, 84]).prefix(5).reduce(UInt64(0)) { $0 * 85 + UInt64($1) }
            guard group.count > 1, sum <= UInt32.max else { throw Damaged() }
            result += [24, 16, 8, 0].prefix(group.count - 1).map { UInt8(truncatingIfNeeded: sum >> $0) }
        }
        for byte in data where !PDFReader.isSpace(byte) {
            guard result.count <= most else { throw Damaged() }
            if byte == UInt8(ascii: "~") { break }
            if byte == UInt8(ascii: "z"), group.isEmpty { result += [0, 0, 0, 0]; continue }
            guard (33...117).contains(byte) else { throw Damaged() }
            group.append(UInt32(byte) - 33)
            if group.count == 5 {
                try close(group)
                group = []
            }
        }
        if !group.isEmpty { try close(group) }
        return result
    }

    /// What is new on a page.
    struct Change {
        var instructions: [UInt8]
        /// A file whose first page is drawn on top.
        var top: SavedFile?
        /// Names in the page's lists, such as those of pictures, that it doesn't need any more.
        var unused: [String: Set<String>] = [:]
        /// Parts of the page whose words the structure of the file must forget.
        var numbers = Set<Int>()
        /// Links that change, by their places in the page's list. Nil for those that go.
        var links: [Int: PDFItem?] = [:]
    }

    /// The whole file again, with changed pages. The old instructions are not in it any more.
    /// `only`: a file with nothing but this page.
    func with(_ changes: [Int: Change], only: Int? = nil) throws -> Data {
        var next = (starts.keys.max() ?? 0) + 1
        var new: [Int: Data] = [:]
        func add(_ data: Data) -> Int {
            new[next] = data
            next += 1
            return next - 1
        }
        func object(_ number: Int, _ item: PDFItem) -> Data { Data(bytesOf: "\(number) 0 obj\n\(item.written)\nendobj\n") }

        /// The lists of a page without what nothing needs any more.
        func cleaned(_ resources: [String: PDFItem], _ unused: [String: Set<String>], _ gone: [String: Set<PDFItem>]) throws -> [String: PDFItem] {
            var resources = resources
            for kind in Set(unused.keys).union(gone.keys) {
                guard let group = try follow(resources[kind])?.map else { continue }
                resources[kind] = .map(group.filter { !(unused[kind]?.contains($0.key) ?? false) && !(gone[kind]?.contains($0.value) ?? false) })
            }
            return resources
        }
        var unused: [Int: [String: Set<String>]] = [:]
        for (page, change) in changes where !change.unused.isEmpty {
            if let lists = try inherited("Resources", page: page)?.map, !drawsWithBorrowedLists(lists) { unused[page] = change.unused }
        }
        let gone = only == nil ? try notNeeded(unused) : [:]
        if !gone.isEmpty {
            // Pages can share their lists, or get them from the groups that they are in.
            var known: [Int: Int?] = [:]
            for number in try groups().union(pages) {
                guard var node = try self.object(number).map, let list = node["Resources"] else { continue }
                if case .ref(let shared) = list, let clean = known[shared] {
                    if let clean {
                        node["Resources"] = .ref(clean)
                        new[number] = object(number, .map(node))
                    }
                    continue
                }
                guard let old = try follow(list)?.map else { continue }
                let clean = try cleaned(old, [:], gone)
                let isSame = try !gone.keys.contains { try follow(old[$0]) != clean[$0] }
                if case .ref(let shared) = list {
                    let place = isSame ? nil : add(object(next, .map(clean)))
                    known[shared] = .some(place)
                    if let place { node["Resources"] = .ref(place) }
                }
                if isSame { continue }
                if case .ref = list {} else { node["Resources"] = .map(clean) }
                new[number] = object(number, .map(node))
            }
        }
        if only == nil {
            let parts = Dictionary(uniqueKeysWithValues: changes.filter { !$0.value.numbers.isEmpty }.map { (pages[$0.key], $0.value.numbers) })
            for (number, item) in try structure(without: parts) { new[number] = object(number, item) }
        }

        for (page, change) in changes.sorted(by: { $0.key < $1.key }) where only == nil || only == page {
            guard var about = try self.object(pages[page]).map else { throw Damaged() }
            var instructions = change.instructions
            var resources = try inherited("Resources", page: page)?.map ?? [:]
            resources = try cleaned(resources, unused[page] ?? [:], gone)
            // Programs keep a copy of the page here, and a small picture of it.
            about["PieceInfo"] = nil
            about["Thumb"] = nil
            if !change.links.isEmpty {
                var list = try annotations(of: page).map { Optional($0) }
                for (index, link) in change.links where list.indices.contains(index) {
                    // Something else can point to it, such as the structure for screen readers. Then it is empty.
                    if case .ref(let number)? = list[index] {
                        new[number] = object(number, link ?? .word("null"))
                        if link == nil { list[index] = nil }
                    } else { list[index] = link }
                }
                about["Annots"] = .list(list.compactMap { $0 })
            }
            if let top = change.top {
                // The other file's objects move behind the ones of this file.
                let shift = next
                for number in try top.reached(from: top.resourceRefs(page: 0)) { new[number + shift] = try top.moved(number, by: shift) }
                next = shift + (top.starts.keys.max() ?? 0) + 1
                let added = try top.inherited("Resources", page: 0)?.map ?? [:]
                let taken = try resources.values.flatMap { try follow($0)?.map.map { Array($0.keys) } ?? [] }
                var mark = 0
                while taken.contains(where: { $0.hasPrefix("E\(mark)x") }) { mark += 1 }
                var names = Set<String>()
                for (kind, group) in added {
                    guard let group = try top.follow(group)?.map else { continue }
                    var all = try follow(resources[kind])?.map ?? [:]
                    for (name, item) in group {
                        names.insert(name)
                        all["E\(mark)x\(name)"] = item.moved(by: shift)
                    }
                    resources[kind] = .map(all)
                }
                instructions += Array("\nq\n".utf8) + (try PageInstructions.renamed(top.instructions(of: 0), names) { "E\(mark)x\($0)" }) + Array("\nQ\n".utf8)
            }
            about["Resources"] = .ref(add(object(next, .map(resources))))
            let packed = Packing.pack(Data(instructions))
            about["Contents"] = .ref(add(Data("\(next) 0 obj\n<</Length \(packed.data.count)\(packed.isPacked ? " /Filter /FlateDecode" : "")>>\nstream\n".utf8)
                + packed.data + Data("\nendstream\nendobj\n".utf8)))
            new[pages[page]] = object(pages[page], .map(about))
        }

        if let only {
            // The groups that the page is in may hold what it needs, but not the other pages.
            var child = pages[only], node = try self.object(child).map
            while case .ref(let parent)? = node?["Parent"], new[parent] == nil {
                node = try self.object(parent).map
                var group = node ?? [:]
                group["Kids"] = .list([.ref(child)])
                group["Count"] = .word("1")
                new[parent] = object(parent, .map(group))
                child = parent
            }
            var root: [String: PDFItem] = ["Type": .name("Catalog"), "Pages": .ref(child)]
            // Fields need the form's fonts, and hidden layers stay hidden.
            let whole = try follow(trailer["Root"])?.map
            for key in ["AcroForm", "OCProperties"] { root[key] = whole?[key] }
            let first = add(object(next, .map(root)))
            let used = try reached(from: [first], new, without: Set(pages).subtracting([pages[only]]))
            return try written(used, new, next, ["Root": .ref(first)])
        }
        // Old instructions and pictures stay out, unless another page needs them.
        var ends = PDFReader([UInt8](Data(bytesOf: PDFItem.map(trailer).written)))
        _ = try ends.value()
        return try written(reached(from: ends.refs.map(\.number), new), new, next, trailer)
    }

    /// The groups that pages are in.
    private func groups() throws -> Set<Int> {
        var found = Set<Int>()
        for page in pages {
            var node = try object(page).map
            while case .ref(let parent)? = node?["Parent"], found.insert(parent).inserted { node = try object(parent).map }
        }
        return found
    }

    /// Old drawings inside a page can use its pictures without saying so.
    private func drawsWithBorrowedLists(_ resources: [String: PDFItem]) -> Bool {
        guard let drawings = try? follow(resources["XObject"])?.map else { return false }
        return drawings.values.contains { item in
            guard let about = try? follow(item)?.map else { return true }
            return about["Subtype"] == .name("Form") && about["Resources"] == nil
        }
    }

    /// Pictures and facts that no page uses, once each page does without its `unused` ones.
    private func notNeeded(_ unused: [Int: [String: Set<String>]]) throws -> [String: Set<PDFItem>] {
        var asked: [String: Set<PDFItem>] = [:]
        for (page, kinds) in unused {
            guard let lists = try inherited("Resources", page: page)?.map else { continue }
            for (kind, names) in kinds {
                guard let group = try follow(lists[kind])?.map else { continue }
                asked[kind, default: []].formUnion(names.compactMap { group[$0] })
            }
        }
        guard asked.contains(where: { !$0.value.isEmpty }) else { return [:] }
        /// What a page can use. Thousands of pages can share it, so it is read once.
        final class Lists {
            let resources: Resources, isBorrowed: Bool
            let names: [String: [PDFItem: Set<String>]]
            init(_ resources: Resources, isBorrowed: Bool, names: [String: [PDFItem: Set<String>]]) { (self.resources, self.isBorrowed, self.names) = (resources, isBorrowed, names) }
        }
        var known: [Int: Lists] = [:], groups: [Int: [String: PDFItem]] = [:]
        func lists(_ page: Int) throws -> Lists? {
            var node = try object(pages[page]).map, item = node?["Resources"], depth = 0
            while item == nil, depth < 50, case .ref(let parent)? = node?["Parent"] {
                if groups[parent] == nil { groups[parent] = try object(parent).map ?? [:] }
                node = groups[parent]
                item = node?["Resources"]
                depth += 1
            }
            if case .ref(let number)? = item, let lists = known[number] { return lists }
            guard let map = try follow(item)?.map else { return nil }
            var names: [String: [PDFItem: Set<String>]] = [:]
            for (kind, items) in asked {
                for (name, item) in try follow(map[kind])?.map ?? [:] where items.contains(item) { names[kind, default: [:]][item, default: []].insert(name) }
            }
            let lists = Lists(Resources(file: self, items: map), isBorrowed: drawsWithBorrowedLists(map), names: names)
            if case .ref(let number)? = item { known[number] = lists }
            return lists
        }
        var result = asked
        for page in pages.indices {
            guard let lists = try lists(page), !lists.names.isEmpty else { continue }
            let used = lists.isBorrowed ? nil : (try? PageInstructions(instructions(of: page), lists.resources))?.used
            for (kind, items) in lists.names {
                for (item, names) in items where used == nil || !names.intersection(used?[kind] ?? []).subtracting(unused[page]?[kind] ?? []).isEmpty { result[kind]?.remove(item) }
            }
        }
        return result.filter { !$0.value.isEmpty }
    }

    /// Whether it can be changed at all. `with` doesn't look at it for a file with only one page.
    func canChangeStructure() -> Bool { (try? structure(without: [0: []])) != nil }

    /// The objects of the structure that change when it forgets the words of some parts. A file can repeat all its words
    /// there for screen readers: for the part itself, and for everything that it is in.
    private func structure(without parts: [Int: Set<Int>]) throws -> [Int: PDFItem] {
        guard !parts.isEmpty, let root = try follow(trailer["Root"])?.map, let first = root["StructTreeRoot"] else { return [:] }
        var changed: [Int: PDFItem] = [:], seen = Set<Int>()
        func clean(_ item: PDFItem, _ page: Int?, _ depth: Int) throws -> (item: PDFItem, isHit: Bool) {
            guard depth < 200 else { throw Damaged() }
            switch item {
            case .ref(let number):
                guard starts[number] != nil, seen.insert(number).inserted else { return (item, false) }
                let old = try object(number), new = try clean(old, page, depth + 1)
                if new.item != old { changed[number] = new.item }
                return (item, new.isHit)
            case .list(let list):
                let new = try list.map { try clean($0, page, depth + 1) }
                return (.list(new.map(\.item)), new.contains(where: \.isHit))
            case .map(var map):
                var page = page
                if case .ref(let own)? = map["Pg"] { page = own }
                func has(_ number: Int?) -> Bool { number.flatMap { number in page.flatMap { parts[$0]?.contains(number) } } ?? false }
                if map["Type"] == .name("OBJR") { return (item, false) }
                if map["MCID"] != nil { return (item, has(map["Stm"] == nil ? try follow(map["MCID"])?.int : nil)) }
                guard let kids = map["K"] else { return (item, false) }
                let new = try clean(kids, page, depth + 1)
                map["K"] = new.item
                if new.isHit { for word in PDFItem.words { map[word] = nil } }
                return (.map(map), new.isHit)
            case .word: return (item, item.int.flatMap { number in page.flatMap { parts[$0]?.contains(number) } } ?? false)
            default: return (item, false)
            }
        }
        _ = try clean(first, nil, 0)
        return changed
    }

    private func written(_ used: Set<Int>, _ new: [Int: Data], _ count: Int, _ trailer: [String: PDFItem]) throws -> Data {
        var file = Data(bytesOf: "%PDF-1.7\n%\u{e2}\u{e3}\u{cf}\u{d3}\n")
        var table = "xref\n0 \(count)\n0000000000 65535 f \n"
        for number in 1..<count {
            guard used.contains(number) else { table += "0000000000 65535 f \n"; continue }
            let start = "\(file.count)"
            table += String(repeating: "0", count: max(0, 10 - start.count)) + start + " 00000 n \n"
            if let object = new[number] { file += object } else { file += bytes[starts[number]!..<ends[number]!] }
            if file.last != 0x0a { file.append(0x0a) }
        }
        var trailer = trailer
        trailer["Size"] = .word("\(count)")
        let start = file.count
        file += Data(bytesOf: "\(table)trailer\n\(PDFItem.map(trailer).written)\nstartxref\n\(start)\n%%EOF\n")
        return file
    }

    /// Every object that these ones need. `new` takes the place of what is in the file.
    private func reached(from first: [Int], _ new: [Int: Data] = [:], without: Set<Int> = []) throws -> Set<Int> {
        var found = without, left = first
        while let number = left.popLast() {
            guard found.insert(number).inserted else { continue }
            var reader: PDFReader
            if let data = new[number] {
                reader = PDFReader([UInt8](data))
                for _ in 0..<3 { _ = try reader.word() }
            } else if starts[number] != nil { reader = try self.reader(of: number) } else {
                // A reference to nothing is allowed.
                found.remove(number)
                continue
            }
            _ = try reader.value()
            left += reader.refs.map(\.number).filter { !found.contains($0) && (starts[$0] != nil || new[$0] != nil) }
        }
        return found.subtracting(without)
    }

    private func resourceRefs(page: Int) throws -> [Int] {
        guard let resources = try inherited("Resources", page: page) else { return [] }
        var reader = PDFReader([UInt8](Data(bytesOf: resources.written)))
        _ = try reader.value()
        return reader.refs.map(\.number)
    }

    /// The object as it is, with another number and other references.
    private func moved(_ number: Int, by shift: Int) throws -> Data {
        var reader = try self.reader(of: number)
        let start = reader.at
        _ = try reader.value()
        var result = Data("\(number + shift) 0 obj".utf8), at = start
        for ref in reader.refs {
            result += bytes[at..<ref.place.lowerBound] + Array("\(ref.number + shift) 0 R".utf8)
            at = ref.place.upperBound
        }
        return result + bytes[at..<ends[number]!]
    }
}

private extension PDFItem {
    func moved(by shift: Int) -> PDFItem {
        switch self {
        case .ref(let number): return .ref(number + shift)
        case .list(let list): return .list(list.map { $0.moved(by: shift) })
        case .map(let map): return .map(map.mapValues { $0.moved(by: shift) })
        default: return self
        }
    }
}
