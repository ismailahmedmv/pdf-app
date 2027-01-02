import PDFKit
import XCTest
@testable import PDFApp

final class PageExportTests: XCTestCase {
    private func sample(_ name: String) throws -> PDFDocument {
        try PDFWork.open(Data(contentsOf: XCTUnwrap(Bundle(for: Self.self).url(forResource: name, withExtension: "pdf"))))
    }

    func testPagesThatAreTyped() {
        XCTAssertEqual(PageExport.pages("1-3, 5", of: 12), [0, 1, 2, 4])
        XCTAssertEqual(PageExport.pages("5,1–2 , 2", of: 12), [0, 1, 4], "In order, and none twice")
        XCTAssertEqual(PageExport.pages("٢-٣، 5", of: 5), [1, 2, 4], "Other digits and another comma")
        XCTAssertEqual(PageExport.pages("12", of: 12), [11])
        for wrong in ["", " ", ",", "0", "13", "3-1", "1-", "-3", "1-2-3", "a", "1 2", "1-13", "99999999999999999999", "1-9999999999"] {
            XCTAssertNil(PageExport.pages(wrong, of: 12), wrong)
        }
    }

    func testALongPictureHasLimits() throws {
        let a4 = CGSize(width: 595, height: 842)
        let one = try XCTUnwrap(LongPicture(pages: [a4]))
        XCTAssertEqual(one.size.width, LongPicture.widest)
        for count in [2, 5, 12, 20] {
            let plan = try XCTUnwrap(LongPicture(pages: Array(repeating: a4, count: count)))
            XCTAssertLessThanOrEqual(plan.size.width * plan.size.height, LongPicture.mostDots)
            XCTAssertLessThanOrEqual(plan.size.height, LongPicture.longest)
            XCTAssertGreaterThanOrEqual(plan.size.width, LongPicture.narrowest)
            XCTAssertEqual(plan.frames.count, count)
            for (above, below) in zip(plan.frames, plan.frames.dropFirst()) { XCTAssertEqual(above.maxY, below.minY, "No gap and nothing on top of each other") }
            XCTAssertEqual(plan.frames.last?.maxY, plan.size.height)
        }
        XCTAssertNil(LongPicture(pages: Array(repeating: a4, count: 5000)), "Too small to read")
        XCTAssertNil(LongPicture(pages: []))
        XCTAssertNil(LongPicture(pages: [CGSize(width: 1, height: 1_000_000)]))
        XCTAssertNil(LongPicture(pages: [CGSize(width: 0, height: 10)]))
        XCTAssertNil(LongPicture(pages: [CGSize(width: CGFloat.infinity, height: 10)]))
        XCTAssertNil(LongPicture(pages: [CGSize(width: CGFloat.nan, height: 10)]))
        XCTAssertNil(LongPicture(pages: Array(repeating: CGSize(width: 1_000_000, height: 1), count: 20_000)), "Flat pages take a dot each")
    }

    func testPagesBelowEachOther() throws {
        let document = try sample("guide")
        let files = try PageExport.files(document, pages: [0, 1, 2], as: .long, png: false, name: "guide.pdf")
        XCTAssertEqual(files.urls.map(\.lastPathComponent), ["guide.jpg"])
        let picture = try XCTUnwrap(UIImage(contentsOfFile: files.urls[0].path))
        let plan = try XCTUnwrap(LongPicture(pages: (0..<3).map { document.page(at: $0)!.shownSize }))
        XCTAssertEqual(picture.size, plan.size)
        // Each page is where the plan says, and upright: as the page alone looks.
        for (index, frame) in plan.frames.enumerated() {
            let part = try XCTUnwrap(picture.cgImage?.cropping(to: frame))
            let alone = PDFWork.picture(of: document.page(at: index)!, longestSide: max(frame.width, frame.height))
            XCTAssertLessThan(difference(UIImage(cgImage: part), alone), 6, "Page \(index + 1)")
        }
        XCTAssertThrowsError(try PageExport.files(document, pages: Array(repeating: 0, count: 200), as: .long, png: false, name: "a")) {
            XCTAssertEqual($0 as? PageExport.Problem, .tooLong)
        }
    }

