import PDFKit
import SwiftUI

/// Apple's PDF view, with the app's own gestures for tools on top.
final class PDFScreen: UIViewController, UIGestureRecognizerDelegate, PDFViewDelegate {
    let model: ReaderModel
    let pdfView = MarkablePDFView()
    private let overlay = Overlay()
    private lazy var editOverlay = EditOverlay(screen: self)
    private(set) lazy var fieldDetails = FieldDetails(screen: self)
    private let liveStroke = CAShapeLayer()
    private lazy var tap = UITapGestureRecognizer(target: self, action: #selector(tapped))
    private lazy var drag = UIPanGestureRecognizer(target: self, action: #selector(dragged))
    private var link: CADisplayLink?
    private var strokePage: PDFPage?
    private var stroke: [CGPoint] = []
    private var firstLayout = true
    private var shownLayout: PageLayout?
    private var redrawing = false
    private var drawnAgainAt = Date.distantPast
    /// PDFKit takes the keyboard from other views when it gets its pages again, also a moment later.
    var wasJustDrawnAgain: Bool { redrawing || Date().timeIntervalSince(drawnAgainAt) < 0.5 }
    private var width: CGFloat = 0

    init(model: ReaderModel) {
        self.model = model
        super.init(nibName: nil, bundle: nil)
    }

    @available(*, unavailable)
    required init?(coder: NSCoder) { fatalError("Not used") }

    deinit { link?.invalidate() }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .secondarySystemBackground
        _ = fieldDetails
        pdfView.backgroundColor = .secondarySystemBackground
        pdfView.frame = view.bounds
        pdfView.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        pdfView.pageShadowsEnabled = true
        // Pages follow each other from left to right, whatever the language of the app.
        pdfView.semanticContentAttribute = .forceLeftToRight
        pdfView.accessibilityIdentifier = "pages"
        pdfView.markSelection = { [weak self] style in self?.markSelection(style) }
        pdfView.delegate = self
        view.addSubview(pdfView)

        overlay.frame = view.bounds
        overlay.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        overlay.changed = { [weak self] frame in self?.finishMoving(to: frame) }
        overlay.edit = { [weak self] in
            if let item = self?.model.selected, item.content.isText { self?.model.sheet = .editText(item) }
        }
        overlay.actions = { [weak self] in self?.itemActions() ?? [] }
        overlay.larger = { [weak self] in self?.model.resizeSelected(by: 1.15) }
        overlay.smaller = { [weak self] in self?.model.resizeSelected(by: 0.87) }
        view.addSubview(overlay)

        editOverlay.frame = view.bounds
        editOverlay.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        view.addSubview(editOverlay)

        liveStroke.fillColor = nil
        liveStroke.lineCap = .round
        liveStroke.lineJoin = .round
        view.layer.addSublayer(liveStroke)

        tap.delegate = self
        drag.delegate = self
        drag.maximumNumberOfTouches = 1
        drag.isEnabled = false
        pdfView.addGestureRecognizer(tap)
        pdfView.addGestureRecognizer(drag)

        NotificationCenter.default.addObserver(self, selector: #selector(pageChanged), name: .PDFViewPageChanged, object: pdfView)
        NotificationCenter.default.addObserver(self, selector: #selector(keyboardMoves), name: UIResponder.keyboardWillChangeFrameNotification, object: nil)
        NotificationCenter.default.addObserver(self, selector: #selector(voiceOverChanged), name: UIAccessibility.voiceOverStatusDidChangeNotification, object: nil)
        model.screen = self
        showDocument()
        applyMode()
    }

    override func viewDidLayoutSubviews() {
        super.viewDidLayoutSubviews()
        if firstLayout, view.bounds.width > 0 {
            firstLayout = false
            fit()
            let start = model.pageIndex
            DispatchQueue.main.async { [weak self] in
                guard let self, let page = self.model.document.page(at: start) else { return }
                if start > 0 { self.show(page) }
            }
        } else if view.bounds.width != width {
            // The device was turned, or a panel opened or closed.
            setLimits()
        }
        width = view.bounds.width
    }

    /// With VoiceOver, hidden bars would be hard to find again.
    @objc private func voiceOverChanged() { if UIAccessibility.isVoiceOverRunning { model.barsShown = true } }

    override func viewDidDisappear(_ animated: Bool) {
        super.viewDidDisappear(animated)
        link?.invalidate()
        link = nil
        editOverlay.stop()
    }

    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
        if model.mode == .edit { editOverlay.start() }
        selectionChanged()
    }

    // MARK: Showing

    /// `keepsPlace`: for a new version in which every page has the size that it had.
    func showDocument(keepsPlace: Bool = false) {
        let page = model.pageIndex
        if keepsPlace, !firstLayout, let page = model.document.page(at: page) {
            reload(model.document, at: page)
            return selectionChanged()
        }
        pdfView.document = model.document
        shownLayout = nil
        applyLayout()
        if !firstLayout, let page = model.document.page(at: page) {
            show(page)
            // PDFKit lays the pages out again a moment later, which can move them when their sizes changed.
            DispatchQueue.main.async { [weak self] in if let self, page.document === self.model.document { self.show(page) } }
        }
        selectionChanged()
    }

    /// One page at a time needs a page turner, which has no room for tools. So tools always scroll.
    func applyLayout() {
        let page = model.document.page(at: model.pageIndex)
        let layout = model.mode == .reading ? model.layout : .continuous
        // A tool that opens or closes must not move or zoom the page.
        guard layout != shownLayout else { return setTouches() }
        shownLayout = layout
        let turner = layout == .single
        if pdfView.isUsingPageViewController != turner { pdfView.usePageViewController(turner, withViewOptions: nil) }
        switch layout {
        case .continuous: pdfView.displayMode = .singlePageContinuous
        case .single: pdfView.displayMode = .singlePage
        case .two: pdfView.displayMode = .twoUpContinuous
        }
        pdfView.displayDirection = layout == .single ? .horizontal : .vertical
        fit()
        if let page { show(page) }
        setTouches()
    }

    private func fit() {
        pdfView.autoScales = true
        setLimits()
        let size = pdfView.scaleFactorForSizeToFit
        guard size > 0 else { return }
        pdfView.scaleFactor = size
        pdfView.autoScales = true
    }

    private func setLimits() {
        let fits = pdfView.autoScales, size = pdfView.scaleFactorForSizeToFit
        guard size > 0 else { return }
        pdfView.minScaleFactor = size * 0.75
        pdfView.maxScaleFactor = max(size * 8, 5)
        if fits { pdfView.autoScales = true }
    }

    /// Without a number, the page fills the width again.
    func zoom(by factor: CGFloat?) {
        guard let factor else { return fit() }
        pdfView.autoScales = false
        pdfView.scaleFactor = min(pdfView.maxScaleFactor, max(pdfView.minScaleFactor, pdfView.scaleFactor * factor))
    }

    private var scroller: UIScrollView? {
        func find(_ view: UIView) -> UIScrollView? {
            for part in view.subviews { if let found = part as? UIScrollView ?? find(part) { return found } }
            return nil
        }
        return find(pdfView)
    }

    /// Shows a page from its top. PDFKit's own way can stop half a page away when the pages differ in size.
    func show(_ page: PDFPage) {
        pdfView.go(to: page)
        model.pageChanged(to: model.document.index(for: page))
        guard !pdfView.isUsingPageViewController, let scroller else { return }
        pdfView.layoutDocumentView()
        let top = pdfView.convert(page.bounds(for: pdfView.displayBox), from: page).minY
        // The part that lies under the top bar.
        let hidden = scroller.adjustedContentInset.top
        let lowest = scroller.contentSize.height + scroller.adjustedContentInset.bottom - scroller.bounds.height
        let y = min(scroller.contentOffset.y + top - hidden, lowest)
        scroller.setContentOffset(CGPoint(x: scroller.contentOffset.x, y: max(y, -hidden)), animated: false)
    }

    func redraw() {
        // Pages that were drawn already are kept, so show them again from the start.
        if let page = pdfView.currentPage, let document = pdfView.document { reload(document, at: page) }
    }

    private func reload(_ document: PDFDocument, at page: PDFPage) {
        let scale = pdfView.scaleFactor, fits = pdfView.autoScales, place = scroller?.contentOffset
        redrawing = true
        defer { (redrawing, drawnAgainAt) = (false, Date()) }
        pdfView.document = nil
        pdfView.document = document
        if fits { pdfView.autoScales = true } else { pdfView.scaleFactor = scale }
        pdfView.layoutDocumentView()
        if pdfView.isUsingPageViewController { pdfView.go(to: page) } else if let place { scroller?.setContentOffset(place, animated: false) }
        setTouches()
    }

    /// Draws one page again. A note that comes and goes is what makes PDFKit do it. Should a new iOS see through that,
    /// everything is drawn again.
    func redraw(_ page: DarkPage) {
        let mark = PDFAnnotation(bounds: CGRect(origin: page.bounds(for: .cropBox).origin, size: CGSize(width: 1, height: 1)), forType: .square, withProperties: nil)
        mark.color = .clear
        model.waitForDraft()
        drawnAgainAt = Date()
        page.addAnnotation(mark)
        page.removeAnnotation(mark)
        pdfView.annotationsChanged(on: page)
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.4) { [weak self] in
            guard let self, page.document === self.pdfView.document, self.pdfView.visiblePages.contains(page), !page.isUpToDate else { return }
            self.redraw()
        }
    }

    @objc private func pageChanged() {
        guard let page = pdfView.currentPage, page.document === model.document, !firstLayout, !redrawing else { return }
        model.pageChanged(to: model.document.index(for: page))
    }

    // MARK: Tools

    func applyMode() {
        applyLayout()
        drag.isEnabled = model.mode == .highlight || model.mode == .draw
        pdfView.clearSelection()
        if model.mode == .edit { editOverlay.start() } else { editOverlay.stop() }
        takeKeys()
    }

    // MARK: Keys without Command

    override var canBecomeFirstResponder: Bool { true }

    /// Keys only reach this screen while no text box has them. Call it when a tool opens or an item is chosen.
    private func takeKeys() {
        if model.mode == .reading { resignFirstResponder() } else if viewIfLoaded?.window != nil, model.isInFront { becomeFirstResponder() }
    }

    override var keyCommands: [UIKeyCommand]? {
        guard model.mode != .reading, model.isInFront else { return nil }
        func key(_ input: String, _ name: String) -> UIKeyCommand {
            let command = UIKeyCommand(title: name, action: #selector(pressed), input: input)
            command.wantsPriorityOverSystemBehavior = true
            return command
        }
        let close = key(UIKeyCommand.inputEscape, String(localized: "Close"))
        guard model.selected != nil else {
            guard model.editTool?.picture != nil else { return [close] }
            return [close, key(UIKeyCommand.inputDelete, String(localized: "Delete")), key("\u{8}", String(localized: "Delete"))]
        }
        return [
            close, key(UIKeyCommand.inputDelete, String(localized: "Delete")), key("\u{8}", String(localized: "Delete")),
            key(UIKeyCommand.inputUpArrow, String(localized: "Move up")), key(UIKeyCommand.inputDownArrow, String(localized: "Move down")),
            key(UIKeyCommand.inputLeftArrow, String(localized: "Move left")), key(UIKeyCommand.inputRightArrow, String(localized: "Move right")),
        ]
    }

    @objc private func pressed(_ command: UIKeyCommand) {
        switch command.input {
        case UIKeyCommand.inputEscape: model.closeTool()
        case UIKeyCommand.inputUpArrow: model.nudgeSelected(right: 0, up: 2)
        case UIKeyCommand.inputDownArrow: model.nudgeSelected(right: 0, up: -2)
        case UIKeyCommand.inputLeftArrow: model.nudgeSelected(right: -2, up: 0)
        case UIKeyCommand.inputRightArrow: model.nudgeSelected(right: 2, up: 0)
        default: if let item = model.selected { model.remove(item) } else { model.editTool?.deletePicture() }
        }
    }

    /// While drawing or highlighting, one finger marks and two fingers scroll. With a Pencil, the Pencil
    /// marks and one finger scrolls.
    func setTouches() {
        let marking = model.mode == .highlight || model.mode == .draw
        let finger = NSNumber(value: UITouch.TouchType.direct.rawValue)
        let pencil = NSNumber(value: UITouch.TouchType.pencil.rawValue), pointer = NSNumber(value: UITouch.TouchType.indirectPointer.rawValue)
        drag.allowedTouchTypes = model.pencilOnly ? [pencil, pointer] : [finger, pencil, pointer]
        func visit(_ view: UIView) {
            if let scroll = view as? UIScrollView {
                scroll.panGestureRecognizer.minimumNumberOfTouches = marking && !model.pencilOnly ? 2 : 1
                // Otherwise the page would move along with the Pencil.
                scroll.panGestureRecognizer.allowedTouchTypes = marking && model.pencilOnly ? [finger] : [finger, pencil, pointer]
            }
            view.subviews.forEach(visit)
        }
        visit(pdfView)
    }

    private func spot(_ gesture: UIGestureRecognizer, nearest: Bool = false) -> Spot? {
        let place = gesture.location(in: pdfView)
        guard let page = pdfView.page(for: place, nearest: nearest) else { return nil }
        return Spot(page: page, point: pdfView.convert(place, to: page))
    }

    @objc private func tapped() {
        guard let spot = spot(tap) else {
            model.editTool?.finishTyping()
            if model.selected != nil { model.deselect() } else if model.mode == .reading { model.barsShown = UIAccessibility.isVoiceOverRunning || !model.barsShown }
            return
        }
        let hit = spot.page.annotation(at: spot.point)
        let isFieldOrLink = hit?.type == "Widget" || hit?.type == "Link"
        let comment = hit.flatMap { Comments.isComment($0) && !($0 is PlacedItem) ? $0 : nil }

        switch model.mode {
        case .reading:
            // The first tap only ends the typing of the name.
            if model.renaming { view.window?.endEditing(true); return }
            if hit?.type == "Widget" { model.editingEnded() }
            if isFieldOrLink || pdfView.currentSelection != nil { return }
            if let comment, let entry = model.entry(for: comment) { model.sheet = .comment(entry); return }
            if UIAccessibility.isVoiceOverRunning { model.barsShown = true } else { model.barsShown.toggle() }
        case .comment:
            if let comment, let entry = model.entry(for: comment) { model.sheet = .comment(entry) } else { model.sheet = .newNote(spot) }
        case .highlight:
            if let comment, let entry = model.entry(for: comment) { model.sheet = .comment(entry) }
        case .draw:
            if model.rubbing { model.rub(at: spot.point, on: spot.page) }
        case .edit: model.editTool?.tap(spot)
        case .text, .fill:
            let item = spot.page.annotations.reversed()
                .first { ($0 as? PlacedItem) != nil && $0.bounds.insetBy(dx: -6, dy: -6).contains(spot.point) } as? PlacedItem
            if let item {
                model.select(item)
            } else if model.selected != nil {
                model.deselect()
            } else if hit?.type == "Widget", model.mode == .fill {
                model.editingEnded()
            } else {
                view.endEditing(true)
                model.placeWithTool(at: spot)
            }
        }
    }

    @objc private func dragged() {
        switch model.mode {
        case .highlight: highlightDrag()
        case .draw: model.rubbing ? rubDrag() : drawDrag()
        default: break
        }
    }

    private func highlightDrag() {
        guard let now = spot(drag, nearest: true) else { return }
        switch drag.state {
        case .began:
            // The drag starts a little late, so go back to where the finger went down.
            let moved = drag.translation(in: pdfView), place = drag.location(in: pdfView)
            let start = CGPoint(x: place.x - moved.x, y: place.y - moved.y)
            strokePage = pdfView.page(for: start, nearest: true)
            stroke = [strokePage.map { pdfView.convert(start, to: $0) } ?? now.point]
        case .changed, .ended:
            guard let page = strokePage, let start = stroke.first else { return }
            let selection = model.document.selection(from: page, at: start, to: now.page, at: now.point)
            let hasWords = !(selection?.string ?? "").trimmingCharacters(in: .whitespacesAndNewlines).isEmpty
            if drag.state == .ended {
                pdfView.highlightedSelections = nil
                if let selection, hasWords { model.mark(selection) } else { model.toast = String(localized: "Drag over words to mark them") }
                strokePage = nil
            } else {
                selection?.color = model.markupColor.color.withAlphaComponent(0.4)
                pdfView.highlightedSelections = hasWords ? selection.map { [$0] } : nil
            }
        default:
            pdfView.highlightedSelections = nil
            strokePage = nil
        }
    }

    private func drawDrag() {
        let place = drag.location(in: view)
        switch drag.state {
        case .began:
            let moved = drag.translation(in: view)
            let start = CGPoint(x: place.x - moved.x, y: place.y - moved.y)
            strokePage = pdfView.page(for: view.convert(start, to: pdfView), nearest: true)
            stroke = strokePage.map { page in [start, place].map { onPage($0, page) } } ?? []
            liveStroke.strokeColor = model.penColor.color.cgColor
            liveStroke.lineWidth = model.penWidth * pdfView.scaleFactor
        case .changed:
            if let page = strokePage { stroke.append(onPage(place, page)) }
        case .ended:
            if let page = strokePage {
                let room = page.bounds(for: .cropBox)
                let points = stroke.map { CGPoint(x: min(max($0.x, room.minX), room.maxX), y: min(max($0.y, room.minY), room.maxY)) }
                model.addDrawing(points, on: page)
            }
            // Leave the line in sight until PDFKit has drawn its own.
            let path = liveStroke.path
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.25) { [weak self] in
                if self?.liveStroke.path === path { self?.liveStroke.path = nil }
            }
            strokePage = nil
            stroke = []
            return
        default:
            liveStroke.path = nil
            strokePage = nil
            stroke = []
            return
        }
        CATransaction.begin()
        CATransaction.setDisableActions(true)
        // A finger can scroll the page while the Pencil draws, so the line is kept in places on the page.
        liveStroke.path = strokePage.map { page in Comments.smooth(stroke.map { view.convert(pdfView.convert($0, from: page), from: pdfView) }).cgPath }
        CATransaction.commit()
    }

    private func onPage(_ point: CGPoint, _ page: PDFPage) -> CGPoint { pdfView.convert(view.convert(point, to: pdfView), to: page) }

    /// While a line is drawn or an item is dragged, nothing slow may start.
    var isTouched: Bool { [.began, .changed].contains(drag.state) || overlay.moving }

    private func rubDrag() {
        guard drag.state == .began || drag.state == .changed, let spot = spot(drag) else { return }
        model.rub(at: spot.point, on: spot.page)
    }

    private func markSelection(_ style: MarkupStyle) {
        guard let selection = pdfView.currentSelection else { return }
        guard model.mayComment else { model.message = PDFProblem.restricted.errorDescription; return }
        let before = model.markup
        model.markup = style
        model.mark(selection)
        model.markup = before
        pdfView.clearSelection()
    }

    // MARK: The chosen item

    func selectionChanged() {
        link?.invalidate()
        link = nil
        guard let item = model.selected, item.page != nil else { overlay.clear(); return }
        overlay.show(item, frame: frame(of: item), place: place(of: item))
        takeKeys()
        // Follows the page while it scrolls and zooms.
        let link = CADisplayLink(target: Follower { [weak self] in self?.follow() }, selector: #selector(Follower.tick))
        link.add(to: .main, forMode: .common)
        self.link = link
    }

    /// Where an item is, in words for VoiceOver.
    private func place(of item: PlacedItem) -> String {
        guard let place = item.page?.shownPlace(item) else { return "" }
        let across = Int((place.x * 100).rounded()), down = Int((place.y * 100).rounded())
        return String(localized: "\(across) percent across, \(down) percent down the page")
    }

    /// What people can do with the chosen item without dragging.
    private func itemActions() -> [UIAccessibilityCustomAction] {
        guard let item = model.selected else { return [] }
        func action(_ name: String, _ work: @escaping (ReaderModel) -> Void) -> UIAccessibilityCustomAction {
            UIAccessibilityCustomAction(name: name) { [weak self] _ in
                guard let self else { return false }
                work(self.model)
                if let item = self.model.selected { UIAccessibility.post(notification: .announcement, argument: self.place(of: item)) }
                return true
            }
        }
        let step: CGFloat = 12
        var actions = [
            action(String(localized: "Move up")) { $0.nudgeSelected(right: 0, up: step) },
            action(String(localized: "Move down")) { $0.nudgeSelected(right: 0, up: -step) },
            action(String(localized: "Move left")) { $0.nudgeSelected(right: -step, up: 0) },
            action(String(localized: "Move right")) { $0.nudgeSelected(right: step, up: 0) },
        ]
        if item.content.isText { actions.append(action(String(localized: "Change the words")) { $0.sheet = .editText(item) }) }
        actions.append(action(String(localized: "Delete")) { $0.remove(item) })
        return actions
    }

    private func follow() {
        guard let item = model.selected, item.page != nil else { return }
        overlay.follow(frame(of: item))
    }

    private func frame(of item: PlacedItem) -> CGRect {
        guard let page = item.page else { return .zero }
        return view.convert(pdfView.convert(item.bounds, from: page), from: pdfView)
    }

    private func finishMoving(to frame: CGRect) {
        guard let item = model.selected, let page = item.page else { return }
        let box = pdfView.convert(view.convert(frame, to: pdfView), to: page)
        var size: CGFloat?
        if case .text(let text) = item.content {
            let old = PlacedItem.upright(item.bounds.size, turn: item.turn).width, new = PlacedItem.upright(box.size, turn: item.turn).width
            if abs(new - old) > 0.5 {
                // Text keeps its shape: a wider box means larger letters.
                let points = min(144, max(5, item.fontSize * new / max(old, 1)))
                size = points
                let fitted = item.box(for: text, fontSize: points, on: page)
                let place = CGRect(x: box.midX - fitted.width / 2, y: box.midY - fitted.height / 2, width: fitted.width, height: fitted.height)
                model.move(item, to: page.keepInside(place), fontSize: size)
                return
            }
        }
        model.move(item, to: page.keepInside(box))
        selectionChanged()
    }

    // MARK: Room for the keyboard

    /// The room that the app's bars take.
    var barInsets = UIEdgeInsets.zero { didSet { if barInsets != oldValue { setInsets() } } }
    private var keyboardFrame = CGRect.null

    @objc private func keyboardMoves(_ note: Notification) {
        guard let frame = note.userInfo?[UIResponder.keyboardFrameEndUserInfoKey] as? CGRect else { return }
        keyboardFrame = frame
        setInsets()
    }

    /// On an iPad the keyboard can float, or stand in the middle of the screen. The page goes on below such a one.
    static func isDocked(_ keyboard: CGRect, on screen: CGRect) -> Bool {
        !keyboard.isNull && keyboard.height > 0 && keyboard.maxY >= screen.maxY - 1 && keyboard.width > screen.width * 0.75
    }

    /// Only typing on the page itself needs the page to end above the keyboard.
    func setInsets() {
        var insets = barInsets
        if model.editTool?.typing != nil, let window = view.window, Self.isDocked(keyboardFrame, on: window.screen.bounds) {
            let top = view.convert(window.convert(keyboardFrame, from: window.screen.coordinateSpace), from: window).minY
            insets.bottom = max(insets.bottom, view.bounds.maxY - top - window.safeAreaInsets.bottom)
        }
        guard additionalSafeAreaInsets != insets else { return }
        additionalSafeAreaInsets = insets
        view.layoutIfNeeded()
        editOverlay.showCursor()
    }

    /// Scrolls as little as needed to bring a place on the screen in sight.
    func scroll(to box: CGRect) {
        guard let scroller, view.bounds.width > 0 else { return }
        let room = view.bounds.inset(by: view.safeAreaInsets).insetBy(dx: 16, dy: 12)
        guard room.width > 40, room.height > 20 else { return }
        var move = CGPoint.zero
        if box.minX < room.minX { move.x = box.minX - room.minX } else if box.maxX > room.maxX { move.x = box.maxX - room.maxX }
        if box.minY < room.minY { move.y = box.minY - room.minY } else if box.maxY > room.maxY { move.y = box.maxY - room.maxY }
        guard move != .zero else { return }
        let insets = scroller.adjustedContentInset, size = scroller.contentSize
        let most = CGPoint(x: size.width + insets.right - scroller.bounds.width, y: size.height + insets.bottom - scroller.bounds.height)
        let x = max(min(scroller.contentOffset.x + move.x, most.x), min(-insets.left, scroller.contentOffset.x))
        let y = max(min(scroller.contentOffset.y + move.y, most.y), min(-insets.top, scroller.contentOffset.y))
        scroller.setContentOffset(CGPoint(x: x, y: y), animated: false)
    }

    // MARK: Gestures side by side

    func gestureRecognizer(_ gesture: UIGestureRecognizer, shouldReceive touch: UITouch) -> Bool {
        if gesture === drag, touch.type == .pencil {
            // After this stroke, so that the change doesn't break it off.
            DispatchQueue.main.async { [weak self] in self?.model.pencilSeen() }
        }
        return true
    }

    /// Form fields and links work while reading and filling in. For the other tools they are part of the page.
    private func keepsTap(from other: UIGestureRecognizer) -> Bool { 
        model.mode != .reading && model.mode != .fill && (other as? UITapGestureRecognizer)?.numberOfTapsRequired == 1
    }

    func gestureRecognizer(_ gesture: UIGestureRecognizer, shouldRecognizeSimultaneouslyWith other: UIGestureRecognizer) -> Bool {
        gesture === tap && !keepsTap(from: other)
    }

    func gestureRecognizer(_ gesture: UIGestureRecognizer, shouldBeRequiredToFailBy other: UIGestureRecognizer) -> Bool {
        gesture === tap && keepsTap(from: other)
    }

    func gestureRecognizer(_ gesture: UIGestureRecognizer, shouldRequireFailureOf other: UIGestureRecognizer) -> Bool {
        guard gesture === tap, model.mode == .reading, let other = other as? UITapGestureRecognizer else { return false }
        return other.numberOfTapsRequired > 1
    }

    // MARK: Links

    /// Without this, PDFKit opens every address at once. Anyone can put any address behind any words.
    func pdfViewWillClick(onLink sender: PDFView, with url: URL) {
        guard model.mode == .reading else { return }
        if PDFScreen.mayOpen(url) { model.askToOpen = url } else { model.message = String(localized: "This kind of link can't be opened here.") }
    }

    static func mayOpen(_ url: URL) -> Bool { ["http", "https", "mailto"].contains(url.scheme?.lowercased() ?? "") }

    /// The address as a question shows it, where nobody has room for a very long one.
    ///
    /// What stands before the real site can look like another one, as in `https://www.bank.example@evil.example` or
    /// `https://www.bank.example.evil.example`. So the first part is left out, and a long name of a site keeps its end.
    static func shown(_ url: URL) -> String {
        var address = Substring(url.absoluteString)
        if let scheme = address.range(of: "://") {
            let site = address[scheme.upperBound...].prefix { !"/?#".contains($0) }, name = site.split(separator: "@", omittingEmptySubsequences: false).last ?? site
            address = address[..<scheme.upperBound] + (name.count > 40 ? "…" + name.suffix(40) : name) + address[site.endIndex...].prefix(300)
        }
        return address.count > 300 ? address.prefix(299) + "…" : String(address)
    }
}

/// Keeps the display link from holding on to the screen.
final class Follower: NSObject {
    let work: () -> Void
    init(_ work: @escaping () -> Void) { self.work = work }
    @objc func tick() { work() }
}

/// Adds the marks to the menu that opens when words are chosen.
final class MarkablePDFView: PDFView {
    var markSelection: ((MarkupStyle) -> Void)?

    override func buildMenu(with builder: UIMenuBuilder) {
        super.buildMenu(with: builder)
        guard builder.system == .context, currentSelection != nil else { return }
        let actions = MarkupStyle.allCases.map { style in
            UIAction(title: style.name, image: UIImage(systemName: style.symbol)) { [weak self] _ in self?.markSelection?(style) }
        }
        builder.insertChild(UIMenu(options: .displayInline, children: actions), atStartOfMenu: .root)
    }
}

/// The frame around the chosen item. Drag it to move the item, or its corner to
/// change the size. Touches anywhere else go to the pages below.
private final class Overlay: UIView {
    var changed: ((CGRect) -> Void)?
    var edit: (() -> Void)?
    var actions: () -> [UIAccessibilityCustomAction] = { [] }
    var larger: (() -> Void)? { didSet { box.larger = larger } }
    var smaller: (() -> Void)? { didSet { box.smaller = smaller } }
    private let box = ItemBox()
    private let corner = UIView()
    private(set) var moving = false
    private var start = CGRect.zero

    override init(frame: CGRect) {
        super.init(frame: frame)
        box.layer.borderWidth = 1.5
        box.isHidden = true
        box.backgroundColor = .clear
        box.isAccessibilityElement = true
        box.accessibilityIdentifier = "chosen-item"
        box.accessibilityTraits = .adjustable
        box.accessibilityHint = String(localized: "Swipe up or down to change the size. The actions menu moves it.")
        corner.frame.size = CGSize(width: 20, height: 20)
        corner.layer.cornerRadius = 10
        corner.layer.borderWidth = 2
        corner.layer.borderColor = UIColor.white.cgColor
        corner.isHidden = true
        corner.isUserInteractionEnabled = false
        addSubview(box)
        addSubview(corner)
        let pan = UIPanGestureRecognizer(target: self, action: #selector(panned))
        pan.maximumNumberOfTouches = 1
        addGestureRecognizer(pan)
        let twice = UITapGestureRecognizer(target: self, action: #selector(tappedTwice))
        twice.numberOfTapsRequired = 2
        addGestureRecognizer(twice)
    }

    @available(*, unavailable)
    required init?(coder: NSCoder) { fatalError("Not used") }

    override func tintColorDidChange() {
        super.tintColorDidChange()
        box.layer.borderColor = tintColor.cgColor
        corner.backgroundColor = tintColor
    }

    override func point(inside point: CGPoint, with event: UIEvent?) -> Bool {
        guard !box.isHidden else { return false }
        return box.frame.insetBy(dx: -10, dy: -10).contains(point) || cornerArea.contains(point)
    }

    private var cornerArea: CGRect { corner.frame.insetBy(dx: -14, dy: -14) }

    func show(_ item: PlacedItem, frame: CGRect, place words: String) {
        tintColorDidChange()
        moving = false
        let isNew = box.item !== item
        box.item = item
        box.accessibilityValue = words
        box.accessibilityCustomActions = actions()
        if isNew { DispatchQueue.main.async { [box] in if !box.isHidden { UIAccessibility.post(notification: .layoutChanged, argument: box) } } }
        box.accessibilityLabel = item.content.spokenName
        box.isHidden = false
        corner.isHidden = false
        place(frame)
    }

    func clear() {
        box.item = nil
        box.isHidden = true
        corner.isHidden = true
        moving = false
    }

    func follow(_ frame: CGRect) {
        if !moving, frame != box.frame { place(frame) }
    }

    private func place(_ frame: CGRect) {
        box.frame = frame
        // A little outside, so that it doesn't cover the end of small text.
        corner.center = CGPoint(x: frame.maxX + 9, y: frame.maxY + 9)
        box.setNeedsDisplay()
    }

    @objc private func tappedTwice() { edit?() }

    private var resizing = false

    @objc private func panned(_ pan: UIPanGestureRecognizer) {
        let moved = pan.translation(in: self)
        switch pan.state {
        case .began:
            let place = pan.location(in: self)
            let origin = CGPoint(x: place.x - moved.x, y: place.y - moved.y)
            resizing = cornerArea.contains(origin)
            moving = true
            start = box.frame
            box.isLifted = true
        case .changed: place(target(moved))
        case .ended:
            moving = false
            box.isLifted = false
            changed?(target(moved))
        default:
            moving = false
            box.isLifted = false
            place(start)
        }
    }

    private func target(_ moved: CGPoint) -> CGRect {
        guard resizing else { return start.offsetBy(dx: moved.x, dy: moved.y) }
        let wanted = max(1 + moved.x / max(start.width, 1), 1 + moved.y / max(start.height, 1))
        let factor = max(12 / max(start.width, start.height, 1), wanted)
        return CGRect(x: start.minX, y: start.minY, width: start.width * factor, height: start.height * factor)
    }

    /// Shows the item itself while it is dragged, because the page is slower to follow.
    private final class ItemBox: UIView {
        var item: PlacedItem? { didSet { setNeedsDisplay() } }
        var isLifted = false { didSet { setNeedsDisplay() } }
        var larger: (() -> Void)?
        var smaller: (() -> Void)?

        override func accessibilityIncrement() { larger?() }
        override func accessibilityDecrement() { smaller?() }

        override func draw(_ rect: CGRect) {
            guard isLifted, let item, let context = UIGraphicsGetCurrentContext() else { return }
            let turn = (item.page?.rotation ?? 0) - item.turn
            let size = PlacedItem.upright(item.bounds.size, turn: item.turn)
            let scale = bounds.width / max(turn % 180 == 0 ? size.width : size.height, 1)
            context.translateBy(x: bounds.midX, y: bounds.midY)
            context.rotate(by: CGFloat(turn) * .pi / 180)
            context.scaleBy(x: scale, y: scale)
            context.translateBy(x: -size.width / 2, y: -size.height / 2)
            PlacedItem.paint(item.content, ink: item.ink, fontSize: item.fontSize, size: size, in: context)
        }
    }
}

/// Puts the pages in SwiftUI. The bars lie over the pages, and the space they
/// take is passed on, so that nothing jumps when they hide.
struct PDFPages: UIViewControllerRepresentable {
    let model: ReaderModel
    var insets: UIEdgeInsets

    func makeUIViewController(context: Context) -> PDFScreen { PDFScreen(model: model) }

    func updateUIViewController(_ screen: PDFScreen, context: Context) {
        screen.barInsets = insets
    }
}
