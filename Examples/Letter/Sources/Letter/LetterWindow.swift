import Foundation
import SwiftDuet

// MARK: The letter

@Exposed("Frontend/LetterWindow.js")
final class LetterWindow: Window {
    // No time limit: the user may take a while
    @Ask(timeout: nil) func canDiscard() async throws(AskError) -> Bool

    override func shouldClose() async -> Bool {
        do {
            return try await canDiscard()
        } catch {
            return true    // the page can't answer: let the user go
        }
    }

    // MARK: The page

    override var page: any Page {
        LocalPage(index: Bundle.module.url(forResource: "index", withExtension: "html", subdirectory: "Frontend")!)
    }

    init() {
        super.init(title: "Letter", size: Size(width: 480, height: 360))
    }
}
