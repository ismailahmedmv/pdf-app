import PDFKit
import XCTest
@testable import PDFApp

/// Changing words and pictures that are part of a page.
@MainActor
final class EditTests: XCTestCase {
    private var library: Library!
    private var folder: URL!

    override func setUp() async throws {
        folder = try AppFolders.newWorkingFolder()
        library = Library(store: folder.appendingPathComponent("recent.json"))
    }

    private func data(_ name: String) throws -> Data {
        try Data(contentsOf: XCTUnwrap(Bundle(for: Self.self).url(forResource: name, withExtension: "pdf")))
    }

    private func editor(_ name: String, password: String? = nil) throws -> (PageEditor, PDFDocument) {
        let document = try PDFWork.open(data(name), password: password)
        return (try PageEditor(try PDFWork.open(data(name), password: password)), document)
    }

    private func keep(_ data: Data, _ name: String) {
        let folder = URL(fileURLWithPath: "/tmp/made")
        try? FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        try? data.write(to: folder.appendingPathComponent("edit-" + name + ".pdf"))
    }

    /// What the page looks like, one byte for each point.
    private func look(_ page: PDFPage) -> (bytes: [UInt8], width: Int, height: Int) {
        let box = page.bounds(for: .cropBox), width = Int(box.width), height = Int(box.height)
        var bytes = [UInt8](repeating: 255, count: width * height)
        bytes.withUnsafeMutableBytes { buffer in
            let context = CGContext(data: buffer.baseAddress, width: width, height: height, bitsPerComponent: 8, bytesPerRow: width,
                                    space: CGColorSpaceCreateDeviceGray(), bitmapInfo: CGImageAlphaInfo.none.rawValue)!
            context.setFillColor(gray: 1, alpha: 1)
            context.fill(CGRect(x: 0, y: 0, width: width, height: height))
            page.draw(with: .cropBox, to: context)
        }
        return (bytes, width, height)
    }

    /// The part of an upright page that differs, in its own coordinates.
    private func changed(_ one: PDFPage, _ two: PDFPage) -> CGRect {
        let a = look(one), b = look(two)
        XCTAssertEqual(a.bytes.count, b.bytes.count)
        var box = CGRect.null
        for index in a.bytes.indices where abs(Int(a.bytes[index]) - Int(b.bytes[index])) > 24 {
            box = box.union(CGRect(x: index % a.width, y: a.height - 1 - index / a.width, width: 1, height: 1))
        }
        return box.isNull ? box : box.offsetBy(dx: one.bounds(for: .cropBox).minX, dy: one.bounds(for: .cropBox).minY)
    }

    private func squeezed(_ text: String?) -> String { (text ?? "").filter { !$0.isWhitespace } }

    func testEveryLineIsFound() throws {
        let page = try editor("edit").0.page(0)
        for line in page.lines { print("EDIT line", line.text, line.size, line.face, line.color, line.box, line.text.unicodeScalars.map { String($0.value, radix: 16) }) }
        print("EDIT pictures", page.pictures)
        XCTAssertEqual(page.lines.count, 5)
        let words = page.lines.map(\.text)
        for wanted in ["Ferry times", "The boat leaves at 8:30 every morning.", "Tickets cost 25 at the desk. Children travel free.", "Please be at the jetty early."] {
            XCTAssertTrue(words.contains(wanted), "\(wanted) in \(words)")
        }
        XCTAssertEqual(page.lines.first { $0.text == "Ferry times" }?.face, TextFace(isSerif: false, isBold: true))
        XCTAssertEqual(page.lines.first { $0.text.hasPrefix("Please") }?.face.isSerif, true)
        XCTAssertEqual(page.pictures.count, 1)
        XCTAssertFalse(page.isScan)
    }

    /// The trial file stores the letters in the order in which they stand from left to right.
    func testDhivehiIsReadInTheRightOrder() throws {
        let page = try editor("edit").0.page(0)
        let line = try XCTUnwrap(page.lines.first { $0.text.isRightToLeft }, "\(page.lines.map(\.text))")
        XCTAssertEqual(line.text, "ބޯޓު ފުރާނީ ހެނދުނު")
    }

