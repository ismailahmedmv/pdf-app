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

final class CropPlanTests: XCTestCase {
    private let left = CGRect(x: 0, y: 0, width: 0.5, height: 1), top = CGRect(x: 0, y: 0, width: 1, height: 0.25)

    func testEveryPageHasItsOwnFrame() throws {
        var plan = CropPlan()
        XCTAssertFalse(plan.isChanged)
        plan.set(left, on: 0)
        plan.set(top, on: 2)
        XCTAssertEqual([0, 1, 2].map(plan.frame), [left, CropPlan.whole, top])
        XCTAssertEqual(plan.pages, [0, 2])
        plan.set(CropPlan.whole, on: 0)
        XCTAssertEqual(plan.pages, [2])
        plan.set(CropPlan.whole, on: 2)
        XCTAssertFalse(plan.isChanged)
    }

    func testOneFrameForAllAndBack() {
        var plan = CropPlan()
        plan.set(left, on: 0)
        plan.set(top, on: 1)
        plan.setEveryPage(true, showing: 1)
        XCTAssertEqual([0, 1, 2].map(plan.frame), [top, top, top])
        plan.set(CropPlan.whole, on: 2)
        XCTAssertFalse(plan.isChanged, "All pages are whole again")
        XCTAssertTrue(plan.work.isChanged, "Leaving asks, because the frames from before are still there")
        XCTAssertEqual([0, 1, 2].map(plan.work.frame), [left, top, CropPlan.whole], "The draft keeps them too")
        plan.setEveryPage(false, showing: 2)
        XCTAssertEqual([0, 1, 2].map(plan.frame), [left, top, CropPlan.whole])
    }

    func testTheFileGetsEachFrame() throws {
        let file = try XCTUnwrap(Bundle(for: Self.self).url(forResource: "guide", withExtension: "pdf"))
        let before = try PDFWork.open(Data(contentsOf: file))
        XCTAssertGreaterThan(before.pageCount, 2, "Otherwise this tests nothing")
        let sizes = (0..<3).map { before.page(at: $0)!.shownSize }
        var plan = CropPlan()
        plan.set(left, on: 0)
        plan.set(top, on: 2)
        let own = try PDFWork.open(plan.cropped(PDFWork.open(Data(contentsOf: file))))
        XCTAssertEqual(own.page(at: 0)!.shownSize.width, sizes[0].width / 2, accuracy: 1)
        XCTAssertEqual(own.page(at: 0)!.shownSize.height, sizes[0].height, accuracy: 1)
        XCTAssertEqual(own.page(at: 1)!.shownSize.width, sizes[1].width, accuracy: 1)
        XCTAssertEqual(own.page(at: 2)!.shownSize.height, sizes[2].height / 4, accuracy: 1)
        plan.setEveryPage(true, showing: 0)
        let all = try PDFWork.open(plan.cropped(PDFWork.open(Data(contentsOf: file))))
        for index in 0..<3 { XCTAssertEqual(all.page(at: index)!.shownSize.width, sizes[index].width / 2, accuracy: 1) }
    }
}

final class ContactTests: XCTestCase {
    func testOnlyARealAddressIsShown() throws {
        XCTAssertEqual(AppInfo.address(in: " help@example.com\n"), "help@example.com")
        for wrong in [nil, "", "$(CONTACT_EMAIL)", "help", "help@example", "a@example.com, b@example.com"] {
            XCTAssertNil(AppInfo.address(in: wrong), wrong ?? "nothing")
        }
        let mail = try XCTUnwrap(AppInfo.mail(to: "help@example.com"))
        XCTAssertTrue(mail.absoluteString.hasPrefix("mailto:help@example.com?subject="), mail.absoluteString)
    }

