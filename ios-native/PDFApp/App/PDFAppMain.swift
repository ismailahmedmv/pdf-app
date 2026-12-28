import SwiftUI

@main
struct PDFAppMain: App {
    @StateObject private var app = AppState()
    @Environment(\.scenePhase) private var phase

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
    static let name = Bundle.main.object(forInfoDictionaryKey: "CFBundleDisplayName") as? String ?? "PDF App"
    static let version = Bundle.main.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String ?? ""
    /// The App Store asks for both of these inside the app. They must keep working for as long as anyone has it.
    static let privacyPage = URL(string: "https://github.com/ismailahmedmv/pdf-app/blob/main/PRIVACY.md")!
    static let contactPage = URL(string: "https://github.com/ismailahmedmv/pdf-app/issues")!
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
