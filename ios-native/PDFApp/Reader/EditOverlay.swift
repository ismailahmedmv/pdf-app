import Combine
import PDFKit
import SwiftUI

/// The bar at the bottom of the Edit tool. While somebody types, `EditBar` takes its place above the keyboard.
struct EditChoices: View {
    @ObservedObject var model: ReaderModel
    @ObservedObject var tool: EditTool

    var body: some View {
        if tool.picture != nil {
            HStack(spacing: 24) {
                BarButton(name: String(localized: "Delete"), symbol: "trash", deletes: true) { tool.deletePicture() }.frame(maxWidth: 120)
                BarButton(name: String(localized: "Cancel"), symbol: "xmark") { tool.unchoose() }.frame(maxWidth: 120)
            }
        } else if let page = tool.pages[model.pageIndex], let problem = page.problem {
            HStack(spacing: 12) {
                Image(systemName: page.isScan ? "photo" : "info.circle").foregroundStyle(.secondary).accessibilityHidden(true)
                VStack(alignment: .leading, spacing: 2) {
                    Text(problem).font(.subheadline)
                    Text("You can still put new text on top.").font(.caption).foregroundStyle(.secondary)
                }
                Spacer(minLength: 0)
                Button("Add text") { model.finishTool { model.start(ReaderMode.text) } }.buttonStyle(.bordered).frame(minHeight: 44)
            }
            .padding(8)
            // The page looks like any other, so it is said as soon as it is known.
            .onAppear { UIAccessibility.post(notification: .announcement, argument: problem) }
            .id(model.pageIndex)
        } else {
            Text("Tap words to change them, or a picture to delete it").font(.subheadline).foregroundStyle(.secondary).frame(minHeight: 44)
        }
    }
}

/// Shows what can be edited with thin lines, and holds the line in which somebody types. Taps go to the pages below.
final class EditOverlay: UIView, UITextViewDelegate {
    private unowned let screen: PDFScreen
    private let outline = CAShapeLayer()
    private let chosen = CAShapeLayer()
    private let field = LineField(usingTextLayoutManager: false)
    private let underline = UIView()
    private lazy var bar = EditBar(overlay: self)
    private var link: CADisplayLink?
    /// What the lines on the screen depend on, besides the tool. Compared sixty times in a second, so it holds no lists.
    private struct Seen: Equatable {
        var room: CGSize
        var first: ObjectIdentifier, last: ObjectIdentifier
        /// Where the first and the last page in sight are. Those between them move along.
        var top: CGRect, bottom: CGRect
        var isDark: Bool
    }
    /// Nil when something changed in the tool.
    private var seen: Seen?
    private var toolWatch: AnyCancellable?
    private var isStill = false
    private var shownTyping: UUID?
    private var tool: EditTool? { screen.model.editTool }

    init(screen: PDFScreen) {
        self.screen = screen
        super.init(frame: .zero)
        semanticContentAttribute = .forceLeftToRight
        isHidden = true
        outline.fillColor = nil
        outline.lineWidth = 1
        outline.lineDashPattern = [3, 2]
        chosen.fillColor = nil
        chosen.lineWidth = 2
        layer.addSublayer(outline)
        layer.addSublayer(chosen)
        field.textContainerInset = .zero
        field.textContainer.lineFragmentPadding = 0
        field.textContainer.maximumNumberOfLines = 1
        field.isScrollEnabled = false
        field.clipsToBounds = false
        field.autocorrectionType = .no
        field.spellCheckingType = .no
        field.smartQuotesType = .no
        field.smartDashesType = .no
        field.returnKeyType = .done
        field.accessibilityIdentifier = "edit-line"
        field.accessibilityLabel = String(localized: "Line of text")
        field.delegate = self
        field.isHidden = true
        underline.backgroundColor = .systemBlue
        underline.isUserInteractionEnabled = false
        field.addSubview(underline)
        addSubview(field)
    }

    @available(*, unavailable)
    required init?(coder: NSCoder) { fatalError("Not used") }

    deinit { link?.invalidate() }

    override func point(inside point: CGPoint, with event: UIEvent?) -> Bool {
        !field.isHidden && field.point(inside: convert(point, to: field), with: event)
    }

