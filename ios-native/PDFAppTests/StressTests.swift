import PDFKit
import XCTest
@testable import PDFApp

/// Part of the full test before a release: large files, and saving in the background while a file is in use. Left out when
/// make_large_files.py has not made its files first.
@MainActor
final class StressTests: XCTestCase {
    private var library: Library!
    private var window: UIWindow?

    override func setUp() async throws {
        try XCTSkipUnless(FileManager.default.fileExists(atPath: "/tmp/big/long.pdf"), "Only in the full test")
        library = Library(store: try AppFolders.newWorkingFolder().appendingPathComponent("recent.json"))
        Drafts.clear()
    }

    override func tearDown() async throws {
        window?.isHidden = true
        window = nil
        Drafts.clear()
    }

    private func memory() -> Int {
        var info = task_vm_info_data_t()
        var count = mach_msg_type_number_t(MemoryLayout<task_vm_info_data_t>.size / MemoryLayout<natural_t>.size)
        let result = withUnsafeMutablePointer(to: &info) { place in
            place.withMemoryRebound(to: integer_t.self, capacity: Int(count)) { task_info(mach_task_self_, task_flavor_t(TASK_VM_INFO), $0, &count) }
        }
        return result == KERN_SUCCESS ? Int(info.phys_footprint) / 1_000_000 : 0
    }

    private func time(_ name: String, _ work: () throws -> Void) rethrows {
        let began = Date()
        try work()
        print("MEASURE \(name): \(String(format: "%.2f", Date().timeIntervalSince(began))) s, memory \(memory()) MB")
    }

    /// Keeps the app going for a while, as it does between touches, and tells how long the longest pause was.
    @discardableResult
    private func run(_ seconds: TimeInterval) -> TimeInterval {
        let end = Date().addingTimeInterval(seconds)
        var longest: TimeInterval = 0
        while Date() < end {
            let began = Date()
            RunLoop.main.run(until: began.addingTimeInterval(0.01))
            longest = max(longest, Date().timeIntervalSince(began))
        }
        return longest
    }

    private func open(_ path: String, name: String) throws -> ReaderModel {
        let url = try library.save(XCTUnwrap(FileManager.default.contents(atPath: path), "The large files are made first"), name: name)
        let document = try XCTUnwrap(PDFDocument(url: url))
        let recent = library.opened(url, place: try XCTUnwrap(library.place(for: url)), pageCount: document.pageCount, size: 1)
        return ReaderModel(document: document, file: url, recent: recent, password: nil, library: library)
    }

