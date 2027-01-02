import PDFKit
import XCTest
@testable import PDFApp

final class WordSearchTests: XCTestCase {
    private func found(_ words: String, in text: String, limit: Int = 100) -> [Snippet] {
        let text = WordSearch.flat(text)
        return WordSearch.ranges(of: WordSearch.wanted(words), in: text, limit: limit).compactMap { WordSearch.around($0, in: text) }
    }

    func testWordsGoOnInTheNextLine() {
        XCTAssertEqual(found(" GARDEN   plot ", in: "The garden\nplot is here"), [Snippet(before: "The ", match: "garden plot", after: " is here")])
        XCTAssertEqual(found("cafe", in: "A café").map(\.match), ["café"])
        XCTAssertEqual(found("a", in: "aaaa", limit: 3).count, 3)
        XCTAssertTrue(found("", in: "words").isEmpty)
        XCTAssertTrue(found("plot", in: "").isEmpty)
    }

    func testOnlyWholeWordsStandAround() throws {
        let text = String(repeating: "before ", count: 20) + "garden" + String(repeating: " after", count: 40)
        let snippet = try XCTUnwrap(found("garden", in: text).first)
        XCTAssertEqual(snippet.before, "…before before before ")
        XCTAssertTrue(snippet.after.hasSuffix(" after…"), snippet.after)
        XCTAssertLessThan(snippet.after.count, 95)
        // One long word, as in a web address, is left out and not cut.
        XCTAssertEqual(found("x", in: String(repeating: "b", count: 50) + "x").first, Snippet(before: "…", match: "x"))
    }

    func testDhivehiLettersKeepTheirVowelSigns() throws {
        let snippet = try XCTUnwrap(found("ދިވެހި", in: "މިއީ ދިވެހި ބަހެކެވެ").first)
        XCTAssertEqual(snippet, Snippet(before: "މިއީ ", match: "ދިވެހި", after: " ބަހެކެވެ"))
    }
}

@MainActor
final class SavedSearchTests: XCTestCase {
    private var files: [Library.OwnFile] = []

    private func add(_ name: String, _ data: Data) throws {
        let url = try AppFolders.newWorkingFolder().appendingPathComponent(name + ".pdf")
        try data.write(to: url)
        files.append(.init(url: url, changedAt: Date(), size: data.count))
    }

    private func sample(_ name: String) throws -> Data { try Data(contentsOf: XCTUnwrap(Bundle(for: Self.self).url(forResource: name, withExtension: "pdf"))) }

    override func tearDown() async throws { files.forEach { AppFolders.removeWorkingFolder(of: $0.url) } }

    func testItLooksInsideEveryFile() async throws {
        try add("guide", sample("guide"))
        try add("beta", sample("beta"))
        try add("locked", PDFWork.locked(PDFWork.open(sample("beta")), password: "secret"))
        try add("broken", Data("no PDF".utf8))
        let search = SavedSearch()
        await search.search("Garden", in: files)
        XCTAssertEqual(search.found.map(\.url.lastPathComponent), ["guide.pdf"])
        XCTAssertEqual(search.closed, 2, "The locked and the broken one")
        XCTAssertFalse(search.isRunning)
        let match = try XCTUnwrap(search.found.first?.matches.first)
        XCTAssertEqual(match.words.match.lowercased(), "garden")
        await search.search("g", in: files)
        XCTAssertTrue(search.found.isEmpty, "One letter is in every file")
        await search.search("zebra crossing", in: files)
        XCTAssertTrue(search.found.isEmpty)
    }

    func testAChangedFileIsReadAgain() async throws {
        try add("file", sample("beta"))
        let texts = SavedTexts(), url = files[0].url
        let before = try await texts.find("garden", in: url, changed: files[0].changedAt)
        XCTAssertNil(before)
        try sample("guide").write(to: url)
        let old = try await texts.find("garden", in: url, changed: files[0].changedAt)
        XCTAssertNil(old, "What was read is used again")
        let after = try await texts.find("garden", in: url, changed: Date().addingTimeInterval(5))
        XCTAssertNotNil(after)
    }