    func start() {
        guard link == nil else { return }
        isHidden = false
        seen = nil
        // This comes just before the change, and the next look just after it.
        toolWatch = tool?.objectWillChange.sink { [weak self] _ in self?.seen = nil }
        let link = CADisplayLink(target: Follower { [weak self] in self?.follow() }, selector: #selector(Follower.tick))
        link.add(to: .main, forMode: .common)
        self.link = link
    }

    func stop() {
        link?.invalidate()
        link = nil
        isHidden = true
        toolWatch = nil
        seen = nil
        accessibilityElements = nil
        endTyping()
    }

    // MARK: Following the page

    /// A box on a page in the coordinates of the screen.
    private func place(_ box: CGRect, _ index: Int, _ page: PDFPage) -> CGRect {
        let shift = tool?.shift(index) ?? .zero
        return convert(screen.pdfView.convert(box.offsetBy(dx: shift.x, dy: shift.y), from: page), from: screen.pdfView)
    }

    private func place(_ point: CGPoint, _ index: Int, _ page: PDFPage) -> CGPoint {
        let shift = tool?.shift(index) ?? .zero
        return convert(screen.pdfView.convert(CGPoint(x: point.x + shift.x, y: point.y + shift.y), from: page), from: screen.pdfView)
    }

    private func follow() {
        guard let tool, let document = screen.pdfView.document, document === screen.model.document else { return }
        let visible = screen.pdfView.visiblePages
        guard let first = visible.first, let last = visible.last else { return }
        func box(_ page: PDFPage) -> CGRect { convert(screen.pdfView.convert(page.bounds(for: .cropBox), from: page), from: screen.pdfView) }
        // Looking at every line sixty times in a second would be too much, so only when something has changed.
        let now = Seen(room: bounds.size, first: ObjectIdentifier(first), last: ObjectIdentifier(last), top: box(first), bottom: box(last), isDark: screen.model.dark)
        if now == seen, isStill { return }
        let pages = visible.map { (index: document.index(for: $0), page: $0) }
        if now == seen {
            isStill = true
            nameParts(pages, tool)
            return
        }
        seen = now
        isStill = false
        CATransaction.begin()
        CATransaction.setDisableActions(true)
        let path = CGMutablePath()
        if tool.typing == nil {
            for (index, page) in pages {
                for box in tool.lines(index).map(\.box) + tool.pictures(index).map(\.box) { path.addRect(place(box, index, page).insetBy(dx: -2, dy: -1)) }
            }
        }
        outline.path = path
        outline.strokeColor = UIColor.systemBlue.withAlphaComponent(0.6).cgColor
        chosen.path = tool.picture.flatMap { picture in
            pages.first { $0.index == picture.page }.map { CGPath(rect: place(picture.picture.box, picture.page, $0.page), transform: nil) }
        }
        chosen.strokeColor = UIColor.systemBlue.cgColor
        CATransaction.commit()
        showTyping(tool, document)
    }

    /// For VoiceOver, every line and picture is a button.
    private func nameParts(_ pages: [(index: Int, page: PDFPage)], _ tool: EditTool) {
        guard tool.typing == nil else { accessibilityElements = [field]; return }
        func part(_ name: String, _ box: CGRect, _ index: Int, _ page: PDFPage, _ action: @escaping () -> Void) -> UIAccessibilityElement {
            let part = EditPart(accessibilityContainer: self)
            part.accessibilityLabel = name
            part.accessibilityTraits = .button
            part.accessibilityFrameInContainerSpace = place(box, index, page)
            part.action = action
            return part
        }
        // The type has to be said. Without it, Swift makes one list for each page.
        let parts: [UIAccessibilityElement] = pages.flatMap { index, page -> [UIAccessibilityElement] in
            tool.lines(index).map { line in
                part(line.text.isEmpty ? String(localized: "Words that can't be read") : line.text, line.box, index, page) { tool.edit(line, page: index) }
            } + tool.pictures(index).map { picture in
                part(String(localized: "Picture"), picture.box, index, page) { tool.choose(picture, page: index) }
            }
        }
        accessibilityElements = parts
    }

    // MARK: Typing

    /// The person can still end the typing at any moment, because then the tool ends it first.
    private var keepsKeyboard: Bool { shownTyping != nil && tool?.typing != nil && screen.wasJustDrawnAgain }

    private func showTyping(_ tool: EditTool, _ document: PDFDocument) {
        guard let typing = tool.typing, let page = document.page(at: typing.page) else { return endTyping() }
        let isNew = shownTyping != typing.old.id
        if isNew {
            shownTyping = typing.old.id
            field.text = typing.now.text
            field.mayCopy = screen.model.mayCopy
            field.isHidden = false
            // Small letters are hard to hit and to read.
            let shown = typing.old.size * scale(of: page)
            if shown < 13 {
                screen.zoom(by: 17 / max(shown, 0.1))
                screen.pdfView.layoutDocumentView()
            }
        }
        layOut(typing, page)
        bar.show(typing, meets: tool.meets)
        guard isNew else { return }
        // It has to be in its place before the keyboard comes.
        field.inputAccessoryView = bar
        field.becomeFirstResponder()
        // Not only once everything stands still, because the keyboard takes its time.
        accessibilityElements = [field]
        let place = CGPoint(x: field.bounds.width * typing.cursor, y: field.bounds.midY)
        if let position = field.closestPosition(to: place) { field.selectedTextRange = field.textRange(from: position, to: position) }
        screen.setInsets()
        showCursor()
        UIAccessibility.post(notification: .screenChanged, argument: field)
    }

    private func scale(of page: PDFPage) -> CGFloat {
        let a = screen.pdfView.convert(CGPoint.zero, from: page), b = screen.pdfView.convert(CGPoint(x: 100, y: 0), from: page)
        return hypot(a.x - b.x, a.y - b.y) / 100
    }

    /// Puts the letters where the page will have them.
    private func layOut(_ typing: EditTool.Typing, _ page: PDFPage) {
        let line = typing.now, scale = scale(of: page), size = line.size * scale
        let font = line.face.font(size)
        if field.font?.fontName != font.fontName || abs((field.font?.pointSize ?? 0) - size) > 0.01 { field.font = font }
        let isDark = screen.model.dark
        // Dark pages turn all colours round.
        let ink = line.color.map { isDark ? 1 - $0 : $0 }
        let color = UIColor(red: ink[0], green: ink[1], blue: ink[2], alpha: 1)
        if field.textColor != color { field.textColor = color }
        field.backgroundColor = UIColor.systemBlue.withAlphaComponent(isDark ? 0.25 : 0.1)
        let leftwards = line.isLeftwards
        let side: NSTextAlignment = line.keepsEnd ? .right : .left, way: NSWritingDirection = leftwards ? .rightToLeft : .leftToRight
        if !line.text.isEmpty, field.baseWritingDirection(for: field.beginningOfDocument, in: .forward) != way,
           let all = field.textRange(from: field.beginningOfDocument, to: field.endOfDocument) { field.setBaseWritingDirection(way, for: all) }
        if field.textAlignment != side { field.textAlignment = side }
        // A little room for the cursor.
        let width = max(line.length * scale * 1.01 + 6, 24)
        field.transform = .identity
        field.bounds = CGRect(x: 0, y: 0, width: width, height: max(field.sizeThatFits(CGSize(width: 100_000, height: 100_000)).height, size))
        field.layoutManager.ensureLayout(for: field.textContainer)
        var base = font.ascender
        if field.layoutManager.numberOfGlyphs > 0 {
            base = field.layoutManager.lineFragmentRect(forGlyphAt: 0, effectiveRange: nil).minY + field.layoutManager.location(forGlyphAt: 0).y
        }
        underline.frame = CGRect(x: 0, y: field.bounds.height, width: width, height: 1.5)
        let hold = CGPoint(x: line.keepsEnd ? width : 0, y: base)
        let target = place(line.keepsEnd ? line.end : line.start, typing.page, page)
        let turn = CGAffineTransform(rotationAngle: CGFloat(page.rotation - line.turn) * .pi / 180)
        let away = CGPoint(x: hold.x - field.bounds.midX, y: hold.y - field.bounds.midY).applying(turn)
        field.center = CGPoint(x: target.x - away.x, y: target.y - away.y)
        field.transform = turn
    }

    /// The page follows the cursor.
    func showCursor() {
        guard !field.isHidden, let range = field.selectedTextRange else { return }
        let box = field.caretRect(for: range.end)
        guard !box.isNull, !box.isInfinite else { return }
        screen.scroll(to: field.convert(box, to: screen.view).insetBy(dx: -8, dy: -8))
    }

    private func endTyping() {
        guard shownTyping != nil else { return }
        shownTyping = nil
        field.isHidden = true
        field.resignFirstResponder()
        screen.setInsets()
        // For the keys that work without Command.
        if tool != nil, screen.view.window != nil, screen.model.isInFront { screen.becomeFirstResponder() }
    }

    private func plain(_ text: String) -> String { text.components(separatedBy: .newlines).joined(separator: " ") }

    func textViewDidChange(_ field: UITextView) {
        let isOpen = field.markedTextRange != nil
        tool?.write(plain(field.text), isOpen: isOpen)
        if !isOpen, let text = tool?.typing?.now.text, text != plain(field.text) {
            // The cursor stays in front of the same words.
            let after = field.selectedTextRange.map { field.offset(from: $0.end, to: field.endOfDocument) } ?? 0
            field.text = text
            if let place = field.position(from: field.endOfDocument, offset: -min(after, text.utf16.count)) { field.selectedTextRange = field.textRange(from: place, to: place) }
        }
        seen = nil
        follow()
        showCursor()
    }

    func textViewDidChangeSelection(_ field: UITextView) { if shownTyping != nil { showCursor() } }

    func textView(_ field: UITextView, shouldChangeTextIn range: NSRange, replacementText text: String) -> Bool {
        if text == "\n" {
            finish()
            return false
        }
        // Refused here, the field can still take back what was typed before.
        if field.markedTextRange == nil, !text.isEmpty, let tool, let place = Range(range, in: field.text),
           !tool.hasRoom(for: plain(field.text.replacingCharacters(in: place, with: text))) { return false }
        guard text.rangeOfCharacter(from: .newlines) != nil, let start = field.position(from: field.beginningOfDocument, offset: range.location),
              let end = field.position(from: start, offset: range.length), let place = field.textRange(from: start, to: end) else { return true }
        // Pasted words come in one line.
        field.replace(place, withText: plain(text))
        textViewDidChange(field)
        return false
    }

    /// Also when the person hides the keyboard, or another part of the app takes it.
    func textViewDidEndEditing(_ field: UITextView) {
        guard shownTyping != nil else { return }
        guard keepsKeyboard else { return finish() }
        DispatchQueue.main.async { [weak self] in
            guard let self, self.shownTyping != nil, !self.field.isFirstResponder else { return }
            if !self.field.becomeFirstResponder() { self.finish() }
        }
    }

    func finish() { tool?.finishTyping() }
    func delete() { tool?.deleteLine() }
    func set(face: TextFace) { tool?.set(face: face) }
    func set(size: CGFloat) { tool?.set(size: size) }
}

/// Doesn't give away the words of a PDF whose owner doesn't allow copying.
private final class LineField: UITextView {
    var mayCopy = true { didSet { textDragInteraction?.isEnabled = mayCopy } }

