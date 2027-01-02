import PDFKit
import UIKit

/// The row over the keyboard while an answer is typed in a field of a form: puts in what the person kept, or keeps the answer.
@MainActor
final class FieldDetails: NSObject {
    private weak var screen: PDFScreen?
    private weak var field: (UIView & UITextInput)?
    private let bar = UIToolbar(frame: CGRect(x: 0, y: 0, width: 320, height: 44))

    init(screen: PDFScreen) {
        self.screen = screen
        super.init()
        bar.autoresizingMask = .flexibleWidth
        for name in [UITextField.textDidBeginEditingNotification, UITextView.textDidBeginEditingNotification] {
            NotificationCenter.default.addObserver(self, selector: #selector(began), name: name, object: nil)
        }
    }

    /// PDFKit makes the box for the answer, so the row can only be added when the typing begins.
    @objc private func began(_ note: Notification) {
        guard let screen, screen.model.mode != .edit, let box = note.object as? UIView & UITextInput, box.isDescendant(of: screen.pdfView),
              box.isSecureTextEntry != true else { return }
        if let box = box as? UITextField, box.inputAccessoryView == nil { box.inputAccessoryView = bar } else if let box = box as? UITextView, box.inputAccessoryView == nil { box.inputAccessoryView = bar }
        guard box.inputAccessoryView === bar else { return }
        field = box
        show(isKept: false)
        box.reloadInputViews()
    }

    private func show(isKept: Bool) {
        let details = DetailsStore.load()
        let choose = UIBarButtonItem(title: String(localized: "Your details"), image: nil, primaryAction: nil, menu: UIMenu(children: details.map { text in
            UIAction(title: Self.line(text)) { [weak self] _ in self?.put(text) }
        }))
        choose.isEnabled = !details.isEmpty
        let keep = UIBarButtonItem(primaryAction: UIAction(title: isKept ? String(localized: "Kept") : String(localized: "Keep for the next form")) { [weak self] _ in self?.keep() })
        keep.isEnabled = !isKept
        bar.items = [choose, .flexibleSpace(), keep]
    }

    private func put(_ text: String) {
        guard let field else { return }
        field.selectedTextRange = field.textRange(from: field.beginningOfDocument, to: field.endOfDocument)
        // Typed, so that PDFKit hears of it.
        field.insertText(Self.line(text))
    }

    private func keep() {
        guard let field, let all = field.textRange(from: field.beginningOfDocument, to: field.endOfDocument), let text = field.text(in: all),
              !text.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty else { return }
        do {
            try DetailsStore.add(text)
            show(isKept: true)
        } catch { screen?.model.message = error.localizedDescription }
    }

    /// Most fields have one line.
    static func line(_ text: String) -> String {
        text.split(whereSeparator: \.isNewline).map { $0.trimmingCharacters(in: .whitespaces) }.filter { !$0.isEmpty }.joined(separator: ", ")
    }
}