    private func show(_ model: ReaderModel) throws -> PDFScreen {
        let scene = try XCTUnwrap(UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }.first)
        let window = UIWindow(windowScene: scene)
        let screen = PDFScreen(model: model)
        window.rootViewController = screen
        window.windowLevel = .alert
        window.isHidden = false
        self.window = window
        run(1)
        return screen
    }

    /// The document is written on another queue while it is scrolled, searched and drawn small.
    private func useWhileWriting(_ model: ReaderModel, rounds: Int, _ name: String) throws {
        let screen = try show(model)
        let count = model.document.pageCount
        var small = 0, longest: TimeInterval = 0, changes = 0
        for round in 0..<rounds {
            let page = try XCTUnwrap(model.document.page(at: (round * 7) % count))
            let began = Date()
            model.place(.tick, at: Spot(page: page, point: CGPoint(x: 100 + round % 20 * 15, y: 300)))
            changes += 1
            let waited = Date().timeIntervalSince(began)
            if waited > 1 { print("MEASURE \(name), round \(round): a change waited \(String(format: "%.1f", waited)) s") }
            longest = max(longest, waited)
            model.keepDraft(leaving: true)
            // PDFKit reads every page that comes into sight with its own text recognition, which takes seconds without
            // the chip of a real device. So go through few pages, and draw small pictures the way the app does.
            screen.pdfView.go(to: try XCTUnwrap(model.document.page(at: (round / 8 * 13) % count)))
            for step in 0..<3 {
                if let next = model.document.page(at: (round * 31 + step * 13) % count) {
                    Task.detached(priority: .utility) { _ = next.thumbnail(of: CGSize(width: 150, height: 200), for: .cropBox) }
                    small += 1
                }
                run(0.1)
            }
            if round % 5 == 0 {
                model.document.cancelFindString()
                model.document.beginFindString("garden", withOptions: [.caseInsensitive])
            }
            screen.pdfView.scaleFactor = round % 2 == 0 ? 0.8 : 1.6
        }
        model.document.cancelFindString()
        model.waitForDraft()
        run(1)
        print("MEASURE \(name): \(rounds) drafts while in use, \(small) small pictures, longest wait for a change \(String(format: "%.2f", longest)) s, memory \(memory()) MB")
        let draft = try PDFWork.open(Data(contentsOf: XCTUnwrap(Drafts.files.first)))
        XCTAssertEqual(draft.pageCount, count)
        let ticks = (0..<count).reduce(0) { $0 + (draft.page(at: $1)?.annotations.filter { $0.type != "Link" && $0.type != "Widget" }.count ?? 0) }
        XCTAssertEqual(ticks, changes, "Every change is in the unsaved work")
        XCTAssertTrue(draft.page(at: count - 1)?.string?.contains("garden") ?? false, "The words of the last page are there")
    }

    func testAShortFileIsWrittenWhileItIsInUse() throws {
        let source = try XCTUnwrap(Bundle(for: Self.self).url(forResource: "guide", withExtension: "pdf"))
        try useWhileWriting(open(source.path, name: "short"), rounds: 150, "short file")
    }

    func testALongFileIsWrittenWhileItIsInUse() throws {
        try useWhileWriting(open("/tmp/big/long.pdf", name: "long"), rounds: 60, "1,000 pages")
    }

    func testAHeavyFileIsWrittenWhileItIsInUse() throws {
        try useWhileWriting(open("/tmp/big/heavy.pdf", name: "heavy"), rounds: 12, "300 MB")
    }

    func testAThousandPages() throws {
        var model: ReaderModel!
        try time("1,000 pages, open") { model = try open("/tmp/big/long.pdf", name: "long") }
        try time("1,000 pages, show") { _ = try show(model) }
        try time("1,000 pages, turn and write") {
            _ = try PDFWork.arrange([model.document], pages: (0..<1000).map { PageSource(file: 0, page: $0, turn: $0 == 0 ? 90 : 0) })
        }
        try time("1,000 pages, words of every page") { XCTAssertTrue(try PDFWork.text(of: model.document).contains("page 1000.")) }
    }

    func testThreeHundredMegabytes() throws {
        var model: ReaderModel!
        let before = memory()
        try time("300 MB, open") { model = try open("/tmp/big/heavy.pdf", name: "heavy") }
        try time("300 MB, show") { _ = try show(model) }
        var data = Data()
        for turn in 1...4 {
            try autoreleasepool {
                try time("300 MB, change \(turn)") {
                    data = try PDFWork.arrange([turn == 1 ? model.document : PDFWork.open(data)], pages: (0..<60).map { PageSource(file: 0, page: $0, turn: $0 == 0 ? 90 : 0) })
                }
            }
        }
        XCTAssertEqual(try PDFWork.open(data).pageCount, 60)
        let used = memory() - before
        print("MEASURE 300 MB, four changes used \(used) MB, last file \(data.count / 1_000_000) MB")
        XCTAssertLessThan(used, 900)
    }

    /// A form is written on the main thread, so the app stands still meanwhile.
    func testALargeForm() throws {
        let model = try open("/tmp/big/heavyform.pdf", name: "heavyform")
        _ = try show(model)
        let field = try XCTUnwrap(model.document.page(at: 0)?.annotations.first { $0.type == "Widget" })
        field.widgetStringValue = "Aishath"
        model.noteAnswers()
        time("form of 100 MB, unsaved work") { model.keepDraft() }
        let draft = try PDFWork.open(Data(contentsOf: XCTUnwrap(Drafts.files.first)))
        XCTAssertEqual(draft.page(at: 0)?.annotations.first { $0.type == "Widget" }?.widgetStringValue, "Aishath")
    }
}