    /// How different two pictures are on average, from 0 to 255.
    private func difference(_ one: UIImage, _ other: UIImage) -> Double {
        let a = grays(one, 60, 80), b = grays(other, 60, 80)
        return zip(a, b).reduce(0) { $0 + abs(Double($1.0) - Double($1.1)) } / Double(a.count)
    }

    func testAPictureOfEachPage() throws {
        let long = String(repeating: "ab", count: 150)
        for png in [false, true] {
            let files = try PageExport.files(sample("guide"), pages: [1, 11], as: .each, png: png, name: long)
            XCTAssertEqual(files.urls.count, 2)
            XCTAssertTrue(files.urls[0].lastPathComponent.hasSuffix(" page 2." + (png ? "png" : "jpg")), "The number stays at the end of a long name")
            XCTAssertTrue(files.urls[1].lastPathComponent.hasSuffix(" page 12." + (png ? "png" : "jpg")))
            let start = try Data(contentsOf: files.urls[0]).prefix(2)
            XCTAssertEqual(Array(start), png ? [0x89, 0x50] : [0xFF, 0xD8])
            XCTAssertEqual(files.urls[0].deletingLastPathComponent().deletingLastPathComponent().lastPathComponent, "working", "No path in a name leads elsewhere")
        }
        let escaping = try PageExport.files(sample("guide"), pages: [0], as: .each, png: false, name: "../../secret")
        XCTAssertEqual(escaping.urls[0].deletingLastPathComponent().deletingLastPathComponent().lastPathComponent, "working")
    }

    func testStoppingLeavesNoFiles() async throws {
        let document = try sample("guide"), before = try folders()
        let work = Task.detached { () throws -> WorkingFiles in
            while !Task.isCancelled { await Task.yield() }
            return try PageExport.files(document, pages: Array(0..<12), as: .each, png: false, name: "stopped")
        }
        work.cancel()
        do {
            _ = try await work.value
            XCTFail("It was stopped")
        } catch { XCTAssertTrue(error is CancellationError) }
        XCTAssertEqual(try folders(), before)
    }

    func testLimitsOfTheOwnerStay() throws {
        XCTAssertThrowsError(try PageExport.files(sample("restricted"), pages: [0], as: .each, png: false, name: "a")) { XCTAssertEqual($0 as? PDFProblem, .restricted) }
    }

    private func folders() throws -> Set<String> { Set(try FileManager.default.contentsOfDirectory(atPath: AppFolders.working.path)) }
}

/// The brightness of a picture, drawn small.
func grays(_ picture: UIImage, _ width: Int, _ height: Int) -> [UInt8] {
    var bytes = [UInt8](repeating: 0, count: width * height)
    bytes.withUnsafeMutableBytes { buffer in
        let context = CGContext(data: buffer.baseAddress, width: width, height: height, bitsPerComponent: 8, bytesPerRow: width,
                                space: CGColorSpaceCreateDeviceGray(), bitmapInfo: CGImageAlphaInfo.none.rawValue)!
        context.interpolationQuality = .high
        if let image = picture.cgImage { context.draw(image, in: CGRect(x: 0, y: 0, width: width, height: height)) }
    }
    return bytes
}

final class PictureWorkTests: XCTestCase {
    /// A white sheet on a dark table, seen from the side, with a black bar near its top. The paper gets darker to the right.
    private let sheet = [CGPoint(x: 0.2, y: 0.15), CGPoint(x: 0.75, y: 0.1), CGPoint(x: 0.9, y: 0.85), CGPoint(x: 0.1, y: 0.9)]

