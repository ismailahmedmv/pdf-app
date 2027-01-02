import PDFKit
import XCTest
@testable import PDFApp

final class PDFWorkTests: XCTestCase {
    private func sample(_ name: String, password: String? = nil) throws -> PDFDocument {
        try PDFWork.open(sampleData(name), password: password)
    }

    private func sampleData(_ name: String) throws -> Data {
        let url = try XCTUnwrap(Bundle(for: Self.self).url(forResource: name, withExtension: "pdf"))
        return try Data(contentsOf: url)
    }

    /// Keeps a made file where the build can look at it with other PDF programs.
    private func keep(_ data: Data, _ name: String) {
        let folder = URL(fileURLWithPath: "/tmp/made")
        try? FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        try? data.write(to: folder.appendingPathComponent(name + ".pdf"))
    }

    private func firstLine(_ document: PDFDocument, _ page: Int) -> String {
        (document.page(at: page)?.string ?? "").components(separatedBy: .newlines).first ?? ""
    }

    private func fields(_ document: PDFDocument) -> [PDFAnnotation] {
        (0..<document.pageCount).flatMap { document.page(at: $0)!.annotations }.filter { $0.type == "Widget" }
    }

    // MARK: Pages

    func testArrangeMovesTurnsAndDeletes() throws {
        let before = try sample("guide")
        let titles = (0..<before.pageCount).map { firstLine(before, $0) }
        let data = try PDFWork.arrange([try sample("guide")], pages: [
            PageSource(file: 0, page: 4), PageSource(file: 0, page: 0, turn: 90), PageSource(file: 0, page: 2), PageSource(file: 0, page: 2),
        ])
        keep(data, "arranged")
        let after = try PDFWork.open(data)
        XCTAssertEqual(after.pageCount, 4)
        XCTAssertEqual((0..<4).map { firstLine(after, $0) }, [titles[4], titles[0], titles[2], titles[2]])
        XCTAssertEqual((0..<4).map { after.page(at: $0)!.rotation }, [0, 90, 0, 0])
    }

    func testReversingEveryPage() throws {
        let before = try sample("guide")
        let titles = (0..<before.pageCount).map { firstLine(before, $0) }
        let data = try PDFWork.arrange([try sample("guide")], pages: titles.indices.reversed().map { PageSource(file: 0, page: $0) })
        let after = try PDFWork.open(data)
        XCTAssertEqual((0..<after.pageCount).map { firstLine(after, $0) }, titles.reversed())
    }

    func testCombineKeepsEveryPageInOrder() throws {
        let first = try sample("form"), second = try sample("beta")
        let pages = (0..<first.pageCount).map { PageSource(file: 0, page: $0) } + (0..<second.pageCount).map { PageSource(file: 1, page: $0) }
        let data = try PDFWork.arrange([try sample("form"), try sample("beta")], pages: pages)
        keep(data, "combined")
        let after = try PDFWork.open(data)
        XCTAssertEqual(after.pageCount, first.pageCount + second.pageCount)
        XCTAssertEqual(firstLine(after, first.pageCount), firstLine(second, 0))
        XCTAssertEqual(fields(after).count, fields(first).count, "The form of the first file stays")
    }

    func testDeletingEveryPageIsRefused() throws {
        XCTAssertThrowsError(try PDFWork.arrange([try sample("beta")], pages: []))
    }

    func testCropKeepsOnlyTheBox() throws {
        let document = try sample("beta")
        let page = document.page(at: 0)!
        let box = page.box(showing: CGRect(x: 0.1, y: 0, width: 0.8, height: 0.5))
        let after = try PDFWork.open(PDFWork.crop(document, boxes: [0: box]))
        let media = after.page(at: 0)!.bounds(for: .mediaBox), crop = after.page(at: 0)!.bounds(for: .cropBox)
        XCTAssertEqual(crop.width, media.width * 0.8, accuracy: 1)
        XCTAssertEqual(crop.maxY, media.maxY, accuracy: 1, "The top half stays")
    }

    func testCropBoxOnTurnedPages() throws {
        for turn in [0, 90, 180, 270] {
            let page = try sample("beta").page(at: 0)!
            page.rotation = turn
            let all = page.box(showing: CGRect(x: 0, y: 0, width: 1, height: 1))
            XCTAssertEqual(all.width, page.bounds(for: .cropBox).width, accuracy: 0.1)
            // A corner as shown, moved right and down, must land where `move` says.
            let topLeft = page.box(showing: CGRect(x: 0, y: 0, width: 0.001, height: 0.001))
            let moved = page.move(CGPoint(x: topLeft.midX, y: topLeft.midY), right: page.shownSize.width / 2, up: -page.shownSize.height / 2)
            XCTAssertEqual(moved.x, all.midX, accuracy: 2, "turn \(turn)")
            XCTAssertEqual(moved.y, all.midY, accuracy: 2, "turn \(turn)")
        }
    }

    // MARK: Forms

    func testAnswersAreSavedAndCanBeChangedAgain() throws {
        let document = try sample("form")
        let text = try XCTUnwrap(fields(document).first { $0.widgetFieldType == .text })
        text.widgetStringValue = "Hello form"
        for box in fields(document) where box.widgetFieldType == .button { box.buttonWidgetState = .onState }
        let data = try PDFWork.write(document)
        keep(data, "filled")
        let after = try PDFWork.open(data)
        XCTAssertEqual(fields(after).first { $0.widgetFieldType == .text }?.widgetStringValue, "Hello form")
        XCTAssertTrue(fields(after).filter { $0.widgetFieldType == .button }.allSatisfy { $0.buttonWidgetState == .onState })
    }

    func testTickingAgainAfterSaving() throws {
        func boxes(_ document: PDFDocument) -> [PDFAnnotation] { fields(document).filter { $0.widgetFieldType == .button } }
        var document = try sample("form")
        let count = boxes(document).count
        XCTAssertGreaterThan(count, 0)
        for state in [PDFWidgetCellState.onState, .offState, .onState] {
            boxes(document).forEach { $0.buttonWidgetState = state }
            document = try PDFWork.open(PDFWork.write(document))
            XCTAssertEqual(boxes(document).count, count)
            XCTAssertTrue(boxes(document).allSatisfy { $0.buttonWidgetState == state })
        }
    }

    func testDhivehiInAForm() throws {
        let document = try sample("form")
        let text = try XCTUnwrap(fields(document).first { $0.widgetFieldType == .text })
        text.widgetStringValue = "ދިވެހި ރާއްޖެ"
        let data = try PDFWork.write(document)
        keep(data, "dhivehi-form")
        XCTAssertEqual(fields(try PDFWork.open(data)).first { $0.widgetFieldType == .text }?.widgetStringValue, "ދިވެހި ރާއްޖެ")
    }

