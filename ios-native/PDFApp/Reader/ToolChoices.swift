import SwiftUI

/// The bar at the bottom while a tool is open.
struct ToolChoices: View {
    @ObservedObject var model: ReaderModel

    var body: some View {
        VStack(spacing: 0) {
            if model.mode.placesItems, model.selected != nil { chosenItem; Divider() }
            Group {
                switch model.mode {
                case .reading: EmptyView()
                case .comment: comment
                case .highlight: highlight
                case .draw: draw
                case .text: text
                case .fill: fill
                }
            }
            .padding(.horizontal, 8)
            .padding(.vertical, 5)
            .frame(maxWidth: 640)
        }
        .dynamicTypeSize(...DynamicTypeSize.xxxLarge)
    }

    /// Slides sideways where the screen is too narrow for all of it.
    private func narrow<Content: View>(@ViewBuilder _ content: () -> Content) -> some View {
        let row = HStack(spacing: 0, content: content)
        return ViewThatFits(in: .horizontal) {
            row
            ScrollView(.horizontal, showsIndicators: false) { row }
        }
    }

    private func hint(_ words: String) -> some View {
        Text(words).font(.caption).foregroundStyle(.secondary).padding(.top, 4)
    }

    private var comment: some View {
        VStack(spacing: 0) {
            hint("Tap the page to put a note there")
            ColorDots(choices: Palette.marks, chosen: model.noteColor.color) { model.noteColor = $0 }
        }
    }

    private var highlight: some View {
        VStack(spacing: 0) {
            hint("Drag over words. Scroll with two fingers.")
            narrow {
                ForEach(MarkupStyle.allCases) { style in
                    IconButton(name: style.name, symbol: style.symbol) { model.markup = style }
                        .foregroundStyle(model.markup == style ? Color.accentColor : .primary)
                        .background(model.markup == style ? Color.accentColor.opacity(0.14) : .clear, in: RoundedRectangle(cornerRadius: 10))
                        .accessibilityAddTraits(model.markup == style ? .isSelected : [])
                }
                Divider().frame(height: 28).padding(.horizontal, 6)
                ColorDots(choices: Palette.marks, chosen: model.markupColor.color) { model.markupColor = $0 }
            }
        }
    }

    private var draw: some View {
        VStack(spacing: 0) {
            hint(model.rubbing ? "Touch a drawing to rub it out" : "Draw with one finger. Scroll with two.")
            narrow {
                choice("Pen", "pencil.tip", on: !model.rubbing) { model.rubbing = false }
                choice("Rubber", "eraser", on: model.rubbing) { model.rubbing = true }
                Divider().frame(height: 28).padding(.horizontal, 6)
                ColorDots(choices: Palette.pens, chosen: model.rubbing ? .clear : model.penColor.color) { model.penColor = $0; model.rubbing = false }
                Menu {
                    Picker("Line", selection: $model.penWidth) {
                        Text("Thin").tag(CGFloat(1.5))
                        Text("Medium").tag(CGFloat(3))
                        Text("Thick").tag(CGFloat(7))
                    }
                } label: { Image(systemName: "lineweight").font(.system(size: 18)).frame(width: 40, height: 44) }
                .accessibilityLabel("Line thickness")
            }
        }
    }

    private func choice(_ name: String, _ symbol: String, on: Bool, action: @escaping () -> Void) -> some View {
        IconButton(name: name, symbol: symbol, action: action)
            .foregroundStyle(on ? Color.accentColor : .primary)
            .background(on ? Color.accentColor.opacity(0.14) : .clear, in: RoundedRectangle(cornerRadius: 10))
            .accessibilityAddTraits(on ? .isSelected : [])
    }

    private var text: some View {
        VStack(spacing: 0) {
            hint("Tap the page to type there")
            HStack(spacing: 8) {
                ColorDots(choices: Palette.inks, chosen: model.ink) { model.ink = $0.color }
                Divider().frame(height: 28)
                sizeButtons
            }
        }
    }

    private var sizeButtons: some View {
        HStack(spacing: 0) {
            IconButton(name: "Smaller", symbol: "textformat.size.smaller") { model.resizeSelected(by: 0.87) }
            if model.selected == nil || model.selected?.content.isText == true {
                Text("\(Int(model.fontSize.rounded()))").font(.subheadline.monospacedDigit()).frame(minWidth: 24)
            }
            IconButton(name: "Larger", symbol: "textformat.size.larger") { model.resizeSelected(by: 1.15) }
        }
    }

    private var chosenItem: some View {
        HStack(spacing: 4) {
            if let item = model.selected {
                if case .picture = item.content {} else if model.mode == .fill {
                    ColorDots(choices: Palette.inks, chosen: model.ink) { model.ink = $0.color }
                }
                if model.mode == .fill { sizeButtons }
                Spacer(minLength: 0)
                if item.content.isText { IconButton(name: "Change the words", symbol: "pencil") { model.sheet = .editText(item) } }
                IconButton(name: "Delete", symbol: "trash") { model.remove(item) }.foregroundStyle(.red)
            }
        }
        .padding(.horizontal, 12)
        .frame(maxWidth: 640)
    }

    private var fill: some View {
        VStack(spacing: 0) {
            if model.selected == nil {
                hint(model.hasForm ? "Tap a field to type, or tap the page to place \(placing)" : "Tap the page to place \(placing)")
            }
            HStack(spacing: 0) {
                ForEach(FillTool.allCases) { tool in
                    BarButton(name: tool.name, symbol: tool.symbol, isOn: model.fillTool == tool) {
                        model.deselect()
                        // A second tap on Sign changes the signature.
                        if tool == .signature, model.signature == nil || model.fillTool == .signature { model.sheet = .signature(nil) }
                        model.fillTool = tool
                    }
                }
            }
        }
    }

    private var placing: String {
        switch model.fillTool {
        case .text: return "text"
        case .tick: return "a tick"
        case .cross: return "a cross"
        case .dot: return "a dot"
        case .date: return "today's date"
        case .signature: return "your signature"
        }
    }
}
