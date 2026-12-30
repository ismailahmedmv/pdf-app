import PDFKit
import XCTest
@testable import PDFApp

/// Only for the trial: which way of writing gives a plain file.
final class EditTrial: XCTestCase {
    func testWays() throws {
        let folder = URL(fileURLWithPath: "/tmp/made")
        try? FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        let fixtures = URL(fileURLWithPath: #filePath).deletingLastPathComponent().deletingLastPathComponent().deletingLastPathComponent().appendingPathComponent("test/fixtures/edit")
        func data(_ name: String) throws -> Data {
            if let url = Bundle(for: Self.self).url(forResource: name, withExtension: "pdf") { return try Data(contentsOf: url) }
            return try Data(contentsOf: fixtures.appendingPathComponent(name + ".pdf"))
        }
        func disk(_ write: (URL) -> Bool) throws -> Data {
            let file = folder.appendingPathComponent("way.pdf")
            try? FileManager.default.removeItem(at: file)
            guard write(file) else { throw PDFProblem.cannotWrite }
            defer { try? FileManager.default.removeItem(at: file) }
            return try Data(contentsOf: file)
        }
        let locked = try PDFWork.locked(PDFWork.open(data("form")), password: "secret")
        for name in ["edit", "beta", "browser", "tagged", "scan", "shared", "spoken", "instructions", "LOCKEDFORM"] {
            let bytes = name == "LOCKEDFORM" ? locked : try data(name)
            let ways: [(String, (PDFDocument) throws -> Data)] = [
                ("plain", { document in try disk { document.write(to: $0) } }),
                ("represented", { try XCTUnwrap($0.dataRepresentation()) }),
                ("marked", { document in
                    let page = document.page(at: 0)!, mark = PDFAnnotation(bounds: CGRect(x: 1, y: 1, width: 5, height: 5), forType: .square, withProperties: nil)
                    page.addAnnotation(mark)
                    page.removeAnnotation(mark)
                    return try disk { document.write(to: $0) }
                }),
                ("titled", { document in
                    document.documentAttributes = (document.documentAttributes ?? [:]).merging([PDFDocumentAttribute.creatorAttribute: "x"]) { $1 }
                    return try disk { document.write(to: $0) }
                }),
                ("swapped", { document in
                    if document.pageCount > 1 { document.exchangePage(at: 0, withPageAt: 1); document.exchangePage(at: 0, withPageAt: 1) }
                    else { let page = document.page(at: 0)!; document.insert(PDFPage(), at: 1); document.removePage(at: 1); _ = page }
                    return try disk { document.write(to: $0) }
                }),
                ("options", { document in try disk { document.write(to: $0, withOptions: [.saveImagesAsJPEGOption: false]) } }),
                ("new", { try PDFWork.withoutPassword($0) }),
            ]
            for (way, write) in ways {
                do {
                    let document = try PDFWork.open(bytes, password: name == "LOCKEDFORM" ? "secret" : nil)
                    let result = try write(document)
                    try result.write(to: folder.appendingPathComponent("way-\(name)-\(way).pdf"))
                    let pages = (try? SavedFile(result))?.pages.count
                    print("EDIT way", name, way, result == bytes ? "as it was" : "written again", result.count, pages.map(String.init) ?? "DAMAGED")
                } catch { print("EDIT way", name, way, "error", error) }
            }
            print("EDIT root", name, PDFWork.hasMoreThanPages(try PDFWork.open(bytes, password: name == "LOCKEDFORM" ? "secret" : nil)))
        }
    }
}
