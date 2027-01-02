import SwiftUI

@main
struct PDFAppMain: App {
    @StateObject private var app = AppState()
    @Environment(\.scenePhase) private var phase

    init() {
        // The app is red. In a question only the button that deletes should be.
        UIView.appearance(whenContainedInInstancesOf: [UIAlertController.self]).tintColor = .label
    }

    var body: some Scene {
        WindowGroup {
            RootView()
                .environmentObject(app)
                .environmentObject(app.library)
                .onOpenURL { app.open($0) }
                .onAppear { app.recoverUnsavedWork() }
                .onChange(of: phase) { phase in
                    if phase == .background { app.leftTheScreen() }
                    if phase == .active { app.cameBack() }
                }
                #if DEBUG
                .task { app.openForTests() }
                .preferredColorScheme(ProcessInfo.processInfo.arguments.contains("-dark") ? .dark : nil)
                #endif
        }
        .commands { AppCommands(app: app) }
    }
}

enum AppInfo {
    static let name = Bundle.main.object(forInfoDictionaryKey: "CFBundleDisplayName") as? String ?? "Candor PDF"
    static let version = Bundle.main.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String ?? ""
    /// The App Store asks for both of these inside the app. They must keep working for as long as anyone has it.
    static let privacyPage = URL(string: "https://github.com/ismailahmedmv/pdf-app/blob/main/PRIVACY.md")!
    static let issuesPage = URL(string: "https://github.com/ismailahmedmv/pdf-app/issues")!
    /// Never written in this repository, which everybody can read. Nil in every build but those for testers and the store.
    static let contactAddress = address(in: Bundle.main.object(forInfoDictionaryKey: "ContactEmail") as? String)
    static var contactPage: URL { contactAddress.flatMap(mail(to:)) ?? issuesPage }

    static func address(in setting: String?) -> String? {
        guard let words = setting?.trimmingCharacters(in: .whitespacesAndNewlines),
              words.range(of: #"^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$"#, options: .regularExpression) != nil else { return nil }
        return words
    }

    static func mail(to address: String) -> URL? {
        var parts = URLComponents()
        parts.scheme = "mailto"
        parts.path = address
        parts.queryItems = [URLQueryItem(name: "subject", value: "\(name) \(version)")]
        return parts.url
    }
}

/// iOS has no Dhivehi in its own list of languages, so the app offers the choice itself.
enum AppLanguage {
    private static let key = "AppleLanguages"

    /// Empty when the app follows the device.
    static var chosen: String {
        guard let app = Bundle.main.bundleIdentifier, let list = UserDefaults.standard.persistentDomain(forName: app)?[key] as? [String] else { return "" }
        return list.first.map { $0.hasPrefix("dv") ? "dv" : $0.hasPrefix("en") ? "en" : "" } ?? ""
    }

    static func choose(_ language: String) {
        if language.isEmpty { UserDefaults.standard.removeObject(forKey: key) } else { UserDefaults.standard.set([language], forKey: key) }
    }
}