    override func canPerformAction(_ action: Selector, withSender sender: Any?) -> Bool {
        let harmless = [#selector(paste(_:)), #selector(select(_:)), #selector(selectAll(_:)), #selector(delete(_:))]
        return (mayCopy || harmless.contains(action)) && super.canPerformAction(action, withSender: sender)
    }
}

private final class EditPart: UIAccessibilityElement {
    var action: () -> Void = {}
    override func accessibilityActivate() -> Bool {
        action()
        return true
    }
}

/// The choices above the keyboard. Made with UIKit, because that is what the keyboard carries along.
final class EditBar: UIInputView {
    private unowned let overlay: EditOverlay
    private let hint = UILabel()
    private let plain = UIButton(type: .system), serif = UIButton(type: .system), bold = UIButton(type: .system), size = UIButton(type: .system)
    private var face = TextFace()
    private var shownSize = -1
    private var lastWarning: String?

    init(overlay: EditOverlay) {
        self.overlay = overlay
        super.init(frame: CGRect(x: 0, y: 0, width: 320, height: 76), inputViewStyle: .keyboard)
        allowsSelfSizing = false
        // New versions of iOS let the page shine through, which makes the names hard to read.
        backgroundColor = .secondarySystemBackground
        autoresizingMask = .flexibleWidth
        hint.font = .preferredFont(forTextStyle: .caption1)
        hint.textColor = .secondaryLabel
        hint.textAlignment = .center
        hint.adjustsFontSizeToFitWidth = true
        hint.minimumScaleFactor = 0.7

        set(plain, String(localized: "Plain")) { [unowned self] in change { $0.isSerif = false } }
        set(serif, String(localized: "Serif")) { [unowned self] in change { $0.isSerif = true } }
        set(bold, String(localized: "Bold")) { [unowned self] in change { $0.isBold.toggle() } }
        size.showsMenuAsPrimaryAction = true
        let bin = icon("trash", String(localized: "Delete")) { [unowned overlay] in overlay.delete() }
        let tick = icon("checkmark", String(localized: "Done typing")) { [unowned overlay] in overlay.finish() }
        let space = UIView()
        space.setContentHuggingPriority(.init(1), for: .horizontal)
        let row = UIStackView(arrangedSubviews: [plain, serif, bold, size, space, bin, tick])
        row.spacing = 6
        row.alignment = .center
        let all = UIStackView(arrangedSubviews: [hint, row])
        all.axis = .vertical
        all.translatesAutoresizingMaskIntoConstraints = false
        addSubview(all)
        NSLayoutConstraint.activate([
            all.leadingAnchor.constraint(equalTo: safeAreaLayoutGuide.leadingAnchor, constant: 12),
            all.trailingAnchor.constraint(equalTo: safeAreaLayoutGuide.trailingAnchor, constant: -8),
            all.topAnchor.constraint(equalTo: topAnchor, constant: 6),
            row.heightAnchor.constraint(equalToConstant: 48),
        ])
        maximumContentSizeCategory = .extraExtraLarge
    }

