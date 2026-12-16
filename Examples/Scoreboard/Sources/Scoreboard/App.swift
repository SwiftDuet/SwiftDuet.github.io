import SwiftDuet

// MARK: The delegate

@MainActor
final class AppDelegate: DesktopDelegate {
    func didFinishLaunching() {
        let match = Match()
        let scoreboard = ScoreboardWindow(match: match)
        let remote = RemoteWindow(match: match, beside: scoreboard)

        Desktop.shared.attach(scoreboard)
        Desktop.shared.attach(remote)
    }
}

// MARK: The entry point

@main
struct Scoreboard {
    @MainActor
    static func main() {
        Desktop.shared.delegate = AppDelegate()
        Desktop.shared.run()
    }
}