    private func photo(_ size: CGSize = CGSize(width: 900, height: 1200)) -> UIImage {
        let format = UIGraphicsImageRendererFormat()
        format.scale = 1
        let picture = UIGraphicsImageRenderer(size: size, format: format).image { context in
            UIColor(white: 0.15, alpha: 1).setFill()
            context.fill(CGRect(origin: .zero, size: size))
            func at(_ x: CGFloat, _ y: CGFloat) -> CGPoint {
                let top = CGPoint(x: sheet[0].x + (sheet[1].x - sheet[0].x) * x, y: sheet[0].y + (sheet[1].y - sheet[0].y) * x)
                let bottom = CGPoint(x: sheet[3].x + (sheet[2].x - sheet[3].x) * x, y: sheet[3].y + (sheet[2].y - sheet[3].y) * x)
                return CGPoint(x: (top.x + (bottom.x - top.x) * y) * size.width, y: (top.y + (bottom.y - top.y) * y) * size.height)
            }
            func fill(_ rect: CGRect, _ color: UIColor) {
                let path = UIBezierPath()
                path.move(to: at(rect.minX, rect.minY))
                for corner in [(rect.maxX, rect.minY), (rect.maxX, rect.maxY), (rect.minX, rect.maxY)] { path.addLine(to: at(corner.0, corner.1)) }
                path.close()
                color.setFill()
                path.fill()
            }
            for step in 0..<20 { fill(CGRect(x: CGFloat(step) / 20, y: 0, width: 0.052, height: 1), UIColor(white: 0.95 - CGFloat(step) * 0.018, alpha: 1)) }
            fill(CGRect(x: 0.1, y: 0.1, width: 0.8, height: 0.05), .black)
        }
        return PDFWork.lighter(picture, longestSide: 2900, quality: 0.9)
    }

    private func dots(_ picture: UIImage) -> (Double, Double) -> Int {
        let bytes = grays(picture, 100, 100)
        return { x, y in Int(bytes[min(99, Int(y * 100)) * 100 + min(99, Int(x * 100))]) }
    }

    func testCornersStayASheet() throws {
        XCTAssertNil(Corners([.zero, CGPoint(x: 1, y: 0), CGPoint(x: 0, y: 1)]))
        XCTAssertNil(Corners([CGPoint(x: 1, y: 0), .zero, CGPoint(x: 0, y: 1), CGPoint(x: 1, y: 1)]), "Mirrored")
        XCTAssertNil(Corners([.zero, CGPoint(x: 1, y: 1), CGPoint(x: 1, y: 0), CGPoint(x: 0, y: 1)]), "Crossed")
        XCTAssertNil(Corners([CGPoint(x: CGFloat.nan, y: 0), CGPoint(x: 1, y: 0), CGPoint(x: 1, y: 1), CGPoint(x: 0, y: 1)]))
        XCTAssertTrue(Corners.whole.isWhole)
        XCTAssertEqual(Corners.whole.moving(0, to: CGPoint(x: -3, y: -3)), .whole, "Never outside of the picture")
        XCTAssertEqual(Corners.whole.moving(0, by: CGSize(width: 0.2, height: 0.1)).points[0], CGPoint(x: 0.2, y: 0.1))
        for corner in 0..<4 {
            for place in [CGPoint(x: 0.5, y: 0.5), CGPoint(x: 1, y: 1), .zero, CGPoint(x: 1, y: 0), CGPoint(x: 0, y: 1)] {
                XCTAssertNotNil(Corners(Corners.whole.moving(corner, to: place).points), "Corner \(corner) to \(place)")
            }
        }
        XCTAssertEqual(Corners.whole.moving(7, to: .zero), .whole)
        let tilted = try XCTUnwrap(Corners(sheet))
        XCTAssertEqual(Corners.whole.turnedRight, .whole)
        let round = tilted.turnedRight.turnedRight.turnedRight.turnedRight
        for (one, other) in zip(round.points, tilted.points) {
            XCTAssertEqual(one.x, other.x, accuracy: 0.0001)
            XCTAssertEqual(one.y, other.y, accuracy: 0.0001)
        }
    }

    func testAPictureWithoutChangesIsNotPackedAgain() throws {
        let page = PicturePage(photo())
        XCTAssertFalse(page.isChanged)
        XCTAssertTrue(try PictureWork.finished(page) === page.picture)
        XCTAssertLessThanOrEqual(max(page.small.size.width, page.small.size.height), 700)
    }

    func testASheetIsStraightened() throws {
        var page = PicturePage(photo())
        page.corners = try XCTUnwrap(Corners(sheet))
        let dot = dots(try PictureWork.finished(page))
        // No table at the edges any more, and the bar is level and near the top.
        for (x, y) in [(0.03, 0.03), (0.97, 0.03), (0.97, 0.97), (0.03, 0.97), (0.5, 0.5)] { XCTAssertGreaterThan(dot(x, y), 120, "\(x) \(y)") }
        for x in [0.15, 0.5, 0.85] { XCTAssertLessThan(dot(x, 0.125), 80, "The bar at \(x)") }
        // Turned to the right, the bar is at the right, also when the corners were chosen before.
        page.turnRight()
        XCTAssertEqual(page.turn, 90)
        let turned = dots(try PictureWork.finished(page))
        for y in [0.15, 0.5, 0.85] { XCTAssertLessThan(turned(0.875, y), 80, "The bar at \(y)") }
        XCTAssertGreaterThan(turned(0.125, 0.5), 120)
    }

