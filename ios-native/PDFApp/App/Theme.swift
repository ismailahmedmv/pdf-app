import SwiftUI

/// A colour that people can choose for comments and ink.
struct Palette: Equatable, Identifiable {
    let name: String
    let color: UIColor
    var id: String { name }

    static let yellow = Palette(name: String(localized: "Yellow"), color: UIColor(red: 1.0, green: 0.86, blue: 0.2, alpha: 1))
    static let green = Palette(name: String(localized: "Green"), color: UIColor(red: 0.45, green: 0.85, blue: 0.45, alpha: 1))
    static let blue = Palette(name: String(localized: "Blue"), color: UIColor(red: 0.12, green: 0.42, blue: 0.86, alpha: 1))
    static let sky = Palette(name: String(localized: "Light blue"), color: UIColor(red: 0.45, green: 0.78, blue: 1.0, alpha: 1))
    static let pink = Palette(name: String(localized: "Pink"), color: UIColor(red: 1.0, green: 0.55, blue: 0.75, alpha: 1))
    static let orange = Palette(name: String(localized: "Orange"), color: UIColor(red: 1.0, green: 0.6, blue: 0.2, alpha: 1))
    static let red = Palette(name: String(localized: "Red"), color: UIColor(red: 0.85, green: 0.15, blue: 0.15, alpha: 1))
    static let black = Palette(name: String(localized: "Black"), color: .black)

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

extension Color {
    /// For what is wrong. The app is red, so a red message would look like a button.
    static let warning = Color("WarningColor")
    /// What stands on the colour of the app, which is dark on a light screen and light on a dark one.
    static let overAccent = Color(.systemBackground)
}

/// The words on a filled button. The system keeps them white, which can't be read on the light red of dark mode.
private struct OnAccent: ViewModifier {
    @Environment(\.isEnabled) private var isEnabled
    func body(content: Content) -> some View { content.foregroundStyle(isEnabled ? Color.overAccent : Color.secondary) }
}

extension View {
    /// Goes on the label of every `.borderedProminent` button.
    func onAccent() -> some View { modifier(OnAccent()) }
}

/// A message about something that is wrong or gets lost. It has a sign, because the colour alone does not tell everybody.
struct WarningLabel: View {
    let text: LocalizedStringKey

    init(_ text: LocalizedStringKey) { self.text = text }

    var body: some View {
        Label { Text(text) } icon: { Image(systemName: "exclamationmark.triangle").foregroundStyle(Color.warning) }
    }
}

/// The label of a button that deletes something. In a list the system gives the sign the colour of the app, and leaves both
/// as they are when the button is off.
struct DeleteLabel: View {
    let text: LocalizedStringKey
    let symbol: String
    @Environment(\.isEnabled) private var isEnabled

    init(_ text: LocalizedStringKey, symbol: String = "trash") {
        self.text = text
        self.symbol = symbol
    }

    var body: some View {
        let color = isEnabled ? Color.red : Color.secondary
        Label { Text(text).foregroundStyle(color) } icon: { Image(systemName: symbol).foregroundStyle(color) }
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
    /// Red, as everything that deletes.
    var deletes = false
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
            .foregroundStyle(deletes ? Color.red : isOn ? Color.accentColor : .primary)
            .frame(maxWidth: .infinity, minHeight: 50)
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityLabel(name)
        .accessibilityAddTraits(isOn ? .isSelected : [])
        // Bars have no room for the largest letters. Holding a button shows its name large.
        .accessibilityShowsLargeContentViewer { Label(name, systemImage: symbol) }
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

private struct IsWideKey: EnvironmentKey { static let defaultValue = false }

extension EnvironmentValues {
    /// Room for panels at the side. Large phones held sideways are wide, but too low for that.
    var isWide: Bool {
        get { self[IsWideKey.self] || (horizontalSizeClass == .regular && verticalSizeClass == .regular) }
        set { self[IsWideKey.self] = newValue }
    }
}

/// How high a bar is, so that the pages can leave room for it.
struct BarHeight: PreferenceKey {
    static let defaultValue: CGFloat = 0
    static func reduce(value: inout CGFloat, nextValue: () -> CGFloat) { value = max(value, nextValue()) }
}

extension View {
    func reportsHeight() -> some View {
        background(GeometryReader { Color.clear.preference(key: BarHeight.self, value: $0.size.height) })
    }

    /// A short message with one button.
    func problem(_ message: Binding<String?>) -> some View {
        alert(AppInfo.name, isPresented: Binding(get: { message.wrappedValue != nil }, set: { if !$0 { message.wrappedValue = nil } }),
              presenting: message.wrappedValue) { _ in
            Button("OK", role: .cancel) {}
        } message: { Text($0) }
    }

    /// A message at the bottom that goes away by itself.
    func toast(_ message: Binding<String?>, bottom: CGFloat = 24) -> some View {
        overlay(alignment: .bottom) {
            if let text = message.wrappedValue {
                Text(text)
                    .font(.subheadline)
                    .lineLimit(Toast.lines)
                    .truncationMode(.middle)
                    .foregroundStyle(.white)
                    .padding(.horizontal, 16)
                    .padding(.vertical, 10)
                    .background(Color(white: 0.15), in: RoundedRectangle(cornerRadius: 18))
                    .padding(.horizontal, 24)
                    .padding(.bottom, bottom)
                    .transition(.move(edge: .bottom).combined(with: .opacity))
                    .task(id: text) {
                        UIAccessibility.post(notification: .announcement, argument: text)
                        try? await Task.sleep(for: .seconds(Toast.seconds(text)))
                        if !Task.isCancelled { message.wrappedValue = nil }
                    }
            }
        }
        .glides(message.wrappedValue)
    }
}

/// Room and time to read a whole message, also with large letters on a small phone.
enum Toast {
    static let lines = 6
    /// Counts the vowel signs of Dhivehi too, which are one with their letter otherwise.
    static func seconds(_ text: String) -> Double { min(8, max(3, Double(text.unicodeScalars.count) / 15)) }
}

private struct Glides<Value: Equatable>: ViewModifier {
    let value: Value
    @Environment(\.accessibilityReduceMotion) private var calm

    func body(content: Content) -> some View { content.animation(calm ? nil : .easeOut(duration: 0.2), value: value) }
}

extension View {
    /// Moves when the value changes, unless the person asked their device for less movement.
    func glides<Value: Equatable>(_ value: Value) -> some View { modifier(Glides(value: value)) }
}

private struct PlaceTitle: ViewModifier {
    let title: String
    @Environment(\.isWide) private var isWide

    func body(content: Content) -> some View {
        if isWide {
            // Beside the side list, the system draws a large title against the edge.
            VStack(alignment: .leading, spacing: 0) {
                Text(title).font(.largeTitle.bold()).accessibilityAddTraits(.isHeader)
                    .padding(.horizontal, 20).padding(.top, 20).padding(.bottom, 4)
                content
            }
            .background(Color(title == String(localized: "Files") || title == String(localized: "Tools") ? .systemGroupedBackground : .systemBackground).ignoresSafeArea())
            .toolbar(.hidden, for: .navigationBar)
        } else {
            content.navigationTitle(title)
        }
    }
}

extension View {
    /// The large title of a place such as Home or Files.
    func placeTitle(_ title: String) -> some View { modifier(PlaceTitle(title: title)) }
}
