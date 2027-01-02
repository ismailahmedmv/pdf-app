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
        var typing = EditTool.Typing(page: 0, old: line, now: line, settled: "", cursor: 0)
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
        try open(data(name), name)
    }

    private func open(_ data: Data, _ name: String) throws -> ReaderModel {
        let url = try library.save(data, name: name)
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
        return (model, try await edit(model))
    }

    private func edit(_ model: ReaderModel) async throws -> EditTool {
        model.start(ReaderMode.edit)
        try await wait("tool \(model.message ?? "")") { model.mode == .edit }
        let tool = try XCTUnwrap(model.editTool)
        try await wait("page") { tool.page(0) != nil }
        return tool
    }

    /// PDFKit's copies don't say which letters these are, so they come from the file as it was opened, also later.
    func testDhivehiFromAnOfficeProgramCanBeEditedAgainAndAgain() async throws {
        let model = try open(made("dhivehi_office.pdf"), "office")
        var tool = try await edit(model)
        let texts = tool.lines(0).map(\.text), first = try XCTUnwrap(tool.lines(0).first { $0.text == "ބޮޑު ބަނދަރު އިނގިރޭސި ބަހުން" })
        XCTAssertEqual(texts.count, 10)
        tool.edit(first, page: 0)
        tool.write("Harbour")
        // Unfinished work comes from another copy, and has to change the same line.
        try await wait("preview") { (model.document.page(at: 0) as? DarkPage)?.standIn != nil }
        let draft = try DarkPage.withoutDark { try PDFWork.open(XCTUnwrap(model.coverDraft)(PDFWork.open(PDFWork.write(model.document)))) }
        let left = try PageEditor(draft, source: model.source).page(0).lines
        XCTAssertTrue(left.contains { $0.text == "Harbour" })
        XCTAssertFalse(left.contains { $0.text != "Harbour" && abs($0.start.y - first.start.y) < 3 }, "The old line is gone")
        XCTAssertTrue(left.contains { abs($0.start.y - tool.lines(0)[0].start.y) < 3 }, "And no other one")
        model.finishTool()
        try await wait("done \(model.message ?? "")") { model.mode == .reading && !model.busy }
        tool = try await edit(model)
        XCTAssertEqual(tool.lines(0).map(\.text).sorted(), (texts.filter { $0 != first.text } + ["Harbour"]).sorted())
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
        let draft = try DarkPage.withoutDark { try PDFWork.open(XCTUnwrap(model.coverDraft)(PDFWork.open(PDFWork.write(before)))) }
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
                    guard let line = page.lines.first(where: { $0.text.replacingOccurrences(of: " +", with: " ", options: .regularExpression) == expected.text }) else {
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

    /// The same lines from Chrome and from LibreOffice, on a page for each font. Both write a letter and its vowel sign as one
    /// shape or as two, each in its own way.
    func testDhivehiFromOtherProgramsIsReadAsItWasWritten() throws {
        for name in ["dhivehi", "signs", "numbers"] {
            let wanted = try String(decoding: made(name + ".txt"), as: UTF8.self).split(separator: "\n").map(String.init)
            for program in ["browser", "office"] {
                let document = try PDFWork.open(made("\(name)_\(program).pdf")), editor = try PageEditor(document)
                try keep(PDFWork.plain(document), "\(name)-\(program)")
                var found: [String] = []
                for page in 0..<document.pageCount { found += editor.page(page).lines.sorted { $0.start.y > $1.start.y }.map(\.text) }
                XCTAssertEqual(found.sorted(), Array(repeating: wanted, count: name == "dhivehi" ? 2 : 1).joined().sorted(), "\(name) \(program)")
            }
        }
    }

    /// Otherwise a change in one word would turn a date or a phone number around that nobody touched.
    func testNumbersBesideDhivehiLookTheSameWhenTheLineIsWrittenAgain() throws {
        for program in ["browser", "office"] {
            let data = try made("numbers_\(program).pdf"), document = try PDFWork.open(data)
            let editor = try PageEditor(document, source: OriginalPage.Source(file: data, password: nil, pages: [(0, [])])), lines = editor.page(0).lines
            XCTAssertEqual(lines.count, 18)
            for line in lines {
                let new = line.with(line.text, face: line.face, wanted: line.wanted, on: document.page(at: 0)!.bounds(for: .cropBox))
                let result = try PDFWork.open(editor.finished([0: PageEdit(goneLines: [line.number!], added: [new])], like: document))
                let again = try PageEditor(result).page(0).lines.filter { abs($0.start.y - line.start.y) < 3 }
                // In the middle of a word, the Arabic and the Persian yeh are one shape.
                XCTAssertEqual(again.map { $0.text.replacingOccurrences(of: "\u{6CC}", with: "\u{64A}") }, [line.text], program)
            }
        }
    }

    func testMoreWordsThanFitAreNotAdded() async throws {
        let line = EditLine(text: "Short", wanted: 20, size: 20, color: [0, 0, 0], start: CGPoint(x: 100, y: 100), end: CGPoint(x: 150, y: 100), turn: 0)
        let page = CGRect(x: 0, y: 0, width: 300, height: 300)
        func fits(_ text: String, _ old: EditLine) -> Bool { old.with(text, face: old.face, wanted: old.wanted, on: page).hasRoom(from: old) }
        XCTAssertTrue(fits("Short and a few more", line))
        XCTAssertFalse(fits(String(repeating: "many words ", count: 6), line))
        // Letters that were small before may stay so.
        var small = line
        (small.wanted, small.size) = (3, 3)
        XCTAssertTrue(fits("Shorter", small))
        // Taking the same line up again and again doesn't make it smaller and smaller.
        var again = line, words = "Short"
        while fits(words + " x", again), words.count < 500 { words += " x"; again = again.with(words, face: again.face, wanted: again.wanted, on: page) }
        XCTAssertEqual(again.size, 14, accuracy: 1)
    }

    /// Unfinished work is written from another copy, with the numbers of the lines of this one.
    func testAnotherCopyHasTheSameLines() throws {
        let samples = try ["dhivehi_office", "dhivehi_browser", "signs_office", "signs_browser", "numbers_office", "numbers_browser", "browser", "layout", "tagged"].map { ($0, try made($0 + ".pdf")) }
            + ["edit", "beta", "offset", "guide", "old_font", "turned"].map { ($0, try data($0)) }
        for (name, data) in samples {
            let document = try PDFWork.open(data), source = OriginalPage.Source(file: data, password: nil, pages: (0..<document.pageCount).map { ($0, []) })
            let one = try PageEditor(document, source: source), other = try PageEditor(PDFWork.open(PDFWork.write(PDFWork.open(data))), source: source)
            for page in 0..<document.pageCount {
                let lines = one.page(page).lines, others = other.page(page).lines
                XCTAssertEqual(lines.map(\.text), others.map(\.text), name)
                for (line, same) in zip(lines, others) { XCTAssertLessThan(hypot(line.start.x - same.start.x, line.start.y - same.start.y), 1, "\(name) \(line.text)") }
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
                     table: String? = nil, page: String = "", more: [String] = [], kids: String = "3 0 R", root: String = "") -> Data {
        let objects = [
            "<</Type/Catalog/Pages 2 0 R\(root)>>", "<</Type/Pages/Count 1/Kids[\(kids)]>>",
            "<</Type/Page/Parent 2 0 R/MediaBox[0 0 200 200]/Contents 4 0 R/Resources<<\(resources)>>\(page)>>",
            "<</Length \(instructions.utf8.count)>>\nstream\n\(instructions)\nendstream", "<</Type/Font\(font)>>",
        ] + more
        var file = "%PDF-1.4\n", places: [Int] = []
        for (number, object) in objects.enumerated() {
            places.append(file.utf8.count)
            file += "\(number + 1) 0 obj\n\(object)\nendobj\n"
        }
        let start = file.utf8.count
        file += table ?? "xref\n0 \(objects.count + 1)\n0000000000 65535 f \n" + places.map { String(format: "%010d 00000 n \n", $0) }.joined()
        return Data((file + "trailer\n<</Size \(objects.count + 1)/Root 1 0 R>>\nstartxref\n\(start)\n%%EOF\n").utf8)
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
    private func taken(_ data: Data, page: Int = 0, lines: [Int] = [], pictures: [Int] = [], new: [PageLinks.NewLine] = []) throws -> (data: Data, all: String) {
        let file = try SavedFile(data), instructions = try PageInstructions(file, page: page), found = instructions.lines() ?? []
        let gone = pictures.map { instructions.pictures[$0] }, goneLines = lines.map { found[$0] }
        let words = try goneLines.flatMap { $0 } + instructions.hidden(on: gone) + (instructions.copies(of: goneLines, in: CGRect(x: 0, y: 0, width: 400, height: 400)))
        let change = SavedFile.Change(instructions: try instructions.without(words: words, pictures: gone),
                                      unused: instructions.unused(words: words, pictures: gone), numbers: instructions.numbers(of: words),
                                      links: try PageLinks(instructions, lines: goneLines, pictures: gone, new: new).changes(in: file, page: page))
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
            XCTAssertEqual(page.lines()?.count, 0, "Unseen words are no line")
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
        // Letters are counted before they are read, in one string and in several.
        let many = "(" + String(repeating: "a", count: 160_000) + ")", wide = "/Subtype/Type0/BaseFont/A/Encoding/Identity-H/DescendantFonts[<<>>]"
        XCTAssertEqual(try PageInstructions(SavedFile(raw("BT /F1 9 Tf \(many) Tj ET")), page: 0).words.first?.shapes.count, 160_000)
        XCTAssertEqual(try PageInstructions(SavedFile(raw("BT /F1 9 Tf [\(many)\(many)] TJ ET", font: wide)), page: 0).words.first?.shapes.count, 160_000)
        let start = Date()
        for (words, font) in [("[\(many)\(many)] TJ", EditTests.even), ("(" + String(repeating: "a", count: 8_000_000) + ") Tj", wide)] {
            XCTAssertThrowsError(try PageInstructions(SavedFile(raw("BT /F1 9 Tf \(words) ET", font: font)), page: 0))
        }
        XCTAssertEqual(Date().timeIntervalSince(start) < 20, true)
    }

    func testWordsThatSwiftTakesForNumbers() throws {
        for word in ["nan", "NaN", "inf", "-infinity", "1e999"] {
            XCTAssertNil(PDFItem.word(word).number, word)
            XCTAssertNil(PDFItem.word(word).int, word)
            _ = try PageInstructions(SavedFile(raw("\(word) 0 0 1 0 0 cm BT /F1 12 Tf 10 \(word) Td (  ) Tj ET")), page: 0).lines()
        }
        XCTAssertEqual(PDFItem.word("-1.5").number, -1.5)
        XCTAssertEqual(PDFItem.word("12").int, 12)
    }

    func testTheRoomOfADrawing() throws {
        func drawings(_ about: String) throws -> [CGRect] {
            try PageInstructions(SavedFile(raw("q 1 0 0 1 5 5 cm /X Do Q", resources: "/XObject<</X<</Subtype/Form\(about)>>>>", more: ["[0 0 50 40]", "[2 0 0 2 10 10]"])), page: 0).drawings
        }
        XCTAssertEqual(try drawings("/BBox[50 40 0 0]"), [CGRect(x: 5, y: 5, width: 50, height: 40)])
        XCTAssertEqual(try drawings("/BBox 6 0 R/Matrix 7 0 R"), [CGRect(x: 15, y: 15, width: 100, height: 80)])
        XCTAssertEqual(try drawings("/BBox 6 0 R/Matrix[2 0 0]"), [CGRect(x: 5, y: 5, width: 50, height: 40)])
        for box in ["", "/BBox 5", "/BBox[]", "/BBox[0 0 50]", "/BBox[0 0 50 40 1]", "/BBox[0 0/A 40]", "/BBox[0 0 nan 40]", "/BBox[0 0 inf 40]", "/BBox 99 0 R"] { XCTAssertEqual(try drawings(box), [], box) }
    }

    /// A small file can let thousands of names stand for the same long list.
    func testWhatManyNamesShareIsReadOnce() throws {
        let many = 5000, long = String(repeating: "0 ", count: 100_000)
        func names(_ start: String, _ what: String) -> String { (0..<many).map { "/\(start)\($0) \(what)" }.joined() }
        let lists = "/ColorSpace<<\(names("C", "6 0 R"))>>/Font<</F1 5 0 R\(names("F1x", "8 0 R"))>>/ExtGState<</G<</Font[5 0 R 12]>>\(names("G", "<</Font 9 0 R>>"))>>"
            + "/XObject<</X<</Subtype/Form/BBox[0 0 50 40]>>\(names("X", "<</Subtype/Form/BBox 9 0 R/Matrix 9 0 R>>"))>>"
        let used = (0..<many).map { "/C\($0) cs /G\($0) gs /X\($0) Do BT /F1x\($0) 9 Tf (  ) Tj ET" }.joined(separator: "\n")
        let data = raw("\(used) /X Do /C1 cs 1 0 0 sc /G gs BT (  ) Tj ET", resources: lists, more: [
            "[/ICCBased \(long) 7 0 R]", "<</N 3/Length 1>>\nstream\nx\nendstream", "<</Type/Font/Subtype/Type1/BaseFont/Courier/FirstChar 32/Widths[600]/Long[\(long)]>>", "[\(long)]"])
        let start = Date(), page = try PageInstructions(SavedFile(data), page: 0)
        XCTAssertEqual(Date().timeIntervalSince(start) < 20, true)
        XCTAssertEqual(page.words.count, many + 1)
        XCTAssertEqual(page.words.first?.family, "courier")
        XCTAssertEqual(page.words.last?.family, "helvetica", "From the state of the page")
        XCTAssertEqual(page.words.last?.size, 12)
        XCTAssertEqual(page.words.last?.color, [1, 0, 0])
        XCTAssertEqual(page.drawings, [CGRect(x: 0, y: 0, width: 50, height: 40)])
    }

    /// The same for what the fonts themselves lead to.
    func testWhatManyFontsShareIsReadOnce() throws {
        let many = 2000, long = "[\(String(repeating: "0 ", count: 100_000))]"
        let fonts = (0..<many).map { "/F1x\($0)<</Type/Font/Subtype/Type1/BaseFont/A/FirstChar 32/Widths[600]/FontDescriptor 6 0 R>>" }.joined()
        let used = (0..<many).map { "/F1x\($0) 9 Tf (  ) Tj" }.joined(separator: " ")
        let wide = "/Subtype/Type1/BaseFont/Helvetica/FirstChar 32/Widths[\(String(repeating: "7 0 R ", count: 20_000))]"
        let data = raw("BT \(used) /F1 9 Tf (  ) Tj ET", resources: "/Font<</F1 5 0 R\(fonts)>>", font: wide, more: ["<</Flags 1/Long\(long)>>", long])
        let start = Date(), page = try PageInstructions(SavedFile(data), page: 0)
        XCTAssertEqual(Date().timeIntervalSince(start) < 20, true)
        XCTAssertEqual(page.words.count, many + 1)
        XCTAssertEqual(page.words.first?.isFixed, true)
        // A font that leads to nothing is still not known.
        for missing in ["/FirstChar 32/Widths[9 0 R]", "/FirstChar 32/Widths[250]/FontDescriptor 9 0 R"] {
            XCTAssertNil(try PageInstructions(SavedFile(raw("BT /F1 9 Tf ( ) Tj ET", font: "/Subtype/Type1/BaseFont/Helvetica\(missing)")), page: 0).words.first?.end, missing)
        }
    }

    func testAPageThatLeadsToTooMuchIsRefused() throws {
        func page(_ count: Int) throws -> PageInstructions {
            let list = "[/CalRGB \(String(repeating: "0 ", count: 150_000))]"
            let used = (0..<count).map { "/C\($0) cs" }.joined(separator: " "), names = (0..<count).map { "/C\($0) \($0 + 6) 0 R" }.joined()
            return try PageInstructions(SavedFile(raw(used, resources: "/ColorSpace<<\(names)>>", more: Array(repeating: list, count: count))), page: 0)
        }
        XCTAssertNoThrow(try page(3))
        XCTAssertThrowsError(try page(15))
    }

    func testBytesWrittenAsLetters() throws {
        func bytes(_ letters: String, most: Int) throws -> [UInt8] {
            try SavedFile(raw("", more: ["<</Filter/ASCII85Decode/Length \(letters.utf8.count)>>\nstream\n\(letters)\nendstream"])).stream(6, most: most)
        }
        XCTAssertEqual(try bytes("87cUR~>", most: 4), Array("Hell".utf8))
        XCTAssertEqual(try bytes("zz~>", most: 8), Array(repeating: 0, count: 8))
        XCTAssertThrowsError(try bytes("87cURz~>", most: 7))
        let start = Date()
        XCTAssertThrowsError(try bytes(String(repeating: "z", count: 10_000_000) + "~>", most: 1000))
        XCTAssertEqual(Date().timeIntervalSince(start) < 10, true)
    }

    // MARK: The page as somebody else wrote it

    private func letters(_ data: Data) throws -> PageInstructions? {
        let document = try XCTUnwrap(PDFDocument(data: data))
        return withExtendedLifetime(document) { document.page(at: 0)?.pageRef.flatMap(OriginalPage.letters) }
    }

    /// `data` in a stream that is packed so many times.
    private func packed(_ data: Data, times: Int = 1) -> String {
        let hex = (0..<times).reduce(data) { data, _ in Packing.pack(data).data }.map { String(format: "%02x", $0) }.joined() + ">"
        return "<</Filter[/ASCIIHexDecode\(String(repeating: "/FlateDecode", count: times))]/Length \(hex.utf8.count)>>\nstream\n\(hex)\nendstream"
    }

    func testOnlyWhatTellsTheLettersIsUnpacked() throws {
        let list = Data("1 beginbfchar <41> <0042> endbfchar".utf8), font = EditTests.even + "/ToUnicode 6 0 R", words = at(20, 100, "A")
        XCTAssertEqual(try letters(raw(words, font: font, more: [packed(list)]))?.words.first?.shapes.first?.text, "B")
        XCTAssertNil(try letters(raw(words, font: font, more: [packed(list, times: 2)])), "Nobody packs twice, and it can hide any size")
        let large = packed(Data(count: 5 << 20))
        XCTAssertNil(try letters(raw(words, font: font, more: [large])), "No font has such a list")
        // How much a packed list holds is only known afterwards, so a long one is not unpacked.
        var number: UInt32 = 1
        let noise = Data((0..<400_000).map { _ in
            number = number &* 1_664_525 &+ 1_013_904_223
            return UInt8(48 + number >> 26)
        })
        var long = Data("%".utf8)
        long.append(noise)
        long.append(Data("\n".utf8))
        long.append(list)
        XCTAssertEqual(try letters(raw(words, font: font, more: [packed(long, times: 0)]))?.words.first?.shapes.first?.text, "B")
        XCTAssertNil(try letters(raw(words, font: font, more: [packed(long)])))
        // More than there is room for, in places that say nothing about letters.
        let states = (0..<13).map { "/G\($0)<</HT \($0 + 6) 0 R>>" }.joined()
        let page = try letters(raw(words, resources: "/Font<</F1 5 0 R>>/ExtGState<<\(states)>>", font: EditTests.even, more: Array(repeating: large, count: 13)))
        XCTAssertEqual(page?.words.first?.shapes.first?.text, "A")
    }

    func testAPageWithAVeryLongListIsNotReadAgain() throws {
        func page(_ count: Int) throws -> PageInstructions? {
            let list = (0..<count).map { "/K\($0) 0" }.joined()
            return try letters(raw(at(20, 100, "A"), resources: "/Font<</F1 5 0 R>>/Properties<</P<<\(list)>>>>", font: EditTests.even))
        }
        XCTAssertEqual(try page(1000)?.words.count, 1)
        let start = Date()
        XCTAssertNil(try page(250_000))
        // Nobody reads a long text that is said about a part of the page, and writing it again would take minutes.
        let text = try letters(raw(at(20, 100, "A"), resources: "/Font<</F1 5 0 R>>/Properties<</P<</ActualText(\(String(repeating: "a", count: 20_000_000)))>>>>", font: EditTests.even))
        XCTAssertEqual(text?.words.count, 1)
        XCTAssertEqual(Date().timeIntervalSince(start) < 20, true)
    }

    func testAPageWithVeryManyPieces() throws {
        let words = (0..<100).flatMap { y in (0..<180).map { x in "1 0 0 1 \(5 + CGFloat(x) * 1.6) \(395 - CGFloat(y) * 3.9) Tm (!) Tj" } }.joined(separator: " ")
        let start = Date()
        XCTAssertEqual(try PageInstructions(SavedFile(raw("BT /F1 2 Tf \(words) ET")), page: 0).lines()?.count, 100)
        XCTAssertEqual(Date().timeIntervalSince(start) < 10, true)
    }

    // MARK: Columns, links and copies

    func testALongerLineKeepsOutOfTheNextColumn() throws {
        let editor = try PageEditor(PDFWork.open(raw(at(20, 100, "one bee") + at(70, 100, "a hound") + at(20, 80, "alone"), font: EditTests.even)))
        let page = editor.page(0)
        XCTAssertEqual(page.lines.map(\.text), ["one bee", "a hound", "alone"])
        for (line, most) in [(page.lines[0], CGFloat(70)), (page.lines[2], page.room.maxX)] {
            let new = line.with("many more words than there is any room for here", face: line.face, wanted: line.wanted,
                                on: line.room(beside: page.lines.filter { $0.id != line.id }, in: page.room))
            XCTAssertLessThan(new.box.maxX, most + 0.5)
            XCTAssertLessThan(new.size, line.size)
        }
    }

    /// Unfinished work of a file with a password must not hold words that anybody can read.
    func testUnfinishedWorkOfALockedFileIsLocked() throws {
        let words = "Ferry times tomorrow", document = try PDFWork.open(data("edit")), editor = try PageEditor(document)
        let line = try XCTUnwrap(editor.page(0).lines.first { !$0.text.isEmpty })
        let new = try editor.finished([0: PageEdit(goneLines: [XCTUnwrap(line.number)], added: [line.with(words, face: line.face, wanted: line.wanted, on: .infinite)])], like: document)
        let locked = try PDFWork.locked(PDFWork.open(new), password: "secret")
        for text in [words, line.text] { XCTAssertNil(locked.range(of: Data(text.utf8))) }
        XCTAssertTrue(try XCTUnwrap(PDFDocument(data: locked)).isLocked)
    }

    func testAVeryLongAddressIsShownInPart() throws {
        let long = try XCTUnwrap(URL(string: "https://example.com/" + String(repeating: "a", count: 100_000)))
        XCTAssertEqual(PDFScreen.shown(long).count, 300)
        XCTAssertTrue(PDFScreen.shown(long).hasPrefix("https://example.com/a"))
        XCTAssertEqual(PDFScreen.shown(try XCTUnwrap(URL(string: "https://example.com/b"))), "https://example.com/b")
        // Nothing in front of the real site can pass for it.
        for link in ["https://www.bank.example-\(String(repeating: "a", count: 300))@evil.example/", "https://www.bank.example@evil.example/"] {
            XCTAssertEqual(PDFScreen.shown(try XCTUnwrap(URL(string: link))), "https://evil.example/")
        }
        let deep = PDFScreen.shown(try XCTUnwrap(URL(string: "https://www.bank.example.\(String(repeating: "a.", count: 100))evil.example/")))
        XCTAssertTrue(deep.hasPrefix("https://…") && deep.hasSuffix("evil.example/"), deep)
    }


    /// Letters that are all 5.56 wide at a size of 10. A space is half of that.
    private static let even = "/Subtype/Type1/BaseFont/Helvetica/FirstChar 32/Widths[278 \(String(repeating: "556 ", count: 94))]"
    private func at(_ x: CGFloat, _ y: CGFloat, _ text: String, _ how: String = "/F1 10 Tf") -> String { "BT \(how) \(x) \(y) Td (\(text)) Tj ET " }
    private func width(_ text: String) -> CGFloat { text.reduce(0) { $0 + ($1 == " " ? 2.78 : 5.56) } }
    private func found(_ content: String, resources: String = "/Font<</F1 5 0 R>>") throws -> [String]? {
        try PageInstructions(SavedFile(raw(content, resources: resources, font: EditTests.even)), page: 0).lines()?.map { PageInstructions.text(of: $0)?.text ?? "" }
    }

    func testColumnsAndCellsStayApart() throws {
        let left = ["one dog and a hen", "one bee", "on and on and bang", "an ebb and a pond"], right = ["a hound had a bone", "e gap", "gone on a bend", "no end"]
        for room in [CGFloat(12), 5] {
            let x = 20 + left.map(width).max()! + room
            let rows = left.indices.map { at(20, 180 - CGFloat($0) * 12, left[$0]) + at(x, 180 - CGFloat($0) * 12, right[$0]) }.joined()
            let columns = left.indices.map { at(20, 180 - CGFloat($0) * 12, left[$0]) }.joined() + right.indices.map { at(x, 180 - CGFloat($0) * 12, right[$0]) }.joined()
            for content in [rows, columns] { XCTAssertEqual(try found(content)?.sorted(), (left + right).sorted(), "\(room)") }
        }
        let names = ["banana", "bread", "egg"], counts = ["100", "20", "3"]
        func table(_ room: CGFloat) -> String {
            names.indices.map { at(60 - width(names[$0]) - room / 2, 180 - CGFloat($0) * 14, names[$0]) + at(60 + room / 2, 180 - CGFloat($0) * 14, counts[$0]) }.joined()
        }
        for (before, after, room) in [("", "0 g 59.8 80 0.4 120 re f", CGFloat(4)), ("", "0.5 w 20 190 80 -14 re 20 176 80 -14 re 20 162 80 -14 re 60 190 m 60 148 l S", 4),
                                      ("0.8 g 20 148 40 42 re f 0.9 g 60 148 40 42 re f 0 g ", "", 4), ("", "", 9)] {
            XCTAssertEqual(try found(before + table(room) + after)?.sorted(), (names + counts).sorted(), "\(before)\(after)")
        }
        // A page that is written sideways has columns too.
        XCTAssertEqual(try found("0 1 -1 0 200 0 cm " + table(9))?.sorted(), (names + counts).sorted())
    }

    func testWordsOfALineStayTogether() throws {
        let words = ["one", "dog", "and", "a", "hen", "had", "a", "bone"], whole = words.joined(separator: " ")
        func row(_ room: CGFloat) -> String {
            var x: CGFloat = 5
            return words.map { word in
                defer { x += width(word) + room }
                return at(x, 100, word)
            }.joined()
        }
        for content in [row(2.78), row(8), "BT /F1 10 Tf 7 Tw 5 100 Td (\(whole)) Tj ET", row(2.78) + "0 g 5 98.5 190 0.5 re f", "1 1 0 rg 23 97 19 12 re f 0 g " + row(2.78)] {
            XCTAssertEqual(try found(content), [whole], content)
        }
        // Browsers draw each space of a justified line on its own, and each letter too.
        for room in [CGFloat(2.78), 7, 8] {
            var x: CGFloat = 5
            let spaced = words.map { word in
                defer { x += width(word) + room }
                return at(x, 100, word) + at(x + width(word), 100, " ")
            }.joined()
            XCTAssertEqual(try found(spaced), [whole], "\(room)")
            var y: CGFloat = 5
            let letters = whole.map { letter in
                defer { y += letter == " " ? room : 5.56 }
                return at(y, 100, String(letter))
            }.joined()
            XCTAssertEqual(try found(letters), [whole], "\(room)")
        }
        // Older programs give letters names.
        let named = "/Font<</F1<</Type/Font/Subtype/Type1/BaseFont/ABCDEF+CMR10/FirstChar 97/Widths[500 500 500 500 500]/FontDescriptor<</Flags 4>>/Encoding<</Differences[97/comma/three/eacute/fi/period]>>>>>>"
        XCTAssertEqual(try found(at(5, 100, "ab") + at(20, 100, "cde"), resources: named), [",3 éfi."])
        XCTAssertEqual(try found("BT /F1 10 Tf 4 Tc 5 100 Td (a bone) Tj ( and a hen) Tj ET"), ["a bone and a hen"], "Letters that are set apart")
        XCTAssertEqual(try found(at(5, 124, "on and on and bang") + at(5, 112, "a hound had a bone") + row(4.5) + at(5, 88, "an ebb and a pond"))?.contains(whole), true)
    }

    /// The rules for lines are the same as in the shared app, which has these cases too, in `edit_lines_test.dart`.
    func testNumbersAndRaisedFiguresStayApart() throws {
        let rows = [("12", "bag"), ("140", "dog and hen"), ("1", "pen"), ("2500", "hound"), ("90", "pond")]
        let table = rows.enumerated().map { at(60 - width($1.0), 180 - CGFloat($0) * 14, $1.0) + at(62.5, 180 - CGFloat($0) * 14, $1.1) }.joined()
        XCTAssertEqual(try found(table)?.sorted(), rows.flatMap { [$0.0, $0.1] }.sorted())
        let raised = at(20, 180, "H") + at(26.4, 178, "2", "/F1 6 Tf") + at(30, 180, "O and") + at(60.2, 180, "bread")
            + at(20, 100, "one hound") + at(68, 104, "1", "/F1 6 Tf") + at(73, 100, "had a bone")
        XCTAssertEqual(try found(raised)?.sorted(), ["H", "2", "O and bread", "one hound", "1", "had a bone"].sorted())
    }

    func testLinesThatStartWithTheSameWordStayWhole() throws {
        let rows = ["bed 2 a bone", "bed 3 one hen", "bed 4 bread", "bed 5 an egg"]
        let content = rows.enumerated().map { index, row in
            var x: CGFloat = 20
            return row.split(separator: " ").map { word in
                defer { x += width(String(word)) + 2.78 }
                return at(x, 180 - CGFloat(index) * 14, String(word))
            }.joined()
        }.joined()
        XCTAssertEqual(try found(content), rows)
    }

    /// What a page says in a font whose list of letters is `names`.
    private func named(_ content: String, _ names: String) throws -> [String]? {
        let list = "begincmap 1 begincodespacerange <00> <FF> endcodespacerange \(names) endcmap"
        let data = raw(content, font: EditTests.even + "/ToUnicode 6 0 R", more: ["<</Length \(list.utf8.count)>>\nstream\n\(list)\nendstream"])
        return try PageInstructions(SavedFile(data), page: 0).lines()?.map { PageInstructions.text(of: $0)?.text ?? "" }
    }

    func testWordsFromRightToLeftWithRoomBetweenLetters() throws {
        var x: CGFloat = 5
        let row = ["bane", "onand", "hound", "ab", "gapu", "ebbe"].map { word in
            defer { x += 6 }
            return word.enumerated().map { index, letter in
                defer { x += 5.56 + (index % 2 == 1 ? 0.9 : 0) }
                return at(x, 100, String(letter))
            }.joined()
        }.joined()
        XCTAssertEqual(try named(row, "1 beginbfrange <61> <7A> <0628> endbfrange")?.first?.split(separator: " ").count, 6)
    }

    /// `text` as it is seen, in a font that says that the digits from 1 stand for `letters`.
    private func seen(_ text: String, _ letters: [String]) throws -> [String]? {
        let digits = letters.enumerated().map { "<3\($0 + 1)> <\($1)>" }.joined(separator: " ")
        return try named(at(5, 100, text), "1 beginbfrange <20> <30> <0020> endbfrange 1 beginbfrange <41> <7E> <0041> endbfrange 1 beginbfrange <35> <40> <0035> endbfrange \(letters.count) beginbfchar \(digits) endbfchar")
    }

    func testBracketsAndSignsBesideHebrewWords() throws {
        let hebrew = ["05D0", "05D1"]
        XCTAssertEqual(try seen("21 \\)Annual\\(", hebrew), ["(Annual) \u{5D0}\u{5D1}"])
        XCTAssertEqual(try seen("21 \\(Annual\\)", hebrew), ["\u{5D0}\u{5D1} (Annual)"])
        XCTAssertEqual(try seen("21 \\(221\\) 12", hebrew), ["\u{5D1}\u{5D0} (\u{5D0}\u{5D1}\u{5D1}) \u{5D0}\u{5D1}"])
        XCTAssertEqual(try seen("A-B/CDEF\\)HRM\\( 1", hebrew), ["\u{5D0} (HRM)A-B/CDEF"])
        XCTAssertEqual(try seen("A-B/CDEF\\)HRM\\(", hebrew), ["A-B/CDEF(HRM)"])
        XCTAssertEqual(try seen("A\\) first \\(see", hebrew), ["A) first (see"])
        for text in ["Age >98 years", "Temp< 95 today", "Total >= 98 days", "9 <8 and 7> 6", "Not so good :("] {
            XCTAssertEqual(try seen(text.replacingOccurrences(of: "(", with: "\\(") + " 12", hebrew), ["\(text) \u{5D1}\u{5D0}"])
        }
        // Lam with khah between tah and alef, and lam with alef: one sign for both, and two.
        for (khah, alef) in [("FCCB", "FEFB"), ("0644062E", "06440627")] {
            XCTAssertEqual(try seen("4 321", ["0627", khah, "0637", alef]), ["\u{627}\u{644}\u{62E}\u{637} \u{644}\u{627}"], khah)
        }
    }

    /// "Less than" and "more than" are no brackets, and stay at the same side of their number. The line looks the same when it is
    /// written again, so the sign is the one that is turned in a line from right to left.
    func testLessThanStaysBesideItsNumberInAHebrewLine() throws {
        let hebrew = ["05D0", "05D1"]
        for (text, read) in [("89> 21", "\u{5D0}\u{5D1} <89"), ("89< 21", "\u{5D0}\u{5D1} >89"), ("21 89> 21", "\u{5D0}\u{5D1} <89 \u{5D0}\u{5D1}"),
                             ("56>78 21 89< 21", "\u{5D0}\u{5D1} >89 \u{5D0}\u{5D1} 78<56")] {
            XCTAssertEqual(try seen(text, hebrew), [read], text)
        }
    }

    /// Lines of the page `rows`, each at its place, 14 points below the one before.
    private func rows(_ rows: [(x: CGFloat, text: String)], leftwards: Bool = false) throws -> [EditLine] {
        let content = rows.enumerated().map { at($1.x, 180 - CGFloat($0) * 14, $1.text) }.joined()
        let names = "begincmap 1 begincodespacerange <00> <FF> endcodespacerange 1 beginbfrange <20> <32> <0020> endbfrange 1 beginbfrange <41> <7E> <0041> endbfrange 2 beginbfchar <33> <0789> <34> <0788> endbfchar endcmap"
        let data = leftwards ? raw(content, font: EditTests.even + "/ToUnicode 6 0 R", more: ["<</Length \(names.utf8.count)>>\nstream\n\(names)\nendstream"]) : raw(content, font: EditTests.even)
        return try PageEditor(PDFWork.open(data), source: OriginalPage.Source(file: data, password: nil, pages: [(0, [])])).page(0).lines
    }

    func testANumberInAColumnKeepsItsRightEdge() throws {
        func line(_ text: String, from: CGFloat, to: CGFloat, y: CGFloat) -> EditLine {
            EditLine(text: text, wanted: 10, size: 10, color: [0, 0, 0], start: CGPoint(x: from, y: y), end: CGPoint(x: to, y: y), turn: 0)
        }
        func column(_ texts: [String], isRight: Bool) -> [Bool] {
            let lines = texts.enumerated().map { number, text in
                let width = CGFloat(text.count) * 5
                return line(text, from: isRight ? 200 - width : 50, to: isRight ? 200 : 50 + width, y: 300 - CGFloat(number) * 14)
            }
            let ways = LineWay.ways(of: lines)
            return lines.indices.map { ways[$0] == .endsInColumn }
        }
        XCTAssertEqual(column(["100", "2500", "30", "99000"], isRight: true), [true, true, true, true])
        XCTAssertEqual(column(["100", "2500", "30"], isRight: false), [false, false, false])
        XCTAssertEqual(column(["100"], isRight: true), [false])
        // All as wide as each other: only money is taken to end there.
        XCTAssertEqual(column(["12.50", "45.00", "30.25"], isRight: false), [true, true, true])
        XCTAssertEqual(column(["100", "200", "300"], isRight: false), [false, false, false])
        XCTAssertEqual(column(["12.03.26", "13.04.26"], isRight: false), [false, false])
        XCTAssertEqual(column(["one dog", "a hen", "100"], isRight: true), [false, false, false], "Words say nothing about numbers")

        var number = line("100", from: 185, to: 200, y: 300)
        number.endsInColumn = true
        let page = CGRect(x: 0, y: 0, width: 400, height: 400)
        let longer = number.with("1,000,000", face: TextFace(), wanted: 10, on: page), again = longer.with("7", face: TextFace(), wanted: 10, on: page)
        for new in [longer, again] {
            XCTAssertEqual(new.end.x, 200, accuracy: 0.01)
            XCTAssertFalse(new.isLeftwards, "A number is read from left to right")
        }
        XCTAssertLessThan(longer.start.x, 185)
        XCTAssertGreaterThan(again.start.x, 185)
    }

    func testAColumnOfNumbersOnAPage() throws {
        let lines = try rows(["100", "2500", "30"].map { (150 - width($0), $0) } + [(20, "one bee")])
        XCTAssertEqual(Dictionary(uniqueKeysWithValues: lines.map { ($0.text, $0.endsInColumn) }), ["100": true, "2500": true, "30": true, "one bee": false])
    }

    /// `3` and `4` stand for two Dhivehi letters.
    func testADhivehiLineWithMoreEnglishLetters() throws {
        func found(_ texts: [(x: CGFloat, text: String)]) throws -> EditLine { try XCTUnwrap(rows(texts, leftwards: true).first { $0.text.contains("hen") }) }
        func ending(_ x: CGFloat, _ text: String) -> (x: CGFloat, text: String) { (x - width(text), text) }
        let among = try found([ending(180, "3434 3343"), ending(180, "dog and hen 43"), ending(180, "443 3434")])
        XCTAssertEqual(among.text, "\u{789}\u{788} dog and hen")
        XCTAssertTrue(among.isLeftwards)
        for texts in [[ending(180, "dog and hen 43")], [(20, "one dog"), (20, "dog and hen 43"), ending(20 + width("dog and hen 43"), "3434 3343")]] {
            let line = try found(texts)
            XCTAssertEqual(line.text, "dog and hen \u{789}\u{788}")
            XCTAssertFalse(line.isLeftwards)
        }
    }

    func testARowInOneTextKeepsItsRoom() throws {
        let row = "01.03.2026  Rent          8,500.00            12,300.00", fixed = "/Font<</F1<</Type/Font/Subtype/Type1/BaseFont/Courier/FirstChar 32/Widths[\(String(repeating: "600 ", count: 95))]>>>>"
        XCTAssertEqual(try found("BT /F1 8 Tf 5 100 Td (\(row)) Tj ET", resources: fixed), [row])
        func fits(_ text: String?, _ pattern: String) -> Bool { text?.range(of: "^\(pattern)$", options: .regularExpression) != nil }
        let numbers = try found("BT /F1 10 Tf 5 100 Td [(one hen) -3000 (100) -5000 (20) -300 (and 3)] TJ ET")
        XCTAssertEqual(fits(numbers?.first, "one hen {11,14}100 {19,22}20 and 3"), true, "\(numbers ?? [])")
        let leftwards = try named("BT /F1 10 Tf 5 100 Td [(12.50) -4000 (340) -2000 (aaa) -300 (aa)] TJ ET",
                                  "1 beginbfchar <61> <0780> endbfchar 1 beginbfrange <30> <39> <0030> endbfrange 1 beginbfchar <2E> <002E> endbfchar")
        XCTAssertEqual(fits(leftwards?.first, "\u{780}{2} \u{780}{3} {7,10}340 {14,18}12.50"), true, "\(leftwards ?? [])")
        let far = try found("BT /F1 10 Tf 5 100 Td [\(String(repeating: "(a) -400000000 ", count: 2000))(b)] TJ ET")
        XCTAssertEqual((far?.first?.count ?? 0) < 20_000, true, "Room for more spaces than any page has")
    }

    /// Recognised words can stand a little below the line, as a line of their own.
    func testAnUnseenCopyBelowItsLineGoesToo() throws {
        let data = raw(at(20, 100, "Secret 4711") + at(20, 80, "Open words") + at(20, 93, "Secret 4711", "3 Tr /F1 10 Tf"), font: EditTests.even)
        let all = try taken(data, lines: [0]).all
        XCTAssertEqual(count("Secret", in: all), 0)
        XCTAssertEqual(count("Open words", in: all), 1)
    }

    func testVeryMuchUnseenTextIsRefusedSoon() throws {
        let start = Date()
        let hidden = (0..<8).map { "1 0 0 1 5 \(100 + CGFloat($0) * 0.01) Tm (\(String(repeating: ".", count: 4900))) Tj" }.joined(separator: " ")
        let rows = (0..<4000).map { "1 0 0 1 \(($0 % 40) * 5) \(97 + CGFloat($0 / 40) * 0.05) Tm (....) Tj" }.joined(separator: " ")
        _ = try? taken(raw("BT /F1 0.7 Tf 3 Tr 10 Tz \(hidden) 0 Tr 100 Tz \(rows) ET", font: EditTests.even), lines: [0])
        XCTAssertEqual(Date().timeIntervalSince(start) < 30, true, "\(Date().timeIntervalSince(start))")
    }

    /// A font whose shape for each of these letters has this text, and a page that says at some places what it is.
    private static let lists = "1 beginbfrange <20> <7E> <0020> endbfrange 1 beginbfchar <31> <0780> endbfchar 1 beginbfchar <32> <078107A6> endbfchar"
    private func said(_ text: String, _ codes: String) -> String {
        "/Span<</ActualText<FEFF\(text.utf16.map { String(format: "%04X", $0) }.joined())>>>BDC \(codes) EMC "
    }

    func testAPageSaysWhatAShapeStandsForAtThisPlace() throws {
        func read(_ content: String) throws -> [String]? { try named("BT /F1 10 Tf 5 100 Td \(content) ET", EditTests.lists) }
        // Another vowel sign, and brackets that are seen turned. One alone too.
        XCTAssertEqual(try read(said("\u{781}\u{7AC}", "(2) Tj")), ["\u{781}\u{7AC}"])
        XCTAssertEqual(try read("(11 ) Tj " + said(")", "(\\() Tj") + "(7) Tj"), ["7) \u{780}\u{780}"])
        XCTAssertEqual(try read("(11 3 ) Tj " + said(">", "(<) Tj") + "( 5 11) Tj"), ["\u{780}\u{780} 5 > 3 \u{780}\u{780}"])
        // What only a screen reader should say. People see something else.
        XCTAssertEqual(try read("(exam) Tj " + said("\u{AD}", "(-) Tj")), ["exam-"])
        XCTAssertEqual(try read(said("Once", "(O) Tj") + "(nce upon) Tj"), ["Once upon"])
        XCTAssertEqual(try read("(Pay ) Tj " + said("9", "(4) Tj") + "(00) Tj"), ["Pay 400"])
        XCTAssertEqual(try read("(Pay) Tj " + said(" ", "(_) Tj") + "(now) Tj"), ["Pay_now"])
    }

    func testDatesBesideDhivehiAreReadAsTheyWereWritten() throws {
        XCTAssertEqual(try named(at(5, 100, "36-03-4046 ??"), EditTests.lists.replacingOccurrences(of: "<31>", with: "<61>"))?.first, "36-03-4046 ??")
        XCTAssertEqual(try named(at(5, 100, "46-03-4046 aa"), EditTests.lists.replacingOccurrences(of: "<31>", with: "<61>"))?.first, "\u{780}\u{780} 4046-03-46")
        XCTAssertEqual(try named(at(5, 100, "44/03/4046 4,450.00 aa"), EditTests.lists.replacingOccurrences(of: "<31>", with: "<61>"))?.first, "\u{780}\u{780} 4,450.00 44/03/4046")
    }

    /// `text` as it is seen, from left to right, in a file that says which bracket is which.
    private static func sure(_ text: String) -> LineText? {
        LineText(text.unicodeScalars.enumerated().map { LineText.Shape(text: String($0.element), from: CGFloat($0.offset) * 5, to: CGFloat($0.offset) * 5 + 5, isSure: $0.element != " ") }, size: 10)
    }

    /// An English name with its Hebrew one in brackets, in lines of both directions. `A` and `B` stand for Hebrew letters.
    func testBracketsShowWhichWayALineRuns() {
        func hebrew(_ text: String) -> String { text.replacingOccurrences(of: "A", with: "\u{5D0}").replacingOccurrences(of: "B", with: "\u{5D1}") }
        for (seen, isLeftwards, text) in [(")BA( name", true, "name (AB)"), ("name )BA(", true, "(AB) name"), ("name (BA)", false, "name (AB)"), ("(BA) BA", false, "(AB) AB"),
                                          ("(12) BA", false, "(12) AB"), ("BA )12(", true, "(12) AB"), ("for (BA) $50 $70", false, "for (AB) $70 $50"), ("for (BA) 70% 5", false, "for (AB) 5 70%")] {
            let line = Self.sure(hebrew(seen))
            XCTAssertEqual(line?.text, hebrew(text), seen)
            XCTAssertEqual(line?.isLeftwards, isLeftwards, seen)
        }
    }

    func testBracketsThatSayWhatTheyAreAreReadSoon() {
        let started = Date()
        XCTAssertNotNil(Self.sure("a" + String(repeating: ")", count: 6000) + String(repeating: "1", count: 6000) + String(repeating: "(", count: 6000)))
        XCTAssertNotNil(Self.sure("a" + String(repeating: "(", count: 6000) + String(repeating: "[]", count: 6000)))
        XCTAssertLessThan(Date().timeIntervalSince(started), 5)
    }

    func testVeryManyBracketsAreReadSoon() throws {
        let start = Date(), many = String(repeating: "\\(", count: 2400) + String(repeating: "\\]", count: 2400)
        XCTAssertEqual(try named(at(5, 100, "111" + many, "/F1 0.5 Tf"), EditTests.lists)?.count, 1)
        // Unseen and slanted.
        let long = raw(at(5, 100, "Secret") + "BT 3 Tr /F1 1 Tf 1 0.2 -0.2 1 5 5 Tm (1\(String(repeating: "\\(", count: 60_000))) Tj ET", font: EditTests.even)
        XCTAssertThrowsError(try taken(long, lines: [0]))
        XCTAssertEqual(Date().timeIntervalSince(start) < 10, true)
    }

    /// Fonts of signs have a box where others have an o. Typing the line again would lose it.
    func testABoxToTickStaysAsItIs() throws {
        let fonts = "/Font<</F1 5 0 R/F2<</Type/Font/Subtype/TrueType/BaseFont/ABCDEF+Wingdings-Regular/Encoding/WinAnsiEncoding/FirstChar 111/Widths[890]>>>>"
        let content = at(5, 100, "I agree:") + at(52, 100, "o", "/F2 10 Tf") + at(63, 100, "Yes") + at(83, 100, "o", "/F2 10 Tf") + at(94, 100, "No, never")
        XCTAssertEqual(try found(content, resources: fonts), ["I agree:", "", "Yes", "", "No, never"])
        let all = try taken(raw(content, resources: fonts, font: EditTests.even), lines: [2]).all
        XCTAssertEqual(count("Yes", in: all), 0)
        XCTAssertEqual(count("(o)", in: all), 2)
    }

    /// Programs that recognise words write them unseen over what people see.
    func testUnseenCopiesOfALineGoToo() throws {
        let line = at(20, 100, "Secret 4711"), other = at(20, 80, "Open words")
        for copy in [at(20, 100, "Secret 4711", "3 Tr /F1 10 Tf"), at(22, 102, "Secret 4711", "3 Tr /F1 9 Tf"), at(20, 100, "Secret", "3 Tr /F1 10 Tf") + at(56, 100, "4711", "3 Tr /F1 10 Tf"),
                     at(20, 30, "secret 4711", "3 Tr /F1 10 Tf"), at(20, 100, "S3cret", "3 Tr /F1 10 Tf"), at(900, 100, "Secret 4711"), "/G1 gs " + at(20, 100, "Secret 4711") + "/G2 gs "] {
            for content in [line + other + copy, "q \(copy)Q " + line + other] {
                let data = raw(content, resources: "/Font<</F1 5 0 R>>/ExtGState<</G1<</ca 0>>/G2<</ca 1>>>>", font: EditTests.even)
                let index = try XCTUnwrap(PageInstructions(SavedFile(data), page: 0).lines()?.firstIndex { PageInstructions.text(of: $0)?.text == "Secret 4711" && $0[0].start.x < 400 })
                let all = try taken(data, lines: [index]).all
                for word in ["ecret", "4711", "S3cret"] { XCTAssertEqual(count(word, in: all), 0, copy) }
                XCTAssertEqual(count("Open words", in: all), 1)
            }
        }
        // Nobody knows how wide this font is, so where the second part stands isn't known either.
        let vague = "/Font<</F1 5 0 R/F2<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>>>"
        let split = raw(line + other + "BT 3 Tr /F2 10 Tf 20 100 Td (Secret ) Tj (4711) Tj ET", resources: vague, font: EditTests.even)
        let rest = try taken(split, lines: [0]).all
        for word in ["ecret", "4711"] { XCTAssertEqual(count(word, in: rest), 0) }
        XCTAssertEqual(count("Open words", in: rest), 1)
        // The copy of a line that stays, even with the same words.
        let twice = raw(line + at(20, 80, "Secret 4711") + at(20, 100, "Secret 4711", "3 Tr /F1 10 Tf") + at(20, 80, "Secret 4711", "3 Tr /F1 10 Tf"), font: EditTests.even)
        XCTAssertEqual(count("Secret 4711", in: try taken(twice, lines: [0]).all), 2)
    }

    private static let address = "https://www.harbour.example/rules"
    private func link(_ rect: String, _ more: String = "/A<</S/URI/URI(\(EditTests.address))>>") -> String { "<</Type/Annot/Subtype/Link/Rect[\(rect)]\(more)>>" }
    /// "Read www.harbour.example/rules now" above another line. The address goes from 28 to 184.
    private func linked(_ annotations: String, _ more: String = "") -> Data {
        raw(at(5, 100, "Read www.harbour.example/rules now", "/F1 9 Tf") + at(5, 80, "Another line of words", "/F1 9 Tf") + more, font: EditTests.even, page: "/Annots[\(annotations)]")
    }

    private func newLine(_ text: String) -> PageLinks.NewLine {
        PageLinks.NewLine(text: text, box: CGRect(x: 5, y: 98, width: CGFloat(text.count) * 5, height: 10)) { part in
            CGRect(x: 5 + CGFloat(text.distance(from: text.startIndex, to: part.lowerBound)) * 5, y: 98, width: CGFloat(text[part].count) * 5, height: 10)
        }
    }

    func testALinkGoesWithItsWords() throws {
        let words = "27 98 158 108"
        let one = try taken(linked(link(words)), lines: [0]).all
        XCTAssertEqual(count("harbour", in: one), 0)
        XCTAssertEqual(count("harbour", in: try taken(linked(link(words)), lines: [1]).all), 2, "Another line has nothing to do with it")
        for kind in ["Text/Contents(Note)", "Widget/FT/Tx/T(Name)", "Highlight/QuadPoints[27 108 158 108 27 98 158 98]"] {
            let all = try taken(linked("\(link(words)) <</Type/Annot/Subtype/\(kind.replacingOccurrences(of: "Text/", with: "Text /"))/Rect[\(words)]>>"), lines: [0]).all
            XCTAssertEqual(count("/Rect", in: all), 1, "Comments and fields stay: \(kind)")
        }
        // Something else can point to it. Then it must not keep the address either.
        let pointed = raw(at(5, 100, "Read this", "/F1 9 Tf"), font: EditTests.even, page: "/Annots[6 0 R]/Other[6 0 R]", more: [link("4 98 60 108")])
        XCTAssertEqual(count("harbour", in: try taken(pointed, lines: [0]).all), 0)
        // With a changed line, it stays only on the same words or its own address.
        for (text, isKept) in [("Read www.dock.example/rules now", false), ("Read www.harbour.example/rules/2027 now", false), ("Read www.harbour.example.org now", false),
                               ("Please read www.harbour.example/rules, now", true), ("Read https://www.harbour.example/rules.", true)] {
            let all = try taken(linked(link(words)), lines: [0], new: [newLine(text)]).all
            XCTAssertEqual(count("harbour", in: all), isKept ? 1 : 0, text)
            if text.hasPrefix("Please") { XCTAssertEqual(count("65.000 98.000 190.000 108.000", in: all), 1) }
        }
        let contents = linked(link(words, "/Dest[3 0 R/Fit]"))
        XCTAssertEqual(count("/Link", in: try taken(contents, lines: [0], new: [newLine("New words")]).all), 1, "It leads to a page that is still there")
        XCTAssertEqual(count("/Link", in: try taken(contents, lines: [0]).all), 0)
        // It is on the other line too.
        let quads = "/QuadPoints[27 108 158 108 27 98 158 98 5 88 50 88 5 78 50 78]/A<</S/URI/URI(\(EditTests.address))>>"
        XCTAssertEqual(count("5.000 78.000 50.000 88.000", in: try taken(linked(link("5 78 158 108", quads)), lines: [0]).all), 1)
        XCTAssertEqual(count("/Link", in: try taken(linked(link("3 75 190 112")), lines: [0]).all), 1)
        let picture = "q 40 0 0 40 150 140 cm BI /W 1 /H 1 ID x EI Q "
        XCTAssertEqual(count("harbour", in: try taken(linked(link(words), picture), lines: [0]).all), 0)
    }

    /// Small files that would keep the app busy for minutes or fill its memory.
    func testFilesMadeToHangTheAppAreRefused() throws {
        func time(_ most: Double, _ what: String, _ work: () throws -> Void) rethrows {
            let start = Date()
            try work()
            XCTAssertEqual(Date().timeIntervalSince(start) < most, true, what)
        }
        let signs = "/Font<</F1<</Type/Font/Subtype/Type1/BaseFont/Helvetica/FirstChar 97/Widths[500 0]/Encoding<</Differences[97/uni0628/uni064E]>>>>>>"
        try time(10, "Vowel signs") {
            let lines = (0..<50).map { "1 0 0 1 5 \(5 + $0 * 9) Tm (\(String(repeating: "ab", count: 2400))) Tj" }.joined(separator: " ")
            XCTAssertEqual(try found("BT /F1 1 Tf \(lines) ET", resources: signs)?.count, 50)
        }
        try time(10, "One line") {
            XCTAssertNil(try found("BT /F1 1 Tf 5 5 Td (\(String(repeating: "ab", count: 64000))) Tj ET", resources: signs))
            XCTAssertNil(try found("BT /F1 1 Tf \((0..<19_000).map { "1 0 0 1 \($0) 5 Tm (a) Tj" }.joined(separator: " ")) ET"))
        }
        try time(10, "Parts") {
            let found = try found(String(repeating: "/A <</MCID 1>> BDC ", count: 190) + "BT /F1 9 Tf " + String(repeating: "/A <</MCID 1>> BDC (a) Tj EMC ", count: 4900) + "ET")
            XCTAssertEqual(found?.count, 1)
        }
        try time(20, "Lists of letters") {
            let type = "/Type/Font/Subtype/Type0/BaseFont/A/Encoding/Identity-H", all = String(repeating: "<0000><ffff><0041>\n", count: 20_000)
            let letters = "<</Length \(all.utf8.count + 25)>>\nstream\n1 beginbfrange\n\(all)endbfrange\nendstream"
            let fonts = (0..<300).map { "/F\($0)<<\(type)/ToUnicode 6 0 R/DescendantFonts[<</W[\(String(repeating: "0 65535 1 ", count: 20))]>>]>>" }.joined()
            _ = try PageInstructions(SavedFile(raw("BT " + (0..<300).map { "/F\($0) 9 Tf <0041> Tj " }.joined() + "ET", resources: "/Font<<\(fonts)>>", more: [letters])), page: 0).lines()
        }
        try time(20, "Words that go") {
            let data = raw("BT 3 Tr /F1 10 Tf \((0..<4900).map { "1 0 0 1 \(($0 % 70) * 60) \(($0 / 70) * 12) Tm (Secret) Tj " }.joined()) 0 Tr 1 0 0 1 20 100 Tm (Secret) Tj ET" + String(repeating: " ", count: 20_000_000), font: EditTests.even)
            XCTAssertEqual(count("Secret", in: try taken(data, lines: [0]).all), 0)
        }
        try time(20, "Marks of the other app that share long lists") {
            let long = String(repeating: "65 ", count: 150_000), letters = String(repeating: "65 ", count: 5000), rest = "/Baseline 0.7/Size 0.6/Color 0"
            for (about, count) in [("/Text[\(letters)]/Box[0 0 1 1]/Look[0 0 0 0 0]", 9000), ("/Text[65]/Box[\(long)]/Look[\(long)]", 9000), ("/ActualText(\(String(repeating: "a", count: 1 << 20)))", 9000)] {
                let content = String(repeating: "/EditedLine /P BDC q 9 0 0 9 9 9 cm /I Do Q EMC ", count: count) + String(repeating: "/EditedLine /P BDC EMC ", count: 50_000)
                let data = raw(content, resources: "/Properties<</P 6 0 R>>/XObject<</I 7 0 R>>", more: ["<<\(about)\(rest)>>", "<</Subtype/Image/Length 1>>\nstream\nx\nendstream"])
                XCTAssertEqual(try PageInstructions(SavedFile(data), page: 0).pictures.count, count)
            }
        }
        try time(20, "Pages that share pictures") {
            let many = 1500, page = "<</Type/Page/Parent 2 0 R/Contents 4 0 R/Resources 6 0 R>>"
            let list = "<</XObject<<" + (0..<many).map { "/P\($0) \($0 + 7) 0 R" }.joined() + ">>>>"
            let pictures = (0..<many).map { "<</Subtype/Image/Width \($0)/Length 1>>\nstream\nx\nendstream" }
            let kids = (0..<many).map { "\($0 + 7 + many) 0 R" }.joined(separator: " ")
            let data = raw("q 50 0 0 50 9 9 cm /P0 Do Q", more: [list] + pictures + Array(repeating: page, count: many), kids: kids)
            var file = try SavedFile(data)
            for index in 0..<2 {
                let page = try PageInstructions(file, page: index)
                let new = try file.with([index: SavedFile.Change(instructions: page.without(words: [], pictures: page.pictures), unused: page.unused(words: [], pictures: page.pictures))])
                file = try SavedFile(new)
            }
            XCTAssertEqual(file.pages.count, many)
        }
        let depth = 60_000, chain = (0..<depth).map { "<</Type/Pages/Kids[\($0 + 1 < depth ? $0 + 7 : 3) 0 R]>>" }
        XCTAssertThrowsError(try SavedFile(raw("", more: chain, kids: "6 0 R")), "A deep tree")
        try time(60, "Lines, copies and links") {
            let many = (0..<4900).map { "1 0 0 1 \(($0 % 70) * 30) \(($0 / 70) * 9) Tm (a\($0)) Tj" }.joined(separator: " ")
            let data = raw("BT /F1 1 Tf 3 Tr \(many) 0 Tr \(many) ET", font: EditTests.even, page: "/Annots[\(String(repeating: link("0 0 9 9"), count: 2000))]")
            XCTAssertEqual(try PageInstructions(SavedFile(data), page: 0).lines()?.count, 4900)
            _ = try taken(data, lines: Array(0..<20))
        }
    }

    // MARK: What a longer line meets

    func testALongerLineSaysWhatItMeets() throws {
        func meets(_ words: String, _ content: String, line name: String = "one bee", resources: String = "/Font<</F1 5 0 R>>") throws -> EditLine.Meets {
            let page = try PageEditor(PDFWork.open(raw(content, resources: resources, font: EditTests.even))).page(0)
            let line = try XCTUnwrap(page.lines.first { $0.text == name }, "\(page.lines.map(\.text))"), others = page.lines.filter { $0.id != line.id }
            let new = line.with(words, face: line.face, wanted: line.wanted, on: line.room(beside: others, page.pictures.map(\.box), in: page.room))
            return new.meets(others, page.pictures.map(\.box), rules: page.rules, in: page.room, since: line)
        }
        let beside = at(20, 100, "one bee") + at(90, 100, "a hound"), long = "one bee and a good many others"
        XCTAssertEqual(try meets("one bees", beside), .nothing)
        XCTAssertEqual(try meets(long, beside), .nextColumn)
        XCTAssertEqual(try meets(long + long + long, at(20, 100, "one bee")), .nothing, "That is the edge of the page")
        // A table with an empty cell beside this one. Nothing stops the words there.
        let table = at(20, 100, "one bee") + "0.5 w 15 95 60 14 re 75 95 60 14 re S "
        XCTAssertEqual(try meets("one bees", table), .nothing)
        XCTAssertEqual(try meets(long, table), .edgeOfColumn)
        XCTAssertEqual(try meets(long, at(20, 100, "one bee") + "0.5 w 15 95 m 190 95 l S 75 20 m 75 60 l S "), .nothing, "Lines below and under the words don't count")
        // From right to left, it meets what is at the left.
        let old = EditLine(text: "ކ", wanted: 10, size: 10, color: [0, 0, 0], start: CGPoint(x: 150, y: 100), end: CGPoint(x: 160, y: 100), turn: 0, isLeftwards: true)
        let side = EditLine(text: "x", wanted: 10, size: 10, color: [0, 0, 0], start: CGPoint(x: 20, y: 100), end: CGPoint(x: 100, y: 100), turn: 0)
        let page = CGRect(x: 0, y: 0, width: 200, height: 200), new = old.with(String(repeating: "ކަނޑު ", count: 8), face: old.face, wanted: 10, on: old.room(beside: [side], in: page))
        XCTAssertEqual(new.meets([side], rules: [], in: page, since: old), .nextColumn)
        XCTAssertEqual(new.meets([], rules: [PageRule(from: CGPoint(x: 130, y: 90), to: CGPoint(x: 130, y: 120), isLine: true)], in: page, since: old), .edgeOfColumn)
        XCTAssertEqual(Set([EditBar.warning(.nothing, isFull: true), EditBar.warning(.nextColumn, isFull: true), EditBar.warning(.edgeOfColumn, isFull: false)]).count, 3)
        XCTAssertNil(EditBar.warning(.nothing, isFull: false))
    }

    func testTheToolWarnsWhileThePersonTypes() async throws {
        let model = try open(raw(at(20, 100, "one bee") + "0.5 w 15 95 60 14 re 75 95 60 14 re S ", font: EditTests.even), "table"), tool = try await edit(model)
        tool.edit(try XCTUnwrap(tool.lines(0).first), page: 0)
        XCTAssertEqual(tool.meets, .nothing)
        tool.write("one bee and a good many")
        XCTAssertEqual(tool.meets, .edgeOfColumn)
        XCTAssertEqual(tool.typing?.now.text, "one bee and a good many", "It is a warning, and the person decides")
        tool.write("one bee")
        XCTAssertEqual(tool.meets, .nothing)
    }

    // MARK: Pages that can't be edited

    func testAPageThatCantBeWrittenAgainSaysSoAtOnce() async throws {
        // Unseen words that are longer than any line. The page can be read, but nothing may go from it.
        let hidden = "BT 3 Tr /F1 1 Tf 10 150 Td (\(String(repeating: "a", count: 6000))) Tj ET "
        let data = raw(at(20, 100, "one bee") + hidden, font: EditTests.even), editor = try PageEditor(PDFWork.open(data))
        XCTAssertEqual(editor.page(0).lines.count, 1)
        XCTAssertFalse(editor.canChange(0))
        let model = try open(data, "stuck"), tool = try await edit(model)
        try await wait("answer") { tool.page(0)?.isKnown == false }
        XCTAssertEqual(tool.lines(0), [])
        XCTAssertNotNil(tool.page(0)?.problem)
        tool.tap(Spot(page: model.document.page(at: 0)!, point: CGPoint(x: 30, y: 103)))
        XCTAssertEqual(model.toast, tool.page(0)?.problem)
        XCTAssertNil(tool.typing)
        XCTAssertNil(model.message, "No window in the way")
    }

    /// Done also changes what the file says to screen readers.
    func testWhatOnlyDoneWouldRefuseIsSaidAtOnce() throws {
        for (depth, isFine) in [(10, true), (120, false)] {
            // Each one holds the next, and the last one holds the words.
            let chain = (0..<depth).map { "<</Type/StructElem/S/Div/P \($0 + 6) 0 R/Pg 3 0 R/K \($0 + 1 < depth ? "[\($0 + 8) 0 R]" : "0")>>" }
            let data = raw("/P <</MCID 0>> BDC " + at(20, 100, "one bee") + "EMC", font: EditTests.even, more: ["<</Type/StructTreeRoot/K 7 0 R>>"] + chain, root: "/MarkInfo<</Marked true>>/StructTreeRoot 6 0 R")
            XCTAssertEqual(try SavedFile(data).canChangeStructure(), isFine, "\(depth)")
            let document = try PDFWork.open(data), editor = try PageEditor(PDFWork.open(data))
            let isDone = (try? editor.finished([0: PageEdit(goneLines: [0])], like: document)) != nil
            XCTAssertEqual(editor.canChange(0), isDone, "\(depth)")
        }
    }

    func testThePlaceOfADeletedPictureSaysNothing() async throws {
        let scan = "q 60 0 0 40 100 20 cm /New1 Do Q BT 3 Tr /F1 10 Tf 110 30 Td (hound) Tj 0 Tr ET "
        let data = raw(at(20, 100, "one bee") + scan, resources: "/Font<</F1 5 0 R>>/XObject<</New1 6 0 R>>", font: EditTests.even,
                       more: ["<</Type/XObject/Subtype/Image/Width 1/Height 1/ColorSpace/DeviceGray/BitsPerComponent 8/Length 1>>\nstream\n!\nendstream"])
        let model = try open(data, "partial"), tool = try await edit(model), spot = Spot(page: model.document.page(at: 0)!, point: CGPoint(x: 120, y: 33))
        tool.tap(spot)
        XCTAssertNotNil(tool.picture)
        tool.deletePicture()
        XCTAssertEqual(tool.pictures(0), [])
        tool.tap(spot)
        XCTAssertNil(model.toast)
        XCTAssertNil(tool.picture)
    }

    /// On the narrowest screen, with the largest of the ordinary letters, in both languages.
    func testReasonsFitInAMessage() throws {
        let texts = ["These words can't be edited. They are in the file in a way that the app can't change.", "This page can't be edited. It is built in a way that the app doesn't know.",
                     "This page is a scan. Its words are part of one picture, so you can't edit them."]
        let dhivehi = try XCTUnwrap(Bundle.main.path(forResource: "dv", ofType: "lproj").flatMap(Bundle.init(path:)))
        let font = UIFont.preferredFont(forTextStyle: .subheadline, compatibleWith: UITraitCollection(preferredContentSizeCategory: .extraExtraExtraLarge))
        for text in texts + texts.map({ dhivehi.localizedString(forKey: $0, value: "missing", table: nil) }) {
            XCTAssertNotEqual(text, "missing")
            let high = (text as NSString).boundingRect(with: CGSize(width: 240, height: 9999), options: .usesLineFragmentOrigin, attributes: [.font: font], context: nil).height
            XCTAssertLessThanOrEqual((high / font.lineHeight).rounded(), CGFloat(Toast.lines), text)
            XCTAssertGreaterThan(Toast.seconds(text), 4, text)
        }
        XCTAssertEqual(Toast.seconds("Saved"), 3)
    }

    func testATapOnWhatCantBeEditedSaysWhy() async throws {
        let scan = try open(made("scan.pdf"), "scan"), tool = try await edit(scan)
        XCTAssertNotNil(tool.page(0)?.problem)
        tool.tap(Spot(page: scan.document.page(at: 0)!, point: CGPoint(x: 100, y: 100)))
        XCTAssertEqual(scan.toast, tool.page(0)?.problem)

        // Slanted words beside a line that can be edited.
        let slanted = try open(raw(at(20, 100, "one bee") + "BT /F1 20 Tf 0.9 0.43 -0.43 0.9 60 20 Tm (hound) Tj ET ", font: EditTests.even), "slanted"), other = try await edit(slanted)
        let page = slanted.document.page(at: 0)!, line = try XCTUnwrap(other.lines(0).first)
        XCTAssertNil(other.page(0)?.problem)
        other.tap(Spot(page: page, point: CGPoint(x: 180, y: 180)))
        XCTAssertNil(slanted.toast, "Nothing is there")
        let word = try XCTUnwrap(slanted.document.findString("hound", withOptions: []).first).bounds(for: page)
        other.tap(Spot(page: page, point: CGPoint(x: word.midX, y: word.midY)))
        XCTAssertNotNil(slanted.toast)
        slanted.toast = nil
        other.tap(Spot(page: page, point: CGPoint(x: line.box.midX, y: line.box.midY)))
        XCTAssertNil(slanted.toast)
        XCTAssertNotNil(other.typing)
        other.deleteLine()
        other.tap(Spot(page: page, point: CGPoint(x: line.box.midX, y: line.box.midY)))
        XCTAssertNil(slanted.toast, "These words are gone for the person")
    }

    func testEveryOrdinaryPageCanBeChanged() throws {
        for name in ["browser", "instructions", "layout", "turned", "shared", "spoken", "pictures", "tagged", "dhivehi_office"] {
            let editor = try PageEditor(PDFWork.open(made(name + ".pdf")))
            for index in 0..<(try PDFWork.open(made(name + ".pdf")).pageCount) where editor.page(index).problem == nil { XCTAssertTrue(editor.canChange(index), "\(name) \(index)") }
        }
    }

    // MARK: Lines that were changed in the other app

    /// A page as `written_line.dart` in the shared app leaves it: a picture, the facts in its mark, and unseen words in a font
    /// that draws nothing. The line starts at 34 and ends at 106, 96 above the bottom, and is 12 high.
    private func changedElsewhere(_ text: String = "Ask example.com", look: String = "1 1 0 0 0", page: String = "", before: String = "", isMarked: Bool = true) -> Data {
        let codes = Array(text.utf16), wide = 72.0 / Double(codes.count)
        let facts = "/Text [\(codes.map(String.init).joined(separator: " "))] /Box [0.050000 0.100000 0.900000 0.800000] /Baseline 0.700000 /Size 0.600000 /Color 4278190335 /Look [\(look)]"
        let shown = codes.indices.map { String(format: "%02x", $0 + 1) }.joined()
        let content = at(20, 150, "one bee") + before + (isMarked ? "/EditedLine <<\(facts)>> BDC\n" : "") + "q 80.0 0.0 0.0 20.0 30.0 90.0 cm /New1 Do Q\n"
            + "q BT 3 Tr /NewText0 12.0000 Tf 1.0000 0.0000 0.0000 1.0000 34.0000 96.0000 Tm <\(shown)> Tj ET Q\n" + (isMarked ? "EMC\n" : "")
        let names = "/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CMapName /EditedLine def\n/CMapType 2 def\n1 begincodespacerange\n<00> <FF>\nendcodespacerange\n"
            + "\(codes.count) beginbfchar\n" + codes.enumerated().map { String(format: "<%02X> <%04X>\n", $0 + 1, Int($1)) }.joined() + "endbfchar\nendcmap\nCMapName currentdict /CMap defineresource pop\nend\nend\n"
        let width = String(format: "%.1f", wide / 12 * 1000), shape = "\(width) 0 0 -200 \(width) 800 d1"
        return raw(content, resources: "/Font<</F1 5 0 R/NewText0 7 0 R>>/XObject<</New1 6 0 R>>", font: EditTests.even, page: page, more: [
            "<</Type/XObject/Subtype/Image/Width 1/Height 1/ColorSpace/DeviceGray/BitsPerComponent 8/Length 1>>\nstream\n!\nendstream",
            "<</Type/Font/Subtype/Type3/FontBBox[0 -200 \(width) 800]/FontMatrix[0.001 0 0 0.001 0 0]/Resources<<>>/Encoding<</Type/Encoding/Differences[1 \(codes.indices.map { "/u\($0 + 1)" }.joined())]>>"
                + "/FirstChar 1/LastChar \(codes.count)/Widths[\(codes.map { _ in width }.joined(separator: " "))]/CharProcs<<\(codes.indices.map { "/u\($0 + 1) 9 0 R" }.joined())>>/ToUnicode 8 0 R>>",
            "<</Length \(names.utf8.count)>>\nstream\n\(names)\nendstream", "<</Length \(shape.utf8.count)>>\nstream\n\(shape)\nendstream",
        ])
    }

    func testALineChangedInTheOtherAppCanBeTypedInAgain() async throws {
        let model = try open(changedElsewhere(), "elsewhere")
        var tool = try await edit(model)
        XCTAssertEqual(Set(tool.lines(0).map(\.text)), ["one bee", "Ask example.com"])
        XCTAssertEqual(tool.pictures(0), [], "It is a line, and no picture to delete")
        let line = try XCTUnwrap(tool.lines(0).first { $0.text == "Ask example.com" })
        XCTAssertEqual(line.face, TextFace(isSerif: true, isBold: true))
        XCTAssertEqual(line.color, [0, 0, 1])
        XCTAssertEqual(line.size, 12, accuracy: 0.01)
        XCTAssertEqual(hypot(line.start.x - 34, line.start.y - 96) + hypot(line.end.x - 106, line.end.y - 96), 0, accuracy: 0.1)
        // Looking is not changing.
        tool.tap(Spot(page: model.document.page(at: 0)!, point: CGPoint(x: 70, y: 99)))
        XCTAssertEqual(tool.typing?.old, line)
        tool.finishTyping()
        XCTAssertFalse(model.toolHasWork)

        tool.edit(line, page: 0)
        tool.write("Ask us at ten")
        let page = try XCTUnwrap(model.document.page(at: 0) as? DarkPage)
        try await wait("preview") { page.standIn != nil }
        let draft = try DarkPage.withoutDark { try PDFWork.open(XCTUnwrap(model.coverDraft)(PDFWork.open(PDFWork.write(model.document)))) }
        XCTAssertTrue((draft.page(at: 0)!.string ?? "").contains("Ask us at ten"), "Unfinished work has it too")
        tool.finishTyping()
        XCTAssertEqual(Set(tool.lines(0).map(\.text)), ["one bee", "Ask us at ten"])
        model.undo()
        XCTAssertEqual(Set(tool.lines(0).map(\.text)), ["one bee", "Ask example.com"])
        model.redo()
        model.finishTool()
        try await wait("done \(model.message ?? "")") { model.mode == .reading && !model.busy }
        let data = try PDFWork.write(model.document), words = model.document.page(at: 0)!.string ?? ""
        XCTAssertTrue(words.contains("Ask us at ten"), words)
        XCTAssertFalse(words.contains("example"), "The unseen words went too: \(words)")
        XCTAssertNil(data.range(of: Data("/Image".utf8)), "And the picture")
        tool = try await edit(model)
        XCTAssertEqual(Set(tool.lines(0).map(\.text)), ["one bee", "Ask us at ten"])
        XCTAssertEqual(tool.pictures(0), [])
    }

    func testDeletingALineOfTheOtherAppAndItsLink() throws {
        let link = "/Annots[<</Type/Annot/Subtype/Link/Rect[34 92 106 108]/Border[0 0 0]/A<</S/URI/URI(https://example.com)>>>>]"
        let data = changedElsewhere(page: link), document = try PDFWork.open(data)
        let editor = try PageEditor(PDFWork.open(data), source: OriginalPage.Source(file: data, password: nil, pages: [(0, [])]))
        let page = editor.page(0), line = try XCTUnwrap(page.lines.first { $0.picture != nil }), picture = try XCTUnwrap(line.picture)
        func links(_ words: String?) throws -> Int {
            let new = words.map { [line.with($0, face: line.face, wanted: line.wanted, on: page.room)] } ?? []
            let result = try PDFWork.open(editor.finished([0: PageEdit(gonePictures: [picture], pictureStarts: [picture: line.start], added: new)], like: document)).page(at: 0)!
            XCTAssertEqual(result.string?.contains("Ask example.com"), false)
            XCTAssertEqual(result.string?.contains("one bee"), true)
            return result.annotations.filter { $0.type == "Link" }.count
        }
        let bee = try XCTUnwrap(page.lines.first { $0.text == "one bee" }?.number)
        XCTAssertEqual(try PDFWork.open(editor.finished([0: PageEdit(goneLines: [bee])], like: document)).page(at: 0)!.annotations.filter { $0.type == "Link" }.count, 1, "Or this test sees nothing")
        XCTAssertEqual(try links(nil), 0)
        XCTAssertEqual(try links("Other words"), 0)
        XCTAssertEqual(try links("Now ask example.com"), 1, "The same words are still there")
        XCTAssertEqual(try links("Look at example.com"), 1, "The address is still there")
        XCTAssertEqual(try links("Look at example.community"), 0, "Another address")
        XCTAssertThrowsError(try editor.finished([0: PageEdit(gonePictures: [picture], pictureStarts: [picture: .zero])], like: document), "Another copy with other pictures")
    }

    /// The font of the unseen words says which letters they were.
    func testTheOldWordsGoWithTheirPictureOnly() throws {
        // PDFKit leaves the mark out of its copy, so only the original says what belongs together.
        let behind = "q 120 0 0 40 20 80 cm /New1 Do Q\n", file = try SavedFile(changedElsewhere(before: behind, isMarked: false))
        let original = try XCTUnwrap(PDFDocument(data: changedElsewhere(before: behind))?.page(at: 0)?.pageRef.flatMap(OriginalPage.letters))
        let page = try PageInstructions(file, page: 0, original: original)
        XCTAssertEqual(Array(page.written.keys), [1])
        for (picture, stays) in [(0, true), (1, false)] {
            let gone = [page.pictures[picture]], words = page.hidden(on: gone)
            let done = try file.with([0: SavedFile.Change(instructions: page.without(words: words, pictures: gone), unused: page.unused(words: words, pictures: gone))])
            let all = try everything(in: SavedFile(done), done)
            XCTAssertEqual(all.contains("Type3"), stays)
            XCTAssertEqual(all.contains("<0102"), stays, "The numbers of its letters")
        }
        // The same with the copy that PDFKit makes here. In iOS 26.2 it has neither these words nor their font any more.
        let data = changedElsewhere(), document = try PDFWork.open(data)
        keep(try PDFWork.plain(PDFWork.open(data)), "elsewhere")
        let editor = try PageEditor(PDFWork.open(data), source: OriginalPage.Source(file: data, password: nil, pages: [(0, [])]))
        let line = try XCTUnwrap(editor.page(0).lines.first { $0.picture != nil }), picture = try XCTUnwrap(line.picture)
        for added in [[], [line.with("Ask us", face: line.face, wanted: line.wanted, on: editor.page(0).room)]] {
            let done = try editor.finished([0: PageEdit(gonePictures: [picture], pictureStarts: [picture: line.start], added: added)], like: document)
            XCTAssertFalse(try everything(in: SavedFile(done), done).contains("Type3"))
        }
    }

    func testOnlyAWholeMarkMakesALine() throws {
        func lines(_ data: Data) throws -> [EditLine] { try PageEditor(PDFWork.open(data), source: OriginalPage.Source(file: data, password: nil, pages: [(0, [])])).page(0).lines.filter { $0.picture != nil } }
        func changed(_ from: String, _ to: String) throws -> Int {
            let text = String(decoding: changedElsewhere(), as: UTF8.self)
            XCTAssertTrue(text.contains(from), from)
            // As long as before, so that the places in the file stay right.
            return try lines(Data(text.replacingOccurrences(of: from, with: to.padding(toLength: from.count, withPad: " ", startingAt: 0)).utf8)).count
        }
        XCTAssertEqual(try changed("/Look", "/Look"), 1)
        for (from, to) in [("/Look [1", "/Look [7"), ("/Size 0.600000", "/Size 0"), ("/Baseline 0.700000", "/Baseline 9"), ("/Box [0.050000", "/Box ["), ("/Color 4278190335", "/Color -1"),
                           ("/Text [65", "/Text [ 7"), ("/Text [65", "/Text [-1"), ("/EditedLine <<", "/OtherLine <<")] { XCTAssertEqual(try changed(from, to), 0, to) }
        // The other app also says which words of the line look different. Here the line has one look.
        let plain = try XCTUnwrap(lines(changedElsewhere()).first), mixed = try XCTUnwrap(lines(changedElsewhere(look: "1 1 0 0 0] /Runs [0 3 4294901760 0 0")).first)
        XCTAssertEqual([mixed.text, "\(mixed.face)", "\(mixed.color)"], [plain.text, "\(plain.face)", "\(plain.color)"])
        let dhivehi = try XCTUnwrap(lines(changedElsewhere("ބޯޓު 2026-03-12", look: "0 0 0 1 1")).first)
        XCTAssertEqual(dhivehi.text, "ބޯޓު 2026-03-12")
        XCTAssertTrue(dhivehi.isLeftwards)
        XCTAssertEqual(dhivehi.with("ބޯޓު", face: dhivehi.face, wanted: dhivehi.wanted, on: .infinite).end, dhivehi.end, "It stays at the right")
        // On pages that are turned, the picture is too.
        let facts = try XCTUnwrap(WrittenLine.Facts(["Text": .list([.word("65")]), "Box": .list(["0.1", "0.1", "0.8", "0.8"].map { .word($0) }), "Baseline": .word("0.75"), "Size": .word("0.5"),
                                                     "Color": .word("4278190080"), "Look": .list(Array(repeating: .word("0"), count: 5))]))
        for (turn, matrix, start, end) in [(90, CGAffineTransform(a: 0, b: 100, c: -20, d: 0, tx: 50, ty: 10), CGPoint(x: 45, y: 20), CGPoint(x: 45, y: 100)),
                                           (180, CGAffineTransform(a: -100, b: 0, c: 0, d: -20, tx: 150, ty: 50), CGPoint(x: 140, y: 45), CGPoint(x: 60, y: 45)),
                                           (270, CGAffineTransform(a: 0, b: -100, c: 20, d: 0, tx: 50, ty: 150), CGPoint(x: 55, y: 140), CGPoint(x: 55, y: 60))] {
            let line = try XCTUnwrap(WrittenLine(matrix: matrix, facts: facts).line(picture: 0))
            XCTAssertEqual(line.turn, turn)
            XCTAssertEqual(line.size, 10, accuracy: 0.001)
            XCTAssertEqual(hypot(line.start.x - start.x, line.start.y - start.y) + hypot(line.end.x - end.x, line.end.y - end.y), 0, accuracy: 0.001, "\(turn)")
        }
        XCTAssertNil(WrittenLine(matrix: CGAffineTransform(a: 80, b: 30, c: -6, d: 18, tx: 0, ty: 0), facts: facts).line(picture: 0), "Slanted")
    }

    func testADeletedPictureLeavesTheFile() throws {
        let editor = try PageEditor(PDFWork.open(data("edit"))), document = try PDFWork.open(data("edit"))
        let picture = try XCTUnwrap(editor.page(0).pictures.first)
        let without = try editor.finished([0: PageEdit(gonePictures: [picture.id])], like: document)
        XCTAssertNil(without.range(of: Data("/Subtype /Image".utf8)))
        XCTAssertNil(without.range(of: Data("/Subtype/Image".utf8)))
    }
}
