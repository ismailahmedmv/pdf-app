import PDFKit
import SwiftUI

/// Apple's PDF view, with the app's own gestures for tools on top.
final class PDFScreen: UIViewController, UIGestureRecognizerDelegate {
    let model: ReaderModel
    let pdfView = MarkablePDFView()
    private let overlay = Overlay()
    private let liveStroke = CAShapeLayer()
    private lazy var tap = UITapGestureRecognizer(target: self, action: #selector(tapped))
    private lazy var drag = UIPanGestureRecognizer(target: self, action: #selector(dragged))
    private var link: CADisplayLink?
    private var strokePage: PDFPage?
    private var stroke: [CGPoint] = []
    private var firstLayout = true
    private var shownLayout: PageLayout?
    private var redrawing = false

    init(model: ReaderModel) {
        self.model = model
        super.init(nibName: nil, bundle: nil)
    }

    @available(*, unavailable)
    required init?(coder: NSCoder) { fatalError("Not used") }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .secondarySystemBackground
        pdfView.backgroundColor = .secondarySystemBackground
        pdfView.frame = view.bounds
        pdfView.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        pdfView.pageShadowsEnabled = true
        pdfView.accessibilityIdentifier = "pages"
        pdfView.markSelection = { [weak self] style in self?.markSelection(style) }
        pdfView.keepsTouch = { [weak self] point in self?.keepsFromPDFKit(point) ?? false }
        view.addSubview(pdfView)

        overlay.frame = view.bounds
        overlay.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        overlay.changed = { [weak self] frame in self?.finishMoving(to: frame) }
        overlay.edit = { [weak self] in
            if let item = self?.model.selected, item.content.isText { self?.model.sheet = .editText(item) }
        }
        view.addSubview(overlay)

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
        }
    }

    override func viewDidDisappear(_ animated: Bool) {
        super.viewDidDisappear(animated)
        link?.invalidate()
        link = nil
    }

    override func viewDidAppear(_ animated: Bool) {
        super.viewDidAppear(animated)
        selectionChanged()
    }

    // MARK: Showing

    func showDocument() {
        let page = model.pageIndex
        pdfView.document = model.document
        shownLayout = nil
        applyLayout()
        if !firstLayout, let page = model.document.page(at: page) { show(page) }
        selectionChanged()
    }

    /// One page at a time needs a page turner, which has no room for tools. So tools always scroll.
    func applyLayout() {
        let page = model.document.page(at: model.pageIndex)
        let layout = model.mode == .reading ? model.layout : .continuous
        // A tool that opens or closes must not move or zoom the page.
        guard layout != shownLayout else { return setScrollTouches() }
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
        setScrollTouches()
    }

