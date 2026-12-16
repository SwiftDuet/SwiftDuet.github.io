import Foundation
import SwiftDuet

// MARK: The window

@Exposed("Frontend/ScoreboardWindow.js")
final class ScoreboardWindow: Window {
    @Tell var goals = 0

    init(match: Match) {
        super.init(title: "Scoreboard", size: Size(width: 360, height: 240))
        match.watch { [weak self] goals in
            self?.goals = goals
        }
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }
}
