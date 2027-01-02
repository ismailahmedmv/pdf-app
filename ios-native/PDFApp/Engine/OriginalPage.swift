import CoreGraphics
import Foundation

/// The letters of a page in a file as somebody else wrote it.
///
/// PDFKit's copy, which is what Edit works on, has fewer facts: a shape that stands for a letter and its vowel sign is not in
/// the list of letters any more, and neither is what a page says about single shapes. The system reads the original, and
/// here its page is written down again in the plain form that `SavedFile` knows, with only what tells the letters.
///
/// `source` is the file as it was when the person opened it.
struct OriginalPage {
    struct Source {
        var file: Data
        var password: String?
        /// For each page of now, which one it was, and the places where words have changed since then.
        var pages: [(page: Int?, changed: [CGRect])]

        /// After the pages were arranged. `origins` says for each page which one it was before.
        func arranged(_ origins: [Int?]) -> Source {
            var new = self
            new.pages = origins.map { $0.flatMap { pages.indices.contains($0) ? pages[$0] : nil } ?? (nil, []) }
            return new
        }
    }

    private var objects: [Data] = []
    /// The number of each stream, or 0 for one that is left out.
    private var known: [CGPDFStreamRef: Int] = [:]
    /// Far more than any page has.
    private var values = 200_000, bytes = 64 << 20
    /// For one stream. `SavedFile` takes no more either.
    private static let mostInstructions = 32 << 20, mostLetters = 4 << 20
    /// For a list of letters that is packed. It can get a thousand times as long.
    private static let mostPacked = 256 << 10

    static func letters(of page: CGPDFPage) -> PageInstructions? {
        var maker = OriginalPage()
        guard let data = maker.file(of: page), let file = try? SavedFile(data), let resources = try? file.inherited("Resources", page: 0)?.map else { return nil }
        return try? PageInstructions(file.instructions(of: 0), Resources(file: file, items: resources), isOriginal: true)
    }

    private mutating func file(of page: CGPDFPage) -> Data? {
        guard let about = page.dictionary else { return nil }
        // The first ones are the lists of the file, the page and its instructions.
        objects = Array(repeating: Data(), count: 4)
        var contents = Data()
        for stream in OriginalPage.contents(about) {
            values -= 1
            guard values > 0, let part = data(of: stream, most: OriginalPage.mostInstructions) else { return nil }
            contents += part + Data("\n".utf8)
        }
        var node: CGPDFDictionaryRef? = about, lists: CGPDFDictionaryRef?
        for _ in 0..<50 where lists == nil {
            guard let now = node else { break }
            if !CGPDFDictionaryGetDictionary(now, "Resources", &lists) { lists = nil }
            var parent: CGPDFDictionaryRef?
            node = CGPDFDictionaryGetDictionary(now, "Parent", &parent) ? parent : nil
        }
        var resources: [String: PDFItem] = [:]
        for kind in ["Font", "ExtGState", "Properties"] {
            var list: CGPDFDictionaryRef?
            if let lists, CGPDFDictionaryGetDictionary(lists, kind, &list), let list { resources[kind] = map(list, depth: 0) }
        }
        // Of pictures and nested drawings only what they are, because they are most of a file.
        var drawn: CGPDFDictionaryRef?, kinds: [String: PDFItem] = [:]
        if let lists, CGPDFDictionaryGetDictionary(lists, "XObject", &drawn), let drawn {
            var left = values
            CGPDFDictionaryApplyBlock(drawn, { key, value, _ in
                left -= 1
                var stream: CGPDFStreamRef?, kind: UnsafePointer<CChar>?
                if CGPDFObjectGetValue(value, .stream, &stream), let stream, let about = CGPDFStreamGetDictionary(stream), CGPDFDictionaryGetName(about, "Subtype", &kind), let kind {
                    kinds[OriginalPage.name(key)] = .map(["Subtype": .name(OriginalPage.name(kind))])
                }
                return left > 0
            }, nil)
            values = left
        }
        resources["XObject"] = .map(kinds)
        guard values > 0 else { return nil }
        objects[0] = Data("<</Type/Catalog/Pages 2 0 R>>".utf8)
        objects[1] = Data("<</Type/Pages/Count 1/Kids[3 0 R]>>".utf8)
        objects[2] = Data(bytesOf: "<</Type/Page/Parent 2 0 R/Contents 4 0 R/Resources \(PDFItem.map(resources).written)>>")
        objects[3] = OriginalPage.stream(contents)
        var file = Data("%PDF-1.4\n".utf8), table = "xref\n0 \(objects.count + 1)\n0000000000 65535 f \n"
        for (number, object) in objects.enumerated() {
            table += String(format: "%010d 00000 n \n", file.count)
            file += Data("\(number + 1) 0 obj\n".utf8) + object + Data("\nendobj\n".utf8)
        }
        let start = file.count
        return file + Data("\(table)trailer\n<</Size \(objects.count + 1)/Root 1 0 R>>\nstartxref\n\(start)\n%%EOF\n".utf8)
    }