    func testALongListIsCutAndLittleMemoryIsEnough() async throws {
        try add("guide", sample("guide"))
        let found = try await SavedTexts(room: 10).find("e", in: files[0].url, changed: Date())
        let file = try XCTUnwrap(found)
        XCTAssertEqual(file.matches.count, SavedTexts.limit)
        XCTAssertTrue(file.hasMore)
        XCTAssertEqual(Set(file.matches.map(\.id)).count, file.matches.count)
    }

    func testOnlyAFileThatWasReadToItsEndStaysInMemory() async throws {
        try add("guide", sample("guide"))
        let url = files[0].url, date = Date(), texts = SavedTexts(), small = SavedTexts(room: 10)
        _ = try await texts.find("e", in: url, changed: date)
        let early = await texts.size
        XCTAssertEqual(early, 0, "The search ended before the file did")
        let missing = try await texts.find("zebra crossing", in: url, changed: date)
        XCTAssertNil(missing)
        let all = await texts.size
        XCTAssertGreaterThan(all, 10)
        let kept = try await texts.find("garden", in: url, changed: date), read = try await small.find("garden", in: url, changed: date)
        XCTAssertNotNil(kept)
        XCTAssertEqual(kept, read, "The same, whether it stays in memory or not")
        let none = await small.size
        XCTAssertEqual(none, 0)
        await texts.forget()
        let after = await texts.size
        XCTAssertEqual(after, 0)
    }

    func testOnlyTheNewestFilesStayInMemory() async throws {
        for number in 0..<3 { try add("guide \(number)", sample("guide")) }
        let one = SavedTexts()
        _ = try await one.find("zebra crossing", in: files[0].url, changed: Date())
        let size = await one.size, texts = SavedTexts(room: size * 2)
        for file in files {
            _ = try await texts.find("zebra crossing", in: file.url, changed: file.changedAt)
            let now = await texts.size
            XCTAssertLessThanOrEqual(now, size * 2)
        }
        let end = await texts.size
        XCTAssertEqual(end, size * 2)
    }

    /// One file must not fill the memory. It counts as one that was not searched.
    func testAFileWithMoreWordsThanAnyBookIsNotSearched() async throws {
        try add("guide", sample("guide"))
        for texts in [SavedTexts(most: 100), SavedTexts(mostOnPage: 20)] {
            do {
                _ = try await texts.find("zebra crossing", in: files[0].url, changed: Date())
                XCTFail("It was searched")
            } catch { XCTAssertEqual(error as? SavedTexts.Closed, .unreadable) }
            let size = await texts.size
            XCTAssertEqual(size, 0)
        }
    }

    func testASearchCanBeStopped() async throws {
        for number in 0..<5 { try add("guide \(number)", sample("guide")) }
        let search = SavedSearch(), files = files
        let task = Task { await search.search("garden", in: files) }
        task.cancel()
        await task.value
        XCTAssertLessThan(search.found.count, files.count)
        await search.search("garden", in: files)
        XCTAssertEqual(search.found.count, files.count)
        XCTAssertEqual(search.closed, 0)
    }
}

@MainActor
final class SearchInAFileTests: XCTestCase {
    private func open(_ name: String) throws -> ReaderModel {
        let source = try XCTUnwrap(Bundle(for: Self.self).url(forResource: name, withExtension: "pdf"))
        let copy = try AppFolders.newWorkingFolder().appendingPathComponent(name + ".pdf")
        try FileManager.default.copyItem(at: source, to: copy)
        let library = Library(store: try AppFolders.newWorkingFolder().appendingPathComponent("recent.json"))
        return ReaderModel(document: try XCTUnwrap(PDFDocument(url: copy)), file: copy, recent: RecentFile(name: name + ".pdf", place: .elsewhere(Data())), password: nil, library: library)
    }