    func testThePublicCodeHoldsNoAddress() {
        XCTAssertNil(AppInfo.contactAddress)
        XCTAssertEqual(AppInfo.contactPage, AppInfo.issuesPage)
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
        // As in the app, which never reads from the file itself.
        let copy = try AppFolders.newWorkingFolder().appendingPathComponent(url.lastPathComponent)
        try FileManager.default.copyItem(at: url, to: copy)
        let document = try XCTUnwrap(PDFDocument(url: copy))
        let recent = library.opened(url, place: try XCTUnwrap(library.place(for: url)), pageCount: document.pageCount, size: 1)
        return ReaderModel(document: document, file: copy, recent: recent, password: nil, library: library)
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

    func testFormAnswersCanBeUndoneAndSaved() async throws {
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
        try await model.save(as: "Answers", final: false, replacing: false)
        XCTAssertNil(model.message)
        XCTAssertFalse(model.isChanged)
        XCTAssertTrue(model.name.hasPrefix("Answers"))
    }

    func testUnchangedFilesAreSentAsTheyAre() throws {
        let model = try open("guide")
        let source = try Data(contentsOf: try XCTUnwrap(Bundle(for: Self.self).url(forResource: "guide", withExtension: "pdf")))
        XCTAssertEqual(try model.currentData(), source)
    }

    func testSavingNeverTouchesTheOriginal() async throws {
        let model = try open("beta")
        let original = try XCTUnwrap(library.url(for: model.recent))
        let before = try Data(contentsOf: original)
        let page = model.document.page(at: 0)!
        model.place(.tick, at: Spot(page: page, point: CGPoint(x: 100, y: 300)))
        try await model.save(as: "beta", final: true, replacing: false)
        XCTAssertNil(model.message)
        XCTAssertEqual(try Data(contentsOf: original), before)
    }

    private func wait(until done: () -> Bool) async throws {
        for _ in 0..<100 where !done() { try await Task.sleep(for: .milliseconds(50)) }
    }

    private func tick(_ model: ReaderModel, y: CGFloat = 300) {
        model.place(.tick, at: Spot(page: model.document.page(at: 0)!, point: CGPoint(x: 100, y: y)))
    }

    func testSaveChangesTheAppsOwnFileAndMakesNoCopies() async throws {
        let model = try open("beta")
        let own = try XCTUnwrap(library.url(for: model.recent)), name = model.name, count = library.ownFiles.count
        let marks = try XCTUnwrap(PDFDocument(url: own)?.page(at: 0)).annotations.count
        for round in 1...2 {
            tick(model, y: CGFloat(100 + round * 100))
            model.saveNow()
            try await wait { !model.isChanged && !model.busy }
            XCTAssertNil(model.message)
            XCTAssertNil(model.sheet)
            XCTAssertFalse(model.isChanged)
            XCTAssertEqual(try XCTUnwrap(PDFDocument(url: own)?.page(at: 0)).annotations.count, marks + round)
        }
        XCTAssertEqual(library.ownFiles.count, count)
        XCTAssertEqual(model.name, name)
        XCTAssertEqual(model.toast, String(localized: "Saved"))
        // What was saved can still be undone, and saved again.
        model.undo()
        XCTAssertTrue(model.isChanged)
        model.saveNow()
        try await wait { !model.isChanged && !model.busy }
        XCTAssertEqual(try XCTUnwrap(PDFDocument(url: own)?.page(at: 0)).annotations.count, marks + 1)
        XCTAssertTrue(Drafts.files.isEmpty)
    }

    func testSaveOnTheWayOutLeaves() async throws {
        let model = try open("beta")
        let own = try XCTUnwrap(library.url(for: model.recent))
        let marks = model.document.page(at: 0)!.annotations.count
        var left = false
        model.leave = { left = true }
        tick(model)
        model.leaveAfterSaving = true
        model.saveNow()
        try await wait { left }
        XCTAssertTrue(left)
        XCTAssertFalse(model.isChanged)
        XCTAssertEqual(try XCTUnwrap(PDFDocument(url: own)?.page(at: 0)).annotations.count, marks + 1, "The work is in the file")
    }

    func testANoteIsInTheFileAfterSave() async throws {
        let model = try open("guide")
        let own = try XCTUnwrap(library.url(for: model.recent))
        model.addNote("Check this part", at: Spot(page: model.document.page(at: 0)!, point: CGPoint(x: 300, y: 500)))
        model.saveNow()
        try await wait { !model.isChanged && !model.busy }
        let page = try XCTUnwrap(PDFDocument(url: own)?.page(at: 0))
        XCTAssertEqual(page.annotations.filter(Comments.isComment).map(\.contents), ["Check this part"])
    }

    func testWhatCanNotBeSavedLeavesTheFileAsItWas() async throws {
        let model = try open("beta")
        let own = try XCTUnwrap(library.url(for: model.recent)), before = try Data(contentsOf: own), files = library.ownFiles.count
        tick(model)
        // The new file can't be made.
        try FileManager.default.setAttributes([.posixPermissions: 0o500], ofItemAtPath: AppFolders.working.path)
        defer { try? FileManager.default.setAttributes([.posixPermissions: 0o700], ofItemAtPath: AppFolders.working.path) }
        model.leaveAfterSaving = true
        model.saveNow()
        try await wait { model.message != nil && !model.busy }
        XCTAssertNotNil(model.message)
        XCTAssertTrue(model.isChanged)
        XCTAssertFalse(model.leaveAfterSaving)
        XCTAssertEqual(try Data(contentsOf: own), before)
        XCTAssertEqual(library.ownFiles.count, files)
    }

    func testAFailedReplaceLeavesTheFileAsItWas() throws {
        let own = try XCTUnwrap(library.url(for: open("beta").recent)), before = try Data(contentsOf: own)
        let folders = try FileManager.default.contentsOfDirectory(atPath: AppFolders.working.path).count
        XCTAssertThrowsError(try library.replace(own, withCopyOf: AppFolders.working.appendingPathComponent("not there.pdf")))
        XCTAssertEqual(try Data(contentsOf: own), before)
        XCTAssertEqual(try FileManager.default.contentsOfDirectory(atPath: AppFolders.working.path).count, folders, "Nothing is left behind")
    }

    func testClosingWhileTheAppLooksThroughTheFileWaits() async throws {
        let model = try open("guide")
        tick(model)
        // At once, before the app has looked through the file.
        model.saveNow()
        XCTAssertTrue(model.busy)
        model.close()
        XCTAssertFalse(model.askBeforeLeaving)
        var left = false
        model.leave = { left = true }
        try await wait { left }
        XCTAssertTrue(left)
        XCTAssertFalse(model.isChanged)
        XCTAssertFalse(model.askBeforeLeaving)
    }

    func testClosingDuringASaveLeavesWithoutAQuestion() async throws {
        let model = try open("guide")
        var left = false
        model.leave = { left = true }
        tick(model)
        // Holds the save until the PDF was closed.
        Drafts.queue.suspend()
        let saving = Task { try await model.save(as: model.name, final: false, replacing: true) }
        await Task.yield()
        XCTAssertTrue(model.isSaving)
        model.close()
        Drafts.queue.resume()
        try await saving.value
        try await wait { left }
        XCTAssertTrue(left)
        XCTAssertFalse(model.askBeforeLeaving)
        XCTAssertFalse(model.isChanged)
    }

    func testTheWindowForACopyKnowsAboutACertificate() async throws {
        let plain = try open("beta")
        let file = try AppFolders.newWorkingFolder().appendingPathComponent("beta.pdf")
        try (Data(contentsOf: XCTUnwrap(library.url(for: plain.recent))) + Data("\n%/ByteRange\n".utf8)).write(to: file)
        let model = ReaderModel(document: plain.document, file: file, recent: plain.recent, password: nil, library: library)
        tick(model)
        // At once, before the app has looked through the file.
        model.saveCopy()
        try await wait { model.sheet != nil }
        XCTAssertEqual(model.sheet?.id, "save")
        XCTAssertTrue(model.hasCertificate)
        XCTAssertFalse(model.mayReplace)
    }

    func testACopyThatIsPermanentIsShownAndSavedAgain() async throws {
        let model = try open("beta")
        tick(model)
        try await model.save(as: "beta final", final: true, replacing: false)
        XCTAssertFalse(model.isChanged)
        XCTAssertFalse(model.canUndo)
        let copy = try XCTUnwrap(library.url(for: model.recent)), marks = model.document.page(at: 0)!.annotations.count
        tick(model, y: 200)
        model.saveNow()
        try await wait { !model.isChanged && !model.busy }
        XCTAssertNil(model.message)
        XCTAssertEqual(try XCTUnwrap(PDFDocument(url: copy)?.page(at: 0)).annotations.count, marks + 1)
    }

    func testSaveAsksForACopyOfAFileFromAnotherPlace() async throws {
        let source = try XCTUnwrap(Bundle(for: Self.self).url(forResource: "beta", withExtension: "pdf"))
        let file = try AppFolders.newWorkingFolder().appendingPathComponent("beta.pdf")
        try FileManager.default.copyItem(at: source, to: file)
        let before = try Data(contentsOf: file)
        let recent = RecentFile(name: "beta.pdf", place: .elsewhere(Data()))
        let model = ReaderModel(document: try XCTUnwrap(PDFDocument(url: file)), file: file, recent: recent, password: nil, library: library)
        tick(model)
        model.saveNow()
        try await wait { model.sheet != nil }
        XCTAssertEqual(model.sheet?.id, "save")
        XCTAssertTrue(model.isChanged)
        model.sheet = nil
        // The copy is the app's own, so from then on Save goes there.
        try await model.save(as: "beta copy", final: false, replacing: false)
        XCTAssertTrue(model.isOwnFile)
        XCTAssertFalse(model.changedElsewhere)
        XCTAssertEqual(try Data(contentsOf: file), before)
    }

    func testSaveNeverWritesOverWhatAnotherAppDid() async throws {
        let model = try open("beta")
        let own = try XCTUnwrap(library.url(for: model.recent))
        XCTAssertFalse(model.changedElsewhere)
        tick(model)
        let other = Data("changed by another app".utf8)
        try other.write(to: own)
        try FileManager.default.setAttributes([.modificationDate: Date().addingTimeInterval(60)], ofItemAtPath: own.path)
        model.saveNow()
        try await wait { model.sheet != nil }
        XCTAssertEqual(model.sheet?.id, "save")
        XCTAssertFalse(model.mayReplace)
        XCTAssertEqual(try Data(contentsOf: own), other)
        try FileManager.default.removeItem(at: own)
        XCTAssertTrue(model.changedElsewhere)
    }

    func testSaveAsksForACopyOfAFileWithLimitsOrACertificate() async throws {
        let signed = try open("beta"), limited = try open("limited")
        // What the app looks for in a signed file.
        let signedFile = try XCTUnwrap(library.url(for: signed.recent))
        let bytes = try Data(contentsOf: signedFile) + Data("\n%/ByteRange\n".utf8)
        let copy = try AppFolders.newWorkingFolder().appendingPathComponent("beta.pdf")
        try bytes.write(to: copy)
        let marked = ReaderModel(document: signed.document, file: copy, recent: signed.recent, password: nil, library: library)
        for model in [marked, limited] {
            let own = try XCTUnwrap(library.url(for: model.recent)), before = try Data(contentsOf: own)
            tick(model)
            // At once, before the app has looked through the file.
            model.saveNow()
            try await wait { model.sheet != nil }
            XCTAssertEqual(model.sheet?.id, "save", model.name)
            XCTAssertFalse(model.mayReplace, model.name)
            XCTAssertEqual(try Data(contentsOf: own), before, model.name)
        }
    }

    /// Opens a file of the app's own that has a password.
    private func openLocked(_ data: Data, name: String, password: String) throws -> (ReaderModel, URL) {
        let url = try library.save(data, name: name)
        let copy = try AppFolders.newWorkingFolder().appendingPathComponent(url.lastPathComponent)
        try FileManager.default.copyItem(at: url, to: copy)
        let document = try PDFWork.open(Data(contentsOf: copy), password: password)
        let recent = library.opened(url, place: try XCTUnwrap(library.place(for: url)), pageCount: 1, size: 1)
        return (ReaderModel(document: document, file: copy, recent: recent, password: password, library: library), url)
    }

    func testSaveAsksBeforeItWritesOverAFileWithAPassword() async throws {
        let beta = try XCTUnwrap(Bundle(for: Self.self).url(forResource: "beta", withExtension: "pdf"))
        let both = try Data(contentsOf: XCTUnwrap(Bundle(for: Self.self).url(forResource: "two_passwords", withExtension: "pdf")))
        let locked = try PDFWork.locked(PDFWork.open(Data(contentsOf: beta)), password: "secret")
        // The second and third are the same file, opened with each of its passwords.
        for (data, password) in [(locked, "secret"), (both, "open"), (both, "boss")] {
            let (model, url) = try openLocked(data, name: "locked save", password: password)
            let marks = model.document.page(at: 0)!.annotations.count, before = try Data(contentsOf: url)
            tick(model)
            model.saveNow()
            try await wait { model.sheet != nil }
            XCTAssertEqual(model.sheet?.id, "save", password)
            XCTAssertTrue(model.mayLosePassword, password)
            XCTAssertEqual(try Data(contentsOf: url), before, password)
            model.sheet = nil
            // The copy is the app's own writing, so the next save goes there without a question.
            try await model.save(as: "locked copy", final: false, replacing: false)
            let count = library.ownFiles.count, copy = try XCTUnwrap(library.url(for: model.recent))
            tick(model, y: 200)
            model.saveNow()
            try await wait { !model.isChanged && !model.busy }
            XCTAssertNil(model.message, password)
            XCTAssertNil(model.sheet, password)
            XCTAssertEqual(library.ownFiles.count, count, password)
            XCTAssertEqual(try Data(contentsOf: url), before, password)
            let after = try XCTUnwrap(PDFDocument(url: copy))
            XCTAssertTrue(after.isLocked, password)
            XCTAssertTrue(after.unlock(withPassword: password), password)
            XCTAssertEqual(after.page(at: 0)?.annotations.count, marks + 2, password)
        }
    }

    func testAnUnchangedCopyKeepsBothPasswordsUntilThePersonChooses() async throws {
        let both = try Data(contentsOf: XCTUnwrap(Bundle(for: Self.self).url(forResource: "two_passwords", withExtension: "pdf")))
        let (model, _) = try openLocked(both, name: "both", password: "open")
        try await model.save(as: "both copy", final: false, replacing: false)
        let copy = try XCTUnwrap(library.url(for: model.recent))
        XCTAssertEqual(try Data(contentsOf: copy), both)
        tick(model)
        model.saveNow()
        try await wait { model.sheet != nil }
        XCTAssertEqual(model.sheet?.id, "save")
        XCTAssertTrue(model.mayLosePassword)
        XCTAssertEqual(try Data(contentsOf: copy), both)
        XCTAssertTrue(try XCTUnwrap(PDFDocument(url: copy)).unlock(withPassword: "boss"))
    }

    func testReplaceLooksAgainBeforeItWrites() async throws {
        let model = try open("beta")
        let own = try XCTUnwrap(library.url(for: model.recent))
        tick(model)
        XCTAssertTrue(model.mayReplace)
        // Another app was quicker than the person.
        let other = Data("changed by another app".utf8)
        try other.write(to: own)
        try FileManager.default.setAttributes([.modificationDate: Date().addingTimeInterval(60)], ofItemAtPath: own.path)
        try await model.save(as: model.name, final: false, replacing: true)
        XCTAssertEqual(try Data(contentsOf: own), other)
        XCTAssertEqual(model.sheet?.id, "save")
        XCTAssertTrue(model.isChanged)
    }

    func testSavingPicturesDoesNotCountAsSavingThePDF() throws {
        let model = try open("beta")
        model.place(.tick, at: Spot(page: model.document.page(at: 0)!, point: CGPoint(x: 100, y: 300)))
        let changed = try model.currentData()
        // Saved in another folder: leaving no longer asks, but the changes must still be sent.
        model.markSaved()
        XCTAssertFalse(model.isChanged)
        let sent = try PDFWork.open(model.currentData())
        XCTAssertEqual(sent.page(at: 0)?.annotations.count, try PDFWork.open(changed).page(at: 0)?.annotations.count)
        XCTAssertGreaterThan(sent.page(at: 0)?.annotations.count ?? 0, 0)
    }

    func testUndoingEverythingMeansNothingChanged() throws {
        let model = try open("beta")
        model.place(.tick, at: Spot(page: model.document.page(at: 0)!, point: CGPoint(x: 100, y: 300)))
        XCTAssertTrue(model.isChanged)
        model.undo()
        XCTAssertFalse(model.isChanged)
        model.redo()
        XCTAssertTrue(model.isChanged)
    }

    func testBookmarksFollowTheirPages() throws {
        let model = try open("guide")
        model.toggleBookmark(1)
        model.toggleBookmark(3)
        let order = [3, 0, 1]
        model.replace(with: try PDFWork.arrange([model.workingCopy()], pages: order.map { PageSource(file: 0, page: $0) }), origins: order)
        XCTAssertEqual(model.bookmarks, [0, 2])
        model.undo()
        XCTAssertEqual(model.bookmarks, [1, 3])
    }

    func testDhivehiStartsAtTheRight() throws {
        let model = try open("beta")
        let page = model.document.page(at: 0)!
        model.place(.text("ދިވެހި"), at: Spot(page: page, point: CGPoint(x: 300, y: 300)))
        XCTAssertEqual(try XCTUnwrap(model.selected).bounds.maxX, 300, accuracy: 1)
        model.place(.text("Hello"), at: Spot(page: page, point: CGPoint(x: 300, y: 200)))
        XCTAssertEqual(try XCTUnwrap(model.selected).bounds.minX, 300, accuracy: 1)
    }

    func testLongTextGoesOnBelow() throws {
        let words = "These are many words that do not fit on one line of a page, so they go on below it."
        for (name, turn) in [("beta", 0), ("beta", 90), ("offset", 0), ("offset", 270)] {
            let model = try open(name), page = model.document.page(at: 0)!
            page.rotation = turn
            let box = page.bounds(for: .cropBox)
            for text in [words, String(repeating: "ދިވެހި ބަސް ", count: 12)] {
                model.place(.text(text), at: Spot(page: page, point: CGPoint(x: box.midX, y: box.midY)))
                let item = try XCTUnwrap(model.selected)
                let shown = PlacedItem.upright(item.bounds.size, turn: turn)
                XCTAssertGreaterThan(shown.height, 30, "\(name) \(turn)")
                XCTAssertTrue(box.insetBy(dx: -1, dy: -1).contains(item.bounds), "\(name) \(turn) \(item.bounds) in \(box)")
            }
        }
    }

    func testPlacedItemsCanBeChangedAfterArranging() throws {
        for name in ["guide", "offset"] {
            let model = try open(name), page = model.document.page(at: 0)!, box = page.bounds(for: .cropBox)
            model.place(.text("Hello"), at: Spot(page: page, point: CGPoint(x: box.midX, y: box.midY)))
            let item = try XCTUnwrap(model.selected)
            let there = CGPoint(x: item.bounds.minX - page.bounds(for: .mediaBox).minX, y: item.bounds.minY - page.bounds(for: .mediaBox).minY)
            let data = try PDFWork.arrange([model.workingCopy(placedItems: false)], pages: [PageSource(file: 0, page: 0, turn: 90)])
            XCTAssertTrue(try PDFWork.open(data).page(at: 0)!.annotations.filter { $0.type == "Stamp" }.isEmpty, "Not in the file twice")
            model.replace(with: data, origins: [0])
            let moved = model.document.page(at: 0)!, corner = moved.bounds(for: .mediaBox).origin
            let twin = try XCTUnwrap(moved.annotations.compactMap { $0 as? PlacedItem }.first)
            XCTAssertEqual(moved.rotation, 90)
            XCTAssertEqual(twin.turn, 0, "It turns along with the page")
            XCTAssertEqual(twin.bounds.minX - corner.x, there.x, accuracy: 0.5, name)
            XCTAssertEqual(twin.bounds.minY - corner.y, there.y, accuracy: 0.5, name)
            model.select(twin)
            model.setText("Hello again", on: twin)
            XCTAssertEqual(twin.content, .text("Hello again"))
            model.undo()
            model.undo()
            XCTAssertTrue(model.document.page(at: 0)!.annotations.contains { $0 === item })
        }
    }

    func testArrowKeysMoveTheChosenItem() throws {
        let model = try open("beta"), page = model.document.page(at: 0)!
        page.rotation = 90
        model.place(.tick, at: Spot(page: page, point: CGPoint(x: 200, y: 300)))
        let item = try XCTUnwrap(model.selected), before = page.shownPlace(item)
        model.nudgeSelected(right: 10, up: 0)
        XCTAssertNotEqual(page.shownPlace(item), before)
        XCTAssertEqual(abs(item.bounds.midY - 300), 10, accuracy: 0.5)
        XCTAssertEqual(item.bounds.midX, 200, accuracy: 0.5)
    }

    func testUnsavedWorkIsKeptUntilItIsSaved() async throws {
        Drafts.clear()
        let model = try open("beta")
        model.keepDraft()
        XCTAssertTrue(Drafts.files.isEmpty, "Nothing changed yet")
        model.place(.text("Not saved"), at: Spot(page: model.document.page(at: 0)!, point: CGPoint(x: 100, y: 300)))
        model.keepDraft()
        model.waitForDraft()
        XCTAssertEqual(Drafts.files.count, 1)
        let draft = try PDFWork.open(Data(contentsOf: Drafts.files[0]))
        XCTAssertGreaterThan(draft.page(at: 0)!.annotations.count, 0)
        try await model.save(as: "beta", final: false, replacing: false)
        XCTAssertTrue(Drafts.files.isEmpty)
    }

    func testUnsavedWorkInALockedFileStaysLocked() throws {
        Drafts.clear()
        defer { Drafts.clear() }
        let source = try XCTUnwrap(Bundle(for: Self.self).url(forResource: "beta", withExtension: "pdf"))
        let plain = try PDFWork.open(Data(contentsOf: source))
        let url = try library.save(PDFWork.locked(plain, password: "secret"), name: "locked draft")
        let document = try PDFWork.open(Data(contentsOf: url), password: "secret")
        let recent = library.opened(url, place: try XCTUnwrap(library.place(for: url)), pageCount: 1, size: 1)
        let model = ReaderModel(document: document, file: url, recent: recent, password: "secret", library: library)
        model.place(.tick, at: Spot(page: document.page(at: 0)!, point: CGPoint(x: 100, y: 300)))
        model.keepDraft()
        model.waitForDraft()
        let draft = try XCTUnwrap(PDFDocument(url: XCTUnwrap(Drafts.files.first)))
        XCTAssertTrue(draft.isLocked)
        XCTAssertTrue(draft.unlock(withPassword: "secret"))
    }

    func testWorkCanGoOnWhileItIsWrittenDown() throws {
        Drafts.clear()
        defer { Drafts.clear() }
        let model = try open("guide"), page = model.document.page(at: 0)!
        let before = page.annotations.count
        for step in 0..<20 {
            model.place(.tick, at: Spot(page: page, point: CGPoint(x: 100 + step * 10, y: 300)))
            model.keepDraft(leaving: step % 2 == 0)
            if step % 5 == 4 { model.undo() }
        }
        model.keepDraft()
        model.waitForDraft()
        let draft = try PDFWork.open(Data(contentsOf: XCTUnwrap(Drafts.files.first)))
        XCTAssertEqual(draft.page(at: 0)!.annotations.count, before + 16)
    }

    func testWorkThatWasGivenUpDoesNotComeBack() throws {
        Drafts.clear()
        let model = try open("guide")
        model.place(.tick, at: Spot(page: model.document.page(at: 0)!, point: CGPoint(x: 100, y: 300)))
        model.keepDraft()
        model.dropDraft()
        model.waitForDraft()
        XCTAssertTrue(Drafts.files.isEmpty)
    }

    func testUnsavedWorkInACropIsKept() throws {
        Drafts.clear()
        defer { Drafts.clear() }
        let model = try open("beta")
        let wide = model.document.page(at: 0)!.bounds(for: .cropBox).width
        var plan = CropPlan()
        plan.set(CGRect(x: 0, y: 0, width: 0.5, height: 1), on: 0)
        model.coverDraft = { [plan] in try plan.cropped($0) }
        model.keepDraft()
        model.waitForDraft()
        let draft = try PDFWork.open(Data(contentsOf: XCTUnwrap(Drafts.files.first)))
        XCTAssertEqual(draft.page(at: 0)!.bounds(for: .cropBox).width, wide / 2, accuracy: 1)
        XCTAssertEqual(model.document.page(at: 0)!.bounds(for: .cropBox).width, wide, "The open PDF stays as it was")
        model.coverClosed()
        XCTAssertTrue(Drafts.files.isEmpty, "A frame that was given up is gone")
    }

    func testAnArrangementThatWasGivenUpDoesNotComeBack() throws {
        Drafts.clear()
        defer { Drafts.clear() }
        let model = try open("guide")
        model.place(.tick, at: Spot(page: model.document.page(at: 0)!, point: CGPoint(x: 100, y: 300)))
        model.coverDraft = { try PDFWork.arrange([$0], pages: [PageSource(file: 0, page: 0)]) }
        model.keepDraft()
        model.waitForDraft()
        XCTAssertEqual(try PDFWork.open(Data(contentsOf: XCTUnwrap(Drafts.files.first))).pageCount, 1)
        model.coverClosed()
        model.waitForDraft()
        XCTAssertEqual(try PDFWork.open(Data(contentsOf: XCTUnwrap(Drafts.files.first))).pageCount, model.pageCount)
    }

    func testAnswersInAFormAreInUnsavedWork() throws {
        Drafts.clear()
        defer { Drafts.clear() }
        let model = try open("form")
        XCTAssertTrue(model.hasForm)
        for (words, leaving) in [("First", false), ("Second", true)] {
            let field = try XCTUnwrap(model.document.page(at: 0)?.annotations.first { $0.widgetFieldType == .text && $0.type == "Widget" })
            field.widgetStringValue = words
            model.keepDraft(leaving: leaving)
            // Only a draft on the way out goes on in the background.
            if leaving { model.waitForDraft() }
            let draft = try PDFWork.open(Data(contentsOf: XCTUnwrap(Drafts.files.first)))
            XCTAssertEqual(draft.page(at: 0)?.annotations.first { $0.widgetFieldType == .text && $0.type == "Widget" }?.widgetStringValue, words)
        }
    }

    func testThePersonHearsWhenWorkCanNotBeKept() async throws {
        Drafts.clearAll()
        // A file in the place of the folder stops the writing, as a full device would.
        let place = AppFolders.support.appendingPathComponent("unsaved")
        try Data("x".utf8).write(to: place)
        defer { Drafts.clearAll() }
        let model = try open("beta")
        model.place(.tick, at: Spot(page: model.document.page(at: 0)!, point: CGPoint(x: 100, y: 300)))
        model.keepDraft()
        for _ in 0..<50 where model.message == nil { try await Task.sleep(for: .milliseconds(100)) }
        XCTAssertNotNil(model.message)
    }

    func testLimitsStayInUnsavedWork() throws {
        Drafts.clear()
        defer { Drafts.clear() }
        let model = try open("limited")
        model.place(.tick, at: Spot(page: model.document.page(at: 0)!, point: CGPoint(x: 100, y: 300)))
        model.keepDraft()
        model.waitForDraft()
        let draft = try XCTUnwrap(PDFDocument(url: XCTUnwrap(Drafts.files.first)))
        XCTAssertTrue(draft.isEncrypted)
        XCTAssertFalse(draft.allowsCopying)
    }

    private func leaveWork(_ name: String) throws -> URL {
        let old = AppFolders.support.appendingPathComponent("unsaved/\(UUID().uuidString)", isDirectory: true)
        try FileManager.default.createDirectory(at: old, withIntermediateDirectories: true)
        let source = try XCTUnwrap(Bundle(for: Self.self).url(forResource: "beta", withExtension: "pdf"))
        try FileManager.default.copyItem(at: source, to: old.appendingPathComponent(name))
        return try XCTUnwrap(Drafts.leftBehind.first { $0.lastPathComponent == name })
    }

    private func wait(_ what: String, until isTrue: () -> Bool) async throws {
        for _ in 0..<100 where !isTrue() { try await Task.sleep(for: .milliseconds(100)) }
        XCTAssertTrue(isTrue(), what)
    }

    func testWorkLeftBehindGoesToFilesOnlyWhenThePersonSaysSo() async throws {
        Drafts.clearAll()
        defer { Drafts.clearAll() }
        let first = try leaveWork("one recovered.pdf"), second = try leaveWork("two recovered.pdf")
        let app = AppState()
        defer { app.library.ownFiles.filter { $0.name.contains(" recovered") }.forEach { try? app.library.delete($0) } }
        let files = app.library.ownFiles.count
        app.recoverUnsavedWork()
        let asked = try XCTUnwrap(app.recovered), other = asked.lastPathComponent == first.lastPathComponent ? second : first
        app.library.refresh()
        XCTAssertEqual(app.library.ownFiles.count, files, "Nothing is moved without a question")
        app.recovered = nil
        app.saveRecovered(asked)
        XCTAssertEqual(app.library.ownFiles.count, files + 1)
        XCTAssertFalse(FileManager.default.fileExists(atPath: asked.path))
        try await wait("The app asks about the other one too") { app.recovered != nil }
        XCTAssertEqual(app.recovered?.lastPathComponent, other.lastPathComponent)
        app.recovered = nil
        app.keepRecovered()
        XCTAssertTrue(FileManager.default.fileExists(atPath: other.path), "Later keeps it")
        app.deleteRecovered(other)
        XCTAssertTrue(Drafts.leftBehind.isEmpty)
        XCTAssertEqual(app.library.ownFiles.count, files + 1)
    }

    func testWorkLeftBehindCanBeOpenedAndStaysUntilItIsSaved() async throws {
        Drafts.clearAll()
        defer { Drafts.clearAll() }
        let work = try leaveWork("open recovered.pdf"), app = AppState()
        let files = app.library.ownFiles.count, recents = app.library.recents.count
        app.open(work)
        try await wait("It opens") { app.reader != nil }
        let model = try XCTUnwrap(app.reader)
        XCTAssertTrue(model.isChanged, "Leaving asks whether to save it")
        XCTAssertFalse(model.mayReplace)
        XCTAssertEqual(model.name, "open recovered.pdf")
        XCTAssertTrue(FileManager.default.fileExists(atPath: work.path))
        XCTAssertEqual(app.library.recents.count, recents)
        XCTAssertEqual(app.library.ownFiles.count, files)
        model.toggleStar()
        XCTAssertFalse(model.isStarred)
        try await model.save(as: "open recovered", final: false, replacing: false)
        XCTAssertFalse(model.isChanged)
        XCTAssertFalse(FileManager.default.fileExists(atPath: work.path))
        XCTAssertEqual(app.library.ownFiles.count, files + 1)
        app.closeReader()
        app.library.ownFiles.filter { $0.name.hasPrefix("open recovered") }.forEach { try? app.library.delete($0) }
    }

    func testTheAppGoesOnAskingWhenTheFirstWorkCanNotBeOpened() async throws {
        Drafts.clearAll()
        defer { Drafts.clearAll() }
        for name in ["first recovered.pdf", "second recovered.pdf"] { try Data("no PDF".utf8).write(to: leaveWork(name)) }
        let app = AppState()
        app.recoverUnsavedWork()
        let first = try XCTUnwrap(app.recovered)
        app.recovered = nil
        app.open(first)
        try await wait("The person hears that it can't be opened") { app.message != nil }
        XCTAssertNil(app.recovered, "One thing at a time")
        app.message = nil
        try await wait("Then comes the other one") { app.recovered != nil }
        XCTAssertNotEqual(app.recovered, first)
        XCTAssertEqual(Drafts.leftBehind.count, 2, "Both are still there")
    }

    func testAnEarlierStartLeavesNoWorkingCopies() throws {
        let folder = try AppFolders.newWorkingFolder().appendingPathComponent("working", isDirectory: true)
        defer { AppFolders.removeWorkingFolder(of: folder) }
        try FileManager.default.createDirectory(at: folder.appendingPathComponent("old"), withIntermediateDirectories: true)
        XCTAssertEqual(AppFolders.emptied(folder), folder)
        XCTAssertTrue(try FileManager.default.contentsOfDirectory(atPath: folder.path).isEmpty)
    }

    func testWorkLeftBehindGoesWhenThePersonLeavesIt() async throws {
        Drafts.clearAll()
        defer { Drafts.clearAll() }
        let work = try leaveWork("left recovered.pdf"), app = AppState()
        app.open(work)
        try await wait("It opens") { app.reader != nil }
        // The newest version is enough, and it has the same name.
        let model = try XCTUnwrap(app.reader)
        model.place(.tick, at: Spot(page: model.document.page(at: 0)!, point: CGPoint(x: 100, y: 300)))
        model.keepDraft()
        try await wait("The older version goes") { !FileManager.default.fileExists(atPath: work.path) }
        XCTAssertEqual(Drafts.files.map(\.lastPathComponent), ["left recovered.pdf"])
        app.closeReader()
        XCTAssertTrue(Drafts.files.isEmpty && Drafts.leftBehind.isEmpty)
    }

    func testWorkingCopiesGoWithWhatUsedThem() async throws {
        func copy() throws -> URL {
            let file = try AppFolders.newWorkingFolder().appendingPathComponent("a.pdf")
            try Data("x".utf8).write(to: file)
            return file
        }
        func isThere(_ file: URL) -> Bool { FileManager.default.fileExists(atPath: file.deletingLastPathComponent().path) }
        // A window for sharing that closed, one where something was copied, and one where the person gave up a choice.
        let sent = try copy(), copied = try copy(), stopped = try copy()
        ShareSheet.ended(.mail, completed: true, WorkingFiles([sent]))
        ShareSheet.ended(.copyToPasteboard, completed: true, WorkingFiles([copied]))
        XCTAssertFalse(isThere(sent))
        XCTAssertTrue(isThere(copied), "The clipboard may still need it")
        var open: WorkingFiles? = WorkingFiles([stopped])
        ShareSheet.ended(.mail, completed: false, open!)
        XCTAssertTrue(isThere(stopped), "The person can choose another app")
        open = nil
        XCTAssertFalse(isThere(stopped))
        AppFolders.removeWorkingFolder(of: copied)
        // Files of the person are never in a working folder.
        let own = try library.save(Data("x".utf8), name: "shared")
        do { _ = WorkingFiles([own]) }
        AppFolders.removeWorkingFolder(of: AppFolders.working.appendingPathComponent("loose"))
        XCTAssertTrue(FileManager.default.fileExists(atPath: own.path))
        XCTAssertTrue(FileManager.default.fileExists(atPath: AppFolders.working.path))
        try FileManager.default.removeItem(at: own)
    }

    private func workingFolders() -> Set<String> {
        Set((try? FileManager.default.contentsOfDirectory(atPath: AppFolders.working.path)) ?? [])
    }

    func testAClosedPDFLeavesNoCopies() async throws {
        let app = AppState()
        let source = try XCTUnwrap(Bundle(for: Self.self).url(forResource: "beta", withExtension: "pdf"))
        let own = try app.library.save(Data(contentsOf: source), name: "closing")
        let before = workingFolders()
        app.open(own)
        try await wait("It opens") { app.reader != nil }
        XCTAssertEqual(workingFolders().subtracting(before).count, 1)
        var model = app.reader
        model?.place(.tick, at: Spot(page: model!.document.page(at: 0)!, point: CGPoint(x: 100, y: 300)))
        try await model?.save(as: "closing saved", final: false, replacing: false)
        let sent = try await model?.fileToSend()
        AppFolders.removeWorkingFolder(of: try XCTUnwrap(sent))
        model = nil
        app.closeReader()
        try await wait("Nothing stays behind") { self.workingFolders().subtracting(before).isEmpty }
        app.library.ownFiles.filter { $0.name.hasPrefix("closing") }.forEach { try? app.library.delete($0) }
    }

    func testAFileThatCanNotBeOpenedLeavesNoCopy() async throws {
        let app = AppState(), before = workingFolders()
        let broken = try app.library.save(Data("no PDF".utf8), name: "broken")
        app.open(broken)
        try await wait("The person hears it") { app.message != nil }
        try await wait("Nothing stays behind") { self.workingFolders().subtracting(before).isEmpty }
        do {
            _ = try await FileReading.workingCopy(of: AppFolders.documents.appendingPathComponent("missing.pdf"))
            XCTFail("There is no such file")
        } catch {}
        XCTAssertTrue(workingFolders().subtracting(before).isEmpty)
        // Locked, and the person gives up.
        let source = try XCTUnwrap(Bundle(for: Self.self).url(forResource: "beta", withExtension: "pdf"))
        let locked = try app.library.save(PDFWork.locked(PDFWork.open(Data(contentsOf: source)), password: "secret"), name: "broken locked")
        app.message = nil
        app.open(locked)
        try await wait("It asks for the password") { app.locked != nil }
        app.locked = nil
        try await wait("Nothing stays behind") { self.workingFolders().subtracting(before).isEmpty }
        app.library.ownFiles.filter { $0.name.hasPrefix("broken") }.forEach { try? app.library.delete($0) }
    }

    /// The simulator may say nothing about protection. Where it does, it must be right.
    func testWhatTheAppWritesForAMomentIsProtected() async throws {
        let model = try open("beta")
        model.place(.tick, at: Spot(page: model.document.page(at: 0)!, point: CGPoint(x: 100, y: 300)))
        let sent = WorkingFiles([try await model.fileToSend()])
        for path in [AppFolders.working.path, sent.urls[0].deletingLastPathComponent().path, sent.urls[0].path] {
            let found = try FileManager.default.attributesOfItem(atPath: path)[.protectionKey] as? FileProtectionType
            print("PROTECTION \(found?.rawValue ?? "unknown")")
            if let found { XCTAssertEqual(found, .completeUntilFirstUserAuthentication) }
        }
    }

    func testACopyIsWholeOrNotThere() throws {
        func names() throws -> Set<String> { Set(try FileManager.default.contentsOfDirectory(atPath: AppFolders.documents.path)) }
        let files = try names(), working = workingFolders()
        XCTAssertThrowsError(try library.save(copyOf: AppFolders.working.appendingPathComponent("missing.pdf"), name: "half"))
        XCTAssertEqual(try names(), files)
        let source = try AppFolders.newWorkingFolder().appendingPathComponent("whole.pdf")
        try Data("whole".utf8).write(to: source)
        let first = try library.save(copyOf: source, name: "whole"), second = try library.save(copyOf: source, name: "whole")
        defer { [first, second].forEach { try? FileManager.default.removeItem(at: $0) } }
        XCTAssertNotEqual(first, second, "No file is written over")
        XCTAssertEqual(try Data(contentsOf: first), Data("whole".utf8))
        XCTAssertEqual(try Data(contentsOf: second), Data("whole".utf8))
        AppFolders.removeWorkingFolder(of: source)
        XCTAssertEqual(workingFolders(), working)
    }

    func testOnlyALentFileGoesFromTheInbox() throws {
        let inbox = AppFolders.documents.appendingPathComponent("Inbox", isDirectory: true), isNew = !FileManager.default.fileExists(atPath: inbox.path)
        try FileManager.default.createDirectory(at: inbox, withIntermediateDirectories: true)
        let other = try AppFolders.newWorkingFolder().appendingPathComponent("lent.pdf"), copy = try AppFolders.newWorkingFolder().appendingPathComponent("lent.pdf")
        let lent = inbox.appendingPathComponent("lent.pdf"), beside = AppFolders.documents.appendingPathComponent("beside.pdf")
        var made = [lent, beside]
        defer {
            made.forEach { try? FileManager.default.removeItem(at: $0) }
            if isNew { try? FileManager.default.removeItem(at: inbox) }
            for file in [other, copy] { AppFolders.removeWorkingFolder(of: file) }
        }
        for file in [other, lent, beside] { try Data("first".utf8).write(to: file) }
        try Data("copy".utf8).write(to: copy)
        for original in [other, inbox.appendingPathComponent("../beside.pdf")] {
            made.append(try library.adopt(copy, from: original))
            XCTAssertEqual(try Data(contentsOf: made[made.count - 1]), Data("copy".utf8))
        }
        for file in [other, lent, beside] { XCTAssertEqual(try Data(contentsOf: file), Data("first".utf8), "Another file with the same name stays") }
        made.append(try library.adopt(copy, from: lent))
        XCTAssertFalse(FileManager.default.fileExists(atPath: lent.path))
    }

    func testAnEntryOnlyLeadsToTheAppsOwnFolder() throws {
        func url(_ path: String) -> URL? { library.url(for: RecentFile(name: "a.pdf", place: .own(path))) }
        for path in ["a.pdf", "Letters/a.pdf", "a..b.pdf"] { XCTAssertEqual(url(path)?.path, AppFolders.documents.path + "/" + path) }
        for path in ["../a.pdf", "Letters/../../Library/a.pdf", "..", ""] { XCTAssertNil(url(path), path) }
        let outside = try AppFolders.newWorkingFolder().appendingPathComponent("a.pdf"), link = AppFolders.documents.appendingPathComponent("way out")
        try Data("a".utf8).write(to: outside)
        try FileManager.default.createSymbolicLink(at: link, withDestinationURL: outside.deletingLastPathComponent())
        defer {
            try? FileManager.default.removeItem(at: link)
            AppFolders.removeWorkingFolder(of: outside)
        }
        XCTAssertNil(url("way out/a.pdf"))
    }

    func testPicturesOfForgottenFilesGoWithTheList() throws {
        let store = try AppFolders.newWorkingFolder().appendingPathComponent("recent.json")
        defer { AppFolders.removeWorkingFolder(of: store) }
        let picture = Thumbnails.shared.folder.appendingPathComponent("\(UUID()).jpg")
        try Data("picture".utf8).write(to: picture)
        Library(store: store).forgetAll()
        XCTAssertFalse(FileManager.default.fileExists(atPath: picture.path), "No entry in the list knows it")
        XCTAssertTrue(FileManager.default.fileExists(atPath: Thumbnails.shared.folder.path))
    }

    func testADamagedListOfRecentFilesIsPutAside() throws {
        let store = try AppFolders.newWorkingFolder().appendingPathComponent("recent.json")
        func aside() throws -> [URL] {
            try FileManager.default.contentsOfDirectory(at: store.deletingLastPathComponent(), includingPropertiesForKeys: nil)
                .filter { $0.lastPathComponent != "recent.json" }
        }
        // One entry that means nothing doesn't cost the others.
        try Data(#"[{"name":"a.pdf","place":{"own":{"_0":"a.pdf"}}},{"name":7},{"name":"b.pdf","place":{"own":{"_0":"b.pdf"}}}]"#.utf8).write(to: store)
        let some = Library(store: store)
        XCTAssertEqual(some.recents.map(\.name), ["a.pdf", "b.pdf"])
        XCTAssertEqual(try aside().count, 1)
        some.toggleStar(some.recents[0])
        XCTAssertEqual(try JSONDecoder().decode([RecentFile].self, from: Data(contentsOf: store)).count, 2)
        // A list that is cut short is still there after the next change.
        let cut = Data(#"[{"name":"a.pdf","pla"#.utf8)
        try cut.write(to: store)
        let none = Library(store: store)
        XCTAssertTrue(none.recents.isEmpty)
        XCTAssertTrue(none.hasList, "The person can still clear what was put aside")
        let before = try aside().count
        XCTAssertTrue(Library(store: store).recents.isEmpty)
        XCTAssertEqual(try aside().count, before, "The next start doesn't put it aside again")
        _ = none.opened(AppFolders.documents.appendingPathComponent("c.pdf"), place: .own("c.pdf"), pageCount: 1, size: 1)
        XCTAssertEqual(Library(store: store).recents.map(\.name), ["c.pdf"])
        XCTAssertTrue(try aside().contains { (try? Data(contentsOf: $0)) == cut })
        none.forgetAll()
        XCTAssertTrue(try aside().isEmpty, "Names of files go with the list")
        XCTAssertFalse(none.hasList)
    }

    func testAListThatCanNotBeReadNowIsNotWrittenOver() throws {
        // A folder in its place can't be read, as a file before the device is unlocked for the first time.
        let store = try AppFolders.newWorkingFolder().appendingPathComponent("recent.json")
        try FileManager.default.createDirectory(at: store, withIntermediateDirectories: true)
        let library = Library(store: store)
        _ = library.opened(AppFolders.documents.appendingPathComponent("new.pdf"), place: .own("new.pdf"), pageCount: 1, size: 1)
        try FileManager.default.removeItem(at: store)
        try Data(#"[{"name":"old.pdf","place":{"own":{"_0":"old.pdf"}}}]"#.utf8).write(to: store)
        library.refresh()
        XCTAssertEqual(library.recents.map(\.name), ["new.pdf", "old.pdf"])
    }

    func testWorkLeftBehindIsNeverWrittenOver() throws {
        let old = AppFolders.support.appendingPathComponent("unsaved/earlier", isDirectory: true)
        try FileManager.default.createDirectory(at: old, withIntermediateDirectories: true)
        try Data("work".utf8).write(to: old.appendingPathComponent("beta recovered.pdf"))
        let model = try open("beta")
        model.place(.tick, at: Spot(page: model.document.page(at: 0)!, point: CGPoint(x: 100, y: 300)))
        model.keepDraft()
        model.waitForDraft()
        Drafts.clear()
        let left = try XCTUnwrap(Drafts.leftBehind.first { $0.lastPathComponent == "beta recovered.pdf" }, "A new draft must not remove it")
        XCTAssertEqual(try Data(contentsOf: left), Data("work".utf8))
        Drafts.remove(left)
        XCTAssertFalse(FileManager.default.fileExists(atPath: left.path))
    }

    func testAnOldListStillOpens() throws {
        let old = Data(#"[{"name":"a.pdf","place":{"own":{"_0":"a.pdf"}}}]"#.utf8)
        let files = try JSONDecoder().decode([RecentFile].self, from: old)
        XCTAssertEqual(files.first?.name, "a.pdf")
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