    private static func contents(_ page: CGPDFDictionaryRef) -> [CGPDFStreamRef] {
        var stream: CGPDFStreamRef?, list: CGPDFArrayRef?
        if CGPDFDictionaryGetStream(page, "Contents", &stream), let stream { return [stream] }
        guard CGPDFDictionaryGetArray(page, "Contents", &list), let list else { return [] }
        return (0..<CGPDFArrayGetCount(list)).compactMap { index in
            var part: CGPDFStreamRef?
            return CGPDFArrayGetStream(list, index, &part) ? part : nil
        }
    }

    private static func stream(_ data: Data) -> Data { Data("<</Length \(data.count)>>\nstream\n".utf8) + data + Data("\nendstream".utf8) }

    /// The system unpacks a stream as a whole, so what can be known before is looked at first. `packed`: how long it may be in
    /// the file when it is packed.
    private mutating func data(of stream: CGPDFStreamRef, most: Int, packed: Int = .max) -> Data? {
        guard let about = CGPDFStreamGetDictionary(stream) else { return nil }
        let most = min(bytes, most)
        var format = CGPDFDataFormat.raw
        guard let (length, isPacked) = OriginalPage.length(about), length <= most, !isPacked || length <= packed else {
            // Somebody made it to fill the memory.
            values = 0
            return nil
        }
        guard let data = CGPDFStreamCopyData(stream, &format) as Data?, format == .raw else { return nil }
        guard data.count <= most else {
            values = 0
            return nil
        }
        // Very many can be packed, and then hold nothing.
        bytes -= max(data.count, length)
        return data
    }

    /// How long a stream is in the file. Nil when it is packed more than once, which makes a few bytes stand for very many.
    private static func length(_ about: CGPDFDictionaryRef) -> (length: Int, isPacked: Bool)? {
        let plain = ["ASCIIHexDecode", "AHx", "ASCII85Decode", "A85", "Crypt"]
        var length: CGPDFInteger = 0, filter: UnsafePointer<CChar>?, filters: CGPDFArrayRef?, packed = 0
        if CGPDFDictionaryGetName(about, "Filter", &filter), let filter, !plain.contains(String(cString: filter)) { packed = 1 }
        if CGPDFDictionaryGetArray(about, "Filter", &filters), let filters {
            guard CGPDFArrayGetCount(filters) <= 4 else { return nil }
            for index in 0..<CGPDFArrayGetCount(filters) {
                var name: UnsafePointer<CChar>?
                guard CGPDFArrayGetName(filters, index, &name), let name else { return nil }
                if !plain.contains(String(cString: name)) { packed += 1 }
            }
        }
        guard packed <= 1 else { return nil }
        return (CGPDFDictionaryGetInteger(about, "Length", &length) ? max(0, length) : 0, packed > 0)
    }

