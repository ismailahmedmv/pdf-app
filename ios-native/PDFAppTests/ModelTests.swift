import PDFKit
import XCTest
@testable import PDFApp

final class ArrangeModelTests: XCTestCase {
    private func order(_ model: ArrangeModel) -> [Int] { model.pages.map(\.index) }

    func testMoving() {
        var model = ArrangeModel(pageCount: 5)
        let ids = model.pages.map(\.id)
        model.move(ids[0], onto: ids[3])
        XCTAssertEqual(order(model), [1, 2, 3, 0, 4])
        model.move(ids[4], onto: ids[1])
        XCTAssertEqual(order(model), [4, 1, 2, 3, 0])
        model.undo()
        model.undo()
        XCTAssertEqual(order(model), [0, 1, 2, 3, 4])
        XCTAssertFalse(model.isChanged)
        model.redo()
        XCTAssertEqual(order(model), [1, 2, 3, 0, 4])
    }

    func testMovingAGroup() {
        var model = ArrangeModel(pageCount: 6)
        let ids = model.pages.map(\.id)
        model.toggle(ids[0])
        model.toggle(ids[2])
        model.move(ids[0], onto: ids[4])
        XCTAssertEqual(order(model), [1, 3, 4, 0, 2, 5])
    }

    func testTurnDeleteAndAdd() {
        var model = ArrangeModel(pageCount: 3)
        let ids = model.pages.map(\.id)
        model.toggle(ids[1])
        model.turn(-90)
        XCTAssertEqual(model.pages[1].turn, 270)
        model.add(file: 1, pageCount: 2)
        XCTAssertEqual(model.sources.map(\.file), [0, 0, 1, 1, 0])
        model.delete()
        XCTAssertEqual(model.sources.map(\.file), [0, 1, 1, 0])
        XCTAssertTrue(model.chosen.isEmpty)
        model.undo()
        XCTAssertEqual(model.pages.count, 5)
    }
}

final class FileNameTests: XCTestCase {
    func testCleaning() {
        XCTAssertEqual(FileNames.clean("a/b:c"), "a b c.pdf")
        XCTAssertEqual(FileNames.clean("Form.PDF"), "Form.pdf")
        XCTAssertEqual(FileNames.clean("  "), "Document.pdf")
        XCTAssertEqual(FileNames.clean("..secret"), "secret.pdf")
        XCTAssertLessThan(FileNames.clean(String(repeating: "ދ", count: 300)).utf8.count, 256)
    }

    func testNoFileIsReplaced() throws {
        let folder = try AppFolders.newWorkingFolder()
        let first = FileNames.free("a.pdf", in: folder)
        try Data().write(to: first)
        let second = FileNames.free("a.pdf", in: folder)
        XCTAssertEqual(second.lastPathComponent, "a 2.pdf")
    }
}

@MainActor
final class ReaderModelTests: XCTestCase {
    private var library: Library!

    override func setUp() async throws {
        library = Library(store: try AppFolders.newWorkingFolder().appendingPathComponent("recent.json"))
    }

    private func open(_ name: String) throws -> ReaderModel {
        let source = try XCTUnwrap(Bundle(for: Self.self).url(forResource: name, withExtension: "pdf"))
        let url = try library.save(Data(contentsOf: source), name: name)
        let document = try XCTUnwrap(PDFDocument(url: url))
        let recent = library.opened(url, place: try XCTUnwrap(library.place(for: url)), pageCount: document.pageCount, size: 1)
        return ReaderModel(document: document, file: url, recent: recent, password: nil, library: library)
    }

    func testPlacingMovingAndUndo() throws {
        let model = try open("guide")
        let page = model.document.page(at: 0)!
        let before = page.annotations.count
        model.place(.text("Hello"), at: Spot(page: page, point: CGPoint(x: 100, y: 300)))
        XCTAssertEqual(page.annotations.count, before + 1)
        let item = try XCTUnwrap(model.selected)
        let old = item.bounds
        model.move(item, to: old.offsetBy(dx: 50, dy: 20))
        model.undo()
        XCTAssertEqual(item.bounds, old)
        model.undo()
        XCTAssertEqual(page.annotations.count, before)
        model.redo()
        XCTAssertEqual(page.annotations.count, before + 1)
        XCTAssertTrue(model.isChanged)
    }

    func testFormAnswersCanBeUndoneAndSaved() throws {
        let model = try open("form")
        let field = try XCTUnwrap(model.document.page(at: 0)?.annotations.first { $0.widgetFieldType == .text && $0.type == "Widget" })
        XCTAssertFalse(model.isChanged)
        field.widgetStringValue = "Typed"
        model.noteAnswers()
        XCTAssertTrue(model.isChanged)
        model.undo()
        XCTAssertEqual(field.widgetStringValue ?? "", "")
        model.redo()
        XCTAssertEqual(field.widgetStringValue, "Typed")
        model.save(as: "Answers", final: false, replacing: false)
        XCTAssertNil(model.message)
        XCTAssertFalse(model.isChanged)
        XCTAssertTrue(model.name.hasPrefix("Answers"))
    }

    func testUnchangedFilesAreSentAsTheyAre() throws {
        let model = try open("guide")
        let source = try Data(contentsOf: try XCTUnwrap(Bundle(for: Self.self).url(forResource: "guide", withExtension: "pdf")))
        XCTAssertEqual(try model.currentData(), source)
    }

    func testSavingNeverTouchesTheOriginal() throws {
        let model = try open("beta")
        let original = try XCTUnwrap(library.url(for: model.recent))
        let before = try Data(contentsOf: original)
        let page = model.document.page(at: 0)!
        model.place(.tick, at: Spot(page: page, point: CGPoint(x: 100, y: 300)))
        model.save(as: "beta", final: true, replacing: false)
        XCTAssertNil(model.message)
        XCTAssertEqual(try Data(contentsOf: original), before)
    }

    func testArrangingCanBeUndone() throws {
        let model = try open("guide")
        let count = model.pageCount
        model.replace(with: try PDFWork.arrange([model.workingCopy()], pages: [PageSource(file: 0, page: 1)]))
        XCTAssertEqual(model.pageCount, 1)
        model.undo()
        XCTAssertEqual(model.pageCount, count)
    }

    func testRecentFilesStayAfterARestart() throws {
        let store = try AppFolders.newWorkingFolder().appendingPathComponent("recent.json")
        let first = Library(store: store)
        let url = try first.save(Data("x".utf8), name: "kept")
        let recent = first.opened(url, place: try XCTUnwrap(first.place(for: url)), pageCount: 1, size: 1)
        first.toggleStar(recent)
        _ = first.opened(url, place: try XCTUnwrap(first.place(for: url)), pageCount: 1, size: 1)
        let second = Library(store: store)
        XCTAssertEqual(second.recents.count, 1)
        XCTAssertEqual(second.starred.count, 1)
        XCTAssertEqual(second.url(for: second.recents[0])?.lastPathComponent, url.lastPathComponent)
    }
}
