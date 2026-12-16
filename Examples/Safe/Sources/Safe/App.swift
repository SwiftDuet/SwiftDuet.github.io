import SwiftDuet

@MainActor
final class AppDelegate: DesktopDelegate {
    let window = SafeWindow()

    func didFinishLaunching() {
        Desktop.shared.attach(window)
    }
}

// MARK: The entry point

@main
struct Safe {
    @MainActor
    static func main() {
        Desktop.shared.applicationID = "org.example.safe"
        Desktop.shared.delegate = AppDelegate()
        Desktop.shared.run()
    }
}