    private func finished(_ model: ReaderModel) async throws {
        for _ in 0..<100 where model.searchRunning { try await Task.sleep(for: .milliseconds(100)) }
        XCTAssertFalse(model.searchRunning)
    }

    func testEveryMatchHasItsWordsAndItsPage() async throws {
        let model = try open("guide"), screen = PDFScreen(model: model)
        screen.loadViewIfNeeded()
        model.searching = true
        model.query = "garden"
        model.search()
        try await finished(model)
        XCTAssertGreaterThan(model.matches.count, 1, "Otherwise this tests nothing")
        for index in model.matches.indices {
            let snippet = model.snippet(index)
            XCTAssertEqual(snippet.match.lowercased(), "garden")
            XCTAssertFalse(snippet.before.isEmpty && snippet.after.isEmpty, "Nothing around match \(index)")
            XCTAssertLessThan(model.pageOfMatch(index), model.pageCount)
        }
        model.hasRoom = false
        model.showResults()
        XCTAssertEqual(model.sheet?.id, "results")
        model.sheet = nil
        model.hasRoom = true
        model.showResults()
        XCTAssertTrue(model.resultsShown)
        // While it runs, only every twentieth match brings the colours up to date.
        model.query = "Line 1"
        model.search()
        try await finished(model)
        XCTAssertNotEqual(model.matches.count % 20, 0, "Otherwise this tests nothing")
        XCTAssertGreaterThan(model.matches.count, 20, "Otherwise this tests nothing")
        XCTAssertEqual(screen.pdfView.highlightedSelections?.count, model.matches.count, "Every match has its colour when the search ends")
        model.closeSearch()
        XCTAssertFalse(model.resultsShown)
        XCTAssertTrue(model.matches.isEmpty)
    }

    /// What the search of all files lists is where the reader goes.
    func testAMatchFromAllFilesIsShownFirst() async throws {
        let model = try open("guide")
        let url = try XCTUnwrap(Bundle(for: Self.self).url(forResource: "guide", withExtension: "pdf"))
        let found = try await SavedTexts().find("garden", in: url, changed: Date())
        let matches = try XCTUnwrap(found).matches, wanted = try XCTUnwrap(matches.last)
        model.find("garden", page: wanted.page, number: wanted.number)
        model.search()
        try await finished(model)
        // The list of all files ends after so many, and the reader goes on.
        XCTAssertEqual(matches.count, min(model.matches.count, SavedTexts.limit))
        XCTAssertEqual(model.matchIndex, matches.count - 1)
        XCTAssertEqual(model.pageOfMatch(model.matchIndex), wanted.page)
        // A page that has no such match any more still shows something.
        model.find("garden", page: model.pageCount, number: 0)
        model.search()
        try await finished(model)
        XCTAssertEqual(model.matchIndex, 0)
    }
}

final class DetailsStoreTests: XCTestCase {
    private var file: URL!
    override func setUpWithError() throws { file = try AppFolders.newWorkingFolder().appendingPathComponent("details.json") }
    override func tearDown() { AppFolders.removeWorkingFolder(of: file) }

    func testTheNewestComesFirstAndNothingTwice() throws {
        XCTAssertFalse(DetailsStore.hasAny(in: file))
        for text in ["Aishath", " Male, Maldives\n", "Aishath", "  "] { try DetailsStore.add(text, to: file) }
        XCTAssertEqual(DetailsStore.load(from: file), ["Aishath", "Male, Maldives"])
        try DetailsStore.remove("Aishath", from: file)
        XCTAssertEqual(DetailsStore.load(from: file), ["Male, Maldives"])
        try DetailsStore.remove("Male, Maldives", from: file)
        XCTAssertFalse(DetailsStore.hasAny(in: file), "No empty file stays")
    }

