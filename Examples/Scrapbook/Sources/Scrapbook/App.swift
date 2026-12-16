import SwiftDuet

/// The application: it opens the window when it starts, and ends when the window closes.
@MainActor
final class AppDelegate: DesktopDelegate {
    let window = ScrapbookWindow()

    func didFinishLaunching() {
        Desktop.shared.attach(window)
    }
}

@main
struct Scrapbook {
    @MainActor
    static func main() {
        Desktop.shared.delegate = AppDelegate()
        Desktop.shared.run()
    }
}
