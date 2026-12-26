import SwiftUI

/// A colour that people can choose for comments and ink.
struct Palette: Equatable, Identifiable {
    let name: String
    let color: UIColor
    var id: String { name }

    static let yellow = Palette(name: "Yellow", color: UIColor(red: 1.0, green: 0.86, blue: 0.2, alpha: 1))
    static let green = Palette(name: "Green", color: UIColor(red: 0.45, green: 0.85, blue: 0.45, alpha: 1))
    static let blue = Palette(name: "Blue", color: UIColor(red: 0.12, green: 0.42, blue: 0.86, alpha: 1))
    static let sky = Palette(name: "Light blue", color: UIColor(red: 0.45, green: 0.78, blue: 1.0, alpha: 1))
    static let pink = Palette(name: "Pink", color: UIColor(red: 1.0, green: 0.55, blue: 0.75, alpha: 1))
    static let orange = Palette(name: "Orange", color: UIColor(red: 1.0, green: 0.6, blue: 0.2, alpha: 1))
    static let red = Palette(name: "Red", color: UIColor(red: 0.85, green: 0.15, blue: 0.15, alpha: 1))
    static let black = Palette(name: "Black", color: .black)

    static let marks = [yellow, green, sky, pink, orange]
    static let pens = [red, blue, green, orange, black]
    static let inks = [black, blue, red]

    /// Light colours are fine behind words, but too faint for a thin line under them.
    func ink(for style: MarkupStyle) -> UIColor {
        guard style != .highlight else { return color }
        var hue: CGFloat = 0, saturation: CGFloat = 0, brightness: CGFloat = 0, alpha: CGFloat = 0
        color.getHue(&hue, saturation: &saturation, brightness: &brightness, alpha: &alpha)
        return UIColor(hue: hue, saturation: min(1, saturation * 1.2), brightness: brightness * 0.8, alpha: 1)
    }
}

struct ColorDots: View {
    let choices: [Palette]
    let chosen: UIColor
    let choose: (Palette) -> Void

    var body: some View {
        HStack(spacing: 4) {
            ForEach(choices) { choice in
                Button { choose(choice) } label: {
                    Circle()
                        .fill(Color(choice.color))
                        .frame(width: 24, height: 24)
                        .overlay(Circle().strokeBorder(.primary.opacity(0.2)))
                        .padding(4)
                        .overlay(Circle().strokeBorder(Color.accentColor, lineWidth: chosen == choice.color ? 2.5 : 0))
                        .frame(width: 36, height: 44)
                        .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .accessibilityLabel(choice.name)
                .accessibilityAddTraits(chosen == choice.color ? .isSelected : [])
            }
        }
    }
}

/// A picture over a short name, as in the bar at the bottom.
struct BarButton: View {
    let name: String
    let symbol: String
    var isOn = false
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            VStack(spacing: 3) {
                Image(systemName: symbol)
                    .font(.system(size: 19))
                    .frame(height: 24)
                Text(name)
                    .font(.caption2)
                    .lineLimit(1)
                    .minimumScaleFactor(0.7)
            }
            .foregroundStyle(isOn ? Color.accentColor : .primary)
            .frame(maxWidth: .infinity, minHeight: 50)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityLabel(name)
        .accessibilityAddTraits(isOn ? .isSelected : [])
    }
}

struct IconButton: View {
    let name: String
    let symbol: String
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            Image(systemName: symbol)
                .font(.system(size: 18))
                .frame(width: 40, height: 44)
                .contentShape(Rectangle())
        }
        .accessibilityLabel(name)
    }
}

struct EmptyNote: View {
    let symbol: String
    let title: String
    let detail: String

    var body: some View {
        VStack(spacing: 10) {
            Image(systemName: symbol).font(.system(size: 40)).foregroundStyle(.secondary)
            Text(title).font(.headline)
            Text(detail).font(.subheadline).foregroundStyle(.secondary)
        }
        .multilineTextAlignment(.center)
        .padding(32)
        .frame(maxWidth: .infinity)
    }
}

extension View {
    /// A short message with one button.
    func problem(_ message: Binding<String?>) -> some View {
        alert(message.wrappedValue ?? "", isPresented: Binding(get: { message.wrappedValue != nil }, set: { if !$0 { message.wrappedValue = nil } })) {
            Button("OK", role: .cancel) {}
        }
    }

    /// A message at the bottom that goes away by itself.
    func toast(_ message: Binding<String?>, bottom: CGFloat = 24) -> some View {
        overlay(alignment: .bottom) {
            if let text = message.wrappedValue {
                Text(text)
                    .font(.subheadline)
                    .foregroundStyle(.white)
                    .padding(.horizontal, 16)
                    .padding(.vertical, 10)
                    .background(Color(white: 0.15), in: Capsule())
                    .padding(.horizontal, 24)
                    .padding(.bottom, bottom)
                    .transition(.move(edge: .bottom).combined(with: .opacity))
                    .task(id: text) {
                        UIAccessibility.post(notification: .announcement, argument: text)
                        try? await Task.sleep(for: .seconds(3))
                        if !Task.isCancelled { message.wrappedValue = nil }
                    }
            }
        }
        .animation(.easeOut(duration: 0.2), value: message.wrappedValue)
    }
}