    func testThereIsALimit() throws {
        for number in 0..<DetailsStore.limit { try DetailsStore.add("Name \(number)", to: file) }
        XCTAssertThrowsError(try DetailsStore.add("One more", to: file), "None goes in silence")
        XCTAssertEqual(DetailsStore.load(from: file).count, DetailsStore.limit)
        try DetailsStore.add("Name 0", to: file)
        XCTAssertEqual(DetailsStore.load(from: file).first, "Name 0", "One that is there already can come first again")
        XCTAssertThrowsError(try DetailsStore.add(String(repeating: "a", count: DetailsStore.longest + 1), to: file))
        XCTAssertEqual(DetailsStore.load(from: file).first, "Name 0")
        XCTAssertEqual(DetailsStore.load(from: file).count, DetailsStore.limit)
    }

    func testADetailTakesNothingAway() {
        XCTAssertEqual(DetailsStore.putting("Aishath", into: " "), "Aishath")
        XCTAssertEqual(DetailsStore.putting("Male", into: "Aishath"), "Aishath\nMale")
        XCTAssertEqual(DetailsStore.putting("Male", into: "Aishath\n"), "Aishath\nMale")
    }

    @MainActor
    func testADetailGoesIntoAFieldWhereTheCursorIs() throws {
        let source = try XCTUnwrap(Bundle(for: Self.self).url(forResource: "form", withExtension: "pdf"))
        let model = ReaderModel(document: try XCTUnwrap(PDFDocument(url: source)), file: source, recent: RecentFile(name: "form.pdf", place: .elsewhere(Data())),
                                password: nil, library: Library(store: file.deletingLastPathComponent().appendingPathComponent("recent.json")))
        let screen = PDFScreen(model: model), box = UITextField(), secret = UITextField()
        let scene = try XCTUnwrap(UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }.first)
        let window = UIWindow(windowScene: scene)
        window.rootViewController = screen
        window.makeKeyAndVisible()
        defer { window.isHidden = true }
        let details = screen.fieldDetails
        secret.isSecureTextEntry = true
        for field in [box, secret] { screen.pdfView.addSubview(field) }
        NotificationCenter.default.post(name: UITextField.textDidBeginEditingNotification, object: secret)
        XCTAssertNil(secret.inputAccessoryView, "A password is never kept")
        details.put("Aishath")
        XCTAssertEqual(secret.text ?? "", "")
        box.text = "Name: "
        XCTAssertTrue(box.becomeFirstResponder())
        XCTAssertNotNil(box.inputAccessoryView)
        box.selectedTextRange = box.textRange(from: box.endOfDocument, to: box.endOfDocument)
        details.put("Aishath\nMale")
        XCTAssertEqual(box.text, "Name: Aishath, Male")
        details.put("Maldives")
        XCTAssertEqual(box.text, "Name: Aishath, Male Maldives", "Words don't run together")
    }

    func testWhatCanNotBeReadIsNotWrittenOverButCanBeDeleted() throws {
        try Data("[\"Aish".utf8).write(to: file)
        XCTAssertThrowsError(try DetailsStore.add("Male", to: file))
        XCTAssertEqual(try Data(contentsOf: file), Data("[\"Aish".utf8))
        XCTAssertTrue(DetailsStore.hasAny(in: file))
        try DetailsStore.removeAll(from: file)
        XCTAssertFalse(DetailsStore.hasAny(in: file))
    }

    func testTheyAreProtectedAndStayOutOfBackups() throws {
        try DetailsStore.add("Aishath", to: file)
        if let found = try FileManager.default.attributesOfItem(atPath: file.path)[.protectionKey] as? FileProtectionType {
            XCTAssertEqual(found, .complete)
        }
        XCTAssertEqual(DetailsStore.file.deletingLastPathComponent().path, AppFolders.support.path)
        XCTAssertEqual(try AppFolders.support.resourceValues(forKeys: [.isExcludedFromBackupKey]).isExcludedFromBackup, true)
    }

    @MainActor
    func testAnAddressFitsInOneLine() {
        XCTAssertEqual(FieldDetails.line("Aishath\n Male \n\nMaldives"), "Aishath, Male, Maldives")
    }
}
