import SwiftDuet

@MainActor
final class AppDelegate: DesktopDelegate {
    let window = NightLightWindow()

    func didFinishLaunching() {
        Desktop.shared.attach(window)
    }
}

// MARK: The entry point

@main
struct NightLight {
    @MainActor
    static func main() {
        Desktop.shared.userSettings = UserSettings(
            appKit: AppKitUserSettingsConfiguration(),
            win32: Win32UserSettingsConfiguration(
                company: "Example",
                application: "NightLight"
            ),
            linux: LinuxUserSettingsConfiguration(directory: "nightlight")
        )
        Desktop.shared.delegate = AppDelegate()
        Desktop.shared.run()
    }
}
