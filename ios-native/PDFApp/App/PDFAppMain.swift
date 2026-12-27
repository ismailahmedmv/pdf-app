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
    }
}

enum AppInfo {
    static let name = Bundle.main.object(forInfoDictionaryKey: "CFBundleDisplayName") as? String ?? "PDF App"
    static let version = Bundle.main.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String ?? ""
}
