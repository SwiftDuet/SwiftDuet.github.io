import SwiftDuet

@MainActor
final class AppDelegate: DesktopDelegate {
    let window = PastelariaWindow()

    func didFinishLaunching() {
        Desktop.shared.attach(window)
    }
}

// MARK: The entry point

@main
struct Pastelaria {
    @MainActor
    static func main() {
        Desktop.shared.standardTexts = .portuguese
        Desktop.shared.delegate = AppDelegate()
        Desktop.shared.run()
    }
}
