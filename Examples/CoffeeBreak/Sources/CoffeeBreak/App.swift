import SwiftDuet

// MARK: The delegate

@MainActor
final class AppDelegate: DesktopDelegate {
    func didFinishLaunching() {
        Desktop.shared.attach(CoffeeStatus())
    }
}

// MARK: The entry point

@main
struct CoffeeBreak {
    @MainActor
    static func main() {
        Desktop.shared.showsDockIcon = false
        Desktop.shared.terminatesAfterLastWindowClosed = false
        Desktop.shared.delegate = AppDelegate()
        Desktop.shared.run()
    }
}