    func testTurning() throws {
        var page = PicturePage(photo(CGSize(width: 600, height: 900)))
        page.turnRight()
        XCTAssertEqual(try PictureWork.finished(page).size, CGSize(width: 900, height: 600))
        for _ in 0..<3 { page.turnRight() }
        XCTAssertFalse(page.isChanged)
    }

    func testLooks() throws {
        var page = PicturePage(photo())
        page.corners = try XCTUnwrap(Corners(sheet))
        page.look = .clean
        let clean = dots(try PictureWork.finished(page))
        for x in [0.1, 0.5, 0.9] { XCTAssertGreaterThan(clean(x, 0.6), 235, "The shadow is gone at \(x)") }
        XCTAssertLessThan(clean(0.5, 0.125), 90, "What is written stays")
        page.look = .blackWhite
        let data = grays(try PictureWork.finished(page), 400, 400)
        XCTAssertGreaterThan(Double(data.filter { $0 < 40 || $0 > 215 }.count) / Double(data.count), 0.95, "Hardly anything between black and white")
        XCTAssertGreaterThan(data.filter { $0 > 215 }.count, data.count * 3 / 4)
        // Grey takes the colour away.
        let format = UIGraphicsImageRendererFormat()
        format.scale = 1
        let red = UIGraphicsImageRenderer(size: CGSize(width: 50, height: 50), format: format).image { UIColor.red.setFill(); $0.fill(CGRect(x: 0, y: 0, width: 50, height: 50)) }
        var colored = PicturePage(PDFWork.lighter(red, longestSide: 50, quality: 1))
        colored.look = .gray
        let gray = try XCTUnwrap(PictureWork.finished(colored).cgImage)
        var pixel = [UInt8](repeating: 0, count: 4)
        CGContext(data: &pixel, width: 1, height: 1, bitsPerComponent: 8, bytesPerRow: 4, space: CGColorSpace(name: CGColorSpace.sRGB)!,
                  bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)?.draw(gray, in: CGRect(x: 0, y: 0, width: 1, height: 1))
        XCTAssertLessThan(Int(pixel[0]) - Int(pixel[2]), 12)
    }

    func testThePaperIsSuggested() throws {
        // Some simulators have no part for this. Then there is no suggestion, and the person moves the corners.
        guard let found = PictureWork.suggestion(in: photo()) else { throw XCTSkip("No suggestion on this system") }
        for (one, other) in zip(found.points, sheet) {
            XCTAssertEqual(one.x, other.x, accuracy: 0.05)
            XCTAssertEqual(one.y, other.y, accuracy: 0.05)
        }
    }

    func testTheOrderAndUndo() {
        var stack = PictureStack((0..<3).map { _ in PicturePage(photo(CGSize(width: 30, height: 40))) })
        let ids = stack.pages.map(\.id)
        XCTAssertEqual(stack.chosen, ids[0])
        stack.move(ids[0], onto: ids[2])
        XCTAssertEqual(stack.pages.map(\.id), [ids[1], ids[2], ids[0]])
        stack.step(ids[0], by: 1)
        stack.step(ids[0], by: -1)
        XCTAssertEqual(stack.pages.map(\.id), [ids[1], ids[0], ids[2]])
        stack.delete()
        XCTAssertEqual(stack.pages.map(\.id), [ids[1], ids[2]])
        XCTAssertEqual(stack.chosen, ids[2], "The one in its place")
        stack.undo()
        XCTAssertEqual(stack.pages.count, 3, "A sheet that was deleted comes back")
        stack.undo()
        stack.undo()
        XCTAssertEqual(stack.pages.map(\.id), ids)
        XCTAssertFalse(stack.canUndo, "The step that changed nothing doesn't count")
        stack.set(.whole, .clean, on: ids[0], everywhere: true)
        XCTAssertEqual(stack.pages.map(\.look), [.clean, .clean, .clean])
        stack.set(.whole, .gray, on: ids[1], everywhere: false)
        XCTAssertEqual(stack.pages.map(\.look), [.clean, .gray, .clean])
        stack.choose(ids[1])
        stack.turnRight()
        XCTAssertEqual(stack.pages.map(\.turn), [0, 90, 0])
        stack.add([PicturePage(photo(CGSize(width: 30, height: 40)))])
        XCTAssertEqual(stack.pages.count, 4)
    }