    private mutating func map(_ map: CGPDFDictionaryRef, depth: Int) -> PDFItem {
        var parts: [(String, CGPDFObjectRef)] = [], left = values
        CGPDFDictionaryApplyBlock(map, { key, value, _ in
            left -= 1
            guard left > 0 else { return false }
            parts.append((OriginalPage.name(key), value))
            return true
        }, nil)
        guard left > 0 else {
            values = 0
            return .map([:])
        }
        var result: [String: PDFItem] = [:]
        // How the shapes look doesn't matter, and it is most of a file.
        for (key, value) in parts where !["Parent", "FontFile", "FontFile2", "FontFile3", "CharProcs", "Resources", "SMask", "CIDToGIDMap"].contains(key) {
            result[key] = item(value, depth: depth + 1, key)
        }
        return .map(result)
    }

    /// `key` is its name in the list that it is in.
    private mutating func item(_ object: CGPDFObjectRef, depth: Int, _ key: String = "") -> PDFItem? {
        values -= 1
        guard values > 0, depth < 12 else { return nil }
        switch CGPDFObjectGetType(object) {
        case .boolean:
            var value: CGPDFBoolean = 0
            return CGPDFObjectGetValue(object, .boolean, &value) ? .word(value == 0 ? "false" : "true") : nil
        case .integer:
            var value: CGPDFInteger = 0
            return CGPDFObjectGetValue(object, .integer, &value) ? .word("\(value)") : nil
        case .real:
            var value: CGPDFReal = 0
            return CGPDFObjectGetValue(object, .real, &value) && value.isFinite ? .word(String(format: "%.5f", Double(value))) : nil
        case .name:
            var value: UnsafePointer<CChar>?
            guard CGPDFObjectGetValue(object, .name, &value), let value else { return nil }
            return .name(OriginalPage.name(value))
        case .string:
            var value: CGPDFStringRef?
            guard CGPDFObjectGetValue(object, .string, &value), let value, let start = CGPDFStringGetBytePtr(value) else { return nil }
            // Nobody reads a longer one. See `shortText`.
            guard CGPDFStringGetLength(value) <= 64 else { return .string(Data()) }
            return .string(Data(bytes: start, count: CGPDFStringGetLength(value)))
        case .array:
            var value: CGPDFArrayRef?
            guard CGPDFObjectGetValue(object, .array, &value), let value else { return nil }
            var list: [PDFItem] = []
            for index in 0..<CGPDFArrayGetCount(value) {
                var part: CGPDFObjectRef?
                // Something else in its place, so that the ones after it keep theirs.
                list.append((CGPDFArrayGetObject(value, index, &part) ? part : nil).flatMap { item($0, depth: depth + 1) } ?? .word("null"))
                if values <= 0 { return nil }
            }
            return .list(list)
        case .dictionary:
            var value: CGPDFDictionaryRef?
            guard CGPDFObjectGetValue(object, .dictionary, &value), let value else { return nil }
            return map(value, depth: depth)
        case .stream:
            var value: CGPDFStreamRef?
            // No other stream tells the letters.
            guard key == "ToUnicode", CGPDFObjectGetValue(object, .stream, &value), let value else { return nil }
            if let number = known[value] { return number > 0 ? .ref(number) : nil }
            known[value] = 0
            guard let data = data(of: value, most: OriginalPage.mostLetters, packed: OriginalPage.mostPacked) else { return nil }
            objects.append(OriginalPage.stream(data))
            known[value] = objects.count
            return .ref(objects.count)
        default: return nil
        }
    }

    /// A name as it stands in a file.
    private static func name(_ text: UnsafePointer<CChar>) -> String {
        var result = "", at = text
        while at.pointee != 0 {
            let byte = UInt8(bitPattern: at.pointee)
            let isPlain = (0x21...0x7E).contains(byte) && !"()<>[]{}/%#".utf8.contains(byte)
            result += isPlain ? String(UnicodeScalar(byte)) : String(format: "#%02X", byte)
            at += 1
        }
        return result
    }
}
