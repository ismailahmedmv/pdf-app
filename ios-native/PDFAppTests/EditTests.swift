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

    /// The pages as PDFKit writes them. That alone moves the edges of some letters a little.
    private func written(_ document: PDFDocument) throws -> PDFDocument { try PDFWork.open(PDFWork.plain(document)) }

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
        let difference = changed(try written(document).page(at: 0)!, result.page(at: 0)!)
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

    func testALineKeepsItsDirection() {
        let page = CGRect(x: 0, y: 0, width: 400, height: 400)
        func line(_ text: String, _ isLeftwards: Bool) -> EditLine {
            EditLine(text: text, wanted: 14, size: 14, color: [0, 0, 0], start: CGPoint(x: 100, y: 100), end: CGPoint(x: 300, y: 100), turn: 0, isLeftwards: isLeftwards)
        }
        let dhivehi = line("ދިވެހި PDF", true), english = line("The word ދިވެހި", false)
        let both = dhivehi.with("PDF ދިވެހި", face: TextFace(), wanted: 14, on: page)
        XCTAssertTrue(both.isLeftwards)
        XCTAssertEqual(both.end.x, 300, accuracy: 0.01)
        XCTAssertTrue(dhivehi.with("123", face: TextFace(), wanted: 14, on: page).isLeftwards)
        XCTAssertFalse(dhivehi.with("PDF", face: TextFace(), wanted: 14, on: page).isLeftwards)
        XCTAssertFalse(english.with("ދިވެހި word", face: TextFace(), wanted: 14, on: page).isLeftwards)
        XCTAssertTrue(english.with("ދިވެހި", face: TextFace(), wanted: 14, on: page).isLeftwards)
    }

    func testAnotherLookDoesNotDeleteWordsThatNobodyCanRead() {
        let line = EditLine(number: 0, text: "", wanted: 14, size: 14, color: [0, 0, 0], start: .zero, end: CGPoint(x: 50, y: 0), turn: 0)
        var typing = EditTool.Typing(page: 0, old: line, now: line, cursor: 0)
        typing.now.face.isBold = true
        XCTAssertFalse(typing.isChanged)
        typing.now.text = "New"
        XCTAssertTrue(typing.isChanged)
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
        XCTAssertFalse((result.page(at: 0)!.string ?? "").contains("Tickets"))
        XCTAssertTrue((result.page(at: 0)!.string ?? "").contains("Ferry times"))
        XCTAssertEqual(try PageEditor(result).page(0).pictures.count, 0)
        let difference = changed(try written(document).page(at: 0)!, result.page(at: 0)!)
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
                XCTAssertTrue((result.page(at: index)!.string ?? "").contains("New words"), "\(name) \(index)")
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
        XCTAssertFalse(try (PDFWork.open(data, password: "secret").page(at: 0)!.string ?? "").contains(line.text))
    }

    func testAFileOfAnotherKindIsRefused() {
        for text in ["", "%PDF-1.4", "xref\n0 1\nstartxref\n0\n%%EOF", "[[[[[[startxref\n3\n"] { XCTAssertThrowsError(try SavedFile(Data(text.utf8)), text) }
    }

    // MARK: Words from the places of letters

    private func words(_ letters: [String?], gapsAfter gaps: Set<Int> = []) -> LineText? {
        var at: CGFloat = 0, shapes: [LineText.Shape] = []
        for (index, letter) in letters.enumerated() {
            shapes.append(.init(text: letter, from: at, to: at + 5))
            at += gaps.contains(index) ? 9 : 5
        }
        return LineText(shapes, size: 10)
    }

    func testWordsFromThePlacesOfLetters() {
        // Dhivehi letters by their numbers, so that nothing in this file is shown turned round.
        let k = "\u{0786}", r = "\u{0783}", s = "\u{0790}", a = "\u{07A6}"
        XCTAssertEqual(words(["T", "o", "s", "e", "a"], gapsAfter: [1])?.text, "To sea", "A gap is a space")
        XCTAssertEqual(words([s, r, k])?.text, k + r + s, "Dhivehi is read from the right")
        XCTAssertEqual(words([s, r, k])?.isLeftwards, true)
        XCTAssertEqual(words([s, " ", "2", "5", " ", r])?.text, r + " 25 " + s, "A number isn't turned round")
        XCTAssertEqual(words([s, "(", r, ")", k])?.text, k + "(" + r + ")" + s, "Brackets still go round the same word")
        XCTAssertNil(words(["a", nil]), "One letter that isn't known is enough")
        let sign = LineText([.init(text: k, from: 0, to: 5), .init(text: a, from: 1, to: 4), .init(text: r, from: 5, to: 10)], size: 10)
        XCTAssertEqual(sign?.text, r + k + a, "A sign goes with its letter")
        let twice = LineText([.init(text: "A", from: 0, to: 5), .init(text: "A", from: 0.3, to: 5.3), .init(text: "A", from: 5, to: 10)], size: 10)
        XCTAssertEqual(twice?.text, "AA", "Letters that are drawn twice to be thick are one letter")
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

    /// Long, because the simulators are sometimes twenty times slower than usual. It goes on as soon as it can.
    private func wait(_ what: String = "", until done: () -> Bool) async throws {
        for _ in 0..<1200 where !done() { try await Task.sleep(for: .milliseconds(50)) }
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

    /// The line has the keyboard, and keeps it while the page below is drawn again.
    func testTheLineOnThePageTakesTheKeyboard() async throws {
        let (model, tool) = try await edited("edit")
        let window = UIWindow(windowScene: try XCTUnwrap(UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }.first))
        let screen = PDFScreen(model: model)
        window.rootViewController = screen
        window.windowLevel = .alert
        window.makeKeyAndVisible()
        defer { window.isHidden = true }
        try await Task.sleep(for: .seconds(1))
        func find(_ view: UIView) -> UITextView? {
            if view.accessibilityIdentifier == "edit-line" { return view as? UITextView }
            for part in view.subviews { if let found = find(part) { return found } }
            return nil
        }
        let field = try XCTUnwrap(find(screen.view)), line = try XCTUnwrap(tool.lines(0).first { $0.text.hasPrefix("The boat") })
        XCTAssertTrue(field.isHidden)
        tool.tap(Spot(page: model.document.page(at: 0)!, point: CGPoint(x: line.box.maxX - 1, y: line.box.midY)))
        try await wait("keyboard") { field.isFirstResponder }
        XCTAssertFalse(field.isHidden)
        try await Task.sleep(for: .seconds(1.5))
        XCTAssertNotNil(tool.typing, "Nothing ended the typing")
        try await wait("keyboard again") { field.isFirstResponder }
        XCTAssertTrue(screen.view.bounds.intersects(field.convert(field.bounds, to: screen.view)), "It is in sight")
        field.insertText(" Not on Friday")
        XCTAssertEqual(tool.typing?.now.text, "The boat leaves at 8:30 every morning. Not on Friday")
        screen.redraw()
        try await Task.sleep(for: .seconds(0.6))
        try await wait("keyboard after drawing the pages again") { field.isFirstResponder }
        XCTAssertNotNil(tool.typing)
        tool.finishTyping()
        try await wait("end") { field.isHidden }
        XCTAssertFalse(field.isFirstResponder)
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
        model.redo()
        XCTAssertTrue(tool.lines(0).contains { $0.text == "Ferry times today" }, "Redo brings back what was typed")
        model.undo()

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
        XCTAssertTrue((draft.page(at: 0)!.string ?? "").contains("Ferry times tomorrow"))

        model.finishTool()
        try await wait("done \(model.message ?? "")") { model.mode == .reading && !model.busy }
        XCTAssertNil(model.editTool)
        XCTAssertNil(page.standIn)
        XCTAssertFalse(model.document === before)
        XCTAssertTrue((model.document.page(at: 0)!.string ?? "").contains("Ferry times tomorrow"))
        XCTAssertTrue(model.document.page(at: 0) is DarkPage, "Or it can't be edited again")
        XCTAssertTrue(model.isChanged)
        model.undo()
        XCTAssertTrue(model.document === before)
        XCTAssertFalse(model.isChanged)
        model.redo()
        try await model.save(as: "edited", final: false, replacing: false)
        let saved = try XCTUnwrap(PDFDocument(url: XCTUnwrap(library.url(for: model.recent))))
        XCTAssertTrue((saved.page(at: 0)!.string ?? "").contains("Ferry times tomorrow"))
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
        for name in ["restricted", "limited", "no_comments"] {
            let model = try open(name)
            model.start(ReaderMode.edit)
            guard !model.mayChange else { continue }
            XCTAssertEqual(model.message, PDFProblem.restricted.errorDescription, name)
            XCTAssertFalse(model.busy, name)
        }
        XCTAssertFalse(try open("restricted").mayChange)
    }

    func testClosingAsksAboutTheChangesOfTheTool() async throws {
        let (model, tool) = try await edited("beta")
        let line = try XCTUnwrap(tool.lines(0).first)
        tool.edit(line, page: 0)
        tool.write("Not lost")
        XCTAssertNotNil(model.coverDraft, "Words that are still being typed are kept too")
        // As when another app hands over a file.
        model.close()
        try await wait("question") { model.askBeforeLeaving }
        XCTAssertEqual(model.mode, .reading)
        XCTAssertTrue((model.document.page(at: 0)!.string ?? "").contains("Not lost"))
    }

    // MARK: Files that somebody made

    private func made(_ name: String) throws -> Data {
        let folder = URL(fileURLWithPath: #filePath).deletingLastPathComponent().deletingLastPathComponent().deletingLastPathComponent()
        return try Data(contentsOf: folder.appendingPathComponent("test/fixtures/edit/\(name)"))
    }

    private struct Expected: Decodable {
        struct Line: Decodable { var text: String, box: [CGFloat], baseline: CGFloat, size: CGFloat, color: String, family: String, isBold: Bool, isRightToLeft: Bool, isLevel: Bool }
        struct Picture: Decodable { var box: [CGFloat] }
        var canEdit: Bool, isScan: Bool, lines: [Line], pictures: [Picture]
    }

    /// The shared app is tested with the same files.
    func testTheSameIsFoundAsInTheOtherApp() throws {
        for name in ["browser", "instructions", "layout", "turned", "shared", "spoken", "pictures", "tagged", "scan"] {
            let document = try PDFWork.open(made(name + ".pdf")), editor = try PageEditor(PDFWork.open(made(name + ".pdf")))
            for (index, wanted) in try JSONDecoder().decode([Expected].self, from: made(name + ".json")).enumerated() {
                let page = editor.page(index), what = "\(name) \(index)"
                for line in page.lines { print("EDIT", what, line.text, line.box, line.size, line.face, line.color) }
                XCTAssertEqual(page.isScan, wanted.isScan, what)
                // A picture that is the whole page is not offered here.
                XCTAssertEqual(page.pictures.count, wanted.isScan ? 0 : wanted.pictures.count, what)
                for expected in wanted.lines where expected.isLevel {
                    guard let line = page.lines.first(where: { $0.text == expected.text }) else {
                        XCTFail("\(what): \(expected.text) is not in \(page.lines.map(\.text))")
                        continue
                    }
                    XCTAssertEqual(line.size, expected.size, accuracy: 0.2, "\(what) \(line.text)")
                    XCTAssertEqual(line.face, TextFace(isSerif: expected.family == "serif", isBold: expected.isBold), "\(what) \(line.text)")
                    XCTAssertEqual(line.color.map { String(format: "%02x", Int(($0 * 255).rounded())) }.joined(), expected.color, "\(what) \(line.text)")
                    XCTAssertEqual(line.length, expected.box[2], accuracy: 4, "\(what) \(line.text)")
                    guard document.page(at: index)!.rotation == 0 else { continue }
                    XCTAssertEqual(page.room.maxY - line.start.y, expected.baseline, accuracy: 1, "\(what) \(line.text)")
                }
            }
        }
    }

    /// Takes out each line and picture alone. Then every other line must stay, and nothing outside its place may look different.
    func testEachPartGoesAlone() throws {
        for name in ["browser", "instructions", "layout", "turned", "shared", "spoken", "pictures", "tagged", "scan"] {
            let editor = try PageEditor(PDFWork.open(made(name + ".pdf"))), document = try PDFWork.open(made(name + ".pdf")), before = try written(document)
            for index in 0..<document.pageCount {
                let page = editor.page(index)
                let parts = page.lines.map { (PageEdit(goneLines: [$0.number!]), $0.box) } + page.pictures.map { (PageEdit(gonePictures: [$0.id]), $0.box) }
                for (edit, box) in parts {
                    let result = try PDFWork.open(editor.finished([index: edit], like: document)), what = "\(name) \(index) \(edit)"
                    if document.page(at: index)!.rotation == 0 {
                        let difference = changed(before.page(at: index)!, result.page(at: index)!)
                        XCTAssertFalse(difference.isNull, what)
                        XCTAssertTrue(box.insetBy(dx: -3, dy: -3).contains(difference), "\(what) \(difference) is outside \(box)")
                    }
                    let left = try PageEditor(result).page(index)
                    XCTAssertEqual(left.lines.map(\.text), page.lines.filter { !edit.goneLines.contains($0.number!) }.map(\.text), what)
                    XCTAssertEqual(left.pictures.count, page.pictures.count - edit.gonePictures.count, what)
                }
            }
        }
    }

    func testPagesThatShareTheirInstructions() throws {
        let editor = try PageEditor(PDFWork.open(made("shared.pdf"))), document = try PDFWork.open(made("shared.pdf"))
        let one = try PDFWork.open(editor.finished([0: PageEdit(goneLines: [0])], like: document))
        XCTAssertFalse((one.page(at: 0)!.string ?? "").contains("On both pages"))
        XCTAssertTrue((one.page(at: 1)!.string ?? "").contains("On both pages"))
        let both = try PDFWork.open(editor.finished([0: PageEdit(goneLines: [0]), 1: PageEdit(gonePictures: [0]), 3: PageEdit(goneLines: [0])], like: document))
        XCTAssertFalse((both.page(at: 0)!.string ?? "").contains("On both pages"))
        XCTAssertTrue((both.page(at: 1)!.string ?? "").contains("On both pages"))
        XCTAssertEqual(try PageEditor(both).page(1).pictures.count, 0)
        XCTAssertEqual(try PageEditor(both).page(0).pictures.count, 1)
    }

    func testWordsForScreenReadersGoToo() throws {
        let editor = try PageEditor(PDFWork.open(made("spoken.pdf"))), document = try PDFWork.open(made("spoken.pdf"))
        let line = try XCTUnwrap(editor.page(0).lines.first { $0.text == "Secret one" })
        let result = try SavedFile(editor.finished([0: PageEdit(goneLines: [line.number!])], like: document))
        XCTAssertFalse(String(decoding: try result.instructions(of: 0), as: UTF8.self).contains("ActualText (Secret one"))
    }

    /// A file with a password goes through more hands. It keeps its links, or it isn't edited at all.
    func testALockedFormKeepsItsParts() throws {
        for name in ["form", "guide"] {
            let password = "sun&sea"
            let locked = try PDFWork.locked(PDFWork.open(data(name)), password: password)
            let document = try PDFWork.open(locked, password: password)
            if PDFWork.hasMoreThanPages(document) {
                XCTAssertThrowsError(try PageEditor(PDFWork.open(locked, password: password)), name)
                continue
            }
            XCTAssertEqual(name, "guide", "A form is more than pages")
            let editor = try PageEditor(PDFWork.open(locked, password: password))
            let number = try XCTUnwrap(editor.page(0).lines.first?.number)
            let result = try PDFWork.open(editor.finished([0: PageEdit(goneLines: [number])], like: document), password: password)
            func parts(_ document: PDFDocument) -> [String] {
                (0..<document.pageCount).flatMap { index in
                    document.page(at: index)!.annotations.map { part in
                        let target = (part.action as? PDFActionGoTo)?.destination ?? part.destination
                        return "\(part.type ?? "") \(part.fieldName ?? "") \(part.widgetStringValue ?? "") \(part.url?.absoluteString ?? "") \(target?.page.map { document.index(for: $0) } ?? -1)"
                    }
                }
            }
            XCTAssertEqual(parts(result), parts(document), name)
            XCTAssertEqual(PDFWork.hasMoreThanPages(result), PDFWork.hasMoreThanPages(document), name)
        }
    }

    /// PDFKit must write a file again that nobody changed. Otherwise `SavedFile` would see what somebody else wrote.
    func testWhatPDFKitDoesWithAnUnchangedFile() throws {
        for name in ["edit", "beta", "form", "guide", "borrowed", "old_font"] {
            let bytes = try data(name), plain = try PDFWork.plain(PDFWork.open(bytes))
            XCTAssertNotEqual(plain, bytes, name)
            XCTAssertNoThrow(try SavedFile(plain), name)
        }
        let locked = try PDFWork.plain(PDFWork.open(data("locked"), password: "secret"))
        print("EDIT unchanged locked", (try? SavedFile(locked)) != nil, PDFDocument(data: locked)?.isEncrypted ?? false)
    }

    // MARK: The reader of raw files

    /// A page with these instructions. `start` and `table` can spoil the list of objects.
    private func raw(_ instructions: String, resources: String = "/Font<</F1 5 0 R>>", font: String = "/Subtype/Type1/BaseFont/Helvetica/FirstChar 32/Widths[250 300]",
                     table: String? = nil) -> Data {
        let objects = [
            "<</Type/Catalog/Pages 2 0 R>>", "<</Type/Pages/Count 1/Kids[3 0 R]>>",
            "<</Type/Page/Parent 2 0 R/MediaBox[0 0 200 200]/Contents 4 0 R/Resources<<\(resources)>>>>",
            "<</Length \(instructions.utf8.count)>>\nstream\n\(instructions)\nendstream", "<</Type/Font\(font)>>",
        ]
        var file = "%PDF-1.4\n", places: [Int] = []
        for (number, object) in objects.enumerated() {
            places.append(file.utf8.count)
            file += "\(number + 1) 0 obj\n\(object)\nendobj\n"
        }
        let start = file.utf8.count
        file += table ?? "xref\n0 6\n0000000000 65535 f \n" + places.map { String(format: "%010d 00000 n \n", $0) }.joined()
        return Data((file + "trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n\(start)\n%%EOF\n").utf8)
    }

    func testInksAreNotTakenForGrey() throws {
        func color(_ space: String, _ value: String) throws -> [CGFloat]? {
            let file = try SavedFile(raw("/C1 cs \(value) scn BT /F1 12 Tf 10 10 Td (  ) Tj ET", resources: "/Font<</F1 5 0 R>>/ColorSpace<</C1 \(space)>>"))
            return try PageInstructions(file, page: 0).words.first?.color
        }
        XCTAssertNil(try color("[/Separation/Black/DeviceGray<</FunctionType 2/Domain[0 1]/N 1/C0[1]/C1[0]>>]", "1"), "Full ink is not white")
        XCTAssertEqual(try color("[/CalGray<<>>]", "0.5"), [0.5, 0.5, 0.5])
        XCTAssertEqual(try color("/DeviceRGB", "1 0 0"), [1, 0, 0])
        XCTAssertNil(try color("[/Indexed/DeviceRGB 1<000000ffffff>]", "1"))
    }

    func testDamagedFilesDoNoHarm() throws {
        let big = "99999999999999999999"
        for words in ["\(big) Tr", "1 0 0 1 \(big) \(big) cm", String(repeating: "Q ", count: 50), String(repeating: "q ", count: 50), "/F1 \(big) Tf"] {
            _ = try PageInstructions(SavedFile(raw("\(words) BT /F1 12 Tf (  ) Tj ET")), page: 0).lines()
        }
        for font in ["/FirstChar \(big)/Widths[1]", "/FirstChar -5/Widths[1]", "/Subtype/Type0/Encoding/Identity-H/DescendantFonts[<</W[-9000000000000000000 9000000000000000000 5]>>]",
                     "/Subtype/Type0/Encoding/Identity-H/DescendantFonts[<</W[9223372036854775807[1 2]]>>]"] {
            _ = try PageInstructions(SavedFile(raw("BT /F1 12 Tf (  ) Tj ET", font: font)), page: 0).lines()
        }
        for table in ["xref\n\(Int.max) 5\n", "xref\n200000000 1\n0000000009 00000 n \n", "xref\n0 2\n-000000009 00000 n \n0000000009 00000 n \n", "xref\n0 -4\n"] {
            XCTAssertThrowsError(try SavedFile(raw("", table: table)), table)
        }
        // Damaged instructions make a page that can't be edited, and no crash.
        for words in ["BT (", "BI /W 1 ID x", "[[[[[", "<<", String(repeating: "[", count: 5000), "BT <4 Tj"] {
            XCTAssertThrowsError(try PageInstructions(SavedFile(raw(words)), page: 0), words)
        }
    }

    /// Everything that is in a file, with all pages unpacked.
    private func everything(in file: SavedFile, _ data: Data) throws -> String {
        try String(decoding: data, as: UTF8.self) + file.pages.indices.map { String(decoding: try file.instructions(of: $0), as: UTF8.self) }.joined()
    }

    /// The file without some words and pictures of a page, and all that is in it.
    private func taken(_ data: Data, page: Int = 0, lines: [Int] = [], pictures: [Int] = []) throws -> (data: Data, all: String) {
        let file = try SavedFile(data), instructions = try PageInstructions(file, page: page), found = instructions.lines()
        let gone = pictures.map { instructions.pictures[$0] }, words = lines.flatMap { found[$0] } + instructions.hidden(on: gone)
        let change = SavedFile.Change(instructions: try instructions.without(words: words, pictures: gone),
                                      unused: instructions.unused(words: words, pictures: gone), numbers: instructions.numbers(of: words))
        let result = try file.with([page: change])
        return (result, try everything(in: SavedFile(result), result))
    }

    private func count(_ words: String, in all: String) -> Int {
        let hex = words.utf8.map { String(format: "%02x", $0) }.joined()
        return all.components(separatedBy: words).count + all.components(separatedBy: hex).count - 2
    }

    func testNothingElseInTheFileKeepsTheWords() throws {
        let tagged = try made("tagged.pdf")
        let noName = try taken(tagged, lines: [0]).all
        XCTAssertEqual(count("Secret name", in: noName), 0)
        XCTAssertEqual(count("Secret sum", in: noName), 3, "On the page, and twice for screen readers")
        XCTAssertEqual(count("Open words", in: noName), 2)
        XCTAssertEqual(count("Lang", in: noName), 1)
        XCTAssertEqual(count("Secret", in: try taken(tagged, lines: [0, 1]).all), 0)
    }

    func testAScanTakesItsWordsAlong() throws {
        let scan = try made("scan.pdf")
        XCTAssertGreaterThan(count("Words of", in: try everything(in: SavedFile(scan), scan)), 0)
        let without = try taken(scan, pictures: [0]).all
        XCTAssertEqual(count("Words of", in: without), 0)
        XCTAssertEqual(count("/Image", in: without), 0, "It is in a list for both pages")
        XCTAssertGreaterThan(count("Another page", in: without), 0)
    }

    /// The other app draws a changed line as a picture, with its words unseen on top and in the name of the part.
    func testALineChangedInTheOtherAppGoesAsAWhole() throws {
        let facts = "/EditedLine <</Text [83 101 97] /Box [0.1 0.1 0.8 0.8] /Look [0 0 0 0 0]>> BDC"
        let unseen = "q BT 3 Tr /NewText1 12 Tf 1 0 0 1 30 32 Tm <2021> Tj ET Q", picture = "q 60 0 0 20 30 30 cm /P1 Do Q"
        let rest = "BT /F1 12 Tf 10 100 Td (  ) Tj ET"
        let lists = "/Font<</F1<</Type/Font/Subtype/Type1/BaseFont/Helvetica/FirstChar 32/Widths[250]>>/NewText1 5 0 R>>/XObject<</P1<</Subtype/Image>>>>"
        let font = "/Subtype/Type3/FontMatrix[0.001 0 0 0.001 0 0]/FirstChar 32/Widths[400 400]/Encoding<</Differences[32/OwnLetter/OwnLetter]>>"
        func without(_ part: String) throws -> String {
            let data = raw(rest + "\n" + part + "\n" + rest, resources: lists, font: font), page = try PageInstructions(SavedFile(data), page: 0)
            XCTAssertEqual(page.lines().count, 1, "Unseen words are no line")
            let all = try taken(data, pictures: [0]).all
            XCTAssertEqual(count("OwnLetter", in: all), 0, "Its font names its letters")
            XCTAssertEqual(count("NewText1 5", in: all), 0)
            XCTAssertEqual(count("83 101 97", in: all), 0, "The name of the part has its words")
            XCTAssertEqual(count("<2021>", in: all), 0)
            XCTAssertEqual(count("Helvetica", in: all), 1, "The font of other words stays")
            return all
        }
        XCTAssertEqual(count("EditedLine", in: try without("\(facts)\n\(picture)\n\(unseen)\nEMC")), 0)
        XCTAssertEqual(count("NewText1", in: try without("\(facts)\n\(picture)\n\(unseen)\nEMC")), 0)
        // Something else of the page is in the part, so only the words go.
        XCTAssertEqual(count("0 0 9 9 re f", in: try without("\(facts)\n\(picture)\n\(unseen)\n0 0 9 9 re f\nEMC")), 1)
        XCTAssertEqual(count("0 0 9 9 re f", in: try without("\(facts)\n\(picture)\n\(unseen) /Other BMC q 0 0 9 9 re f Q EMC\nEMC")), 1)
        for other in ["q 0 0 9 9 re f Q", "q BI /W 1 /H 1 ID x EI 0 0 9 9 re f Q"] {
            XCTAssertEqual(count("0 0 9 9 re f", in: try without("\(facts)\n\(picture)\n\(unseen)\n\(other)\nEMC")), 1)
        }
        // The mark has words for screen readers too, and what follows it stays whole.
        let spoken = facts.replacingOccurrences(of: ">> BDC", with: " /ActualText (Sea and a lot more words than before) /MCID 3>> BDC")
        let all = try without("\(spoken)\n\(picture)\n\(unseen)\n0 0 9 9 re f EMC")
        XCTAssertEqual(count("Sea", in: all), 0)
        XCTAssertEqual(count("/MCID 3", in: all), 1)
        XCTAssertEqual(count("q 60 0 0 20 30 30 cm", in: all), 1)
        // A line in a line, as nobody writes it.
        _ = try without("\(facts)\n\(facts)\n\(picture)\n\(unseen)\nEMC\nEMC")
        // The part is never closed. Unseen words far away are not its own.
        let far = "BT 3 Tr /F1 12 Tf 10 150 Td (!!) Tj ET"
        XCTAssertEqual(count("(!!)", in: try without("\(facts)\n\(picture)\n\(unseen)\n\(far)")), 1)

        // Only a photo behind the line goes.
        let photo = "q 100 0 0 90 10 10 cm /P1 Do Q"
        let kept = try taken(raw("\(photo)\n\(facts)\n\(picture)\n\(unseen)\nEMC", resources: lists, font: font), pictures: [0]).all
        XCTAssertEqual(count("<2021>", in: kept), 1)
        XCTAssertEqual(count("83 101 97", in: kept), 1)
        XCTAssertEqual(count("/P1 Do", in: kept), 1)
    }

    func testAPictureOnTwoPagesGoesWithTheSecond() throws {
        let shared = try made("shared.pdf"), before = count("/Image", in: try everything(in: SavedFile(shared), shared))
        let one = try taken(shared, page: 0, pictures: [0])
        XCTAssertEqual(count("/Image", in: one.all), before)
        let two = try taken(one.data, page: 1, pictures: [0])
        XCTAssertEqual(count("/Image", in: two.all), before - 1)
    }

    func testPagesMadeToFillTheMemoryAreRefused() throws {
        for words in [String(repeating: "/A BMC ", count: 20_000) + "BT /F1 9 Tf " + String(repeating: "(a) Tj ", count: 20_000) + "ET",
                      String(repeating: "1 ", count: 1_200_000) + "ET", "BT /F1 9 Tf [" + String(repeating: "1 ", count: 2_100_000) + "(a)] TJ ET",
                      String(repeating: "q ", count: 20_000)] {
            XCTAssertThrowsError(try PageInstructions(SavedFile(raw(words)), page: 0), String(words.prefix(20)))
        }
    }

    func testAPageWithVeryManyPieces() throws {
        let words = (0..<100).flatMap { y in (0..<180).map { x in "1 0 0 1 \(5 + CGFloat(x) * 1.6) \(395 - CGFloat(y) * 3.9) Tm ( ) Tj" } }.joined(separator: " ")
        let start = Date()
        XCTAssertEqual(try PageInstructions(SavedFile(raw("BT /F1 2 Tf \(words) ET")), page: 0).lines().count, 100)
        XCTAssertEqual(Date().timeIntervalSince(start) < 10, true)
    }

    func testADeletedPictureLeavesTheFile() throws {
        let editor = try PageEditor(PDFWork.open(data("edit"))), document = try PDFWork.open(data("edit"))
        let picture = try XCTUnwrap(editor.page(0).pictures.first)
        let without = try editor.finished([0: PageEdit(gonePictures: [picture.id])], like: document)
        XCTAssertNil(without.range(of: Data("/Subtype /Image".utf8)))
        XCTAssertNil(without.range(of: Data("/Subtype/Image".utf8)))
    }
}