    func testAChangedLineIsRealTextAndNothingElseMoves() throws {
        let (editor, document) = try editor("edit")
        let page = editor.page(0)
        let line = try XCTUnwrap(page.lines.first { $0.text.hasPrefix("The boat") })
        let new = line.with("The boat leaves at 9:15 every morning.", face: line.face, wanted: line.wanted, on: page.room)
        XCTAssertFalse(new.isFull)
        let edit = PageEdit(goneLines: [try XCTUnwrap(line.number)], added: [new])
        let data = try editor.finished([0: edit], like: document)
        keep(data, "line")
        let result = try PDFWork.open(data)
        let words = result.page(at: 0)?.string ?? ""
        XCTAssertTrue(words.contains("9:15"), words)
        XCTAssertFalse(words.contains("8:30"), words)
        XCTAssertTrue(words.contains("Tickets cost 25 at the desk."), words)
        XCTAssertEqual(result.findString("leaves at 9:15", withOptions: []).count, 1, "Search finds it")
        let difference = changed(document.page(at: 0)!, result.page(at: 0)!)
        XCTAssertTrue(line.box.union(new.box).insetBy(dx: -2, dy: -2).contains(difference), "\(difference) is outside \(line.box)")
        // The preview is a file with this page only, and looks the same.
        let preview = try editor.preview(0, edit)
        XCTAssertEqual(preview.pageCount, 1)
        XCTAssertTrue(changed(preview.page(at: 0)!, result.page(at: 0)!).isNull)
        // It can be changed again, and PDFKit can write it.
        let again = try PageEditor(PDFWork.open(PDFWork.write(result)))
        XCTAssertTrue(again.page(0).lines.contains { $0.text == new.text }, "\(again.page(0).lines.map(\.text))")
        XCTAssertEqual(again.page(0).lines.count, 5)
    }

    func testTheSameWordsLandOnTheSamePlace() throws {
        let (editor, document) = try editor("beta")
        let page = editor.page(0), line = try XCTUnwrap(page.lines.first)
        let new = line.with(line.text, face: line.face, wanted: line.wanted, on: page.room)
        XCTAssertEqual(new.length, line.length, accuracy: line.length * 0.02, "This file is set in Helvetica too")
        let result = try editor.preview(0, PageEdit(goneLines: [0], added: [new]))
        let difference = changed(document.page(at: 0)!, result.page(at: 0)!)
        XCTAssertTrue(difference.isNull || difference.height < line.size, "\(difference)")
    }

    func testDhivehiIsWritten() throws {
        let (editor, document) = try editor("edit")
        let page = editor.page(0)
        let line = try XCTUnwrap(page.lines.first { $0.text.isRightToLeft } ?? page.lines.first { $0.text.isEmpty })
        let new = line.with("ބޯޓު ފުރާނީ މެންދުރު", face: line.face, wanted: line.wanted, on: page.room)
        XCTAssertEqual(new.end, line.end, "It stays at the right")
        let data = try editor.finished([0: PageEdit(goneLines: [line.number!], added: [new])], like: document)
        keep(data, "dhivehi")
        let result = try PDFWork.open(data), words = squeezed(result.page(at: 0)?.string)
        print("EDIT dhivehi", words)
        XCTAssertFalse(words.contains(squeezed("ހެނދުނު")))
        XCTAssertFalse(changed(try editor.preview(0, PageEdit(goneLines: [line.number!])).page(at: 0)!, result.page(at: 0)!).isNull, "The words are there")
    }

    func testDeletingALineAndAPicture() throws {
        let (editor, document) = try editor("edit")
        let page = editor.page(0), picture = try XCTUnwrap(page.pictures.first)
        let line = try XCTUnwrap(page.lines.first { $0.text.hasPrefix("Tickets") })
        let data = try editor.finished([0: PageEdit(goneLines: [line.number!], gonePictures: [picture.id])], like: document)
        keep(data, "deleted")
        let result = try PDFWork.open(data)
        XCTAssertFalse(result.page(at: 0)!.string!.contains("Tickets"))
        XCTAssertTrue(result.page(at: 0)!.string!.contains("Ferry times"))
        XCTAssertEqual(try PageEditor(result).page(0).pictures.count, 0)
        let difference = changed(document.page(at: 0)!, result.page(at: 0)!)
        XCTAssertTrue(line.box.union(picture.box).insetBy(dx: -2, dy: -2).contains(difference), "\(difference)")
    }

    func testALongLineGetsSmallerLetters() throws {
        let page = CGRect(x: 0, y: 0, width: 300, height: 300)
        let line = EditLine(text: "Short", wanted: 20, size: 20, color: [0, 0, 0], start: CGPoint(x: 100, y: 100), end: CGPoint(x: 150, y: 100), turn: 0)
        let long = line.with(String(repeating: "many words ", count: 6), face: line.face, wanted: 20, on: page)
        XCTAssertTrue(long.isFull)
        XCTAssertEqual(long.end.x, 298, accuracy: 0.5)
        XCTAssertEqual(long.start, line.start)
        let back = long.with("Short", face: line.face, wanted: long.wanted, on: page)
        XCTAssertEqual(back.size, 20)
        var up = line
        (up.turn, up.end) = (90, CGPoint(x: 100, y: 150))
        XCTAssertEqual(up.with(String(repeating: "many words ", count: 6), face: line.face, wanted: 20, on: page).end.y, 298, accuracy: 0.5)
    }

