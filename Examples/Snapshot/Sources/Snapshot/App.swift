import SwiftDuet

/// The application: it opens the window when it starts, and ends when the window closes.
@MainActor
final class AppDelegate: DesktopDelegate {
    let window = SnapshotWindow()

    func didFinishLaunching() {
        Desktop.shared.attach(window)
    }
}

@main
struct Snapshot {
    @MainActor
    static func main() {
        Desktop.shared.delegate = AppDelegate()
        Desktop.shared.run()
    }
}