    private func fit() {
        pdfView.autoScales = true
        let size = pdfView.scaleFactorForSizeToFit
        guard size > 0 else { return }
        pdfView.minScaleFactor = size * 0.75
        pdfView.maxScaleFactor = max(size * 8, 5)
        pdfView.scaleFactor = size
        pdfView.autoScales = true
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
        if let page = pdfView.currentPage, let document = pdfView.document {
            let scale = pdfView.scaleFactor, fits = pdfView.autoScales, place = scroller?.contentOffset
            redrawing = true
            defer { redrawing = false }
            pdfView.document = nil
            pdfView.document = document
            if fits { pdfView.autoScales = true } else { pdfView.scaleFactor = scale }
            pdfView.layoutDocumentView()
            if pdfView.isUsingPageViewController { pdfView.go(to: page) } else if let place { scroller?.setContentOffset(place, animated: false) }
            setScrollTouches()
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
    }

    /// While drawing or highlighting, one finger marks and two fingers scroll.
    private func setScrollTouches() {
        let marking = model.mode == .highlight || model.mode == .draw
        func visit(_ view: UIView) {
            if let scroll = view as? UIScrollView { scroll.panGestureRecognizer.minimumNumberOfTouches = marking ? 2 : 1 }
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
        #if DEBUG
        note()
        #endif
        guard let spot = spot(tap) else {
            if model.selected != nil { model.deselect() } else if model.mode == .reading { model.barsShown.toggle() }
            return
        }
        let hit = spot.page.annotation(at: spot.point)
        let isOwnField = hit.map(model.isOwnField) ?? false
        let isFieldOrLink = isOwnField || hit?.type == "Link"
        let comment = hit.flatMap { Comments.isComment($0) && !($0 is PlacedItem) ? $0 : nil }

        switch model.mode {
        case .reading:
            if isOwnField { model.editingEnded() }
            if isFieldOrLink || pdfView.currentSelection != nil { return }
            if let comment, let entry = model.entry(for: comment) { model.sheet = .comment(entry); return }
            // With VoiceOver, hidden bars would be hard to find again.
            if !UIAccessibility.isVoiceOverRunning { model.barsShown.toggle() }
        case .comment:
            if let comment, let entry = model.entry(for: comment) { model.sheet = .comment(entry) } else { model.sheet = .newNote(spot) }
        case .highlight:
            if let comment, let entry = model.entry(for: comment) { model.sheet = .comment(entry) }
        case .draw:
            if model.rubbing { model.rub(at: spot.point, on: spot.page) }
        case .text, .fill:
            let item = spot.page.annotations.reversed()
                .first { ($0 as? PlacedItem) != nil && $0.bounds.insetBy(dx: -6, dy: -6).contains(spot.point) } as? PlacedItem
            if let item {
                model.select(item)
            } else if model.selected != nil {
                model.deselect()
            } else if isOwnField {
                model.editingEnded()
            } else {
                view.endEditing(true)
                model.placeWithTool(at: spot)
            }
        }
    }

    #if DEBUG
    /// Writes down who else listens to a tap, for the try-out on the build machine.
    private func note() {
        guard let path = ProcessInfo.processInfo.environment["TAP_NOTES"] else { return }
        let point = tap.location(in: pdfView)
        var lines = ["mode \(model.mode) at \(point) keeps \(keepsFromPDFKit(point))"]
        if let spot = spot(tap) {
            for item in spot.page.annotations where item.type == "Widget" {
                lines.append("widget \(item.bounds) own \(model.isOwnField(item)) name \(item.fieldName ?? "none")")
            }
        }
        var touched = pdfView.hitTest(point, with: nil)
        while let one = touched {
            let gestures = (one.gestureRecognizers ?? []).map { "\(type(of: $0)):\($0.state.rawValue)" }
            lines.append("view \(type(of: one)) \(gestures)")
            touched = one.superview
        }
        let old = (try? String(contentsOfFile: path, encoding: .utf8)) ?? ""
        try? (old + lines.joined(separator: "\n") + "\n\n").write(toFile: path, atomically: true, encoding: .utf8)
    }
    #endif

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
                if let selection, hasWords { model.mark(selection) } else { model.toast = "Drag over words to mark them" }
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
            stroke = [start, place]
            liveStroke.strokeColor = model.penColor.color.cgColor
            liveStroke.lineWidth = model.penWidth * pdfView.scaleFactor
        case .changed:
            stroke.append(place)
        case .ended:
            if let page = strokePage {
                let room = page.bounds(for: .cropBox)
                let points = stroke.map { point -> CGPoint in
                    let point = pdfView.convert(view.convert(point, to: pdfView), to: page)
                    return CGPoint(x: min(max(point.x, room.minX), room.maxX), y: min(max(point.y, room.minY), room.maxY))
                }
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
        liveStroke.path = Comments.smooth(stroke).cgPath
        CATransaction.commit()
    }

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
        overlay.show(item, frame: frame(of: item))
        // Follows the page while it scrolls and zooms.
        let link = CADisplayLink(target: Follower { [weak self] in self?.follow() }, selector: #selector(Follower.tick))
        link.add(to: .main, forMode: .common)
        self.link = link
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
            let old = PlacedItem.upright(item.bounds.size, on: page).width, new = PlacedItem.upright(box.size, on: page).width
            if abs(new - old) > 0.5 {
                // Text keeps its shape: a wider box means larger letters.
                let points = min(144, max(5, item.fontSize * new / max(old, 1)))
                size = points
                let fitted = PlacedItem.upright(PlacedItem.size(of: text, fontSize: points), on: page)
                let place = CGRect(x: box.midX - fitted.width / 2, y: box.midY - fitted.height / 2, width: fitted.width, height: fitted.height)
                model.move(item, to: page.keepInside(place), fontSize: size)
                return
            }
        }
        model.move(item, to: page.keepInside(box))
        selectionChanged()
    }

    // MARK: Gestures side by side

    /// PDFKit offers to type wherever it sees an empty line, and marks words by itself. A tool in hand comes
    /// first, except on the fields of a form. While reading, only the file's own fields can be typed in.
    private func keepsFromPDFKit(_ point: CGPoint) -> Bool {
        let hit = pdfView.page(for: point, nearest: false).flatMap { $0.annotation(at: pdfView.convert(point, to: $0)) }
        let isOwnField = hit.map(model.isOwnField) ?? false
        switch model.mode {
        case .reading: return hit?.type == "Widget" && !isOwnField
        case .fill: return !isOwnField
        default: return true
        }
    }

    func gestureRecognizer(_ gesture: UIGestureRecognizer, shouldRecognizeSimultaneouslyWith other: UIGestureRecognizer) -> Bool {
        gesture === tap
    }

    func gestureRecognizer(_ gesture: UIGestureRecognizer, shouldRequireFailureOf other: UIGestureRecognizer) -> Bool {
        guard gesture === tap, model.mode == .reading, let other = other as? UITapGestureRecognizer else { return false }
        return other.numberOfTapsRequired > 1
    }
}

/// Keeps the display link from holding on to the screen.
private final class Follower: NSObject {
    let work: () -> Void
    init(_ work: @escaping () -> Void) { self.work = work }
    @objc func tick() { work() }
}

/// Adds the marks to the menu that opens when words are chosen.
final class MarkablePDFView: PDFView {
    var markSelection: ((MarkupStyle) -> Void)?
    /// Whether a touch at this place is for the app alone.
    var keepsTouch: ((CGPoint) -> Bool)?

