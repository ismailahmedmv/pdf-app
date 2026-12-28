import XCTest

/// Part of the full test before a release: random taps, large files in the whole app, and Apple's accessibility check. Left
/// out when make_large_files.py has not made its files first.
final class FullTests: XCTestCase {
    private var app: XCUIApplication!
    private var isPad: Bool { UIDevice.current.userInterfaceIdiom == .pad }

    private func sample(_ name: String) -> String {
        URL(fileURLWithPath: #filePath).deletingLastPathComponent().deletingLastPathComponent().appendingPathComponent("PDFAppTests/\(name).pdf").path
    }

    override func setUpWithError() throws {
        try XCTSkipUnless(FileManager.default.fileExists(atPath: "/tmp/big/long.pdf"), "Only in the full test")
        continueAfterFailure = true
        XCUIDevice.shared.orientation = isPad ? .landscapeLeft : .portrait
    }

    private func start(_ files: [String], open: String?, extra: [String] = []) {
        app = XCUIApplication()
        app.launchArguments = ["-clean", "-files", files.joined(separator: "|")] + (open.map { ["-open", $0] } ?? []) + extra
        app.launch()
    }

    private func place(_ x: CGFloat, _ y: CGFloat) -> XCUICoordinate { app.coordinate(withNormalizedOffset: CGVector(dx: x, dy: y)) }

    private func shot(_ name: String) {
        let image = XCUIScreen.main.screenshot().image
        let folder = URL(fileURLWithPath: "/tmp/shots/\(isPad ? "ipad" : "iphone")")
        try? FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        let scale = 760 / max(image.size.width, image.size.height)
        let size = CGSize(width: image.size.width * scale, height: image.size.height * scale)
        let format = UIGraphicsImageRendererFormat()
        format.scale = 1
        let data = UIGraphicsImageRenderer(size: size, format: format).jpegData(withCompressionQuality: 0.6) { _ in image.draw(in: CGRect(origin: .zero, size: size)) }
        try? data.write(to: folder.appendingPathComponent("\(name).jpg"))
    }

    // MARK: Random taps

    private struct Dice: RandomNumberGenerator {
        var state: UInt64
        mutating func next() -> UInt64 {
            state = state &* 6364136223846793005 &+ 1442695040888963407
            return state ^ (state >> 29)
        }
    }

    /// Taps, drags and turns at random. Every number gives the same taps again.
    private func tapAround(_ number: UInt64, file: String, seconds: TimeInterval) {
        var dice = Dice(state: number)
        start(["guide", "form", "beta", "locked", "turned", "limited"].map(sample), open: file)
        _ = app.buttons["Back"].waitForExistence(timeout: 15)
        let end = Date().addingTimeInterval(seconds)
        var taps = 0, left = 0
        while Date() < end {
            // The microphone and the smiling face of the keyboard lead out of the app.
            let lowest = app.keyboards.firstMatch.exists ? 0.88 : 0.97
            if taps > 0, taps % 45 == 0 {
                // Start again now and then, so that one window doesn't take all the time.
                app.terminate()
                app.launch()
            }
            let x = CGFloat.random(in: 0.02...0.98, using: &dice), y = CGFloat.random(in: 0.05...lowest, using: &dice)
            switch Int.random(in: 0..<20, using: &dice) {
            case 0, 1, 2: place(x, y).press(forDuration: 0.05, thenDragTo: place(.random(in: 0.1...0.9, using: &dice), .random(in: 0.12...0.9, using: &dice)))
            case 3: place(x, y).doubleTap()
            case 4: place(x, y).press(forDuration: 0.8)
            case 5 where taps % 4 == 0: XCUIDevice.shared.orientation = [.portrait, .landscapeLeft, .landscapeRight].randomElement(using: &dice)!
            default: place(x, y).tap()
            }
            taps += 1
            if app.state != .runningForeground {
                if app.state == .notRunning {
                    shot("random-\(number)-stopped")
                    XCTFail("The app stopped after \(taps) taps, number \(number)")
                    return
                }
                left += 1
                app.activate()
            }
        }
        shot("random-\(number)")
        XCTAssertNotEqual(app.state, .notRunning)
        print("MEASURE random taps, number \(number), \(file): \(taps) taps, left the app \(left) times")
    }

    /// Every full test has other numbers. They are in the log, so that a failure can be repeated.
    private var number: UInt64 {
        let text = try? String(contentsOfFile: "/tmp/big/number", encoding: .utf8)
        return text.flatMap { UInt64($0.trimmingCharacters(in: .whitespacesAndNewlines)) } ?? 11
    }

    func testRandomTaps1() { tapAround(number, file: "guide.pdf", seconds: 200) }
    func testRandomTaps2() { tapAround(number + 1, file: "form.pdf", seconds: 200) }
    func testRandomTaps3() { tapAround(number + 2, file: "turned.pdf", seconds: 200) }

    // MARK: Large files

    private func large(_ name: String) {
        start(["/tmp/big/\(name).pdf"], open: "\(name).pdf")
        let began = Date()
        XCTAssertTrue(app.buttons["Back"].waitForExistence(timeout: 90))
        print("MEASURE \(name) in the app, shown after \(String(format: "%.1f", Date().timeIntervalSince(began))) s")
        Thread.sleep(forTimeInterval: 2)
        shot("\(name)-open")
        for _ in 0..<12 { app.swipeUp(velocity: .fast) }
        shot("\(name)-scrolled")
        if !app.buttons["Draw"].firstMatch.isHittable { place(0.5, 0.6).tap() }
        app.buttons["Draw"].firstMatch.tap()
        for step in 0..<4 {
            let height = 0.4 + CGFloat(step) * 0.05
            place(0.4, height).press(forDuration: 0.05, thenDragTo: place(0.7, height + 0.04))
        }
        XCTAssertTrue(app.buttons["Undo"].isEnabled, "The lines were drawn")
        app.buttons["Done"].firstMatch.tap()
        // The unsaved work is being written: go on scrolling meanwhile.
        for _ in 0..<15 { app.swipeDown(velocity: .fast); Thread.sleep(forTimeInterval: 1) }
        Thread.sleep(forTimeInterval: 25)
        app.terminate()
        app.launchArguments = []
        app.launch()
        XCTAssertTrue(app.staticTexts.matching(NSPredicate(format: "label CONTAINS 'before you saved'")).firstMatch.waitForExistence(timeout: 60), "The work is kept")
        shot("\(name)-recovered")
    }

    func testLongFile() { large("long") }
    func testHeavyFile() { large("heavy") }

    /// Home and back again, many times, with work going on.
    func testLeavingAndComingBack() {
        start([sample("guide")], open: "guide.pdf")
        XCTAssertTrue(app.buttons["Draw"].waitForExistence(timeout: 15))
        app.buttons["Draw"].firstMatch.tap()
        for step in 0..<25 {
            let height = 0.3 + CGFloat(step % 10) * 0.04
            place(0.35, height).press(forDuration: 0.05, thenDragTo: place(0.65, height + 0.02))
            XCUIDevice.shared.press(.home)
            app.activate()
            XCTAssertTrue(app.wait(for: .runningForeground, timeout: 10))
        }
        XCTAssertTrue(app.buttons["Undo"].isEnabled)
        shot("came-back")
    }

    // MARK: Accessibility

    func testAccessibility() throws {
        guard #available(iOS 17, *) else { return }
        func check(_ name: String) throws {
            Thread.sleep(forTimeInterval: 1)
            var count = 0
            try app.performAccessibilityAudit { issue in
                count += 1
                print("AUDIT \(name): \(issue.compactDescription) | \(issue.element?.label ?? "") | \(issue.element?.identifier ?? "") | \(issue.element.map { "\($0.elementType.rawValue) \($0.frame)" } ?? "")")
                return true
            }
            print("AUDIT \(name): \(count) notes")
        }
        start([sample("guide")], open: nil)
        XCTAssertTrue(app.buttons["tab-Tools"].waitForExistence(timeout: 15))
        try check("home")
        app.buttons["Settings"].firstMatch.tap()
        try check("settings")
        app.buttons["Done"].firstMatch.tap()
        app.buttons["tab-Files"].firstMatch.tap()
        try check("files")
        app.buttons["tab-Tools"].firstMatch.tap()
        try check("tools")
        start([sample("guide")], open: "guide.pdf")
        XCTAssertTrue(app.buttons["Draw"].waitForExistence(timeout: 15))
        try check("reader")
        app.buttons["Draw"].firstMatch.tap()
        try check("draw")
        app.buttons["Done"].firstMatch.tap()
        app.buttons["Fill in and sign"].firstMatch.tap()
        try check("fill in")
        start([sample("guide")], open: "guide.pdf", extra: ["-dark"])
        XCTAssertTrue(app.buttons["Draw"].waitForExistence(timeout: 15))
        try check("dark reader")
    }
}
