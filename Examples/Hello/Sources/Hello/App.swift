import SwiftDuet

// MARK: The window

final class HelloWindow: Window {
    override var page: any Page {
        LiteralPage(html: """
        <h1>Hello!</h1>
        <p>The window is Swift. This text is HTML.</p>
        """)
    }

    init() {
        super.init(title: "Hello", size: Size(width: 420, height: 200))
    }
}

// MARK: The delegate

@MainActor
final class AppDelegate: DesktopDelegate {
    let window = HelloWindow()

    func didFinishLaunching() {
        Desktop.shared.attach(window)
    }
}

// MARK: The entry point

@main
struct Hello {
    @MainActor
    static func main() {
        Desktop.shared.delegate = AppDelegate()
        Desktop.shared.run()
    }
}
