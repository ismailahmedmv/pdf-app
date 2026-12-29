import Foundation

/// The way PDFs pack their streams: what Apple calls zlib, between two bytes in front and a sum of four bytes behind.
enum Packing {
    static func unpack(_ data: Data) throws -> Data {
        guard data.count > 6 else { throw PDFReader.Damaged() }
        return try (data.subdata(in: (data.startIndex + 2)..<(data.endIndex - 4)) as NSData).decompressed(using: .zlib) as Data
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
