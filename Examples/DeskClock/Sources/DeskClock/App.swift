import SwiftDuet

/// The application: it opens the window when it starts, and ends when the window closes.
@MainActor
final class AppDelegate: DesktopDelegate {
    let window = ClockWindow()

    func didFinishLaunching() {
        Desktop.shared.attach(window)
    }
}

@main
struct DeskClock {
    @MainActor
    static func main() {
        Desktop.shared.delegate = AppDelegate()
        Desktop.shared.run()
    }
}
