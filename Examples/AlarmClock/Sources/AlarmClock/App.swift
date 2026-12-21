import SwiftDuet

@MainActor
final class AppDelegate: DesktopDelegate {
    let window = AlarmWindow()

    func didFinishLaunching() {
        Desktop.shared.attach(window)
    }

    // MARK: Reopening

    func shouldReopen(hasVisibleWindows: Bool) -> Bool {
        if !window.isAttached {
            Desktop.shared.attach(window)
        }
        return true
    }

    // MARK: Quitting

    func shouldTerminate() async -> Bool {
        !window.isSet
    }

    func willTerminate() {
        print("Good night")
    }

    // MARK: Light and dark

    func didChangeAppearance(to appearance: Appearance) {
        switch appearance {
        case .light:
            print("Good morning")
        case .dark:
            print("Good evening")
        @unknown default:
            break
        }
    }
}

// MARK: The entry point

@main
struct AlarmClock {
    @MainActor
    static func main() {
        #if os(macOS)
            Desktop.shared.terminatesAfterLastWindowClosed = false
        #endif
        Desktop.shared.delegate = AppDelegate()
        Desktop.shared.run()
    }
}