    func testPagesThatAreTurnedOrDontStartAtZero() throws {
        for name in ["offset", "turned", "beta", "guide", "old_font", "borrowed"] {
            let (editor, document) = try editor(name)
            for index in 0..<min(3, document.pageCount) {
                let page = editor.page(index)
                print("EDIT", name, index, page.lines.count, page.lines.prefix(3).map(\.text), page.pictures.count, page.isScan)
                guard let line = page.lines.first else { continue }
                XCTAssertFalse(line.text.isEmpty, "\(name) \(index)")
                XCTAssertTrue(page.room.insetBy(dx: -1, dy: -1).contains(line.box), "\(name) \(index) \(line.box) in \(page.room)")
                let new = line.with("New words", face: line.face, wanted: line.wanted, on: page.room)
                let data = try editor.finished([index: PageEdit(goneLines: [line.number!], added: [new])], like: document)
                keep(data, "\(name)-\(index)")
                let result = try PDFWork.open(data)
                XCTAssertEqual(result.pageCount, document.pageCount)
                XCTAssertEqual(result.page(at: index)!.rotation, document.page(at: index)!.rotation)
                XCTAssertTrue(result.page(at: index)!.string!.contains("New words"), "\(name) \(index)")
            }
        }
    }

    func testAnswersLinksAndContentsStay() throws {
        for name in ["form", "guide"] {
            let (editor, document) = try editor(name)
            func parts(_ document: PDFDocument) -> [String] {
                (0..<document.pageCount).flatMap { document.page(at: $0)!.annotations.map { "\($0.type ?? "") \($0.fieldName ?? "") \($0.bounds.size)" } }
            }
            func titles(_ outline: PDFOutline?) -> [String] {
                (0..<(outline?.numberOfChildren ?? 0)).flatMap { index in [outline!.child(at: index)!.label ?? ""] + titles(outline!.child(at: index)) }
            }
            guard let number = editor.page(0).lines.first?.number else { XCTFail(name); continue }
            let result = try PDFWork.open(editor.finished([0: PageEdit(goneLines: [number])], like: document))
            XCTAssertEqual(parts(result), parts(document), name)
            XCTAssertEqual(titles(result.outlineRoot), titles(document.outlineRoot), name)
        }
    }

    func testThePasswordStays() throws {
        let (editor, document) = try editor("locked", password: "secret")
        let line = try XCTUnwrap(editor.page(0).lines.first)
        let data = try editor.finished([0: PageEdit(goneLines: [line.number!])], like: document)
        XCTAssertTrue(try XCTUnwrap(PDFDocument(data: data)).isLocked)
        XCTAssertFalse(try PDFWork.open(data, password: "secret").page(at: 0)!.string!.contains(line.text))
    }

    func testAFileOfAnotherKindIsRefused() {
        for text in ["", "%PDF-1.4", "xref\n0 1\nstartxref\n0\n%%EOF", "[[[[[[startxref\n3\n"] { XCTAssertThrowsError(try SavedFile(Data(text.utf8)), text) }
    }

    // MARK: The tool

    private func open(_ name: String) throws -> ReaderModel {
        let url = try library.save(data(name), name: name)
        let copy = try AppFolders.newWorkingFolder().appendingPathComponent(url.lastPathComponent)
        try FileManager.default.copyItem(at: url, to: copy)
        let document = try XCTUnwrap(PDFDocument(url: copy))
        let recent = library.opened(url, place: try XCTUnwrap(library.place(for: url)), pageCount: document.pageCount, size: 1)
        return ReaderModel(document: document, file: copy, recent: recent, password: nil, library: library)
    }

    private func wait(_ what: String = "", until done: () -> Bool) async throws {
        for _ in 0..<200 where !done() { try await Task.sleep(for: .milliseconds(50)) }
        XCTAssertTrue(done(), "Waited too long: \(what)")
    }

    private func edited(_ name: String) async throws -> (ReaderModel, EditTool) {
        let model = try open(name)
        model.start(ReaderMode.edit)
        try await wait("tool \(model.message ?? "")") { model.mode == .edit }
        let tool = try XCTUnwrap(model.editTool)
        try await wait("page") { tool.page(0) != nil }
        return (model, tool)
    }

