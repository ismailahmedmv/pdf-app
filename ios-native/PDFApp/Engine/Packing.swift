import Compression
import Foundation

/// The way PDFs pack their streams: what Apple calls zlib, between two bytes in front and a sum of four bytes behind.
enum Packing {
    /// `most`: a few bytes can stand for a whole memory full of them, so more than this is refused.
    static func unpack(_ data: Data, most: Int) throws -> Data {
        guard data.count > 6 else { throw PDFReader.Damaged() }
        var left = data.dropFirst(2).dropLast(4), result = Data()
        let filter = try InputFilter(.decompress, using: .zlib) { (count: Int) -> Data? in
            let next = Data(left.prefix(count))
            left = left.dropFirst(count)
            return next.isEmpty ? nil : next
        }
        while let part = try filter.readData(ofLength: 1 << 16), !part.isEmpty {
            result += part
            guard result.count <= most else { throw PDFReader.Damaged() }
        }
        return result
    }

    static func pack(_ data: Data) -> (data: Data, isPacked: Bool) {
        guard !data.isEmpty, let packed = try? (data as NSData).compressed(using: .zlib) as Data else { return (data, false) }
        var a: UInt32 = 1, b: UInt32 = 0
        for byte in data {
            a = (a + UInt32(byte)) % 65521
            b = (b + a) % 65521
        }
        let sum = b << 16 | a
        return (Data([0x78, 0x9c]) + packed + Data([24, 16, 8, 0].map { UInt8(truncatingIfNeeded: sum >> $0) }), true)
    }
}