    func testPaperSizes() throws {
        let wide = photo(CGSize(width: 800, height: 400)), tall = photo(CGSize(width: 300, height: 600))
        func sizes(_ paper: PaperSize) throws -> [CGSize] {
            let document = try PDFWork.open(PDFWork.fromPictures([wide, tall], packed: true, paper: paper))
            return (0..<2).map { document.page(at: $0)!.bounds(for: .mediaBox).size }
        }
        func check(_ found: [CGSize], _ wanted: [CGSize]) {
            for (one, other) in zip(found, wanted) {
                XCTAssertEqual(one.width, other.width, accuracy: 0.6)
                XCTAssertEqual(one.height, other.height, accuracy: 0.6)
            }
        }
        check(try sizes(.a4), [CGSize(width: 841.89, height: 595.28), CGSize(width: 595.28, height: 841.89)])
        check(try sizes(.letter), [CGSize(width: 792, height: 612), CGSize(width: 612, height: 792)])
        check(try sizes(.own), [CGSize(width: 841.89, height: 420.9), CGSize(width: 420.9, height: 841.89)])
        XCTAssertThrowsError(try PictureWork.document([], paper: .own))
    }

    func testWordsAreOnlyLookedForWhenAsked() throws {
        let format = UIGraphicsImageRendererFormat()
        format.scale = 1
        let words = UIGraphicsImageRenderer(size: CGSize(width: 1200, height: 1600), format: format).image { context in
            UIColor.white.setFill()
            context.fill(CGRect(x: 0, y: 0, width: 1200, height: 1600))
            NSAttributedString(string: "Harbour master", attributes: [.font: UIFont.systemFont(ofSize: 90), .foregroundColor: UIColor.black]).draw(at: CGPoint(x: 120, y: 300))
        }
        let page = PicturePage(PDFWork.lighter(words, longestSide: 2900, quality: 0.9))
        let plain = try PictureWork.document([page], paper: .a4)
        XCTAssertFalse(plain.hasWords)
        XCTAssertEqual(PDFWork.pagesWithoutWords(try PDFWork.open(plain.data)), 1)
        let read = try PictureWork.document([page], paper: .a4, recognises: true)
        XCTAssertEqual(try PDFWork.open(read.data).pageCount, 1, "A PDF in any case")
        if read.hasWords { XCTAssertTrue(try XCTUnwrap(PDFWork.open(read.data).string).lowercased().contains("harbour")) } else { throw XCTSkip("No recognition on this system") }
    }
}

@MainActor
final class NameAndFlowTests: XCTestCase {
    private func sampleFile(_ name: String) throws -> URL { try XCTUnwrap(Bundle(for: Self.self).url(forResource: name, withExtension: "pdf")) }

    private func wait(_ what: String, until isTrue: () -> Bool) async throws {
        for _ in 0..<100 where !isTrue() { try await Task.sleep(for: .milliseconds(100)) }
        XCTAssertTrue(isTrue(), what)
    }

    // MARK: Names

    func testNamesThatHideSomething() {
        XCTAssertEqual(FileNames.clean("a\u{202E}fdp.exe"), "afdp.exe.pdf")
        XCTAssertEqual(FileNames.clean("a\u{7}\tb"), "ab.pdf")
        XCTAssertEqual(FileNames.clean(". .hidden"), "hidden.pdf")
        XCTAssertEqual(FileNames.clean("../../etc/passwd"), "etc passwd.pdf")
        XCTAssertEqual(FileNames.clean("ދިވެހި"), "ދިވެހި.pdf")
        for name in ["", "  ", "...", "/", ".pdf", "\u{202E}"] { XCTAssertFalse(FileNames.isUsable(name), name) }
        for name in ["a", "Document", "ފައިލު"] { XCTAssertTrue(FileNames.isUsable(name), name) }
    }

