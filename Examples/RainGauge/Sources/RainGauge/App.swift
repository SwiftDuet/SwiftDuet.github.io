import SwiftDuet
#if os(Linux) || os(Windows)
    import Logging
#endif

/// The application: it opens the window when it starts, and ends when the window closes.
@MainActor
final class AppDelegate: DesktopDelegate {
    let window = RainGaugeWindow()

    func didFinishLaunching() {
        Desktop.shared.attach(window)
    }
}

// MARK: The entry point

@main
struct RainGauge {
    @MainActor
    static func main() {
        #if os(Linux) || os(Windows)
            if let file = try? LogFile(named: "RainGauge.log") {
                LoggingSystem.bootstrap { label in FileLog(label: label, file: file) }
            }
        #endif
        Desktop.shared.delegate = AppDelegate()
        Desktop.shared.run()
    }
}