    func testFlattenedFormHasNoFields() throws {
        let document = try sample("form")
        fields(document).first { $0.widgetFieldType == .text }?.widgetStringValue = "Fixed answer"
        let data = try PDFWork.flattened(document)
        keep(data, "flattened")
        let after = try PDFWork.open(data)
        XCTAssertEqual(fields(after).count, 0)
    }

    // MARK: Marks

    func testMarksSurviveSaving() throws {
        let document = try sample("guide")
        let page = document.page(at: 0)!
        let words = try XCTUnwrap(document.findString("garden", withOptions: .caseInsensitive).first)
        for (style, color) in [(MarkupStyle.highlight, UIColor.yellow), (.underline, .blue), (.strike, .red)] {
            for (page, mark) in Comments.markup(style, over: words, color: color) { page.addAnnotation(mark) }
        }
        page.addAnnotation(Comments.note("Look here", at: CGPoint(x: 300, y: 500), color: .yellow))
        page.addAnnotation(try XCTUnwrap(Comments.drawing([[CGPoint(x: 100, y: 100), CGPoint(x: 150, y: 160), CGPoint(x: 200, y: 100)]], color: .red, width: 3)))
        let before = page.annotations.count
        let data = try PDFWork.write(document)
        keep(data, "marked")
        let after = try PDFWork.open(data).page(at: 0)!
        XCTAssertEqual(after.annotations.filter(Comments.isComment).count, 5)
        XCTAssertGreaterThanOrEqual(before, 5)
        XCTAssertEqual(after.annotations.first { $0.type == "Text" }?.contents, "Look here")
        let ink = try XCTUnwrap(after.annotations.first { $0.type == "Ink" })
        XCTAssertTrue(Comments.drawing(ink, isNear: CGPoint(x: 126, y: 130), within: 10))
        XCTAssertFalse(Comments.drawing(ink, isNear: CGPoint(x: 150, y: 101), within: 4))
        let mark = try XCTUnwrap(after.annotations.first { $0.type == "Highlight" })
        XCTAssertEqual(Comments.markedText(mark)?.lowercased(), "garden")
    }

    func testMarkOverSeveralLinesIsOneComment() throws {
        let document = try sample("guide")
        let all = try XCTUnwrap(document.page(at: 0)?.selection(for: CGRect(x: 0, y: 300, width: 600, height: 300)))
        XCTAssertGreaterThan(all.selectionsByLine().count, 2)
        let marks = Comments.markup(.highlight, over: all, color: .yellow)
        XCTAssertEqual(marks.count, 1)
        XCTAssertEqual(marks[0].1.quadrilateralPoints?.count, all.selectionsByLine().count * 4)
    }

    // MARK: Placed items

    func testPlacedItemsAreDrawnUprightAndSaved() throws {
        for turn in [0, 90, 180, 270] {
            let document = try sample("beta")
            let page = document.page(at: 0)!
            page.rotation = turn
            let spot = page.box(showing: CGRect(x: 0.2, y: 0.55, width: 0.6, height: 0.1))
            func put(_ content: PlacedContent, down: CGFloat, _ size: CGSize) {
                let size = PlacedItem.upright(size, turn: page.rotation)
                let middle = page.move(CGPoint(x: spot.midX, y: spot.midY), right: 0, up: -down)
                page.addAnnotation(PlacedItem(content, ink: .blue, fontSize: 24, bounds: CGRect(
                    x: middle.x - size.width / 2, y: middle.y - size.height / 2, width: size.width, height: size.height)))
            }
            put(.text("Upright \(turn) ދިވެހި"), down: 0, PlacedItem.size(of: "Upright \(turn) ދިވެހި", fontSize: 24))
            put(.tick, down: 50, CGSize(width: 40, height: 40))
            put(.signature(try XCTUnwrap(SignatureMaker.typed("Aishath", ink: .black))), down: 110, CGSize(width: 160, height: 60))
            let before = PDFWork.picture(of: page, longestSide: 500)
            let data = try PDFWork.write(document)
            keep(data, "placed-\(turn)")
            let saved = try PDFWork.open(data).page(at: 0)!
            XCTAssertEqual(saved.annotations.filter { $0.type == "Stamp" }.count, 3)
            let after = PDFWork.picture(of: saved, longestSide: 500)
            XCTAssertLessThan(difference(before, after), 0.02, "The saved page looks the same, turn \(turn)")
            let empty = PDFWork.picture(of: try sample("beta").page(at: 0)!, longestSide: 500)
            if turn == 0 { XCTAssertGreaterThan(difference(empty, after), 0.003, "Something was drawn") }
        }
    }

    /// Finds where the ink is in the picture of a page, from 0 to 1 from the top left.
    private func inkPlace(_ empty: UIImage, _ full: UIImage) -> CGPoint? {
        let one = pixels(empty), two = pixels(full)
        var x = 0.0, y = 0.0, count = 0.0
        for index in one.indices where abs(Int(one[index]) - Int(two[index])) > 40 {
            x += Double(index % 200) + 0.5
            y += Double(index / 200) + 0.5
            count += 1
        }
        return count > 0 ? CGPoint(x: x / count / 200, y: y / count / 200) : nil
    }

    private let tapped = CGPoint(x: 0.7, y: 0.25)

    private func dot(on page: PDFPage) -> PlacedItem {
        let spot = page.box(showing: CGRect(x: tapped.x, y: tapped.y, width: 0.0001, height: 0.0001))
        return PlacedItem(.dot, ink: .black, bounds: CGRect(x: spot.midX - 15, y: spot.midY - 15, width: 30, height: 30))
    }

    func testItemsLandWhereThePersonTapped() throws {
        for name in ["beta", "offset"] {
            for turn in [0, 90, 180, 270] {
                let document = try sample(name), page = document.page(at: 0)!
                page.rotation = turn
                let empty = PDFWork.picture(of: page, longestSide: 600)
                let small = page.thumbnail(of: CGSize(width: 600, height: 600), for: .cropBox)
                page.addAnnotation(dot(on: page))
                let data = try PDFWork.write(document)
                keep(data, "dot-\(name)-\(turn)")
                let saved = try PDFWork.open(data).page(at: 0)!
                let permanent = try PDFWork.open(PDFWork.flattened(document)).page(at: 0)!
                for (kind, before, after) in [
                    ("picture", empty, PDFWork.picture(of: page, longestSide: 600)),
                    ("thumbnail", small, page.thumbnail(of: CGSize(width: 600, height: 600), for: .cropBox)),
                    ("saved", empty, PDFWork.picture(of: saved, longestSide: 600)),
                    ("permanent", empty, PDFWork.picture(of: permanent, longestSide: 600)),
                ] {
                    guard let found = inkPlace(before, after) else { XCTFail("Not drawn: \(name) \(turn) \(kind)"); continue }
                    XCTAssertEqual(found.x, tapped.x, accuracy: 0.02, "\(name) \(turn) \(kind)")
                    XCTAssertEqual(found.y, tapped.y, accuracy: 0.02, "\(name) \(turn) \(kind)")
                }
            }
        }
    }