    private func opened(_ app: AppState, _ name: String) async throws -> ReaderModel {
        app.open(try app.library.save(Data(contentsOf: sampleFile("beta")), name: name))
        try await wait("It opens") { app.reader != nil && !app.busy }
        return try XCTUnwrap(app.reader)
    }

    private func clean(_ app: AppState) {
        app.closeReader()
        app.library.ownFiles.filter { $0.name.lowercased().hasPrefix("naming") }.forEach { try? app.library.delete($0) }
    }

    func testTheOpenFileGetsAnotherName() async throws {
        let app = AppState(), model = try await opened(app, "naming one")
        defer { clean(app) }
        let id = model.recent.id, old = try XCTUnwrap(app.library.url(for: model.recent)), count = app.library.recents.count
        XCTAssertTrue(model.mayRename)
        model.place(.tick, at: Spot(page: model.document.page(at: 0)!, point: CGPoint(x: 100, y: 300)))
        model.rename(to: "  ")
        model.rename(to: "naming one")
        XCTAssertEqual(model.name, "naming one.pdf")
        model.rename(to: "../naming two")
        XCTAssertEqual(model.name, "naming two.pdf")
        let new = try XCTUnwrap(app.library.url(for: model.recent))
        XCTAssertEqual(new.deletingLastPathComponent().path, old.deletingLastPathComponent().path, "Never to another folder")
        XCTAssertFalse(FileManager.default.fileExists(atPath: old.path))
        XCTAssertEqual(app.library.recents.count, count)
        XCTAssertEqual(app.library.recents.first { $0.id == id }?.name, "naming two.pdf")
        XCTAssertTrue(model.isChanged, "The work that isn't saved stays")
        XCTAssertTrue(model.mayReplace, "Another name is no change by another app")
        // A name that is taken.
        let other = try app.library.save(Data("other".utf8), name: "naming three")
        model.rename(to: "naming three")
        XCTAssertEqual(model.name, "naming three 2.pdf")
        XCTAssertNotNil(model.toast)
        XCTAssertEqual(try Data(contentsOf: other), Data("other".utf8), "No file is replaced")
        // Only other capitals.
        model.rename(to: "Naming Three 2")
        XCTAssertEqual(model.name, "Naming Three 2.pdf")
    }

    func testOnlyTheAppsOwnFilesGetAnotherName() throws {
        let folder = try AppFolders.newWorkingFolder(), file = folder.appendingPathComponent("foreign.pdf")
        defer { AppFolders.removeWorkingFolder(of: file) }
        try Data("x".utf8).write(to: file)
        let library = Library(store: folder.appendingPathComponent("recent.json"))
        XCTAssertThrowsError(try library.rename(file, to: "other"))
        XCTAssertTrue(FileManager.default.fileExists(atPath: file.path))
        let source = try sampleFile("beta")
        let model = ReaderModel(document: try XCTUnwrap(PDFDocument(url: source)), file: source, recent: RecentFile(name: "beta.pdf", place: .elsewhere(Data())), password: nil, library: library)
        XCTAssertFalse(model.mayRename)
        model.rename(to: "other")
        XCTAssertEqual(model.name, "beta.pdf")
    }

    // MARK: Pictures before they are a PDF

    private func picture() -> UIImage {
        PDFWork.lighter(UIGraphicsImageRenderer(size: CGSize(width: 60, height: 90)).image { UIColor.white.setFill(); $0.fill(CGRect(x: 0, y: 0, width: 60, height: 90)) }, longestSide: 90, quality: 0.8)
    }