    /// A kept touch goes to the scrolling view around the pages, so that scrolling, zooming and the app's
    /// own gestures work, and PDFKit's gestures on the pages do not see it.
    override func hitTest(_ point: CGPoint, with event: UIEvent?) -> UIView? {
        let touched = super.hitTest(point, with: event)
        guard let touched, keepsTouch?(point) == true else { return touched }
        var around: UIView? = touched
        while let view = around, view !== self {
            if view is UIScrollView && !(view is UITextView) { return view }
            around = view.superview
        }
        return touched
    }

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
    private let box = ItemBox()
    private let corner = UIView()
    private var moving = false
    private var start = CGRect.zero

    override init(frame: CGRect) {
        super.init(frame: frame)
        box.layer.borderWidth = 1.5
        box.isHidden = true
        box.backgroundColor = .clear
        box.isAccessibilityElement = true
        box.accessibilityIdentifier = "chosen-item"
        box.accessibilityHint = "Drag to move"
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

    func show(_ item: PlacedItem, frame: CGRect) {
        tintColorDidChange()
        moving = false
        box.item = item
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
        corner.center = CGPoint(x: frame.maxX, y: frame.maxY)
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

        override func draw(_ rect: CGRect) {
            guard isLifted, let item, let context = UIGraphicsGetCurrentContext() else { return }
            let width = PlacedItem.shownWidth(item)
            let scale = bounds.width / max(width, 1)
            context.scaleBy(x: scale, y: scale)
            PlacedItem.paint(item.content, ink: item.ink, fontSize: item.fontSize,
                             size: CGSize(width: width, height: bounds.height / max(scale, 0.01)), in: context)
        }
    }
}

extension PlacedItem {
    static func shownWidth(_ item: PlacedItem) -> CGFloat {
        (item.page?.rotation ?? 0) % 180 == 0 ? item.bounds.width : item.bounds.height
    }
}

/// Puts the pages in SwiftUI. The bars lie over the pages, and the space they
/// take is passed on, so that nothing jumps when they hide.
struct PDFPages: UIViewControllerRepresentable {
    let model: ReaderModel
    var insets: UIEdgeInsets

    func makeUIViewController(context: Context) -> PDFScreen { PDFScreen(model: model) }

    func updateUIViewController(_ screen: PDFScreen, context: Context) {
        if screen.additionalSafeAreaInsets != insets { screen.additionalSafeAreaInsets = insets }
    }
}