    @available(*, unavailable)
    required init?(coder: NSCoder) { fatalError("Not used") }

    private func set(_ button: UIButton, _ name: String, _ action: @escaping () -> Void) {
        button.configuration = look(name, isOn: false)
        button.addAction(UIAction { _ in action() }, for: .touchUpInside)
    }

    private func look(_ name: String, isOn: Bool) -> UIButton.Configuration {
        var look: UIButton.Configuration = isOn ? .tinted() : .bordered()
        look.title = name
        look.contentInsets = NSDirectionalEdgeInsets(top: 8, leading: 10, bottom: 8, trailing: 10)
        if !isOn { look.baseForegroundColor = .label }
        return look
    }

    private func icon(_ symbol: String, _ name: String, _ action: @escaping () -> Void) -> UIButton {
        let button = UIButton(type: .system, primaryAction: UIAction(image: UIImage(systemName: symbol)) { _ in action() })
        button.accessibilityLabel = name
        button.widthAnchor.constraint(equalToConstant: 44).isActive = true
        button.heightAnchor.constraint(equalToConstant: 44).isActive = true
        return button
    }

    static func warning(_ meets: EditLine.Meets, isFull: Bool) -> String? {
        switch meets {
        case .edgeOfColumn: return String(localized: "This line runs into the next column or out of its box")
        case .nextColumn: return String(localized: "The line has reached the next column, so its letters get smaller")
        case .nothing: return isFull ? String(localized: "The line is full, so its letters get smaller") : nil
        }
    }