    func testTypingUndoAndDone() async throws {
        let (model, tool) = try await edited("edit")
        let before = model.document
        let line = try XCTUnwrap(tool.lines(0).first { $0.text == "Ferry times" })
        tool.tap(Spot(page: before.page(at: 0)!, point: CGPoint(x: line.box.midX, y: line.box.midY)))
        XCTAssertEqual(tool.typing?.old, line)
        XCTAssertEqual(tool.typing?.cursor ?? 0, 0.5, accuracy: 0.05)
        XCTAssertFalse(model.canUndo)
        tool.write("Ferry times today")
        XCTAssertTrue(model.canUndo)
        model.undo()
        XCTAssertNil(tool.typing)
        XCTAssertFalse(model.toolHasWork)

        tool.edit(line, page: 0)
        tool.write("Ferry times today")
        tool.finishTyping()
        XCTAssertTrue(model.toolHasWork)
        XCTAssertNotNil(model.coverDraft, "Unfinished work is kept")
        let page = try XCTUnwrap(before.page(at: 0) as? DarkPage)
        try await wait("stand-in") { page.standIn?.page(at: 0)?.string?.contains("today") == true }
        model.undo()
        try await wait("undo") { page.standIn == nil }
        XCTAssertNil(model.coverDraft)
        model.redo()
        // Typed words can be changed again.
        let typed = try XCTUnwrap(tool.lines(0).first { $0.text == "Ferry times today" })
        tool.edit(typed, page: 0)
        tool.write("Ferry times tomorrow")
        let picture = try XCTUnwrap(tool.pictures(0).first)
        tool.choose(picture, page: 0)
        tool.deletePicture()
        XCTAssertEqual(tool.lines(0).count, 5)

        // The draft is made from a copy of the open PDF.
        let draft = try PDFWork.open(try XCTUnwrap(model.coverDraft)(PDFWork.open(PDFWork.write(before))))
        XCTAssertTrue(draft.page(at: 0)!.string!.contains("Ferry times tomorrow"))

        model.finishTool()
        try await wait("done \(model.message ?? "")") { model.mode == .reading && !model.busy }
        XCTAssertNil(model.editTool)
        XCTAssertNil(page.standIn)
        XCTAssertFalse(model.document === before)
        XCTAssertTrue(model.document.page(at: 0)!.string!.contains("Ferry times tomorrow"))
        XCTAssertTrue(model.document.page(at: 0) is DarkPage, "Or it can't be edited again")
        XCTAssertTrue(model.isChanged)
        model.undo()
        XCTAssertTrue(model.document === before)
        XCTAssertFalse(model.isChanged)
        model.redo()
        try await model.save(as: "edited", final: false, replacing: false)
        let saved = try XCTUnwrap(PDFDocument(url: XCTUnwrap(library.url(for: model.recent))))
        XCTAssertTrue(saved.page(at: 0)!.string!.contains("Ferry times tomorrow"))
    }

    func testThrowingAwayLeavesNothing() async throws {
        let (model, tool) = try await edited("beta")
        let line = try XCTUnwrap(tool.lines(0).first)
        tool.edit(line, page: 0)
        tool.write("")
        tool.finishTyping()
        XCTAssertFalse(tool.lines(0).contains { $0.id == line.id }, "A line without words is gone")
        model.undoToolWork()
        model.mode = .reading
        XCTAssertFalse(model.isChanged)
        XCTAssertFalse(model.canRedo)
        XCTAssertNil(model.coverDraft)
        XCTAssertNil((model.document.page(at: 0) as? DarkPage)?.standIn)
    }

    func testPlacedItemsStayWhereTheyAre() async throws {
        let model = try open("offset")
        let place = CGPoint(x: model.document.page(at: 0)!.bounds(for: .cropBox).midX, y: model.document.page(at: 0)!.bounds(for: .cropBox).midY)
        model.place(.tick, at: Spot(page: model.document.page(at: 0)!, point: place))
        model.start(ReaderMode.edit)
        try await wait("tool") { model.mode == .edit }
        let tool = try XCTUnwrap(model.editTool)
        try await wait("page") { tool.page(0) != nil }
        let line = try XCTUnwrap(tool.lines(0).first), shift = tool.shift(0)
        tool.tap(Spot(page: model.document.page(at: 0)!, point: CGPoint(x: line.box.midX + shift.x, y: line.box.midY + shift.y)))
        XCTAssertEqual(tool.typing?.old.id, line.id, "The corner of this page is not at zero")
        tool.deleteLine()
        model.finishTool()
        try await wait("done") { model.mode == .reading && !model.busy }
        let page = model.document.page(at: 0)!, corner = page.bounds(for: .mediaBox).origin
        let item = try XCTUnwrap(page.annotations.compactMap { $0 as? PlacedItem }.first)
        XCTAssertEqual(item.bounds.midX - corner.x, place.x - shift.x, accuracy: 1)
    }

    func testLimitsAreKept() throws {
        let limited = try open("restricted")
        limited.start(ReaderMode.edit)
        XCTAssertEqual(limited.message != nil, !limited.mayChange)
    }
}