    /// Where the red is, in the points of a picture of 300 by 450.
    private func redPlace(_ image: UIImage) -> CGPoint? {
        var bytes = [UInt8](repeating: 0, count: 300 * 450 * 4)
        bytes.withUnsafeMutableBytes { buffer in
            let context = CGContext(data: buffer.baseAddress, width: 300, height: 450, bitsPerComponent: 8, bytesPerRow: 1200,
                                    space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
            context.draw(image.cgImage!, in: CGRect(x: 0, y: 0, width: 300, height: 450))
        }
        var x = 0.0, y = 0.0, count = 0.0
        for index in 0..<(300 * 450) where bytes[index * 4] > 180 && bytes[index * 4 + 1] < 90 && bytes[index * 4 + 2] < 90 {
            x += Double(index % 300) + 0.5
            y += Double(index / 300) + 0.5
            count += 1
        }
        return count > 0 ? CGPoint(x: x / count, y: y / count) : nil
    }

    /// The same on the screen, where PDFKit draws in its own way.
    @MainActor func testItemsLandWhereThePersonTappedOnTheScreen() async throws {
        let window = try XCTUnwrap(UIApplication.shared.connectedScenes.compactMap { ($0 as? UIWindowScene)?.windows.first }.first)
        for name in ["beta", "offset"] {
            for turn in [0, 90, 180, 270] {
                let document = try sample(name), page = document.page(at: 0)!
                page.rotation = turn
                let view = PDFView(frame: CGRect(x: 0, y: 0, width: 300, height: 450))
                view.displayMode = .singlePage
                view.autoScales = true
                window.addSubview(view)
                defer { view.removeFromSuperview() }
                view.document = document
                let item = dot(on: page)
                item.ink = .red
                page.addAnnotation(item)
                try await Task.sleep(for: .seconds(1.5))
                let full = UIGraphicsImageRenderer(bounds: view.bounds).image { _ in view.drawHierarchy(in: view.bounds, afterScreenUpdates: true) }
                let wanted = view.convert(CGPoint(x: item.bounds.midX, y: item.bounds.midY), from: page)
                guard let found = redPlace(full) else { XCTFail("Not drawn: \(name) \(turn) screen"); continue }
                XCTAssertEqual(found.x, wanted.x, accuracy: 6, "\(name) \(turn) screen")
                XCTAssertEqual(found.y, wanted.y, accuracy: 6, "\(name) \(turn) screen")
            }
        }
    }

    func testCommentsStayInPlaceOnPagesWithMovedBoxes() throws {
        for turn in [0, 90] {
            let document = try sample("offset"), page = document.page(at: 0)!
            page.rotation = turn
            let empty = PDFWork.picture(of: page, longestSide: 600)
            let words = try XCTUnwrap(document.findString("moved", withOptions: .caseInsensitive).first)
            for (page, mark) in Comments.markup(.highlight, over: words, color: .red) { page.addAnnotation(mark) }
            let box = page.bounds(for: .cropBox)
            page.addAnnotation(try XCTUnwrap(Comments.drawing([[CGPoint(x: box.midX, y: box.midY), CGPoint(x: box.midX + 60, y: box.midY + 60)]], color: .red, width: 8)))
            let before = try XCTUnwrap(inkPlace(empty, PDFWork.picture(of: page, longestSide: 600)))
            let data = try PDFWork.write(document)
            keep(data, "comments-offset-\(turn)")
            let after = try XCTUnwrap(inkPlace(empty, PDFWork.picture(of: PDFWork.open(data).page(at: 0)!, longestSide: 600)))
            XCTAssertEqual(before.x, after.x, accuracy: 0.02, "turn \(turn)")
            XCTAssertEqual(before.y, after.y, accuracy: 0.02, "turn \(turn)")
        }
    }

    /// Files with parts that several pages share, and with old fonts. Other PDF programs have lost words when they saved these.
    func testUnusualFilesKeepTheirPagesWhenSigned() throws {
        for name in ["borrowed", "old_font"] {
            let document = try sample(name)
            let count = document.pageCount
            let before = (0..<count).map { PDFWork.picture(of: document.page(at: $0)!, longestSide: 600) }
            let words = (0..<count).map { document.page(at: $0)!.string ?? "" }
            // Small and outside what people read, so that the pictures can be compared.
            document.page(at: 0)!.addAnnotation(PlacedItem(.dot, ink: .black, bounds: CGRect(x: 4, y: 4, width: 4, height: 4)))
            let data = try PDFWork.write(document)
            keep(data, "signed-\(name)")
            let turned = try PDFWork.arrange([PDFWork.open(data)], pages: (0..<count).reversed().map { PageSource(file: 0, page: $0) })
            keep(turned, "signed-arranged-\(name)")
            let after = try PDFWork.open(data), other = try PDFWork.open(turned)
            for index in 0..<count {
                XCTAssertEqual(after.page(at: index)!.string ?? "", words[index], "\(name) \(index)")
                XCTAssertLessThan(difference(before[index], PDFWork.picture(of: after.page(at: index)!, longestSide: 600)), 0.002, "\(name) \(index)")
                XCTAssertLessThan(difference(before[index], PDFWork.picture(of: other.page(at: count - 1 - index)!, longestSide: 600)), 0.002, "\(name) \(index) arranged")
            }
        }
    }

    func testSavingAgainAndAgainChangesNothing() throws {
        for turn in [0, 90] {
            var document = try sample("beta")
            let page = document.page(at: 0)!
            page.rotation = turn
            let middle = page.bounds(for: .cropBox)
            page.addAnnotation(PlacedItem(.text("Same size"), ink: .black, fontSize: 40, bounds: CGRect(x: middle.midX - 110, y: middle.midY - 110, width: 220, height: 220)))
            page.addAnnotation(try XCTUnwrap(Comments.drawing([[CGPoint(x: 100, y: 100), CGPoint(x: 200, y: 260), CGPoint(x: 300, y: 100)]], color: .red, width: 6)))
            document = try PDFWork.open(PDFWork.write(document))
            let first = PDFWork.picture(of: document.page(at: 0)!, longestSide: 600)
            for _ in 0..<3 { document = try PDFWork.open(PDFWork.write(document)) }
            let last = PDFWork.picture(of: document.page(at: 0)!, longestSide: 600)
            print("SIZES again \(turn) \(difference(first, last))")
            XCTAssertLessThan(difference(first, last), 0.002)
        }
    }

    func testDarkPagesAreForTheScreenOnly() throws {
        let document = try sample("beta")
        let helper = DocumentHelper()
        document.delegate = helper
        let page = document.page(at: 0)!
        XCTAssertTrue(page is DarkPage)
        DarkPage.isOn = true
        defer { DarkPage.isOn = false }
        XCTAssertLessThan(brightness(PDFWork.picture(of: page, longestSide: 300)), 0.3)
        page.addAnnotation(PlacedItem(.tick, ink: .black, bounds: CGRect(x: 100, y: 100, width: 30, height: 30)))
        let data = try DarkPage.withoutDark { try PDFWork.write(document) }
        let after = try PDFWork.open(data)
        XCTAssertGreaterThan(brightness(PDFWork.picture(of: after.page(at: 0)!, longestSide: 300)), 0.8)
        XCTAssertEqual(firstLine(after, 0), firstLine(try sample("beta"), 0), "Words stay words")
    }

    // MARK: Size and passwords

    func testPicturesGetSmaller() throws {
        let format = UIGraphicsImageRendererFormat()
        format.scale = 1
        let photo = UIGraphicsImageRenderer(size: CGSize(width: 2400, height: 3200), format: format).image { context in
            for x in stride(from: 0, to: 2400, by: 20) {
                for y in stride(from: 0, to: 3200, by: 20) {
                    UIColor(hue: CGFloat((x * 7 + y * 3) % 256) / 256, saturation: 0.6, brightness: CGFloat((x + y * 5) % 200) / 250 + 0.2, alpha: 1).setFill()
                    context.fill(CGRect(x: x, y: y, width: 20, height: 20))
                }
            }
        }
        let data = try PDFWork.fromPictures([photo, photo])
        keep(data, "pictures")
        XCTAssertEqual(try PDFWork.open(data).pageCount, 2)
        let light = try PDFWork.smaller(PDFWork.open(data), level: .light), strong = try PDFWork.smaller(PDFWork.open(data), level: .strong)
        keep(strong, "smaller")
        print("SIZES pictures \(data.count) light \(light.count) strong \(strong.count)")
        XCTAssertLessThan(strong.count, data.count)
        let words = try sampleData("guide")
        print("SIZES words \(words.count) light \(try PDFWork.smaller(PDFWork.open(words), level: .light).count) strong \(try PDFWork.smaller(PDFWork.open(words), level: .strong).count)")
    }

    func testPasswordCanBeAddedAndRemoved() throws {
        let locked = try PDFWork.locked(try sample("beta"), password: "sun&sea")
        keep(locked, "locked")
        XCTAssertTrue(try XCTUnwrap(PDFDocument(data: locked)).isLocked)
        XCTAssertThrowsError(try PDFWork.open(locked, password: "wrong"))
        let opened = try PDFWork.open(locked, password: "sun&sea")
        let free = try PDFWork.unlocked(opened)
        keep(free, "unlocked")
        let after = try PDFWork.open(free)
        XCTAssertFalse(after.isEncrypted)
        XCTAssertEqual(after.pageCount, opened.pageCount)
        XCTAssertEqual(after.outlineRoot?.numberOfChildren, opened.outlineRoot?.numberOfChildren)
    }

    /// A new file made from the pages has no form and no attached files, so nobody loses those without a yes.
    func testAFormIsNotLostWithThePassword() throws {
        let locked = try PDFWork.locked(try sample("form"), password: "sun&sea")
        let opened = try PDFWork.open(locked, password: "sun&sea")
        XCTAssertTrue(PDFWork.hasMoreThanPages(opened), "Otherwise this tests nothing")
        XCTAssertThrowsError(try PDFWork.unlocked(opened)) { XCTAssertEqual($0 as? PDFProblem, .losesParts) }
        let free = try PDFWork.open(PDFWork.unlocked(PDFWork.open(locked, password: "sun&sea"), mayLoseParts: true))
        XCTAssertFalse(free.isEncrypted)
        XCTAssertEqual(free.pageCount, opened.pageCount)
        XCTAssertNoThrow(try PDFWork.unlockedForPrinting(opened), "Printing keeps no file, so it goes on")
        XCTAssertThrowsError(try PDFWork.unlocked(try sample("restricted"), mayLoseParts: true), "A yes does not lift limits")
    }

    /// A file can be attached to the whole PDF in two ways, or to a page as a paperclip.
    func testAttachedFilesAreNotLostWithThePassword() throws {
        func made(catalog: String = "", page: String = "") -> Data {
            let parts = ["<< /Type /Catalog /Pages 2 0 R \(catalog) >>", "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
                         "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 200 200] \(page) >>",
                         "<< /Type /Annot /Subtype /FileAttachment /Rect [20 20 40 40] /Contents (notes) /FS 5 0 R >>",
                         "<< /Type /Filespec /F (notes.txt) /UF (notes.txt) /EF << /F 6 0 R >> >>",
                         "<< /Type /EmbeddedFile /Length 5 >>\nstream\nhello\nendstream"]
            var text = "%PDF-1.7\n", places: [Int] = []
            for (number, part) in parts.enumerated() {
                places.append(text.utf8.count)
                text += "\(number + 1) 0 obj\n\(part)\nendobj\n"
            }
            let list = text.utf8.count
            text += "xref\n0 7\n0000000000 65535 f \n" + places.map { String(format: "%010d 00000 n \n", $0) }.joined()
            return Data((text + "trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n\(list)\n%%EOF\n").utf8)
        }
        XCTAssertFalse(PDFWork.hasMoreThanPages(try PDFWork.open(made())), "Otherwise this tests nothing")
        for file in [made(catalog: "/AF [5 0 R]"), made(catalog: "/Names << /EmbeddedFiles << /Names [(notes.txt) 5 0 R] >> >>"), made(page: "/Annots [4 0 R]")] {
            XCTAssertThrowsError(try PDFWork.unlocked(PDFWork.open(file))) { XCTAssertEqual($0 as? PDFProblem, .losesParts) }
        }
        // The same with a password, as in the app.
        let locked = try PDFWork.locked(PDFWork.open(made(page: "/Annots [4 0 R]")), password: "sun&sea")
        XCTAssertThrowsError(try PDFWork.unlocked(PDFWork.open(locked, password: "sun&sea"))) { XCTAssertEqual($0 as? PDFProblem, .losesParts) }
    }

    func testChangingALockedFileKeepsItsPassword() throws {
        let locked = try PDFWork.locked(try sample("beta"), password: "sun&sea")
        let opened = try PDFWork.open(locked, password: "sun&sea")
        opened.page(at: 0)!.addAnnotation(Comments.note("Hi", at: CGPoint(x: 100, y: 100), color: .yellow))
        let changed = try PDFWork.write(opened)
        let again = try XCTUnwrap(PDFDocument(data: changed))
        XCTAssertTrue(again.isLocked, "The copy still needs the password")
        XCTAssertTrue(again.unlock(withPassword: "sun&sea"))
    }

    func testPermanentAndSmallerCopiesKeepThePassword() throws {
        let locked = try PDFWork.locked(try sample("beta"), password: "sun&sea")
        let permanent = try PDFWork.flattened(PDFWork.open(locked, password: "sun&sea"), password: "sun&sea")
        XCTAssertTrue(try XCTUnwrap(PDFDocument(data: permanent)).isLocked)
        let smaller = try PDFWork.smaller(PDFWork.open(locked, password: "sun&sea"), level: .strong, password: "sun&sea")
        XCTAssertTrue(try XCTUnwrap(PDFDocument(data: smaller)).isLocked)
    }

    /// This file has an owner's password, but no limits and no password to open it.
    func testAFileWithoutLimitsCanGetAPassword() throws {
        let document = try sample("owned")
        XCTAssertTrue(document.isEncrypted)
        let locked = try PDFWork.locked(document, password: "new")
        XCTAssertTrue(try XCTUnwrap(PDFDocument(data: locked)).isLocked)
        let free = try PDFWork.open(PDFWork.unlocked(try sample("owned")))
        XCTAssertFalse(free.isEncrypted)
        XCTAssertEqual(free.outlineRoot?.numberOfChildren, try sample("owned").outlineRoot?.numberOfChildren)
    }

    func testAFileWithLimitsCantBeUnlocked() throws {
        let limited = try sample("restricted")
        print("LIMITS encrypted \(limited.isEncrypted) status \(limited.permissionsStatus.rawValue) change \(limited.allowsDocumentChanges) copy \(limited.allowsCopying) assemble \(limited.allowsDocumentAssembly) comment \(limited.allowsCommenting) fill \(limited.allowsFormFieldEntry)")
        XCTAssertThrowsError(try PDFWork.unlocked(limited))
        XCTAssertThrowsError(try PDFWork.flattened(limited))
        XCTAssertThrowsError(try PDFWork.smaller(limited, level: .strong))
    }

    /// "limited" forbids copying and printing. "no_comments" forbids only comments and answers, and allows the rest.
    func testLimitsOfAddedFilesAreNotLost() throws {
        for name in ["limited", "no_comments"] {
            let file = try sample(name)
            XCTAssertTrue(file.allowsDocumentAssembly, "Otherwise this tests nothing: \(name)")
            XCTAssertFalse(PDFWork.mayChangeProtection(file), name)
            XCTAssertThrowsError(try PDFWork.locked(try sample(name), password: "new"), name)
            XCTAssertThrowsError(try PDFWork.unlocked(try sample(name)), name)
            for pages in [[PageSource(file: 0, page: 0), PageSource(file: 1, page: 0)], [PageSource(file: 1, page: 0)]] {
                XCTAssertThrowsError(try PDFWork.arrange([try sample("beta"), try sample(name)], pages: pages), name) {
                    XCTAssertEqual($0 as? PDFProblem, .restricted)
                }
            }
        }
        XCTAssertNoThrow(try PDFWork.arrange([try sample("beta"), try sample("owned")], pages: [PageSource(file: 1, page: 0)]))
    }

    private func checkLimits(_ data: Data, _ step: String) throws {
        let after = try XCTUnwrap(PDFDocument(data: data), step)
        print("LIMITS \(step) encrypted \(after.isEncrypted) status \(after.permissionsStatus.rawValue) copy \(after.allowsCopying) print \(after.allowsPrinting)")
        XCTAssertTrue(after.isEncrypted, step)
        XCTAssertFalse(after.allowsCopying, step)
        XCTAssertFalse(after.allowsPrinting, step)
    }

    func testLimitsStayInAChangedFile() throws {
        let noted = try sample("limited")
        noted.page(at: 0)!.addAnnotation(Comments.note("Hi", at: CGPoint(x: 100, y: 100), color: .yellow))
        let saved = try PDFWork.write(noted)
        keep(saved, "limited-noted")
        try checkLimits(saved, "saved")
        try checkLimits(try PDFWork.write(PDFWork.open(saved)), "saved again")
        let arranged = try PDFWork.arrange([try sample("limited")], pages: [PageSource(file: 0, page: 0, turn: 90), PageSource(file: 0, page: 0)])
        keep(arranged, "limited-arranged")
        try checkLimits(arranged, "arranged")
        try checkLimits(try PDFWork.arrange([try sample("limited"), try sample("beta")], pages: [PageSource(file: 1, page: 0)]), "only pages of another file")
        let cropped = try sample("limited"), box = cropped.page(at: 0)!.box(showing: CGRect(x: 0.1, y: 0.1, width: 0.8, height: 0.8))
        try checkLimits(try PDFWork.crop(cropped, boxes: [0: box]), "cropped")
        for name in ["limited", "no_comments", "restricted"] {
            let before = try sample(name), after = try PDFWork.open(PDFWork.write(try sample(name)))
            print("LIMITS \(name) \(before.accessPermissions.rawValue) then \(after.accessPermissions.rawValue)")
            // PDFKit counts reading aloud as allowed wherever copying is.
            let added = after.accessPermissions.rawValue & ~before.accessPermissions.rawValue & ~(1 << 5)
            XCTAssertEqual(added, 0, "Nothing becomes allowed: \(name)")
            XCTAssertEqual(after.allowsCommenting, before.allowsCommenting, name)
            XCTAssertEqual(after.allowsDocumentAssembly, before.allowsDocumentAssembly, name)
            XCTAssertEqual(after.allowsCopying, before.allowsCopying, name)
            XCTAssertEqual(after.allowsPrinting, before.allowsPrinting, name)
            // The empty password opens these files, but only with the limits.
            _ = after.unlock(withPassword: "")
            XCTAssertNotEqual(after.permissionsStatus, .owner, "Nobody gets the owner's rights: \(name)")
            XCTAssertFalse(PDFWork.mayChangeProtection(after), name)
        }
        XCTAssertFalse(try PDFWork.open(PDFWork.unlocked(try sample("owned"))).isEncrypted, "A file without limits stays free")
    }

    /// These open with "open", and their owner's password is "boss". The first one forbids copying and printing.
    func testAnOpeningPasswordAndLimitsStayTogether() throws {
        for name in ["two_passwords_limited", "two_passwords"] {
            let data = try PDFWork.write(try sample(name, password: "open"))
            keep(data, name)
            let after = try XCTUnwrap(PDFDocument(data: data))
            XCTAssertTrue(after.isLocked, name)
            XCTAssertTrue(after.unlock(withPassword: "open"), name)
            XCTAssertEqual(after.allowsCopying, name == "two_passwords", name)
            let owner = try XCTUnwrap(PDFDocument(data: PDFWork.write(try sample(name, password: "boss"))))
            XCTAssertTrue(owner.isLocked, name)
            XCTAssertTrue(owner.unlock(withPassword: "boss"), "Whoever saved it can open it again: \(name)")
            XCTAssertTrue(PDFWork.mayChangeProtection(owner), name)
        }
    }

    /// The memory that iOS counts for the app.
    private func memoryInUse() -> Int {
        var info = task_vm_info_data_t()
        var count = mach_msg_type_number_t(MemoryLayout<task_vm_info_data_t>.size / MemoryLayout<natural_t>.size)
        let result = withUnsafeMutablePointer(to: &info) { place in
            place.withMemoryRebound(to: integer_t.self, capacity: Int(count)) { task_info(mach_task_self_, task_flavor_t(TASK_VM_INFO), $0, &count) }
        }
        return result == KERN_SUCCESS ? Int(info.phys_footprint) : 0
    }

    func testCopiesOfALongFileDoNotFillTheMemory() throws {
        let side = 2400
        let pictures: [UIImage] = try (0..<6).map { _ in
            // Noise can't be packed, so the file gets large.
            var maker = SystemRandomNumberGenerator()
            let bytes = (0..<(side * side / 2)).map { _ in maker.next() as UInt64 }.withUnsafeBufferPointer { Data(buffer: $0) }
            let picture = try XCTUnwrap(CGImage(width: side, height: side, bitsPerComponent: 8, bitsPerPixel: 32, bytesPerRow: side * 4, space: CGColorSpaceCreateDeviceRGB(),
                                                bitmapInfo: CGBitmapInfo(rawValue: CGImageAlphaInfo.noneSkipLast.rawValue), provider: XCTUnwrap(CGDataProvider(data: bytes as CFData)),
                                                decode: nil, shouldInterpolate: false, intent: .defaultIntent))
            return try XCTUnwrap(UIImage(data: XCTUnwrap(UIImage(cgImage: picture).jpegData(compressionQuality: 1))))
        }
        var data = try PDFWork.fromPictures(pictures, packed: true)
        XCTAssertGreaterThan(data.count, 20_000_000)
        let before = memoryInUse()
        XCTAssertGreaterThan(before, 0, "The memory can be measured")
        var copies: [PDFDocument] = []
        for turn in 1...4 {
            data = try autoreleasepool { try PDFWork.arrange([PDFWork.open(data)], pages: (0..<6).map { PageSource(file: 0, page: $0, turn: turn == 1 ? 90 : 0) }) }
            copies.append(try PDFWork.open(data))
        }
        let used = memoryInUse() - before
        print("SIZES file \(data.count) memory for four copies \(used)")
        XCTAssertEqual(copies.map(\.pageCount), [6, 6, 6, 6])
        XCTAssertEqual(copies[0].page(at: 5)?.rotation, 90)
        XCTAssertLessThan(used, data.count * 2, "Four copies in memory would take four times the size")
    }

    func testOnlyOrdinaryLinksOpen() throws {
        for link in ["https://example.com", "HTTP://example.com", "mailto:someone@example.com"] { XCTAssertTrue(PDFScreen.mayOpen(try XCTUnwrap(URL(string: link))), link) }
        for link in ["tel:123", "file:///etc/hosts", "shortcuts://run", "javascript:alert(1)", "example"] { XCTAssertFalse(PDFScreen.mayOpen(try XCTUnwrap(URL(string: link))), link) }
    }

    func testBrokenFilesAreRefused() {
        XCTAssertThrowsError(try PDFWork.open(Data("not a pdf".utf8))) { XCTAssertEqual($0 as? PDFProblem, .unreadable) }
    }

    func testText() throws {
        XCTAssertTrue(try PDFWork.text(of: sample("guide")).contains("garden"))
    }

    // MARK: Signatures

    func testWordsAreFoundInAScan() throws {
        let size = CGSize(width: 1240, height: 1754)
        let format = UIGraphicsImageRendererFormat()
        format.scale = 1
        let scan = UIGraphicsImageRenderer(size: size, format: format).image { context in
            UIColor.white.setFill()
            context.fill(CGRect(origin: .zero, size: size))
            for (row, words) in ["Harbour notice", "The ferry leaves at seven", "Bring your ticket"].enumerated() {
                (words as NSString).draw(at: CGPoint(x: 120, y: 200 + row * 160), withAttributes: [.font: UIFont.systemFont(ofSize: 64)])
            }
        }
        let document = try PDFWork.open(PDFWork.fromPictures([scan], packed: true))
        XCTAssertEqual(PDFWork.pagesWithoutWords(document), 1)
        let data = try XCTUnwrap(PDFWork.recognised(document), "No words were found")
        keep(data, "recognised")
        let after = try PDFWork.open(data)
        XCTAssertEqual(PDFWork.pagesWithoutWords(after), 0)
        XCTAssertEqual(after.findString("ferry", withOptions: .caseInsensitive).count, 1, after.page(at: 0)?.string ?? "")
        let before = PDFWork.picture(of: document.page(at: 0)!, longestSide: 600), now = PDFWork.picture(of: after.page(at: 0)!, longestSide: 600)
        XCTAssertLessThan(difference(before, now), 0.02, "The page looks the same")
    }

    func testWordsInPagesThatHaveThemStayAsTheyAre() throws {
        XCTAssertNil(try PDFWork.recognised(sample("beta")), "Words must not be added twice")
    }

    func testDhivehiHasEveryText() throws {
        let app = Bundle.main
        let dhivehi = try XCTUnwrap(app.path(forResource: "dv", ofType: "lproj").flatMap(Bundle.init(path:)))
        for text in ["Home", "Save a copy", "Page %lld of %lld", "Recognise words"] {
            XCTAssertNotEqual(dhivehi.localizedString(forKey: text, value: "missing", table: nil), "missing", text)
        }
    }

    // MARK: Sharp signatures

    /// The signature as version 0.1.0 made it: a picture with a fixed number of dots.
    private func dots(_ name: String) -> UIImage {
        let text = NSAttributedString(string: name, attributes: [.font: Fonts.signature(64), .foregroundColor: UIColor.black]), size = text.size()
        let format = UIGraphicsImageRendererFormat()
        format.scale = 3
        format.opaque = false
        return UIGraphicsImageRenderer(size: CGSize(width: ceil(size.width) + 32, height: ceil(size.height) + 16), format: format).image { _ in text.draw(at: CGPoint(x: 16, y: 8)) }
    }

    /// How much of the ink is neither black nor white. Sharp edges have hardly any.
    private func blur(_ bytes: [UInt8]) -> Double {
        let dark = bytes.filter { $0 < 30 }.count
        return dark == 0 ? .infinity : Double(bytes.filter { (30...225).contains($0) }.count) / Double(dark)
    }

    private func gray(_ width: Int, _ height: Int, _ draw: (CGContext) -> Void) -> [UInt8] {
        var bytes = [UInt8](repeating: 255, count: width * height)
        bytes.withUnsafeMutableBytes { buffer in
            let context = CGContext(data: buffer.baseAddress, width: width, height: height, bitsPerComponent: 8, bytesPerRow: width,
                                    space: CGColorSpaceCreateDeviceGray(), bitmapInfo: CGImageAlphaInfo.none.rawValue)!
            context.translateBy(x: 0, y: CGFloat(height))
            context.scaleBy(x: 1, y: -1)
            draw(context)
        }
        return bytes
    }

    private func painted(_ signature: Signature, width: Int) -> [UInt8] {
        let height = Int(CGFloat(width) * signature.size.height / signature.size.width)
        return gray(width, height) { PlacedItem.paint(.signature(signature), ink: .black, fontSize: 14, size: CGSize(width: width, height: height), in: $0) }
    }

    private let strokes = [[CGPoint(x: 20, y: 90), CGPoint(x: 60, y: 20), CGPoint(x: 90, y: 100), CGPoint(x: 140, y: 40), CGPoint(x: 200, y: 90)], [CGPoint(x: 150, y: 15)]]

    func testTypedAndDrawnSignaturesAreSharpInEverySize() throws {
        let typed = try XCTUnwrap(SignatureMaker.typed("Aishath", ink: .black)), drawn = try XCTUnwrap(SignatureMaker.drawn(strokes, ink: .black))
        for (name, signature) in [("typed", typed), ("drawn", drawn), ("dhivehi", try XCTUnwrap(SignatureMaker.typed("އައިޝަތު", ink: .black)))] {
            guard case .ink(let ink) = signature else { XCTFail("\(name) is made of dots"); continue }
            XCTAssertTrue(CGRect(origin: .zero, size: ink.size).contains(ink.path.boundingBoxOfPath), "\(name) is cut off")
            XCTAssertLessThan(blur(painted(signature, width: 3000)), 0.08, name)
        }
        XCTAssertGreaterThan(blur(painted(.picture(dots("Aishath")), width: 3000)), blur(painted(typed, width: 3000)) * 2, "Or this test sees nothing")
        // The same name in the same place as before.
        XCTAssertEqual(typed.size.width / typed.size.height, dots("Aishath").size.width / dots("Aishath").size.height, accuracy: 0.3)
        XCTAssertEqual(ink(painted(typed, width: 600)), ink(painted(.picture(dots("Aishath")), width: 600)), accuracy: 0.03)
        XCTAssertNil(SignatureMaker.typed("  ", ink: .black))
        XCTAssertNil(SignatureMaker.drawn([[CGPoint(x: 1, y: 1)]], ink: .black))
        if case .ink? = SignatureMaker.typed("Aishath 😀", ink: .black) { XCTFail("A small picture has no shape and would be lost") }
    }

    func testAVeryLongNameDoesNotFillTheMemory() throws {
        guard case .picture(let usual)? = SignatureMaker.typed("Aishath 😀", ink: .black) else { return XCTFail("No picture") }
        XCTAssertEqual(usual.scale, 6)
        guard case .picture(let long)? = SignatureMaker.typed(String(repeating: "😀", count: 20_000), ink: .black) else { return XCTFail("No picture") }
        let dots = try XCTUnwrap(long.cgImage)
        XCTAssertLessThanOrEqual(dots.width, Int(SignatureMaker.widest) + 1)
        XCTAssertLessThan(dots.height, 700)
        XCTAssertGreaterThan(dots.height, 10, "It can still be seen")
        let letters = String(repeating: "a", count: SignatureMaker.longest)
        XCTAssertEqual(SignatureMaker.typed(letters + "bcd", ink: .black), SignatureMaker.typed(letters, ink: .black))
        XCTAssertNil(SignatureMaker.typed("e" + String(repeating: "\u{301}", count: 10_000), ink: .black), "One letter with endless accents")
    }

    private func ink(_ bytes: [UInt8]) -> Double { bytes.reduce(0) { $0 + 1 - Double($1) / 255 } / Double(bytes.count) }

    /// Whatever quality it is asked for.
    func testAPhotoOfASignatureUsesAllItsDots() {
        let picture = dots("Aishath"), width = 150, height = Int(150 * picture.size.height / picture.size.width), room = CGRect(x: 0, y: 0, width: width, height: height)
        func drawn(_ quality: CGInterpolationQuality, _ draw: @escaping (CGContext) -> Void) -> [UInt8] {
            gray(width, height) { context in
                context.interpolationQuality = quality
                UIGraphicsPushContext(context)
                draw(context)
                UIGraphicsPopContext()
            }
        }
        let best = drawn(.high) { _ in picture.draw(in: room) }, quick = drawn(.none) { _ in picture.draw(in: room) }
        XCTAssertNotEqual(best, quick, "Or this test sees nothing")
        XCTAssertEqual(drawn(.none) { Signature.picture(picture).draw(in: room, of: $0) }, best)
    }

    func testASavedSignatureIsSharpToo() throws {
        for signature in [try XCTUnwrap(SignatureMaker.typed("Aishath", ink: .black)), try XCTUnwrap(SignatureMaker.drawn(strokes, ink: .black))] {
            let document = try sample("beta"), page = document.page(at: 0)!, place = CGRect(x: 100, y: 100, width: 160, height: 160 * signature.size.height / signature.size.width)
            page.addAnnotation(PlacedItem(.signature(signature), ink: .black, bounds: place))
            for data in [try PDFWork.write(document), try PDFWork.flattened(document)] {
                XCTAssertNil(data.range(of: Data("/Image".utf8)), "It is a shape in the file")
                let saved = try PDFWork.open(data).page(at: 0)!, scale: CGFloat = 12
                let bytes = gray(Int(place.width * scale), Int(place.height * scale)) { context in
                    context.translateBy(x: 0, y: place.height * scale)
                    context.scaleBy(x: scale, y: -scale)
                    context.translateBy(x: -place.minX, y: -place.minY)
                    context.setFillColor(gray: 1, alpha: 1)
                    context.fill(place)
                    saved.draw(with: .mediaBox, to: context)
                }
                XCTAssertLessThan(blur(bytes), 0.1)
            }
        }
    }

    func testTheSignatureIsKeptAsItWasMade() throws {
        let before = SignatureStore.load()
        defer {
            SignatureStore.remove()
            if let before { try? SignatureStore.save(before) }
        }
        SignatureStore.remove()
        XCTAssertNil(SignatureStore.load())
        // As version 0.1.0 left it.
        try XCTUnwrap(dots("Old").pngData()).write(to: AppFolders.support.appendingPathComponent("signature.png"))
        guard case .picture? = SignatureStore.load() else { return XCTFail("The signature from before an update is lost") }
        for signature in [try XCTUnwrap(SignatureMaker.typed("Aishath", ink: .blue)), try XCTUnwrap(SignatureMaker.drawn(strokes, ink: .black))] {
            try SignatureStore.save(signature)
            let kept = try XCTUnwrap(SignatureStore.load())
            guard case .ink(let one) = signature, case .ink(let other) = kept else { return XCTFail("It was made of dots") }
            XCTAssertEqual(one.size.width, other.size.width, accuracy: 0.001)
            XCTAssertEqual(painted(signature, width: 300), painted(kept, width: 300))
        }
        XCTAssertFalse(FileManager.default.fileExists(atPath: AppFolders.support.appendingPathComponent("signature.png").path), "The older one is gone")
        try SignatureStore.save(.picture(dots("Photo")))
        guard case .picture? = SignatureStore.load() else { return XCTFail("The older one came back") }
        SignatureStore.remove()
        XCTAssertNil(SignatureStore.load())
        try Data(#"{"steps":"ML","numbers":[1,2],"color":[0,0,0,1],"size":[1,1]}"#.utf8).write(to: AppFolders.support.appendingPathComponent("signature.json"))
        XCTAssertNil(SignatureStore.load(), "A damaged file does no harm")
    }

    /// Notes how PDFKit draws what is on a page.
    private final class Witness: PDFAnnotation {
        private static let lock = NSLock()
        private static var seen: [(scale: CGFloat, quality: CGInterpolationQuality)] = []
        static var all: [(scale: CGFloat, quality: CGInterpolationQuality)] { lock.withLock { seen } }
        static func forget() { lock.withLock { seen = [] } }
        override func draw(with box: PDFDisplayBox, in context: CGContext) {
            let all = context.userSpaceToDeviceSpaceTransform
            Witness.lock.withLock { Witness.seen.append((hypot(all.a, all.b), context.interpolationQuality)) }
        }
    }

    /// On the screen of the device, as wide as the app places it, and close up. The pictures are kept with the files, old and new.
    @MainActor func testASignatureIsSharpOnTheScreen() async throws {
        let window = try XCTUnwrap(UIApplication.shared.connectedScenes.compactMap { ($0 as? UIWindowScene)?.windows.first }.first)
        let typed = try XCTUnwrap(SignatureMaker.typed("Aishath", ink: .black))
        for zoom in [CGFloat(0.7), 4] {
            var found: [String: Double] = [:]
            for (name, signature) in [("dots", Signature.picture(dots("Aishath"))), ("shape", typed)] {
                let document = try sample("beta"), page = document.page(at: 0)!
                let view = PDFView(frame: CGRect(x: 0, y: 0, width: 300, height: 450))
                view.displayMode = .singlePage
                window.addSubview(view)
                defer { view.removeFromSuperview() }
                view.document = document
                view.minScaleFactor = 0.1
                view.maxScaleFactor = 10
                view.scaleFactor = zoom
                let place = CGRect(x: 100, y: 100, width: 160, height: 160 * signature.size.height / signature.size.width)
                // Close up, only this much of it fits.
                let part = place.insetBy(dx: 50, dy: 0)
                page.addAnnotation(PlacedItem(.signature(signature), ink: .black, bounds: place))
                Witness.forget()
                page.addAnnotation(Witness(bounds: place, forType: .stamp, withProperties: nil))
                view.go(to: part, on: page)
                try await Task.sleep(for: .seconds(2))
                let shown = view.convert(part, from: page), format = UIGraphicsImageRendererFormat()
                format.scale = window.screen.scale
                let picture = UIGraphicsImageRenderer(size: shown.size, format: format).image { _ in
                    view.drawHierarchy(in: view.bounds.offsetBy(dx: -shown.minX, dy: -shown.minY), afterScreenUpdates: true)
                }
                let folder = URL(fileURLWithPath: "/tmp/made")
                try? FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
                try? picture.pngData()?.write(to: folder.appendingPathComponent("signature-\(UIDevice.current.userInterfaceIdiom == .pad ? "ipad" : "iphone")-\(name)-\(zoom).png"))
                let drawn = Witness.all, wanted = zoom * window.screen.scale
                let image = try XCTUnwrap(picture.cgImage)
                let bytes = gray(image.width, image.height) { $0.draw(image, in: CGRect(x: 0, y: 0, width: image.width, height: image.height)) }
                found[name] = blur(bytes)
                print("EDIT signature", name, zoom, "wanted", wanted, "drawn", Set(drawn.map { "\($0.scale) \($0.quality.rawValue)" }).sorted(), "blur", found[name] ?? 0)
                XCTAssertGreaterThan(drawn.map(\.scale).max() ?? 0, wanted * 0.95, "PDFKit draws with all dots of the screen")
            }
            if zoom > 1 { XCTAssertLessThan(try XCTUnwrap(found["shape"]), try XCTUnwrap(found["dots"]) * 0.75) }
        }
    }

    func testSignatureFromAPhoto() throws {
        let photo = UIGraphicsImageRenderer(size: CGSize(width: 600, height: 400)).image { context in
            UIColor(white: 0.85, alpha: 1).setFill()
            context.fill(CGRect(x: 0, y: 0, width: 600, height: 400))
            UIColor(white: 0.1, alpha: 1).setFill()
            context.fill(CGRect(x: 200, y: 180, width: 200, height: 12))
        }
        let made = try XCTUnwrap(SignatureMaker.photographed(photo, ink: .blue))
        XCTAssertGreaterThan(made.size.width / made.size.height, 4, "Only the stroke is left")
        let blank = UIGraphicsImageRenderer(size: CGSize(width: 300, height: 200)).image { context in
            UIColor(white: 0.9, alpha: 1).setFill()
            context.fill(CGRect(x: 0, y: 0, width: 300, height: 200))
        }
        XCTAssertNil(SignatureMaker.photographed(blank, ink: .blue))
    }

    func testBundledFontsAreThere() {
        XCTAssertNotNil(UIFont(name: "DancingScript", size: 10))
        XCTAssertNotNil(UIFont(name: "NotoSansThaana-Regular", size: 10))
    }

    // MARK: Looking at pictures

    private func pixels(_ image: UIImage) -> [UInt8] {
        let side = 200
        var bytes = [UInt8](repeating: 0, count: side * side)
        bytes.withUnsafeMutableBytes { buffer in
            let context = CGContext(data: buffer.baseAddress, width: side, height: side, bitsPerComponent: 8, bytesPerRow: side,
                                    space: CGColorSpaceCreateDeviceGray(), bitmapInfo: CGImageAlphaInfo.none.rawValue)!
            context.draw(image.cgImage!, in: CGRect(x: 0, y: 0, width: side, height: side))
        }
        return bytes
    }

    private func brightness(_ image: UIImage) -> Double { pixels(image).reduce(0) { $0 + Double($1) } / 255 / 40000 }

    private func difference(_ one: UIImage, _ two: UIImage) -> Double {
        zip(pixels(one), pixels(two)).reduce(0) { $0 + abs(Double($1.0) - Double($1.1)) } / 255 / 40000
    }
}
