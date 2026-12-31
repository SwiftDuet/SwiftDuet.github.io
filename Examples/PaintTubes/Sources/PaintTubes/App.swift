import SwiftDuet

// MARK: The delegate

@MainActor
final class AppDelegate: DesktopDelegate {
    func didFinishLaunching() {
        let tubes = Desktop.shared.makeWebProcessGroup()
        for color in ["crimson", "gold", "teal"] {
            Desktop.shared.attach(TubeWindow(color: color), in: tubes)
        }
    }
}

// MARK: The entry point

@main
struct PaintTubes {
    @MainActor
    static func main() {
        Desktop.shared.delegate = AppDelegate()
        Desktop.shared.run()
    }
}
