import XCTest

/// Uses the app as a person would, and keeps a picture of every screen in /tmp/shots.
final class TryOutTests: XCTestCase {
    private var app: XCUIApplication!

    private var samples: String {
        let folder = URL(fileURLWithPath: #filePath).deletingLastPathComponent().deletingLastPathComponent().appendingPathComponent("PDFAppTests")
        return ["guide", "form", "beta", "locked", "turned", "edit"].map { folder.appendingPathComponent("\($0).pdf").path }.joined(separator: "|")
    }

    override func setUp() {
        continueAfterFailure = false
        XCUIDevice.shared.orientation = UIDevice.current.userInterfaceIdiom == .pad ? .landscapeLeft : .portrait
    }

    private func start(open file: String? = nil, files: Bool = true, extra: [String] = []) {
        app = XCUIApplication()
        app.launchArguments = ["-clean"] + (files ? ["-files", samples] : []) + (file.map { ["-open", $0] } ?? []) + extra
        app.launch()
    }

    private var isPad: Bool { UIDevice.current.userInterfaceIdiom == .pad }

    /// The colour of the highest match on the screen: orange for the chosen one, yellow for the others.
    private func firstMark() -> String? {
        let screen = XCUIScreen.main.screenshot().image
        let width = Int(screen.size.width), height = Int(screen.size.height)
        let format = UIGraphicsImageRendererFormat()
        format.scale = 1
        // An iPad on its side gives a picture that is turned, and only drawing it puts it upright.
        let upright = UIGraphicsImageRenderer(size: screen.size, format: format).image { context in
            context.cgContext.interpolationQuality = .none
            screen.draw(in: CGRect(origin: .zero, size: screen.size))
        }
        guard let image = upright.cgImage else { return nil }
        var pixels = [UInt8](repeating: 0, count: width * height * 4)
        pixels.withUnsafeMutableBytes { bytes in
            let context = CGContext(data: bytes.baseAddress, width: width, height: height, bitsPerComponent: 8, bytesPerRow: width * 4,
                                    space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)
            context?.draw(image, in: CGRect(x: 0, y: 0, width: width, height: height))
        }
        // Below the bar with the words. The edge of a mark is mixed with what is beside it, so a few rows count.
        var orange = 0, yellow = 0, rows = 0
        for row in 100..<height {
            for column in 0..<width {
                let at = (row * width + column) * 4
                guard pixels[at] > 225, pixels[at + 2] < 175 else { continue }
                if (130..<195).contains(pixels[at + 1]) { orange += 1 } else if pixels[at + 1] > 205 { yellow += 1 }
            }
            if max(orange, yellow) >= 6 { rows += 1 }
            if rows == 4 { return orange > yellow ? "orange" : "yellow" }
        }
        return nil
    }

    private func shot(_ name: String) {
        // Let movement end first.
        Thread.sleep(forTimeInterval: 0.9)
        let image = XCUIScreen.main.screenshot().image
        let side: CGFloat = isPad ? 1000 : 760
        let scale = side / max(image.size.width, image.size.height)
        let size = CGSize(width: image.size.width * scale, height: image.size.height * scale)
        let format = UIGraphicsImageRendererFormat()
        format.scale = 1
        let data = UIGraphicsImageRenderer(size: size, format: format).jpegData(withCompressionQuality: 0.6) { _ in image.draw(in: CGRect(origin: .zero, size: size)) }
        let folder = URL(fileURLWithPath: "/tmp/shots/\(isPad ? "ipad" : "iphone")")
        try? FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        try? data.write(to: folder.appendingPathComponent("\(name).jpg"))
    }

    private func tap(_ name: String, file: StaticString = #filePath, line: UInt = #line) {
        let button = app.buttons[name].firstMatch
        XCTAssertTrue(button.waitForExistence(timeout: 8), "No button \(name)", file: file, line: line)
        button.tap()
    }

    /// A tap can get lost, above all just after a file opens. Then the next ones would do something else.
    private func tap(_ name: String, until isDone: () -> Bool, file: StaticString = #filePath, line: UInt = #line) {
        func waits() -> Bool {
            for _ in 0..<20 where !isDone() { Thread.sleep(forTimeInterval: 0.25) }
            return isDone()
        }
        tap(name, file: file, line: line)
        if !waits() {
            // So that the log shows how often it happens.
            print("MEASURE tapped again:", name)
            tap(name, file: file, line: line)
        }
        XCTAssertTrue(waits(), "\(name) does nothing", file: file, line: line)
    }

    /// Opens a tool from the bar.
    private func startTool(_ name: String, file: StaticString = #filePath, line: UInt = #line) {
        tap(name, until: { app.buttons["Done"].firstMatch.exists }, file: file, line: line)
    }

    /// Chooses what the open tool places.
    private func choose(_ name: String, file: StaticString = #filePath, line: UInt = #line) {
        tap(name, until: { app.buttons[name].firstMatch.exists && app.buttons[name].firstMatch.isSelected }, file: file, line: line)
    }

    private var pages: XCUIElement { app.otherElements["pages"].firstMatch.exists ? app.otherElements["pages"].firstMatch : app.scrollViews.firstMatch }

    /// A place on the screen, as parts of its width and height.
    private func place(_ x: CGFloat, _ y: CGFloat) -> XCUICoordinate { app.coordinate(withNormalizedOffset: CGVector(dx: x, dy: y)) }

    private func middle(of element: XCUIElement) -> XCUICoordinate { element.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.5)) }

    private func waitForReader() {
        XCTAssertTrue(app.buttons["Back"].waitForExistence(timeout: 15))
        // The page slides in.
        Thread.sleep(forTimeInterval: 1)
    }

    func test01Home() {
        start(files: false)
        shot("01-first-time")
        tap("tab-Files")
        shot("02-files-empty")
        tap("tab-Tools")
        // Just after the simulator starts, a tap can get lost.
        if !app.buttons["tool-comment"].firstMatch.waitForExistence(timeout: 5) { tap("tab-Tools") }
        shot("03-tools")
        app.buttons["tool-comment"].firstMatch.tap()
        XCTAssertTrue(app.buttons["Browse"].waitForExistence(timeout: 5))
        shot("04-choose-file")
        tap("Close")
        tap("Add a PDF")
        shot("05-add")
        tap("Close")
    }

    func test02ReadSearchAndPanels() {
        start(open: "guide.pdf")
        waitForReader()
        shot("10-reader")
        place(0.5, 0.6).tap()
        Thread.sleep(forTimeInterval: 1)
        XCTAssertFalse(app.buttons["Back"].exists && app.buttons["Back"].isHittable, "A tap hides the bars")
        shot("11-reader-no-bars")
        place(0.5, 0.6).tap()
        waitForReader()
        tap("find-in-pdf")
        let words = app.textFields["find-words"]
        XCTAssertTrue(words.waitForExistence(timeout: 5))
        words.tap()
        app.typeText("garden\n")
        XCTAssertTrue(app.staticTexts.matching(NSPredicate(format: "label CONTAINS ' of '")).firstMatch.waitForExistence(timeout: 10))
        Thread.sleep(forTimeInterval: 1)
        XCTAssertEqual(firstMark(), "orange", "The first match is the chosen one")
        tap("Next match")
        Thread.sleep(forTimeInterval: 1)
        XCTAssertEqual(firstMark(), "yellow", "The next match is the chosen one now, one line lower")
        shot("12-search")
        tap("search-results")
        let result = app.buttons["result-1"].firstMatch
        XCTAssertTrue(result.waitForExistence(timeout: 5), "Every match is in the list")
        shot("12a-search-results")
        result.tap()
        XCTAssertTrue(app.staticTexts.matching(NSPredicate(format: "label BEGINSWITH '2 of '")).firstMatch.waitForExistence(timeout: 5), "The chosen one is shown")
        tap("Done")
        tap("More")
        shot("13-more")
        tap("Dark pages")
        shot("14-dark")
        XCTAssertTrue(app.buttons["Page 1 of 12"].exists, "The page stays where it was")
        tap("More")
        tap("Dark pages")
        tap("More")
        tap("Bookmark this page")
        // One tap on both, without the menu.
        tap("Pages")
        shot("15-pages")
        app.buttons["Page 4"].firstMatch.tap()
        Thread.sleep(forTimeInterval: 1)
        XCTAssertTrue(app.buttons["Page 4 of 12"].waitForExistence(timeout: 5))
        shot("16-page-4")
        if isPad { tap("Contents") } else { tap("More"); tap("Contents") }
        shot("17-contents")
        if !isPad { tap("Close") }
        tap("All tools")
        shot("18-all-tools")
        tap("Close all tools")
        tap("Back")
        XCTAssertTrue(app.buttons["tab-Home"].waitForExistence(timeout: 5))
        shot("19-home")
    }

    func test03Comments() throws {
        start(open: "guide.pdf")
        waitForReader()
        startTool("Highlight")
        place(isPad ? 0.35 : 0.2, 0.38).press(forDuration: 0.05, thenDragTo: place(isPad ? 0.6 : 0.7, 0.44))
        shot("20-highlight")
        XCTAssertTrue(app.buttons["Undo"].isEnabled, "The words were marked")
        tap("Done")
        startTool("Draw")
        place(0.4, 0.55).press(forDuration: 0.05, thenDragTo: place(0.7, 0.65))
        shot("21-draw")
        tap("Done")
        startTool("Comment")
        place(0.6, 0.3).tap()
        XCTAssertTrue(app.textViews["words"].waitForExistence(timeout: 5))
        app.typeText("Check this part")
        shot("22-note")
        tap("Add")
        tap("Done")
        shot("23-commented")
        if isPad { tap("Comments") } else { tap("More"); tap("Comments") }
        shot("24-comments")
        XCTAssertTrue(app.staticTexts["Check this part"].waitForExistence(timeout: 5))
        if !isPad { tap("Close") }
        tap("Back")
        XCTAssertTrue(app.buttons["Leave without saving"].waitForExistence(timeout: 5))
        shot("25-leaving")
        // The bar has a Save button too, at the top.
        let save = app.buttons.matching(identifier: "Save").allElementsBoundByIndex.first { $0.frame.midY > 130 }
        try XCTUnwrap(save).tap()
        XCTAssertTrue(app.buttons["tab-Home"].waitForExistence(timeout: 10))
        tap("tab-Files")
        XCTAssertTrue(app.staticTexts["guide"].waitForExistence(timeout: 5))
        XCTAssertFalse(app.staticTexts["guide changed"].exists, "Save makes no copy")
        shot("27-files")
        app.staticTexts["guide"].firstMatch.tap()
        waitForReader()
        // Without changes the bar has this button on an iPhone too. With the menu open, a tap on it only closes the menu.
        tap("Comments")
        shot("28-comments-again")
        XCTAssertTrue(app.staticTexts["Check this part"].waitForExistence(timeout: 5), "The note is in the file")
    }

    func test04FillAndSign() {
        start(open: "form.pdf")
        waitForReader()
        startTool("Fill in and sign")
        Thread.sleep(forTimeInterval: 1.5)
        place(0.3, isPad ? 0.456 : 0.23).tap()
        XCTAssertTrue(app.keyboards.firstMatch.waitForExistence(timeout: 5), "The field takes words")
        typeOnKeys("Aishath")
        shot("30-field")
        tap("Keep for the next form")
        XCTAssertTrue(app.buttons["Kept"].waitForExistence(timeout: 5), "The answer is kept")
        XCTAssertFalse(app.textViews["words"].exists, "The words go in the field itself")
        endOnKeys()
        choose("Tick")
        place(0.6, 0.5).tap()
        shot("31-tick")
        choose("Text")
        place(0.35, 0.6).tap()
        if !app.textViews["words"].waitForExistence(timeout: 3) { place(0.35, 0.6).tap() }
        XCTAssertTrue(app.textViews["words"].waitForExistence(timeout: 5))
        XCTAssertTrue(app.buttons["Aishath"].waitForExistence(timeout: 5), "What was kept can be put in")
        app.typeText("Male, Maldives")
        shot("32a-details")
        tap("Place")
        shot("32-text")
        tap("Sign")
        XCTAssertTrue(app.buttons["Type"].waitForExistence(timeout: 5))
        shot("33-signature-draw")
        tap("Type")
        let name = app.textFields["typed-signature"]
        XCTAssertTrue(name.waitForExistence(timeout: 5))
        name.tap()
        name.typeText("Aishath")
        shot("34-signature-type")
        tap("Use")
        Thread.sleep(forTimeInterval: 1)
        place(0.5, 0.7).tap()
        XCTAssertTrue(app.descendants(matching: .any)["chosen-item"].waitForExistence(timeout: 5))
        shot("35-signed")
        let item = app.descendants(matching: .any)["chosen-item"]
        let before = item.frame
        middle(of: item).press(forDuration: 0.1, thenDragTo: place(0.5, 0.45))
        Thread.sleep(forTimeInterval: 0.5)
        XCTAssertGreaterThan(abs(item.frame.midY - before.midY), 40, "The signature moved")
        shot("36-moved")
        tap("Done")
        tap("Save")
        XCTAssertTrue(app.staticTexts["Saved"].waitForExistence(timeout: 8))
        shot("37a-saved-here")
        XCTAssertFalse(app.buttons["Save"].exists, "Nothing is left to save")
        tap("More")
        tap("Save a copy")
        XCTAssertTrue(app.buttons["Save a copy in the app"].waitForExistence(timeout: 5))
        shot("26-save")
        tap("Save a copy in the app")
        XCTAssertTrue(app.staticTexts.matching(NSPredicate(format: "label BEGINSWITH 'Saved as'")).firstMatch.waitForExistence(timeout: 8))
        shot("37-saved")
    }

    func test05PagesAndFiles() {
        start(open: "guide.pdf")
        waitForReader()
        openTool("arrange")
        XCTAssertTrue(app.buttons["Page 3"].waitForExistence(timeout: 10))
        app.buttons["Page 2"].tap()
        app.buttons["Page 3"].tap()
        tap("Turn right")
        shot("40-arrange")
        tap("Delete")
        tap("Done")
        XCTAssertTrue(app.buttons["Page 1 of 10"].waitForExistence(timeout: 10))
        openTool("crop")
        let corner = app.descendants(matching: .any)["corner-0"].firstMatch
        XCTAssertTrue(corner.waitForExistence(timeout: 5))
        middle(of: corner).press(forDuration: 0.1, thenDragTo: place(0.35, 0.3))
        shot("41-crop")
        tap("Next page")
        XCTAssertTrue(app.staticTexts.matching(NSPredicate(format: "label ENDSWITH 'Pages with a frame: 1'")).firstMatch.waitForExistence(timeout: 5), "The first page keeps its frame")
        middle(of: corner).press(forDuration: 0.1, thenDragTo: place(0.45, 0.4))
        shot("41a-crop-next-page")
        tap("Done")
        shot("42-cropped")
        openTool("smaller")
        shot("43-smaller")
        tap("Close")
        openTool("password")
        shot("44-password")
        tap("Close")
        openTool("export")
        shot("45-export")
        tap("Close")
    }

    func test06LockedFile() {
        start(open: "locked.pdf")
        XCTAssertTrue(app.buttons["Open"].waitForExistence(timeout: 10))
        app.typeText("wrong\n")
        shot("50-locked")
        tap("Cancel")
    }

    func test07TurnedPages() {
        start(open: "turned.pdf")
        waitForReader()
        startTool("Text")
        shot("59-turned-tool")
        startTyping(at: isPad ? [0.6, 0.65] : [0.4, 0.6])
        app.typeText("Upright text")
        tap("Place")
        shot("60-turned")
        tap("Done")
        // The next page is turned by a quarter.
        place(0.5, 0.7).press(forDuration: 0.05, thenDragTo: place(0.5, 0.25))
        Thread.sleep(forTimeInterval: 1)
        startTool("Text")
        startTyping(at: [0.45, 0.6, 0.3])
        app.typeText("On a turned page")
        tap("Place")
        shot("61-turned-chosen")
        tap("Done")
        shot("62-turned-done")
    }

    func test08DarkMode() {
        XCUIDevice.shared.appearance = .dark
        defer { XCUIDevice.shared.appearance = .light }
        start(open: "guide.pdf", extra: ["-dark"])
        waitForReader()
        shot("70-dark-reader")
        tap("Back")
        tap("tab-Tools")
        shot("71-dark-tools")
        tap("tab-Search")
        shot("72-search")
        app.textFields["find-files"].tap()
        app.typeText("garden\n")
        let inside = app.buttons.matching(NSPredicate(format: "identifier BEGINSWITH 'found-'")).firstMatch
        XCTAssertTrue(inside.waitForExistence(timeout: 20), "Words inside the saved files are found")
        shot("72a-search-inside")
        inside.tap()
        XCTAssertTrue(app.staticTexts.matching(NSPredicate(format: "label CONTAINS ' of '")).firstMatch.waitForExistence(timeout: 10), "The file opens at the words")
        shot("72b-found-in-file")
        tap("Done")
        tap("Back")
        tap("tab-Home")
        app.buttons["Combine files"].firstMatch.tap()
        for _ in 0..<2 {
            Thread.sleep(forTimeInterval: 1)
            tap("Add a recent file")
            Thread.sleep(forTimeInterval: 1)
            shot("73-choose-recent")
            tap("guide")
        }
        shot("74-combine")
        tap("Combine")
        XCTAssertTrue(app.buttons["Page 1 of 24"].waitForExistence(timeout: 10))
        shot("75-combined")
    }

    func test09ToolFromHome() {
        start(open: "form.pdf")
        waitForReader()
        tap("Back")
        tap("tab-Tools")
        let row = app.buttons["tool-password"].firstMatch
        if !row.waitForExistence(timeout: 3) || !row.isHittable { app.swipeUp() }
        row.tap()
        app.buttons.matching(NSPredicate(format: "label BEGINSWITH 'form'")).firstMatch.tap()
        XCTAssertTrue(app.secureTextFields["password-1"].waitForExistence(timeout: 10), "The tool opens with the chosen file")
        shot("80-password-from-tools")
    }

    func test10LargeTextAndSideways() {
        start(open: "guide.pdf", extra: ["-UIPreferredContentSizeCategoryName", "UICTContentSizeCategoryAccessibilityL"])
        waitForReader()
        shot("90-large-text")
        startTool("Fill in and sign")
        shot("91-large-text-tool")
        tap("Done")
        tap("Back")
        shot("92-large-text-home")
        XCUIDevice.shared.orientation = isPad ? .portrait : .landscapeLeft
        shot("93-turned-home")
        app.buttons.matching(NSPredicate(format: "label BEGINSWITH 'guide'")).firstMatch.tap()
        waitForReader()
        startTool("Highlight")
        shot("94-turned-reader")
    }

    func test11WorkIsKeptWhenTheAppStops() {
        start(open: "guide.pdf")
        waitForReader()
        startTool("Draw")
        place(0.4, 0.55).press(forDuration: 0.05, thenDragTo: place(0.7, 0.65))
        XCTAssertTrue(app.buttons["Undo"].isEnabled, "The line was drawn")
        // Nothing is saved or closed, and the app does not hear that it ends.
        Thread.sleep(forTimeInterval: 9)
        app.terminate()
        app.launchArguments = []
        app.launch()
        XCTAssertTrue(app.staticTexts.matching(NSPredicate(format: "label CONTAINS 'before you saved'")).firstMatch.waitForExistence(timeout: 15))
        shot("95-recovered")
        tap("Open it")
        waitForReader()
        XCTAssertTrue(app.staticTexts["guide recovered"].waitForExistence(timeout: 5))
        shot("95a-recovered-open")
    }

    func test12Dhivehi() {
        start(open: "guide.pdf", extra: ["-AppleLanguages", "(dv)"])
        XCTAssertTrue(app.buttons["ފަހަތަށް"].waitForExistence(timeout: 15), "The app is in Dhivehi")
        Thread.sleep(forTimeInterval: 1)
        shot("96-dhivehi-reader")
        tap("ފުރިހަމަކޮށް ސޮއިކުރޭ")
        place(0.5, 0.6).tap()
        XCTAssertTrue(app.textViews["words"].waitForExistence(timeout: 5))
        app.typeText("Text")
        shot("97-dhivehi-text")
        app.buttons["words-done"].firstMatch.tap()
        shot("98-dhivehi-placed")
        tap("ނިމުނީ")
        app.terminate()
        start(extra: ["-AppleLanguages", "(dv)"])
        XCTAssertTrue(app.buttons["tab-Tools"].waitForExistence(timeout: 10))
        shot("99-dhivehi-home")
        tap("tab-Tools")
        shot("99a-dhivehi-tools")
        tap("tab-Home")
        app.buttons["ސެޓިންގްސް"].firstMatch.tap()
        shot("99b-dhivehi-settings")
    }

    func test13KeysAndWords() throws {
        start(open: "guide.pdf")
        waitForReader()
        openTool("words")
        XCTAssertTrue(app.buttons["recognise"].waitForExistence(timeout: 5))
        shot("99c-words")
        tap("Close")
        try XCTSkipUnless(isPad, "The keys are for the iPad")
        // Every key is tried, so that one run shows all that don't work.
        continueAfterFailure = true
        Thread.sleep(forTimeInterval: 1.5)
        app.typeKey("f", modifierFlags: .command)
        XCTAssertTrue(app.textFields["find-words"].waitForExistence(timeout: 5), "Command F searches")
        app.typeKey(".", modifierFlags: .command)
        Thread.sleep(forTimeInterval: 1)
        XCTAssertFalse(app.textFields["find-words"].exists, "Command full stop closes the search")
        app.typeKey("3", modifierFlags: .command)
        XCTAssertTrue(app.buttons["Rubber"].waitForExistence(timeout: 5), "Command 3 draws")
        app.typeKey(".", modifierFlags: .command)
        Thread.sleep(forTimeInterval: 1)
        XCTAssertFalse(app.buttons["Rubber"].exists, "Command full stop closes the tool")
        app.typeKey("5", modifierFlags: .command)
        choose("Tick")
        place(0.6, 0.7).tap()
        let item = app.descendants(matching: .any)["chosen-item"]
        XCTAssertTrue(item.waitForExistence(timeout: 5))
        let before = item.frame.midX
        for _ in 0..<10 { app.typeKey(.rightArrow, modifierFlags: []) }
        Thread.sleep(forTimeInterval: 1)
        XCTAssertGreaterThan(item.frame.midX, before + 5, "An arrow moves the tick")
        app.typeKey("z", modifierFlags: .command)
        Thread.sleep(forTimeInterval: 1)
        XCTAssertFalse(item.exists, "Command Z takes a step back, and lets go of the tick")
        tap("Done")
        app.typeKey("p", modifierFlags: [.command, .option])
        XCTAssertTrue(app.buttons["Page 4"].waitForExistence(timeout: 5), "Command Option P shows the pages")
        app.typeKey("s", modifierFlags: .command)
        XCTAssertTrue(app.staticTexts["Saved"].waitForExistence(timeout: 8), "Command S saves")
        // Another change, so that there is something to ask about below.
        app.typeKey("z", modifierFlags: .command)
        XCTAssertTrue(app.buttons["Save"].waitForExistence(timeout: 5))
        app.typeKey("s", modifierFlags: [.command, .shift])
        XCTAssertTrue(app.buttons["Save a copy in the app"].waitForExistence(timeout: 5), "Command Shift S saves a copy")
        shot("99d-keys")
        if app.buttons["Cancel"].exists { tap("Cancel") } else if app.buttons["Close"].exists { tap("Close") }
        Thread.sleep(forTimeInterval: 1.5)
        app.typeKey("w", modifierFlags: .command)
        Thread.sleep(forTimeInterval: 1.5)
        // The step back is not saved.
        XCTAssertTrue(app.buttons["Leave without saving"].waitForExistence(timeout: 5), "Command W closes, and asks first")
        app.typeKey("3", modifierFlags: .command)
        Thread.sleep(forTimeInterval: 1)
        XCTAssertFalse(app.buttons["Rubber"].exists, "No tool opens behind the question")
        tap("Leave without saving")
        Thread.sleep(forTimeInterval: 1.5)
        XCTAssertFalse(app.buttons["Back"].exists, "The PDF is closed")
        app.typeKey("3", modifierFlags: .command)
        XCTAssertTrue(app.buttons["tool-comment"].firstMatch.waitForExistence(timeout: 5), "Command 3 shows the tools")
        shot("99e-keys-home")
    }

    func test14LinksAskFirstAndTheToolsKeepTheirTaps() {
        start(open: "guide.pdf")
        waitForReader()
        let link = isPad ? place(0.27, 0.285) : place(0.28, 0.176), jump = isPad ? place(0.25, 0.336) : place(0.26, 0.192)
        link.tap()
        XCTAssertTrue(app.alerts["Open this link?"].waitForExistence(timeout: 5), "A link asks first")
        XCTAssertTrue(app.staticTexts["https://example.com/a/long/path?with=words"].exists, "The address is shown")
        shot("99f-link")
        app.alerts.buttons["Cancel"].tap()
        Thread.sleep(forTimeInterval: 1)
        startTool("Comment")
        for spot in [link, jump] {
            spot.tap()
            if !app.textViews["words"].waitForExistence(timeout: 5) {
                print("MEASURE tapped again: the page")
                spot.tap()
            }
            XCTAssertTrue(app.textViews["words"].waitForExistence(timeout: 5), "A note can go on a link")
            XCTAssertFalse(app.alerts.firstMatch.exists)
            tap("Cancel")
            Thread.sleep(forTimeInterval: 1)
            XCTAssertTrue(app.buttons["Page 1 of 12"].exists, "The link was not followed")
        }
        tap("Done")
        jump.tap()
        XCTAssertTrue(app.buttons["Page 3 of 12"].waitForExistence(timeout: 5), "While reading, it is followed")
    }

    /// A line or picture on the page, by its words.
    private func part(_ words: String) -> XCUIElement { app.buttons.matching(NSPredicate(format: "label BEGINSWITH %@", words)).firstMatch }

    /// Typing makes small letters larger, so the other parts can be beside the screen. A finger brings them back.
    private func tapPart(_ part: XCUIElement) {
        let width = app.windows.firstMatch.frame.width
        for _ in 0..<6 {
            let at = part.frame.midX
            if at > 20, at < width - 20 { break }
            place(at < 20 ? 0.3 : 0.7, 0.7).press(forDuration: 0.05, thenDragTo: place(at < 20 ? 0.75 : 0.25, 0.7))
            Thread.sleep(forTimeInterval: 1)
        }
        middle(of: part).tap()
    }

    func test15EditWordsAndPictures() {
        start(open: "edit.pdf")
        waitForReader()
        openTool("edit")
        XCTAssertTrue(part("Ferry times").waitForExistence(timeout: 15), "The lines are there")
        shot("50-edit")
        let top = app.buttons["Done"].firstMatch.frame.minY
        // The end of the line, so that the cursor lands there.
        part("The boat leaves").coordinate(withNormalizedOffset: CGVector(dx: 0.98, dy: 0.5)).tap()
        let line = app.textViews["edit-line"]
        // The first keyboard of a simulator comes slowly.
        let isThere = line.waitForExistence(timeout: 20)
        shot("51-edit-cursor")
        XCTAssertTrue(isThere, "The line can be typed in")
        XCTAssertEqual(app.buttons["Done"].firstMatch.frame.minY, top, accuracy: 1, "The keyboard doesn't push the bar into the clock")
        app.typeText(" Not on Friday")
        shot("52-edit-typing")
        XCTAssertTrue(app.buttons["Bold"].exists && app.buttons["Serif"].exists, "The bar is above the keyboard")
        app.typeText(", and not in very bad weather or when the sea is rough")
        shot("53-edit-full-line")
        tap("Done typing")
        XCTAssertTrue(part("The boat leaves at 8:30 every morning. Not on").waitForExistence(timeout: 5))
        shot("54-edit-finished")
        tapPart(part("Tickets"))
        XCTAssertTrue(line.waitForExistence(timeout: 5))
        tap("Delete")
        tapPart(part("Picture"))
        shot("55-edit-picture")
        tap("Delete")
        XCTAssertFalse(part("Tickets").waitForExistence(timeout: 2))
        XCTAssertFalse(part("Picture").exists)
        shot("56-edit-deleted")
        tap("Undo")
        XCTAssertTrue(part("Picture").waitForExistence(timeout: 5))
        // The Dhivehi line is the only one that is left without English words.
        let words = NSPredicate(format: "label MATCHES %@", ".*[\u{0780}-\u{07B1}].*")
        let dhivehi = app.buttons.matching(words).firstMatch
        if dhivehi.exists {
            tapPart(dhivehi)
            shot("57-edit-dhivehi")
            tap("Done typing")
        }
        tap("Done")
        XCTAssertTrue(app.buttons["Save"].waitForExistence(timeout: 15))
        shot("58-edit-done")
        tap("Undo")
        shot("59-edit-undone")
    }

    func test16NameAndShare() {
        start(open: "guide.pdf")
        waitForReader()
        tap("rename")
        let name = app.textFields["new-name"]
        XCTAssertTrue(name.waitForExistence(timeout: 5))
        name.tap()
        name.typeText(" for the trip")
        shot("100-rename")
        app.typeText("\n")
        XCTAssertTrue(app.buttons["guide for the trip"].waitForExistence(timeout: 5), "The bar has the new name")
        XCTAssertTrue(app.buttons["Page 1 of 12"].exists, "The page stays where it was")
        shot("100a-renamed")
        openTool("export")
        XCTAssertTrue(app.textFields["share-name"].waitForExistence(timeout: 5))
        shot("101-share-pictures")
        tap("Some pages")
        let range = app.textFields["share-range"]
        XCTAssertTrue(range.waitForExistence(timeout: 5))
        range.tap()
        range.typeText("1-99")
        XCTAssertFalse(app.buttons["share-now"].firstMatch.isEnabled, "There is no page 99")
        shot("101a-share-wrong-pages")
        range.typeText(XCUIKeyboardKey.delete.rawValue + XCUIKeyboardKey.delete.rawValue + "2\n")
        XCTAssertTrue(app.buttons["share-now"].firstMatch.isEnabled)
        tap("save-to-photos")
        // The system asks once, in its own window.
        let allow = XCUIApplication(bundleIdentifier: "com.apple.springboard").alerts.buttons["Allow"].firstMatch
        if allow.waitForExistence(timeout: 8) {
            shot("101b-photos-question")
            allow.tap()
        }
        XCTAssertTrue(app.staticTexts["2 pictures saved in your photos"].waitForExistence(timeout: 20))
        shot("101c-in-photos")
        Thread.sleep(forTimeInterval: 1)
        openTool("export")
        tap("share-long")
        shot("102-share-long")
        tap("share-pdf")
        tap("share-now")
        XCTAssertTrue(app.otherElements["ActivityListView"].waitForExistence(timeout: 15), "The system's own window for sharing opens")
        shot("102a-sharing")
    }

    /// A sheet of paper on a table, for the app to straighten.
    private func makePicture(_ name: String, _ words: String) -> String {
        let format = UIGraphicsImageRendererFormat()
        format.scale = 1
        let data = UIGraphicsImageRenderer(size: CGSize(width: 900, height: 1200), format: format).jpegData(withCompressionQuality: 0.9) { context in
            UIColor(red: 0.3, green: 0.22, blue: 0.16, alpha: 1).setFill()
            context.fill(CGRect(x: 0, y: 0, width: 900, height: 1200))
            context.cgContext.rotate(by: 0.06)
            UIColor(white: 0.85, alpha: 1).setFill()
            context.fill(CGRect(x: 170, y: 120, width: 620, height: 900))
            NSAttributedString(string: words, attributes: [.font: UIFont.systemFont(ofSize: 60), .foregroundColor: UIColor.black]).draw(at: CGPoint(x: 220, y: 200))
        }
        let file = URL(fileURLWithPath: "/tmp/\(isPad ? "ipad" : "iphone")-\(name).jpg")
        try? data.write(to: file)
        return file.path
    }

    func test17PicturesAreCheckedFirst() {
        start(files: false, extra: ["-pictures", [makePicture("one", "First sheet"), makePicture("two", "Second sheet")].joined(separator: "|")])
        XCTAssertTrue(app.buttons["picture-2"].waitForExistence(timeout: 15))
        shot("103-pictures")
        tap("Crop and look")
        let corner = app.descendants(matching: .any)["picture-corner-0"].firstMatch
        XCTAssertTrue(corner.waitForExistence(timeout: 10))
        let before = corner.frame
        middle(of: corner).press(forDuration: 0.1, thenDragTo: middle(of: corner).withOffset(CGVector(dx: 40, dy: 50)))
        XCTAssertGreaterThan(corner.frame.midX, before.midX + 20, "The corner stays where the finger left it")
        tap("Black and white")
        shot("103a-corners")
        tap("Find the edges")
        Thread.sleep(forTimeInterval: 3)
        shot("103b-edges")
        tap("Use")
        XCTAssertTrue(app.buttons["picture-2"].waitForExistence(timeout: 5))
        app.buttons["picture-2"].tap()
        tap("Turn right")
        shot("103c-turned")
        tap("Delete")
        XCTAssertFalse(app.buttons["picture-2"].waitForExistence(timeout: 2))
        tap("Undo")
        XCTAssertTrue(app.buttons["picture-2"].waitForExistence(timeout: 5), "It comes back")
        tap("Done")
        waitForReader()
        XCTAssertTrue(app.buttons["Page 1 of 2"].waitForExistence(timeout: 5))
        shot("103d-pdf")
    }

    /// The fields that PDFKit shows do not tell the test that they have the keyboard, so press its keys.
    private func typeOnKeys(_ words: String) {
        for letter in words {
            let key = app.keyboards.keys[String(letter)].firstMatch
            let other = app.keyboards.keys[letter.isUppercase ? letter.lowercased() : letter.uppercased()].firstMatch
            if key.waitForExistence(timeout: 2) { key.tap() } else { other.tap() }
        }
    }

    private func endOnKeys() {
        let names = ["return", "done", "go", "next"]
        let key = app.keyboards.buttons.allElementsBoundByIndex.first {
            names.contains($0.label.lowercased()) || names.contains($0.identifier.lowercased())
        }
        if let key { key.tap() } else {
            XCTFail("No key to end with: \(app.keyboards.buttons.allElementsBoundByIndex.map { "\($0.label)/\($0.identifier)" })")
        }
        Thread.sleep(forTimeInterval: 1)
    }

    /// Every page of the turned file has a form field without a border, where a tap opens the field instead.
    private func startTyping(at heights: [CGFloat]) {
        for height in heights {
            place(0.5, height).tap()
            if app.textViews["words"].waitForExistence(timeout: 3) { return }
            if app.keyboards.firstMatch.exists { endOnKeys() }
        }
        XCTFail("No window to type in")
    }

    private func openTool(_ name: String) {
        tap("All tools")
        // A tap can get lost just after a file opens. Without the list, the drags below would move something else.
        let anyRow = app.buttons.matching(NSPredicate(format: "identifier BEGINSWITH 'tool-'")).firstMatch
        if !anyRow.waitForExistence(timeout: 5) { tap("All tools") }
        XCTAssertTrue(anyRow.waitForExistence(timeout: 5), "No list of tools")
        let row = app.buttons["tool-\(name)"].firstMatch
        Thread.sleep(forTimeInterval: 1)
        // Rows that are out of sight aren't made yet.
        for _ in 0..<5 where !(row.exists && row.isHittable) {
            place(isPad ? 0.12 : 0.5, 0.85).press(forDuration: 0.05, thenDragTo: place(isPad ? 0.12 : 0.5, 0.45))
            Thread.sleep(forTimeInterval: 0.6)
        }
        XCTAssertTrue(row.exists, "No tool \(name)")
        row.tap()
        Thread.sleep(forTimeInterval: 1.2)
    }
}