    private func change(_ work: (inout TextFace) -> Void) {
        var new = face
        work(&new)
        overlay.set(face: new)
    }

    func show(_ typing: EditTool.Typing, meets: EditLine.Meets) {
        face = typing.now.face
        for (button, name, isOn) in [(plain, String(localized: "Plain"), !face.isSerif), (serif, String(localized: "Serif"), face.isSerif), (bold, String(localized: "Bold"), face.isBold)] {
            button.configuration = look(name, isOn: isOn)
            button.accessibilityTraits = isOn ? [.button, .selected] : .button
        }
        let warning = EditBar.warning(meets, isFull: typing.now.isFull)
        hint.attributedText = warning.map { text in
            let sign = NSTextAttachment()
            sign.image = meets == .nothing ? nil : UIImage(systemName: "exclamationmark.triangle", withConfiguration: UIImage.SymbolConfiguration(font: hint.font))?
                .withTintColor(UIColor(named: "WarningColor") ?? .label)
            let all = sign.image == nil ? NSMutableAttributedString() : NSMutableAttributedString(attachment: sign)
            all.append(NSAttributedString(string: (sign.image == nil ? "" : " ") + text))
            return all
        } ?? NSAttributedString(string: typing.old.text.isEmpty
            ? String(localized: "The file doesn't say which letters these are. Type the line again, or delete it.") : String(localized: "Tap beside the line when you are done"))
        hint.textColor = warning == nil || meets == .nothing ? .secondaryLabel : .label
        hint.accessibilityLabel = warning ?? hint.text
        if let warning, warning != lastWarning { UIAccessibility.post(notification: .announcement, argument: warning) }
        lastWarning = warning
        let points = Int(typing.now.size.rounded())
        guard points != shownSize else { return }
        shownSize = points
        size.configuration = look("\(points)", isOn: false)
        size.accessibilityLabel = String(localized: "Size of the letters")
        size.accessibilityValue = "\(points)"
        let choices = Set([6, 8, 9, 10, 11, 12, 14, 16, 18, 24, 32, 48, 72] + [Int(typing.old.wanted.rounded())]).sorted()
        size.menu = UIMenu(children: choices.map { choice in
            UIAction(title: "\(choice)", state: choice == points ? .on : .off) { [weak overlay] _ in overlay?.set(size: CGFloat(choice)) }
        })
    }
}
