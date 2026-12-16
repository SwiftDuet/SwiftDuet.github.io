import Foundation
import SwiftDuet

// MARK: The window

@Exposed("Frontend/RemoteWindow.js")
final class RemoteWindow: Window {
    private let match: Match

    init(match: Match, beside scoreboard: Window) {
        self.match = match
        super.init(
            title: "Remote",
            size: Size(width: 160, height: 120),
            position: .beside(scoreboard, .rightTop),
            configuration: .tool
        )
    }

    @Invocable func addGoal() {
        match.addGoal()
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "remote", withExtension: "html", subdirectory: "Frontend")!)
    }
}