    func testPicturesAreLookedThroughFirst() async throws {
        Drafts.clearAll()
        defer { Drafts.clearAll() }
        let app = AppState(), files = app.library.ownFiles.count
        app.scanning = true
        app.scanned([picture(), picture()])
        XCTAssertFalse(app.isClear)
        // A file from another app waits until the pictures are done.
        try await wait("The pictures are shown") { app.review != nil && !app.busy }
        let review = try XCTUnwrap(app.review)
        XCTAssertEqual(review.stack.pages.count, 2)
        XCTAssertEqual(app.library.ownFiles.count, files, "Nothing is saved before Done")
        await withCheckedContinuation { next in review.keepDraft { next.resume() } }
        XCTAssertEqual(Drafts.files.count, 1, "Scanned paper survives when the system ends the app")
        await app.finishReview(review, paper: .own, recognises: false)
        XCTAssertNil(app.review)
        XCTAssertTrue(Drafts.files.isEmpty)
        try await wait("The PDF opens") { app.reader != nil }
        XCTAssertEqual(app.reader?.pageCount, 2)
        XCTAssertEqual(app.library.ownFiles.count, files + 1)
        let name = try XCTUnwrap(app.reader?.name)
        app.closeReader()
        app.library.ownFiles.filter { $0.name == name }.forEach { try? app.library.delete($0) }
    }

    func testAFileThatComesMeanwhileWaits() async throws {
        let app = AppState()
        app.look(through: [picture()], name: "waiting")
        let file = try app.library.save(Data(contentsOf: sampleFile("beta")), name: "naming later")
        defer { clean(app) }
        app.open(file)
        try await wait("The pictures are shown") { app.review != nil && !app.busy }
        XCTAssertNil(app.reader)
        XCTAssertTrue(app.isWaiting)
        app.dropReview()
        try await wait("Then the file opens") { app.reader != nil }
        XCTAssertEqual(app.reader?.name, "naming later.pdf")
    }

    func testPicturesThatCanNotBeRead() async throws {
        XCTAssertNil(AppState.missing(3, of: 3))
        XCTAssertNotEqual(AppState.missing(0, of: 3), AppState.missing(2, of: 3))
        let app = AppState()
        app.chose(2) { [] }
        try await wait("The person hears it") { app.message != nil && !app.busy }
        XCTAssertNil(app.review)
    }

    // MARK: Questions come one at a time

    func testAMessageWaitsForTheScannerToClose() async throws {
        let app = AppState()
        app.scanning = true
        app.scanned(nil)
        XCTAssertFalse(app.scanning)
        XCTAssertNil(app.message, "The scanner is still closing")
        try await wait("Then the message comes") { app.message != nil }
    }

    func testWorkLeftBehindWaitsForWhatIsInFront() async throws {
        Drafts.clearAll()
        defer { Drafts.clearAll() }
        let old = AppFolders.support.appendingPathComponent("unsaved/\(UUID().uuidString)", isDirectory: true)
        try FileManager.default.createDirectory(at: old, withIntermediateDirectories: true)
        try FileManager.default.copyItem(at: sampleFile("beta"), to: old.appendingPathComponent("naming recovered.pdf"))
        let app = AppState()
        defer { clean(app) }
        let file = try app.library.save(Data(contentsOf: sampleFile("beta")), name: "naming first")
        app.open(file)
        app.recoverUnsavedWork()
        XCTAssertNil(app.recovered, "A file is opening")
        try await wait("The file opens") { app.reader != nil }
        XCTAssertNil(app.recovered)
        app.closeReader()
        try await wait("Then the app asks") { app.recovered != nil }
        // The question goes away for a file that comes now, and is not lost.
        app.open(file)
        XCTAssertNil(app.recovered)
        try await wait("The file opens") { app.reader != nil }
        app.closeReader()
        try await wait("The app asks again") { app.recovered != nil }
        app.recovered = nil
        app.scanning = true
        app.keepRecovered()
    }

    // MARK: Smaller faults

    func testRowsOfAnotherSearchGo() {
        var rows = ResultRows()
        rows.want(5)
        XCTAssertNil(rows.takeWanted(of: 9), "Its row isn't there yet")
        rows.update(9)
        XCTAssertEqual(rows.takeWanted(of: 9), 5)
        XCTAssertNil(rows.takeWanted(of: 9), "Only once")
        XCTAssertEqual(rows.rows(of: 2), 2, "Never more than there are")
        rows.want(8)
        XCTAssertNil(rows.takeWanted(of: 2))
        rows.startAgain()
        XCTAssertEqual(rows, ResultRows())
    }

    private func model(_ name: String) throws -> ReaderModel {
        let source = try sampleFile(name)
        return ReaderModel(document: try XCTUnwrap(PDFDocument(url: source)), file: source, recent: RecentFile(name: name + ".pdf", place: .elsewhere(Data())), password: nil,
                           library: Library(store: AppFolders.working.appendingPathComponent(UUID().uuidString)))
    }

