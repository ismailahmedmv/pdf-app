import PDFKit
import UIKit

/// The row over the keyboard while an answer is typed in a field of a form: puts in what the person kept, or keeps the answer.
@MainActor
final class FieldDetails: NSObject {
    private weak var screen: PDFScreen?
    private weak var field: (UIView & UITextInput)?
    private let bar = UIToolbar(frame: CGRect(x: 0, y: 0, width: 320, height: 44))
    /// Read once for each field, not with every letter.
    private var details: [String] = []
    private(set) var showsKept = false

    init(screen: PDFScreen) {
        self.screen = screen
        super.init()
        bar.autoresizingMask = .flexibleWidth
        for name in [UITextField.textDidBeginEditingNotification, UITextView.textDidBeginEditingNotification] {
            NotificationCenter.default.addObserver(self, selector: #selector(began), name: name, object: nil)
        }
        for name in [UITextField.textDidChangeNotification, UITextView.textDidChangeNotification] {
            NotificationCenter.default.addObserver(self, selector: #selector(changed), name: name, object: nil)
        }
    }

    /// PDFKit makes the box for the answer, so the row can only be added when the typing begins.
    @objc private func began(_ note: Notification) {
        guard let screen, screen.model.mode != .edit, let box = note.object as? UIView & UITextInput, box.isDescendant(of: screen.pdfView),
              box.isSecureTextEntry != true else { return }
        if let box = box as? UITextField, box.inputAccessoryView == nil { box.inputAccessoryView = bar } else if let box = box as? UITextView, box.inputAccessoryView == nil { box.inputAccessoryView = bar }
        guard box.inputAccessoryView === bar else { return }
        field = box
        details = DetailsStore.load()
        show(isKept: isKept)
        box.reloadInputViews()
    }

    /// Other words than those that were kept can be kept too.
    @objc private func changed(_ note: Notification) {
        guard let field, note.object as AnyObject? === field, isKept != showsKept else { return }
        show(isKept: isKept)
    }

    private var text: String? { field.flatMap { field in field.textRange(from: field.beginningOfDocument, to: field.endOfDocument).flatMap(field.text(in:)) } }
    private var isKept: Bool { text.map { details.contains($0.trimmingCharacters(in: .whitespacesAndNewlines)) } ?? false }

    private func show(isKept: Bool) {
        showsKept = isKept
        let choose = UIBarButtonItem(title: String(localized: "Your details"), image: nil, primaryAction: nil, menu: UIMenu(children: details.map { text in
            UIAction(title: Self.line(text)) { [weak self] _ in self?.put(text) }
        }))
        choose.isEnabled = !details.isEmpty
        let keep = UIBarButtonItem(primaryAction: UIAction(title: isKept ? String(localized: "Kept") : String(localized: "Keep for the next form")) { [weak self] _ in self?.keep() })
        keep.isEnabled = !isKept
        bar.items = [choose, .flexibleSpace(), keep]
    }

    /// At the cursor, as typed words, so that PDFKit hears of it and nothing goes that was there already.
    func put(_ text: String) {
        guard let field else { return }
        var text = Self.line(text)
        if let cursor = field.selectedTextRange?.start, let before = field.position(from: cursor, offset: -1), let range = field.textRange(from: before, to: cursor),
           let last = field.text(in: range)?.last, !last.isWhitespace { text = " " + text }
        field.insertText(text)
    }

    private func keep() {
        guard let text, !text.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty else { return }
        do {
            try DetailsStore.add(text)
            details = DetailsStore.load()
            show(isKept: true)
        } catch { screen?.model.message = error.localizedDescription }
    }

    /// Most fields have one line.
    static func line(_ text: String) -> String {
        text.split(whereSeparator: \.isNewline).map { $0.trimmingCharacters(in: .whitespaces) }.filter { !$0.isEmpty }.joined(separator: ", ")
    }
}