    func testTheListOfMatchesGoesAlongWhenTheWindowTurns() throws {
        let model = try model("guide")
        model.hasRoom = false
        model.searching = true
        model.sheet = .results
        model.roomChanged(hasRoom: true)
        XCTAssertNil(model.sheet)
        XCTAssertTrue(model.resultsShown)
        model.allToolsShown = true
        model.keepOnePanel()
        XCTAssertFalse(model.allToolsShown)
        model.roomChanged(hasRoom: false)
        XCTAssertFalse(model.resultsShown, "A narrow window has no panel at the side")
        model.sheet = .password
        model.roomChanged(hasRoom: true)
        XCTAssertEqual(model.sheet?.id, "password", "Other windows stay")
    }

    func testOnlyADockedKeyboardTakesRoom() {
        let pad = CGRect(x: 0, y: 0, width: 1366, height: 1024)
        XCTAssertTrue(PDFScreen.isDocked(CGRect(x: 0, y: 600, width: 1366, height: 424), on: pad))
        XCTAssertFalse(PDFScreen.isDocked(CGRect(x: 0, y: 400, width: 1366, height: 424), on: pad), "In the middle")
        XCTAssertFalse(PDFScreen.isDocked(CGRect(x: 900, y: 700, width: 320, height: 324), on: pad), "Floating")
        XCTAssertFalse(PDFScreen.isDocked(CGRect(x: 0, y: 1024, width: 1366, height: 424), on: pad), "Below the screen")
        XCTAssertFalse(PDFScreen.isDocked(.null, on: pad))
    }

    func testRoomAroundADetailDoesNotCount() {
        XCTAssertFalse(DetailsStore.isNew(" Aishath\n", among: ["Aishath"]))
        XCTAssertFalse(DetailsStore.isNew("  ", among: []))
        XCTAssertTrue(DetailsStore.isNew("Male", among: ["Aishath"]))
    }

    func testOtherWordsInAFieldCanBeKept() throws {
        let screen = PDFScreen(model: try model("form")), box = UITextField()
        let window = UIWindow(windowScene: try XCTUnwrap(UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }.first))
        window.rootViewController = screen
        window.makeKeyAndVisible()
        let before = DetailsStore.load()
        try DetailsStore.add("Kept words 1")
        defer {
            window.isHidden = true
            if !before.contains("Kept words 1") { try? DetailsStore.remove("Kept words 1") }
        }
        screen.pdfView.addSubview(box)
        box.text = " Kept words 1 "
        XCTAssertTrue(box.becomeFirstResponder())
        XCTAssertTrue(screen.fieldDetails.showsKept)
        box.text = "Kept words 12"
        NotificationCenter.default.post(name: UITextField.textDidChangeNotification, object: box)
        XCTAssertFalse(screen.fieldDetails.showsKept)
        box.text = "Kept words 1"
        NotificationCenter.default.post(name: UITextField.textDidChangeNotification, object: box)
        XCTAssertTrue(screen.fieldDetails.showsKept)
    }

    func testAClosedScreenLooksNoMore() async throws {
        weak var gone: PDFScreen?
        try autoreleasepool {
            let screen = PDFScreen(model: try model("edit"))
            screen.loadViewIfNeeded()
            gone = screen
        }
        try await wait("Nothing holds the screen") { gone == nil }
    }

    func testASearchThatWasForgottenLeavesNothing() async throws {
        let search = SavedSearch()
        let file = try AppFolders.newWorkingFolder().appendingPathComponent("guide.pdf")
        defer { AppFolders.removeWorkingFolder(of: file) }
        try FileManager.default.copyItem(at: sampleFile("guide"), to: file)
        await search.search("garden", in: [Library.OwnFile(url: file, changedAt: Date(), size: 1)])
        XCTAssertFalse(search.found.isEmpty, "Otherwise this tests nothing")
        await search.forget()
        XCTAssertTrue(search.found.isEmpty)
        XCTAssertEqual(search.closed, 0)
        XCTAssertEqual(search.searchedFor, "")
        XCTAssertFalse(search.isRunning)
    }
}
